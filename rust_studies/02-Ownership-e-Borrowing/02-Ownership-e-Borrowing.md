# 02 Ownership e borrowing

Este é o módulo mais importante do curso: o **ownership** (posse) é a ideia que permite ao Rust libertar a memória sem garbage collector e sem erros. Vais ver onde vivem os valores (a pilha e o heap), as três regras do ownership, o que é mover e clonar, os tipos Copy, as referências (o **borrowing**, empréstimo) e a regra «várias & ou uma &mut», e os slices. Precisas do módulo 01. Os cinco exemplos estão na pasta exemplos/.

## A pilha e o heap

Um programa guarda os dados em duas zonas de memória:

- A **pilha** (stack) guarda as variáveis locais de cada função. É muito rápida: criar uma variável é avançar um ponteiro, e tudo o que a função criou desaparece quando ela termina. Mas só aceita valores com um tamanho conhecido ao compilar (um u32 tem 4 bytes, um [u32; 4] tem 16).
- O **heap** guarda dados que podem crescer ou cujo tamanho só se sabe ao executar, como um texto lido de um ficheiro. Pedir espaço ao heap é mais lento, e alguém tem de o devolver no fim.

Em JavaScript e Python, quase tudo vive no heap e o garbage collector descobre, de vez em quando, o que já não é usado. Em C, és tu que chamas free (e erras). O Rust devolve a memória no momento exato, seguindo quem é o dono de cada valor. Excerto do exemplo 01-pilha-heap:

    println!("String: {} bytes", size_of::<String>());
    println!("&str: {} bytes", size_of::<&str>());
    let mut nome = String::new();
    println!("vazia: len {}, capacity {}", nome.len(), nome.capacity());
    for parte in ["Romance", " ", "Policial"] {
        nome.push_str(parte);
        println!("{nome:?}: len {}, capacity {}", nome.len(), nome.capacity());
    }

A saída (cargo run --bin 01-pilha-heap) inclui:

    String: 24 bytes
    &str: 16 bytes
    vazia: len 0, capacity 0
    "Romance": len 7, capacity 8
    "Romance ": len 8, capacity 8
    "Romance Policial": len 16, capacity 16

Uma `String` são sempre 24 bytes na pilha: um ponteiro para o texto no heap, a capacidade reservada e o comprimento usado. Quando o texto não cabe na capacidade, a String pede um bloco maior ao heap, copia o texto e devolve o antigo. Uma `&str` são 16 bytes: um ponteiro e um comprimento.

## As três regras do ownership

1. Cada valor tem um **dono** (owner): a variável que o guarda.
2. Só pode haver um dono de cada vez.
3. Quando o dono sai de âmbito (a chaveta que fecha o bloco onde foi declarado), o valor é libertado. Para uma String, isso devolve o texto ao heap.

No fim do exemplo 01, uma variável temporario é dona da String "Atlas Mundial" dentro de um bloco { }; na chaveta de fecho, o Rust insere a libertação. Não há free à mão nem garbage collector. A regra 2 é a que mais vais sentir: o que acontece quando escreves let b = a com uma String?

## Mover e clonar

Atribuir uma String a outra variável **move** o valor: os 24 bytes da pilha são copiados para a nova variável, o texto no heap fica onde está, e a variável antiga deixa de ser válida. Se as duas continuassem válidas, ambas tentariam libertar o mesmo texto no fim (o «double free» do C). Excerto do exemplo 02-mover-clonar:

    let nome = String::from("Carregador USB-C");
    let movido = nome;
    // println!("{nome}"); // erro E0382: `nome` já foi movido
    println!("movido: {movido}");

    let original = String::from("Teclado Mecânico");
    let clone = original.clone();
    println!("original: {original}, clone: {clone}");

Usar nome depois do move, como na linha comentada, não compila. Num programa mínimo, o erro é:

    error[E0382]: borrow of moved value: `nome`
     --> src\main.rs:4:16
      |
    2 |     let nome = String::from("Carregador USB-C");
      |         ---- move occurs because `nome` has type `String`, which does not implement the `Copy` trait
    3 |     let movido = nome;
      |                  ---- value moved here
    4 |     println!("{nome} e {movido}");
      |                ^^^^ value borrowed here after move
      |
    help: consider cloning the value if the performance cost is acceptable

clone() faz uma cópia completa, com um bloco novo no heap: passam a existir duas Strings independentes. É explícito de propósito, para veres no código onde se paga uma cópia. Antes de clonar, pergunta se não bastaria emprestar (a secção sobre referências).

