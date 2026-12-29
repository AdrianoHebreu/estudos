//! O tipo de erro da biblioteca.

use std::error::Error;
use std::fmt;
use std::io;

#[derive(Debug)]
pub enum LojaErro {
    /// Não foi possível ler o ficheiro de dados.
    Io { caminho: String, fonte: io::Error },
    /// O JSON não tem o formato esperado.
    Json(serde_json::Error),
    /// Não há nenhuma categoria com este nome.
    CategoriaDesconhecida(String),
    /// Não há nenhum cliente com este id.
    ClienteDesconhecido(u32),
}

impl fmt::Display for LojaErro {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            LojaErro::Io { caminho, fonte } => {
                write!(f, "não consegui ler {caminho}: {fonte}")
            }
            LojaErro::Json(e) => write!(f, "JSON inválido: {e}"),
            LojaErro::CategoriaDesconhecida(nome) => {
                write!(f, "a categoria {nome} não existe")
            }
            LojaErro::ClienteDesconhecido(id) => write!(f, "o cliente {id} não existe"),
        }
    }
}

impl Error for LojaErro {
    fn source(&self) -> Option<&(dyn Error + 'static)> {
        match self {
            LojaErro::Io { fonte, .. } => Some(fonte),
            LojaErro::Json(e) => Some(e),
            _ => None,
        }
    }
}

impl From<serde_json::Error> for LojaErro {
    fn from(e: serde_json::Error) -> Self {
        LojaErro::Json(e)
    }
}
