# 07 Lifetimes

Neste módulo percebes porque é que o compilador às vezes pede anotações como `'a` e o que elas querem dizer. Uma **lifetime** (tempo de vida) é a região do código durante a qual uma referência é válida. Vês como anotar funções, as regras que deixam omitir as anotações quase sempre, structs que guardam referências, lifetimes em blocos impl, o que `'static` significa (e não significa), e quando a melhor resposta é deixar de emprestar e passar a possuir. Precisas das referências, do borrowing e dos erros E0597 e E0106 do módulo 02, e dos genéricos do módulo 06 (uma lifetime é um parâmetro genérico). Os exemplos estão na pasta exemplos/.

## O que é uma lifetime

Cada valor tem um dono e é destruído quando o dono sai de âmbito (módulo 02). Uma referência não pode viver mais do que o valor para onde aponta, senão apontaria para memória já libertada (em C, um dangling pointer). O compilador verifica isso comparando regiões do código:

    fn main() {
        let referencia;
        {
            let nome = String::from("Atlas Mundial");
            referencia = &nome;
        }
        println!("{referencia}");
    }

O cargo build recusa (projeto à parte):

    error[E0597]: `nome` does not live long enough
     --> src\bin\e1.rs:5:22
      |
    4 |         let nome = String::from("Atlas Mundial");
      |             ---- binding `nome` declared here
    5 |         referencia = &nome;
      |                      ^^^^^ borrowed value does not live long enough
    6 |     }
      |     - `nome` dropped here while still borrowed
    7 |     println!("{referencia}");
      |                ---------- borrow later used here

A mensagem conta a história toda: onde o valor nasce, onde é emprestado, onde morre e onde a referência ainda seria usada. A parte do compilador que faz esta verificação chama-se **borrow checker**. Em JavaScript ou Python este problema não existe porque o garbage collector mantém o valor vivo enquanto houver referências; em Rust não há GC, por isso a regra é verificada ao compilar e não custa nada em execução.

Dentro de uma função o compilador vê tudo e deduz as lifetimes sozinho. O problema aparece nas **fronteiras**: assinaturas de funções e structs que guardam referências.

## Anotar lifetimes em funções

Esta função devolve a mais longa de duas strings:

    fn mais_longo(a: &str, b: &str) -> &str {
        if a.len() >= b.len() { a } else { b }
    }

Não compila:

    error[E0106]: missing lifetime specifier
     --> src\bin\e2.rs:1:36
      |
    1 | fn mais_longo(a: &str, b: &str) -> &str {
      |                  ----     ----     ^ expected named lifetime parameter
      |
      = help: this function's return type contains a borrowed value, but the signature does not say whether it is borrowed from `a` or `b`
    help: consider introducing a named lifetime parameter
      |
    1 | fn mais_longo<'a>(a: &'a str, b: &'a str) -> &'a str {

Quem chama a função só vê a assinatura. Sem saber se o resultado vem de a ou de b, não consegue verificar se ele é usado depois de a ou b morrerem. A anotação dá essa informação:

    // O resultado vive tanto quanto a mais curta das duas referências.
    fn mais_longo<'a>(a: &'a str, b: &'a str) -> &'a str {
        if a.chars().count() >= b.chars().count() {
            a
        } else {
            b
        }
    }

    // Aqui o resultado só depende de nome: sufixo não precisa da mesma lifetime.
    fn com_prefixo<'a>(nome: &'a str, sufixo: &str) -> &'a str {
        println!("(a ignorar o sufixo {sufixo})");
        nome
    }

- `'a` declara-se entre `< >`, como um parâmetro de tipo, e lê-se «lifetime a». Os nomes são curtos por convenção: `'a`, `'b`.
- A anotação **não muda** quanto tempo os valores vivem. Só descreve uma relação: «o resultado é válido enquanto a e b forem válidos». O compilador usa-a para verificar as chamadas.
- Em com_prefixo, o resultado só depende de nome, por isso só nome leva `'a`.

