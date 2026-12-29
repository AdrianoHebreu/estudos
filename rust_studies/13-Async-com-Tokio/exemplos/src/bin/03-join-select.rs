// Módulo 13 · Exemplo 03: join!, select! e timeout
// Executar: cargo run --bin 03-join-select

use std::time::{Duration, Instant};
use tokio::time::{sleep, timeout};

async fn consultar(fonte: &str, ms: u64) -> String {
    sleep(Duration::from_millis(ms)).await;
    format!("{fonte} ({ms} ms)")
}

fn ms(inicio: Instant) -> u128 {
    (inicio.elapsed().as_millis() + 50) / 100 * 100
}

#[tokio::main]
async fn main() {
    // join!: corre os futures ao mesmo tempo e espera por todos.
    let inicio = Instant::now();
    let (a, b, c) = tokio::join!(
        consultar("stock", 300),
        consultar("preços", 200),
        consultar("clientes", 100)
    );
    println!("join!: {a}, {b}, {c} em ~{} ms", ms(inicio));

    // select!: fica com o primeiro que terminar e cancela os outros.
    let inicio = Instant::now();
    tokio::select! {
        r = consultar("armazém de Lisboa", 300) => println!("select!: {r}"),
        r = consultar("armazém do Porto", 100) => println!("select!: {r}"),
    }
    println!("select! demorou ~{} ms", ms(inicio));

    // timeout: desiste ao fim de um tempo máximo.
    match timeout(Duration::from_millis(150), consultar("pagamentos", 400)).await {
        Ok(r) => println!("timeout: chegou {r}"),
        Err(e) => println!("timeout: {e}"),
    }
}
