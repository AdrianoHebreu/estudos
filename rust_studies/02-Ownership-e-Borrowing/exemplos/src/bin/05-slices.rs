// Módulo 02 · Exemplo 05: slices de String e de arrays
// Executar: cargo run --bin 05-slices

fn primeira_palavra(texto: &str) -> &str {
    match texto.find(' ') {
        Some(i) => &texto[..i],
        None => texto,
    }
}

fn soma(precos: &[u32]) -> u32 {
    let mut total = 0;
    for p in precos {
        total += p;
    }
    total
}

fn main() {
    let nome = String::from("Auscultadores Bluetooth");
    let inicio: &str = &nome[0..13];
    let fim = &nome[14..];
    println!("[{inicio}] [{fim}]");

    // Uma &str aceita uma String emprestada e um literal.
    println!("{}", primeira_palavra(&nome));
    println!("{}", primeira_palavra("Conjunto de Panelas"));

    let precos = [1290, 1850, 2999, 4990, 1490];
    let livros = &precos[..3];
    println!("livros {livros:?}, soma {}", soma(livros));
    println!(
        "tudo {}, do 2.º ao 4.º {}",
        soma(&precos),
        soma(&precos[1..4])
    );

    let literal: &str = "Caneca"; // um literal é uma &str (fica no executável)
    let dono: String = literal.to_string(); // cópia para o heap
    let emprestado: &str = &dono; // &String converte-se em &str
    println!("{literal} {dono} {emprestado}");
}
