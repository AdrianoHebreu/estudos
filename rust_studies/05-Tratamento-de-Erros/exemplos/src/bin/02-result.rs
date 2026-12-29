// Módulo 05 · Exemplo 02: Result, unwrap, expect e o operador ?
// Executar: cargo run --bin 02-result

use std::num::ParseIntError;

// Devolve o stock ou o erro do parse, sem decidir o que fazer com ele.
fn ler_stock(texto: &str) -> Result<u32, ParseIntError> {
    let stock: u32 = texto.trim().parse()?; // se falhar, devolve o Err já aqui
    Ok(stock)
}

fn total_stock(textos: &[&str]) -> Result<u32, ParseIntError> {
    let mut total = 0;
    for t in textos {
        total += ler_stock(t)?;
    }
    Ok(total)
}

fn main() {
    match ler_stock(" 40 ") {
        Ok(n) => println!("stock lido: {n}"),
        Err(e) => println!("erro: {e}"),
    }
    match ler_stock("quarenta") {
        Ok(n) => println!("stock lido: {n}"),
        Err(e) => println!("erro: {e}"),
    }

    println!("unwrap_or: {}", ler_stock("x").unwrap_or(0));
    println!("expect: {}", ler_stock("25").expect("stock válido"));
    println!(
        "is_ok: {}, is_err: {}",
        ler_stock("8").is_ok(),
        ler_stock("-8").is_err()
    );

    println!("total: {:?}", total_stock(&["40", "25", "10"]));
    println!("total: {:?}", total_stock(&["40", "", "10"]));

    // map_err troca o tipo do erro; map troca o valor.
    let r = ler_stock("abc").map_err(|e| format!("stock inválido: {e}"));
    println!("{r:?}");
    println!("{:?}", ler_stock("7").map(|n| n * 2));
}
