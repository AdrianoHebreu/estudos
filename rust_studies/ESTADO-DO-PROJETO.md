# Estado do projeto — Mini-Curso de Rust

**Ler este ficheiro primeiro ao retomar o trabalho.**

## Resumo

- Pasta: `C:\temp\Sites\studies\rust_studies`. Pedido do utilizador (2026-12-29): «Gere um curso de rust em C:\temp\Sites\studies\rust_studies. Depois faça um commit e push». Escolhas do utilizador: curso completo (15 aulas), Rust 1.101.0 (o utilizador atualizou a toolchain), biblioteca padrão e poucos crates (serde, serde_json, tokio, clap).
- Modelo seguido: `physics_studies` e `bun_studies` (aula `.md` + `.docx` + `.pptx` por módulo; gerador copiado de `physics_studies/tools` e adaptado; exercícios em blocos montados por script).
- Versão: Rust 1.101.0 (rustc 4fe83d837 2026-12-22, cargo 1.101.0, clippy 0.1.101, rustfmt 1.12.0), edição 2024, Windows 11, toolchain `x86_64-pc-windows-msvc`.
- Público: quem já programa em JavaScript, TypeScript ou Python e nunca usou uma linguagem de sistemas.
- Fio condutor: a loja dos outros cursos, em `00-Introducao/dados/loja.json` (preços em cêntimos) e `produtos.csv`, gerados a partir de `bun_studies/00-Introducao/dados/loja.sql`.

## Módulos

00 Introdução e ferramentas · 01 Variáveis, tipos e controlo de fluxo · 02 Ownership e borrowing · 03 Structs, enums e pattern matching · 04 Coleções e strings · 05 Tratamento de erros · 06 Genéricos e traits · 07 Lifetimes · 08 Closures e iteradores · 09 Módulos, crates e Cargo · 10 Testes, documentação e qualidade · 11 Smart pointers · 12 Concorrência · 13 Async com Tokio · 14 Macros, unsafe e FFI · 15 Projeto final (CLI loja com clap e serde) · 16 Exercícios · 17 Consulta rápida · 18 Soluções

Numeração dos exercícios: módulo NN (01 a 15) tem os exercícios 4·NN−3 a 4·NN (01 = 1–4, ..., 15 = 57–60). O módulo 00 não tem exercícios.

## Como gerar

    export PYTHONIOENCODING=utf-8
    python tools/montar_exercicios.py                 # monta 16 e 18 a partir de tools/exercicios
    python tools/build_course_artifacts.py            # tudo
    python tools/build_course_artifacts.py --only 04,05
    python tools/apoio/lint.py rust_studies           # a partir de C:\temp\Sites\studies; tem de dar «problemas: 0»

Depois: apagar `tools/__pycache__`. Antes de gerar, procurar caracteres de controlo nos `.md` e confirmar que não há `.md` dentro de exemplos/ ou loja/.

## Regras de conteúdo

As regras completas estão em `tools/BRIEFING-AULAS.md` (fronteiras de cada módulo, estrutura da aula, código e saídas, limitações do gerador, formato dos blocos de exercícios). O essencial:

- Português europeu, forma «tu». Callouts `**DICA:**`, `**ATENÇÃO:**`, `**NOTA:**`, `**PRATICAR:**`.
- Código em blocos indentados com 4 espaços; saídas copiadas da execução real; erros do compilador copiados de compilações reais e encurtados.
- Sem `|` em células de tabela (nada de closures em tabelas); tudo o que tem `*` vai entre acentos graves.
- Cada exemplo é um binário em `NN-Pasta/exemplos/src/bin/NN-nome.rs` (pacote `mNN-exemplos`); executar com `cargo run --bin NN-nome` dentro da pasta exemplos.
- Ao executar, usar `CARGO_TARGET_DIR` fora do repositório e apagar os `Cargo.lock` no fim (o `.gitignore` da raiz ignora `rust_studies/**/target/` e `rust_studies/**/Cargo.lock`).
- No máximo 3 agentes de cada vez. Portas só no intervalo 4400 a 4499 e processos terminados só pelo PID.

## Notas técnicas confirmadas na 1.101.0

- `assert_matches!` (estável desde a 1.96) não está no prelúdio: `std::assert_matches!(...)` ou `use std::assert_matches;`.
- `VecDeque::retain_back(n)` recebe um número (mantém os últimos n), não uma closure.
- `str::trim_prefix` devolve `&str` (o `strip_prefix` devolve `Option`).
- Mensagens novas do compilador: E0433 é «cannot find `x` in `y`», E0597 é «`s` does not live long enough».
- Os executáveis MSVC dependem do VCRUNTIME140.dll; com `RUSTFLAGS="-C target-feature=+crt-static"` deixam de depender (o 01-ola passou de 129 536 para 226 304 bytes em release).

