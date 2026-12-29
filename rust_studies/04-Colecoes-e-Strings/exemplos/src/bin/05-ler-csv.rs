// Módulo 04 · Exemplo 05: ler o produtos.csv para um Vec de structs
// Executar: cargo run --bin 05-ler-csv

use std::fs;

#[derive(Debug)]
struct Produto {
    id: u32,
    nome: String,
    categoria_id: u32,
    preco_cent: u32,
    stock: u32,
}

// "12.90" -> 1290. Os erros a sério ficam para o módulo 05.
fn preco_para_cent(texto: &str) -> u32 {
    let (euros, cent) = texto.split_once('.').expect("preço sem ponto");
    let euros: u32 = euros.parse().expect("euros inválidos");
    let cent: u32 = cent.parse().expect("cêntimos inválidos");
    euros * 100 + cent
}

fn ler_produtos(texto: &str) -> Vec<Produto> {
    let mut produtos = Vec::new();
    for linha in texto.lines().skip(1) {
        let campos: Vec<&str> = linha.split(',').collect();
        produtos.push(Produto {
            id: campos[0].parse().expect("id inválido"),
            nome: campos[1].to_string(),
            categoria_id: campos[2].parse().expect("categoria inválida"),
            preco_cent: preco_para_cent(campos[3]),
            stock: campos[4].parse().expect("stock inválido"),
        });
    }
    produtos
}

fn main() {
    let caminho = concat!(
        env!("CARGO_MANIFEST_DIR"),
        "/../../00-Introducao/dados/produtos.csv"
    );
    let texto = fs::read_to_string(caminho).expect("não consegui ler produtos.csv");
    let mut produtos = ler_produtos(&texto);
    let primeiro = &produtos[0];
    println!(
        "{} produtos; o primeiro é o {}",
        produtos.len(),
        primeiro.nome
    );

    produtos.sort_by_key(|p| p.preco_cent);
    println!(
        "Mais barato: {}; mais caro: {}",
        produtos[0].nome, produtos[9].nome
    );

    let mut valor_stock: u64 = 0;
    for p in &produtos {
        valor_stock += u64::from(p.preco_cent) * u64::from(p.stock);
    }
    println!(
        "Valor do stock: {},{:02} EUR",
        valor_stock / 100,
        valor_stock % 100
    );

    produtos.retain(|p| p.stock < 10);
    for p in &produtos {
        println!(
            "Stock baixo: {} (id {}, categoria {}): {}",
            p.nome, p.id, p.categoria_id, p.stock
        );
    }
}
