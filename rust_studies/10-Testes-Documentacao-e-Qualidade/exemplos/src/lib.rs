//! Carrinho de compras da loja, com testes unitários, de integração e doc-tests.
//!
//! Os preços estão sempre em cêntimos (`u32`).

use std::fmt;

/// Erros possíveis ao usar o carrinho.
#[derive(Debug, PartialEq)]
pub enum ErroCarrinho {
    /// A quantidade tem de ser pelo menos 1.
    QuantidadeInvalida,
    /// O produto já está no carrinho.
    ProdutoRepetido(u32),
    /// O código do cupão não existe.
    CupaoDesconhecido(String),
}

impl fmt::Display for ErroCarrinho {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            Self::QuantidadeInvalida => write!(f, "quantidade inválida"),
            Self::ProdutoRepetido(id) => write!(f, "produto repetido: {id}"),
            Self::CupaoDesconhecido(c) => write!(f, "cupão desconhecido: {c}"),
        }
    }
}

impl std::error::Error for ErroCarrinho {}

#[derive(Debug)]
struct Linha {
    produto_id: u32,
    preco_cent: u32,
    quantidade: u32,
}

/// Um carrinho de compras.
///
/// # Exemplo
///
/// ```
/// use m10_exemplos::Carrinho;
///
/// let mut carrinho = Carrinho::new();
/// carrinho.adicionar(1, 1290, 2).unwrap(); // 2 x Romance Policial
/// carrinho.adicionar(5, 1490, 1).unwrap(); // 1 x Carregador USB-C
/// assert_eq!(carrinho.total_cent(), 4070);
/// ```
#[derive(Debug, Default)]
pub struct Carrinho {
    linhas: Vec<Linha>,
}

impl Carrinho {
    /// Cria um carrinho vazio.
    pub fn new() -> Self {
        Carrinho::default()
    }

    /// Acrescenta um produto.
    ///
    /// # Errors
    ///
    /// Devolve [`ErroCarrinho::QuantidadeInvalida`] se `quantidade` for 0 e
    /// [`ErroCarrinho::ProdutoRepetido`] se o produto já estiver no carrinho.
    ///
    /// ```
    /// # use m10_exemplos::{Carrinho, ErroCarrinho};
    /// let mut carrinho = Carrinho::new();
    /// let resultado = carrinho.adicionar(1, 1290, 0);
    /// assert_eq!(resultado, Err(ErroCarrinho::QuantidadeInvalida));
    /// ```
    pub fn adicionar(
        &mut self,
        produto_id: u32,
        preco_cent: u32,
        quantidade: u32,
    ) -> Result<(), ErroCarrinho> {
        if quantidade == 0 {
            return Err(ErroCarrinho::QuantidadeInvalida);
        }
        if self.linhas.iter().any(|l| l.produto_id == produto_id) {
            return Err(ErroCarrinho::ProdutoRepetido(produto_id));
        }
        self.linhas.push(Linha {
            produto_id,
            preco_cent,
            quantidade,
        });
        Ok(())
    }

    /// Número de unidades no carrinho.
    pub fn unidades(&self) -> u32 {
        self.linhas.iter().map(|l| l.quantidade).sum()
    }

    /// Total em cêntimos, sem descontos.
    pub fn total_cent(&self) -> u32 {
        self.linhas
            .iter()
            .map(|l| l.preco_cent * l.quantidade)
            .sum()
    }

    /// Total depois de aplicar um cupão (`DEZ` dá 10 %, `PORTES` tira 399).
    ///
    /// ```
    /// # use m10_exemplos::Carrinho;
    /// let mut carrinho = Carrinho::new();
    /// carrinho.adicionar(4, 4990, 1)?;
    /// assert_eq!(carrinho.total_com_cupao("DEZ")?, 4491);
    /// # Ok::<(), m10_exemplos::ErroCarrinho>(())
    /// ```
    pub fn total_com_cupao(&self, codigo: &str) -> Result<u32, ErroCarrinho> {
        let total = self.total_cent();
        match codigo {
            "DEZ" => Ok(total - total / 10),
            "PORTES" => Ok(total.saturating_sub(399)),
            outro => Err(ErroCarrinho::CupaoDesconhecido(outro.to_string())),
        }
    }
}

