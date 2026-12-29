### Exercício 17

Cada passo que pode falhar produz um `Result<_, String>` e termina em ?. split_once devolve um Option, que ok_or transforma em Result; a condição dos dois decimais vira Result com bool::ok_or; os erros do parse são ParseIntError, que map_err transforma em String com contexto. A ordem das verificações decide a mensagem: "7.5" passa o ponto mas falha nos decimais.

    fn parse_preco(texto: &str) -> Result<u32, String> {
        let (euros, cent) = texto
            .split_once('.')
            .ok_or(format!("'{texto}': falta o ponto decimal"))?;
        (cent.len() == 2).ok_or(format!("'{texto}': são precisos dois decimais"))?;
        let euros: u32 = euros
            .parse()
            .map_err(|e| format!("'{texto}': euros inválidos ({e})"))?;
        let cent: u32 = cent
            .parse()
            .map_err(|e| format!("'{texto}': cêntimos inválidos ({e})"))?;
        Ok(euros * 100 + cent)
    }

    fn main() {
        for texto in ["12.90", "7.5", "abc", "12,90", "x.50", "0.99"] {
            match parse_preco(texto) {
                Ok(cent) => println!("{texto:>6} -> {cent} cêntimos"),
                Err(e) => println!("{texto:>6} -> erro: {e}"),
            }
        }
    }

A saída:

     12.90 -> 1290 cêntimos
       7.5 -> erro: '7.5': são precisos dois decimais
       abc -> erro: 'abc': falta o ponto decimal
     12,90 -> erro: '12,90': falta o ponto decimal
      x.50 -> erro: 'x.50': euros inválidos (invalid digit found in string)
      0.99 -> 99 cêntimos

**Critérios:** a função devolve `Result<u32, String>` e não tem unwrap, expect nem f64; usa ok_or, bool::ok_or, map_err e ?; cada mensagem inclui o texto original; "0.99" dá 99 cêntimos.

### Exercício 18

O alias type Stocks encurta a assinatura. Os três ? fazem as validações por ordem e saem ao primeiro erro; o stock só é alterado na última linha, depois de todas as verificações, por isso uma venda recusada não lhe toca. O derive(PartialEq) no erro permite comparar resultados inteiros com assert_eq!; para um campo que não interessa, matches! com .. chega.

    use std::collections::HashMap;
    use std::error::Error;
    use std::fmt;

    type Stocks = HashMap<u32, u32>;

    #[derive(Debug, PartialEq)]
    enum ErroVenda {
        ProdutoInexistente(u32),
        QuantidadeInvalida,
        StockInsuficiente { pedido: u32, disponivel: u32 },
    }

    impl fmt::Display for ErroVenda {
        fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
            match self {
                ErroVenda::ProdutoInexistente(id) => write!(f, "o produto {id} não existe"),
                ErroVenda::QuantidadeInvalida => write!(f, "quantidade inválida"),
                ErroVenda::StockInsuficiente { pedido, disponivel } => {
                    write!(f, "pediste {pedido}, mas só há {disponivel}")
                }
            }
        }
    }

    impl Error for ErroVenda {}

    fn vender(stocks: &mut Stocks, id: u32, quantidade: u32) -> Result<u32, ErroVenda> {
        (quantidade > 0).ok_or(ErroVenda::QuantidadeInvalida)?;
        let stock = stocks
            .get_mut(&id)
            .ok_or(ErroVenda::ProdutoInexistente(id))?;
        let restante = stock
            .checked_sub(quantidade)
            .ok_or(ErroVenda::StockInsuficiente {
                pedido: quantidade,
                disponivel: *stock,
            })?;
        *stock = restante;
        Ok(restante)
    }

    fn main() {
        let mut stocks = HashMap::from([(3, 10), (6, 0), (8, 8)]);
        for (id, q) in [(3, 4), (8, 9), (6, 1), (42, 1), (3, 0), (3, 6)] {
            match vender(&mut stocks, id, q) {
                Ok(r) => println!("vender {q} do produto {id}: ok, ficam {r}"),
                Err(e) => println!("vender {q} do produto {id}: erro: {e}"),
            }
        }
    }

    #[cfg(test)]
    mod testes {
        use super::*;

        fn stocks() -> Stocks {
            HashMap::from([(3, 10)])
        }

        #[test]
        fn venda_valida_desconta_o_stock() {
            let mut s = stocks();
            assert_eq!(vender(&mut s, 3, 4), Ok(6));
            assert_eq!(s[&3], 6);
        }

        #[test]
        fn produto_inexistente() {
            assert_eq!(
                vender(&mut stocks(), 42, 1),
                Err(ErroVenda::ProdutoInexistente(42))
            );
        }

        #[test]
        fn stock_insuficiente_nao_altera_o_stock() {
            let mut s = stocks();
            let erro = vender(&mut s, 3, 11).unwrap_err();
            assert!(matches!(
                erro,
                ErroVenda::StockInsuficiente { disponivel: 10, .. }
            ));
            assert_eq!(s[&3], 10);
        }

        #[test]
        fn quantidade_zero_e_invalida() {
            assert_eq!(
                vender(&mut stocks(), 3, 0),
                Err(ErroVenda::QuantidadeInvalida)
            );
        }
    }

