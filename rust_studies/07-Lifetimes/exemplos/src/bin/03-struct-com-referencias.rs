// Módulo 07 · Exemplo 03: uma struct que guarda referências
// Executar: cargo run --bin 03-struct-com-referencias

use std::fs;

// Uma LinhaCsv não pode viver mais do que o texto de onde saiu ('a).
#[derive(Debug)]
struct LinhaCsv<'a> {
    nome: &'a str,
    preco: &'a str,
    stock: &'a str,
}

fn analisar(linha: &str) -> Option<LinhaCsv<'_>> {
    let mut campos = linha.split(',');
    let _id = campos.next()?;
    let nome = campos.next()?;
    let _categoria = campos.next()?;
    let preco = campos.next()?;
    let stock = campos.next()?;
    Some(LinhaCsv { nome, preco, stock })
}

fn main() {
    let caminho = concat!(
        env!("CARGO_MANIFEST_DIR"),
        "/../../00-Introducao/dados/produtos.csv"
    );
    let texto = fs::read_to_string(caminho).expect("não consegui ler produtos.csv");

    // Nenhuma String nova: cada campo aponta para dentro de `texto`.
    let mut linhas = Vec::new();
    for linha in texto.lines().skip(1) {
        if let Some(l) = analisar(linha) {
            linhas.push(l);
        }
    }

    println!("{:?}", linhas[0]);
    for l in &linhas {
        if l.stock == "0" {
            println!("Sem stock: {} ({} EUR)", l.nome, l.preco);
        }
    }
    println!(
        "{} linhas, todas a apontar para o mesmo texto",
        linhas.len()
    );
}
