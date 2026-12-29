// Módulo 03 · Exemplo 05: if let, while let, matches! e guardas if let
// Executar: cargo run --bin 05-if-let-while-let

#[derive(Debug)]
enum Estado {
    Pendente,
    Enviada { transportadora: String },
    Entregue(String),
}

fn main() {
    let email: Option<&str> = Some("bruno.costa@exemplo.pt");
    if let Some(e) = email {
        println!("enviar fatura para {e}");
    }

    let sem_email: Option<&str> = None;
    if let Some(e) = sem_email {
        println!("enviar fatura para {e}");
    } else {
        println!("cliente sem email");
    }

    // while let: repete enquanto o padrão encaixar.
    let mut fila = vec!["encomenda 9", "encomenda 8", "encomenda 12"];
    while let Some(proxima) = fila.pop() {
        println!("a preparar {proxima}");
    }

    let estados = [
        Estado::Pendente,
        Estado::Enviada {
            transportadora: String::from("CTT"),
        },
        Estado::Entregue(String::from("2025-03-07")),
    ];
    let mut por_entregar = 0;
    for e in &estados {
        if matches!(e, Estado::Pendente | Estado::Enviada { .. }) {
            por_entregar += 1;
        }
    }
    println!("por entregar: {por_entregar}");

    // Guarda if let num braço do match (estável desde a 1.95).
    for e in &estados {
        match e {
            Estado::Entregue(d) if let Some((ano, resto)) = d.split_once('-') => {
                println!("entregue no ano {ano} (mês e dia {resto})")
            }
            Estado::Enviada { transportadora: t } => println!("a caminho, pela {t}"),
            outro => println!("ainda não entregue: {outro:?}"),
        }
    }
}
