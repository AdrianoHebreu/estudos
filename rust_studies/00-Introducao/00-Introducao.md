# 00 Introdução e ferramentas

Bem-vindo ao Mini-Curso de Rust. Neste módulo instalas o Rust, conheces o rustup, o cargo, o compilador, o rustfmt e o clippy, escreves o primeiro programa e vês como estão organizados os exemplos e os exercícios. O curso parte do princípio de que já programas noutra linguagem (JavaScript, TypeScript ou Python, como nos cursos anteriores deste repositório), mas não de que conheces C, C++ ou outra linguagem de sistemas. Tudo o que vês foi compilado e executado com o **Rust 1.101.0** (edição 2024) no Windows 11. Os exemplos deste módulo estão na pasta exemplos/.

## O que é o Rust

O Rust é uma linguagem compilada, com tipos estáticos, que gera executáveis nativos tão rápidos como os de C e C++. A diferença está na forma como gere a memória:

- Não tem garbage collector (ao contrário de JavaScript, Python, Java ou Go). A memória é libertada no momento exato em que deixa de ser precisa.
- Também não pede que a libertes à mão (como em C). O compilador segue quem é o dono de cada valor, o **ownership** do módulo 02, e insere a libertação no sítio certo.
- As regras são verificadas **em tempo de compilação**: um programa que usaria memória já libertada, ou que teria duas threads a escrever no mesmo valor ao mesmo tempo, não compila.

O preço é uma curva de aprendizagem mais íngreme ao início: o compilador recusa programas que noutras linguagens correriam (e às vezes falhariam mais tarde). A recompensa é que, quando compila, uma classe inteira de erros desapareceu. O Rust é usado em ferramentas de linha de comandos, servidores, motores de bases de dados, WebAssembly e sistemas embebidos, e o kernel Linux aceita código Rust desde a versão 6.1.

| Característica | JavaScript ou Python | Rust |
|---|---|---|
| Execução | interpretado ou com JIT | compilado para código máquina |
| Tipos | dinâmicos (ou verificados à parte, no TypeScript) | estáticos, verificados pelo compilador, com inferência |
| Memória | garbage collector | ownership e borrowing, sem GC |
| Valor em falta | `null`, `undefined`, `None` | `Option<T>`, que obriga a tratar o caso vazio |
| Erros | exceções | `Result<T, E>`, que aparece na assinatura da função |
| Concorrência | um event loop ou o GIL | threads verdadeiras, sem corridas de dados (verificado ao compilar) |

## Versões, canais e edições

O Rust sai com uma versão nova **a cada seis semanas** (1.99, 1.100, 1.101, ...). Há três canais: stable (o que usas), beta (a próxima versão) e nightly (todas as noites, com funcionalidades experimentais). O Rust promete estabilidade: o código que compila numa versão stable continua a compilar nas seguintes (as raras exceções são correções de falhas no próprio compilador).

As **edições** são outra coisa: de três em três anos (2015, 2018, 2021, 2024) o Rust junta pequenas mudanças incompatíveis numa edição, que cada projeto escolhe no Cargo.toml (edition = "2024"). Projetos de edições diferentes funcionam juntos. O curso usa a edição 2024, a que o cargo new escolhe hoje. Quando uma funcionalidade é recente, a aula indica a versão em que ficou estável (por exemplo «desde a 1.95»).

## Instalar o Rust com o rustup

O rustup instala e atualiza o compilador (rustc), o gestor de pacotes (cargo), a biblioteca padrão e as ferramentas. No Windows:

1. Descarrega o rustup-init.exe em https://rustup.rs e executa-o.
2. O Rust usa o linker do Visual Studio (link.exe) e o SDK do Windows. Se não os tiveres, o instalador oferece-se para instalar o Visual Studio com a carga de trabalho de C++ para desktop (Desktop development with C++). Aceita.
3. Escolhe a instalação por omissão (toolchain stable, x86_64-pc-windows-msvc).
4. Fecha e volta a abrir o terminal, para o PATH incluir a pasta .cargo\bin.

Confirma a instalação:

    rustc --version
    cargo --version
    rustup show active-toolchain

A saída na máquina onde o curso foi escrito:

    rustc 1.101.0 (4fe83d837 2026-12-22)
    cargo 1.101.0 (6b5fa4792 2026-12-16)
    1.101.0-x86_64-pc-windows-msvc (default)

Comandos do rustup que vais usar:

