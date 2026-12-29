// Módulo 02 · Exemplo 02: mover, clonar e Copy
// Executar: cargo run --bin 02-mover-clonar

fn main() {
    // Tipos Copy: a atribuição copia os bits e as duas variáveis valem.
    let preco: u32 = 1290;
    let outro_preco = preco;
    println!("preco {preco}, outro_preco {outro_preco}");

    let linha = (5u32, 3u32); // tuplo de tipos Copy também é Copy
    let copia = linha;
    println!("{linha:?} {copia:?}");

    // String não é Copy: a atribuição move o dono.
    let nome = String::from("Carregador USB-C");
    let movido = nome;
    // println!("{nome}"); // erro E0382: `nome` já foi movido
    println!("movido: {movido}");

    // clone copia também o heap: passam a existir duas Strings.
    let original = String::from("Teclado Mecânico");
    let clone = original.clone();
    println!("original: {original}, clone: {clone}");

    // Reatribuir a uma variável movida volta a torná-la utilizável.
    let mut etiqueta = String::from("antiga");
    let guardada = etiqueta;
    etiqueta = String::from("nova");
    println!("guardada: {guardada}, etiqueta: {etiqueta}");
}