O exemplo 01 chama as duas funções com b criado dentro de um bloco. O resultado de com_prefixo pode sair do bloco, porque só depende de a (cargo run --bin 01-mais-longo mostra «Fora do bloco: Auscultadores Bluetooth»). Com mais_longo, guardar o resultado numa variável de fora do bloco e usá-la depois do bloco é recusado:

    error[E0597]: `b` does not live long enough
      --> src\bin\e3.rs:10:36
       |
    10 |         resultado = mais_longo(&a, &b);
       |                                    ^^ borrowed value does not live long enough
    11 |     }
       |     - `b` dropped here while still borrowed
    12 |     println!("{resultado}");
       |                --------- borrow later used here

O compilador não sabe qual das strings vai ganhar (depende dos dados em execução), por isso assume o pior caso: `'a` é a mais curta das duas.

## As regras de elisão

Na maioria das funções não escreves nenhuma lifetime, porque o compilador aplica três **regras de elisão**:

| Regra | O que diz | Exemplo |
|---|---|---|
| 1 | cada referência de entrada recebe a sua própria lifetime | `fn f(a: &str, b: &str)` fica com `'a` e `'b` |
| 2 | se houver uma só lifetime de entrada, a saída recebe essa | `fn primeira_palavra(t: &str) -> &str` |
| 3 | num método com `&self` ou `&mut self`, a saída recebe a lifetime de self | `fn apelido(&self, rotulo: &str) -> &str` |

Se depois das três regras a saída continuar sem lifetime, o compilador dá o E0106 e pede-te que escrevas. Foi o caso de mais_longo: duas entradas, nenhuma é self. O exemplo 02 mostra as três regras:

    // Regra 2: o mesmo que fn primeira_palavra<'a>(texto: &'a str) -> &'a str.
    fn primeira_palavra(texto: &str) -> &str {
        match texto.split_once(' ') {
            Some((palavra, _)) => palavra,
            None => texto,
        }
    }

A saída de cargo run --bin 02-elisao:

    Teclado
    Atlas
    2
    Apelido: Ribeiro (Lisboa)

**DICA:** se escreveres lifetimes que as regras já dariam, como `fn primeira<'a>(texto: &'a str) -> &'a str`, o clippy avisa: the following explicit lifetimes could be elided: 'a (lint needless_lifetimes). Escreve-as só quando o compilador as pede.

## Structs que guardam referências

Uma struct pode guardar referências em vez de valores próprios. É útil para analisar texto sem copiar nada: cada campo aponta para dentro do texto original. A struct leva então um parâmetro de lifetime, que diz «uma LinhaCsv não pode viver mais do que o texto de onde saiu»:

    #[derive(Debug)]
    struct LinhaCsv<'a> {
        nome: &'a str,
        preco: &'a str,
        stock: &'a str,
    }

    fn analisar(linha: &str) -> Option<LinhaCsv<'_>> {
        let mut campos = linha.split(',');
        let _id = campos.next()?;
        let nome = campos.next()?;
        let _categoria = campos.next()?;
        let preco = campos.next()?;
        let stock = campos.next()?;
        Some(LinhaCsv { nome, preco, stock })
    }

O exemplo 03 lê o produtos.csv para uma `String`, chama analisar em cada linha e guarda as LinhaCsv num `Vec`. A saída de cargo run --bin 03-struct-com-referencias:

    LinhaCsv { nome: "Romance Policial", preco: "12.90", stock: "40" }
    Sem stock: Teclado Mecânico (79.00 EUR)
    10 linhas, todas a apontar para o mesmo texto

