// Módulo 05 · Exemplo 06: ExitCode e o tipo never (!)
// Executar: cargo run --bin 06-exitcode-never  (ou: -- 0, -- abc)

use std::process::{self, ExitCode};

// Uma função que nunca regressa devolve `!`.
fn terminar(mensagem: &str) -> ! {
    eprintln!("erro fatal: {mensagem}");
    process::exit(3)
}

// Desde a 1.100, `!` é um tipo como os outros: Result<u32, !> nunca falha.
fn stock_por_omissao() -> Result<u32, !> {
    Ok(10)
}

fn main() -> ExitCode {
    let Ok(omissao) = stock_por_omissao(); // sem caso Err: o padrão é irrefutável
    let argumento = std::env::args().nth(1);

    let stock: u32 = match argumento.as_deref() {
        None => omissao,
        Some(texto) => match texto.parse() {
            Ok(n) => n,
            Err(_) => terminar("o stock tem de ser um número"), // `!` encaixa em u32
        },
    };

    if stock == 0 {
        eprintln!("aviso: produto esgotado");
        return ExitCode::from(2);
    }
    println!("stock: {stock}");
    ExitCode::SUCCESS
}
