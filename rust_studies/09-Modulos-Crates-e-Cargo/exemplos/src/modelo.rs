//! O modelo: produtos com campos públicos e privados.

#[derive(Debug, Clone)]
pub struct Produto {
    pub id: u32,
    pub nome: String,
    pub preco_cent: u32,
    stock: u32, // privado: só se altera pelos métodos
}

impl Produto {
    pub fn new(id: u32, nome: &str, preco_cent: u32, stock: u32) -> Self {
        Produto {
            id,
            nome: nome.to_string(),
            preco_cent,
            stock,
        }
    }

    pub fn stock(&self) -> u32 {
        self.stock
    }

    // Visível em todo este crate (a biblioteca), mas não para quem a usa.
    pub(crate) fn retirar(&mut self, quantidade: u32) -> bool {
        if quantidade > self.stock {
            return false;
        }
        self.stock -= quantidade;
        true
    }
}
