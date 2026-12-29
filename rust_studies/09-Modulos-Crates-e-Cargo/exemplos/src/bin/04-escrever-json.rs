// Módulo 09 · Exemplo 04: gerar JSON com Serialize e atributos do serde
// Executar: cargo run --bin 04-escrever-json

use serde::Serialize;

#[derive(Serialize)]
struct ResumoCliente {
    nome: String,
    #[serde(rename = "totalCent")] // nome diferente no JSON
    total_cent: u32,
    #[serde(skip_serializing_if = "Option::is_none")] // omite se for None
    email: Option<String>,
    encomendas: Vec<u32>,
}

fn main() -> Result<(), serde_json::Error> {
    let resumos = [
        ResumoCliente {
            nome: String::from("Ana Ribeiro"),
            total_cent: 18500,
            email: Some(String::from("ana.ribeiro@exemplo.pt")),
            encomendas: vec![1, 3, 8],
        },
        ResumoCliente {
            nome: String::from("Hugo Teixeira"),
            total_cent: 0,
            email: None,
            encomendas: vec![],
        },
    ];
    println!("{}", serde_json::to_string(&resumos[1])?);
    println!("{}", serde_json::to_string_pretty(&resumos[0])?);
    Ok(())
}
