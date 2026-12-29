### Exercício 45

Cada thread recebe, por move, o nome e o vetor da sua categoria, e devolve um tuplo pelo join. Como o main faz join pela ordem de criação, a saída é sempre a mesma, mesmo que as threads acabem por outra ordem.

    use std::thread;

    fn main() {
        // (categoria, [(preço em cêntimos, stock)]) dos produtos da loja
        let categorias = vec![
            ("Livros", vec![(1290, 40), (1850, 25), (2999, 10)]),
            ("Eletrónica", vec![(4990, 30), (1490, 100), (7900, 0)]),
            ("Casa", vec![(2200, 15), (8990, 8), (3450, 20), (650, 200)]),
        ];

        let mut handles = Vec::new();
        for (nome, produtos) in categorias {
            handles.push(thread::spawn(move || {
                let valor: u32 = produtos.iter().map(|(preco, stock)| preco * stock).sum();
                (nome, valor)
            }));
        }

        let mut total = 0;
        for handle in handles {
            let (nome, valor) = handle.join().expect("a thread falhou");
            println!("{nome:<11} {:>5},{:02} EUR", valor / 100, valor % 100);
            total += valor;
        }
        println!("{:<11} {:>5},{:02} EUR", "Total", total / 100, total % 100);
    }

A saída:

    Livros       1278,40 EUR
    Eletrónica   2987,00 EUR
    Casa         3039,20 EUR
    Total        7304,60 EUR

**Critérios:** uma thread por categoria com move; os valores voltam pelo join (sem variáveis partilhadas); o total é 7304,60 EUR; o join trata o caso de pânico (expect ou match).

### Exercício 46

Cada ciclo for sobre um recetor termina quando todos os emissores desse canal forem largados. O tx_encomendas é largado quando a thread da etapa 1 acaba (foi movido para a closure), e isso termina o for da etapa 2; quando a etapa 2 acaba, larga o tx_linhas e termina o for do main. Como cada canal tem um só emissor, as mensagens chegam pela ordem em que foram enviadas.

    use std::sync::mpsc;
    use std::thread;

    struct Encomenda {
        id: u32,
        estado: &'static str,
        total_cent: u32,
    }

    fn main() {
        let (tx_encomendas, rx_encomendas) = mpsc::channel::<Encomenda>();
        let (tx_linhas, rx_linhas) = mpsc::channel::<String>();

        // Etapa 1: produz as encomendas da loja.
        let produtor = thread::spawn(move || {
            let dados = [
                (1, "entregue", 4070),
                (2, "entregue", 6480),
                (3, "entregue", 4450),
                (4, "cancelada", 8990),
                (5, "entregue", 10880),
                (6, "enviada", 8689),
                (7, "enviada", 4750),
                (8, "pendente", 9980),
                (9, "pendente", 3500),
                (10, "entregue", 8370),
                (11, "enviada", 15890),
                (12, "pendente", 14500),
            ];
            for (id, estado, total_cent) in dados {
                let e = Encomenda {
                    id,
                    estado,
                    total_cent,
                };
                tx_encomendas.send(e).expect("a etapa 2 fechou");
            }
        }); // tx_encomendas é largado aqui: a etapa 2 sabe que acabou

        // Etapa 2: ignora as canceladas e formata as outras em euros.
        let formatador = thread::spawn(move || {
            let mut soma = 0;
            for e in rx_encomendas {
                if e.estado == "cancelada" {
                    continue;
                }
                soma += e.total_cent;
                let linha = format!(
                    "#{:<2} {:<9} {:>4},{:02} EUR",
                    e.id,
                    e.estado,
                    e.total_cent / 100,
                    e.total_cent % 100
                );
                tx_linhas.send(linha).expect("o main fechou");
            }
            soma
        });

        // Etapa 3 (main): escreve as linhas pela ordem em que chegam.
        for linha in rx_linhas {
            println!("{linha}");
        }
        produtor.join().unwrap();
        let soma = formatador.join().unwrap();
        println!("Total sem canceladas: {},{:02} EUR", soma / 100, soma % 100);
    }

