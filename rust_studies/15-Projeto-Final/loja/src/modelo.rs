//! Os tipos da loja, lidos do loja.json com serde.

use std::fmt;
use std::fs;
use std::path::Path;
use std::str::FromStr;

use serde::{Deserialize, Serialize};

use crate::erros::LojaErro;

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct Categoria {
    pub id: u32,
    pub nome: String,
}

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct Cliente {
    pub id: u32,
    pub nome: String,
    pub email: Option<String>, // o Hugo Teixeira não tem email
    pub cidade: String,
    pub data_registo: String,
}

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct Produto {
    pub id: u32,
    pub nome: String,
    pub categoria_id: u32,
    pub preco_cent: u32,
    pub stock: u32,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Deserialize, Serialize)]
#[serde(rename_all = "lowercase")]
pub enum Estado {
    Pendente,
    Enviada,
    Entregue,
    Cancelada,
}

impl fmt::Display for Estado {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        let texto = match self {
            Estado::Pendente => "pendente",
            Estado::Enviada => "enviada",
            Estado::Entregue => "entregue",
            Estado::Cancelada => "cancelada",
        };
        f.pad(texto) // pad respeita a largura, como em {:<9}
    }
}

impl FromStr for Estado {
    type Err = String;

    fn from_str(s: &str) -> Result<Self, Self::Err> {
        match s.to_lowercase().as_str() {
            "pendente" => Ok(Estado::Pendente),
            "enviada" => Ok(Estado::Enviada),
            "entregue" => Ok(Estado::Entregue),
            "cancelada" => Ok(Estado::Cancelada),
            _ => Err(format!("estado desconhecido: {s}")),
        }
    }
}

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct Linha {
    pub produto_id: u32,
    pub quantidade: u32,
    pub preco_unitario_cent: u32,
}

impl Linha {
    pub fn total_cent(&self) -> u64 {
        u64::from(self.quantidade) * u64::from(self.preco_unitario_cent)
    }
}

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct Encomenda {
    pub id: u32,
    pub cliente_id: u32,
    pub data: String,
    pub estado: Estado,
    pub linhas: Vec<Linha>,
}

impl Encomenda {
    pub fn total_cent(&self) -> u64 {
        self.linhas.iter().map(Linha::total_cent).sum()
    }

    /// O mês da encomenda no formato AAAA-MM.
    pub fn mes(&self) -> &str {
        self.data.get(..7).unwrap_or(&self.data)
    }
}

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct Loja {
    pub categorias: Vec<Categoria>,
    pub clientes: Vec<Cliente>,
    pub produtos: Vec<Produto>,
    pub encomendas: Vec<Encomenda>,
}

impl Loja {
    pub fn de_json(texto: &str) -> Result<Loja, LojaErro> {
        Ok(serde_json::from_str(texto)?)
    }

    pub fn carregar(caminho: &Path) -> Result<Loja, LojaErro> {
        let texto = fs::read_to_string(caminho).map_err(|fonte| LojaErro::Io {
            caminho: caminho.display().to_string(),
            fonte,
        })?;
        Loja::de_json(&texto)
    }

    pub fn categoria(&self, id: u32) -> Option<&Categoria> {
        self.categorias.iter().find(|c| c.id == id)
    }

    pub fn produto(&self, id: u32) -> Option<&Produto> {
        self.produtos.iter().find(|p| p.id == id)
    }

    pub fn cliente(&self, id: u32) -> Option<&Cliente> {
        self.clientes.iter().find(|c| c.id == id)
    }

    /// O nome da categoria de um produto (ou "?" se os dados estiverem incoerentes).
    pub fn nome_categoria(&self, produto: &Produto) -> &str {
        self.categoria(produto.categoria_id)
            .map_or("?", |c| c.nome.as_str())
    }
}
