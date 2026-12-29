# 17 Consulta rápida

Esta é a folha de consulta do curso: a sintaxe, os métodos e os comandos que mais vais usar, com o módulo onde cada tema é explicado. Todos os trechos de código foram compilados e executados com o Rust 1.101.0 (edição 2024), e as saídas mostradas são as reais.

## Ferramentas (módulos 00, 09 e 10)

| Comando | O que faz |
|---|---|
| `rustup update` | atualiza o Rust para a versão stable mais recente |
| `rustup doc --book` | abre o livro oficial sem internet |
| `cargo new nome` | cria um projeto binário (`--lib` para uma biblioteca) |
| `cargo run --bin nome` | compila e executa um binário de src/bin |
| `cargo run --release` | compila otimizado e executa |
| `cargo check` | verifica se compila, sem gerar executável |
| `cargo test` | testes unitários, de integração e doc-tests |
| `cargo test nome` | só os testes cujo nome contém «nome» |
| `cargo fmt` | formata o código (`--check` só verifica) |
| `cargo clippy --all-targets -- -D warnings` | análise, com os avisos tratados como erros |
| `cargo add serde --features derive` | acrescenta uma dependência ao Cargo.toml |
| `cargo tree` | mostra a árvore de dependências |
| `cargo doc --open` | gera e abre a documentação |
| `rustc --explain E0382` | explica um código de erro |

## Tipos primitivos (módulo 01)

| Tipo | Tamanho | Exemplo |
|---|---|---|
| `i8`, `i16`, `i32`, `i64`, `i128` | 1 a 16 bytes, com sinal | `let x: i64 = -5;` |
| `u8`, `u16`, `u32`, `u64`, `u128` | 1 a 16 bytes, sem sinal | `let preco_cent: u32 = 1290;` |
| `isize`, `usize` | o tamanho de um ponteiro (8 bytes em 64 bits) | índices e tamanhos: `v.len()` |
| `f32`, `f64` | 4 e 8 bytes, vírgula flutuante | `let taxa = 0.23;` (f64) |
| `bool` | 1 byte | `true`, `false` |
| `char` | 4 bytes, um valor Unicode | `'ç'`, `'€'` |
| tuplo | a soma das partes | `let par = (1, "um");` |
| array | n vezes o elemento, tamanho fixo | `let a = [0u8; 4];` |

O inteiro por omissão é `i32` e o decimal é `f64`. Em debug, um overflow termina o programa com panic; em release dá a volta. Para escolher o comportamento usa `checked_add` (devolve `Option`), `wrapping_add`, `saturating_add` ou `overflowing_add`.

## Variáveis, funções e controlo de fluxo (módulo 01)

    let stock = 5;                      // imutável
    let mut n = 0;                      // mutável
    const IVA: u32 = 23;                // constante (tipo obrigatório)
    let estado = if stock > 0 { "disponível" } else { "esgotado" };

    let dobro = loop {
        n += 1;
        if n == 10 {
            break n * 2;                // loop devolve um valor
        }
    };

    'externo: for i in 0..3 {           // 0, 1, 2 (0..=3 inclui o 3)
        for j in 0..3 {
            if i + j == 3 {
                break 'externo;
            }
        }
    }

    let Some(email) = cliente.email else {
        return;                         // let-else: o else tem de sair
    };

    if let Some(e) = email && e.ends_with(".pt") {
        println!("{e}");                // cadeia let (edição 2024, desde a 1.88)
    }

    fn total(qtd: u32, preco_cent: u32) -> u32 {
        qtd * preco_cent                // sem ponto e vírgula: é o valor devolvido
    }

## Formatação com println! e format! (módulo 01)

Com `let nome = "Atlas";` e `let x = 3.14159;`:

