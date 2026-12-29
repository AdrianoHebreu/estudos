//! Testes de integração: a biblioteca com os dados reais e o executável.

use std::path::Path;
use std::process::Command;

use loja::calculo;
use loja::{Estado, Loja, LojaErro};

fn loja() -> Loja {
    let caminho = Path::new(env!("CARGO_MANIFEST_DIR")).join("dados/loja.json");
    Loja::carregar(&caminho).expect("dados/loja.json")
}

#[test]
fn le_todos_os_dados() {
    let l = loja();
    assert_eq!(l.categorias.len(), 3);
    assert_eq!(l.clientes.len(), 8);
    assert_eq!(l.produtos.len(), 10);
    assert_eq!(l.encomendas.len(), 12);
    assert_eq!(l.cliente(8).unwrap().email, None); // o Hugo não tem email
}

#[test]
fn relatorio_bate_certo() {
    let r = calculo::relatorio(&loja());
    assert_eq!(r.encomendas, 11);
    assert_eq!(r.total_cent, 91559);
    assert_eq!(r.por_categoria["Livros"], 17579);
    assert_eq!(r.por_mes["2025-03"], 19569);
    assert_eq!(r.por_categoria.values().sum::<u64>(), r.total_cent);
}

#[test]
fn filtros_de_encomendas() {
    let l = loja();
    let da_ana = calculo::filtrar_encomendas(&l, Some(1), None).unwrap();
    assert_eq!(da_ana.iter().map(|e| e.id).collect::<Vec<_>>(), [1, 3, 8]);
    let pendentes =
        calculo::filtrar_encomendas(&l, None, Some(Estado::Pendente)).unwrap();
    assert_eq!(pendentes.len(), 3);
    assert!(matches!(
        calculo::filtrar_encomendas(&l, Some(99), None),
        Err(LojaErro::ClienteDesconhecido(99))
    ));
}

#[test]
fn executavel_relatorio() {
    let saida = Command::new(env!("CARGO_BIN_EXE_loja"))
        .arg("relatorio")
        .output()
        .expect("correr o loja");
    assert!(saida.status.success());
    let texto = String::from_utf8(saida.stdout).unwrap();
    assert!(texto.contains("915,59 EUR"));
}

#[test]
fn executavel_falha_com_cliente_inexistente() {
    let saida = Command::new(env!("CARGO_BIN_EXE_loja"))
        .args(["encomendas", "--cliente", "99"])
        .output()
        .expect("correr o loja");
    assert!(!saida.status.success());
    let erro = String::from_utf8(saida.stderr).unwrap();
    assert_eq!(erro.trim(), "erro: o cliente 99 não existe");
}
