// Módulo 13 · Exemplo 08: closures async (estáveis desde a 1.85)
// Executar: cargo run --bin 08-closures-async

use std::time::Duration;
use tokio::time::sleep;

// Aceita qualquer closure async que transforme um id de produto num preço.
async fn somar_precos(ids: &[u32], buscar: impl AsyncFn(u32) -> u32) -> u32 {
    let mut total = 0;
    for &id in ids {
        total += buscar(id).await;
    }
    total
}

#[tokio::main]
async fn main() {
    let precos = [(1, 1290), (5, 1490), (10, 650)];

    // A closure async empresta `precos`: não precisa de move nem de clone.
    let buscar = async |id: u32| -> u32 {
        sleep(Duration::from_millis(20)).await; // simula uma consulta
        precos.iter().find(|(p, _)| *p == id).map_or(0, |&(_, c)| c)
    };
    println!("preço do produto 5: {}", buscar(5).await);
    println!(
        "2 x produto 1 + produto 10: {}",
        somar_precos(&[1, 1, 10], buscar).await
    );

    // Também pode alterar o que captura (AsyncFnMut).
    let mut consultas = Vec::new();
    let mut registar = async |id: u32| {
        sleep(Duration::from_millis(10)).await;
        consultas.push(id);
    };
    registar(5).await;
    registar(1).await;
    println!("consultas registadas: {consultas:?}");
    println!("ainda posso usar precos: {} produtos", precos.len());
}
