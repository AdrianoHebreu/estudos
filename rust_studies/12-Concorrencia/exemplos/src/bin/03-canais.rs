// Módulo 12 · Exemplo 03: canais mpsc, várias threads a enviar para uma
// Executar: cargo run --bin 03-canais

use std::collections::BTreeMap;
use std::sync::mpsc;
use std::thread;

struct Venda {
    canal: &'static str,
    cent: u32,
}

fn main() {
    let (tx, rx) = mpsc::channel::<Venda>();
    let canais = [
        ("online", vec![1290, 1490, 2999]),
        ("loja física", vec![650, 3450]),
        ("telefone", vec![8990]),
    ];

    for (canal, vendas) in canais {
        let tx = tx.clone(); // um emissor por thread
        thread::spawn(move || {
            for cent in vendas {
                tx.send(Venda { canal, cent }).expect("o recetor fechou");
            }
        });
    }
    drop(tx); // sem isto, o for abaixo nunca terminaria

    let mut resumo: BTreeMap<&str, (u32, u32)> = BTreeMap::new();
    for venda in rx {
        let (n, total) = resumo.entry(venda.canal).or_default();
        *n += 1;
        *total += venda.cent;
    }
    for (canal, (n, total)) in &resumo {
        println!("{canal:<12} vendas: {n}  total: {total:>5} cêntimos");
    }
}
