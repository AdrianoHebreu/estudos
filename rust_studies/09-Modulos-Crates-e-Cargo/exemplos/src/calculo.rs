//! Cálculos sobre produtos. O submódulo iva está em calculo/iva.rs.

pub mod iva;

use crate::modelo::Produto;

/// Valor do stock de uma lista de produtos, em cêntimos.
pub fn valor_stock(produtos: &[Produto]) -> u32 {
    produtos.iter().map(|p| p.preco_cent * p.stock()).sum()
}

/// Tenta vender; devolve false se não houver stock.
pub fn vender(produto: &mut Produto, quantidade: u32) -> bool {
    produto.retirar(quantidade) // pub(crate): permitido dentro do crate
}

// Privada: só este módulo e os seus filhos (iva) a veem.
// Recebe décimos de cêntimo e arredonda ao cêntimo mais próximo.
fn arredondar_ao_centimo(decimos: u32) -> u32 {
    (decimos + 5) / 10
}
