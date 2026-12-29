// Módulo 11 · Exemplo 05: Rc<RefCell<T>>, estado partilhado e mutável
// Executar: cargo run --bin 05-rc-refcell

use std::cell::RefCell;
use std::collections::BTreeMap;
use std::rc::Rc;

type Stock = Rc<RefCell<BTreeMap<&'static str, u32>>>;

struct Canal {
    nome: &'static str,
    stock: Stock,
}

impl Canal {
    fn vender(&self, produto: &str, qtd: u32) {
        let mut stock = self.stock.borrow_mut();
        match stock.get_mut(produto) {
            Some(atual) if *atual >= qtd => *atual -= qtd,
            _ => println!("{}: venda de {produto} recusada", self.nome),
        }
    }
}

fn main() {
    let stock: Stock = Rc::new(RefCell::new(BTreeMap::from([
        ("Atlas Mundial", 10),
        ("Conjunto de Panelas", 8),
    ])));

    let online = Canal {
        nome: "online",
        stock: Rc::clone(&stock),
    };
    let fisica = Canal {
        nome: "loja física",
        stock: Rc::clone(&stock),
    };

    online.vender("Conjunto de Panelas", 5);
    fisica.vender("Conjunto de Panelas", 2);
    online.vender("Conjunto de Panelas", 3);
    fisica.vender("Caneca Azul", 1);

    println!("donos do stock: {}", Rc::strong_count(&stock));
    println!("stock final: {:?}", stock.borrow());
}
