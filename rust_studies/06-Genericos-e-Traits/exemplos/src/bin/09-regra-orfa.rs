// Módulo 06 · Exemplo 09: a regra órfã e o padrão newtype
// Executar: cargo run --bin 09-regra-orfa

use std::fmt;

// Display e Vec são da std: não podes juntá-los aqui. Embrulha o Vec num tipo teu.
struct Precos(Vec<u32>);

impl fmt::Display for Precos {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{} preços:", self.0.len())?;
        for cent in &self.0 {
            write!(f, " {},{:02}", cent / 100, cent % 100)?;
        }
        Ok(())
    }
}

fn main() {
    let precos = Precos(vec![1290, 1850, 2999]);
    println!("{precos}");
}
