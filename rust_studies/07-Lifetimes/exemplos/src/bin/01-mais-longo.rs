// Módulo 07 · Exemplo 01: anotar lifetimes numa função
// Executar: cargo run --bin 01-mais-longo

// O resultado vive tanto quanto a mais curta das duas referências.
fn mais_longo<'a>(a: &'a str, b: &'a str) -> &'a str {
    if a.chars().count() >= b.chars().count() {
        a
    } else {
        b
    }
}

// Aqui o resultado só depende de `nome`: `sufixo` não precisa da mesma lifetime.
fn com_prefixo<'a>(nome: &'a str, sufixo: &str) -> &'a str {
    println!("(a ignorar o sufixo {sufixo})");
    nome
}

fn main() {
    let a = String::from("Auscultadores Bluetooth");
    let resultado;
    {
        let b = String::from("Atlas Mundial");
        let dentro = mais_longo(&a, &b);
        println!("Dentro do bloco: {dentro}");
        resultado = com_prefixo(&a, &b);
    } // b deixa de existir aqui, mas resultado só depende de a
    println!("Fora do bloco: {resultado}");
}