| Comando | Para que serve |
|---|---|
| `rustup update` | atualiza para a versão stable mais recente |
| `rustup show` | mostra as toolchains instaladas e a ativa |
| `rustup component add clippy rustfmt` | instala componentes (já vêm na instalação por omissão) |
| `rustup doc --book` | abre o livro oficial sem internet |
| `rustup doc --std` | abre a documentação da biblioteca padrão sem internet |

**DICA:** no editor, instala a extensão rust-analyzer (no VS Code procura «rust-analyzer»). Mostra os tipos inferidos, os erros enquanto escreves e completa o código. É a ferramenta oficial.

## O cargo e o primeiro projeto

O cargo cria projetos, compila, executa, testa e descarrega dependências (os **crates**, que vêm de crates.io). Cria um projeto:

    cargo new ola
    cd ola

O cargo criou esta estrutura (e um repositório Git com um .gitignore que ignora target/):

    ola/
        Cargo.toml        (nome, versão, edição e dependências)
        src/
            main.rs       (o programa)

O Cargo.toml:

    [package]
    name = "ola"
    version = "0.1.0"
    edition = "2024"

    [dependencies]

E o src/main.rs:

    fn main() {
        println!("Hello, world!");
    }

Os comandos do dia a dia:

| Comando | O que faz |
|---|---|
| `cargo run` | compila (se for preciso) e executa |
| `cargo build` | compila em modo debug, para target/debug/ |
| `cargo build --release` | compila otimizado, para target/release/ |
| `cargo check` | só verifica se compila, sem gerar o executável (o mais rápido) |
| `cargo fmt` | formata o código no estilo oficial |
| `cargo clippy` | analisa o código e sugere melhorias |
| `cargo test` | executa os testes (módulo 10) |
| `cargo doc --open` | gera e abre a documentação do projeto e das dependências |

**NOTA:** o modo debug compila depressa e verifica o overflow dos inteiros; o release demora mais a compilar mas o programa corre muitas vezes mais depressa. Para medir desempenho, usa sempre --release.

## Anatomia do primeiro programa

O primeiro exemplo do curso (exemplos/src/bin/01-ola.rs):

    // Módulo 00 · Exemplo 01: o primeiro programa
    // Executar: cargo run --bin 01-ola

    fn main() {
        println!("Olá, loja!");
        println!(
            "Pacote {} versão {}",
            env!("CARGO_PKG_NAME"),
            env!("CARGO_PKG_VERSION")
        );
    }

Executa com cargo run --bin 01-ola, dentro da pasta exemplos, e vês:

    Olá, loja!
    Pacote m00-exemplos versão 0.1.0

- fn main() é o ponto de entrada. Um bloco { } agrupa instruções; cada instrução termina com ponto e vírgula.
- println! tem um ponto de exclamação porque é uma **macro**, não uma função: é expandida ao compilar, o que permite verificar que o número de {} bate com o número de argumentos. As macros aparecem no módulo 14.
- env! também é uma macro: lê uma variável de ambiente **ao compilar**. O cargo define CARGO_PKG_NAME e CARGO_PKG_VERSION a partir do Cargo.toml.
- O cargo fmt partiu o segundo println! em várias linhas porque a lista de argumentos ficou comprida. Não discutas estilo: corre cargo fmt.

O executável fica em target\debug\01-ola.exe. No Windows, o deste exemplo tem 132 608 bytes em debug e 129 536 em release (a informação de depuração vai para um .pdb à parte). Não há máquina virtual nem interpretador: o .exe corre sozinho. Precisa só do runtime do Visual C++ (VCRUNTIME140.dll), que quase todos os Windows já têm; se quiseres um .exe que nem disso dependa, compila com RUSTFLAGS="-C target-feature=+crt-static" (o deste exemplo passou a 226 304 bytes).

## Um cálculo com os dados da loja

O curso usa sempre a mesma loja (a dos cursos de SQL, MongoDB, COBOL e Bun). O exemplo 02 calcula o total da encomenda 1 da Ana Ribeiro: dois Romance Policial a 12,90 EUR e um Carregador USB-C a 14,90 EUR.

    fn main() {
        // Preços em cêntimos: inteiros, sem erros de arredondamento.
        let romance_policial = 1290; // 12,90 EUR
        let carregador_usb_c = 1490; // 14,90 EUR

        let total = 2 * romance_policial + carregador_usb_c;
        let euros = total / 100;
        let centimos = total % 100;

        println!("Encomenda 1 da Ana Ribeiro");
        println!("2 x Romance Policial + 1 x Carregador USB-C");
        println!("Total: {euros},{centimos:02} EUR");
    }

A saída (cargo run --bin 02-primeira-encomenda):

    Encomenda 1 da Ana Ribeiro
    2 x Romance Policial + 1 x Carregador USB-C
    Total: 40,70 EUR

