// Módulo 08 · Exemplo 05: adaptadores (e a preguiça dos iteradores)
// Executar: cargo run --bin 05-adaptadores

// (id, nome, categoria_id, preco_cent, stock)
const PRODUTOS: [(u32, &str, u32, u32, u32); 6] = [
    (1, "Romance Policial", 1, 1290, 40),
    (3, "Atlas Mundial", 1, 2999, 10),
    (5, "Carregador USB-C", 2, 1490, 100),
    (6, "Teclado Mecânico", 2, 7900, 0),
    (8, "Conjunto de Panelas", 3, 8990, 8),
    (10, "Caneca de Cerâmica", 3, 650, 200),
];

fn main() {
    // map e filter: transformar e escolher.
    let caros: Vec<&str> = PRODUTOS
        .iter()
        .filter(|p| p.3 > 2000)
        .map(|p| p.1)
        .collect();
    println!("Mais de 20 EUR: {caros:?}");

    // enumerate dá o índice; skip e take cortam.
    for (i, p) in PRODUTOS.iter().enumerate().skip(1).take(2) {
        println!("{i}: {}", p.1);
    }

    // zip junta dois iteradores; rev inverte.
    let quantidades = [2, 1, 3];
    let linhas: Vec<u32> = PRODUTOS
        .iter()
        .zip(quantidades)
        .map(|(p, q)| p.3 * q)
        .collect();
    println!("Linhas: {linhas:?}");
    let ids: Vec<u32> = PRODUTOS.iter().map(|p| p.0).rev().collect();
    println!("Ids ao contrário: {ids:?}");

    // chain junta em sequência; flat_map achata.
    let todos: Vec<u32> = [1, 2].into_iter().chain([9, 10]).collect();
    println!("chain: {todos:?}");
    let palavras: Vec<&str> = PRODUTOS
        .iter()
        .take(2)
        .flat_map(|p| p.1.split(' '))
        .collect();
    println!("flat_map: {palavras:?}");

    // Preguiça: nada corre até alguém consumir o iterador.
    let preguicoso = PRODUTOS.iter().map(|p| {
        println!("  a processar {}", p.0);
        p.3
    });
    println!("Ainda nada foi processado.");
    let primeiros: Vec<u32> = preguicoso.take(2).collect();
    println!("Primeiros preços: {primeiros:?}");
}
