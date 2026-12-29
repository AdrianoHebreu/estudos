# 14 Macros, unsafe e FFI

Este módulo trata das partes do Rust que estão por baixo do código do dia a dia: as macros declarativas (macro_rules!) e as macros úteis da biblioteca padrão, o que são as macros procedimentais, o código unsafe (o que permite e as regras da edição 2024) e a FFI (foreign function interface), para chamar funções de C e da API do Windows e para exportar funções Rust. Precisas dos traits (módulo 06), dos smart pointers (módulo 11) e dos tipos `Send` e `Sync` (módulo 12). Os exemplos estão na pasta exemplos/.

## Macros declarativas com macro_rules!

Uma macro é código que escreve código: é expandida ao compilar, antes da verificação de tipos. Já usaste muitas (println!, vec!, format!). Com macro_rules! defines as tuas: cada braço tem um padrão e uma expansão. No padrão, `$nome:designador` captura um fragmento de código; `$(...),*` repete um padrão zero ou mais vezes, separado por vírgulas (com + em vez de `*`, uma ou mais vezes). No exemplo 01, euros!(1290) expande para um format! que dá "12,90 EUR", e soma! usa a repetição:

    // Repetição: aceita zero ou mais expressões separadas por vírgulas.
    macro_rules! soma {
        ($($x:expr),* $(,)?) => {
            0 $(+ $x)*
        };
    }

O exemplo define ainda mapa! (pares chave => valor para um `BTreeMap`) e iva!, com dois braços: (livro $cent:expr) usa 6% e ($cent:expr) usa 23%. A saída (cargo run --bin 01-macro-rules):

    12,90 EUR
    40,70 EUR
    soma: 6139
    soma vazia: 0
    {"Atlas Mundial": 10, "Manta de Sofá": 20}
    IVA: livro 1367 e auscultadores 6137

euros!(2 * 1290 + 1490) deu 40,70: um $cent:expr é uma expressão inteira, como se tivesse parênteses (nas macros de C, a mesma conta daria um resultado errado). $(,)? aceita uma vírgula final opcional. Os braços são experimentados por ordem e o primeiro que encaixa ganha. As macros são **higiénicas**: a variável m criada dentro de mapa! não colide com um m de quem a chama. Se nenhum braço encaixa, o erro aponta o token que falhou. Com iva!(livro, 1290):

    error: no rules expected `,`
      --> src\bin\e4.rs:11:30
    11 |     println!("{}", iva!(livro, 1290));
       |                              ^ no rules expected this token in macro call
    note: while trying to match meta-variable `$cent:expr`

## Os designadores ident, ty e tt

Além de expr, os designadores mais usados são ident (um nome), ty (um tipo), tt (uma árvore de tokens: um token, ou um grupo entre (), [] ou {}), e ainda pat, path, block, literal e item. Com ident e ty, o exemplo 02 gera uma struct com um método de leitura por campo:

    macro_rules! entidade {
        ($nome:ident { $($campo:ident : $tipo:ty),* $(,)? }) => {
            #[derive(Debug)]
            struct $nome {
                $($campo: $tipo),*
            }

            impl $nome {
                $(fn $campo(&self) -> &$tipo {
                    &self.$campo
                })*
            }
        };
    }

O exemplo chama entidade!(Produto { nome: String, preco_cent: u32, stock: u32 }) e uma macro recursiva, contar_tokens!, que conta 1 pelo primeiro tt e chama-se a si própria com o resto. A saída (cargo run --bin 02-designadores):

    Produto { nome: "Atlas Mundial", preco_cent: 2999, stock: 10 }
    Atlas Mundial custa 2999 e há 10
    tokens: 4

contar_tokens!(stock (1 + 2) [x, y] { z }) deu 4, porque cada grupo entre parênteses, parênteses retos ou chavetas é um só tt.

## Macros úteis da biblioteca padrão

| Macro | Para que serve |
|---|---|
| `matches!` | testar um padrão e obter um bool |
| `cfg_select!` | escolher código pela configuração de compilação (desde a 1.95) |
| `todo!` | marcar código por escrever; entra em pânico se lá chegar |
| `unreachable!` | marcar um caso impossível; entra em pânico se acontecer |
| `dbg!` | escrever uma expressão e o seu valor em stderr, e devolvê-lo |

O exemplo 03 usa todas:

    let so = cfg_select! {
        windows => "Windows",
        target_os = "linux" => "Linux",
        _ => "outro sistema",
    };

    let total = dbg!(carrinho.iter().sum::<u32>()); // escreve em stderr

A saída no terminal (cargo run --bin 03-macros-std), com a linha do dbg! a vir de stderr:

    carrinho [1290, 1850, 2999], zeros [0, 0, 0, 0]
    pode cancelar: Pendente=true, Entregue=false, Cancelada=false, Enviada=true
    portes para Braga: 300
    dia 13: sábado
    compilado para Windows
    [src\bin\03-macros-std.rs:55:17] carrinho.iter().sum::<u32>() = 6139
    total: 6139

