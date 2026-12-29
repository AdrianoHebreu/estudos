### Exercício 13

retain e sort_by_key recebem closures que destruturam o tuplo (|&(_, _, stock)| stock > 0); o módulo 08 explica as closures a fundo. Depois de ordenar por preço, reverse inverte a ordem. &catalogo[..3] é um slice com os três primeiros, e o for sobre ele dá referências aos tuplos.

    fn main() {
        let mut catalogo = vec![
            ("Romance Policial", 1290, 40),
            ("Atlas Mundial", 2999, 10),
            ("Auscultadores Bluetooth", 4990, 30),
            ("Teclado Mecânico", 7900, 0),
            ("Candeeiro de Mesa", 2200, 15),
            ("Conjunto de Panelas", 8990, 8),
            ("Caneca de Cerâmica", 650, 200),
        ];

        catalogo.retain(|&(_, _, stock)| stock > 0);
        println!("{} produtos com stock", catalogo.len());

        catalogo.sort_by_key(|&(_, preco, _)| preco);
        catalogo.reverse();
        println!("Os três mais caros:");
        for (nome, preco, _) in &catalogo[..3] {
            println!("  {nome:<24}{:>4},{:02} EUR", preco / 100, preco % 100);
        }

        println!("posição 5: {:?}", catalogo.get(5));
        println!("posição 6: {:?}", catalogo.get(6));
        println!("remover a posição 9: {:?}", catalogo.try_remove(9));
    }

A saída:

    6 produtos com stock
    Os três mais caros:
      Conjunto de Panelas       89,90 EUR
      Auscultadores Bluetooth   49,90 EUR
      Atlas Mundial             29,99 EUR
    posição 5: Some(("Caneca de Cerâmica", 650, 200))
    posição 6: None
    remover a posição 9: None

**Critérios:** o Teclado Mecânico (stock 0) desaparece; a ordem é decrescente; os três primeiros vêm de um slice, sem copiar o vetor; get e try_remove com índices inexistentes devolvem None em vez de pânico.

### Exercício 14

chars().count() e chars().take(n) trabalham em caracteres, por isso o corte nunca cai a meio de um carácter de dois bytes. A diferença entre bytes e chars aparece nos nomes com acentos: «Teclado Mecânico» tem 17 bytes e 16 caracteres. Em iniciais, a cadeia let só aceita a primeira letra se for maiúscula, o que deixa de fora o «de».

    fn abreviar(nome: &str, max: usize) -> String {
        if nome.chars().count() <= max {
            return nome.to_string();
        }
        let mut curto: String = nome.chars().take(max - 1).collect();
        curto.push('…');
        curto
    }

    fn iniciais(nome: &str) -> String {
        let mut resultado = String::new();
        for palavra in nome.split_whitespace() {
            if let Some(primeira) = palavra.chars().next()
                && primeira.is_uppercase()
            {
                resultado.push(primeira);
            }
        }
        resultado
    }

    fn main() {
        let nomes = [
            "Atlas Mundial",
            "Teclado Mecânico",
            "Caneca de Cerâmica",
            "Auscultadores Bluetooth",
        ];
        for nome in nomes {
            println!(
                "{:<12} {:>2} bytes {:>2} chars  {}",
                abreviar(nome, 12),
                nome.len(),
                nome.chars().count(),
                iniciais(nome)
            );
        }
    }

A saída:

    Atlas Mundi… 13 bytes 13 chars  AM
    Teclado Mec… 17 bytes 16 chars  TM
    Caneca de C… 19 bytes 18 chars  CC
    Auscultador… 23 bytes 23 chars  AB

**Critérios:** abreviar conta caracteres e nunca usa slices de bytes; os nomes curtos ficam iguais; os bytes e os caracteres batem certo com a saída; iniciais ignora as palavras em minúsculas.

### Exercício 15

HashMap::from cria o mapa a partir de um array de pares. O tipo das encomendas usa um alias (type Linhas) para não ficar ilegível (o clippy queixa-se de tipos demasiado complexos). O for interior destrutura cada par com &(produto, quantidade), e o let-else trata o produto desconhecido. Como as chaves dos `BTreeMap` estão sempre ordenadas, a saída sai por id e por nome de categoria sem ordenar nada.

    use std::collections::{BTreeMap, HashMap};

    // As linhas de uma encomenda: (produto, quantidade). O 'static diz que os dados
    // vivem durante todo o programa (escritos no código); o módulo 07 explica.
    type Linhas = &'static [(u32, u32)];

    fn main() {
        // Produtos do loja.json: id -> (categoria, preço em cêntimos).
        let produtos: HashMap<u32, (&str, u32)> = HashMap::from([
            (1, ("Livros", 1290)),
            (2, ("Livros", 1850)),
            (3, ("Livros", 2999)),
            (4, ("Eletrónica", 4990)),
            (5, ("Eletrónica", 1490)),
            (6, ("Eletrónica", 7900)),
            (7, ("Casa", 2200)),
            (8, ("Casa", 8990)),
            (9, ("Casa", 3450)),
            (10, ("Casa", 650)),
        ]);
        // Encomendas do loja.json: (id, estado, linhas (produto, quantidade)).
        let encomendas: [(u32, &str, Linhas); 12] = [
            (1, "entregue", &[(1, 2), (5, 1)]),
            (2, "entregue", &[(4, 1), (5, 1)]),
            (3, "entregue", &[(2, 1), (10, 4)]),
            (4, "cancelada", &[(8, 1)]),
            (5, "entregue", &[(6, 1), (5, 2)]),
            (6, "enviada", &[(3, 1), (7, 2), (1, 1)]),
            (7, "enviada", &[(9, 1), (10, 2)]),
            (8, "pendente", &[(1, 1), (2, 2), (4, 1)]),
            (9, "pendente", &[(7, 1), (10, 2)]),
            (10, "entregue", &[(5, 3), (10, 6)]),
            (11, "enviada", &[(8, 1), (9, 2)]),
            (12, "pendente", &[(4, 2), (1, 3), (10, 1)]),
        ];

        let mut unidades: BTreeMap<u32, u32> = BTreeMap::new();
        let mut receita: BTreeMap<&str, u32> = BTreeMap::new();
        for (id, estado, linhas) in encomendas {
            if estado == "cancelada" {
                println!("encomenda {id} ignorada (cancelada)");
                continue;
            }
            for &(produto, quantidade) in linhas {
                let Some(&(categoria, preco)) = produtos.get(&produto) else {
                    println!("produto {produto} desconhecido");
                    continue;
                };
                *unidades.entry(produto).or_insert(0) += quantidade;
                *receita.entry(categoria).or_insert(0) += preco * quantidade;
            }
        }

        for (produto, n) in &unidades {
            println!("produto {produto:>2}: {n:>2} unidades");
        }
        for (categoria, cent) in &receita {
            println!("{categoria:<11}{:>4},{:02} EUR", cent / 100, cent % 100);
        }
    }

