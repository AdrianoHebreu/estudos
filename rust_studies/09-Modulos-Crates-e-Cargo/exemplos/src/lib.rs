//! Biblioteca do módulo 09: o modelo e os cálculos da loja.

pub mod calculo;
pub mod modelo;

// Reexportação: quem usa a biblioteca escreve m09_exemplos::Produto.
pub use modelo::Produto;
