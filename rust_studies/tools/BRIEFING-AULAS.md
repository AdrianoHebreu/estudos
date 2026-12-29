# Briefing para escrever as aulas do Mini-Curso de Rust

Este ficheiro é o guia de quem escreve as aulas (pessoas ou agentes). Lê-o inteiro antes de começar. Lê também o `CLAUDE.md` da raiz do repositório (`C:\temp\Sites\studies\CLAUDE.md`) e a aula do módulo 00 (`00-Introducao/00-Introducao.md`), que é o modelo de estilo.

## O curso

- Pasta: `C:\temp\Sites\studies\rust_studies`. Cada módulo é uma pasta com uma aula em Markdown; o Word e o PowerPoint são gerados por `tools/build_course_artifacts.py` (nunca se editam à mão).
- Versão: **Rust 1.101.0** (rustc 1.101.0, cargo 1.101.0, clippy 0.1.101, rustfmt 1.12.0), **edição 2024**, Windows 11 com a toolchain MSVC (`x86_64-pc-windows-msvc`). Tudo o que a aula mostra foi compilado e executado nesta versão.
- Público: quem já programa noutra linguagem (os cursos anteriores deste repositório são JavaScript, TypeScript e Python) e nunca usou uma linguagem de sistemas. Explica do zero a pilha e o heap, a cópia e a passagem por referência; compara com JavaScript, TypeScript ou Python quando ajuda (uma frase, não uma secção).
- Língua: português europeu, forma «tu», nunca «você». Frases curtas e claras. Termos de Portugal: ficheiro, ecrã, utilizador, pasta, executar, compilar, partilhar, registo. Os termos técnicos sem tradução corrente ficam em inglês na primeira vez com explicação (ownership, borrowing, trait, closure, lifetime, crate, smart pointer) e depois usam-se assim.
- Fio condutor: a **loja** dos outros cursos (SQL, MongoDB, COBOL, Bun). Os dados estão em `00-Introducao/dados/loja.json` (categorias, clientes, produtos com `preco_cent` em cêntimos, encomendas com linhas) e `00-Introducao/dados/produtos.csv` (preço com ponto decimal, por exemplo 12.90). Os preços guardam-se em cêntimos inteiros (`u32` ou `u64`), nunca em `f64`. O cliente 8 (Hugo Teixeira) não tem email: é o caso natural para `Option`. Usa estes nomes e valores quando precisares de dados.

## Módulos

| Pasta | Título | Exercícios |
|---|---|---|
| 00-Introducao | Introdução e ferramentas | |
| 01-Variaveis-Tipos-e-Controlo-de-Fluxo | Variáveis, tipos e controlo de fluxo | 1 a 4 |
| 02-Ownership-e-Borrowing | Ownership e borrowing | 5 a 8 |
| 03-Structs-Enums-e-Pattern-Matching | Structs, enums e pattern matching | 9 a 12 |
| 04-Colecoes-e-Strings | Coleções e strings | 13 a 16 |
| 05-Tratamento-de-Erros | Tratamento de erros | 17 a 20 |
| 06-Genericos-e-Traits | Genéricos e traits | 21 a 24 |
| 07-Lifetimes | Lifetimes | 25 a 28 |
| 08-Closures-e-Iteradores | Closures e iteradores | 29 a 32 |
| 09-Modulos-Crates-e-Cargo | Módulos, crates e Cargo | 33 a 36 |
| 10-Testes-Documentacao-e-Qualidade | Testes, documentação e qualidade | 37 a 40 |
| 11-Smart-Pointers | Smart pointers e mutabilidade interior | 41 a 44 |
| 12-Concorrencia | Concorrência | 45 a 48 |
| 13-Async-com-Tokio | Async com Tokio | 49 a 52 |
| 14-Macros-Unsafe-e-FFI | Macros, unsafe e FFI | 53 a 56 |
| 15-Projeto-Final | Projeto final | 57 a 60 |
| 16-Exercicios-Praticos | Exercícios (montado a partir dos blocos) | |
| 17-Cheat-Sheet | Consulta rápida | |
| 18-Gabarito | Soluções (montado a partir dos blocos) | |

