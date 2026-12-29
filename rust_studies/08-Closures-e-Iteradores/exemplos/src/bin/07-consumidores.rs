// Módulo 08 · Exemplo 07: consumidores
// Executar: cargo run --bin 07-consumidores

use std::collections::HashMap;

// (nome, categoria, preco_cent, stock)
const PRODUTOS: [(&str, &str, u32, u32); 6] = [
    ("Romance Policial", "Livros", 1290, 40),
    ("Atlas Mundial", "Livros", 2999, 10),
    ("Carregador USB-C", "Eletrónica", 1490, 100),
    ("Teclado Mecânico", "Eletrónica", 7900, 0),
    ("Conjunto de Panelas", "Casa", 8990, 8),
    ("Caneca de Cerâmica", "Casa", 650, 200),
];

fn main() {
    let valor_stock: u32 = PRODUTOS.iter().map(|p| p.2 * p.3).sum();
    println!("Valor do stock: {valor_stock} cêntimos");
    println!(
        "Sem stock: {}",
        PRODUTOS.iter().filter(|p| p.3 == 0).count()
    );

    let mais_barato = PRODUTOS.iter().min_by_key(|p| p.2).unwrap();
    let mais_caro = PRODUTOS.iter().max_by_key(|p| p.2).unwrap();
    println!("Mais barato: {}, mais caro: {}", mais_barato.0, mais_caro.0);

    println!(
        "Algum acima de 80 EUR? {}",
        PRODUTOS.iter().any(|p| p.2 > 8000)
    );
    println!("Todos com preço? {}", PRODUTOS.iter().all(|p| p.2 > 0));
    let casa = PRODUTOS.iter().find(|p| p.1 == "Casa");
    println!("find: {:?}", casa.map(|p| p.0));
    println!("position: {:?}", PRODUTOS.iter().position(|p| p.3 == 0));

    // fold: acumular a partir de um valor inicial.
    let unidades = PRODUTOS.iter().fold(0, |acc, p| acc + p.3);
    println!("Unidades em stock: {unidades}");

    // collect decide o resultado pelo tipo pedido.
    let precos: HashMap<&str, u32> = PRODUTOS.iter().map(|p| (p.0, p.2)).collect();
    println!("Preço do Atlas: {:?}", precos.get("Atlas Mundial"));
    let iniciais: String = PRODUTOS.iter().filter_map(|p| p.0.chars().next()).collect();
    println!("Iniciais: {iniciais}");

    // collect para Result: pára no primeiro erro.
    let bons: Result<Vec<u32>, _> = ["12", "7"].iter().map(|s| s.parse()).collect();
    let maus: Result<Vec<u32>, _> = ["12", "x"].iter().map(|s| s.parse()).collect();
    println!("{bons:?} {maus:?}");
}
