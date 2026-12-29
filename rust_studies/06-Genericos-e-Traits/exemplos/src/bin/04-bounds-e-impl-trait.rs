// Módulo 06 · Exemplo 04: trait bounds, where e impl Trait
// Executar: cargo run --bin 04-bounds-e-impl-trait

use std::fmt::Display;

// impl Trait no argumento: aceita qualquer tipo que implemente Display.
fn anunciar(item: impl Display) {
    println!("Novidade: {item}");
}

// O mesmo com um parâmetro de tipo e um bound na assinatura.
fn entre_parenteses<T: Display>(item: T) -> String {
    format!("({item})")
}

// Vários bounds ficam mais legíveis numa cláusula where.
fn mais_caro<N, P>(itens: &[(N, P)]) -> Option<String>
where
    N: Display,
    P: PartialOrd + Display,
{
    let mut melhor = itens.first()?;
    for item in itens {
        if item.1 > melhor.1 {
            melhor = item;
        }
    }
    Some(format!("{} custa {}", melhor.0, melhor.1))
}

// impl Trait no retorno: quem chama só sabe que recebe algo que é Display.
fn em_euros(cent: u32) -> impl Display {
    format!("{},{:02} EUR", cent / 100, cent % 100)
}

// Um iterador sem escrever o tipo concreto (StepBy<RangeInclusive<u32>>).
fn ids_impares(max: u32) -> impl Iterator<Item = u32> {
    (1..=max).step_by(2)
}

fn main() {
    anunciar("Manta de Sofá");
    anunciar(2999);
    println!("{}", entre_parenteses('X'));

    let itens = [("Atlas Mundial", 2999), ("Teclado Mecânico", 7900)];
    println!("{:?}", mais_caro(&itens));

    println!("{}", em_euros(4070));
    for id in ids_impares(7) {
        print!("{id} ");
    }
    println!();
}