A saída:

    #1  entregue    40,70 EUR
    #2  entregue    64,80 EUR
    #3  entregue    44,50 EUR
    #5  entregue   108,80 EUR
    #6  enviada     86,89 EUR
    #7  enviada     47,50 EUR
    #8  pendente    99,80 EUR
    #9  pendente    35,00 EUR
    #10 entregue    83,70 EUR
    #11 enviada    158,90 EUR
    #12 pendente   145,00 EUR
    Total sem canceladas: 915,59 EUR

**Critérios:** dois canais e duas threads além do main; a encomenda 4 não aparece; nenhum emissor fica vivo depois de a sua etapa acabar (o programa termina); total 915,59 EUR.

### Exercício 47

Toda a verificação e o desconto acontecem com o `Mutex` trancado, por isso duas threads nunca veem o mesmo stock «antigo». O ? com map_err e ok_or_else (módulo 05) devolve os erros sem tocar no stock. O alias type Stock encurta as assinaturas.

    use std::collections::HashMap;
    use std::sync::Mutex;
    use std::thread;

    type Stock = Mutex<HashMap<String, u32>>;

    /// Reserva `qtd` unidades e devolve quantas ficam, ou um erro sem mexer no stock.
    fn reservar(stock: &Stock, produto: &str, qtd: u32) -> Result<u32, String> {
        let mut stock = stock.lock().map_err(|_| "stock envenenado".to_string())?;
        let atual = stock
            .get_mut(produto)
            .ok_or_else(|| format!("{produto} não existe"))?;
        if *atual < qtd {
            return Err(format!("só há {atual} de {produto}"));
        }
        *atual -= qtd;
        Ok(*atual)
    }

    fn stock_inicial() -> Stock {
        Mutex::new(HashMap::from([
            ("Conjunto de Panelas".to_string(), 8),
            ("Teclado Mecânico".to_string(), 0),
        ]))
    }

    /// Oito clientes pedem 3 unidades ao mesmo tempo; devolve quantos conseguiram.
    fn corrida(stock: &Stock) -> usize {
        thread::scope(|s| {
            let handles: Vec<_> = (0..8)
                .map(|_| s.spawn(|| reservar(stock, "Conjunto de Panelas", 3).is_ok()))
                .collect();
            handles
                .into_iter()
                .map(|h| h.join().unwrap())
                .filter(|&ok| ok)
                .count()
        })
    }

    fn main() {
        let stock = stock_inicial();
        println!("8 clientes pediram 3 panelas: {} aceites", corrida(&stock));
        println!("{:?}", reservar(&stock, "Conjunto de Panelas", 3));
        println!("{:?}", reservar(&stock, "Conjunto de Panelas", 2));
        println!("{:?}", reservar(&stock, "Teclado Mecânico", 1));
        println!("{:?}", reservar(&stock, "Caneca Azul", 1));
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        #[test]
        fn reserva_normal_desconta_o_stock() {
            let stock = stock_inicial();
            assert_eq!(reservar(&stock, "Conjunto de Panelas", 5), Ok(3));
        }

        #[test]
        fn falta_de_stock_nao_altera_nada() {
            let stock = stock_inicial();
            assert!(reservar(&stock, "Conjunto de Panelas", 9).is_err());
            assert_eq!(reservar(&stock, "Conjunto de Panelas", 8), Ok(0));
        }

        #[test]
        fn produto_inexistente_e_erro() {
            let stock = stock_inicial();
            assert_eq!(
                reservar(&stock, "Caneca Azul", 1),
                Err("Caneca Azul não existe".to_string())
            );
        }

        #[test]
        fn nunca_vende_mais_do_que_ha() {
            let stock = stock_inicial();
            assert_eq!(corrida(&stock), 2);
            assert_eq!(reservar(&stock, "Conjunto de Panelas", 0), Ok(2));
        }
    }

A saída de cargo run:

    8 clientes pediram 3 panelas: 2 aceites
    Err("só há 2 de Conjunto de Panelas")
    Ok(0)
    Err("só há 0 de Teclado Mecânico")
    Err("Caneca Azul não existe")

