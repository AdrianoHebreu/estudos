// Módulo 01 · Exemplo 05: if, loop, while e for
// Executar: cargo run --bin 05-controlo

fn main() {
    let stock = 8;
    let estado = if stock == 0 {
        "esgotado"
    } else if stock < 10 {
        "stock baixo"
    } else {
        "disponível"
    };
    println!("Conjunto de Panelas: {estado}");

    // loop devolve um valor com break.
    let mut caixas = 0;
    let unidades = loop {
        caixas += 1;
        if caixas * 12 >= 40 {
            break caixas * 12;
        }
    };
    println!("{caixas} caixas de 12 levam {unidades} unidades");

    let mut restante = 25;
    while restante > 0 {
        restante -= 10;
    }
    println!("while terminou com restante = {restante}");

    for mes in 1..=3 {
        print!("mês {mes} ");
    }
    println!();
    for i in (0..10).step_by(4).rev() {
        print!("{i} ");
    }
    println!();

    // Etiqueta: o break sai do ciclo de fora.
    'procura: for prateleira in 1..=3 {
        for posicao in 1..=4 {
            if prateleira * 10 + posicao == 23 {
                println!("Encontrado na prateleira {prateleira}, posição {posicao}");
                break 'procura;
            }
        }
    }
}
