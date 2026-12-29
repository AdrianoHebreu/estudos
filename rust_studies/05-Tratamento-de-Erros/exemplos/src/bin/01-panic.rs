// Módulo 05 · Exemplo 01: panic! e quando é aceitável
// Executar: cargo run --bin 01-panic  (e depois: cargo run --bin 01-panic -- vazia)

fn preco_medio(precos: &[u32]) -> u32 {
    // Chamar com uma lista vazia é um erro de programação, não um erro do utilizador.
    assert!(!precos.is_empty(), "a lista de preços está vazia");
    let soma: u32 = precos.iter().sum();
    soma / precos.len() as u32
}

fn main() {
    let livros = [1290, 1850, 2999];
    println!("preço médio dos livros: {} cêntimos", preco_medio(&livros));

    // Com um argumento, provoca o pânico de propósito.
    if std::env::args().nth(1).as_deref() == Some("vazia") {
        let nenhum: Vec<u32> = Vec::new();
        println!("preço médio: {}", preco_medio(&nenhum));
    }
    println!("fim normal do programa");
}
