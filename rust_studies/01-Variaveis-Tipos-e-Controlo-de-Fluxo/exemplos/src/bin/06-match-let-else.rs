// Módulo 01 · Exemplo 06: match, let-else e cadeias let
// Executar: cargo run --bin 06-match-let-else

fn descrever_estado(codigo: u8) -> &'static str {
    match codigo {
        0 => "pendente",
        1 => "enviada",
        2 => "entregue",
        3 | 4 => "cancelada",
        _ => "desconhecido",
    }
}

fn quantidade(texto: &str) -> u32 {
    // let-else: se o padrão não encaixa, o else tem de sair da função.
    let Ok(n) = texto.trim().parse::<u32>() else {
        println!("  '{texto}' não é uma quantidade, uso 1");
        return 1;
    };
    n
}

fn main() {
    for codigo in [0, 2, 4, 9] {
        println!("código {codigo}: {}", descrever_estado(codigo));
    }

    println!("quantidade: {}", quantidade(" 3 "));
    println!("quantidade: {}", quantidade("três"));

    // Cadeia let (edição 2024): if let e condições ligadas com &&.
    let pedido = "Caneca de Cerâmica:6";
    if let Some((nome, qtd)) = pedido.split_once(':')
        && let Ok(qtd) = qtd.parse::<u32>()
        && qtd >= 5
    {
        println!("{nome}: {qtd} unidades, aplica desconto de quantidade");
    }
}