- let cria uma variável. Não escreveste nenhum tipo: o compilador inferiu i32 (inteiro de 32 bits com sinal), o tipo inteiro por omissão.
- {euros} dentro da string insere a variável euros; {centimos:02} escreve-a com pelo menos dois dígitos, com zeros à esquerda (70 fica 70, 5 ficaria 05).
- Os preços estão em **cêntimos inteiros**. Com números de vírgula flutuante, 0,1 + 0,2 dá 0,30000000000000004 (como em JavaScript e Python); com dinheiro isso não pode acontecer. É a regra em todo o curso.

## Ler um ficheiro

O exemplo 03 lê o ficheiro dados/produtos.csv deste módulo e mostra cada produto. É uma antevisão: as strings, os vetores e os erros têm módulos próprios (04 e 05).

    use std::fs;

    fn main() {
        let caminho = concat!(env!("CARGO_MANIFEST_DIR"), "/../dados/produtos.csv");
        let texto = fs::read_to_string(caminho).expect("não consegui ler produtos.csv");

        // A primeira linha é o cabeçalho; as outras são produtos.
        for linha in texto.lines().skip(1) {
            let campos: Vec<&str> = linha.split(',').collect();
            let nome = campos[1];
            let preco = campos[3];
            let stock = campos[4];
            println!("{nome:<24} {preco:>6} EUR  stock {stock:>3}");
        }
    }

A saída (cargo run --bin 03-ler-produtos):

    Romance Policial          12.90 EUR  stock  40
    Livro de Receitas         18.50 EUR  stock  25
    Atlas Mundial             29.99 EUR  stock  10
    Auscultadores Bluetooth   49.90 EUR  stock  30
    Carregador USB-C          14.90 EUR  stock 100
    Teclado Mecânico          79.00 EUR  stock   0
    Candeeiro de Mesa         22.00 EUR  stock  15
    Conjunto de Panelas       89.90 EUR  stock   8
    Manta de Sofá             34.50 EUR  stock  20
    Caneca de Cerâmica         6.50 EUR  stock 200

- use std::fs traz o módulo fs (sistema de ficheiros) da biblioteca padrão.
- CARGO_MANIFEST_DIR é a pasta do Cargo.toml. Construir o caminho a partir dela faz o exemplo funcionar seja qual for a pasta de onde o executas.
- read_to_string devolve um `Result`: ou o texto, ou um erro. expect diz «se for erro, termina o programa com esta mensagem». Serve para exemplos; o módulo 05 mostra como tratar erros a sério.
- {nome:<24} alinha à esquerda em 24 caracteres e {preco:>6} alinha à direita em 6. A largura conta caracteres, não bytes, por isso «Teclado Mecânico» fica alinhado.

## O compilador ensina

As mensagens de erro do Rust são das melhores que vais encontrar: dizem o que está errado, onde, e muitas vezes como corrigir. Experimenta pôr uma string numa variável declarada como inteiro:

    fn main() {
        let total: u32 = "40,70";
        println!("Total: {total}");
    }

O cargo build recusa:

    error[E0308]: mismatched types
     --> src\main.rs:2:22
      |
    2 |     let total: u32 = "40,70";
      |                ---   ^^^^^^^ expected `u32`, found `&str`
      |                |
      |                expected due to this

    For more information about this error, try `rustc --explain E0308`.

- E0308 é o código do erro. rustc --explain E0308 mostra uma explicação longa com exemplos.
- A linha com --> diz o ficheiro, a linha e a coluna.
- Os sublinhados apontam o problema (^^^) e a causa (---): declaraste u32 e deste uma `&str` (um texto).

Lê sempre a mensagem inteira, de cima para baixo. Nos primeiros módulos vais passar muito tempo com o compilador; é normal e faz parte de aprender Rust.

## O clippy e o rustfmt

O rustfmt (cargo fmt) formata o código. O clippy (cargo clippy) vai mais longe: conhece centenas de padrões que compilam mas que se escrevem melhor de outra forma. Este código compila sem avisos:

    fn main() {
        let precos = vec![1290, 1850, 2999];
        for i in 0..precos.len() {
            println!("{}", precos[i]);
        }
    }

