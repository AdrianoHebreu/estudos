// Módulo 14 · Exemplo 01: macros declarativas com macro_rules!
// Executar: cargo run --bin 01-macro-rules

// Formata cêntimos como euros: euros!(1290) dá "12,90 EUR".
macro_rules! euros {
    ($cent:expr) => {
        format!("{},{:02} EUR", $cent / 100, $cent % 100)
    };
}

// Repetição: aceita zero ou mais expressões separadas por vírgulas.
macro_rules! soma {
    ($($x:expr),* $(,)?) => {
        0 $(+ $x)*
    };
}

// Um BTreeMap a partir de pares chave => valor.
macro_rules! mapa {
    ($($chave:expr => $valor:expr),* $(,)?) => {{
        let mut m = std::collections::BTreeMap::new();
        $(m.insert($chave, $valor);)*
        m
    }};
}

// Vários braços, experimentados por ordem.
macro_rules! iva {
    (livro $cent:expr) => {
        $cent * 106 / 100
    };
    ($cent:expr) => {
        $cent * 123 / 100
    };
}

fn main() {
    println!("{}", euros!(1290));
    println!("{}", euros!(2 * 1290 + 1490)); // a expressão conta como um todo
    println!("soma: {}", soma!(1290, 1850, 2999));
    println!("soma vazia: {}", soma!());
    let stock = mapa! {
        "Atlas Mundial" => 10,
        "Manta de Sofá" => 20,
    };
    println!("{stock:?}");
    println!(
        "IVA: livro {} e auscultadores {}",
        iva!(livro 1290),
        iva!(4990)
    );
}
