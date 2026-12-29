# 09 Módulos, crates e Cargo

Neste módulo aprendes a organizar código que já não cabe num ficheiro: **módulos** (mod, pub, use e os caminhos self, super e crate), módulos em ficheiros e pastas, uma biblioteca e várias binárias no mesmo pacote, o Cargo.toml a fundo (versões, features, perfis e lints), dependências do crates.io (serde e serde_json para ler o loja.json), **workspaces** e as ferramentas cargo add, info, tree, update e doc. Precisas dos traits e do derive do módulo 06 e dos iteradores do módulo 08. Os exemplos estão na pasta exemplos/, que é ao mesmo tempo um pacote (m09-exemplos, com src/lib.rs e src/bin) e a raiz de um workspace com os pacotes loja-nucleo e loja-cli.

## Módulos, pub e caminhos

Um **crate** é a unidade que o compilador compila de uma vez: uma biblioteca ou um executável. Dentro de um crate, o código organiza-se numa árvore de **módulos**, declarados com mod. Tudo é **privado por omissão**: um item só é visível fora do seu módulo se tiver pub. O exemplo 01 tem os módulos todos num ficheiro:

    mod loja {
        pub mod produtos {
            pub fn nome(id: u32) -> &'static str { ... }

            pub fn descricao(id: u32) -> String {
                // self: este módulo; super: o módulo pai (loja).
                format!("{} [{}]", self::nome(id), super::interno::codigo(id))
            }
        }

        // Sem pub: só a loja e os seus filhos o veem.
        mod interno {
            pub fn codigo(id: u32) -> String {
                format!("PRD-{id:04}")
            }
        }

        pub(crate) fn versao() -> &'static str {
            "1.0"
        }
    }

    // use encurta os caminhos; crate:: é a raiz deste crate.
    use crate::loja::produtos;
    use loja::produtos::nome as nome_do_produto;

Com quatro chamadas no main, cargo run --bin 01-modulos mostra:

    Romance Policial [PRD-0001]
    Carregador USB-C
    desconhecido
    versão 1.0

- Um caminho começa em `crate::` (absoluto, a raiz), em `self::` ou `super::` (relativo), ou no nome de um crate externo (`std::`, `serde::`).
- `use` cria um atalho; `as` muda-lhe o nome. Por convenção, importas o módulo das funções (`produtos::descricao`) e o próprio tipo das structs e enums (`use std::collections::HashMap`).

Um módulo filho vê tudo o que é do pai, mesmo privado (por isso produtos chama interno). O contrário não: o main não pode chamar `loja::interno::codigo`:

    error[E0603]: module `interno` is private
      --> src\bin\e1.rs:16:26
       |
    16 |     println!("{}", loja::interno::codigo(1));
       |                          ^^^^^^^  ------ function `codigo` is not publicly re-exported
       |                          |
       |                          private module

| Visibilidade | Quem vê |
|---|---|
| (nada) | o próprio módulo e os seus descendentes |
| `pub` | toda a gente que consegue chegar ao módulo pai |
| `pub(crate)` | todo o crate atual, mas não quem o usa como dependência |
| `pub(super)` | o módulo pai |

Numa struct, cada campo tem a sua visibilidade. Com `pub struct Produto` e um campo `stock` sem pub, quem está fora do módulo não consegue escrever `p.stock = 0` (E0616: field `stock` of struct `Produto` is private) e tem de usar os métodos. É assim que se garantem invariantes, como «o stock só muda por uma venda».

## Módulos em ficheiros e pastas

Num projeto real, cada módulo vive no seu ficheiro. `mod modelo;` (com ponto e vírgula, sem corpo) diz ao compilador «o conteúdo está em modelo.rs». A biblioteca do exemplo:

    src/
        lib.rs          (pub mod calculo; pub mod modelo; pub use modelo::Produto;)
        modelo.rs       (o módulo modelo)
        calculo.rs      (o módulo calculo, com pub mod iva;)
        calculo/
            iva.rs      (o módulo calculo::iva)
        bin/
            01-modulos.rs, 02-biblioteca.rs, ...

