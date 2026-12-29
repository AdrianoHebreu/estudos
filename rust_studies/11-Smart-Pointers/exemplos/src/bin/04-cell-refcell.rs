// Módulo 11 · Exemplo 04: Cell e RefCell, mutabilidade interior
// Executar: cargo run --bin 04-cell-refcell

use std::cell::{Cell, RefCell};

struct Produto {
    nome: String,
    consultas: Cell<u32>,
    notas: RefCell<Vec<String>>,
}

impl Produto {
    // Recebe &self, mas atualiza o contador.
    fn ver(&self) -> &str {
        self.consultas.set(self.consultas.get() + 1);
        &self.nome
    }

    fn anotar(&self, nota: &str) {
        self.notas.borrow_mut().push(nota.to_string());
    }
}

fn main() {
    let teclado = Produto {
        nome: String::from("Teclado Mecânico"),
        consultas: Cell::new(0),
        notas: RefCell::new(Vec::new()),
    }; // repara: não é mut

    for _ in 0..2 {
        teclado.ver();
    }
    println!("{}: {} consultas", teclado.ver(), teclado.consultas.get());

    teclado.anotar("stock a zero");
    teclado.anotar("reposição pedida");
    println!("notas: {:?}", teclado.notas.borrow());

    // Várias leituras ao mesmo tempo: permitido.
    let a = teclado.notas.borrow();
    let b = teclado.notas.borrow();
    println!("duas leituras ativas: {} e {} notas", a.len(), b.len());

    // Uma escrita com leituras ativas é recusada em tempo de execução.
    match teclado.notas.try_borrow_mut() {
        Ok(_) => println!("escrita aceite"),
        Err(e) => println!("escrita recusada: {e}"),
    }

    drop(a);
    drop(b);
    match teclado.notas.try_borrow_mut() {
        Ok(mut notas) => {
            notas.push(String::from("chegaram 20 unidades"));
            println!("escrita aceite: {} notas", notas.len());
        }
        Err(e) => println!("escrita recusada: {e}"),
    }
}