- `LinhaCsv<'_>` no retorno usa a lifetime anónima `'_`: «a lifetime que a regra 2 dá», a de linha. Compilaria sem ela, mas o compilador avisa: hiding a lifetime that's elided elsewhere is confusing. Com `'_` fica à vista que o resultado empresta algo.
- Enquanto o `Vec` de LinhaCsv existir, o texto não pode ser alterado nem destruído. Em troca, não houve nenhuma cópia de strings.

## Lifetimes em blocos impl

Num impl de uma struct com lifetime, declaras a lifetime a seguir a impl, como com os genéricos. O exemplo 04 tem um leitor de campos que avança sobre uma linha de texto:

    struct Campos<'a> {
        resto: &'a str,
    }

    impl<'a> Campos<'a> {
        fn new(texto: &'a str) -> Self {
            Campos { resto: texto }
        }

        // Devolve &'a str (do texto original), e não uma referência ao leitor.
        fn proximo(&mut self) -> Option<&'a str> {
            if self.resto.is_empty() {
                return None;
            }
            match self.resto.split_once(',') {
                Some((campo, resto)) => {
                    self.resto = resto;
                    Some(campo)
                }
                None => {
                    let campo = self.resto;
                    self.resto = "";
                    Some(campo)
                }
            }
        }
    }

No main, o leitor vive dentro de um bloco, mas os campos lidos são usados depois do bloco. A saída de cargo run --bin 04-impl-com-lifetimes:

    falta ler: "2,14.90,100"
    id Some("5"), nome Some("Carregador USB-C")

Funciona porque proximo devolve `&'a str`: os campos dependem do texto, não do leitor. Se escrevesses só `Option<&str>`, a regra 3 ligaria o resultado a `&mut self`, e o compilador recusaria o main com três erros, a começar por este:

    error[E0597]: `leitor` does not live long enough
      --> src\bin\e8.rs:48:14
       |
    47 |         let mut leitor = Campos::new(&linha);
       |             ---------- binding `leitor` declared here
    48 |         id = leitor.proximo();
       |              ^^^^^^ borrowed value does not live long enough

Seguem-se o E0499 e o E0502 (o leitor continuaria emprestado como `&mut` enquanto id fosse usado). A lição: a elisão escolhe a lifetime de self, que nem sempre é a que queres. No impl de Display do exemplo, `impl fmt::Display for Campos<'_>` usa `'_` porque o corpo não precisa de dar nome à lifetime.

## 'static

`'static` é a lifetime que dura o programa inteiro. Os literais de texto têm-na: `"pendente"` é um `&'static str`, porque o texto está gravado dentro do executável.

    const LOJA: &str = "Loja do curso"; // &'static str

    fn descricao_estado(codigo: u8) -> &'static str {
        match codigo {
            0 => "pendente",
            1 => "enviada",
            2 => "entregue",
            _ => "cancelada",
        }
    }

    // T: 'static quer dizer «T não tem referências emprestadas que possam expirar».
    fn guardar_para_depois<T: Debug + 'static>(valor: T) -> Box<dyn Debug> {
        Box::new(valor)
    }

O exemplo 05 guarda uma `String`, um `u32`, um literal e uma `String` criada dentro de um bloco. A saída de cargo run --bin 05-static:

    Loja do curso: enviada
    ["Hugo Teixeira", 1290, "literal", "criado dentro do bloco"]

O bound `T: 'static` **não** quer dizer que o valor vive para sempre. A `String` criada no bloco passa, porque é movida para o Box: é um valor que se possui, sem empréstimos, e vive enquanto o dono quiser. O que falha é emprestar algo local:

    let nome = String::from("Hugo Teixeira");
    let guardado = guardar_para_depois(&nome);

    error[E0597]: `nome` does not live long enough
      --> src\bin\e6.rs:9:40
     9 |     let guardado = guardar_para_depois(&nome);
       |                    --------------------^^^^^-
       |                    |                   |
       |                    |                   borrowed value does not live long enough
       |                    argument requires that `nome` is borrowed for `'static`

Vais encontrar `T: 'static` no thread::spawn (módulo 12) e no tokio::spawn (módulo 13): uma thread pode viver mais do que a função que a criou, por isso não pode levar referências para variáveis locais.

**ATENÇÃO:** quando o compilador sugere `'static` numa assinatura, quase nunca é a solução. Normalmente quer dizer que devias devolver um valor próprio.

## Deixar de emprestar e passar a possuir

Imagina uma função que lê o ficheiro e devolve as linhas:

    fn carregar_nomes() -> Vec<&str> {
        let texto = fs::read_to_string("produtos.csv").unwrap();
        texto.lines().collect()
    }

