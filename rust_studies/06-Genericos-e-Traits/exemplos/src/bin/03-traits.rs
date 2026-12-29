// Módulo 06 · Exemplo 03: definir e implementar traits
// Executar: cargo run --bin 03-traits

trait Descrever {
    fn nome(&self) -> String; // obrigatório

    fn descricao(&self) -> String {
        format!("{} (sem detalhes)", self.nome()) // por omissão
    }
}

struct Produto {
    nome: String,
    preco_cent: u32,
    stock: u32,
}

struct Categoria {
    nome: String,
}

impl Descrever for Produto {
    fn nome(&self) -> String {
        self.nome.clone()
    }

    fn descricao(&self) -> String {
        let (euros, cent) = (self.preco_cent / 100, self.preco_cent % 100);
        format!(
            "{} a {euros},{cent:02} EUR, {} em stock",
            self.nome, self.stock
        )
    }
}

impl Descrever for Categoria {
    fn nome(&self) -> String {
        self.nome.clone()
    }
    // descricao: fica a versão por omissão
}

// Um trait teu também se pode implementar para tipos da biblioteca padrão.
impl Descrever for u32 {
    fn nome(&self) -> String {
        format!("o número {self}")
    }
}

fn main() {
    let atlas = Produto {
        nome: String::from("Atlas Mundial"),
        preco_cent: 2999,
        stock: 10,
    };
    let casa = Categoria {
        nome: String::from("Casa"),
    };

    println!("{}", atlas.descricao());
    println!("{}", casa.descricao());
    println!("{}", 42.descricao());
}
