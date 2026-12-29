// Módulo 11 · Exemplo 01: Box, valores no heap e tipos recursivos
// Executar: cargo run --bin 01-box

use std::fmt::Display;
use std::mem::size_of;

// Um preço pode ser fixo ou construído a partir de outros preços.
#[derive(Debug)]
enum Preco {
    Fixo(u32),
    Vezes(u32, Box<Preco>),
    Desconto(u32, Box<Preco>), // percentagem
    Soma(Box<Preco>, Box<Preco>),
}

impl Preco {
    fn calcular(&self) -> u32 {
        match self {
            Preco::Fixo(cent) => *cent,
            Preco::Vezes(n, p) => n * p.calcular(),
            Preco::Desconto(pct, p) => p.calcular() * (100 - pct) / 100,
            Preco::Soma(a, b) => a.calcular() + b.calcular(),
        }
    }
}

fn main() {
    let preco = Box::new(1290_u32);
    println!("Box<u32> = {preco}, mais 10 = {}", *preco + 10);
    let (a, b) = (size_of::<Box<u32>>(), size_of::<Box<[u32; 1000]>>());
    println!("Box<u32>: {a} bytes, Box<[u32; 1000]>: {b} bytes");

    // Encomenda 1 (2 x Romance Policial + Carregador USB-C) com 10% de desconto
    let encomenda = Preco::Desconto(
        10,
        Box::new(Preco::Soma(
            Box::new(Preco::Vezes(2, Box::new(Preco::Fixo(1290)))),
            Box::new(Preco::Fixo(1490)),
        )),
    );
    println!("{encomenda:?}");
    println!("total: {} cêntimos", encomenda.calcular());

    // Box<dyn Trait>: valores de tipos diferentes na mesma coleção
    let etiquetas: Vec<Box<dyn Display>> =
        vec![Box::new("Atlas Mundial"), Box::new(2999), Box::new('€')];
    let texto: Vec<String> = etiquetas.iter().map(|e| format!("[{e}]")).collect();
    println!("{}", texto.join(" "));
}
