// Módulo 13 · Exemplo 05: o Mutex do Tokio e o Mutex da std em código async
// Executar: cargo run --bin 05-mutex

use std::sync::Arc;
use std::time::Duration;
use tokio::sync::Mutex;
use tokio::time::sleep;

#[tokio::main]
async fn main() {
    // Mutex do Tokio: lock().await espera sem bloquear a thread,
    // e o guarda pode atravessar um .await.
    let carrinho = Arc::new(Mutex::new(Vec::<&str>::new()));
    let produtos = ["Atlas Mundial", "Manta de Sofá", "Caneca de Cerâmica"];
    let mut handles = Vec::new();
    for (i, produto) in produtos.into_iter().enumerate() {
        let carrinho = Arc::clone(&carrinho);
        handles.push(tokio::spawn(async move {
            sleep(Duration::from_millis(50 * i as u64)).await;
            let mut c = carrinho.lock().await;
            sleep(Duration::from_millis(10)).await; // por exemplo, gravar numa BD
            c.push(produto);
        }));
    }
    for h in handles {
        h.await.unwrap();
    }
    println!("carrinho: {:?}", carrinho.lock().await);

    // Mutex da std: serve se o guarda nunca atravessar um .await.
    let visitas = Arc::new(std::sync::Mutex::new(0));
    let mut handles = Vec::new();
    for _ in 0..100 {
        let visitas = Arc::clone(&visitas);
        handles.push(tokio::spawn(async move {
            *visitas.lock().unwrap() += 1; // o guarda é largado no fim da instrução
        }));
    }
    for h in handles {
        h.await.unwrap();
    }
    println!("visitas: {}", visitas.lock().unwrap());
}
