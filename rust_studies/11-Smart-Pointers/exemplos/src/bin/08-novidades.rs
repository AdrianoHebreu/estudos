// Módulo 11 · Exemplo 08: Box::take, Box::map, Rc::map, Arc::map e LazyCell
// Executar: cargo run --bin 08-novidades

use std::cell::LazyCell;
use std::rc::Rc;
use std::sync::Arc;

fn main() {
    // Box::map (1.100): transforma o conteúdo e devolve uma Box nova.
    let preco = Box::new(1290_u32);
    let com_iva = Box::map(preco, |cent| cent * 123 / 100);
    println!("Box::map: {com_iva} cêntimos com IVA");

    // Box::take (1.100): tira o valor e devolve a caixa vazia.
    let nome = Box::new(String::from("Atlas Mundial"));
    let (valor, vazia) = Box::take(nome);
    let outra = Box::write(vazia, String::from("Manta de Sofá"));
    println!("Box::take: tirei {valor:?}, a caixa agora tem {outra:?}");

    // Rc::map e Arc::map (1.100): a closure recebe uma referência ao valor.
    let categoria = Rc::new(String::from("Eletrónica"));
    let letras = Rc::map(categoria, |c: &String| c.chars().count());
    println!("Rc::map: {letras} letras");
    let stock = Arc::new(vec![40_u32, 25, 10]);
    let total = Arc::map(stock, |v: &Vec<u32>| v.iter().sum::<u32>());
    println!("Arc::map: stock total {total}");

    // LazyCell: o valor só é calculado no primeiro acesso.
    let catalogo = LazyCell::new(|| {
        println!("  (a carregar o catálogo...)");
        vec!["Romance Policial", "Livro de Receitas", "Atlas Mundial"]
    });
    println!("antes do primeiro acesso");
    println!("primeiro: {}", catalogo[0]);
    println!("segundo: {}", catalogo[1]);
}
