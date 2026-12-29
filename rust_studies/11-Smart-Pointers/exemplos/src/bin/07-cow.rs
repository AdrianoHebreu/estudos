// Módulo 11 · Exemplo 07: Cow, emprestar ou possuir conforme o caso
// Executar: cargo run --bin 07-cow

use std::borrow::Cow;

// Identificador de URL de um produto. Só cria uma String se tiver de mudar.
fn slug(nome: &str) -> Cow<'_, str> {
    if nome.chars().all(|c| c.is_ascii_lowercase() || c == '-') {
        return Cow::Borrowed(nome);
    }
    let trocar = |c| match c {
        ' ' => '-',
        'á' | 'â' => 'a',
        outro => outro,
    };
    Cow::Owned(nome.to_lowercase().chars().map(trocar).collect())
}

fn email<'a>(nome: &str, email: Option<&'a str>) -> Cow<'a, str> {
    match email {
        Some(e) => Cow::Borrowed(e),
        None => Cow::Owned(format!("(sem email: {nome})")),
    }
}

fn mostrar(c: Cow<'_, str>) -> String {
    match c {
        Cow::Borrowed(s) => format!("{s} (emprestado)"),
        Cow::Owned(s) => format!("{s} (String nova)"),
    }
}

fn main() {
    for nome in ["atlas-mundial", "Teclado Mecânico", "Manta de Sofá"] {
        println!("{nome:<18} -> {}", mostrar(slug(nome)));
    }

    println!(
        "{}",
        mostrar(email("Ana Ribeiro", Some("ana.ribeiro@exemplo.pt")))
    );
    println!("{}", mostrar(email("Hugo Teixeira", None)));

    // to_mut clona só na primeira escrita; into_owned devolve a String.
    let mut nome = Cow::Borrowed("Caneca de Cerâmica");
    println!("emprestado? {}", matches!(nome, Cow::Borrowed(_)));
    nome.to_mut().push_str(" (promoção)");
    println!("emprestado? {} -> {nome}", matches!(nome, Cow::Borrowed(_)));
    let texto: String = nome.into_owned(); // já não clona: era Owned
    assert_eq!(texto.len(), 32);
}
