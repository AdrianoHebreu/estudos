// Módulo 05 · Exemplo 04: um tipo de erro próprio com Display, Error e From
// Executar: cargo run --bin 04-erro-proprio

use std::error::Error;
use std::fmt;
use std::num::ParseIntError;

#[derive(Debug)]
enum ErroLinha {
    CamposEmFalta(usize),
    Numero(ParseIntError),
    StockNegativo(i64),
}

impl fmt::Display for ErroLinha {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            ErroLinha::CamposEmFalta(n) => write!(f, "esperava 5 campos, há {n}"),
            ErroLinha::Numero(e) => write!(f, "número inválido: {e}"),
            ErroLinha::StockNegativo(s) => write!(f, "stock negativo: {s}"),
        }
    }
}

impl Error for ErroLinha {
    fn source(&self) -> Option<&(dyn Error + 'static)> {
        match self {
            ErroLinha::Numero(e) => Some(e),
            _ => None,
        }
    }
}

// Com este From, o ? converte um ParseIntError em ErroLinha sozinho.
impl From<ParseIntError> for ErroLinha {
    fn from(e: ParseIntError) -> Self {
        ErroLinha::Numero(e)
    }
}

fn ler_stock(linha: &str) -> Result<u32, ErroLinha> {
    let campos: Vec<&str> = linha.split(',').collect();
    if campos.len() != 5 {
        return Err(ErroLinha::CamposEmFalta(campos.len()));
    }
    let stock: i64 = campos[4].parse()?; // ParseIntError -> ErroLinha
    if stock < 0 {
        return Err(ErroLinha::StockNegativo(stock));
    }
    Ok(stock as u32)
}

fn main() {
    let linhas = [
        "1,Romance Policial,1,12.90,40",
        "6,Teclado Mecânico,2,79.00",
        "8,Conjunto de Panelas,3,89.90,oito",
        "9,Manta de Sofá,3,34.50,-2",
    ];
    for linha in linhas {
        match ler_stock(linha) {
            Ok(s) => println!("ok: stock {s}"),
            Err(e) => {
                println!("erro: {e}");
                if let Some(causa) = e.source() {
                    println!("  causa: {causa}");
                }
                println!("  debug: {e:?}");
            }
        }
    }
}