## Registo

- **2026-12-29 — criação:** estrutura, gerador, dados da loja, briefing, módulo 00 e consulta rápida (17) pelo coordenador; módulos 01 a 05, 06 a 10 e 11 a 15 por três agentes em paralelo (um por grupo).
- **2026-12-29 — conclusão:** módulos 16 e 18 montados (60 exercícios), consulta rápida revista contra as aulas, 19 aulas e 38 ficheiros Office gerados.

## Estado em 2026-12-29: CONCLUÍDO

| Pasta | Linhas da aula | Exemplos em src/bin | Escrito por |
|---|---|---|---|
| 00-Introducao | 325 | 3 | coordenador |
| 01-Variaveis-Tipos-e-Controlo-de-Fluxo | 235 | 7 | agente A |
| 02-Ownership-e-Borrowing | 237 | 5 | agente A |
| 03-Structs-Enums-e-Pattern-Matching | 239 | 5 | agente A |
| 04-Colecoes-e-Strings | 239 | 5 | agente A |
| 05-Tratamento-de-Erros | 239 | 6 | agente A |
| 06-Genericos-e-Traits | 316 | 9 | agente B |
| 07-Lifetimes | 317 | 6 | agente B |
| 08-Closures-e-Iteradores | 315 | 8 | agente B |
| 09-Modulos-Crates-e-Cargo | 310 | 5 | agente B |
| 10-Testes-Documentacao-e-Qualidade | 304 | 2 | agente B |
| 11-Smart-Pointers | 239 | 8 | agente C |
| 12-Concorrencia | 236 | 8 | agente C |
| 13-Async-com-Tokio | 240 | 9 | agente C |
| 14-Macros-Unsafe-e-FFI | 239 | 7 | agente C |
| 15-Projeto-Final | 277 | 0 + pacote loja (CLI) | agente C |

Mais: 16 Exercícios (montado, 60 exercícios), 17 Consulta rápida (coordenador; todos os trechos compilados), 18 Soluções (montado; todas as soluções compiladas, executadas e com clippy limpo).

**Verificações feitas no fim (pelo coordenador, independentes das dos agentes)**
- Em todos os 16 pacotes (exemplos de 00 a 14 e loja do 15): cargo fmt --check, cargo clippy --all-targets --workspace -- -D warnings e cargo test sem falhas (14 testes no módulo 10 e 9 no loja).
- Saídas de exemplos dos módulos 03, 04, 06, 08, 11 e da CLI loja (relatorio, produtos) reexecutadas e comparadas com o texto das aulas: coincidem (o 06 mostra um excerto, assinalado).
- lint.py com «problemas: 0»; sem caracteres de controlo, sem caminhos pessoais, sem .md em exemplos/ ou loja/; 99 links do curso com resposta 200.
- Office: sem marcação Markdown a mais; último diapositivo de cada módulo com o «A seguir» certo e «Mini-Curso concluído» no 18.

**Limites e notas**
- Só executado no Windows 11 (MSVC). Os exemplos de FFI do 14 que chamam a kernel32 usam cfg(windows); o resto deve funcionar em Linux e macOS, mas não foi testado.
- Saídas que mudam a cada execução (assinaladas nas aulas): números de thread nos pânicos (a 1.101 mostra-os, por exemplo «thread 'main' (29944) panicked»), tempos medidos com Instant (10/02, 12/08, módulo 13, exercício 40), PID e minutos do exemplo 14/06, região do Windows no exercício 55.
- `Box::take` recebe a caixa por valor e devolve (T, Box<MaybeUninit<T>>); o clippy da 1.101 avisa contra `TryFrom<&str>` (try_from_instead_of_from_str), por isso o 06 usa FromStr.
- As aulas de 06 a 10 têm 300 a 320 linhas (o agente contou só linhas não vazias); as outras ficaram nas 240.
- Projeto final: loja.exe com 2 093 056 bytes em debug, 905 216 em release e 412 672 em release otimizado para tamanho.
- Custo: os três agentes usaram cerca de 310 mil, 319 mil e 127 mil tokens.
- Próximos passos possíveis (só se o utilizador pedir): testar em Linux, um roteiro de estudo, revisão por um programador de Rust experiente.
