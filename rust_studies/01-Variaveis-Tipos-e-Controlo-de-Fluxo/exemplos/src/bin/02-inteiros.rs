// Módulo 01 · Exemplo 02: inteiros, overflow, f64, bool e char
// Executar: cargo run --bin 02-inteiros

use std::mem::size_of;

fn main() {
    println!("u8: {} a {}", u8::MIN, u8::MAX);
    println!("i32: {} a {}", i32::MIN, i32::MAX);
    println!("u64 máximo: {}", u64::MAX);

    let stock: u8 = 250;
    println!("checked_add(10): {:?}", stock.checked_add(10));
    println!("checked_add(5): {:?}", stock.checked_add(5));
    println!("wrapping_add(10): {}", stock.wrapping_add(10));
    println!("saturating_add(10): {}", stock.saturating_add(10));
    println!("saturating_sub de 3 - 5: {}", 3u8.saturating_sub(5));

    let media: f64 = 7.0 / 2.0;
    let divisao_inteira = 7 / 2;
    println!("7.0 / 2.0 = {media}, 7 / 2 = {divisao_inteira}");
    println!("0.1 + 0.2 = {}", 0.1 + 0.2);

    let em_stock = stock > 0;
    let letra = 'ç';
    let emoji = '📦';
    println!("em stock: {em_stock}, letras: {letra} {emoji}");
    println!(
        "bytes: bool {}, char {}, u8 {}, i32 {}, f64 {}",
        size_of::<bool>(),
        size_of::<char>(),
        size_of::<u8>(),
        size_of::<i32>(),
        size_of::<f64>()
    );
}