| Formato | Resultado | Para quê |
|---|---|---|
| `{}` ou `{nome}` | `Atlas` | Display (texto para pessoas) |
| `{:?}` e `{:#?}` | `"Atlas"` | Debug (uma linha ou várias) |
| `{:>8}` | `   Atlas` | alinhar à direita em 8 |
| `{:<8}` | `Atlas   ` | alinhar à esquerda |
| `{:^8}` | ` Atlas  ` | centrar |
| `{:.2}` | `3.14` | 2 casas decimais |
| `{:08.2}` | `00003.14` | largura 8 com zeros |
| `{:+}` com 42 | `+42` | sinal sempre |
| `{:e}` com 1234.5 | `1.2345e3` | notação científica |
| `{:x}`, `{:#x}`, `{:b}` com 255 e 5 | `ff`, `0xff`, `101` | hexadecimal e binário |
| `{:>w$}` com 7 e `w = 4` | `   7` | largura numa variável |

## Ownership e borrowing (módulo 02)

| Regra | Consequência |
|---|---|
| cada valor tem um único dono | quando o dono sai de âmbito, o valor é libertado (drop) |
| atribuir ou passar um valor move-o | o nome antigo deixa de ser válido (erro E0382 se o usares) |
| tipos `Copy` (inteiros, `f64`, `bool`, `char`, tuplos e arrays deles) copiam-se | não há move |
| `clone()` faz uma cópia explícita (pode custar) | `let s2 = s1.clone();` |
| muitas referências `&T` ou uma só `&mut T`, nunca as duas ao mesmo tempo | erros E0499 e E0502 |
| uma referência nunca vive mais do que o valor | erros E0597 e E0106 (lifetimes, módulo 07) |

    fn tamanho(s: &str) -> usize { s.len() }        // empresta para ler
    fn acrescentar(s: &mut String) { s.push_str("!"); }  // empresta para mudar
    fn consumir(s: String) { println!("{s}"); }      // fica com o valor

Nos parâmetros, prefere `&str` a `&String` e `&[T]` a `&Vec<T>`: aceitam mais tipos.

## Structs, enums e pattern matching (módulo 03)

    #[derive(Debug, Clone, PartialEq)]
    struct Produto {
        nome: String,
        preco_cent: u32,
        stock: u32,
    }

    impl Produto {
        fn new(nome: &str, preco_cent: u32) -> Self {   // função associada
            Self { nome: nome.to_string(), preco_cent, stock: 0 }
        }
        fn esgotado(&self) -> bool { self.stock == 0 }   // lê
        fn repor(&mut self, n: u32) { self.stock += n; } // muda
    }

    enum Estado {
        Pendente,
        Enviada { transportadora: String },
        Entregue(u32),
        Cancelada,
    }

    match estado {
        Estado::Pendente => "por enviar".to_string(),
        Estado::Enviada { transportadora } => format!("com {transportadora}"),
        Estado::Entregue(dias) if *dias <= 2 => "entregue depressa".to_string(),
        Estado::Entregue(dias) => format!("entregue em {dias} dias"),
        Estado::Cancelada => "cancelada".to_string(),
    }

    match entrada {                     // guarda if let num braço (desde a 1.95)
        Some(t) if let Ok(n) = t.parse::<u32>() => println!("número {n}"),
        Some(t) => println!("texto {t}"),
        None => println!("nada"),
    }

| Padrão | Exemplo |
|---|---|
| literal e intervalo | `0 => ...`, `1..=9 => ...` |
| ligar a um nome | `n @ 10..=99 => ...` |
| destruturar | `Produto { nome, stock: 0, .. } => ...` |
| tuplo | `(0, y) => ...` |
| ignorar | `_ => ...` |
| teste rápido | `matches!(e, Estado::Entregue(_))` |

## Option e Result (módulos 03 e 05)