E a de cargo test:

    running 4 tests
    test tests::falta_de_stock_nao_altera_nada ... ok
    test tests::nunca_vende_mais_do_que_ha ... ok
    test tests::produto_inexistente_e_erro ... ok
    test tests::reserva_normal_desconta_o_stock ... ok
    test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out

**Critérios:** a verificação e o desconto ficam dentro do mesmo lock; os erros não alteram o stock; o teste da corrida dá sempre 2 aceites (corre cargo test várias vezes); os quatro testes passam.

### Exercício 48

O deadlock aparecia se uma thread trancasse Lisboa e depois Porto enquanto outra trancava Porto e depois Lisboa. Trancar sempre pelo id mais baixo dá uma ordem global: quem tranca o 1 primeiro passa à frente e a outra espera, sem ciclo. Depois de trancar, escolhe-se qual dos dois guardas é a origem e qual é o destino. Os 5000 iniciais chegam para que nenhuma transferência falhe, seja qual for a ordem em que as threads correm, por isso a saída é sempre a mesma.

    use std::sync::Mutex;
    use std::sync::atomic::{AtomicU32, Ordering};
    use std::thread;

    struct Armazem {
        id: u32,
        nome: &'static str,
        stock: Mutex<u32>,
    }

    static TRANSFERENCIAS: AtomicU32 = AtomicU32::new(0);

    /// Move `qtd` unidades de um armazém para outro, sem deadlocks:
    /// tranca sempre primeiro o armazém com o id mais baixo.
    fn transferir(de: &Armazem, para: &Armazem, qtd: u32) -> Result<(), String> {
        if de.id == para.id {
            return Err("origem e destino iguais".to_string());
        }
        let (primeiro, segundo) = if de.id < para.id {
            (de, para)
        } else {
            (para, de)
        };
        let mut a = primeiro.stock.lock().unwrap();
        let mut b = segundo.stock.lock().unwrap();
        let (origem, destino) = if de.id < para.id {
            (&mut *a, &mut *b)
        } else {
            (&mut *b, &mut *a)
        };
        if *origem < qtd {
            return Err(format!("{} só tem {}", de.nome, origem));
        }
        *origem -= qtd;
        *destino += qtd;
        TRANSFERENCIAS.fetch_add(1, Ordering::Relaxed);
        Ok(())
    }

    fn main() {
        let armazens = [
            Armazem {
                id: 1,
                nome: "Lisboa",
                stock: Mutex::new(5000),
            },
            Armazem {
                id: 2,
                nome: "Porto",
                stock: Mutex::new(5000),
            },
            Armazem {
                id: 3,
                nome: "Faro",
                stock: Mutex::new(5000),
            },
        ];
        let [lisboa, porto, faro] = &armazens;

        // Quatro threads em sentidos opostos: com a ordem errada isto bloqueava.
        let trabalhos = [
            (lisboa, porto, 1),
            (porto, lisboa, 1),
            (porto, faro, 2),
            (faro, porto, 2),
        ];
        thread::scope(|s| {
            for (de, para, qtd) in trabalhos {
                s.spawn(move || {
                    for _ in 0..1000 {
                        transferir(de, para, qtd).expect("há stock de sobra");
                    }
                });
            }
        });

        let mut total = 0;
        for a in &armazens {
            let stock = *a.stock.lock().unwrap();
            println!("{:<7} {stock}", a.nome);
            total += stock;
        }
        println!("total: {total} (tem de ser 15000)");
        println!("transferências: {}", TRANSFERENCIAS.load(Ordering::Relaxed));
        println!("{:?}", transferir(faro, lisboa, 6000));
        println!("{:?}", transferir(faro, faro, 1));
    }

A saída:

    Lisboa  5000
    Porto   5000
    Faro    5000
    total: 15000 (tem de ser 15000)
    transferências: 4000
    Err("Faro só tem 5000")
    Err("origem e destino iguais")

**Critérios:** os dois `Mutex` são trancados sempre pela ordem do id; o programa termina (sem deadlock) e o total continua 15000; 4000 transferências contadas no atómico; as transferências inválidas devolvem Err.
