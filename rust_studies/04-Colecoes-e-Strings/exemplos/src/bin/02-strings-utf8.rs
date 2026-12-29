// Módulo 04 · Exemplo 02: String, &str e UTF-8
// Executar: cargo run --bin 02-strings-utf8

fn main() {
    let nome = String::from("Caneca de Cerâmica");
    let (bytes, chars) = (nome.len(), nome.chars().count());
    println!("{nome}: {bytes} bytes, {chars} chars");

    let palavra = "Cerâmica";
    println!("bytes: {:?}", palavra.as_bytes());
    let letras: Vec<char> = palavra.chars().collect();
    println!("chars: {letras:?}");
    println!("terceiro char: {:?}", palavra.chars().nth(2));
    let (a, b) = (palavra.get(0..4), palavra.get(0..5));
    println!("get(0..4) = {a:?}, get(0..5) = {b:?}");

    // Construir e transformar.
    let mut etiqueta = String::with_capacity(32);
    etiqueta.push_str("promo");
    etiqueta.push(':');
    etiqueta += " -10%";
    println!(
        "{etiqueta} | {} | {}",
        etiqueta.to_uppercase(),
        etiqueta.replace("promo", "saldo")
    );

    // trim_prefix e trim_suffix (1.100): tiram se existir, senão devolvem igual.
    let ficheiro = "dados/produtos.csv";
    println!("{}", ficheiro.trim_prefix("dados/").trim_suffix(".csv"));
    println!("{}", "produtos.csv".trim_prefix("dados/"));
    // strip_prefix diz se tirou: devolve Option.
    println!("{:?}", "produtos.csv".strip_prefix("dados/"));

    // split_once divide no primeiro separador.
    if let Some((chave, valor)) = "preco=12.90".split_once('=') {
        println!("chave {chave:?}, valor {valor:?}");
    }
    let partes: Vec<&str> = "1,Romance Policial,1,12.90,40".split(',').collect();
    println!("{partes:?}");

    // into_chars (1.101): consome a String e dá os chars por valor.
    let codigo = String::from("PT-ç");
    let invertido: String = codigo.into_chars().rev().collect();
    println!("invertido: {invertido}");
}