cfg_select! escolhe o primeiro braço cuja condição é verdadeira ao compilar (o _ é o caso por omissão) e pode ser usado como expressão. A função portes_cent tem um braço _ => todo!("portes para {cidade}"): compila, e se for chamada com Faro termina com «not yet implemented: portes para Faro».

## Macros procedimentais

As macros procedimentais são funções Rust que recebem tokens e devolvem tokens, compiladas antes do teu código, num crate próprio (proc-macro = true no Cargo.toml) que costuma usar os crates syn e quote. Escrever uma está fora do âmbito do curso; o importante é saber que, quando um atributo ou um derive faz «magia», é código gerado ao compilar. Há três tipos:

| Tipo | Como se usa | Exemplo no curso |
|---|---|---|
| derive | acrescenta código a uma struct ou enum | `#[derive(Debug, Serialize)]` (módulos 03 e 09) |
| atributo | transforma o item a que se aplica | `#[tokio::main]` e `#[tokio::test]` (módulo 13) |
| tipo função | chama-se como macro_rules!, mas corre código Rust | nenhum no curso; usa-se como `nome!(...)` |

## unsafe: as cinco superpotências

O compilador recusa tudo o que não consegue provar seguro. Um bloco unsafe não desliga as verificações: dá acesso a cinco operações extra, cuja segurança passa a ser garantida por ti: desreferenciar um ponteiro cru (`*const T` ou `*mut T`); chamar uma função unsafe (incluindo as funções externas de C); ler ou alterar uma variável static mut; implementar um trait unsafe (como `Send` e `Sync`); e aceder aos campos de uma union.

O exemplo 04 usa as três primeiras. Os ponteiros crus podem ser nulos, apontar para memória já libertada e existir vários mutáveis ao mesmo tempo: criá-los é seguro, desreferenciá-los não. A unsafe fn documenta numa secção Safety o que quem chama tem de garantir (aqui, que i é menor do que o comprimento):

    unsafe fn preco_sem_verificar(precos: &[u32], i: usize) -> u32 {
        // Edição 2024: mesmo dentro de uma unsafe fn, cada operação unsafe
        // precisa do seu bloco unsafe.
        unsafe { *precos.get_unchecked(i) }
    }

    let mut stock = 40_u32;
    let leitura = &raw const stock;
    let escrita = &raw mut stock;
    unsafe {
        *escrita -= 5;
        println!("stock: {}", *leitura);
    }

A saída (cargo run --bin 04-unsafe):

    stock: 35
    terceiro preço: 2999
    sem verificar: 1850
    visitas: 3
    totais: [4080, 6480, 4470, 8990]

`&raw const` e `&raw mut` criam ponteiros crus sem passar por uma referência. A função dividir parte um `&mut [u32]` em duas metades com slice::from_raw_parts_mut (é o que faz o split_at_mut da std): quem a chama não escreve unsafe, e o assert garante a condição de que o unsafe depende. Esta é a forma certa de usar unsafe: pouco, escondido atrás de uma API segura, com um comentário SEGURANÇA a explicar porque está certo. Na edição 2024, uma operação unsafe solta dentro de uma unsafe fn dá aviso:

    warning[E0133]: dereference of raw pointer is unsafe and requires unsafe block
     --> src\bin\e3.rs:2:5
    note: an unsafe function restricts its caller, but its body is safe by default

## FFI: chamar funções de C

Para chamar uma função de C, declaras a assinatura num bloco extern "C". Na edição 2024 o bloco tem de ser unsafe extern: quem o escreve garante que as assinaturas batem certo com a biblioteca. Cada função declarada é unsafe de chamar, exceto as marcadas com safe (desde a 1.82). Os tipos de C estão em std::ffi (`c_char`, `c_int`, `c_void`). No Windows, strlen, abs e qsort vêm do runtime de C, que o Rust já liga:

    unsafe extern "C" {
        fn strlen(s: *const c_char) -> usize;
        pub safe fn abs(x: c_int) -> c_int; // marcada como segura: chama-se sem unsafe
        fn qsort(
            base: *mut c_void,
            n: usize,
            tamanho: usize,
            comparar: extern "C" fn(*const c_void, *const c_void) -> c_int,
        );
    }

O qsort recebe um ponteiro para uma função de comparação: comparar_u32 é uma função Rust declarada extern "C", com a convenção de chamada de C. As strings de C acabam num byte 0: `CString` cria uma (é dona dos bytes) e `CStr` empresta uma; c"Atlas Mundial" cria uma `&CStr` ao compilar. A saída (cargo run --bin 05-ffi-c):

    strlen: 17 bytes, 16 caracteres
    abs(-1290) = 1290
    ordenado pelo qsort: [650, 1290, 1850, 2999, 8990]
    "Atlas Mundial" tem 14 bytes com o \0
    de volta a &str: Atlas Mundial

