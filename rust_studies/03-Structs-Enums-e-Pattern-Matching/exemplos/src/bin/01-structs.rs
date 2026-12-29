// Módulo 03 · Exemplo 01: structs com nome, tuplo e unitárias
// Executar: cargo run --bin 01-structs

#[derive(Debug, Clone, PartialEq)]
struct Produto {
    id: u32,
    nome: String,
    preco_cent: u32,
    stock: u32,
}

// Struct tuplo: um tipo novo à volta de um u32 (newtype).
#[derive(Debug, Clone, Copy, PartialEq)]
struct Cent(u32);

// Struct unitária: sem campos, útil como marcador.
#[derive(Debug)]
struct SemDesconto;

fn main() {
    let nome = String::from("Atlas Mundial");
    let atlas = Produto {
        id: 3,
        nome, // atalho: o campo `nome` recebe a variável `nome`
        preco_cent: 2999,
        stock: 10,
    };
    println!("{} custa {} cêntimos", atlas.nome, atlas.preco_cent);

    // Sintaxe de atualização: os campos em falta vêm de outro valor.
    let atlas_promo = Produto {
        preco_cent: 2499,
        ..atlas.clone()
    };
    println!("iguais? {}", atlas == atlas_promo);
    println!("{atlas_promo:?}");
    println!("{atlas:#?}");

    let preco = Cent(1290);
    let Cent(valor) = preco;
    println!("{preco:?} -> {} -> {valor}", preco.0);
    println!("{:?}", SemDesconto);
}
