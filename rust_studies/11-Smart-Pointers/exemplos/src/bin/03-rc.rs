// Módulo 11 · Exemplo 03: Rc, vários donos para o mesmo valor
// Executar: cargo run --bin 03-rc

use std::rc::Rc;

struct Categoria {
    nome: String,
}

struct Produto {
    nome: String,
    preco_cent: u32,
    categoria: Rc<Categoria>,
}

fn produto(nome: &str, preco_cent: u32, categoria: &Rc<Categoria>) -> Produto {
    Produto {
        nome: nome.to_string(),
        preco_cent,
        categoria: Rc::clone(categoria),
    }
}

fn main() {
    let livros = Rc::new(Categoria {
        nome: String::from("Livros"),
    });
    println!("contagem inicial: {}", Rc::strong_count(&livros));

    let romance = produto("Romance Policial", 1290, &livros);
    let receitas = produto("Livro de Receitas", 1850, &livros);
    println!("depois de 2 produtos: {}", Rc::strong_count(&livros));

    {
        let atlas = produto("Atlas Mundial", 2999, &livros);
        println!("com o {}: {}", atlas.nome, Rc::strong_count(&livros));
    }
    println!("o atlas saiu de âmbito: {}", Rc::strong_count(&livros));

    let mesma = Rc::ptr_eq(&romance.categoria, &receitas.categoria);
    println!("a mesma categoria na memória? {mesma}");
    let r = &romance;
    println!(
        "{} ({} cent) é de {}",
        r.nome, r.preco_cent, r.categoria.nome
    );

    drop(romance);
    drop(receitas);
    println!("só resta a variável livros: {}", Rc::strong_count(&livros));
}
