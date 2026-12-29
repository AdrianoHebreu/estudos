// Módulo 08 · Exemplo 01: closures e as três formas de captura
// Executar: cargo run --bin 01-closures-e-captura

fn main() {
    // Uma closure é uma função anónima; os tipos são inferidos.
    let dobro = |x: u32| x * 2;
    let em_euros = |cent| format!("{},{:02} EUR", cent / 100, cent % 100);
    println!("{} {}", dobro(1290), em_euros(4070));

    // 1. Captura por referência: só lê `taxa_iva`.
    let taxa_iva = 23;
    let com_iva = |cent: u32| cent + cent * taxa_iva / 100;
    println!("1000 com IVA: {}", com_iva(1000));
    println!("taxa ainda acessível: {taxa_iva}");

    // 2. Captura por referência mutável: altera `vendidos`.
    let mut vendidos = 0;
    let mut vender = |quantidade: u32| vendidos += quantidade;
    vender(2);
    vender(3);
    println!("Vendidos: {vendidos}"); // o empréstimo &mut acabou no último uso

    // 3. Captura por valor: `move` leva o ownership para dentro da closure.
    let cliente = String::from("Ana Ribeiro");
    let saudar = move || format!("Olá, {cliente}!");
    println!("{}", saudar());
    // println!("{cliente}"); // erro E0382: cliente foi movido para a closure
}
