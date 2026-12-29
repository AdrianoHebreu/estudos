// Módulo 13 · Exemplo 02: tarefas com tokio::spawn e JoinHandle
// Executar: cargo run --bin 02-spawn

use std::time::{Duration, Instant};
use tokio::time::sleep;

async fn total_encomenda(total_cent: u32) -> u32 {
    sleep(Duration::from_millis(200)).await; // simula a leitura da encomenda
    total_cent
}

#[tokio::main]
async fn main() {
    let totais = [4070, 6480, 4450, 8990, 10880, 8689];

    let inicio = Instant::now();
    let mut handles = Vec::new();
    for t in totais {
        handles.push(tokio::spawn(total_encomenda(t)));
    }
    let mut soma = 0;
    for h in handles {
        soma += h.await.expect("a tarefa entrou em pânico");
    }
    let ms = (inicio.elapsed().as_millis() + 50) / 100 * 100;
    println!("soma: {soma}, 6 tarefas em ~{ms} ms");

    // As tarefas são baratas: dez mil a dormir ao mesmo tempo.
    let inicio = Instant::now();
    let handles: Vec<_> = (0..10_000)
        .map(|n| {
            tokio::spawn(async move {
                sleep(Duration::from_millis(100)).await;
                n % 2
            })
        })
        .collect();
    let mut impares = 0;
    for h in handles {
        impares += h.await.unwrap();
    }
    let ms = (inicio.elapsed().as_millis() + 50) / 100 * 100;
    println!("10000 tarefas: {impares} ímpares em ~{ms} ms");
}
