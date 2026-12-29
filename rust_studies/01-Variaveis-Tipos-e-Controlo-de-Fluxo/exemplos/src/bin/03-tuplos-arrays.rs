// Módulo 01 · Exemplo 03: tuplos, arrays e conversões
// Executar: cargo run --bin 03-tuplos-arrays

fn main() {
    // Tuplo: valores de tipos diferentes, tamanho fixo.
    let linha: (&str, u32, u8) = ("Carregador USB-C", 1490, 1);
    let (nome, preco_cent, quantidade) = linha;
    println!("{nome}: {preco_cent} x {quantidade}");
    println!("Primeiro campo: {}", linha.0);

    // Array: valores do mesmo tipo, tamanho fixo e conhecido ao compilar.
    let precos: [u32; 3] = [1290, 1850, 2999];
    let zeros = [0u8; 5];
    println!(
        "{precos:?}, {} preços, o segundo é {}",
        precos.len(),
        precos[1]
    );
    println!("{zeros:?}");

    // Conversões: From só existe quando não se perde informação.
    let pequeno: u8 = 200;
    let grande = u32::from(pequeno);
    let tambem: u64 = grande.into();
    println!("u8 {pequeno} -> u32 {grande} -> u64 {tambem}");

    // `as` converte sempre, mesmo quando perde informação.
    let total: u32 = 300;
    println!("300 as u8 = {}", total as u8);
    println!("-1 as u8 = {}", -1i32 as u8);
    println!("12.99 as u32 = {}", 12.99_f64 as u32);
    println!("1290 cêntimos em euros: {:.2}", f64::from(1290u32) / 100.0);
}
