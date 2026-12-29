//! loja: consulta os dados da loja do curso a partir da linha de comandos.

use std::fs;
use std::path::PathBuf;
use std::process::ExitCode;

use clap::{Parser, Subcommand, ValueEnum};
use loja::calculo::{self, euros};
use loja::{Estado, Loja, LojaErro};

/// Consulta os dados da loja do Mini-Curso de Rust.
#[derive(Parser)]
#[command(name = "loja", version)]
struct Cli {
    /// Ficheiro de dados (por omissão, o dados/loja.json do pacote)
    #[arg(long, global = true)]
    dados: Option<PathBuf>,

    #[command(subcommand)]
    comando: Comando,
}

#[derive(Subcommand)]
enum Comando {
    /// Lista os produtos, com filtros opcionais
    Produtos {
        /// Só os produtos desta categoria
        #[arg(long)]
        categoria: Option<String>,
        /// Preço máximo em euros (por exemplo 29.99)
        #[arg(long, value_parser = preco_em_cent)]
        preco_max: Option<u32>,
        /// Ordem da lista
        #[arg(long, value_enum, default_value_t = Ordem::Id)]
        ordenar: Ordem,
    },
    /// Produtos com stock igual ou abaixo do limite
    StockBaixo {
        #[arg(long, default_value_t = 10)]
        limite: u32,
    },
    /// Lista as encomendas, com o total de cada uma
    Encomendas {
        /// Só as encomendas deste cliente (id)
        #[arg(long)]
        cliente: Option<u32>,
        /// Só as encomendas neste estado
        #[arg(long)]
        estado: Option<Estado>,
    },
    /// Totais por categoria e por mês, sem as encomendas canceladas
    Relatorio,
    /// Exporta encomendas ou produtos para um ficheiro CSV
    Exportar {
        /// Ficheiro a criar
        ficheiro: PathBuf,
        #[arg(long, value_enum, default_value_t = Tipo::Encomendas)]
        tipo: Tipo,
    },
}

#[derive(Clone, Copy, ValueEnum)]
enum Ordem {
    Id,
    Nome,
    Preco,
}

#[derive(Clone, Copy, ValueEnum)]
enum Tipo {
    Encomendas,
    Produtos,
}

fn preco_em_cent(texto: &str) -> Result<u32, String> {
    calculo::cent_de_texto(texto).ok_or_else(|| format!("preço inválido: {texto}"))
}

fn main() -> ExitCode {
    let cli = Cli::parse();
    match executar(cli) {
        Ok(()) => ExitCode::SUCCESS,
        Err(e) => {
            eprintln!("erro: {e}");
            ExitCode::FAILURE
        }
    }
}

fn executar(cli: Cli) -> Result<(), LojaErro> {
    let caminho = cli.dados.unwrap_or_else(|| {
        PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("dados/loja.json")
    });
    let loja = Loja::carregar(&caminho)?;

    match cli.comando {
        Comando::Produtos {
            categoria,
            preco_max,
            ordenar,
        } => {
            let mut lista =
                calculo::filtrar_produtos(&loja, categoria.as_deref(), preco_max)?;
            match ordenar {
                Ordem::Id => {}
                Ordem::Nome => lista.sort_by(|a, b| a.nome.cmp(&b.nome)),
                Ordem::Preco => lista.sort_by_key(|p| p.preco_cent),
            }
            println!(
                "{:>3}  {:<24} {:<11} {:>7} {:>6}",
                "id", "produto", "categoria", "preço", "stock"
            );
            for p in &lista {
                let preco = euros(p.preco_cent.into());
                let categoria = loja.nome_categoria(p);
                println!(
                    "{:>3}  {:<24} {:<11} {:>7} {:>6}",
                    p.id, p.nome, categoria, preco, p.stock
                );
            }
            let plural = if lista.len() == 1 { "" } else { "s" };
            println!("{} produto{plural}", lista.len());
        }
        Comando::StockBaixo { limite } => {
            for p in calculo::stock_baixo(&loja, limite) {
                let aviso = if p.stock == 0 { "  (esgotado)" } else { "" };
                println!("{:<24} stock {:>3}{aviso}", p.nome, p.stock);
            }
        }
        Comando::Encomendas { cliente, estado } => {
            let lista = calculo::filtrar_encomendas(&loja, cliente, estado)?;
            let mut soma = 0;
            for e in &lista {
                let nome = loja.cliente(e.cliente_id).map_or("?", |c| c.nome.as_str());
                let total = e.total_cent();
                soma += total;
                println!(
                    "#{:<3} {}  {:<14} {:<9} {:>7} EUR",
                    e.id,
                    e.data,
                    nome,
                    e.estado,
                    euros(total)
                );
            }
            let plural = if lista.len() == 1 { "" } else { "s" };
            println!(
                "{} encomenda{plural}, total {} EUR",
                lista.len(),
                euros(soma)
            );
        }
        Comando::Relatorio => {
            let r = calculo::relatorio(&loja);
            println!(
                "Encomendas consideradas: {} (sem as canceladas)",
                r.encomendas
            );
            println!("Por categoria:");
            for (categoria, cent) in &r.por_categoria {
                println!("  {categoria:<12} {:>8} EUR", euros(*cent));
            }
            println!("Por mês:");
            for (mes, cent) in &r.por_mes {
                println!("  {mes:<12} {:>8} EUR", euros(*cent));
            }
            println!("Total:         {:>8} EUR", euros(r.total_cent));
        }
        Comando::Exportar { ficheiro, tipo } => {
            let (csv, nome) = match tipo {
                Tipo::Encomendas => (calculo::encomendas_csv(&loja), "encomendas"),
                Tipo::Produtos => (calculo::produtos_csv(&loja), "produtos"),
            };
            fs::write(&ficheiro, &csv).map_err(|fonte| LojaErro::Io {
                caminho: ficheiro.display().to_string(),
                fonte,
            })?;
            let linhas = csv.lines().count() - 1;
            println!("exportei {linhas} {nome} para {}", ficheiro.display());
        }
    }
    Ok(())
}