A saída de cargo run:

    vender 4 do produto 3: ok, ficam 6
    vender 9 do produto 8: erro: pediste 9, mas só há 8
    vender 1 do produto 6: erro: pediste 1, mas só há 0
    vender 1 do produto 42: erro: o produto 42 não existe
    vender 0 do produto 3: erro: quantidade inválida
    vender 6 do produto 3: ok, ficam 0

A saída de cargo test (a ordem dos testes pode variar, porque correm em paralelo):

    running 4 tests
    test testes::produto_inexistente ... ok
    test testes::venda_valida_desconta_o_stock ... ok
    test testes::stock_insuficiente_nao_altera_o_stock ... ok
    test testes::quantidade_zero_e_invalida ... ok

    test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

**Critérios:** o enum tem as três variantes e implementa Display e Error; vender usa ?, bool::ok_or, ok_or e checked_sub, sem unwrap; uma venda recusada deixa o stock igual; os quatro testes passam com cargo test e o clippy não dá avisos.

### Exercício 19

Com `Box<dyn Error>`, o ? aceita erros de tipos diferentes: as Strings de ok_or e o ParseIntError convertem-se sozinhos. O preço é pago em contexto: a encomenda 3 só diz invalid digit found in string, sem dizer que linha falhou. Para isso, usa map_err com uma mensagem (como no exercício 17) ou um enum próprio (como no 20). No fim, o main propaga o erro: o Rust escreve-o com Debug (por isso aparecem as aspas) e o programa termina com o código 1.

    use std::collections::HashMap;
    use std::error::Error;

    // Cada linha tem o formato "produto x quantidade", por exemplo "5 x 3".
    fn total(texto: &str, precos: &HashMap<u32, u32>) -> Result<u32, Box<dyn Error>> {
        let mut total = 0;
        for linha in texto.lines() {
            let (id, qtd) = linha
                .split_once(" x ")
                .ok_or(format!("linha '{linha}' sem ' x '"))?;
            let id: u32 = id.trim().parse()?;
            let qtd: u32 = qtd.trim().parse()?;
            let preco = precos
                .get(&id)
                .ok_or(format!("produto {id} desconhecido"))?;
            total += preco * qtd;
        }
        Ok(total)
    }

    fn main() -> Result<(), Box<dyn Error>> {
        let precos = HashMap::from([(1, 1290), (2, 1850), (4, 4990), (5, 1490), (10, 650)]);
        let encomendas = [
            "1 x 2\n5 x 1",
            "1 x 1\n2 x 2\n4 x 1",
            "5 x 3\n10 x seis",
            "4 x 1\n7 x 2",
            "10 - 2",
        ];
        for (i, texto) in encomendas.iter().enumerate() {
            match total(texto, &precos) {
                Ok(t) => println!("encomenda {}: {},{:02} EUR", i + 1, t / 100, t % 100),
                Err(e) => println!("encomenda {}: erro: {e}", i + 1),
            }
        }
        // Aqui o erro é propagado: o main termina com Err e código 1.
        let t = total("5 x 0\n99 x 1", &precos)?;
        println!("nunca chega aqui: {t}");
        Ok(())
    }

A saída (o programa termina com o código de saída 1):

    encomenda 1: 40,70 EUR
    encomenda 2: 99,80 EUR
    encomenda 3: erro: invalid digit found in string
    encomenda 4: erro: produto 7 desconhecido
    encomenda 5: erro: linha '10 - 2' sem ' x '
    Error: "produto 99 desconhecido"

**Critérios:** total devolve `Result<u32, Box<dyn Error>>` e usa ? para os três tipos de erro; o main trata os erros das cinco encomendas sem parar e propaga o último; os totais das encomendas válidas são 40,70 e 99,80 EUR.

### Exercício 20

