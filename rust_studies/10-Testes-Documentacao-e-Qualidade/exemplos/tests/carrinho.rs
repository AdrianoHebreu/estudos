// Testes de integração: só veem a API pública, como quem usa a biblioteca.

use m10_exemplos::{Carrinho, ErroCarrinho, preco_em_cent, prestacoes};

#[test]
fn compra_completa_com_cupao() {
    let mut carrinho = Carrinho::new();
    let preco = preco_em_cent("49,90").expect("preço válido");
    carrinho.adicionar(4, preco, 1).unwrap();
    carrinho
        .adicionar(10, preco_em_cent("6,50").unwrap(), 2)
        .unwrap();
    assert_eq!(carrinho.unidades(), 3);
    assert_eq!(carrinho.total_cent(), 6290);
    assert_eq!(carrinho.total_com_cupao("DEZ"), Ok(5661));
}

#[test]
fn quantidade_zero_e_recusada() {
    let mut carrinho = Carrinho::new();
    assert_eq!(
        carrinho.adicionar(1, 1290, 0),
        Err(ErroCarrinho::QuantidadeInvalida)
    );
    assert_eq!(carrinho.total_cent(), 0);
}

#[test]
fn prestacoes_do_total_do_carrinho() {
    let mut carrinho = Carrinho::new();
    carrinho.adicionar(8, 8990, 1).unwrap();
    let valores = prestacoes(carrinho.total_cent(), 3);
    assert_eq!(valores.iter().sum::<u32>(), 8990);
}