/// Divide um total em `n` prestações; a última leva o resto dos cêntimos.
///
/// # Panics
///
/// Entra em pânico se `n` for 0.
///
/// ```
/// let p = m10_exemplos::prestacoes(8990, 3);
/// assert_eq!(p, vec![2996, 2996, 2998]);
/// ```
pub fn prestacoes(total_cent: u32, n: u32) -> Vec<u32> {
    assert!(n > 0, "o número de prestações tem de ser positivo");
    let base = total_cent / n;
    let mut valores = vec![base; n as usize];
    valores[n as usize - 1] = total_cent - base * (n - 1);
    valores
}

/// Converte um preço escrito em euros ("12,90" ou "12.90") em cêntimos.
///
/// ```
/// use m10_exemplos::preco_em_cent;
///
/// assert_eq!(preco_em_cent("12,90"), Some(1290));
/// assert_eq!(preco_em_cent("6.5"), Some(650));
/// assert_eq!(preco_em_cent("doze"), None);
/// ```
pub fn preco_em_cent(texto: &str) -> Option<u32> {
    let texto = texto.trim().replace(',', ".");
    let (euros, cent) = texto.split_once('.').unwrap_or((&texto, "0"));
    let cent = match cent.len() {
        1 => cent.parse::<u32>().ok()? * 10,
        2 => cent.parse::<u32>().ok()?,
        _ => return None,
    };
    Some(euros.parse::<u32>().ok()? * 100 + cent)
}

#[cfg(test)]
mod testes {
    use super::*;
    use std::assert_matches;

    #[test]
    fn carrinho_novo_esta_vazio() {
        let carrinho = Carrinho::new();
        assert_eq!(carrinho.total_cent(), 0);
        assert!(carrinho.linhas.is_empty()); // os testes veem os campos privados
    }

    #[test]
    fn total_da_encomenda_1() {
        let mut carrinho = Carrinho::new();
        carrinho.adicionar(1, 1290, 2).unwrap();
        carrinho.adicionar(5, 1490, 1).unwrap();
        assert_eq!(carrinho.total_cent(), 4070, "2 x 12,90 + 14,90");
        assert_ne!(carrinho.unidades(), 0);
    }

    #[test]
    fn produto_repetido_da_erro() {
        let mut carrinho = Carrinho::new();
        carrinho.adicionar(1, 1290, 1).unwrap();
        let erro = carrinho.adicionar(1, 1290, 3);
        assert_matches!(erro, Err(ErroCarrinho::ProdutoRepetido(1)));
    }

    #[test]
    fn cupao_desconhecido() {
        let carrinho = Carrinho::new();
        assert_matches!(
            carrinho.total_com_cupao("METADE"),
            Err(ErroCarrinho::CupaoDesconhecido(c)) if c == "METADE"
        );
    }

    #[test]
    #[should_panic(expected = "tem de ser positivo")]
    fn zero_prestacoes_entra_em_panico() {
        prestacoes(1000, 0);
    }

    // Um teste que devolve Result pode usar o operador ?.
    #[test]
    fn cupoes_com_interrogacao() -> Result<(), ErroCarrinho> {
        let mut carrinho = Carrinho::new();
        carrinho.adicionar(8, 8990, 1)?;
        assert_eq!(carrinho.total_com_cupao("PORTES")?, 8591);
        Ok(())
    }

    #[test]
    #[ignore = "lento: percorre 10 milhões de totais"]
    fn prestacoes_somam_sempre_o_total() {
        for total in 0..10_000_000 {
            assert_eq!(prestacoes(total, 7).iter().sum::<u32>(), total);
        }
    }
}