| Método | O que faz |
|---|---|
| `unwrap()` e `expect("msg")` | o valor, ou panic (só em protótipos e testes) |
| `unwrap_or(v)` e `unwrap_or_default()` | o valor, ou um valor alternativo |
| `map(f)` e `and_then(f)` | transformar o valor de dentro |
| `ok_or(e)` e `ok_or_else(f)` | de `Option` para `Result` |
| `ok()` | de `Result` para `Option` |
| `map_err(f)` | transformar o erro |
| `?` | devolve o erro (ou `None`) à função que chamou |
| `is_some()`, `is_none()`, `is_ok()`, `is_err()` | testar |
| `map_or_default(f)` (1.98) | `Some(3).map_or_default(...)` dá 6 com o dobro; `None` dá 0 |
| `bool::ok_or(e)` (1.98) | `stock > 0` passa a `Result` |

Um erro próprio com conversão automática para o `?`:

    #[derive(Debug)]
    enum ErroLoja {
        SemStock(String),
        Formato(std::num::ParseIntError),
    }

    impl std::fmt::Display for ErroLoja {
        fn fmt(&self, f: &mut std::fmt::Formatter) -> std::fmt::Result {
            match self {
                ErroLoja::SemStock(p) => write!(f, "sem stock: {p}"),
                ErroLoja::Formato(e) => write!(f, "formato: {e}"),
            }
        }
    }

    impl std::error::Error for ErroLoja {}

    impl From<std::num::ParseIntError> for ErroLoja {
        fn from(e: std::num::ParseIntError) -> Self { ErroLoja::Formato(e) }
    }

    fn ler_quantidade(texto: &str) -> Result<u32, ErroLoja> {
        let n: u32 = texto.trim().parse()?;     // o ? converte com From
        Ok(n)
    }

ler_quantidade("sete") dá Err(Formato(ParseIntError { kind: InvalidDigit })), que com {} se escreve «formato: invalid digit found in string». Para protótipos, `Box<dyn std::error::Error>` aceita qualquer erro; `fn main() -> Result<(), Box<dyn Error>>` deixa usar `?` no main.

## Coleções e strings (módulo 04)

| Vec | O que faz |
|---|---|
| `vec![1, 2, 3]`, `Vec::new()`, `Vec::with_capacity(n)` | criar |
| `push(x)`, `pop()`, `insert(i, x)`, `remove(i)` | acrescentar e tirar |
| `v[i]` e `v.get(i)` | índice (panic se não existir) e `Option` |
| `try_remove(i)` (1.101) | remove e devolve `Option`, sem panic |
| `push_mut(x)` (1.95) | acrescenta e devolve `&mut` ao novo elemento |
| `sort()`, `sort_by_key(f)`, `dedup()`, `retain(f)` | ordenar e filtrar no sítio |
| `len()`, `is_empty()`, `contains(&x)`, `first()`, `last()` | consultar |
| `split_once(f)` em slices (1.101) | `[1, 2, 0, 3, 4]` partido no 0 dá `([1, 2], [3, 4])` |

| String e &str | O que faz |
|---|---|
| `String::from("x")`, `"x".to_string()`, `format!(...)` | criar uma `String` |
| `push_str(s)`, `push(c)`, `+ &s` | acrescentar |
| `len()` e `chars().count()` | bytes e caracteres («Teclado Mecânico»: 17 e 16) |
| `&s[0..4]` | fatia por bytes (panic a meio de um carácter) |
| `trim()`, `to_lowercase()`, `replace(a, b)` | transformar |
| `split(',')`, `lines()`, `split_once('=')` | partir |
| `strip_prefix(p)` e `trim_prefix(p)` (1.100) | `Option` e `&str`: «sku-0042» dá «0042» |
| `parse::<u32>()` | converter texto em número (`Result`) |
| `into_chars()` (1.101) | consome a `String` e dá os caracteres |

| Outras coleções | Quando usar |
|---|---|
| `HashMap<K, V>` | chave e valor sem ordem; `*m.entry(k).or_insert(0) += 1` |
| `BTreeMap<K, V>` | chave e valor por ordem das chaves |
| `HashSet<T>` e `BTreeSet<T>` | valores únicos |
| `VecDeque<T>` | fila com as duas pontas (`push_front`, `push_back`) |

