# 08 Closures e iteradores

Neste módulo aprendes as **closures** (funções anónimas que capturam variáveis à sua volta, como as arrow functions do JavaScript ou as lambdas do Python) e os **iteradores**, a forma idiomática de percorrer e transformar coleções em Rust. Vês as três formas de captura, os traits Fn, FnMut e FnOnce, como passar e devolver closures, o trait Iterator, os adaptadores e consumidores mais usados, e como implementar um iterador teu. Precisas do ownership e do borrowing (módulo 02), das coleções (módulo 04) e dos traits, de impl Trait e de dyn Trait (módulo 06). Os exemplos estão na pasta exemplos/.

## Closures e captura

Uma closure escreve-se com os parâmetros entre barras verticais e o corpo a seguir. Os tipos são inferidos, e a closure pode usar variáveis do sítio onde foi criada. Um excerto do exemplo 01:

    let dobro = |x: u32| x * 2;
    let em_euros = |cent| format!("{},{:02} EUR", cent / 100, cent % 100);

    // 1. Captura por referência: só lê taxa_iva.
    let taxa_iva = 23;
    let com_iva = |cent: u32| cent + cent * taxa_iva / 100;

    // 2. Captura por referência mutável: altera vendidos.
    let mut vendidos = 0;
    let mut vender = |quantidade: u32| vendidos += quantidade;
    vender(2);
    vender(3);
    println!("Vendidos: {vendidos}"); // o empréstimo &mut acabou no último uso

    // 3. Captura por valor: move leva o ownership para dentro da closure.
    let cliente = String::from("Ana Ribeiro");
    let saudar = move || format!("Olá, {cliente}!");

A saída de cargo run --bin 01-closures-e-captura:

    2580 40,70 EUR
    1000 com IVA: 1230
    taxa ainda acessível: 23
    Vendidos: 5
    Olá, Ana Ribeiro!

- O compilador escolhe a captura mais leve que chega: `&` se a closure só lê, `&mut` se altera, valor se consome. `move` obriga a capturar por valor (para tipos Copy, como o `u32`, é uma cópia).

As regras de borrowing aplicam-se às capturas. Enquanto vender puder ainda ser chamada, vendidos está emprestado como `&mut`. Se lesses vendidos entre duas chamadas, o compilador recusava:

    error[E0502]: cannot borrow `vendidos` as immutable because it is also borrowed as mutable
     --> src\bin\e4.rs:5:16
      |
    3 |     let mut vender = |q: u32| vendidos += q;
      |                      -------- -------- first borrow occurs due to use of `vendidos` in closure
      |                      |
      |                      mutable borrow occurs here
    5 |     println!("{vendidos}");
      |                ^^^^^^^^ immutable borrow occurs here
    6 |     vender(3);
      |     ------ mutable borrow later used here

## Fn, FnMut e FnOnce

Cada closure implementa automaticamente um ou mais de três traits, conforme o que faz com o que capturou. Uma função que recebe uma closure diz no bound o que precisa:

| Trait | Quantas vezes se pode chamar | O que faz ao que capturou |
|---|---|---|
| `FnOnce` | uma vez | pode consumir (mover para fora) |
| `FnMut` | várias vezes | pode alterar |
| `Fn` | várias vezes | só lê |

Todas as closures são FnOnce; as que não consomem são também FnMut; as que não alteram são também Fn. Por isso pedir FnOnce é o bound mais permissivo para quem chama, e pedir Fn o mais exigente.

    fn aplicar_a_todos(precos: &[u32], regra: impl Fn(u32) -> u32) -> Vec<u32> { ... }
    fn repetir(vezes: u32, mut acao: impl FnMut(u32)) { ... }
    fn executar_uma_vez(tarefa: impl FnOnce() -> String) -> String { tarefa() }

    let desconto = 10;
    let com_desconto = aplicar_a_todos(&precos, |p| p - p * desconto / 100);
    let mut registo = Vec::new();
    repetir(3, |i| registo.push(format!("linha {i}")));
    let nome = String::from("Hugo Teixeira");
    let relatorio = executar_uma_vez(move || nome + " (sem email)");

