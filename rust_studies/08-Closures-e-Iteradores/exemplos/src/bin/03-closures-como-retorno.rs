// Módulo 08 · Exemplo 03: devolver closures e guardá-las numa coleção
// Executar: cargo run --bin 03-closures-como-retorno

// impl Fn: um tipo concreto, escondido; move leva `pct` para dentro.
fn desconto_percentual(pct: u32) -> impl Fn(u32) -> u32 {
    move |cent| cent - cent * pct / 100
}

// Box<dyn Fn>: permite devolver closures diferentes conforme o caso.
type Regra = Box<dyn Fn(u32) -> u32>;

fn regra_por_nome(nome: &str) -> Regra {
    match nome {
        "saldos" => Box::new(desconto_percentual(30)),
        "fixo" => Box::new(|cent: u32| cent.saturating_sub(500)),
        _ => Box::new(|cent| cent),
    }
}

fn main() {
    let dez = desconto_percentual(10);
    println!("4990 com 10%: {}", dez(4990));

    let regras: Vec<(&str, Regra)> = vec![
        ("saldos", regra_por_nome("saldos")),
        ("fixo", regra_por_nome("fixo")),
        ("nenhuma", regra_por_nome("nenhuma")),
    ];
    for (nome, regra) in &regras {
        println!("{nome:>8}: 4990 -> {}", regra(4990));
    }
}
