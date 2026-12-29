// Módulo 09 · Exemplo 03: ler o loja.json com serde e serde_json
// Executar: cargo run --bin 03-ler-loja-json

use serde::Deserialize;
use std::error::Error;
use std::fs;

#[derive(Debug, Deserialize)]
struct Cliente {
    id: u32,
    nome: String,
    email: Option<String>, // null no JSON vira None
    cidade: String,
}

#[derive(Debug, Deserialize)]
struct Linha {
    quantidade: u32,
    preco_unitario_cent: u32,
}

#[derive(Debug, Deserialize)]
struct Encomenda {
    id: u32,
    cliente_id: u32,
    estado: String,
    linhas: Vec<Linha>,
}

// Os campos que não declaras (categorias, produtos, data...) são ignorados.
#[derive(Debug, Deserialize)]
struct Loja {
    clientes: Vec<Cliente>,
    encomendas: Vec<Encomenda>,
}

fn main() -> Result<(), Box<dyn Error>> {
    let caminho = concat!(
        env!("CARGO_MANIFEST_DIR"),
        "/../../00-Introducao/dados/loja.json"
    );
    let texto = fs::read_to_string(caminho)?;
    let loja: Loja = serde_json::from_str(&texto)?;

    println!(
        "{} clientes, {} encomendas",
        loja.clientes.len(),
        loja.encomendas.len()
    );
    for c in loja.clientes.iter().filter(|c| c.email.is_none()) {
        println!("Sem email: {} ({}), cliente {}", c.nome, c.cidade, c.id);
    }
    let e = &loja.encomendas[0];
    let total: u32 = e
        .linhas
        .iter()
        .map(|l| l.quantidade * l.preco_unitario_cent)
        .sum();
    println!(
        "Encomenda {} do cliente {}: {} ({total} cêntimos)",
        e.id, e.cliente_id, e.estado
    );

    // Um erro de formato é um Result, não um pânico.
    let mau: Result<Cliente, _> = serde_json::from_str(r#"{"id": "um"}"#);
    println!("JSON inválido: {}", mau.unwrap_err());
    Ok(())
}
