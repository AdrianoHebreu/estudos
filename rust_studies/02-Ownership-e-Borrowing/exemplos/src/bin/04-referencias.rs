// Módulo 02 · Exemplo 04: referências partilhadas e mutáveis
// Executar: cargo run --bin 04-referencias

fn total(stocks: &[u32]) -> u32 {
    stocks.iter().sum()
}

fn repor(stock: &mut u32, unidades: u32) {
    *stock += unidades; // `*` acede ao valor por trás da referência
}

fn main() {
    let mut stocks = [40, 25, 10];

    // Várias referências partilhadas ao mesmo tempo: permitido.
    let r1 = &stocks;
    let r2 = &stocks;
    println!("total {} = {}", total(r1), total(r2));

    // r1 e r2 já não são usadas: o empréstimo acabou (NLL).
    let atlas = &mut stocks[2];
    repor(atlas, 5);
    println!("depois de repor: {stocks:?}");

    let mut nome = String::from("Atlas");
    {
        let r = &mut nome;
        r.push_str(" Mundial");
    }
    let tamanho = nome.len();
    println!("{nome} ({tamanho} bytes)");
}