O ficheiro de um submódulo fica numa pasta com o nome do pai: calculo::iva está em calculo/iva.rs. A forma antiga, calculo/mod.rs em vez de calculo.rs, ainda funciona, mas a atual evita ter muitos ficheiros chamados mod.rs abertos no editor. O iva.rs usa uma função privada do pai:

    pub const TAXA_NORMAL: u32 = 23;

    /// Preço com IVA, arredondado ao cêntimo.
    pub fn com_iva(cent: u32) -> u32 {
        let decimos = cent * (100 + TAXA_NORMAL) / 10; // em décimos de cêntimo
        super::arredondar_ao_centimo(decimos) // super: o módulo pai, calculo
    }

**ATENÇÃO:** escrever o ficheiro não chega. Um ficheiro .rs que nenhum mod declara é ignorado pelo compilador; e um mod sem ficheiro dá E0583 (file not found for module), com a ajuda a indicar os dois nomes possíveis.

## Biblioteca e binárias no mesmo pacote

Um **pacote** (o que tem um Cargo.toml) pode ter uma biblioteca (src/lib.rs) e várias binárias (src/main.rs e os ficheiros de src/bin). As binárias usam a biblioteca como um crate externo, pelo nome do pacote com `_` em vez de `-`:

    use m09_exemplos::Produto; // reexportado em lib.rs
    use m09_exemplos::calculo::{self, iva};

    fn main() {
        let mut produtos = vec![
            Produto::new(1, "Romance Policial", 1290, 40),
            Produto::new(6, "Teclado Mecânico", 7900, 0),
            Produto::new(10, "Caneca de Cerâmica", 650, 200),
        ];
        println!("Valor do stock: {} cêntimos", calculo::valor_stock(&produtos));
        // ... vender e mostrar os preços com IVA
    }

A saída de cargo run --bin 02-biblioteca:

    Valor do stock: 181600 cêntimos
    Vendeu 3 romances? true; stock agora 37
    Vendeu 1 teclado? false
    Romance Policial      1290 ->  1587 com IVA
    Teclado Mecânico      7900 ->  9717 com IVA
    Caneca de Cerâmica     650 ->   800 com IVA
    Taxa: 23 %

- `pub use modelo::Produto;` em lib.rs é uma **reexportação**: a API pública fica `m09_exemplos::Produto`, seja qual for a organização interna.
- A binária é outro crate: vê o que é pub, mas não o que é `pub(crate)`. O método retirar do Produto só é usado pela biblioteca (em calculo::vender).
- `{self, iva}` importa o próprio módulo calculo e o submódulo iva numa só linha.

## O Cargo.toml: dependências, features, perfis e lints

O Cargo.toml do exemplo (encurtado):

    [package]
    name = "m09-exemplos"
    version = "0.1.0"
    edition = "2024"
    publish = false

    [dependencies]
    serde = { workspace = true }
    serde_json = { workspace = true }

    [features]
    detalhe = []

    [workspace.dependencies]
    serde = { version = "1.0.230", features = ["derive"] }
    serde_json = "1.0.157"

    [workspace.lints.rust]
    unsafe_code = "forbid"

    [workspace.lints.clippy]
    dbg_macro = "warn"

    [profile.release]
    lto = true
    codegen-units = 1

As versões seguem o **semver** (MAJOR.MINOR.PATCH: o MAJOR muda quando há incompatibilidades). Uma versão sem operador é um requisito «compatível com»:

| Requisito | Aceita | Notas |
|---|---|---|
| `"1.0.230"` | de 1.0.230 até antes de 2.0.0 | o habitual (equivale a `^1.0.230`) |
| `"0.3.5"` | de 0.3.5 até antes de 0.4.0 | antes da 1.0, o MINOR conta como MAJOR |
| `"~1.0.230"` | de 1.0.230 até antes de 1.1.0 | só correções |
| `"=1.0.230"` | exatamente 1.0.230 | raro; impede atualizações |

- **Features** são partes opcionais de um crate. `features = ["derive"]` liga no serde as macros `#[derive(Serialize, Deserialize)]`. O teu pacote também pode definir features: o exemplo 05 tem uma linha com `#[cfg(feature = "detalhe")]` que só existe com cargo run --bin 05-features --features detalhe (sem ela, a linha nem é compilada).
- `[profile.release]` ajusta a compilação em release: lto otimiza entre crates e `codegen-units = 1` troca tempo de compilação por um executável mais rápido. Também há `[profile.dev]`.
- `[lints]` liga ou proíbe lints do rustc e do clippy para o pacote todo, sem atributos no código. Aqui unsafe_code fica proibido (módulo 14) e um dbg! esquecido gera aviso.

