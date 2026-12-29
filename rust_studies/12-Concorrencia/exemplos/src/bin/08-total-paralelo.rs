// Módulo 12 · Exemplo 08: calcular o total das encomendas em paralelo
// Executar: cargo run --release --bin 08-total-paralelo

use std::thread;
use std::time::Instant;

// (quantidade, preço unitário em cêntimos) das linhas das 12 encomendas da loja
const LINHAS: [(u32, u32); 26] = [
    (2, 1290),
    (1, 1490),
    (1, 4990),
    (1, 1490),
    (1, 1850),
    (4, 650),
    (1, 8990),
    (1, 7900),
    (2, 1490),
    (1, 2999),
    (2, 2200),
    (1, 1290),
    (1, 3450),
    (2, 650),
    (1, 1290),
    (2, 1850),
    (1, 4990),
    (1, 2200),
    (2, 650),
    (3, 1490),
    (6, 650),
    (1, 8990),
    (2, 3450),
    (2, 4990),
    (3, 1290),
    (1, 650),
];

fn total(linhas: &[(u32, u32)]) -> u64 {
    linhas
        .iter()
        .map(|&(q, p)| u64::from(q) * u64::from(p))
        .sum()
}

fn main() {
    // 200 000 cópias das encomendas da loja: 5,2 milhões de linhas.
    let n = LINHAS.len() * 200_000;
    let linhas: Vec<(u32, u32)> = LINHAS.iter().copied().cycle().take(n).collect();
    let nucleos = thread::available_parallelism().map_or(4, |n| n.get());
    println!("linhas: {}, núcleos: {nucleos}", linhas.len());

    let inicio = Instant::now();
    let sequencial = total(&linhas);
    println!("sequencial: {sequencial} em {:?}", inicio.elapsed());

    let inicio = Instant::now();
    let tamanho = linhas.len().div_ceil(nucleos);
    let paralelo: u64 = thread::scope(|s| {
        let handles: Vec<_> = linhas
            .chunks(tamanho)
            .map(|parte| s.spawn(move || total(parte)))
            .collect();
        handles.into_iter().map(|h| h.join().unwrap()).sum()
    });
    println!("paralelo:   {paralelo} em {:?}", inicio.elapsed());
    println!("iguais? {}", sequencial == paralelo);
}
