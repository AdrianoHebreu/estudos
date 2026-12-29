// Módulo 09 · Exemplo 02: uma binária que usa a biblioteca do mesmo pacote
// Executar: cargo run --bin 02-biblioteca

use m09_exemplos::Produto; // reexportado em lib.rs
use m09_exemplos::calculo::{self, iva};

fn main() {
    let mut produtos = vec![
        Produto::new(1, "Romance Policial", 1290, 40),
        Produto::new(6, "Teclado Mecânico", 7900, 0),
        Produto::new(10, "Caneca de Cerâmica", 650, 200),
    ];
    println!(
        "Valor do stock: {} cêntimos",
        calculo::valor_stock(&produtos)
    );

    let vendeu = calculo::vender(&mut produtos[0], 3);
    println!(
        "Vendeu 3 romances? {vendeu}; stock agora {}",
        produtos[0].stock()
    );
    println!("Vendeu 1 teclado? {}", calculo::vender(&mut produtos[1], 1));

    for p in &produtos {
        println!(
            "{:<20} {:>5} -> {:>5} com IVA",
            p.nome,
            p.preco_cent,
            iva::com_iva(p.preco_cent)
        );
    }
    println!("Taxa: {} %", iva::TAXA_NORMAL);
}