## crates.io, docs.rs e cargo add

O **crates.io** é o registo público de crates (como o npm ou o PyPI) e o **docs.rs** gera e aloja a documentação de cada versão publicada. Em vez de editar o Cargo.toml à mão, usa cargo add:

    cargo add serde@1.0.230 --features derive
    cargo add serde_json@1.0.157

A saída do primeiro (encurtada):

        Updating crates.io index
          Adding serde v1.0.230 to dependencies
                 Features:
                 + derive
                 + serde_derive
                 + std
                 - alloc
                 - rc

O + marca as features ligadas e o - as desligadas. Sem @versão, o cargo add escolhe a versão mais recente. cargo info mostra a ficha de um crate sem sair do terminal (cargo info serde_json: descrição, licença, rust-version, links do docs.rs e do repositório, features).

Na primeira compilação, o cargo descarrega as dependências (e as dependências delas), escolhe uma versão de cada que cumpra todos os requisitos e grava a escolha no **Cargo.lock**. Enquanto ele existir, todas as compilações usam exatamente as mesmas versões; cargo update procura versões novas dentro dos requisitos e reescreve-o. Num projeto teu, guarda o Cargo.lock no Git, para que toda a gente compile com as mesmas versões. Este curso não os guarda (o .gitignore da raiz ignora-os), porque as pastas de exemplos são só material de estudo.

## Ler o loja.json com serde

O serde converte entre estruturas de Rust e formatos de dados; o serde_json trata do JSON. Basta derivar Deserialize nas structs com os mesmos nomes de campos que o JSON (exemplo 03):

    #[derive(Debug, Deserialize)]
    struct Cliente {
        id: u32,
        nome: String,
        email: Option<String>, // null no JSON vira None
        cidade: String,
    }

    // Os campos que não declaras (categorias, produtos, data...) são ignorados.
    #[derive(Debug, Deserialize)]
    struct Loja {
        clientes: Vec<Cliente>,
        encomendas: Vec<Encomenda>,
    }

    let loja: Loja = serde_json::from_str(&texto)?;

A saída de cargo run --bin 03-ler-loja-json:

    8 clientes, 12 encomendas
    Sem email: Hugo Teixeira (Lisboa), cliente 8
    Encomenda 1 do cliente 1: entregue (4070 cêntimos)
    JSON inválido: invalid type: string "um", expected u32 at line 1 column 11

O caminho inverso é Serialize. O exemplo 04 usa dois atributos do serde: `#[serde(rename = "totalCent")]` muda o nome do campo no JSON e `#[serde(skip_serializing_if = "Option::is_none")]` omite o email quando é None. serde_json::to_string dá uma linha e to_string_pretty dá JSON indentado:

    {"nome":"Hugo Teixeira","totalCent":0,"encomendas":[]}

## Workspaces

Um **workspace** junta vários pacotes que se compilam juntos, com um só Cargo.lock e uma só pasta target. O padrão habitual é separar um **núcleo** (biblioteca com o modelo e as contas) das interfaces que o usam (uma CLI, um servidor, testes). Na pasta exemplos:

    exemplos/
        Cargo.toml          ([package] m09-exemplos e [workspace] members)
        loja-nucleo/        (biblioteca: modelo, carregar o JSON, totais)
        loja-cli/           (binária: lê os argumentos e chama o núcleo)

A CLI depende do núcleo pelo caminho, e os dois herdam do workspace as versões do serde e os lints (`serde = { workspace = true }`, `[lints] workspace = true`):

    [dependencies]
    loja-nucleo = { path = "../loja-nucleo" }

Na pasta exemplos, -p escolhe o pacote e o que vem depois de -- vai para o programa:

    cargo run -p loja-cli -- encomendas 1

    #1  2025-01-10 entregue    40,70 EUR
    #3  2025-02-02 entregue    44,50 EUR
    #8  2025-04-15 pendente    99,80 EUR

Sem argumentos válidos, a CLI escreve o uso em stderr e termina com ExitCode::FAILURE (código 1). Num workspace, `cargo build --workspace`, `cargo test --workspace` e `cargo clippy --workspace` tratam todos os pacotes de uma vez.

**DICA:** desde a 1.97, `-m` é o atalho de `--manifest-path`. Da pasta do módulo, sem entrar em exemplos: cargo run -m exemplos/Cargo.toml --bin 01-modulos.

## cargo tree e cargo doc