O cargo clippy sugere duas melhorias (saída encurtada):

    warning: the loop variable `i` is only used to index `precos`
     --> src\main.rs:3:14
      |
    3 |     for i in 0..precos.len() {
      |              ^^^^^^^^^^^^^^^
      = note: `#[warn(clippy::needless_range_loop)]` on by default
    help: consider using an iterator
      |
    3 +     for <item> in &precos {

    warning: useless use of `vec!`
     --> src\main.rs:2:18
      |
    2 |     let precos = vec![1290, 1850, 2999];
      |                  ^^^^^^^^^^^^^^^^^^^^^^ help: you can use an array directly: `[1290, 1850, 2999]`

A versão que o clippy aceita é mais curta e mais segura (sem índices, logo sem índices fora dos limites):

    fn main() {
        let precos = [1290, 1850, 2999];
        for preco in &precos {
            println!("{preco}");
        }
    }

**DICA:** habitua-te a correr cargo fmt e cargo clippy antes de dares um exercício por terminado. Todos os exemplos do curso passam nos dois sem avisos.

## Como estudar este curso

| Módulos | Conteúdo |
|---|---|
| 01 a 05 | fundamentos: tipos, ownership, structs e enums, coleções, erros |
| 06 a 10 | abstração e organização: genéricos, traits, lifetimes, closures e iteradores, módulos e Cargo, testes |
| 11 a 14 | avançado: smart pointers, concorrência, async com Tokio, macros, unsafe e FFI |
| 15 | projeto final: uma CLI da loja com clap e serde |
| 16, 17 e 18 | 60 exercícios, consulta rápida e soluções |

- Cada módulo de aula tem uma pasta exemplos/ com um pacote Cargo. Abre a pasta no terminal e corre cargo run --bin NN-nome (o nome está no comentário do topo de cada ficheiro). cargo run sem --bin dá um erro que lista os exemplos disponíveis (available binaries: 01-ola, 02-primeira-encomenda, 03-ler-produtos).
- Os dados da loja estão em 00-Introducao/dados/: loja.json (categorias, clientes, produtos com o preço em cêntimos e encomendas com as linhas) e produtos.csv.
- No fim de cada aula, a linha PRATICAR indica os exercícios do módulo 16. Tenta sempre antes de ver o módulo 18.
- Escreve o código à mão em vez de copiar: os erros que vais cometer são a melhor parte da aprendizagem.

## Resumo

| Ferramenta ou conceito | Para que serve | Exemplo |
|---|---|---|
| rustup | instala e atualiza o Rust | `rustup update` |
| rustc | o compilador (o cargo chama-o por ti) | `rustc --version` |
| cargo | projetos, compilação, testes, dependências | `cargo new ola` |
| Cargo.toml | descreve o pacote e as dependências | `edition = "2024"` |
| debug e release | compilação rápida contra programa rápido | `cargo run --release` |
| cargo fmt | formata o código | `cargo fmt` |
| cargo clippy | sugere melhorias | `cargo clippy` |
| macro | código gerado ao compilar, com ! | `println!("{x}")` |
| rustc --explain | explica um código de erro | `rustc --explain E0308` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| linker `link.exe` not found | faltam as ferramentas de C++ do Visual Studio | instala a carga de trabalho Desktop development with C++ e reabre o terminal |
| cargo não é reconhecido como comando | o terminal foi aberto antes da instalação | fecha e volta a abrir o terminal |
| could not find `Cargo.toml` | estás fora da pasta do projeto | entra na pasta que tem o Cargo.toml (nos exemplos, a pasta exemplos) |
| `"40,70"` não entra num `u32` (E0308) | uma string não é um número | converte com parse (módulo 05) ou usa o tipo certo |
| esquecer o ! em println | println é uma macro, não uma função | escreve `println!` |
| medir desempenho em debug | o modo debug não otimiza | usa `cargo run --release` |

## Exercícios

Este módulo não tem exercícios numerados: os exercícios começam no módulo 01. Antes de avançar, confirma que consegues:

- correr os três exemplos deste módulo com cargo run --bin;
- criar um projeto teu com cargo new, mudar a mensagem e executá-lo em debug e em release;
- provocar um erro do compilador, ler a mensagem e corrigi-lo;
- correr cargo fmt e cargo clippy sem avisos.

## Fontes oficiais

- Instalar o Rust (rustup): https://rustup.rs/
- Aprender Rust (página oficial em português): https://www.rust-lang.org/pt-BR/learn
- The Rust Programming Language, capítulo 1 (instalação, Hello World, Cargo): https://doc.rust-lang.org/book/ch01-00-getting-started.html
- The Cargo Book: https://doc.rust-lang.org/cargo/
- Guia das edições: https://doc.rust-lang.org/edition-guide/
- Clippy: https://doc.rust-lang.org/clippy/
- Notas das versões: https://doc.rust-lang.org/stable/releases.html
