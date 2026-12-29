// Módulo 09 · Exemplo 05: uma feature própria definida no Cargo.toml
// Executar: cargo run --bin 05-features   (ou com --features detalhe)

fn main() {
    println!("Relatório da loja");

    #[cfg(feature = "detalhe")]
    println!("(modo detalhe: a feature está ativa)");

    if cfg!(feature = "detalhe") {
        println!("cfg! também sabe: detalhe = sim");
    } else {
        println!("cfg! também sabe: detalhe = não");
    }
}
