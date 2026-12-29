# 05 Tratamento de erros

O Rust não tem exceções. Os erros dividem-se em dois tipos: os **irrecuperáveis**, que param o programa com panic!, e os **recuperáveis**, que são valores do tipo `Result` devolvidos pelas funções. Neste módulo aprendes a escolher entre os dois, a propagar erros com o operador ?, a juntar `Option` e `Result`, a escrever um tipo de erro próprio, a usar `Box<dyn Error>` e a controlar o código de saída do programa. Precisas dos módulos 03 (enums, Option, match) e 04 (ler o CSV). Os seis exemplos estão na pasta exemplos/.

## panic!: quando o programa não pode continuar

Um **pânico** para a thread atual, mostra a mensagem e o sítio, e devolve a memória. Já viste pânicos com um índice fora dos limites e com um overflow em debug. Também os podes provocar com panic!, assert!, unwrap e expect. Excerto do exemplo 01-panic:

    fn preco_medio(precos: &[u32]) -> u32 {
        assert!(!precos.is_empty(), "a lista de preços está vazia");
        let soma: u32 = precos.iter().sum();
        soma / precos.len() as u32
    }

Com cargo run --bin 01-panic -- vazia, o main chama preco_medio com um vetor vazio:

    preço médio dos livros: 2046 cêntimos

    thread 'main' (29944) panicked at src\bin\01-panic.rs:6:5:
    a lista de preços está vazia
    note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace

O programa termina com o código de saída 101 e a linha «fim normal do programa» nunca aparece. Um pânico é aceitável quando indica um **erro do programador** (uma condição que nunca devia acontecer, como aqui), em exemplos e protótipos, e em testes. Um ficheiro que não existe, um número mal escrito pelo utilizador ou uma rede em baixo não são erros de programação: são situações normais, e tratam-se com `Result`.

## Result e o operador ?

`Result<T, E>` é um enum com duas variantes: Ok(T) com o valor e Err(E) com o erro. O operador ?, depois de um Result, faz o trabalho habitual: se for Ok, tira o valor; se for Err, **devolve o erro já** à função que chamou. Excerto do exemplo 02-result:

    fn ler_stock(texto: &str) -> Result<u32, ParseIntError> {
        let stock: u32 = texto.trim().parse()?; // se falhar, devolve o Err já aqui
        Ok(stock)
    }

ParseIntError vem de std::num. O exemplo tem também total_stock, que soma vários textos com total += ler_stock(t)?; dentro de um for: o primeiro erro interrompe a soma e é devolvido. Parte da saída:

    stock lido: 40
    erro: invalid digit found in string
    total: Ok(75)
    total: Err(ParseIntError { kind: Empty })

| Método | O que faz com Ok | O que faz com Err |
|---|---|---|
| `?` | devolve o valor | devolve o erro a quem chamou |
| `unwrap()` | devolve o valor | pânico com a mensagem do erro |
| `expect("msg")` | devolve o valor | pânico com a tua mensagem |
| `map(f)` e `map_err(f)` | transforma o valor | transforma o erro |

A assinatura diz tudo: quem lê ler_stock sabe que pode falhar e com que tipo de erro, sem ler o corpo. Em JavaScript ou Python, uma exceção pode saltar de qualquer função sem aviso. Usa unwrap e expect só quando tens a certeza de que o valor existe (e prefere expect, que explica porquê).

## Option e Result juntos

Muitas vezes uma procura devolve `Option` e a função quer devolver `Result`. ok_or converte None num Err; ok_or_else faz o mesmo, mas só constrói a mensagem quando é preciso. O ? também funciona com Option, numa função que devolve Option: no exemplo 03-option-result, dominio_do_cliente encadeia procurar(id)?, cliente.email? e email.split_once('@')? e sai com None ao primeiro que falhar. Excerto do mesmo exemplo:

    fn email_para_fatura(id: u32) -> Result<&'static str, String> {
        let cliente = procurar(id).ok_or(format!("cliente {id} não existe"))?;
        cliente
            .email
            .ok_or_else(|| format!("{} não tem email", cliente.nome))
    }

    fn validar_quantidade(q: u32) -> Result<(), &'static str> {
        (q > 0).ok_or("a quantidade tem de ser positiva")
    }

A saída, com os clientes 1, 8 (o Hugo Teixeira, sem email) e 99 (inexistente):

    1: domínio Some("exemplo.pt"), fatura Ok("ana.ribeiro@exemplo.pt")
    8: domínio None, fatura Err("Hugo Teixeira não tem email")
    99: domínio None, fatura Err("cliente 99 não existe")
    aviso: Some("só restam 8")
    Ok(()) Err("a quantidade tem de ser positiva")