O strlen conta bytes (o «â» ocupa dois em UTF-8). Chamar strlen fora de um bloco unsafe dá:

    error[E0133]: call to unsafe function `strlen` is unsafe and requires unsafe block
     --> src\bin\e1.rs:9:13

E o código das edições anteriores, sem unsafe no bloco nem no atributo, já não compila na 2024:

    error: extern blocks must be unsafe
    error: unsafe attribute used without unsafe

## A API do Windows

As funções da API do Windows usam a convenção extern "system" e estão em DLLs como a kernel32. O atributo `#[link(name = "kernel32")]` diz ao linker qual biblioteca usar, e `#[cfg(windows)]` faz o código só compilar no Windows (com um main alternativo para os outros sistemas). O exemplo 06:

    #[cfg(windows)]
    #[link(name = "kernel32")]
    unsafe extern "system" {
        safe fn GetCurrentProcessId() -> u32;
        safe fn GetTickCount64() -> u64;
    }

A saída (cargo run --bin 06-ffi-windows; o PID e os minutos mudam):

    PID pela kernel32: 32928
    igual ao std::process::id()? true
    o Windows está ligado há 915 minutos

As duas funções não recebem ponteiros e não podem falhar, por isso marcá-las como safe é correto. Para APIs maiores, o crate windows (da Microsoft) traz as declarações já feitas.

## Exportar funções Rust para C

O caminho inverso: `#[unsafe(no_mangle)]` mantém o nome da função tal como está (sem o mangling, que acrescenta ao símbolo informação de módulo e tipos), e pub extern "C" usa a convenção de chamada de C. O atributo é unsafe porque dois símbolos com o mesmo nome no programa causam comportamento indefinido. O exemplo 07:

    #[unsafe(no_mangle)]
    pub extern "C" fn loja_preco_com_iva(preco_cent: u32, taxa: u32) -> u32 {
        preco_cent * (100 + taxa) / 100
    }

Para provar que o símbolo existe, o exemplo declara a mesma função num bloco unsafe extern "C" (noutro módulo) e chama-a pelo nome. A saída (cargo run --bin 07-exportar):

    chamada Rust: 1367
    chamada pelo símbolo C: 6137

Para outra linguagem usar a função, compila-a como biblioteca dinâmica: em [lib] do Cargo.toml, crate-type = ["cdylib"]. Com esse pacote, cargo build --release gerou lojadll.dll (e lojadll.dll.lib, para ligar a partir de C ou C++), que Python (com ctypes) ou C# (com P/Invoke) podem carregar.

## Resumo

| Construção | Para que serve | Exemplo |
|---|---|---|
| `macro_rules!` | macros declarativas com padrões | `($cent:expr) => { ... }` |
| `$(...),*` | repetir um padrão | `($($x:expr),*)` |
| `matches!`, `cfg_select!`, `dbg!` | macros da std | `matches!(e, Estado::Pendente)` |
| `unsafe { ... }` | as cinco superpotências | `unsafe { *escrita -= 5 }` |
| `&raw const`, `&raw mut` | criar ponteiros crus | `&raw mut stock` |
| `unsafe extern "C"` | declarar funções de C | `fn strlen(s: *const c_char) -> usize;` |
| `CString`, `CStr`, `c"..."` | strings de C | `CString::new("Atlas")` |
| `#[unsafe(no_mangle)]` | exportar uma função Rust | `pub extern "C" fn f()` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| no rules expected | a chamada não encaixa em nenhum braço da macro | compara a chamada com os padrões (vírgulas, palavras fixas) |
| E0133 requires unsafe block | operação unsafe fora de um bloco unsafe | põe-na num bloco unsafe e justifica num comentário SEGURANÇA |
| extern blocks must be unsafe | código anterior à edição 2024 | escreve unsafe extern "C" |
| unsafe attribute used without unsafe | #[no_mangle] na edição 2024 | escreve #[unsafe(no_mangle)] |
| CString::new devolve Err | o texto tem um byte 0 no meio | remove o \0 ou trata o erro |

## Exercícios

**PRATICAR:** exercícios 53 a 56 do módulo 16 (soluções no módulo 18).

## Fontes oficiais

- The Rust Programming Language, macros: https://doc.rust-lang.org/book/ch20-05-macros.html
- The Rust Programming Language, unsafe Rust: https://doc.rust-lang.org/book/ch20-01-unsafe-rust.html
- The Rust Reference, macros by example: https://doc.rust-lang.org/reference/macros-by-example.html
- Rustonomicon, FFI: https://doc.rust-lang.org/nomicon/ffi.html
- Guia das edições, unsafe extern na edição 2024: https://doc.rust-lang.org/edition-guide/rust-2024/unsafe-extern.html
- Documentação de std::ffi: https://doc.rust-lang.org/std/ffi/index.html
- Documentação de cfg_select!: https://doc.rust-lang.org/std/macro.cfg_select.html
