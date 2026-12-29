// Módulo 12 · Exemplo 07: OnceLock e LazyLock, inicializar uma só vez
// Executar: cargo run --bin 07-oncelock-lazylock

use std::collections::HashMap;
use std::sync::{LazyLock, OnceLock};
use std::thread;

static NOME_LOJA: OnceLock<String> = OnceLock::new();

static IVA: LazyLock<HashMap<&str, u32>> = LazyLock::new(|| {
    println!("(a construir a tabela de IVA)");
    HashMap::from([("Livros", 6), ("Eletrónica", 23), ("Casa", 23)])
});

fn main() {
    let nome = NOME_LOJA.get_or_init(|| String::from("Loja do Curso"));
    println!("loja: {nome}");
    let outra = NOME_LOJA.set(String::from("Outra Loja"));
    println!("segundo set aceite? {}", outra.is_ok());

    let taxas: Vec<u32> = thread::scope(|s| {
        let handles = ["Livros", "Eletrónica", "Casa"].map(|c| s.spawn(move || IVA[c]));
        handles.into_iter().map(|h| h.join().unwrap()).collect()
    });
    println!("taxas: {taxas:?}");
}