- Do lado dos bool: (stock < 10).then(|| ...) dá Some só quando a condição é verdadeira, e then_some(valor) faz o mesmo com um valor já calculado.
- **bool::ok_or** (estável desde a 1.98) é o equivalente para Result: true dá Ok(()) e false dá Err com o erro indicado. Serve para validações numa linha, seguidas de ?.

## Um tipo de erro próprio

Uma função que pode falhar de várias formas deve dizer quais. A forma idiomática é um enum, com uma variante por tipo de falha, que implementa dois traits: Display (a mensagem para pessoas) e std::error::Error (o que o torna um erro «a sério», compatível com o resto do ecossistema). Excerto do exemplo 04-erro-proprio:

    #[derive(Debug)]
    enum ErroLinha {
        CamposEmFalta(usize),
        Numero(ParseIntError),
        StockNegativo(i64),
    }

    impl fmt::Display for ErroLinha {
        fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
            match self {
                ErroLinha::CamposEmFalta(n) => write!(f, "esperava 5 campos, há {n}"),
                ErroLinha::Numero(e) => write!(f, "número inválido: {e}"),
                ErroLinha::StockNegativo(s) => write!(f, "stock negativo: {s}"),
            }
        }
    }

O exemplo completa o molde com impl Error for ErroLinha, cujo método source devolve o erro de origem quando há um (o ParseIntError embrulhado em Numero) e None nas outras variantes. Para quatro linhas do CSV (uma boa, uma sem o stock, uma com «oito» e uma com -2), mostra:

    ok: stock 40
    erro: esperava 5 campos, há 4
      debug: CamposEmFalta(4)
    erro: número inválido: invalid digit found in string
      causa: invalid digit found in string
    erro: stock negativo: -2

{e} usa o Display (para o utilizador) e {e:?} o Debug (para quem programa). Implementar traits é tema do módulo 06; por agora, copia este molde.

## From: o ? converte o erro

