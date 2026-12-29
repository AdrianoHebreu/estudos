//! Núcleo da loja: o modelo e as contas, sem nada de linha de comandos.

use serde::Deserialize;
use std::error::Error;

#[derive(Debug, Deserialize)]
pub struct Cliente {
    pub id: u32,
    pub nome: String,
    pub email: Option<String>,
}

#[derive(Debug, Deserialize)]
pub struct Linha {
    pub quantidade: u32,
    pub preco_unitario_cent: u32,
}

#[derive(Debug, Deserialize)]
pub struct Encomenda {
    pub id: u32,
    pub cliente_id: u32,
    pub data: String,
    pub estado: String,
    pub linhas: Vec<Linha>,
}

#[derive(Debug, Deserialize)]
pub struct Loja {
    pub clientes: Vec<Cliente>,
    pub encomendas: Vec<Encomenda>,
}

/// Lê e interpreta o loja.json.
pub fn carregar(caminho: &str) -> Result<Loja, Box<dyn Error>> {
    let texto = std::fs::read_to_string(caminho)?;
    Ok(serde_json::from_str(&texto)?)
}

impl Encomenda {
    /// Total da encomenda em cêntimos.
    pub fn total_cent(&self) -> u32 {
        self.linhas
            .iter()
            .map(|l| l.quantidade * l.preco_unitario_cent)
            .sum()
    }
}

impl Loja {
    /// As encomendas de um cliente.
    pub fn encomendas_de(&self, cliente_id: u32) -> Vec<&Encomenda> {
        self.encomendas
            .iter()
            .filter(|e| e.cliente_id == cliente_id)
            .collect()
    }
}

/// Formata cêntimos como euros (40,70).
pub fn euros(cent: u32) -> String {
    format!("{},{:02}", cent / 100, cent % 100)
}
