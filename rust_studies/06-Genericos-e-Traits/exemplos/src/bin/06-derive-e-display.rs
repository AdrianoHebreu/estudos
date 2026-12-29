// Módulo 06 · Exemplo 06: derive e Display
// Executar: cargo run --bin 06-derive-e-display

use std::collections::HashSet;
use std::fmt;

#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Hash, Default)]
struct Cent(u32);

impl fmt::Display for Cent {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "{},{:02} EUR", self.0 / 100, self.0 % 100)
    }
}

// Ord derivado num enum segue a ordem das variantes.
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Hash)]
enum Estado {
    Pendente,
    Enviada,
    Entregue,
    Cancelada,
}

#[derive(Debug, Default)]
struct Filtro {
    categoria_id: Option<u32>,
    preco_max: Option<Cent>,
    so_com_stock: bool,
}

fn aceita(f: &Filtro, categoria_id: u32, preco: Cent, stock: u32) -> bool {
    let categoria_ok = f.categoria_id.is_none() || f.categoria_id == Some(categoria_id);
    let preco_ok = match f.preco_max {
        Some(max) => preco <= max,
        None => true,
    };
    categoria_ok && preco_ok && (stock > 0 || !f.so_com_stock)
}

fn main() {
    let mut precos = vec![Cent(2999), Cent(650), Cent(7900), Cent(1290)];
    let copia = precos[0]; // Copy: precos[0] continua válido
    precos.sort(); // Ord
    println!("Ordenados: {precos:?}");
    println!("Mais caro: {}", precos.iter().max().unwrap()); // Display
    println!("Cópia igual? {}", copia == Cent(2999)); // PartialEq
    println!("Cent por omissão: {:?}", Cent::default());

    let mut estados = vec![Estado::Entregue, Estado::Pendente, Estado::Cancelada];
    estados.sort();
    println!("{estados:?}");
    println!("Enviada < Entregue? {}", Estado::Enviada < Estado::Entregue);

    let vistos: HashSet<Estado> = [Estado::Pendente, Estado::Pendente].into();
    println!("Estados distintos: {}", vistos.len()); // Hash + Eq

    let filtro = Filtro {
        so_com_stock: true,
        ..Default::default()
    };
    println!("{filtro:?}");
    println!(
        "Teclado sem stock passa? {}",
        aceita(&filtro, 2, Cent(7900), 0)
    );
    println!("Atlas passa? {}", aceita(&filtro, 1, Cent(2999), 10));
}
