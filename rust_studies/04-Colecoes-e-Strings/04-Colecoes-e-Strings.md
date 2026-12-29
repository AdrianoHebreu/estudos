# 04 Coleções e strings

Os arrays e os tuplos do módulo 01 têm tamanho fixo. Neste módulo usas as coleções que crescem e vivem no heap: o `Vec` (a lista), a `String` (o texto, sempre em UTF-8), o `HashMap` e o `HashSet`, o `BTreeMap` (ordenado) e a `VecDeque` (fila). No fim, lês o produtos.csv da loja para um vetor de structs. Precisas dos módulos 02 (ownership, &str, slices) e 03 (structs, Option). Os cinco exemplos estão na pasta exemplos/.

## Vec: criar, ler, percorrer e ordenar

`Vec<T>` é uma lista de valores do mesmo tipo que cresce no heap, como um array de JavaScript ou uma list de Python (mas com um só tipo). Excerto do exemplo 01-vec:

    let mut precos: Vec<u32> = Vec::new();
    precos.push(1290);
    precos.push(2999);
    precos.push(650);
    let mut stocks = vec![40, 25, 10, 30, 100];
    println!("precos[1] = {}", precos[1]);
    println!("get(1) = {:?}, get(9) = {:?}", precos.get(1), precos.get(9));
    for s in &mut stocks {
        *s += 5;
    }
    let mut ids = vec![5, 1, 10, 5, 1, 4, 10, 10];
    ids.sort();
    ids.dedup();
    ids.retain(|&id| id != 4);

A saída (cargo run --bin 01-vec) inclui:

    precos[1] = 2999
    get(1) = Some(2999), get(9) = None
    total 4939, stocks [45, 30, 15, 35, 105]
    dedup: [1, 4, 5, 10]
    retain sem o 4: [1, 5, 10], contém 5? true

- vec![...] cria um vetor já com valores. Vec::new() cria-o vazio; o tipo vem da anotação ou do primeiro push. precos[9] entra em pânico (index out of bounds); precos.get(9) devolve None. Usa get quando o índice pode não existir.
- for p in &precos percorre a ler; for s in &mut stocks percorre a alterar (`*s` é o valor). for p in precos, sem &, consome o vetor.
- dedup só tira repetidos **seguidos**, por isso vem depois de sort. retain mantém os elementos para os quais a função devolve true. |&id| id != 4 é uma **closure**, uma função anónima escrita no sítio; o módulo 08 explica-as.

## push_mut e try_remove

Duas adições recentes ao Vec. push_mut (estável desde a 1.95) acrescenta um elemento e devolve uma referência mutável para ele, sem teres de o procurar depois. try_remove (estável desde a 1.101) é como remove, mas devolve um `Option` em vez de entrar em pânico quando o índice não existe:

    let novo = precos.push_mut(1850);
    *novo -= 100; // promoção no Livro de Receitas
    println!("depois de push_mut: {precos:?}");

    println!("try_remove(0) = {:?}", precos.try_remove(0));
    println!("try_remove(9) = {:?}", precos.try_remove(9));

A saída:

    depois de push_mut: [1290, 2999, 650, 1750]
    try_remove(0) = Some(1290)
    try_remove(9) = None

remove(i) e try_remove(i) deslocam os elementos seguintes uma posição para trás; num vetor grande, se a ordem não importa, swap_remove(i) é mais rápido (troca com o último).

## String e UTF-8

Uma `String` é um `Vec<u8>` com uma garantia: os bytes são sempre UTF-8 válido. No UTF-8, as letras sem acento ocupam um byte, mas «â» ocupa dois e um emoji quatro. Por isso, o comprimento em bytes e o número de caracteres são coisas diferentes. Excerto do exemplo 02-strings-utf8:

    let nome = String::from("Caneca de Cerâmica");
    let (bytes, chars) = (nome.len(), nome.chars().count());
    println!("{nome}: {bytes} bytes, {chars} chars");

    let palavra = "Cerâmica";
    println!("bytes: {:?}", palavra.as_bytes());
    println!("terceiro char: {:?}", palavra.chars().nth(2));
    let (a, b) = (palavra.get(0..4), palavra.get(0..5));
    println!("get(0..4) = {a:?}, get(0..5) = {b:?}");

A saída:

    Caneca de Cerâmica: 19 bytes, 18 chars
    bytes: [67, 101, 114, 195, 162, 109, 105, 99, 97]
    terceiro char: Some('r')
    get(0..4) = None, get(0..5) = Some("Cerâ")

