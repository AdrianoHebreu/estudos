// Módulo 07 · Exemplo 04: lifetimes em blocos impl
// Executar: cargo run --bin 04-impl-com-lifetimes

use std::fmt;

// Um leitor de campos separados por vírgulas, que avança sobre o texto.
struct Campos<'a> {
    resto: &'a str,
}

impl<'a> Campos<'a> {
    fn new(texto: &'a str) -> Self {
        Campos { resto: texto }
    }

    // Devolve &'a str (do texto original), e não uma referência ao leitor.
    fn proximo(&mut self) -> Option<&'a str> {
        if self.resto.is_empty() {
            return None;
        }
        match self.resto.split_once(',') {
            Some((campo, resto)) => {
                self.resto = resto;
                Some(campo)
            }
            None => {
                let campo = self.resto;
                self.resto = "";
                Some(campo)
            }
        }
    }
}

// '_ : «há aqui uma lifetime, mas não preciso de lhe dar nome».
impl fmt::Display for Campos<'_> {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "falta ler: {:?}", self.resto)
    }
}

fn main() {
    let linha = String::from("5,Carregador USB-C,2,14.90,100");
    let id;
    let nome;
    {
        let mut leitor = Campos::new(&linha);
        id = leitor.proximo();
        nome = leitor.proximo();
        println!("{leitor}");
    } // o leitor desaparece aqui...
    // ...mas os campos continuam válidos, porque vêm de `linha`.
    println!("id {id:?}, nome {nome:?}");
}
