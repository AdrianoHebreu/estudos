//! Biblioteca da loja: o modelo de dados, os cálculos e os erros.
//!
//! A CLI (src/main.rs) só trata dos argumentos e da apresentação.

pub mod calculo;
pub mod erros;
pub mod modelo;

pub use erros::LojaErro;
pub use modelo::{Estado, Loja};
