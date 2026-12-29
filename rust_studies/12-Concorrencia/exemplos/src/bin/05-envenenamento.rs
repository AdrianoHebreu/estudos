// Módulo 12 · Exemplo 05: um Mutex envenenado por uma thread em pânico
// Executar: cargo run --bin 05-envenenamento

use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let caixa = Arc::new(Mutex::new(0_u32)); // total vendido, em cêntimos
    let c = Arc::clone(&caixa);
    let resultado = thread::Builder::new()
        .name("caixa-2".to_string())
        .spawn(move || {
            let mut total = c.lock().unwrap();
            *total += 1290;
            panic!("leitor de cartões avariado");
        })
        .unwrap()
        .join();

    println!("a thread falhou? {}", resultado.is_err());
    println!("envenenado? {}", caixa.is_poisoned());
    match caixa.lock() {
        Ok(total) => println!("total: {total}"),
        Err(veneno) => println!("lock() deu Err; o valor: {}", veneno.into_inner()),
    }
    caixa.clear_poison();
    println!("depois de clear_poison: {}", caixa.is_poisoned());
}