## Genéricos, traits e lifetimes (módulos 06 e 07)

    trait Resumo {
        fn titulo(&self) -> String;
        fn resumo(&self) -> String {            // método por omissão
            format!("[{}]", self.titulo())
        }
    }

    impl Resumo for Produto {
        fn titulo(&self) -> String { self.nome.clone() }
    }

    fn mais_caro<T: PartialOrd>(a: T, b: T) -> T { if a > b { a } else { b } }
    fn imprimir(item: &impl Resumo) { println!("{}", item.resumo()); }
    fn varios(itens: &[Box<dyn Resumo>]) { /* despacho dinâmico */ }
    fn maior<'a>(a: &'a str, b: &'a str) -> &'a str { if a.len() >= b.len() { a } else { b } }

| Trait da std | Para quê | Derivável |
|---|---|---|
| `Debug` | `{:?}` | sim |
| `Display` | `{}` e `to_string()` | não (implementa-se) |
| `Clone` e `Copy` | `clone()` e cópia implícita | sim |
| `PartialEq`, `Eq` | `==` | sim |
| `PartialOrd`, `Ord` | `<`, `sort()` | sim |
| `Hash` | chave de `HashMap` | sim |
| `Default` | `Default::default()` | sim |
| `From` e `Into` | conversões que não falham | não |
| `TryFrom` | conversões que podem falhar | não |
| `Iterator` | `for` e os adaptadores | não |
| `Drop` | código quando o valor é libertado | não |

Desde a 1.86, um `Box<dyn Animal>` converte-se em `Box<dyn Debug>` quando `Debug` é supertrait de `Animal` (upcasting).

## Closures e iteradores (módulo 08)

    let iva = 23;
    let com_iva = |cent: u32| cent * (100 + iva) / 100;    // captura iva
    let precos = [1290, 1850, 2999, 650];

    let total: u32 = precos.iter().map(|&c| com_iva(c)).sum();          // 8348
    let caros: Vec<u32> = precos.iter().copied().filter(|&c| c > 1500).collect();
    let pares: Vec<[u32; 2]> = precos.array_windows().copied().collect(); // 1.94
    let pos = precos.iter().position(|&c| c == 2999);                    // Some(2)

| Trait | A closure... | Pode ser chamada |
|---|---|---|
| `Fn` | só lê o que capturou | muitas vezes, até em paralelo |
| `FnMut` | muda o que capturou | muitas vezes |
| `FnOnce` | consome o que capturou | uma vez |

`move` antes da closure obriga a capturar por valor (necessário em threads). `iter()` empresta, `iter_mut()` empresta para mudar e `into_iter()` consome. Os adaptadores (`map`, `filter`, `enumerate`, `zip`, `take`, `skip`, `chain`, `flat_map`, `rev`) são preguiçosos: só correm quando um consumidor (`collect`, `sum`, `count`, `fold`, `for`) pede valores.

## Módulos e Cargo (módulo 09)

