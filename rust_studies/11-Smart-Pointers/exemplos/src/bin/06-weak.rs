// Módulo 11 · Exemplo 06: ciclos de referências e Weak
// Executar: cargo run --bin 06-weak

use std::cell::RefCell;
use std::rc::{Rc, Weak};

struct No {
    nome: &'static str,
    outro: RefCell<Option<Rc<No>>>,
}

impl Drop for No {
    fn drop(&mut self) {
        println!("  largado: {}", self.nome);
    }
}

struct Categoria {
    nome: &'static str,
    pai: RefCell<Weak<Categoria>>,
    filhas: RefCell<Vec<Rc<Categoria>>>,
}

impl Categoria {
    fn nova(nome: &'static str) -> Rc<Categoria> {
        Rc::new(Categoria {
            nome,
            pai: RefCell::new(Weak::new()),
            filhas: RefCell::new(Vec::new()),
        })
    }

    fn caminho(&self) -> String {
        match self.pai.borrow().upgrade() {
            Some(pai) => format!("{} > {}", pai.caminho(), self.nome),
            None => self.nome.to_string(),
        }
    }
}

impl Drop for Categoria {
    fn drop(&mut self) {
        println!("  largada: {}", self.nome);
    }
}

fn adicionar(pai: &Rc<Categoria>, filha: &Rc<Categoria>) {
    *filha.pai.borrow_mut() = Rc::downgrade(pai);
    pai.filhas.borrow_mut().push(Rc::clone(filha));
}

fn main() {
    {
        let a = Rc::new(No {
            nome: "cliente Ana",
            outro: RefCell::new(None),
        });
        let b = Rc::new(No {
            nome: "encomenda 1",
            outro: RefCell::new(Some(Rc::clone(&a))),
        });
        *a.outro.borrow_mut() = Some(Rc::clone(&b));
        let (fa, fb) = (Rc::strong_count(&a), Rc::strong_count(&b));
        println!("  contagens: a = {fa}, b = {fb}");
    }
    println!("  fim do bloco: nada foi largado (fuga de memória)");

    {
        let casa = Categoria::nova("Casa");
        let cozinha = Categoria::nova("Cozinha");
        let panelas = Categoria::nova("Panelas");
        adicionar(&casa, &cozinha);
        adicionar(&cozinha, &panelas);

        println!("  {}", panelas.caminho());
        let (s, w) = (Rc::strong_count(&casa), Rc::weak_count(&casa));
        println!("  Casa: strong = {s}, weak = {w}");

        drop(casa);
        let pai = cozinha.pai.borrow().upgrade().map(|p| p.nome);
        println!("  depois de largar Casa, o pai da Cozinha é {pai:?}");
    }
}
