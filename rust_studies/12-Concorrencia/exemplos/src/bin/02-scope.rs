// Módulo 12 · Exemplo 02: threads com âmbito (thread::scope) que emprestam dados
// Executar: cargo run --bin 02-scope

use std::thread;

fn main() {
    let totais = [
        4070_u32, 6480, 4450, 8990, 10880, 8689, 4750, 9980, 3500, 8370, 15890, 14500,
    ];

    // As threads do scope podem emprestar variáveis locais (sem move nem Arc).
    let (a, b) = totais.split_at(6);
    let (soma_a, soma_b) = thread::scope(|s| {
        let h1 = s.spawn(|| a.iter().sum::<u32>());
        let h2 = s.spawn(|| b.iter().sum::<u32>());
        (h1.join().unwrap(), h2.join().unwrap())
    });
    println!("metades: {soma_a} + {soma_b} = {}", soma_a + soma_b);

    // Cada thread altera a sua parte do array (empréstimos &mut que não se sobrepõem).
    let mut precos = [
        1290_u32, 1850, 2999, 4990, 1490, 7900, 2200, 8990, 3450, 650,
    ];
    thread::scope(|s| {
        for parte in precos.chunks_mut(4) {
            s.spawn(move || {
                for p in parte {
                    *p = *p * 90 / 100;
                }
            });
        }
    }); // aqui todas as threads já terminaram
    println!("com 10% de desconto: {precos:?}");
}
