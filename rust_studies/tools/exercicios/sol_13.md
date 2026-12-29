### Exercício 49

Cada .await espera que o future acabe antes de passar à linha seguinte, por isso a versão sequencial soma os três tempos. O join! põe os três futures a avançar ao mesmo tempo na mesma tarefa e só acaba quando o último (os portes, 300 ms) termina.

    use std::time::{Duration, Instant};
    use tokio::time::sleep;

    async fn verificar_stock() -> bool {
        sleep(Duration::from_millis(200)).await;
        true
    }

    async fn calcular_portes() -> u32 {
        sleep(Duration::from_millis(300)).await;
        450 // 4,50 EUR
    }

    async fn validar_pagamento() -> bool {
        sleep(Duration::from_millis(100)).await;
        true
    }

    fn ms(inicio: Instant) -> u128 {
        (inicio.elapsed().as_millis() + 50) / 100 * 100
    }

    #[tokio::main]
    async fn main() {
        let inicio = Instant::now();
        let stock = verificar_stock().await;
        let portes = calcular_portes().await;
        let pago = validar_pagamento().await;
        println!(
            "sequencial: stock={stock} portes={portes} pago={pago} em ~{} ms",
            ms(inicio)
        );

        let inicio = Instant::now();
        let (stock, portes, pago) =
            tokio::join!(verificar_stock(), calcular_portes(), validar_pagamento());
        println!(
            "join!:      stock={stock} portes={portes} pago={pago} em ~{} ms",
            ms(inicio)
        );
    }

A saída:

    sequencial: stock=true portes=450 pago=true em ~600 ms
    join!:      stock=true portes=450 pago=true em ~300 ms

**Critérios:** as três funções são async e usam tokio::time::sleep (não std::thread::sleep); a versão com join! demora ~300 ms; os valores devolvidos são os mesmos nas duas versões.

### Exercício 50

