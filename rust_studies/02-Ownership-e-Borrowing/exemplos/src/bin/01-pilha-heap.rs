// Módulo 02 · Exemplo 01: o que fica na pilha e o que fica no heap
// Executar: cargo run --bin 01-pilha-heap

use std::mem::size_of;

fn main() {
    // Tamanhos conhecidos ao compilar: vivem inteiros na pilha.
    println!("u32: {} bytes", size_of::<u32>());
    println!("[u32; 4]: {} bytes", size_of::<[u32; 4]>());
    println!("(u32, bool): {} bytes", size_of::<(u32, bool)>());

    // String: 24 bytes na pilha (ponteiro, capacidade, comprimento);
    // o texto fica no heap e pode crescer.
    println!("String: {} bytes", size_of::<String>());
    println!("&str: {} bytes", size_of::<&str>());

    let mut nome = String::new();
    println!("vazia: len {}, capacity {}", nome.len(), nome.capacity());
    for parte in ["Romance", " ", "Policial"] {
        nome.push_str(parte);
        println!("{nome:?}: len {}, capacity {}", nome.len(), nome.capacity());
    }

    {
        let temporario = String::from("Atlas Mundial");
        println!("dentro do bloco: {temporario}");
    } // aqui `temporario` sai de âmbito e o heap é libertado
    println!("fim do main: {nome}");
}