| Construção | Significado |
|---|---|
| `mod loja;` | módulo em loja.rs ou loja/mod.rs |
| `pub`, `pub(crate)` | visível para todos, visível só na crate |
| `use crate::loja::Produto;` | importar a partir da raiz da crate |
| `super::` e `self::` | módulo pai e módulo atual |
| src/main.rs e src/lib.rs | crate binária e crate biblioteca no mesmo pacote |
| src/bin/*.rs | mais binários |
| tests/*.rs | testes de integração |
| `[workspace] members = [...]` | vários pacotes com um target/ comum |

## Testes (módulo 10)

    #[cfg(test)]
    mod testes {
        use super::*;

        #[test]
        fn soma_iva() {
            assert_eq!(1290 * 123 / 100, 1586);
        }

        #[test]
        #[should_panic(expected = "sem stock")]
        fn rebenta() {
            panic!("sem stock");
        }

        #[test]
        fn quantidade() -> Result<(), ErroLoja> {
            assert_eq!(ler_quantidade("3")?, 3);
            Ok(())
        }
    }

    std::assert_matches!(e, Estado::Entregue(d) if d < 3);   // desde a 1.96

O assert_matches! não está no prelúdio: escreve `std::assert_matches!` ou importa-o com `use std::assert_matches;`. Os exemplos de código nos comentários `///` são compilados e executados pelo cargo test (doc-tests).

## Smart pointers (módulo 11)

| Tipo | Quando usar |
|---|---|
| `Box<T>` | um valor no heap: tipos recursivos, `dyn Trait`, valores grandes |
| `Rc<T>` | vários donos na mesma thread (contagem de referências) |
| `Weak<T>` | referência que não mantém o valor vivo (quebra ciclos) |
| `Cell<T>` | mudar um valor `Copy` através de `&` |
| `RefCell<T>` | mudar através de `&`, com as regras verificadas em execução (panic se falharem) |
| `Rc<RefCell<T>>` | vários donos que podem mudar o valor, numa thread |
| `Arc<T>` e `Arc<Mutex<T>>` | o mesmo entre threads (módulo 12) |
| `Cow<'a, str>` | empresta quando pode, copia só quando precisa |

## Concorrência (módulo 12)

    let total = Arc::new(Mutex::new(0));
    let mut handles = vec![];
    for i in 0..4 {
        let total = Arc::clone(&total);
        handles.push(thread::spawn(move || {
            *total.lock().unwrap() += i;
        }));
    }
    for h in handles {
        h.join().unwrap();
    }

    let (tx, rx) = mpsc::channel();
    thread::spawn(move || tx.send("feito").unwrap());
    println!("{}", rx.recv().unwrap());

    let nums = [1, 2, 3, 4];
    let soma: i32 = thread::scope(|s| {                 // threads que emprestam
        let a = s.spawn(|| nums[..2].iter().sum::<i32>());
        let b = s.spawn(|| nums[2..].iter().sum::<i32>());
        a.join().unwrap() + b.join().unwrap()
    });

| Ferramenta | Para quê |
|---|---|
| `Mutex<T>` e `RwLock<T>` | um escritor de cada vez; muitos leitores ou um escritor |
| `AtomicUsize` e `fetch_add` | contadores sem lock; `update` desde a 1.95 |
| `mpsc::channel` | enviar mensagens entre threads |
| `OnceLock` e `LazyLock` | inicializar um valor global uma só vez |
| `Send` e `Sync` | marcam o que pode passar ou ser partilhado entre threads |

## Async com Tokio (módulo 13)

    [dependencies]
    tokio = { version = "1.55.1", features = ["rt-multi-thread", "macros", "time"] }

    #[tokio::main]
    async fn main() {
        let tarefa = tokio::spawn(async { 40 + 2 });
        let resposta = tarefa.await.unwrap();
        tokio::time::sleep(std::time::Duration::from_millis(100)).await;
        println!("{resposta}");
    }

| Ferramenta | Para quê |
|---|---|
| `.await` | esperar por um future sem bloquear a thread |
| `tokio::spawn` | tarefa concorrente (devolve um `JoinHandle`) |
| `tokio::join!` e `tokio::select!` | esperar por todos, ou pelo primeiro |
| `tokio::time::timeout` | desistir ao fim de algum tempo |
| `tokio::sync::mpsc` e `Mutex` | canais e locks que se podem esperar com .await |
| `spawn_blocking` | trabalho de CPU ou I/O bloqueante fora do runtime |
| closures async (1.85) | uma closure com async antes dos parâmetros devolve um future |

## Macros, unsafe e FFI (módulo 14)

    macro_rules! euros {
        ($cent:expr) => {
            format!("{},{:02} EUR", $cent / 100, $cent % 100)
        };
    }
    println!("{}", euros!(4070));                // 40,70 EUR

    let so = cfg_select! {                       // desde a 1.95
        windows => "windows",
        _ => "outro",
    };

    unsafe extern "C" {                          // obrigatório na edição 2024
        fn abs(x: i32) -> i32;
    }

    #[unsafe(no_mangle)]
    pub extern "C" fn dobro(x: i32) -> i32 { x * 2 }

As cinco coisas que só o unsafe permite: desreferenciar ponteiros crus, chamar funções unsafe (incluindo as de FFI), aceder a um `static mut`, implementar um trait unsafe e aceder aos campos de uma union.

## Erros do compilador mais frequentes

| Código | Mensagem (resumida) | Correção habitual |
|---|---|---|
| E0308 | mismatched types | converter (`parse`, `as`, `into`) ou mudar o tipo declarado |
| E0382 | borrow of moved value (ou use of moved value) | emprestar com `&`, clonar, ou reorganizar o código |
| E0499 | cannot borrow as mutable more than once | acabar o primeiro `&mut` antes de criar o segundo |
| E0502 | cannot borrow as mutable because it is also borrowed as immutable | copiar o valor (`copied()`) ou acabar a leitura antes de mudar |
| E0106 | missing lifetime specifier | anotar `'a` ou devolver um valor com dono (`String`) |
| E0597 | `s` does not live long enough | fazer o valor viver mais tempo do que a referência |
| E0277 | the trait bound is not satisfied (ou `A` doesn't implement `Display`) | implementar ou derivar o trait, ou acrescentar o bound |
| E0433 | cannot find `nada` in `std` | falta um `use` ou o caminho está errado |
| E0599 | no method named `voar` found for type `i32` | falta importar o trait ou o tipo não tem esse método |
| E0425 | cannot find value `y` in this scope | nome mal escrito ou fora de âmbito |
| E0505 | cannot move out of `v` because it is borrowed | acabar de usar a referência antes de mover, ou clonar |

## Novidades das versões recentes

A coluna da direita indica o módulo onde a novidade é explicada; as marcadas com «só aqui» não aparecem nas aulas e ficam registadas nesta folha.

| Versão | Novidade | Módulo |
|---|---|---|
| 1.85 | edição 2024; closures async | 00, 13 |
| 1.86 | upcasting de `dyn Trait` para um supertrait | 06 |
| 1.88 | cadeias let em if e while (edição 2024) | 01 |
| 1.94 | `array_windows` e `Peekable::next_if_map`; `LazyLock::get` (só aqui) | 08 |
| 1.95 | guardas if let nos braços do match; `Vec::push_mut`; `update` nos atómicos; `cfg_select!` | 03, 04, 12, 14 |
| 1.96 | `assert_matches!` e `debug_assert_matches!` | 10 |
| 1.97 | atalho `cargo -m` para `--manifest-path`; `bit_width` e `highest_one` nos inteiros (só aqui) | 09 |
| 1.98 | `bool::ok_or`; `Option::map_or_default` e `str::substr_range` (só aqui) | 05 |
| 1.99 | `String::from_utf8_lossy_owned`; `VecDeque::retain_back(n)`, que mantém os últimos n | só aqui |
| 1.100 | tipo never `!` estável; `trim_prefix` e `trim_suffix`; `Box::map`, `Rc::map`, `Arc::map`; `bool::toggle` e `DropGuard` (só aqui) | 05, 04, 11 |
| 1.101 | `String::into_chars`; `Vec::try_remove`; `split_once` em slices e `profile.trim-paths` no Cargo (só aqui) | 04 |

## Fontes oficiais

- The Rust Programming Language: https://doc.rust-lang.org/book/
- Rust by Example: https://doc.rust-lang.org/rust-by-example/
- Biblioteca padrão: https://doc.rust-lang.org/std/
- Referência da linguagem: https://doc.rust-lang.org/reference/
- The Cargo Book: https://doc.rust-lang.org/cargo/
- Clippy: https://doc.rust-lang.org/clippy/
- Notas das versões: https://doc.rust-lang.org/stable/releases.html
- Tutorial do Tokio: https://tokio.rs/tokio/tutorial
