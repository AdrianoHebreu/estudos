// Módulo 14 · Exemplo 07: exportar uma função Rust para C com no_mangle
// Executar: cargo run --bin 07-exportar

// O nome fica "loja_preco_com_iva" no executável (sem o mangling do Rust),
// e a convenção de chamada é a de C: qualquer linguagem com FFI a pode chamar.
#[unsafe(no_mangle)]
pub extern "C" fn loja_preco_com_iva(preco_cent: u32, taxa: u32) -> u32 {
    preco_cent * (100 + taxa) / 100
}

// Para provar que o símbolo existe, declara-se como função externa
// (noutro módulo, para não colidir com o nome Rust) e chama-se pelo nome C.
mod pelo_nome_c {
    unsafe extern "C" {
        pub fn loja_preco_com_iva(preco_cent: u32, taxa: u32) -> u32;
    }
}

fn main() {
    println!("chamada Rust: {}", loja_preco_com_iva(1290, 6));
    let pelo_simbolo = unsafe { pelo_nome_c::loja_preco_com_iva(4990, 23) };
    println!("chamada pelo símbolo C: {pelo_simbolo}");
}