A saída de cargo run --bin 02-fn-fnmut-fnonce (a última linha passa uma função normal, arredondar, onde se pede um Fn):

    Com desconto: [1161, 2700, 4491]
    Registo: ["linha 1", "linha 2", "linha 3"]
    Hugo Teixeira (sem email)
    Arredondados: [1200, 2900, 4900]

A closure `move || nome` devolve a `String` capturada: depois de a chamar uma vez, já não a tem. Passá-la a uma função que pede Fn é recusado:

    error[E0525]: expected a closure that implements the `Fn` trait, but this closure only implements `FnOnce`
     --> src\bin\e5.rs:7:20
      |
    7 |     let entregar = move || nome;
      |                    ^^^^^^^ ---- closure is `FnOnce` because it moves the variable `nome` out of its environment

## Devolver closures

Cada closure tem um tipo próprio, sem nome. Para devolver uma, usas `impl Fn` (um tipo concreto escondido) ou `Box<dyn Fn>` (quando há closures diferentes):

    fn desconto_percentual(pct: u32) -> impl Fn(u32) -> u32 {
        move |cent| cent - cent * pct / 100
    }

    type Regra = Box<dyn Fn(u32) -> u32>;

    fn regra_por_nome(nome: &str) -> Regra {
        match nome {
            "saldos" => Box::new(desconto_percentual(30)),
            "fixo" => Box::new(|cent: u32| cent.saturating_sub(500)),
            _ => Box::new(|cent| cent),
        }
    }

O main guarda as três regras num `Vec<(&str, Regra)>` e aplica-as a 4990. A saída de cargo run --bin 03-closures-como-retorno:

    4990 com 10%: 4491
      saldos: 4990 -> 3493
        fixo: 4990 -> 4490
     nenhuma: 4990 -> 4990

O alias `type Regra` não é só estética: com o tipo escrito por extenso no `Vec`, o clippy queixa-se de um tipo demasiado complexo (type_complexity). Sem o move em desconto_percentual, a closure ficaria com uma referência para pct, uma variável que morre quando a função termina:

    error[E0373]: closure may outlive the current function, but it borrows `pct`, which is owned by the current function
     --> src\bin\e1.rs:2:5
      |
    2 |     |cent| cent - cent * pct / 100
      |     ^^^^^^               --- `pct` is borrowed here
    help: to force the closure to take ownership of `pct` (and any other referenced variables), use the `move` keyword

## O trait Iterator

Um iterador é qualquer tipo que implemente o trait Iterator. Só tem um método obrigatório:

    pub trait Iterator {
        type Item;
        fn next(&mut self) -> Option<Self::Item>;
        // ... e dezenas de métodos com implementação por omissão
    }

O exemplo 04 chama next à mão sobre `precos.iter()` e depois mostra as três formas de obter um iterador de um `Vec`. As primeiras linhas de cargo run --bin 04-iterator-e-next:

    Some(1290)
    Some(1850)
    Some(2999)
    None
    Stock reposto: [45, 30, 15]

| Método | Produz | O Vec depois |
|---|---|---|
| `iter()` | `&T` | continua igual |
| `iter_mut()` | `&mut T` (para alterar no sítio) | alterado |
| `into_iter()` | `T` (os próprios valores) | deixou de existir (foi consumido) |

O for é açúcar sintático: `for x in coisa` chama `into_iter()` e depois next até receber None. `for x in &v` é o mesmo que `v.iter()` e `for x in &mut v` o mesmo que `v.iter_mut()`.

## Adaptadores e preguiça

Um **adaptador** recebe um iterador e devolve outro: map, filter, enumerate, zip, take, skip, chain, flat_map, rev. O exemplo 05 aplica-os a uma tabela de produtos (tuplos com id, nome, categoria, preço e stock):

    let caros: Vec<&str> = PRODUTOS
        .iter()
        .filter(|p| p.3 > 2000)
        .map(|p| p.1)
        .collect();

    for (i, p) in PRODUTOS.iter().enumerate().skip(1).take(2) { ... }

    let linhas: Vec<u32> = PRODUTOS
        .iter()
        .zip(quantidades)
        .map(|(p, q)| p.3 * q)
        .collect();

