// Módulo 00 · Exemplo 03: ler o ficheiro produtos.csv da loja
// Executar: cargo run --bin 03-ler-produtos

use std::fs;

fn main() {
    let caminho = concat!(env!("CARGO_MANIFEST_DIR"), "/../dados/produtos.csv");
    let texto = fs::read_to_string(caminho).expect("não consegui ler produtos.csv");

    // A primeira linha é o cabeçalho; as outras são produtos.
    for linha in texto.lines().skip(1) {
        let campos: Vec<&str> = linha.split(',').collect();
        let nome = campos[1];
        let preco = campos[3];
        let stock = campos[4];
        println!("{nome:<24} {preco:>6} EUR  stock {stock:>3}");
    }
}
