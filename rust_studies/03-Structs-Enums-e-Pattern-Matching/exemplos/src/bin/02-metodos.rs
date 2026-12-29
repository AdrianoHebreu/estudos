// Módulo 03 · Exemplo 02: impl, métodos e funções associadas
// Executar: cargo run --bin 02-metodos

#[derive(Debug)]
struct Produto {
    nome: String,
    preco_cent: u32,
    stock: u32,
}

impl Produto {
    // Função associada (sem self): chama-se com Produto::new.
    fn new(nome: &str, preco_cent: u32, stock: u32) -> Self {
        Self {
            nome: nome.to_string(),
            preco_cent,
            stock,
        }
    }

    // &self: só lê.
    fn preco_euros(&self) -> String {
        format!("{},{:02} EUR", self.preco_cent / 100, self.preco_cent % 100)
    }

    // &mut self: altera o produto.
    fn vender(&mut self, quantidade: u32) -> bool {
        if quantidade > self.stock {
            return false;
        }
        self.stock -= quantidade;
        true
    }

    // self: consome o produto e devolve parte dele.
    fn into_nome(self) -> String {
        self.nome
    }
}

fn main() {
    let mut panelas = Produto::new("Conjunto de Panelas", 8990, 8);
    println!("{} a {}", panelas.nome, panelas.preco_euros());

    println!("vender 3: {}", panelas.vender(3));
    println!("vender 9: {}", panelas.vender(9));
    println!("stock: {}", panelas.stock);

    let nome = panelas.into_nome();
    println!("só resta o nome: {nome}");
    // println!("{:?}", panelas); // erro: `panelas` foi movido por into_nome
}
