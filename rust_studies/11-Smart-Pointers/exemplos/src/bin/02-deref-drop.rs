// Módulo 11 · Exemplo 02: os traits Deref e Drop
// Executar: cargo run --bin 02-deref-drop

use std::fmt::Debug;
use std::ops::Deref;

// Um smart pointer mínimo: guarda um valor e avisa quando é largado.
struct Registo<T: Debug> {
    nome: &'static str,
    valor: T,
}

impl<T: Debug> Registo<T> {
    fn new(nome: &'static str, valor: T) -> Self {
        Registo { nome, valor }
    }
}

impl<T: Debug> Deref for Registo<T> {
    type Target = T;

    fn deref(&self) -> &T {
        &self.valor
    }
}

impl<T: Debug> Drop for Registo<T> {
    fn drop(&mut self) {
        println!("[largado {} = {:?}]", self.nome, self.valor);
    }
}

fn saudar(nome: &str) {
    println!("Olá, {nome}!");
}

fn main() {
    let cliente = Registo::new("cliente", String::from("Ana Ribeiro"));
    let stock = Registo::new("stock", 40_u32);

    saudar(&cliente); // &Registo<String> -> &String -> &str
    println!(
        "stock + 5 = {}; o nome tem {} bytes",
        *stock + 5,
        cliente.len()
    );

    let carrinho = Registo::new("carrinho", vec![1290, 1490]);
    drop(carrinho); // larga já, sem esperar pelo fim do main
    println!("fim do main");
}
