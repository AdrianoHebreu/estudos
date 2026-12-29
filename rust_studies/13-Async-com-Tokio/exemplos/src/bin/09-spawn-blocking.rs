// Módulo 13 · Exemplo 09: spawn_blocking para trabalho pesado de CPU
// Executar: cargo run --bin 09-spawn-blocking

use std::time::Duration;
use tokio::time::sleep;

// Trabalho de CPU: contar os números primos até n (sem nenhum .await).
fn contar_primos(n: u32) -> u32 {
    (2..=n)
        .filter(|&x| (2..).take_while(|d| d * d <= x).all(|d| x % d != 0))
        .count() as u32
}

#[tokio::main]
async fn main() {
    // O cálculo corre numa thread do conjunto de threads bloqueantes do Tokio.
    let calculo = tokio::task::spawn_blocking(|| contar_primos(300_000));

    // Entretanto, as tarefas async continuam a ser atendidas.
    for i in 1..=3 {
        sleep(Duration::from_millis(50)).await;
        println!("tarefa async: batimento {i}");
    }

    let primos = calculo.await.expect("o cálculo entrou em pânico");
    println!("primos até 300000: {primos}");
}
