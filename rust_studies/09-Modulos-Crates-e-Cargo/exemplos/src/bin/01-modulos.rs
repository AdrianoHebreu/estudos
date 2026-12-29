// Módulo 09 · Exemplo 01: mod, pub, use, self, super e crate num só ficheiro
// Executar: cargo run --bin 01-modulos

mod loja {
    pub mod produtos {
        pub fn nome(id: u32) -> &'static str {
            match id {
                1 => "Romance Policial",
                5 => "Carregador USB-C",
                _ => "desconhecido",
            }
        }

        pub fn descricao(id: u32) -> String {
            // self: este módulo; super: o módulo pai (loja).
            format!("{} [{}]", self::nome(id), super::interno::codigo(id))
        }
    }

    // Sem pub: só a loja e os seus filhos o veem.
    mod interno {
        pub fn codigo(id: u32) -> String {
            format!("PRD-{id:04}")
        }
    }

    pub(crate) fn versao() -> &'static str {
        "1.0"
    }
}

// use encurta os caminhos; crate:: é a raiz deste crate.
use crate::loja::produtos;
use loja::produtos::nome as nome_do_produto;

fn main() {
    println!("{}", produtos::descricao(1));
    println!("{}", nome_do_produto(5));
    println!("{}", loja::produtos::nome(9));
    println!("versão {}", loja::versao());
}
