// Módulo 07 · Exemplo 06: deixar de emprestar e passar a possuir
// Executar: cargo run --bin 06-possuir

use std::fs;

// Possui os dados: não tem lifetime e pode sair de qualquer função.
#[derive(Debug)]
struct Produto {
    nome: String,
    preco_cent: u32,
}

fn preco_em_cent(texto: &str) -> Option<u32> {
    let (euros, cent) = texto.split_once('.')?;
    Some(euros.parse::<u32>().ok()? * 100 + cent.parse::<u32>().ok()?)
}

// O texto do ficheiro morre no fim da função; os Produtos levam cópias.
fn carregar_produtos() -> Vec<Produto> {
    let caminho = concat!(
        env!("CARGO_MANIFEST_DIR"),
        "/../../00-Introducao/dados/produtos.csv"
    );
    let texto = fs::read_to_string(caminho).expect("não consegui ler produtos.csv");
    let mut produtos = Vec::new();
    for linha in texto.lines().skip(1) {
        let campos: Vec<&str> = linha.split(',').collect();
        if let (Some(nome), Some(preco)) = (campos.get(1), campos.get(3)) {
            produtos.push(Produto {
                nome: nome.to_string(), // &str -> String: cópia para o heap
                preco_cent: preco_em_cent(preco).unwrap_or(0),
            });
        }
    }
    produtos
}

fn main() {
    let produtos = carregar_produtos();
    println!("{:?}", produtos[2]);
    println!("O último é {}", produtos[produtos.len() - 1].nome);
    let mut total = 0;
    for p in &produtos {
        total += p.preco_cent;
    }
    println!(
        "{} produtos, soma dos preços: {total} cêntimos",
        produtos.len()
    );
}
