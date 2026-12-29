// Módulo 02 · Exemplo 03: passar e devolver ownership em funções
// Executar: cargo run --bin 03-funcoes-ownership

fn consumir(nome: String) {
    println!("consumir recebeu {nome}");
} // `nome` é libertado aqui

fn acrescentar_iva(mut nome: String) -> String {
    nome.push_str(" (IVA incluído)");
    nome // devolve o ownership a quem chamou
}

fn comprimento(nome: &str) -> usize {
    nome.len() // só empresta: quem chamou continua dono
}

fn main() {
    let a = String::from("Manta de Sofá");
    consumir(a); // a já não pode ser usada daqui em diante

    let b = String::from("Caneca de Cerâmica");
    let b = acrescentar_iva(b);
    println!("b: {b}");

    let c = String::from("Atlas Mundial");
    let n = comprimento(&c);
    println!("{c} tem {n} bytes");

    let preco = 2999;
    let dobro = dobrar(preco); // u32 é Copy: preco continua válido
    println!("{preco} e {dobro}");
}

fn dobrar(x: u32) -> u32 {
    x * 2
}