cargo tree mostra a árvore de dependências. Num projeto de prova com serde e serde_json (sem a primeira linha, que é o próprio projeto):

    ├── serde v1.0.230
    │   ├── serde_core v1.0.230
    │   └── serde_derive v1.0.230 (proc-macro)
    │       ├── proc-macro2 v1.0.113
    │       │   └── unicode-ident v1.0.27
    │       ├── quote v1.0.47
    │       │   └── proc-macro2 v1.0.113 (*)
    │       └── syn v3.0.12
    │           ├── proc-macro2 v1.0.113 (*)
    │           ├── quote v1.0.47 (*)
    │           └── unicode-ident v1.0.27
    └── serde_json v1.0.157
        ├── itoa v1.0.19
        ├── memchr v2.8.4
        ├── serde_core v1.0.230
        └── zmij v1.0.23

Duas dependências diretas trouxeram mais nove. O (*) marca um crate cujas dependências já foram mostradas acima. cargo tree --invert serde_core responde à pergunta inversa: quem depende dele.

cargo doc gera a documentação HTML do teu pacote e de todas as dependências, a partir dos comentários `///` (itens) e `//!` (o módulo ou o crate), e --open abre-a no navegador. Fica em target\doc\m09_exemplos\index.html. O módulo 10 mostra como escrever essa documentação com exemplos que são também testes.

## Resumo

| Construção ou comando | Para que serve | Exemplo |
|---|---|---|
| `mod` | declarar um módulo (corpo ou ficheiro) | `mod modelo;` |
| `pub`, `pub(crate)` | tornar visível fora do módulo ou só no crate | `pub(crate) fn retirar` |
| `use` e `as` | atalhos para caminhos | `use loja::produtos::nome as nome_do_produto;` |
| `self`, `super`, `crate` | caminhos relativos e absolutos | `super::arredondar_ao_centimo(d)` |
| `pub use` | reexportar | `pub use modelo::Produto;` |
| lib.rs e src/bin | biblioteca e binárias no mesmo pacote | `use m09_exemplos::calculo;` |
| semver | requisitos de versão | `serde = "1.0.230"` |
| features | partes opcionais | `features = ["derive"]`, `--features detalhe` |
| Cargo.lock | versões exatas usadas | `cargo update` |
| workspace | vários pacotes, um target | `cargo run -p loja-cli` |
| cargo add, info, tree, doc | gerir e inspecionar dependências | `cargo add serde_json` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| E0603 module `interno` is private | o item ou um módulo do caminho não é pub | acrescenta pub, ou reexporta com `pub use` |
| E0616 field `stock` of struct `Produto` is private | o campo não é pub | usa um método, ou torna o campo pub |
| E0583 file not found for module | declaraste `mod calculo;` sem calculo.rs | cria o ficheiro no sítio indicado na ajuda |
| E0432 unresolved import `serde` | a dependência não está no Cargo.toml | cargo add serde |
| cannot find derive macro `Deserialize` | o serde está sem a feature derive | `serde = { version = "...", features = ["derive"] }` |
| um .rs novo que não faz nada | nenhum mod o declara | acrescenta `mod nome;` no pai |
| `use meu-pacote::...` não compila | no código, o nome usa `_` | `use meu_pacote::...` |

## Exercícios

**PRATICAR:** exercícios 33 a 36 do módulo 16 (soluções no módulo 18).

## Fontes oficiais

- The Rust Programming Language, capítulo 7 (pacotes, crates e módulos): https://doc.rust-lang.org/book/ch07-00-managing-growing-projects-with-packages-crates-and-modules.html
- The Rust Programming Language, capítulo 14.3 (workspaces): https://doc.rust-lang.org/book/ch14-03-cargo-workspaces.html
- The Cargo Book, especificar dependências: https://doc.rust-lang.org/cargo/reference/specifying-dependencies.html
- The Cargo Book, features: https://doc.rust-lang.org/cargo/reference/features.html
- The Cargo Book, o manifesto (inclui [lints]): https://doc.rust-lang.org/cargo/reference/manifest.html
- The Cargo Book, Cargo.toml e Cargo.lock: https://doc.rust-lang.org/cargo/guide/cargo-toml-vs-cargo-lock.html
- Documentação do serde: https://docs.rs/serde/latest/serde/
- Documentação do serde_json: https://docs.rs/serde_json/latest/serde_json/
