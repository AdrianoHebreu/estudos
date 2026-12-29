// Módulo 06 · Exemplo 08: sobrecarga de operadores e tipos associados
// Executar: cargo run --bin 08-operadores

use std::fmt;
use std::ops::{Add, AddAssign, Mul};

#[derive(Debug, Clone, Copy, PartialEq)]
struct Cent(u32);

// Add tem um tipo associado, Output: o tipo do resultado de a + b.
impl Add for Cent {
    type Output = Cent;

    fn add(self, outro: Cent) -> Cent {
        Cent(self.0 + outro.0)
    }
}

impl AddAssign for Cent {
    fn add_assign(&mut self, outro: Cent) {
        self.0 += outro.0;
    }
}

// Cent * u32 (preço vezes quantidade). O lado direito pode ser outro tipo.
impl Mul<u32> for Cent {
    type Output = Cent;

    fn mul(self, quantidade: u32) -> Cent {
        Cent(self.0 * quantidade)
    }
}

impl fmt::Display for Cent {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{},{:02} EUR", self.0 / 100, self.0 % 100)
    }
}

// Um trait próprio com um tipo associado.
trait Catalogo {
    type Item;
    fn procurar(&self, id: u32) -> Option<&Self::Item>;
}

struct Produtos(Vec<(u32, &'static str)>);

impl Catalogo for Produtos {
    type Item = &'static str;

    fn procurar(&self, id: u32) -> Option<&Self::Item> {
        for (i, nome) in &self.0 {
            if *i == id {
                return Some(nome);
            }
        }
        None
    }
}

fn main() {
    // Encomenda 1: 2 x Romance Policial + 1 x Carregador USB-C.
    let romance = Cent(1290);
    let carregador = Cent(1490);
    let mut total = romance * 2 + carregador;
    println!("Total: {total}");
    total += Cent(650);
    println!("Com uma caneca: {total}");
    println!("Iguais? {}", Cent(100) + Cent(50) == Cent(150));

    let catalogo = Produtos(vec![(1, "Romance Policial"), (5, "Carregador USB-C")]);
    println!("{:?} {:?}", catalogo.procurar(5), catalogo.procurar(9));
}