O «â» são os bytes 195 e 162. len() conta bytes; chars().count() conta caracteres (percorrendo o texto todo). Como um índice inteiro não diz se queres o byte ou o carácter, o Rust não deixa escrever palavra[0]:

    error[E0277]: the type `str` cannot be indexed by `{integer}`
     --> src\main.rs:3:28
      |
    3 |     let primeira = palavra[0];
      |                            ^ string indices are ranges of `usize`
      |
      = note: you can use `.chars().nth()` or `.bytes().nth()`

Um slice com um intervalo de bytes compila, mas &palavra[0..4] corta o «â» ao meio e o programa entra em pânico ao executar:

    thread 'main' (6080) panicked at src\main.rs:3:26:
    end byte index 4 is not a char boundary; it is inside 'â' (bytes 3..5 of string)

Com get(0..4) recebes None em vez do pânico. Em JavaScript, "Cerâmica"[3] funciona porque as strings são UTF-16; o Rust obriga-te a escolher entre bytes e caracteres.

## Trabalhar com texto

Construir e transformar: push_str, push, += e format! acrescentam; to_uppercase, replace e trim devolvem uma String ou &str nova. Para cortar e dividir, o exemplo 02 continua:

    let ficheiro = "dados/produtos.csv";
    println!("{}", ficheiro.trim_prefix("dados/").trim_suffix(".csv"));
    println!("{}", "produtos.csv".trim_prefix("dados/"));

    if let Some((chave, valor)) = "preco=12.90".split_once('=') {
        println!("chave {chave:?}, valor {valor:?}");
    }

    let codigo = String::from("PT-ç");
    let invertido: String = codigo.into_chars().rev().collect();

A saída:

    produtos
    produtos.csv
    chave "preco", valor "12.90"
    invertido: ç-TP

- trim_prefix e trim_suffix (estáveis desde a 1.100) tiram o prefixo ou o sufixo se existir e, se não existir, devolvem o texto igual. strip_prefix e strip_suffix devolvem `Option`: "produtos.csv".strip_prefix("dados/") dá None, o sinal de que o prefixo não estava lá.
- split_once divide no primeiro separador e devolve Some((antes, depois)); split(',') divide em todos e dá um iterador (com collect, um `Vec<&str>`).
- into_chars (estável desde a 1.101) consome a String e dá os caracteres por valor; chars() só empresta. collect junta-os de novo numa String.

## HashMap e a API entry

`HashMap<K, V>` associa chaves a valores, como um objeto de JavaScript ou um dict de Python. Precisa de use std::collections::HashMap. Excerto do exemplo 03-hashmap-hashset:

    let mut precos: HashMap<u32, u32> = HashMap::new();
    precos.insert(1, 1290);
    precos.insert(5, 1490);
    let (p5, p7) = (precos.get(&5), precos.get(&7));
    println!("preço do 5: {p5:?}, do 7: {p7:?}");

    // Linhas das encomendas 1 a 5 do loja.json: (produto_id, quantidade).
    let mut vendidos: HashMap<u32, u32> = HashMap::new();
    for (produto, quantidade) in linhas {
        *vendidos.entry(produto).or_insert(0) += quantidade;
    }
    let mut ids: Vec<&u32> = vendidos.keys().collect();
    ids.sort();

A saída começa por:

    preço do 5: Some(1490), do 7: None
    tem o 10? true, vale 600
    produto  1: 2 unidades
    produto  2: 1 unidades

- get devolve um `Option` com uma referência; mapa[&chave] entra em pânico se a chave não existir. entry(chave) devolve a «entrada» da chave, exista ou não. or_insert(0) insere 0 se faltar e devolve uma &mut para o valor, que `*... += quantidade` atualiza. É a forma idiomática de contar e somar por chave, numa só procura. and_modify altera o valor só quando a chave já existe.
- **A ordem de um HashMap não é fixa**: muda de execução para execução. Para mostrar, ordena as chaves (como acima) ou usa um BTreeMap.

## HashSet, BTreeMap e VecDeque

