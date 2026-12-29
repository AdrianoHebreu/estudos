// Módulo 14 · Exemplo 02: os designadores ident, ty e tt
// Executar: cargo run --bin 02-designadores

// ident e ty: gera uma struct e um método de leitura por campo.
macro_rules! entidade {
    ($nome:ident { $($campo:ident : $tipo:ty),* $(,)? }) => {
        #[derive(Debug)]
        struct $nome {
            $($campo: $tipo),*
        }

        impl $nome {
            $(fn $campo(&self) -> &$tipo {
                &self.$campo
            })*
        }
    };
}

entidade!(Produto {
    nome: String,
    preco_cent: u32,
    stock: u32,
});

// tt: uma árvore de tokens (um token, ou um grupo entre (), [] ou {}).
macro_rules! contar_tokens {
    () => { 0 };
    ($primeiro:tt $($resto:tt)*) => { 1 + contar_tokens!($($resto)*) };
}

fn main() {
    let p = Produto {
        nome: String::from("Atlas Mundial"),
        preco_cent: 2999,
        stock: 10,
    };
    println!("{p:?}");
    println!("{} custa {} e há {}", p.nome(), p.preco_cent(), p.stock());
    println!("tokens: {}", contar_tokens!(stock (1 + 2) [x, y] { z }));
}