O From<io::Error> deixa o ? converter o erro de leitura; para o ParseIntError, map_err cria a variante Numero com o número da linha, informação que um From não teria. source() devolve a causa guardada, e o main mostra-a por baixo da mensagem. O match final decide o código de saída pela variante do erro. Os testes chamam diretamente ler_linha e stock_baixo, sem passar pelo main.

    use std::error::Error;
    use std::fmt;
    use std::fs;
    use std::io;
    use std::num::ParseIntError;
    use std::process::ExitCode;

    #[derive(Debug)]
    enum ErroCsv {
        Io(io::Error),
        Campos { linha: usize, encontrados: usize },
        Numero { linha: usize, causa: ParseIntError },
    }

    impl fmt::Display for ErroCsv {
        fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
            match self {
                ErroCsv::Io(_) => write!(f, "não consegui ler o ficheiro"),
                ErroCsv::Campos { linha, encontrados } => {
                    write!(f, "linha {linha}: esperava 5 campos, há {encontrados}")
                }
                ErroCsv::Numero { linha, .. } => write!(f, "linha {linha}: stock inválido"),
            }
        }
    }

    impl Error for ErroCsv {
        fn source(&self) -> Option<&(dyn Error + 'static)> {
            match self {
                ErroCsv::Io(e) => Some(e),
                ErroCsv::Numero { causa, .. } => Some(causa),
                ErroCsv::Campos { .. } => None,
            }
        }
    }

    impl From<io::Error> for ErroCsv {
        fn from(e: io::Error) -> Self {
            ErroCsv::Io(e)
        }
    }

    fn ler_linha(numero: usize, linha: &str) -> Result<(String, u32), ErroCsv> {
        let campos: Vec<&str> = linha.split(',').collect();
        if campos.len() != 5 {
            return Err(ErroCsv::Campos {
                linha: numero,
                encontrados: campos.len(),
            });
        }
        let stock = campos[4].trim().parse().map_err(|causa| ErroCsv::Numero {
            linha: numero,
            causa,
        })?;
        Ok((campos[1].to_string(), stock))
    }

    fn stock_baixo(caminho: &str, limite: u32) -> Result<Vec<(String, u32)>, ErroCsv> {
        let texto = fs::read_to_string(caminho)?; // io::Error -> ErroCsv pelo From
        let mut baixos = Vec::new();
        for (i, linha) in texto.lines().enumerate().skip(1) {
            let (nome, stock) = ler_linha(i + 1, linha)?;
            if stock < limite {
                baixos.push((nome, stock));
            }
        }
        Ok(baixos)
    }

    fn main() -> ExitCode {
        let caminho = std::env::args()
            .nth(1)
            .unwrap_or(String::from("produtos.csv"));
        match stock_baixo(&caminho, 10) {
            Ok(baixos) => {
                for (nome, stock) in baixos {
                    println!("{nome}: {stock}");
                }
                ExitCode::SUCCESS
            }
            Err(e) => {
                eprintln!("erro: {e}");
                if let Some(causa) = e.source() {
                    eprintln!("  causa: {causa}");
                }
                match e {
                    ErroCsv::Io(_) => ExitCode::from(2),
                    _ => ExitCode::from(3),
                }
            }
        }
    }

    #[cfg(test)]
    mod testes {
        use super::*;

        #[test]
        fn linha_valida() {
            let (nome, stock) = ler_linha(2, "6,Teclado Mecânico,2,79.00,0").unwrap();
            assert_eq!(nome, "Teclado Mecânico");
            assert_eq!(stock, 0);
        }

        #[test]
        fn faltam_campos() {
            let erro = ler_linha(3, "6,Teclado Mecânico,2").unwrap_err();
            assert!(matches!(
                erro,
                ErroCsv::Campos {
                    linha: 3,
                    encontrados: 3
                }
            ));
            assert!(erro.source().is_none());
        }

        #[test]
        fn stock_nao_numerico_guarda_a_causa() {
            let erro = ler_linha(4, "8,Conjunto de Panelas,3,89.90,oito").unwrap_err();
            assert_eq!(erro.to_string(), "linha 4: stock inválido");
            assert!(erro.source().is_some());
        }

        #[test]
        fn ficheiro_inexistente_da_erro_io() {
            let erro = stock_baixo("nao-existe.csv", 10).unwrap_err();
            assert!(matches!(erro, ErroCsv::Io(_)));
        }
    }

A saída com o produtos.csv (código de saída 0):

    Teclado Mecânico: 0
    Conjunto de Panelas: 8

Com cargo run --bin ex20 -- nao-existe.csv (código de saída 2):

    erro: não consegui ler o ficheiro
      causa: O sistema não conseguiu localizar o ficheiro especificado. (os error 2)

Com um ficheiro em que a terceira linha tem o stock «oito» (código de saída 3):

    erro: linha 3: stock inválido
      causa: invalid digit found in string

A saída de cargo test:

    running 4 tests
    test testes::faltam_campos ... ok
    test testes::linha_valida ... ok
    test testes::ficheiro_inexistente_da_erro_io ... ok
    test testes::stock_nao_numerico_guarda_a_causa ... ok

    test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

**Critérios:** ErroCsv implementa Display, Error (com source) e From<io::Error>; os erros guardam o número da linha; o main devolve ExitCode com 0, 2 ou 3 conforme o caso e escreve os erros com eprintln!; os quatro testes passam; nenhum unwrap fora dos testes.
