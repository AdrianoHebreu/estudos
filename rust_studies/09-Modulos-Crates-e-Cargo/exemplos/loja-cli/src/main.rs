// Módulo 09 · Workspace: a CLI que usa o pacote loja-nucleo
// Executar: cargo run -p loja-cli -- clientes   (ou -- encomendas 1)

use loja_nucleo::{carregar, euros};
use std::env;
use std::process::ExitCode;

const LOJA: &str = concat!(
    env!("CARGO_MANIFEST_DIR"),
    "/../../../00-Introducao/dados/loja.json"
);

fn main() -> ExitCode {
    let args: Vec<String> = env::args().skip(1).collect();
    let loja = match carregar(LOJA) {
        Ok(loja) => loja,
        Err(e) => {
            eprintln!("erro a ler a loja: {e}");
            return ExitCode::FAILURE;
        }
    };
    match args
        .iter()
        .map(String::as_str)
        .collect::<Vec<_>>()
        .as_slice()
    {
        ["clientes"] => {
            for c in &loja.clientes {
                let email = c.email.as_deref().unwrap_or("(sem email)");
                println!("{:>2} {:<15} {email}", c.id, c.nome);
            }
        }
        ["encomendas", id] => {
            let Ok(id) = id.parse::<u32>() else {
                eprintln!("id de cliente inválido: {id}");
                return ExitCode::FAILURE;
            };
            for e in loja.encomendas_de(id) {
                println!(
                    "#{:<2} {} {:<9} {:>7} EUR",
                    e.id,
                    e.data,
                    e.estado,
                    euros(e.total_cent())
                );
            }
        }
        _ => {
            eprintln!("uso: loja-cli clientes | loja-cli encomendas <id>");
            return ExitCode::FAILURE;
        }
    }
    ExitCode::SUCCESS
}