timeout devolve Ok com o valor do future ou Err se o tempo acabar; o future do Livros do Sul é largado (cancelado) aos 250 ms. O join! espera pelos três timeouts, que acabam todos até aos 250 ms. Um alias de tipo encurta a assinatura.

    use std::time::Duration;
    use tokio::time::{sleep, timeout};

    type Oferta = (&'static str, u32);

    // Simula um fornecedor que demora `ms` milissegundos a dar o preço.
    async fn pedir_preco(fornecedor: &'static str, ms: u64, preco_cent: u32) -> Oferta {
        sleep(Duration::from_millis(ms)).await;
        (fornecedor, preco_cent)
    }

    #[tokio::main]
    async fn main() {
        let limite = Duration::from_millis(250);
        let (a, b, c) = tokio::join!(
            timeout(limite, pedir_preco("Papelaria Norte", 100, 2899)),
            timeout(limite, pedir_preco("Livros do Sul", 400, 2499)),
            timeout(limite, pedir_preco("Distribuidora Centro", 200, 2950)),
        );

        let mut respostas = Vec::new();
        for r in [a, b, c] {
            match r {
                Ok((nome, preco)) => {
                    println!("{nome:<21} {preco:>5} cêntimos");
                    respostas.push((nome, preco));
                }
                Err(_) => println!("um fornecedor não respondeu a tempo"),
            }
        }
        match respostas.iter().min_by_key(|(_, preco)| *preco) {
            Some((nome, preco)) => println!("melhor oferta: {nome}, {preco} cêntimos"),
            None => println!("nenhuma oferta"),
        }
    }

A saída:

    Papelaria Norte        2899 cêntimos
    um fornecedor não respondeu a tempo
    Distribuidora Centro   2950 cêntimos
    melhor oferta: Papelaria Norte, 2899 cêntimos

**Critérios:** os três pedidos correm ao mesmo tempo (o programa demora cerca de 250 ms, não 700); o Err do timeout é tratado sem unwrap; a melhor oferta é escolhida só entre as respostas que chegaram.

### Exercício 51

A tarefa do gestor é a única que toca no stock, por isso não há `Mutex`: os pedidos chegam um a um pelo canal e cada resposta volta pelo seu oneshot. O ? em reservar converte os erros de envio e de receção em String, e o último ? desembrulha o `Result` que veio na resposta. `#[tokio::test]` cria um runtime para cada teste.

    use tokio::sync::{mpsc, oneshot};

    type Resposta = oneshot::Sender<Result<u32, String>>;
    type Gestor = mpsc::Sender<(u32, Resposta)>;

    /// Lança a tarefa que é dona do stock e devolve o emissor para lhe fazer pedidos.
    fn iniciar_gestor(mut stock: u32) -> Gestor {
        let (tx, mut rx) = mpsc::channel::<(u32, Resposta)>(16);
        tokio::spawn(async move {
            while let Some((qtd, resposta)) = rx.recv().await {
                let r = if qtd <= stock {
                    stock -= qtd;
                    Ok(stock)
                } else {
                    Err(format!("só há {stock}"))
                };
                let _ = resposta.send(r);
            }
        });
        tx
    }

    /// Pede uma reserva ao gestor e espera pela resposta.
    async fn reservar(gestor: &Gestor, qtd: u32) -> Result<u32, String> {
        let (tx, rx) = oneshot::channel();
        gestor
            .send((qtd, tx))
            .await
            .map_err(|_| "o gestor terminou".to_string())?;
        rx.await.map_err(|_| "sem resposta".to_string())?
    }

    #[tokio::main]
    async fn main() {
        let gestor = iniciar_gestor(8); // Conjunto de Panelas
        println!("{:?}", reservar(&gestor, 5).await);
        println!("{:?}", reservar(&gestor, 4).await);
        println!("{:?}", reservar(&gestor, 3).await);
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        #[tokio::test]
        async fn reserva_desconta() {
            let gestor = iniciar_gestor(8);
            assert_eq!(reservar(&gestor, 5).await, Ok(3));
        }

        #[tokio::test]
        async fn recusa_sem_alterar() {
            let gestor = iniciar_gestor(8);
            assert_eq!(reservar(&gestor, 9).await, Err("só há 8".to_string()));
            assert_eq!(reservar(&gestor, 8).await, Ok(0));
        }

        #[tokio::test]
        async fn dez_clientes_ao_mesmo_tempo() {
            let gestor = iniciar_gestor(8);
            let mut handles = Vec::new();
            for _ in 0..10 {
                let g = gestor.clone();
                handles.push(tokio::spawn(async move { reservar(&g, 1).await.is_ok() }));
            }
            let mut aceites = 0;
            for h in handles {
                if h.await.unwrap() {
                    aceites += 1;
                }
            }
            assert_eq!(aceites, 8);
            assert_eq!(reservar(&gestor, 1).await, Err("só há 0".to_string()));
        }
    }

A saída de cargo run:

    Ok(3)
    Err("só há 3")
    Ok(0)

E a de cargo test:

    running 3 tests
    test tests::dez_clientes_ao_mesmo_tempo ... ok
    test tests::recusa_sem_alterar ... ok
    test tests::reserva_desconta ... ok
    test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out

**Critérios:** o stock só existe dentro da tarefa do gestor; reservar não usa unwrap; os três testes passam, incluindo os 8 aceites em 10 pedidos concorrentes.

### Exercício 52

O servidor faz accept num ciclo e lança uma tarefa por ligação; a tabela de preços vive num `Arc` partilhado pelas tarefas. A função responder não é async (só trata texto), o que facilita testá-la. Os clientes correm ao mesmo tempo com join!, mas cada um devolve as suas linhas num `Vec`, por isso a saída sai pela ordem A, B, C. Quando o main regressa, o runtime termina e larga a tarefa do servidor, que liberta a porta.

    use std::collections::HashMap;
    use std::sync::Arc;
    use tokio::io::{AsyncBufReadExt, AsyncWriteExt, BufReader};
    use tokio::net::{TcpListener, TcpStream};

    const ENDERECO: &str = "127.0.0.1:4401";

    fn euros(cent: u32) -> String {
        format!("{},{:02} EUR", cent / 100, cent % 100)
    }

    fn responder(linha: &str, precos: &HashMap<u32, (&str, u32)>) -> String {
        match linha.split_once(' ') {
            Some(("PRECO", id)) => match id.trim().parse::<u32>() {
                Ok(id) => match precos.get(&id) {
                    Some((nome, cent)) => format!("{nome}: {}", euros(*cent)),
                    None => format!("ERRO produto {id} desconhecido"),
                },
                Err(_) => "ERRO id inválido".to_string(),
            },
            _ => "ERRO comando desconhecido".to_string(),
        }
    }

    async fn servidor(listener: TcpListener) {
        let precos: Arc<HashMap<u32, (&str, u32)>> = Arc::new(HashMap::from([
            (1, ("Romance Policial", 1290)),
            (4, ("Auscultadores Bluetooth", 4990)),
            (10, ("Caneca de Cerâmica", 650)),
        ]));
        loop {
            let Ok((socket, _)) = listener.accept().await else {
                continue;
            };
            let precos = Arc::clone(&precos);
            tokio::spawn(async move {
                let (leitor, mut escritor) = socket.into_split();
                let mut linhas = BufReader::new(leitor).lines();
                while let Ok(Some(linha)) = linhas.next_line().await {
                    if linha == "SAIR" {
                        break;
                    }
                    let resposta = responder(&linha, &precos) + "\n";
                    if escritor.write_all(resposta.as_bytes()).await.is_err() {
                        break;
                    }
                }
            });
        }
    }

    async fn cliente(nome: &str, pedidos: &[&str]) -> std::io::Result<Vec<String>> {
        let socket = TcpStream::connect(ENDERECO).await?;
        let (leitor, mut escritor) = socket.into_split();
        let mut linhas = BufReader::new(leitor).lines();
        let mut saida = Vec::new();
        for pedido in pedidos {
            escritor.write_all(format!("{pedido}\n").as_bytes()).await?;
            let resposta = linhas.next_line().await?.unwrap_or_default();
            saida.push(format!("{nome} > {pedido:<10} < {resposta}"));
        }
        escritor.write_all(b"SAIR\n").await?;
        Ok(saida)
    }

    #[tokio::main]
    async fn main() -> std::io::Result<()> {
        let listener = TcpListener::bind(ENDERECO).await?;
        tokio::spawn(servidor(listener));

        let (a, b, c) = tokio::join!(
            cliente("A", &["PRECO 1", "PRECO 10"]),
            cliente("B", &["PRECO 4", "PRECO 99"]),
            cliente("C", &["PRECO x", "LISTAR"]),
        );
        for linha in [a?, b?, c?].concat() {
            println!("{linha}");
        }
        Ok(()) // o runtime termina e leva consigo a tarefa do servidor
    }

A saída:

    A > PRECO 1    < Romance Policial: 12,90 EUR
    A > PRECO 10   < Caneca de Cerâmica: 6,50 EUR
    B > PRECO 4    < Auscultadores Bluetooth: 49,90 EUR
    B > PRECO 99   < ERRO produto 99 desconhecido
    C > PRECO x    < ERRO id inválido
    C > LISTAR     < ERRO comando desconhecido

**Critérios:** uma tarefa por ligação; os quatro tipos de resposta estão certos; os clientes usam a mesma ligação para os dois pedidos e terminam com SAIR; o programa termina sozinho e a porta 4401 fica livre.