Os tipos que vivem só na pilha e são baratos de copiar implementam o trait **Copy**: inteiros, f64, bool, char, e tuplos e arrays feitos só desses tipos. Com eles, a atribuição copia os bits e as duas variáveis continuam válidas. O início do exemplo 02 faz let outro_preco = preco com um u32 e let copia = linha com o tuplo (5u32, 3u32), e escreve as duas variáveis de cada par: preco 1290, outro_preco 1290 e (5, 3) (5, 3). Uma `String`, um `Vec` ou qualquer tipo que seja dono de memória no heap nunca é Copy. Os traits têm o módulo 06; aqui basta saber que Copy decide entre copiar e mover.

## Ownership e funções

Passar um valor a uma função funciona como uma atribuição: uma String é movida para o parâmetro, um u32 é copiado. Uma função também pode devolver o ownership. Excerto do exemplo 03-funcoes-ownership:

    fn consumir(nome: String) {
        println!("consumir recebeu {nome}");
    } // `nome` é libertado aqui

    fn acrescentar_iva(mut nome: String) -> String {
        nome.push_str(" (IVA incluído)");
        nome // devolve o ownership a quem chamou
    }

    fn comprimento(nome: &str) -> usize {
        nome.len() // só empresta: quem chamou continua dono
    }

    fn main() {
        let a = String::from("Manta de Sofá");
        consumir(a); // a já não pode ser usada daqui em diante
        let b = String::from("Caneca de Cerâmica");
        let b = acrescentar_iva(b);
        println!("b: {b}");
        let c = String::from("Atlas Mundial");
        let n = comprimento(&c);
        println!("{c} tem {n} bytes");

A saída:

    consumir recebeu Manta de Sofá
    b: Caneca de Cerâmica (IVA incluído)
    Atlas Mundial tem 13 bytes

Passar e devolver o ownership funciona, mas é incómodo: para saber o comprimento de c, não faz sentido entregar a String e recebê-la de volta. A solução é emprestar: &c cria uma **referência**, e comprimento lê a String sem ficar com ela. A primeira versão deste exemplo tinha nome: &String; o clippy sugeriu &str (writing `&String` instead of `&str`), que aceita mais tipos de argumento, como se vê nos slices.

## Referências: várias & ou uma &mut

Uma referência é um endereço com garantias. Há dois tipos:

| Referência | O que permite | Quantas ao mesmo tempo |
|---|---|---|
| `&T` (partilhada) | ler | quantas quiseres |
| `&mut T` (mutável) | ler e alterar | uma só, e nenhuma `&T` enquanto existir |

É a regra que impede, ao compilar, que alguém altere um valor enquanto outra parte do código o está a ler. Excerto do exemplo 04-referencias:

    fn repor(stock: &mut u32, unidades: u32) {
        *stock += unidades; // `*` acede ao valor por trás da referência
    }

    fn main() {
        let mut stocks = [40, 25, 10];
        let r1 = &stocks;
        let r2 = &stocks;
        println!("total {} = {}", total(r1), total(r2));

        // r1 e r2 já não são usadas: o empréstimo acabou (NLL).
        let atlas = &mut stocks[2];
        repor(atlas, 5);
        println!("depois de repor: {stocks:?}");

A saída: total 75 = 75 e depois de repor: [40, 25, 15]. O `*stock` desreferencia: lê ou altera o u32 para onde a referência aponta. Duas &mut ao mesmo valor, ambas em uso, dão o erro E0499 (cannot borrow `stock` as mutable more than once at a time). Também não se pode pedir uma &mut enquanto há uma & em uso. Neste programa, precos é um Vec (uma lista que cresce no heap, módulo 04) criado com let mut precos = vec![1290, 1850], e o push tenta alterá-lo enquanto primeiro ainda o empresta:

    error[E0502]: cannot borrow `precos` as mutable because it is also borrowed as immutable
     --> src\main.rs:4:5
      |
    3 |     let primeiro = &precos[0];
      |                     ------ immutable borrow occurs here
    4 |     precos.push(2999);
      |     ^^^^^^^^^^^^^^^^^ mutable borrow occurs here
    5 |     println!("primeiro: {primeiro}");
      |                          -------- immutable borrow later used here

Este erro evita um bug real: o push pode obrigar o Vec a mudar-se para outro bloco do heap, e primeiro ficaria a apontar para memória libertada. Em C++ isto compila e falha mais tarde.

**NOTA:** um empréstimo dura até ao **último uso** da referência, não até ao fim do bloco. Chama-se NLL (non-lexical lifetimes). Por isso o exemplo 04 pode pedir &mut stocks[2] depois de usar r1 e r2: já ninguém as usa. No E0502, se o println! viesse antes do push, compilava.

## Slices, String e &str

Um **slice** é uma referência a uma parte contígua de uma coleção: um ponteiro e um comprimento. &texto[0..13] é uma `&str` com os bytes 0 a 12; &precos[..3] é um `&[u32]` com os três primeiros elementos. Excerto do exemplo 05-slices:

    fn primeira_palavra(texto: &str) -> &str {
        match texto.find(' ') {
            Some(i) => &texto[..i],
            None => texto,
        }
    }

    fn main() {
        let nome = String::from("Auscultadores Bluetooth");
        let inicio: &str = &nome[0..13];
        let fim = &nome[14..];
        println!("[{inicio}] [{fim}]");
        println!("{}", primeira_palavra(&nome));
        println!("{}", primeira_palavra("Conjunto de Panelas"));

        let precos = [1290, 1850, 2999, 4990, 1490];
        let livros = &precos[..3];
        println!("livros {livros:?}, soma {}", soma(livros));

A saída inclui:

    [Auscultadores] [Bluetooth]
    Auscultadores
    Conjunto
    livros [1290, 1850, 2999], soma 6139

- `String` é dona do texto no heap e pode crescer; `&str` é um empréstimo de texto que está noutro sítio (numa String, ou no próprio executável, no caso dos literais como "Conjunto de Panelas").
- Uma função que só lê texto recebe `&str`: aceita literais e, com &, Strings (o Rust converte `&String` em `&str` sozinho). Da mesma forma, `&[u32]` aceita arrays e vetores.
- Os índices de um slice de texto contam **bytes**, não caracteres. Cortar a meio de um carácter como ç dá um pânico; o módulo 04 trata o UTF-8.

## Antevisão: devolver uma referência

primeira_palavra devolve uma referência, e o compilador percebe que ela vem de texto. Com dois parâmetros, deixa de saber:

    fn mais_comprido(a: &str, b: &str) -> &str {
        if a.len() >= b.len() { a } else { b }
    }

O erro:

    error[E0106]: missing lifetime specifier
     --> src\main.rs:1:39
      |
    1 | fn mais_comprido(a: &str, b: &str) -> &str {
      |                     ----     ----     ^ expected named lifetime parameter
      |
      = help: this function's return type contains a borrowed value, but the signature does not say whether it is borrowed from `a` or `b`

O compilador tem de garantir que a referência devolvida não vive mais do que o valor de onde veio. A resposta são as **lifetimes** ('a), no módulo 07. Por agora, devolve uma String quando a dúvida aparecer.

## Resumo

| Conceito | Para que serve | Exemplo |
|---|---|---|
| pilha e heap | tamanho fixo e rápido contra tamanho variável | `String` = 24 bytes + texto no heap |
| ownership | um dono por valor, libertado no fim do âmbito | `let s = String::from("x");` |
| mover | passar o dono; a variável antiga fica inválida | `let b = a;` |
| `clone()` | cópia completa, também do heap | `let b = a.clone();` |
| `&T` | empréstimo só de leitura, vários ao mesmo tempo | `comprimento(&c)` |
| `&mut T` | empréstimo para alterar, um de cada vez | `repor(&mut stock, 5)` |
| slice | parte de uma String ou de um array | `&nome[..5]`, `&precos[1..4]` |
| `&str` | texto emprestado (parâmetros que só leem) | `fn f(t: &str)` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| E0382 borrow of moved value | usaste uma variável depois de a mover | empresta com `&`, ou clona se precisas de duas cópias |
| E0499 more than once at a time | duas `&mut` ao mesmo valor em uso | usa uma de cada vez; acaba o uso da primeira antes |
| E0502 also borrowed as immutable | alterar enquanto há uma `&` em uso | usa a `&` antes de alterar, ou copia o valor |
| E0106 missing lifetime specifier | devolver uma referência sem dizer de onde vem | devolve `String` (ou lifetimes, módulo 07) |
| clone em todo o lado | fugir do borrow checker a copiar | prefere `&` e `&str` nos parâmetros |

## Exercícios

**PRATICAR:** exercícios 5 a 8 do módulo 16 (soluções no módulo 18).

## Fontes oficiais

- The Rust Programming Language, o que é o ownership: https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html
- The Rust Programming Language, referências e borrowing: https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html
- The Rust Programming Language, o tipo slice: https://doc.rust-lang.org/book/ch04-03-slices.html
- Biblioteca padrão, o trait Copy: https://doc.rust-lang.org/std/marker/trait.Copy.html
- Índice dos códigos de erro do compilador: https://doc.rust-lang.org/error_codes/error-index.html
