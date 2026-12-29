// Módulo 05 · Exemplo 05: Box<dyn Error> e main que devolve Result
// Executar: cargo run --bin 05-box-dyn-error  (ou: -- ficheiro-que-nao-existe.csv)

use std::error::Error;
use std::fs;

// Box<dyn Error> aceita qualquer tipo de erro: io::Error, ParseIntError, &str...
fn unidades_em_stock(caminho: &str) -> Result<u32, Box<dyn Error>> {
    let texto = fs::read_to_string(caminho)?; // io::Error
    let mut total = 0;
    for linha in texto.lines().skip(1) {
        let stock = linha.rsplit(',').next().ok_or("linha vazia")?; // &str
        total += stock.parse::<u32>()?; // ParseIntError
    }
    Ok(total)
}

fn main() -> Result<(), Box<dyn Error>> {
    let omissao = concat!(
        env!("CARGO_MANIFEST_DIR"),
        "/../../00-Introducao/dados/produtos.csv"
    );
    let caminho = std::env::args().nth(1).unwrap_or(omissao.to_string());
    let total = unidades_em_stock(&caminho)?;
    println!("unidades em stock: {total}");
    Ok(())
}
