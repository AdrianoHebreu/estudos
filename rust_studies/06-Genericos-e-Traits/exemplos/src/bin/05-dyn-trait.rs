// Módulo 06 · Exemplo 05: dyn Trait e despacho dinâmico
// Executar: cargo run --bin 05-dyn-trait

use std::fmt::Debug;
use std::mem::size_of;

// Debug é um supertrait: quem implementa Desconto tem de implementar Debug.
trait Desconto: Debug {
    fn aplicar(&self, cent: u32) -> u32;
}

#[derive(Debug)]
struct Percentagem(u32);

#[derive(Debug)]
struct ValorFixo(u32);

impl Desconto for Percentagem {
    fn aplicar(&self, cent: u32) -> u32 {
        cent - cent * self.0 / 100
    }
}

impl Desconto for ValorFixo {
    fn aplicar(&self, cent: u32) -> u32 {
        cent.saturating_sub(self.0)
    }
}

// Aceita qualquer Desconto, escolhido em tempo de execução.
fn mostrar(desconto: &dyn Desconto, cent: u32) {
    println!("{desconto:?}: {cent} -> {}", desconto.aplicar(cent));
}

fn main() {
    // Tipos diferentes no mesmo Vec: cada Box guarda um valor e a sua vtable.
    let descontos: Vec<Box<dyn Desconto>> = vec![
        Box::new(Percentagem(10)),
        Box::new(ValorFixo(500)),
        Box::new(ValorFixo(9000)),
    ];
    for d in &descontos {
        mostrar(d.as_ref(), 4990);
    }

    println!("&dyn Desconto ocupa {} bytes", size_of::<&dyn Desconto>());

    // Upcasting (desde a 1.86): &dyn Desconto passa a &dyn Debug.
    let so_debug: &dyn Debug = descontos[0].as_ref();
    println!("Como Debug: {so_debug:?}");
}