O compilador recusa com E0106 (não há nenhuma entrada de onde emprestar) e dá duas sugestões: `'static`, «pouco comum», e «more likely to want to return an owned value», `Vec<String>`. Se seguires a primeira:

    error[E0515]: cannot return value referencing local variable `texto`
     --> src\bin\e5.rs:5:5
      |
    5 |     texto.lines().collect()
      |     -----^^^^^^^^^^^^^^^^^^
      |     |
      |     returns a value referencing data owned by the current function
      |     `texto` is borrowed here

texto é destruído no fim da função, por isso nada que aponte para ele pode sair. Nenhuma anotação resolve isto: a solução é devolver dados próprios. O exemplo 06 faz isso com uma struct sem lifetimes:

    #[derive(Debug)]
    struct Produto {
        nome: String,
        preco_cent: u32,
    }

Dentro de carregar_produtos, cada nome passa de `&str` a `String` com `nome.to_string()` (uma cópia para o heap) e o `Vec<Produto>` sai da função sem problemas. A saída de cargo run --bin 06-possuir:

    Produto { nome: "Atlas Mundial", preco_cent: 2999 }
    O último é Caneca de Cerâmica
    10 produtos, soma dos preços: 35809 cêntimos

Como escolher:

- Parâmetros de funções: `&str` e `&[T]` quase sempre. Quem chama mantém os dados e a função só os lê.
- Campos de structs e valores devolvidos que saem de onde foram criados: `String` e `Vec<T>`. Uma struct sem lifetimes é mais simples de usar, guardar e passar a threads.
- Structs com referências (como LinhaCsv) quando há muitos dados e uma cópia custaria caro, e o texto original fica vivo enquanto são usadas.

Copiar algumas strings custa microssegundos; lutar com lifetimes em toda a base de código custa horas. Começa por possuir e otimiza depois, se medires que é preciso.

## Resumo

| Conceito | Para que serve | Exemplo |
|---|---|---|
| lifetime | região em que uma referência é válida | `'a` |
| anotação em função | ligar a saída às entradas | `fn mais_longo<'a>(a: &'a str, b: &'a str) -> &'a str` |
| regras de elisão | omitir as anotações nos casos comuns | `fn primeira_palavra(t: &str) -> &str` |
| struct com referência | apontar para dados de outro dono, sem copiar | `struct LinhaCsv<'a> { nome: &'a str }` |
| lifetime anónima | dizer que há uma lifetime sem lhe dar nome | `LinhaCsv<'_>` |
| `'static` | dura o programa todo (literais, constantes) | `&'static str` |
| bound `T: 'static` | T não tem empréstimos que expirem | `fn guardar<T: 'static>(v: T)` |
| possuir em vez de emprestar | devolver dados criados dentro da função | `Vec<String>` em vez de `Vec<&str>` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| E0597 does not live long enough | a referência é usada depois de o valor morrer | aumenta o âmbito do valor ou usa a referência mais cedo |
| E0106 missing lifetime specifier | a saída é uma referência e as regras de elisão não chegam | anota com `'a`, ou devolve um valor próprio |
| E0515 cannot return value referencing local variable | devolves uma referência para algo criado na função | devolve `String`, `Vec<T>` ou outro valor próprio |
| E0499 ou E0502 num método que devolve referência | a elisão ligou o resultado a `&mut self` | anota a saída com a lifetime dos dados (`&'a str`) |
| `'static` sugerido pelo compilador | não há de onde emprestar | quase sempre, devolve um valor próprio |

## Exercícios

**PRATICAR:** exercícios 25 a 28 do módulo 16 (soluções no módulo 18).

## Fontes oficiais

- The Rust Programming Language, capítulo 10.3 (lifetimes): https://doc.rust-lang.org/book/ch10-03-lifetime-syntax.html
- Rust by Example, lifetimes: https://doc.rust-lang.org/rust-by-example/scope/lifetime.html
- Referência, elisão de lifetimes: https://doc.rust-lang.org/reference/lifetime-elision.html
- Rust by Example, 'static: https://doc.rust-lang.org/rust-by-example/scope/lifetime/static_lifetime.html
- Clippy, lista de lints (needless_lifetimes): https://rust-lang.github.io/rust-clippy/stable/index.html