A saída de cargo run --bin 05-adaptadores (excerto):

    Mais de 20 EUR: ["Atlas Mundial", "Teclado Mecânico", "Conjunto de Panelas"]
    1: Atlas Mundial
    2: Carregador USB-C
    Linhas: [2580, 2999, 4470]
    Ids ao contrário: [10, 8, 6, 5, 3, 1]
    chain: [1, 2, 9, 10]
    flat_map: ["Romance", "Policial", "Atlas", "Mundial"]
    Ainda nada foi processado.
      a processar 1
      a processar 3
    Primeiros preços: [1290, 2999]

As últimas linhas mostram que os iteradores são **preguiçosos**: um map com um println! dentro não corre nada até alguém pedir valores, e com take(2) só processa dois elementos. Se te esqueceres de consumir, o compilador avisa: warning: unused `Map` that must be used, com a nota iterators are lazy and do nothing unless consumed.

Uma cadeia de adaptadores não cria `Vec` intermédios e, em release, fica tão rápida como um ciclo escrito à mão (o capítulo 13.4 do livro mede-o): é uma **abstração de custo zero**.

## Espreitar e janelas

`peekable()` deixa espreitar o próximo elemento sem o consumir, e `next_if` consome-o só se cumprir uma condição. Desde a 1.94 há também `next_if_map`, que consome e transforma ao mesmo tempo: a closure devolve `Ok(valor)` para consumir ou `Err(item)` para o deixar à espera. Para slices, `windows(n)` dá fatias sobrepostas e `array_windows()` (também desde a 1.94) dá arrays de tamanho fixo, que se destruturam no padrão:

    let tokens = ["3", "12", "x", "7"];
    let mut it = tokens.into_iter().peekable();
    let mut numeros = Vec::new();
    while let Some(n) = it.next_if_map(|t| t.parse::<u32>().map_err(|_| t)) {
        numeros.push(n);
    }

    let vendas_mes = [12, 15, 9, 20, 22];
    for janela in vendas_mes.windows(3) {
        let media = janela.iter().sum::<u32>() / 3; // janela: &[u32] com 3 elementos
        print!("{media} ");
    }
    for [antes, depois] in vendas_mes.array_windows() {
        let sinal = if depois > antes { "+" } else { "-" }; // a janela é &[u32; 2]
        print!("{sinal}");
    }

A saída de cargo run --bin 06-peekable-e-janelas:

    Prefixo: PRD, a seguir vem Some('-')
    Números: [3, 12], parou em Some("x")
    12 14 17 (médias móveis de 3 meses)
    +-++ (subidas e descidas)

## Consumidores

Um **consumidor** percorre o iterador até ao fim (ou até ter a resposta) e devolve um valor. O exemplo 07 usa-os sobre uma tabela de produtos com nome, categoria, preço e stock:

    let valor_stock: u32 = PRODUTOS.iter().map(|p| p.2 * p.3).sum();
    let mais_barato = PRODUTOS.iter().min_by_key(|p| p.2).unwrap();
    let unidades = PRODUTOS.iter().fold(0, |acc, p| acc + p.3);
    let precos: HashMap<&str, u32> = PRODUTOS.iter().map(|p| (p.0, p.2)).collect();
    let bons: Result<Vec<u32>, _> = ["12", "7"].iter().map(|s| s.parse()).collect();

A saída de cargo run --bin 07-consumidores:

    Valor do stock: 432510 cêntimos
    Sem stock: 1
    Mais barato: Caneca de Cerâmica, mais caro: Conjunto de Panelas
    Algum acima de 80 EUR? true
    Todos com preço? true
    find: Some("Conjunto de Panelas")
    position: Some(3)
    Unidades em stock: 358
    Preço do Atlas: Some(2999)
    Iniciais: RACTCC
    Ok([12, 7]) Err(ParseIntError { kind: InvalidDigit })

- collect constrói o que o tipo pedir: `Vec`, `HashMap` (a partir de pares), `String` (a partir de `char`) ou até `Result<Vec<T>, E>`, que pára no primeiro erro.
- any, all, find e position param assim que sabem a resposta (curto-circuito).
- fold é o reduce do JavaScript: um valor inicial e uma closure que junta o acumulador com cada elemento.

