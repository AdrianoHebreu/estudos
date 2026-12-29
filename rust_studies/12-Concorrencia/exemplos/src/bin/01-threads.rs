// Módulo 12 · Exemplo 01: criar threads com spawn e esperar por elas com join
// Executar: cargo run --bin 01-threads

use std::thread;

fn main() {
    // Totais das 12 encomendas da loja, em cêntimos.
    let totais = vec![
        4070, 6480, 4450, 8990, 10880, 8689, 4750, 9980, 3500, 8370, 15890, 14500,
    ];

    let mut handles = Vec::new();
    for (n, parte) in totais.chunks(4).enumerate() {
        let parte = parte.to_vec(); // cada thread fica com a sua cópia
        let handle = thread::spawn(move || {
            let soma: u32 = parte.iter().sum();
            (n, parte.len(), soma)
        });
        handles.push(handle);
    }

    let mut total = 0;
    for handle in handles {
        let (n, qtd, soma) = handle.join().expect("a thread entrou em pânico");
        println!("thread {n}: {qtd} encomendas, {soma} cêntimos");
        total += soma;
    }
    println!(
        "total: {total} cêntimos ({},{:02} EUR)",
        total / 100,
        total % 100
    );
}
