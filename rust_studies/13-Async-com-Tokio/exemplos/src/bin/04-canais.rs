// Módulo 13 · Exemplo 04: canais do Tokio, mpsc e oneshot
// Executar: cargo run --bin 04-canais

use tokio::sync::{mpsc, oneshot};

// Um pedido ao "gestor de stock" leva o canal para a resposta.
enum Pedido {
    Reservar {
        produto: &'static str,
        qtd: u32,
        resposta: oneshot::Sender<Result<u32, String>>,
    },
}

#[tokio::main]
async fn main() {
    let (tx, mut rx) = mpsc::channel::<Pedido>(32); // capacidade 32

    // Só esta tarefa mexe no stock: não é preciso Mutex.
    let gestor = tokio::spawn(async move {
        let mut panelas = 8_u32;
        while let Some(pedido) = rx.recv().await {
            let Pedido::Reservar {
                produto,
                qtd,
                resposta,
            } = pedido;
            let r = if qtd <= panelas {
                panelas -= qtd;
                Ok(panelas)
            } else {
                Err(format!("só há {panelas} de {produto}"))
            };
            let _ = resposta.send(r); // quem pediu pode já ter desistido
        }
        println!("gestor: todos os emissores fecharam, stock final {panelas}");
    });

    for qtd in [5, 4, 3] {
        let (resp_tx, resp_rx) = oneshot::channel();
        let pedido = Pedido::Reservar {
            produto: "Conjunto de Panelas",
            qtd,
            resposta: resp_tx,
        };
        tx.send(pedido).await.expect("o gestor terminou");
        println!("reservar {qtd}: {:?}", resp_rx.await.expect("sem resposta"));
    }

    drop(tx);
    gestor.await.unwrap();
}