O nome do ficheiro da aula é o da pasta com `.md` (por exemplo `02-Ownership-e-Borrowing/02-Ownership-e-Borrowing.md`).

## O que cada módulo cobre

Respeita as fronteiras: não ensines a fundo o que pertence a outro módulo (basta uma frase e «vês no módulo NN»).

- **01** let, mut, shadowing, const e static; inteiros (com overflow em debug e release, wrapping_, checked_, saturating_), f64, bool, char (4 bytes, Unicode); tuplos e arrays; conversões com as e From; funções, expressões e instruções (o bloco devolve o valor da última expressão); if como expressão, loop com break valor, while, for com intervalos, etiquetas de ciclo; match simples; let-else e cadeias let (if let ... && ..., edição 2024, estáveis desde a 1.88); println!, format! e os formatos {}, {:?}, {:>8}, {:.2}, {nome}.
- **02** pilha e heap; as três regras do ownership; mover (move) e clonar; Copy; referências partilhadas e mutáveis e a regra «várias & ou uma &mut»; NLL (o empréstimo acaba no último uso); slices de String e de arrays; String e &str; passar e devolver ownership em funções; os erros E0382, E0499, E0502 e E0106 (este último só como antevisão do módulo 07).
- **03** structs com nome, tuplo e unitárias; impl, métodos (&self, &mut self, self) e funções associadas (new); derive(Debug, Clone, PartialEq); enums com dados; Option; match exaustivo, padrões (literais, intervalos, @, |, destruturação, guardas); guardas if let nos braços do match (estáveis desde a 1.95); if let, while let, matches!.
- **04** Vec (criar, push, get versus índice, iterar, ordenar, dedup, retain), Vec::push_mut (1.95), Vec::try_remove (1.101); String e UTF-8 (bytes, chars, len, porque não há s[0]), str::trim_prefix e trim_suffix (1.100), split_once, String::into_chars (1.101); HashMap e a API entry, HashSet, BTreeMap (ordem), VecDeque; ler o produtos.csv (std::fs::read_to_string) e transformá-lo em Vec de structs.
- **05** panic! e quando é aceitável; Result, unwrap, expect, ?; Option e Result juntos (ok_or, ok_or_else, bool::then, bool::ok_or desde a 1.98); erros próprios com enum e impl Display e std::error::Error; From para o ? converter; Box de dyn Error; main que devolve Result; std::process::ExitCode; o tipo never (!) estável desde a 1.100 (em funções que nunca regressam). Sem crates de erros (thiserror e anyhow só se mencionam, sem as usar).
- **06** funções e structs genéricas; traits (definir, implementar, métodos por omissão); trait bounds, where, impl Trait em argumentos e no retorno; dyn Trait e despacho dinâmico (vtable); traits da biblioteca padrão (Display, Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Hash, Default, From e Into, TryFrom, Iterator só de passagem); sobrecarga de operadores (Add); tipos associados; upcasting de dyn Trait (estável desde a 1.86); a regra órfã.
- **07** o que é uma lifetime e porque o compilador a pede; anotações em funções ('a); as regras de elisão; structs com referências; 'static (e porque não é «para sempre»); lifetimes em impl; o erro E0106 e o E0597 resolvidos; quando a resposta certa é deixar de emprestar e passar a possuir (String em vez de &str).
- **08** closures, captura por referência, por referência mutável e por valor (move); Fn, FnMut e FnOnce; closures como argumentos e como retorno (impl Fn, Box de dyn Fn); o trait Iterator e next; adaptadores (map, filter, enumerate, zip, take, skip, chain, flat_map, rev, peekable com next_if_map desde a 1.94, windows, array_windows desde a 1.94); consumidores (collect, sum, count, fold, min_by_key, any, all, find, position); implementar Iterator para um tipo próprio; iteradores são preguiçosos e custam o mesmo que um ciclo.
- **09** mod, pub, pub(crate), use, self, super, crate; ficheiros e pastas de módulos; crate binária e biblioteca (lib.rs e main.rs no mesmo pacote); Cargo.toml (dependências, versões semver, features, [profile], [lints]); crates.io e docs.rs; adicionar uma dependência com cargo add (usa serde e serde_json para ler o loja.json); workspaces (um núcleo e uma CLI); cargo info, cargo tree, cargo update; o atalho -m de --manifest-path (1.97); cargo doc --open. Os Cargo.lock: explica para que servem (o curso não os guarda; ver «Execução»).
- **10** testes unitários (#[cfg(test)], #[test], assert!, assert_eq!, assert_ne!, assert_matches! estável desde a 1.96, #[should_panic], testes que devolvem Result); testes de integração (pasta tests/); doc-tests (exemplos na documentação com ///); filtrar e ignorar testes; cargo fmt, cargo clippy (níveis, #[allow] e #[expect]), cargo doc; benchmarks simples com std::time::Instant (não uses crates de benchmark).
- **11** Box (heap, tipos recursivos, dyn Trait); Deref e Drop; Rc e Weak; Cell e RefCell (empréstimos verificados em tempo de execução e o pânico BorrowMutError); Rc de RefCell; ciclos de referências e Weak; Cow; Box::take, Box::map, Rc::map e Arc::map (1.100); LazyCell (antevisão do LazyLock do módulo 12).
- **12** std::thread::spawn e join; move em threads; thread::scope; canais mpsc; Arc, Mutex e RwLock (envenenamento do Mutex); atómicos (AtomicUsize, fetch_add, update desde a 1.95); Send e Sync; OnceLock e LazyLock; deadlocks e como evitá-los; paralelizar o cálculo do total das encomendas.
- **13** porque async (I/O e não CPU); Future e .await; o runtime Tokio (#[tokio::main], tokio::spawn, JoinHandle); tokio::time::sleep e timeout; join! e select!; canais do Tokio (mpsc, oneshot); Mutex do Tokio versus o da std; um servidor TCP de eco com tokio::net e um cliente; closures async (estáveis desde a 1.85); spawn_blocking para trabalho de CPU; erros comuns (bloquear o runtime, esquecer o .await).
- **14** macro_rules! (designadores expr, ident, ty, tt; repetições $(...),*); macros da std úteis (vec!, matches!, cfg_select! desde a 1.95, todo!, unreachable!, dbg!); macros procedimentais explicadas (derive, atributo, tipo função) sem escrever uma; unsafe: as cinco superpotências, ponteiros crus, unsafe fn e blocos unsafe dentro dela (lint da edição 2024); FFI: unsafe extern "C" (obrigatório na edição 2024) a chamar funções da biblioteca C (strlen, abs, qsort), CStr e CString, e uma função Windows da kernel32 com cfg(windows); exportar uma função Rust com #[unsafe(no_mangle)] pub extern "C".
- **15** projeto final: uma CLI `loja` com clap (derive) e serde_json que lê o loja.json e tem os subcomandos produtos (com filtros), stock-baixo, encomendas (por cliente e estado), relatorio (total por categoria e por mês, em euros com 2 casas) e exportar (CSV para um ficheiro). Organizado em biblioteca (modelo, cálculo, erros) e binária; testes unitários e de integração; cargo clippy limpo; executável em release e o tamanho medido. Os quatro exercícios do 15 são extensões do projeto.

## Estrutura de cada aula (160 a 240 linhas)

1. `# NN Título` e um parágrafo de abertura: o que vais aprender, o que precisas dos módulos anteriores e onde estão os exemplos (pasta `exemplos/`).
2. Entre 6 e 9 secções `## ...` com os conceitos, por ordem. Em cada conceito: a ideia em palavras, o código, a saída real, a explicação do que aconteceu.
3. Pelo menos um erro do compilador real por aula (dois ou três nos módulos 02, 05, 07 e 11), copiado da compilação e encurtado às linhas essenciais (`error[E0382]: borrow of moved value: ...`, a linha com `-->` e as notas que ajudam), seguido da correção.
4. Uma tabela-resumo do módulo (`## Resumo`: construção ou método, para que serve, exemplo curto sem `|`).
5. `## Erros comuns`: tabela com o erro (ou o código do compilador), porque acontece e como corrigir.
6. `## Exercícios`: uma linha **PRATICAR:** com os números dos exercícios do módulo (estão no módulo 16; soluções no 18).
7. `## Fontes oficiais`: lista de links verificados. Este título é obrigatório e tem de ser o último.

Callouts disponíveis: `**DICA:**`, `**ATENÇÃO:**`, `**NOTA:**`, `**PRATICAR:**` no início do parágrafo.

## Código e saídas

- Código em blocos indentados com 4 espaços (o conteúdo do bloco mantém a sua própria indentação de 4 espaços do Rust). Sem crases triplas. Linhas de código com 88 caracteres no máximo (formata com cargo fmt e confirma).
- Depois do código, um parágrafo curto (por exemplo «Executa com cargo run --bin 03-slices e vês:») e a saída noutro bloco indentado. A saída é **copiada da execução real**, nunca escrita à mão.
- Mostra só a saída do programa (usa cargo run --quiet ou corta as linhas Compiling, Finished e Running). Nenhum caminho absoluto nas saídas mostradas (o teu CARGO_TARGET_DIR fica fora do curso e aparece nas mensagens com o nome do utilizador: corta-o ou mostra `target\debug\...`).
- Identificadores em português quando são do domínio (produto, preco_cent, encomenda, cliente) e comentários em português sem acentos dentro do código não são obrigatórios: podes usar acentos nos comentários e nas strings (o Consolas mostra-os).
- Código inline entre acentos graves (`String`, `&str`, `Vec<T>`) só em parágrafos e listas. Tudo o que tiver um `*` (desreferenciar, `*mut T`) vai sempre entre acentos graves, para não ser lido como itálico.
- Os exemplos que **não compilam** (para mostrar um erro) não ficam em `src/bin`: compila-os num projeto à parte na tua pasta de trabalho, copia o erro, e mostra na aula só o código mínimo e o erro.
- Cada afirmação sobre uma API ou funcionalidade (sobretudo as marcadas com versão, como «desde a 1.95») tem de ter sido compilada por ti pelo menos uma vez. Se uma API indicada neste briefing não compilar na 1.101.0, não a uses e diz isso no relatório final.

## A pasta exemplos de cada módulo

- Cada módulo de aula tem `NN-Pasta/exemplos/`, um pacote Cargo: `Cargo.toml` com `name = "mNN-exemplos"` (o nome não pode começar por dígito), `version = "0.1.0"`, `edition = "2024"`, `publish = false`.
- Os exemplos executáveis ficam em `src/bin/`, numerados dentro do módulo: `src/bin/01-variaveis.rs`, `src/bin/02-inteiros.rs`, ... e correm com `cargo run --bin 01-variaveis` a partir da pasta exemplos. Cada ficheiro começa com dois comentários: `// Módulo NN · Exemplo 01: título` e `// Executar: cargo run --bin 01-variaveis`.
- Os módulos 09, 10 e 15 podem usar `src/lib.rs`, `tests/`, um workspace ou vários pacotes, conforme o tema. O módulo 15 usa `15-Projeto-Final/loja/` como pacote e copia o loja.json para `15-Projeto-Final/loja/dados/`.
- Para ler os dados da loja a partir de um exemplo, constrói o caminho com `env!("CARGO_MANIFEST_DIR")` (por exemplo `concat!(env!("CARGO_MANIFEST_DIR"), "/../../00-Introducao/dados/loja.json")`), para funcionar seja qual for a pasta de onde se executa.
- Crates externos só nos módulos 09 (serde, serde_json), 13 (tokio) e 15 (clap, serde, serde_json). Versões: `serde = { version = "1.0.230", features = ["derive"] }`, `serde_json = "1.0.157"`, `tokio = { version = "1.55.1", features = [...] }` (só as features precisas), `clap = { version = "4.6.10", features = ["derive"] }`.
- Todos os exemplos passam em `cargo fmt --check` e em `cargo clippy --all-targets -- -D warnings` (exceto um aviso que a aula esteja a mostrar de propósito: nesse caso fica num projeto à parte, como os erros).

## Limitações do gerador (obrigatório)

- Nenhum carácter `|` dentro de células de tabela (parte a célula): nada de closures (`|x| x + 1`) nem de padrões com `|` em tabelas; escreve-os em texto corrido ou em blocos de código.
- Sem itálico em títulos nem dentro de negrito; sem acento grave (código) dentro de negrito; sem três acentos graves; sem acentos graves soltos.
- Tabelas Markdown simples, com o mesmo número de células em todas as linhas; nas células podes usar código inline entre acentos graves, mas não negrito.
- Linhas numeradas de lista (`1. `) só no texto, nunca para simular código.
- Nenhum carácter de controlo. Nenhum ficheiro `.md` dentro de `exemplos/` ou de `loja/`.
- Verificação: `python tools/apoio/lint.py rust_studies` (a partir de `C:\temp\Sites\studies`) tem de dar «problemas: 0» nas tuas aulas.

## Exercícios e soluções (blocos)

Cada módulo tem dois ficheiros em `rust_studies/tools/exercicios/`: `ex_NN.md` e `sol_NN.md` (NN = número do módulo com dois dígitos). Não escrevas nos módulos 16 e 18: o coordenador monta-os com `python tools/montar_exercicios.py`.

Formato de `ex_NN.md` (quatro exercícios, numeração global da tabela acima, do mais fácil ao mais difícil):

    ### Exercício 5 · Título curto

    **Nível:** Iniciante

    Enunciado com tudo o que é preciso: o que o programa recebe, o que tem de fazer e a saída esperada (quando faz sentido, um exemplo de saída num bloco indentado).

Níveis: Iniciante, Intermédio, Avançado (pelo menos um de cada por módulo). Pelo menos um exercício por módulo, a partir do 05, pede testes. Formato de `sol_NN.md`:

    ### Exercício 5

    Explicação curta da ideia, o código completo num bloco indentado e a saída real noutro bloco.

    **Critérios:** o que tem de estar certo para considerar o exercício resolvido.

Todas as soluções são compiladas e executadas por ti (num projeto na tua pasta de trabalho), passam no clippy sem avisos e, quando têm testes, cargo test passa.

## Fontes e links

A extensão do Chrome está desativada: usa `curl -sL -A "Mozilla/5.0" -o <ficheiro> -w "%{http_code}" <url>` e confirma o `<title>`. Só links que confirmaste (título certo, não só o código 200). Fontes base:

- The Rust Programming Language: `https://doc.rust-lang.org/book/` (capítulos com a forma `https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html`).
- Rust by Example: `https://doc.rust-lang.org/rust-by-example/`.
- Biblioteca padrão: `https://doc.rust-lang.org/std/` (por exemplo `https://doc.rust-lang.org/std/vec/struct.Vec.html`).
- Referência: `https://doc.rust-lang.org/reference/`; Cargo: `https://doc.rust-lang.org/cargo/`; guia das edições: `https://doc.rust-lang.org/edition-guide/`; Clippy: `https://doc.rust-lang.org/clippy/`; Rustonomicon: `https://doc.rust-lang.org/nomicon/`.
- Notas das versões: `https://doc.rust-lang.org/stable/releases.html` e o blog `https://blog.rust-lang.org/`.
- Crates: `https://docs.rs/tokio/latest/tokio/`, `https://tokio.rs/tokio/tutorial`, `https://docs.rs/serde/latest/serde/`, `https://docs.rs/serde_json/latest/serde_json/`, `https://docs.rs/clap/latest/clap/`.

## Execução

- Usa sempre `CARGO_TARGET_DIR=<a tua pasta de trabalho>/target` em todos os comandos cargo, para nunca criar `target/` dentro do curso. No fim apaga os `Cargo.lock` que o cargo criou nas pastas do curso (o `.gitignore` da raiz também os ignora) e confirma que não ficou nenhum `target/`.
- Usa `python` com `export PYTHONIOENCODING=utf-8` (só se precisares de Python).
- Servidores e portas: só o agente dos módulos 11 a 15 usa portas, no intervalo 4400 a 4499. Termina os processos que lançaste **só pelo PID** que lançaste, nunca por nome ou filtro (o utilizador tem os seus próprios processos), e confirma que as portas ficaram livres.
- Não geres os .docx/.pptx (o coordenador gera tudo no fim) e não toques em módulos que não são teus, nem noutros cursos. Não faças commits.
- Ficheiros temporários só na tua pasta de trabalho (indicada no pedido); apaga-a no fim. Não deixes `__pycache__`.
- Relatório final curto (até 25 linhas): o que escreveste (aulas, número de linhas, exemplos), o que não conseguiste executar ou confirmar, e as APIs do briefing que não existiam.
