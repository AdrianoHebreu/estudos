// Módulo 14 · Exemplo 03: macros úteis da biblioteca padrão
// Executar: cargo run --bin 03-macros-std

#[derive(Debug)]
enum Estado {
    Pendente,
    Enviada,
    Entregue,
    Cancelada,
}

fn pode_cancelar(e: &Estado) -> bool {
    matches!(e, Estado::Pendente | Estado::Enviada)
}

fn portes_cent(cidade: &str) -> u32 {
    match cidade {
        "Lisboa" | "Porto" => 0,
        "Braga" | "Coimbra" => 300,
        _ => todo!("portes para {cidade}"), // compila; só falha se lá chegar
    }
}

fn dia_da_semana(n: u32) -> &'static str {
    match n % 7 {
        0 => "domingo",
        1..=5 => "dia útil",
        6 => "sábado",
        _ => unreachable!("n % 7 é sempre de 0 a 6"),
    }
}

fn main() {
    let mut carrinho = vec![1290, 1850];
    carrinho.push(2999);
    let zeros = vec![0_u32; 4];
    println!("carrinho {carrinho:?}, zeros {zeros:?}");

    use Estado::{Cancelada, Entregue, Enviada, Pendente};
    let podem: Vec<String> = [Pendente, Entregue, Cancelada, Enviada]
        .iter()
        .map(|e| format!("{e:?}={}", pode_cancelar(e)))
        .collect();
    println!("pode cancelar: {}", podem.join(", "));
    println!("portes para Braga: {}", portes_cent("Braga"));
    println!("dia 13: {}", dia_da_semana(13));

    let so = cfg_select! {
        windows => "Windows",
        target_os = "linux" => "Linux",
        _ => "outro sistema",
    };
    println!("compilado para {so}");

    let total = dbg!(carrinho.iter().sum::<u32>()); // escreve em stderr
    println!("total: {total}");
}
