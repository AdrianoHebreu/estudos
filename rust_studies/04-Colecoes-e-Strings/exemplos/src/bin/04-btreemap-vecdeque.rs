// Módulo 04 · Exemplo 04: BTreeMap (ordenado) e VecDeque (fila)
// Executar: cargo run --bin 04-btreemap-vecdeque

use std::collections::{BTreeMap, VecDeque};

fn main() {
    // (data, total em cêntimos) das encomendas de janeiro a abril do loja.json,
    // sem a encomenda 4, que foi cancelada.
    let encomendas = [
        ("2025-01-10", 4070),
        ("2025-01-18", 6480),
        ("2025-02-02", 4450),
        ("2025-03-05", 10880),
        ("2025-03-22", 8689),
        ("2025-04-01", 4750),
        ("2025-04-15", 9980),
        ("2025-04-20", 3500),
    ];
    let mut por_mes: BTreeMap<&str, u32> = BTreeMap::new();
    for (data, total) in encomendas {
        *por_mes.entry(&data[..7]).or_insert(0) += total;
    }
    // Um BTreeMap percorre-se sempre pela ordem das chaves.
    for (mes, total) in &por_mes {
        println!("{mes}: {:>4},{:02} EUR", total / 100, total % 100);
    }
    println!("primeiro mês: {:?}", por_mes.first_key_value());

    // VecDeque: acrescentar e tirar nas duas pontas, sem deslocar tudo.
    let mut fila: VecDeque<u32> = VecDeque::new();
    fila.push_back(8);
    fila.push_back(9);
    fila.push_back(12);
    fila.push_front(6); // urgente: passa para a frente
    println!("fila {fila:?}");
    while let Some(id) = fila.pop_front() {
        println!("a preparar a encomenda {id}, faltam {}", fila.len());
    }
}
