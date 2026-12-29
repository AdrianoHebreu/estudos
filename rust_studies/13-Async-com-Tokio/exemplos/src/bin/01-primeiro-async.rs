// Módulo 13 · Exemplo 01: async fn, .await e o runtime do Tokio
// Executar: cargo run --bin 01-primeiro-async

use std::time::{Duration, Instant};
use tokio::time::sleep;

// Simula uma consulta lenta (por exemplo, a uma base de dados).
async fn buscar_stock(produto: &str, ms: u64) -> u32 {
    sleep(Duration::from_millis(ms)).await;
    println!("  respondeu: {produto}");
    match produto {
        "Atlas Mundial" => 10,
        "Manta de Sofá" => 20,
        _ => 0,
    }
}

fn arredondar(d: Duration) -> u128 {
    (d.as_millis() + 50) / 100 * 100
}

#[tokio::main]
async fn main() {
    // Criar o future não executa nada: os futures são preguiçosos.
    let futuro = buscar_stock("Atlas Mundial", 300);
    println!("future criado, ainda nada aconteceu");
    let stock = futuro.await;
    println!("stock do atlas: {stock}");

    // Dois .await seguidos: o segundo só começa quando o primeiro acaba.
    let inicio = Instant::now();
    let a = buscar_stock("Atlas Mundial", 300).await;
    let b = buscar_stock("Manta de Sofá", 200).await;
    println!(
        "sequencial: {} unidades em ~{} ms",
        a + b,
        arredondar(inicio.elapsed())
    );
}