## Implementar Iterator

Para um tipo teu ser um iterador, implementas next e defines Item. O exemplo 08 divide um total em prestações, com o resto dos cêntimos na última:

    struct Prestacoes {
        base: u32,
        restante: u32,
        faltam: u32,
    }

    impl Iterator for Prestacoes {
        type Item = u32;

        fn next(&mut self) -> Option<u32> {
            if self.faltam == 0 {
                return None;
            }
            let valor = if self.faltam == 1 {
                self.restante
            } else {
                self.base
            };
            self.restante -= valor;
            self.faltam -= 1;
            Some(valor)
        }
    }

Com `Prestacoes::new(8990, 3)` (o Conjunto de Panelas) num for com enumerate, e depois sum e max sobre 7 prestações, cargo run --bin 08-iterador-proprio mostra:

    Prestação 1: 2996 cêntimos
    Prestação 2: 2996 cêntimos
    Prestação 3: 2998 cêntimos
    7 prestações somam 8990; a maior é Some(1286)

Só escreveste next, mas ganhaste enumerate, sum, max e todos os outros métodos do trait, que têm implementação por omissão.

## Resumo

| Construção | Para que serve | Exemplo |
|---|---|---|
| closure | função anónima que captura o ambiente | `let dobro = ...;` (parâmetros entre barras) |
| `move` | capturar por valor | `move ...` antes da lista de parâmetros |
| `Fn`, `FnMut`, `FnOnce` | dizer o que uma função faz com a closure recebida | `regra: impl Fn(u32) -> u32` |
| devolver closures | fábricas de comportamento | `-> impl Fn(u32) -> u32` ou `Box<dyn Fn(u32) -> u32>` |
| `Iterator` | um next que devolve `Option<Item>` | `it.next()` |
| `iter`, `iter_mut`, `into_iter` | emprestar, emprestar para alterar, consumir | `v.iter()` |
| adaptadores | transformar sem percorrer (preguiçosos) | `map`, `filter`, `zip`, `take`, `rev` |
| janelas | fatias sobrepostas de uma slice | `v.windows(3)`, `v.array_windows()` |
| consumidores | percorrer e produzir um resultado | `sum`, `count`, `fold`, `collect` |
| iterador próprio | um tipo teu num for e com os adaptadores | `impl Iterator for Prestacoes` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| E0373 closure may outlive the current function | a closure devolvida ou passada a uma thread empresta uma variável local | acrescenta `move` |
| E0525 expected a closure that implements the `Fn` trait | a closure consome o que capturou e só é FnOnce | pede FnOnce, ou clona o valor dentro da closure |
| E0502 ou E0499 com uma closure FnMut viva | a closure guarda um `&mut` enquanto pode ser chamada | usa a variável depois da última chamada |
| warning unused `Map` that must be used | o iterador nunca foi consumido | acaba com `collect`, `for` ou `for_each` |
| E0382 borrow of moved value depois de `move` | a variável passou para dentro da closure | clona antes do move, ou usa referências |
| `type_complexity` no clippy | tipos como `Vec<(&str, Box<dyn Fn(u32) -> u32>)>` | cria um alias com `type` |

## Exercícios

**PRATICAR:** exercícios 29 a 32 do módulo 16 (soluções no módulo 18).

## Fontes oficiais

- The Rust Programming Language, capítulo 13.1 (closures): https://doc.rust-lang.org/book/ch13-01-closures.html
- The Rust Programming Language, capítulo 13.2 (iteradores): https://doc.rust-lang.org/book/ch13-02-iterators.html
- The Rust Programming Language, capítulo 13.4 (desempenho dos iteradores): https://doc.rust-lang.org/book/ch13-04-performance.html
- Biblioteca padrão, trait Iterator: https://doc.rust-lang.org/std/iter/trait.Iterator.html
- Biblioteca padrão, Peekable (next_if_map): https://doc.rust-lang.org/std/iter/struct.Peekable.html
- Notas da versão 1.94: https://blog.rust-lang.org/2026/03/05/Rust-1.94.0/
