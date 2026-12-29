// Módulo 00 · Exemplo 01: o primeiro programa
// Executar: cargo run --bin 01-ola

fn main() {
    println!("Olá, loja!");
    println!(
        "Pacote {} versão {}",
        env!("CARGO_PKG_NAME"),
        env!("CARGO_PKG_VERSION")
    );
}
