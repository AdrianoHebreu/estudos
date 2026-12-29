// Módulo 04 · Exemplo 01: Vec, o vetor que cresce
// Executar: cargo run --bin 01-vec

fn main() {
    let mut precos: Vec<u32> = Vec::new();
    precos.push(1290);
    precos.push(2999);
    precos.push(650);
    let mut stocks = vec![40, 25, 10, 30, 100];
    println!("precos {precos:?}, len {}", precos.len());

    // Índice: entra em pânico se não existir. get: devolve Option.
    println!("precos[1] = {}", precos[1]);
    println!("get(1) = {:?}, get(9) = {:?}", precos.get(1), precos.get(9));

    // Iterar a ler e a alterar.
    let mut total = 0;
    for p in &precos {
        total += p;
    }
    for s in &mut stocks {
        *s += 5;
    }
    println!("total {total}, stocks {stocks:?}");

    // Ordenar, tirar repetidos seguidos, filtrar no lugar.
    let mut ids = vec![5, 1, 10, 5, 1, 4, 10, 10];
    ids.sort();
    println!("sort: {ids:?}");
    ids.dedup();
    println!("dedup: {ids:?}");
    ids.retain(|&id| id != 4);
    println!("retain sem o 4: {ids:?}, contém 5? {}", ids.contains(&5));

    // push_mut (1.95): acrescenta e devolve &mut ao novo elemento.
    let novo = precos.push_mut(1850);
    *novo -= 100; // promoção no Livro de Receitas
    println!("depois de push_mut: {precos:?}");

    // try_remove (1.101): como remove, mas devolve Option em vez de pânico.
    println!("try_remove(0) = {:?}", precos.try_remove(0));
    println!("try_remove(9) = {:?}", precos.try_remove(9));
    println!(
        "fica {precos:?}, capacidade >= len: {}",
        precos.capacity() >= precos.len()
    );
}