A saída:

    encomenda 4 ignorada (cancelada)
    produto  1:  7 unidades
    produto  2:  3 unidades
    produto  3:  1 unidades
    produto  4:  4 unidades
    produto  5:  7 unidades
    produto  6:  1 unidades
    produto  7:  3 unidades
    produto  8:  1 unidades
    produto  9:  3 unidades
    produto 10: 15 unidades
    Casa        356,90 EUR
    Eletrónica  382,90 EUR
    Livros      175,79 EUR

**Critérios:** a encomenda cancelada não conta; as somas usam entry e or_insert; os mapas de saída são `BTreeMap` (ou as chaves são ordenadas antes de mostrar); os valores batem certo com o loja.json (15 canecas, 382,90 EUR de Eletrónica).

### Exercício 16

O padrão de slice [_, nome, categoria, preco, _] só encaixa quando há exatamente cinco campos e dá nomes aos que interessam. A cadeia let continua só se a categoria for um número e o preço for válido; qualquer falha cai no else e devolve None. preco_para_cent exige dois decimais, o que rejeita "0.5". entry(...).or_default() cria um `Vec` vazio na primeira vez que aparece uma categoria. No módulo 05 vais escrever o mesmo com Result e ?, dizendo também porque é que cada linha falhou.

    use std::collections::BTreeMap;
    use std::fs;

    #[derive(Debug)]
    struct Produto {
        nome: String,
        categoria_id: u32,
        preco_cent: u32,
    }

    fn preco_para_cent(texto: &str) -> Option<u32> {
        if let Some((euros, cent)) = texto.split_once('.')
            && cent.len() == 2
            && let (Ok(euros), Ok(cent)) = (euros.parse::<u32>(), cent.parse::<u32>())
        {
            Some(euros * 100 + cent)
        } else {
            None
        }
    }

    fn ler_linha(linha: &str) -> Option<Produto> {
        let campos: Vec<&str> = linha.split(',').collect();
        if let [_, nome, categoria, preco, _] = campos[..]
            && let Ok(categoria_id) = categoria.parse::<u32>()
            && let Some(preco_cent) = preco_para_cent(preco)
        {
            Some(Produto {
                nome: nome.trim().to_string(),
                categoria_id,
                preco_cent,
            })
        } else {
            None
        }
    }

    fn main() {
        let caminho = concat!(env!("CARGO_MANIFEST_DIR"), "/produtos.csv");
        let mut texto = fs::read_to_string(caminho).expect("falta o produtos.csv");
        texto.push_str("11,Vaso,3,doze,5\n12,Lápis,1,0.5,100\n13,Sem campos\n");

        let mut por_categoria: BTreeMap<u32, Vec<Produto>> = BTreeMap::new();
        let mut rejeitadas = Vec::new();
        for (numero, linha) in texto.lines().enumerate().skip(1) {
            match ler_linha(linha) {
                Some(p) => por_categoria.entry(p.categoria_id).or_default().push(p),
                None => rejeitadas.push(numero + 1),
            }
        }

        for (categoria, produtos) in &mut por_categoria {
            produtos.sort_by_key(|p| p.preco_cent);
            let mut nomes = Vec::new();
            for p in produtos.iter() {
                nomes.push(p.nome.as_str());
            }
            println!("categoria {categoria}: {}", nomes.join(", "));
        }
        println!("linhas rejeitadas: {rejeitadas:?}");
    }

A saída:

    categoria 1: Romance Policial, Livro de Receitas, Atlas Mundial
    categoria 2: Carregador USB-C, Auscultadores Bluetooth, Teclado Mecânico
    categoria 3: Caneca de Cerâmica, Candeeiro de Mesa, Manta de Sofá, Conjunto de Panelas
    linhas rejeitadas: [12, 13, 14]

**Critérios:** nenhum unwrap, expect ou índice que possa entrar em pânico ao ler uma linha; as três linhas inválidas são rejeitadas e as dez boas aceites; cada categoria vem ordenada por preço; os números das linhas rejeitadas estão certos.