Dentro de ler_stock, que devolve Result<u32, ErroLinha>, o parse dá um ParseIntError. Sem mais nada, o ? recusa:

    error[E0277]: `?` couldn't convert the error to `ErroLinha`
      --> src\main.rs:11:41
       |
     6 | fn ler_stock(linha: &str) -> Result<u32, ErroLinha> {
       |                              ---------------------- expected `ErroLinha` because of this
    ...
    11 |     let stock = campos[4].parse::<u32>()?;
       |                           --------------^ the trait `From<ParseIntError>` is not implemented for `ErroLinha`
       |
       = note: the question mark operation (`?`) implicitly performs a conversion on the error value using the `From` trait

A nota explica o mecanismo: o ? chama From::from no erro antes de o devolver. Basta implementar a conversão:

    impl From<ParseIntError> for ErroLinha {
        fn from(e: ParseIntError) -> Self {
            ErroLinha::Numero(e)
        }
    }

Com esta conversão, let stock: i64 = campos[4].parse()?; compila. Os crates thiserror e anyhow geram este código por ti e são muito usados em projetos reais; o curso não os usa, para veres o que fazem por baixo.

## Box de dyn Error e main que devolve Result

Quando uma função junta erros de tipos diferentes e não precisas de os distinguir, `Box<dyn Error>` aceita qualquer um: um io::Error, um ParseIntError ou até um simples texto com a mensagem. O main também pode devolver um Result. Excerto do exemplo 05-box-dyn-error:

    fn unidades_em_stock(caminho: &str) -> Result<u32, Box<dyn Error>> {
        let texto = fs::read_to_string(caminho)?; // io::Error
        let mut total = 0;
        for linha in texto.lines().skip(1) {
            let stock = linha.rsplit(',').next().ok_or("linha vazia")?; // &str
            total += stock.parse::<u32>()?; // ParseIntError
        }
        Ok(total)
    }

    fn main() -> Result<(), Box<dyn Error>> {
        let omissao = concat!(
            env!("CARGO_MANIFEST_DIR"),
            "/../../00-Introducao/dados/produtos.csv"
        );
        let caminho = std::env::args().nth(1).unwrap_or(omissao.to_string());
        let total = unidades_em_stock(&caminho)?;
        println!("unidades em stock: {total}");
        Ok(())
    }

Com o produtos.csv, escreve unidades em stock: 448. Com cargo run --bin 05-box-dyn-error -- nao-existe.csv, o main devolve o Err e o programa termina com o código 1:

    Error: Os { code: 2, kind: NotFound, message: "O sistema não conseguiu localizar o ficheiro especificado." }

Repara que o main mostra o erro com Debug, não com Display: serve para ferramentas internas. Para mensagens cuidadas, trata o erro no main e escolhe o código de saída (a secção seguinte). Sem o -> Result no main, o primeiro ? não compila:

    error[E0277]: the `?` operator can only be used in a function that returns `Result` or `Option` (or another type that implements `FromResidual`)
     --> src\main.rs:4:51
      |
    3 | fn main() {
      | --------- this function should return `Result` or `Option` to accept `?`
    4 |     let texto = fs::read_to_string("produtos.csv")?;

## ExitCode e o tipo never

Os scripts e o sistema operativo leem o **código de saída**: 0 é sucesso e qualquer outro valor é falha. main pode devolver std::process::ExitCode. E uma função que nunca regressa (porque termina o processo ou entra em ciclo infinito) devolve o tipo `!`, chamado **never**. Excerto do exemplo 06-exitcode-never:

    fn terminar(mensagem: &str) -> ! {
        eprintln!("erro fatal: {mensagem}");
        process::exit(3)
    }

    fn stock_por_omissao() -> Result<u32, !> {
        Ok(10)
    }

    fn main() -> ExitCode {
        let Ok(omissao) = stock_por_omissao(); // sem caso Err: o padrão é irrefutável
        let argumento = std::env::args().nth(1);
        let stock: u32 = match argumento.as_deref() {
            None => omissao,
            Some(texto) => match texto.parse() {
                Ok(n) => n,
                Err(_) => terminar("o stock tem de ser um número"), // `!` encaixa em u32
            },
        };
        if stock == 0 {
            eprintln!("aviso: produto esgotado");
            return ExitCode::from(2);
        }
        println!("stock: {stock}");
        ExitCode::SUCCESS
    }

Com os argumentos 7, 0 e abc, o programa escreve stock: 7 (código 0), aviso: produto esgotado (código 2) e erro fatal: o stock tem de ser um número (código 3). eprintln! escreve no stderr, o canal dos erros.

Um valor do tipo `!` nunca chega a existir, por isso encaixa em qualquer tipo: o braço Err do match pode chamar terminar onde se esperava um u32. panic!, loop sem break e process::exit também têm este tipo. Desde a 1.100, `!` é um tipo estável como os outros: Result<u32, !> descreve um resultado que nunca falha, e let Ok(omissao) = ... dispensa o caso Err.

## Resumo

| Construção | Para que serve | Exemplo |
|---|---|---|
| `panic!`, `assert!` | parar perante um erro de programação | `assert!(!v.is_empty(), "vazio")` |
| `Result<T, E>` | operação que pode falhar | `fn ler(t: &str) -> Result<u32, ParseIntError>` |
| `?` | propagar o erro (com From) | `let n: u32 = t.parse()?;` |
| `bool::ok_or` (1.98) | de bool para Result | `(q > 0).ok_or("inválida")?` |
| enum de erro | listar as falhas possíveis | `enum ErroLinha { CamposEmFalta(usize) }` |
| `From` | conversão automática no `?` | `impl From<ParseIntError> for ErroLinha` |
| `Box<dyn Error>` | qualquer erro, sem distinguir | `fn main() -> Result<(), Box<dyn Error>>` |
| `ExitCode` e `!` | código de saída, função sem regresso | `fn terminar() -> !` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| E0277 `?` couldn't convert the error | falta `From` do erro de origem para o teu | implementa `From` ou usa `map_err` |
| E0277 `?` operator can only be used | `?` numa função que devolve `()` | devolve `Result` (no main também) |
| unused `Result` that must be used | ignoraste um Result (aviso) | trata-o com `?`, `match` ou `if let Err` |
| `Error: Os { ... }` feio no ecrã | o main mostra o Debug do erro | trata o erro no main e devolve `ExitCode` |
| E0277 doesn't implement `Display` | `impl Error` sem `impl Display` | implementa `fmt::Display` primeiro |

## Exercícios

**PRATICAR:** exercícios 17 a 20 do módulo 16 (soluções no módulo 18).

## Fontes oficiais

- The Rust Programming Language, capítulo 9 (tratamento de erros): https://doc.rust-lang.org/book/ch09-00-error-handling.html
- Biblioteca padrão, Result: https://doc.rust-lang.org/std/result/enum.Result.html
- Biblioteca padrão, o trait Error: https://doc.rust-lang.org/std/error/trait.Error.html
- Biblioteca padrão, ExitCode: https://doc.rust-lang.org/std/process/struct.ExitCode.html
- Biblioteca padrão, o tipo never: https://doc.rust-lang.org/std/primitive.never.html
