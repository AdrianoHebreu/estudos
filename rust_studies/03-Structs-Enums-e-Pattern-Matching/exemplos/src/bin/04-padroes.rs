// Módulo 03 · Exemplo 04: padrões no match
// Executar: cargo run --bin 04-padroes

struct Linha {
    produto_id: u32,
    quantidade: u32,
}

fn nivel_stock(stock: u32) -> &'static str {
    match stock {
        0 => "esgotado",
        1..=9 => "baixo",
        10..=99 => "normal",
        _ => "alto",
    }
}

fn categoria(produto_id: u32) -> String {
    match produto_id {
        1..=3 => String::from("Livros"),
        id @ 4..=6 => format!("Eletrónica (produto {id})"),
        7..=10 => String::from("Casa"),
        outro => format!("produto {outro} desconhecido"),
    }
}

fn descrever(linha: &Linha) -> String {
    match linha {
        Linha { quantidade: 0, .. } => String::from("linha vazia"),
        Linha {
            produto_id: 10,
            quantidade: q,
        } if *q >= 5 => format!("{q} canecas: desconto de quantidade"),
        Linha {
            produto_id,
            quantidade,
        } => format!("{quantidade} x produto {produto_id}"),
    }
}

fn main() {
    for stock in [0, 8, 40, 200] {
        println!("stock {stock}: {}", nivel_stock(stock));
    }
    for id in [2, 5, 9, 42] {
        println!("id {id}: {}", categoria(id));
    }
    let linhas = [
        Linha {
            produto_id: 1,
            quantidade: 0,
        },
        Linha {
            produto_id: 10,
            quantidade: 6,
        },
        Linha {
            produto_id: 10,
            quantidade: 2,
        },
    ];
    for l in &linhas {
        println!("{}", descrever(l));
    }

    // Destruturar um tuplo no match.
    let ponto = (0, 7);
    match ponto {
        (0, 0) => println!("origem"),
        (0, y) | (y, 0) => println!("num eixo, a {y}"),
        (x, y) => println!("em ({x}, {y})"),
    }
}
