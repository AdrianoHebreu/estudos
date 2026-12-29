// Módulo 12 · Exemplo 06: tipos atómicos, fetch_add, update e try_update
// Executar: cargo run --bin 06-atomicos

use std::sync::atomic::{AtomicU32, AtomicUsize, Ordering};
use std::thread;

static VISITAS: AtomicUsize = AtomicUsize::new(0);

fn main() {
    thread::scope(|s| {
        for _ in 0..8 {
            s.spawn(|| {
                for _ in 0..1000 {
                    VISITAS.fetch_add(1, Ordering::Relaxed);
                }
            });
        }
    });
    println!("visitas: {}", VISITAS.load(Ordering::Relaxed));

    // update (1.95): aplica uma função ao valor de forma atómica.
    let maior = AtomicU32::new(0);
    let totais = [
        4070, 6480, 4450, 8990, 10880, 8689, 4750, 9980, 15890, 14500,
    ];
    thread::scope(|s| {
        for parte in totais.chunks(3) {
            let maior = &maior;
            s.spawn(move || {
                for &t in parte {
                    maior.update(Ordering::SeqCst, Ordering::SeqCst, |m| m.max(t));
                }
            });
        }
    });
    println!("maior encomenda: {}", maior.load(Ordering::SeqCst));

    // try_update: a função devolve None para recusar a alteração.
    let stock = AtomicU32::new(10); // Atlas Mundial
    for pedido in [4, 3, 5, 2] {
        let r = stock.try_update(Ordering::SeqCst, Ordering::SeqCst, |s| {
            s.checked_sub(pedido)
        });
        println!("pedido de {pedido}: {r:?}");
    }
    println!("stock final: {}", stock.load(Ordering::SeqCst));
}
