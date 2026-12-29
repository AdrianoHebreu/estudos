// Módulo 06 · Exemplo 07: conversões com From, Into, TryFrom e FromStr
// Executar: cargo run --bin 07-from-e-tryfrom

use std::str::FromStr;

#[derive(Debug)]
struct Cent(u32);

// Conversão que nunca falha.
impl From<u32> for Cent {
    fn from(valor: u32) -> Self {
        Cent(valor)
    }
}

#[derive(Debug)]
struct Quantidade(u32);

// Conversão que pode falhar: devolve Result.
impl TryFrom<i64> for Quantidade {
    type Error = String;

    fn try_from(valor: i64) -> Result<Self, Self::Error> {
        if (1..=999).contains(&valor) {
            Ok(Quantidade(valor as u32))
        } else {
            Err(format!("quantidade inválida: {valor}"))
        }
    }
}

#[derive(Debug)]
enum Estado {
    Pendente,
    Enviada,
    Entregue,
    Cancelada,
}

// Para converter texto, o trait próprio é FromStr (é o que str::parse usa).
impl FromStr for Estado {
    type Err = String;

    fn from_str(texto: &str) -> Result<Self, Self::Err> {
        match texto {
            "pendente" => Ok(Estado::Pendente),
            "enviada" => Ok(Estado::Enviada),
            "entregue" => Ok(Estado::Entregue),
            "cancelada" => Ok(Estado::Cancelada),
            outro => Err(format!("estado desconhecido: {outro}")),
        }
    }
}

fn main() {
    let a = Cent::from(1290);
    let b: Cent = 1850.into(); // Into vem de graça com From
    println!("{a:?} {b:?} soma {}", a.0 + b.0);

    for valor in [3, 0, 5000] {
        let q: Result<Quantidade, String> = valor.try_into(); // TryInto vem com TryFrom
        match q {
            Ok(q) => println!("{valor:>4} -> {} unidades", q.0),
            Err(e) => println!("{valor:>4} -> {e}"),
        }
    }

    println!("{:?}", "enviada".parse::<Estado>());
    println!("{:?}", "devolvida".parse::<Estado>());

    // A std usa TryFrom para conversões numéricas que podem falhar.
    let grande: u64 = 5_000_000_000;
    println!("u32::try_from(5 mil milhões) = {:?}", u32::try_from(grande));
    println!("u8::try_from(200) = {:?}", u8::try_from(200_i32));
}