Um `HashSet<T>` guarda valores sem repetição: no exemplo 03, as oito cidades dos clientes dão 5 cidades diferentes, inclui Faro? true. O exemplo 04-btreemap-vecdeque soma o total das encomendas por mês num `BTreeMap`, que mantém as chaves ordenadas, e usa uma `VecDeque` como fila:

    let mut por_mes: BTreeMap<&str, u32> = BTreeMap::new();
    for (data, total) in encomendas {
        *por_mes.entry(&data[..7]).or_insert(0) += total;
    }
    let mut fila: VecDeque<u32> = VecDeque::new();
    fila.push_back(8);
    fila.push_back(9);
    fila.push_back(12);
    fila.push_front(6); // urgente: passa para a frente
    while let Some(id) = fila.pop_front() {

Percorrido com for (mes, total) in &por_mes, o mapa sai por ordem de mês:

    2025-01:  105,50 EUR
    2025-02:   44,50 EUR
    2025-03:  195,69 EUR
    2025-04:  182,30 EUR
    fila [6, 8, 9, 12]
    a preparar a encomenda 6, faltam 3

| Coleção | Quando usar | Custo típico |
|---|---|---|
| `Vec<T>` | lista ordenada por posição | acrescentar no fim e ler por índice: muito rápido |
| `VecDeque<T>` | fila, acrescentar e tirar nas duas pontas | `push_front` e `pop_front` rápidos |
| `HashMap<K, V>` | procurar por chave, ordem indiferente | procura em tempo constante |
| `BTreeMap<K, V>` | procurar por chave e percorrer por ordem | procura em tempo logarítmico |
| `HashSet<T>` e `BTreeSet<T>` | valores únicos, pertença | como os mapas correspondentes |

## Ler o produtos.csv para um Vec de structs

O exemplo 05-ler-csv junta tudo: lê o ficheiro, divide-o em linhas e campos e guarda cada linha numa struct Produto (id, nome, categoria_id, preco_cent, stock). A função preco_para_cent divide "12.90" no ponto com split_once, converte as duas partes com parse e devolve euros × 100 + cêntimos:

    fn ler_produtos(texto: &str) -> Vec<Produto> {
        let mut produtos = Vec::new();
        for linha in texto.lines().skip(1) {
            let campos: Vec<&str> = linha.split(',').collect();
            produtos.push(Produto {
                id: campos[0].parse().expect("id inválido"),
                nome: campos[1].to_string(),
                categoria_id: campos[2].parse().expect("categoria inválida"),
                preco_cent: preco_para_cent(campos[3]),
                stock: campos[4].parse().expect("stock inválido"),
            });
        }
        produtos
    }

O main ordena com produtos.sort_by_key(|p| p.preco_cent), soma o valor do stock em `u64` (para não transbordar) e filtra com retain(|p| p.stock < 10):

    10 produtos; o primeiro é o Romance Policial
    Mais barato: Caneca de Cerâmica; mais caro: Conjunto de Panelas
    Valor do stock: 7304,60 EUR
    Stock baixo: Teclado Mecânico (id 6, categoria 2): 0
    Stock baixo: Conjunto de Panelas (id 8, categoria 3): 8

O preço nunca passa por f64: "12.90" divide-se no ponto e cada parte é um inteiro. Os expect param o programa à primeira linha mal formada; o módulo 05 troca-os por erros tratados com Result e ?.

## Resumo

| Construção | Para que serve | Exemplo |
|---|---|---|
| `Vec<T>` | lista que cresce | `let mut v = vec![1, 2]; v.push(3);` |
| `sort`, `dedup`, `retain` | ordenar, tirar repetidos, filtrar | `v.sort(); v.dedup();` |
| `push_mut`, `try_remove` | acrescentar e alterar, remover sem pânico | `v.try_remove(9)` |
| `trim_prefix`, `strip_prefix` | tirar prefixo (igual ou `Option`) | `s.trim_prefix("dados/")` |
| `split_once`, `split` | dividir texto | `s.split_once('=')` |
| `HashMap` e `entry` | contar e somar por chave | `*m.entry(k).or_insert(0) += 1;` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| E0277 `str` cannot be indexed | `s[0]` numa String | usa `s.chars().nth(0)` ou `s.as_bytes()[0]` |
| not a char boundary | slice de bytes a meio de um carácter | usa `s.get(a..b)` ou `char_indices` |
| index out of bounds | índice inexistente num Vec | usa `v.get(i)` ou `try_remove` |
| ordem diferente em cada execução | iterar um HashMap | ordena as chaves ou usa BTreeMap |
| E0502 ao alterar o Vec num for | `for x in &v` e `v.push` ao mesmo tempo | junta as alterações noutro Vec e aplica depois |

## Exercícios

**PRATICAR:** exercícios 13 a 16 do módulo 16 (soluções no módulo 18).

## Fontes oficiais

- The Rust Programming Language, capítulo 8 (coleções comuns): https://doc.rust-lang.org/book/ch08-00-common-collections.html
- The Rust Programming Language, strings e UTF-8: https://doc.rust-lang.org/book/ch08-02-strings.html
- Biblioteca padrão, Vec: https://doc.rust-lang.org/std/vec/struct.Vec.html
- Biblioteca padrão, o tipo str: https://doc.rust-lang.org/std/primitive.str.html
- Biblioteca padrão, as coleções e quando usar cada uma: https://doc.rust-lang.org/std/collections/index.html
