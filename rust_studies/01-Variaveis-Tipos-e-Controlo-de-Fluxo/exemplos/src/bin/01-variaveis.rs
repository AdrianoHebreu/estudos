// Módulo 01 · Exemplo 01: let, mut, shadowing, const e static
// Executar: cargo run --bin 01-variaveis

const IVA_PERCENT: u32 = 23;
static NOME_LOJA: &str = "Loja do Curso";

fn main() {
    let produto = "Romance Policial";
    let mut stock = 40;
    println!("{NOME_LOJA}: {produto}, stock {stock}");

    stock -= 2; // vendidas duas unidades
    println!("Depois da venda: stock {stock}");

    // Shadowing: um novo `preco` com outro tipo, a partir do anterior.
    let preco = "12.90";
    let preco: u32 = preco.replace('.', "").parse().expect("preço inválido");
    let com_iva = preco * (100 + IVA_PERCENT) / 100;
    println!("Preço {preco} cêntimos, com IVA {com_iva} cêntimos");

    {
        let stock = 0; // só existe dentro deste bloco
        println!("Dentro do bloco: stock {stock}");
    }
    println!("Fora do bloco: stock {stock}");
}
