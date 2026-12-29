// Módulo 10 · Exemplo 02: medir o tempo com std::time::Instant
// Executar: cargo run --release --bin 02-medir

use std::collections::HashMap;
use std::hint::black_box;
use std::time::{Duration, Instant};

// Corre `f` várias vezes e devolve o tempo médio por execução.
fn medir(nome: &str, repeticoes: u32, mut f: impl FnMut()) -> Duration {
    f(); // aquecimento: a primeira execução costuma ser mais lenta
    let inicio = Instant::now();
    for _ in 0..repeticoes {
        f();
    }
    let media = inicio.elapsed() / repeticoes;
    println!("{nome:<24} {media:>12.2?} por execução");
    media
}

fn main() {
    // 10 000 produtos fictícios: (id, preco_cent).
    let produtos: Vec<(u32, u32)> = (1..=10_000).map(|id| (id, id % 9000)).collect();
    let indice: HashMap<u32, u32> = produtos.iter().copied().collect();
    let pedidos: Vec<u32> = (1..=1_000).map(|i| i * 9 % 10_000 + 1).collect();

    let vec = medir("procurar no Vec", 200, || {
        let mut total = 0u64;
        for id in &pedidos {
            let preco = produtos.iter().find(|p| p.0 == *id).map_or(0, |p| p.1);
            total += u64::from(preco);
        }
        black_box(total);
    });
    let mapa = medir("procurar no HashMap", 200, || {
        let mut total = 0u64;
        for id in &pedidos {
            total += u64::from(indice.get(black_box(id)).copied().unwrap_or(0));
        }
        black_box(total);
    });
    println!(
        "O HashMap foi cerca de {:.0} vezes mais rápido",
        vec.as_secs_f64() / mapa.as_secs_f64()
    );
}
