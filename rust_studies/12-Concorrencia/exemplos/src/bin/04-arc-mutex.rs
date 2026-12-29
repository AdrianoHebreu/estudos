// Módulo 12 · Exemplo 04: estado partilhado com Arc, Mutex e RwLock
// Executar: cargo run --bin 04-arc-mutex

use std::collections::BTreeMap;
use std::sync::{Arc, Mutex, RwLock};
use std::thread;

fn main() {
    let stock = Arc::new(Mutex::new(BTreeMap::from([
        ("Caneca de Cerâmica", 200),
        ("Carregador USB-C", 100),
    ])));

    let mut handles = Vec::new();
    for caixa in 1..=4 {
        let stock = Arc::clone(&stock);
        handles.push(thread::spawn(move || {
            for _ in 0..25 {
                let mut s = stock.lock().unwrap();
                *s.get_mut("Caneca de Cerâmica").unwrap() -= 1;
                *s.get_mut("Carregador USB-C").unwrap() -= caixa % 2;
            } // o guarda é largado aqui e o Mutex fica livre
        }));
    }
    for h in handles {
        h.join().unwrap();
    }
    println!("stock final: {:?}", stock.lock().unwrap());

    // RwLock: vários leitores ao mesmo tempo, ou um só escritor.
    let precos = Arc::new(RwLock::new(vec![1290, 1850, 2999]));
    let leitores: Vec<_> = (0..3)
        .map(|i| {
            let precos = Arc::clone(&precos);
            thread::spawn(move || precos.read().unwrap()[i])
        })
        .collect();
    let lidos: Vec<u32> = leitores.into_iter().map(|h| h.join().unwrap()).collect();
    precos.write().unwrap().push(4990);
    println!("lidos: {lidos:?}; depois: {:?}", precos.read().unwrap());
}
