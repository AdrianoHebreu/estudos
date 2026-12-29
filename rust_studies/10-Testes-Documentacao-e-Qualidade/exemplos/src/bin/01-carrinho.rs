// Módulo 10 · Exemplo 01: usar a biblioteca testada
// Executar: cargo run --bin 01-carrinho   (os testes: cargo test)

use m10_exemplos::{Carrinho, prestacoes};

fn main() {
    let mut carrinho = Carrinho::new();
    carrinho.adicionar(1, 1290, 2).expect("produto novo");
    carrinho.adicionar(5, 1490, 1).expect("produto novo");
    println!("Total: {} cêntimos", carrinho.total_cent());

    if let Err(e) = carrinho.adicionar(1, 1290, 1) {
        println!("Erro: {e}");
    }
    match carrinho.total_com_cupao("METADE") {
        Ok(total) => println!("Com cupão: {total}"),
        Err(e) => println!("Erro: {e}"),
    }
    println!(
        "Em 3 prestações: {:?}",
        prestacoes(carrinho.total_cent(), 3)
    );
}
