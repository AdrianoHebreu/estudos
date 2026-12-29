// Módulo 08 · Exemplo 04: o trait Iterator e o método next
// Executar: cargo run --bin 04-iterator-e-next

fn main() {
    let precos = vec![1290, 1850, 2999];

    // iter() empresta: produz &u32.
    let mut it = precos.iter();
    println!("{:?}", it.next());
    println!("{:?}", it.next());
    println!("{:?}", it.next());
    println!("{:?}", it.next()); // acabou: None para sempre

    // O for chama next() até receber None.
    let mut stock = vec![40, 25, 10];
    for s in stock.iter_mut() {
        *s += 5; // iter_mut() produz &mut u32
    }
    println!("Stock reposto: {stock:?}");

    // into_iter() consome o Vec: produz os valores (String) e o Vec deixa de existir.
    let nomes = vec![String::from("Atlas Mundial"), String::from("Manta de Sofá")];
    for nome in nomes.into_iter() {
        let nome: String = nome; // é dono de cada String
        println!("{} letras: {nome}", nome.chars().count());
    }
    println!("Preços continuam: {precos:?}");
}
