// Módulo 04 · Exemplo 03: HashMap, a API entry e HashSet
// Executar: cargo run --bin 03-hashmap-hashset

use std::collections::{HashMap, HashSet};

fn main() {
    let mut precos: HashMap<u32, u32> = HashMap::new();
    precos.insert(1, 1290);
    precos.insert(5, 1490);
    precos.insert(10, 650);
    let (p5, p7) = (precos.get(&5), precos.get(&7));
    println!("preço do 5: {p5:?}, do 7: {p7:?}");
    if let Some(p) = precos.get_mut(&10) {
        *p = 600;
    }
    println!(
        "tem o 10? {}, vale {}",
        precos.contains_key(&10),
        precos[&10]
    );

    // Linhas das encomendas 1 a 5 do loja.json: (produto_id, quantidade).
    let linhas = [
        (1, 2),
        (5, 1),
        (4, 1),
        (5, 1),
        (2, 1),
        (10, 4),
        (8, 1),
        (6, 1),
        (5, 2),
    ];
    let mut vendidos: HashMap<u32, u32> = HashMap::new();
    for (produto, quantidade) in linhas {
        *vendidos.entry(produto).or_insert(0) += quantidade;
    }
    // A ordem de um HashMap não é fixa: ordena as chaves para mostrar.
    let mut ids: Vec<&u32> = vendidos.keys().collect();
    ids.sort();
    for id in ids {
        println!("produto {id:>2}: {} unidades", vendidos[id]);
    }

    let mut contagem: HashMap<&str, u32> = HashMap::new();
    // Estados das encomendas 1 a 6.
    let estados = [
        "entregue",
        "entregue",
        "entregue",
        "cancelada",
        "entregue",
        "enviada",
    ];
    for estado in estados {
        contagem.entry(estado).and_modify(|n| *n += 1).or_insert(1);
    }
    println!("entregues: {}", contagem["entregue"]);

    // HashSet: valores sem repetição.
    let cidades = [
        "Lisboa", "Porto", "Braga", "Lisboa", "Coimbra", "Porto", "Faro", "Lisboa",
    ];
    let unicas: HashSet<&str> = cidades.into_iter().collect();
    println!(
        "{} cidades diferentes, inclui Faro? {}",
        unicas.len(),
        unicas.contains("Faro")
    );
    let mut lista: Vec<_> = unicas.into_iter().collect();
    lista.sort();
    println!("{lista:?}");
}
