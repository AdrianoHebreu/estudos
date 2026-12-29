# Mini-Curso de Rust: do primeiro programa ao async

Curso de Rust em português europeu para quem já programa noutra linguagem (JavaScript, TypeScript ou Python) e quer aprender uma linguagem de sistemas: ownership e borrowing, structs e enums, erros com Result, genéricos e traits, lifetimes, closures e iteradores, Cargo, testes, smart pointers, concorrência, async com Tokio, macros, unsafe e FFI, e um projeto final. Todo o código foi compilado e executado com o **Rust 1.101.0** (edição 2024) no Windows 11, e as saídas mostradas nas aulas são as reais. Cada módulo tem a aula em Markdown, o documento Word completo, um PowerPoint com os pontos principais e uma pasta exemplos/ com um pacote Cargo pronto a executar.

## Percurso

| Pasta | Módulo | Aula | Word | PowerPoint | Título |
|---|---|---|---|---|---|
| [00-Introducao](00-Introducao) | 00 | [Aula](00-Introducao/00-Introducao.md) | [Word](00-Introducao/00-Introducao.docx) | [PowerPoint](00-Introducao/00-Introducao.pptx) | Introdução e ferramentas: rustup, cargo, compilador, clippy e rustfmt |
| [01-Variaveis-Tipos-e-Controlo-de-Fluxo](01-Variaveis-Tipos-e-Controlo-de-Fluxo) | 01 | [Aula](01-Variaveis-Tipos-e-Controlo-de-Fluxo/01-Variaveis-Tipos-e-Controlo-de-Fluxo.md) | [Word](01-Variaveis-Tipos-e-Controlo-de-Fluxo/01-Variaveis-Tipos-e-Controlo-de-Fluxo.docx) | [PowerPoint](01-Variaveis-Tipos-e-Controlo-de-Fluxo/01-Variaveis-Tipos-e-Controlo-de-Fluxo.pptx) | Variáveis, tipos e controlo de fluxo |
| [02-Ownership-e-Borrowing](02-Ownership-e-Borrowing) | 02 | [Aula](02-Ownership-e-Borrowing/02-Ownership-e-Borrowing.md) | [Word](02-Ownership-e-Borrowing/02-Ownership-e-Borrowing.docx) | [PowerPoint](02-Ownership-e-Borrowing/02-Ownership-e-Borrowing.pptx) | Ownership e borrowing |
| [03-Structs-Enums-e-Pattern-Matching](03-Structs-Enums-e-Pattern-Matching) | 03 | [Aula](03-Structs-Enums-e-Pattern-Matching/03-Structs-Enums-e-Pattern-Matching.md) | [Word](03-Structs-Enums-e-Pattern-Matching/03-Structs-Enums-e-Pattern-Matching.docx) | [PowerPoint](03-Structs-Enums-e-Pattern-Matching/03-Structs-Enums-e-Pattern-Matching.pptx) | Structs, enums e pattern matching |
| [04-Colecoes-e-Strings](04-Colecoes-e-Strings) | 04 | [Aula](04-Colecoes-e-Strings/04-Colecoes-e-Strings.md) | [Word](04-Colecoes-e-Strings/04-Colecoes-e-Strings.docx) | [PowerPoint](04-Colecoes-e-Strings/04-Colecoes-e-Strings.pptx) | Coleções e strings |
| [05-Tratamento-de-Erros](05-Tratamento-de-Erros) | 05 | [Aula](05-Tratamento-de-Erros/05-Tratamento-de-Erros.md) | [Word](05-Tratamento-de-Erros/05-Tratamento-de-Erros.docx) | [PowerPoint](05-Tratamento-de-Erros/05-Tratamento-de-Erros.pptx) | Tratamento de erros |
| [06-Genericos-e-Traits](06-Genericos-e-Traits) | 06 | [Aula](06-Genericos-e-Traits/06-Genericos-e-Traits.md) | [Word](06-Genericos-e-Traits/06-Genericos-e-Traits.docx) | [PowerPoint](06-Genericos-e-Traits/06-Genericos-e-Traits.pptx) | Genéricos e traits |
| [07-Lifetimes](07-Lifetimes) | 07 | [Aula](07-Lifetimes/07-Lifetimes.md) | [Word](07-Lifetimes/07-Lifetimes.docx) | [PowerPoint](07-Lifetimes/07-Lifetimes.pptx) | Lifetimes |
| [08-Closures-e-Iteradores](08-Closures-e-Iteradores) | 08 | [Aula](08-Closures-e-Iteradores/08-Closures-e-Iteradores.md) | [Word](08-Closures-e-Iteradores/08-Closures-e-Iteradores.docx) | [PowerPoint](08-Closures-e-Iteradores/08-Closures-e-Iteradores.pptx) | Closures e iteradores |
| [09-Modulos-Crates-e-Cargo](09-Modulos-Crates-e-Cargo) | 09 | [Aula](09-Modulos-Crates-e-Cargo/09-Modulos-Crates-e-Cargo.md) | [Word](09-Modulos-Crates-e-Cargo/09-Modulos-Crates-e-Cargo.docx) | [PowerPoint](09-Modulos-Crates-e-Cargo/09-Modulos-Crates-e-Cargo.pptx) | Módulos, crates e Cargo |
| [10-Testes-Documentacao-e-Qualidade](10-Testes-Documentacao-e-Qualidade) | 10 | [Aula](10-Testes-Documentacao-e-Qualidade/10-Testes-Documentacao-e-Qualidade.md) | [Word](10-Testes-Documentacao-e-Qualidade/10-Testes-Documentacao-e-Qualidade.docx) | [PowerPoint](10-Testes-Documentacao-e-Qualidade/10-Testes-Documentacao-e-Qualidade.pptx) | Testes, documentação e qualidade |
| [11-Smart-Pointers](11-Smart-Pointers) | 11 | [Aula](11-Smart-Pointers/11-Smart-Pointers.md) | [Word](11-Smart-Pointers/11-Smart-Pointers.docx) | [PowerPoint](11-Smart-Pointers/11-Smart-Pointers.pptx) | Smart pointers e mutabilidade interior |
| [12-Concorrencia](12-Concorrencia) | 12 | [Aula](12-Concorrencia/12-Concorrencia.md) | [Word](12-Concorrencia/12-Concorrencia.docx) | [PowerPoint](12-Concorrencia/12-Concorrencia.pptx) | Concorrência com threads |
| [13-Async-com-Tokio](13-Async-com-Tokio) | 13 | [Aula](13-Async-com-Tokio/13-Async-com-Tokio.md) | [Word](13-Async-com-Tokio/13-Async-com-Tokio.docx) | [PowerPoint](13-Async-com-Tokio/13-Async-com-Tokio.pptx) | Async com Tokio |
| [14-Macros-Unsafe-e-FFI](14-Macros-Unsafe-e-FFI) | 14 | [Aula](14-Macros-Unsafe-e-FFI/14-Macros-Unsafe-e-FFI.md) | [Word](14-Macros-Unsafe-e-FFI/14-Macros-Unsafe-e-FFI.docx) | [PowerPoint](14-Macros-Unsafe-e-FFI/14-Macros-Unsafe-e-FFI.pptx) | Macros, unsafe e FFI |
| [15-Projeto-Final](15-Projeto-Final) | 15 | [Aula](15-Projeto-Final/15-Projeto-Final.md) | [Word](15-Projeto-Final/15-Projeto-Final.docx) | [PowerPoint](15-Projeto-Final/15-Projeto-Final.pptx) | Projeto final: a CLI da loja com clap e serde |
| [16-Exercicios-Praticos](16-Exercicios-Praticos) | 16 | [Aula](16-Exercicios-Praticos/16-Exercicios.md) | [Word](16-Exercicios-Praticos/16-Exercicios.docx) | [PowerPoint](16-Exercicios-Praticos/16-Exercicios.pptx) | Exercícios práticos |
| [17-Cheat-Sheet](17-Cheat-Sheet) | 17 | [Aula](17-Cheat-Sheet/17-Consulta-Rapida.md) | [Word](17-Cheat-Sheet/17-Consulta-Rapida.docx) | [PowerPoint](17-Cheat-Sheet/17-Consulta-Rapida.pptx) | Consulta rápida |
| [18-Gabarito](18-Gabarito) | 18 | [Aula](18-Gabarito/18-Solucoes.md) | [Word](18-Gabarito/18-Solucoes.docx) | [PowerPoint](18-Gabarito/18-Solucoes.pptx) | Soluções e critérios |

## Blocos do curso

| Bloco | Módulos | Foco |
|---|---|---|
| Base | 00 | Instalar o Rust, cargo, compilador, clippy, rustfmt e a organização do curso |
| Fundamentos | 01 a 05 | Tipos e controlo de fluxo, ownership e borrowing, structs e enums, coleções e strings, erros |
| Abstração e organização | 06 a 10 | Genéricos e traits, lifetimes, closures e iteradores, módulos e Cargo, testes e qualidade |
| Avançado | 11 a 14 | Smart pointers, concorrência com threads, async com Tokio, macros, unsafe e FFI |
| Projeto | 15 | Uma CLI da loja com clap e serde, organizada em biblioteca e binária, com testes |
| Prática | 16 a 18 | 60 exercícios com níveis, consulta rápida e soluções comentadas |

## Como estudar

1. Instala o Rust com o rustup (módulo 00) e a extensão rust-analyzer no editor.
2. Segue a ordem dos módulos: cada um usa os anteriores. Os módulos 02 (ownership) e 07 (lifetimes) são os mais exigentes; não avances sem os perceber.
3. Executa os exemplos: em cada módulo, abre a pasta exemplos/ no terminal e corre `cargo run --bin NN-nome` (o nome está no comentário do topo de cada ficheiro). Muda o código e vê o que o compilador diz.
4. Resolve os exercícios do módulo 16 (cada aula indica quais com **PRATICAR**) e só depois confere as soluções do módulo 18. Um exercício está feito quando compila sem avisos e o `cargo clippy` não se queixa.
5. Usa o módulo 17 como consulta rápida, e não como substituto das aulas.

## Dados da loja

Os exemplos usam a loja dos cursos de SQL, MongoDB, COBOL e Bun: `00-Introducao/dados/loja.json` (3 categorias, 8 clientes, 10 produtos com o preço em cêntimos, 12 encomendas com 26 linhas) e `00-Introducao/dados/produtos.csv`. O módulo 15 tem a sua própria cópia em `15-Projeto-Final/loja/dados/`.

## Como foi feito e limites

- As aulas são Markdown; os Word e PowerPoint são gerados por `tools/build_course_artifacts.py`, e os módulos 16 e 18 são montados por `tools/montar_exercicios.py` a partir dos blocos em `tools/exercicios/` (nunca editar à mão os ficheiros gerados).
- Os exemplos e as soluções foram compilados e executados com o Rust 1.101.0 no Windows 11 (toolchain MSVC) e passam no `cargo fmt --check` e no `cargo clippy` sem avisos. As novidades recentes (até à 1.101) estão assinaladas com a versão em que ficaram estáveis.
- Crates externos só nos módulos 09 (serde, serde_json), 13 (tokio) e 15 (clap, serde, serde_json). O curso não guarda os `Cargo.lock` nem as pastas `target/` (o `.gitignore` da raiz ignora-os): o cargo cria-os quando executas os exemplos.
- Os exemplos de FFI do módulo 14 que chamam a API do Windows só correm no Windows; o resto do curso funciona em Linux e macOS, mas só foi executado no Windows.
- As fontes de cada aula estão na secção «Fontes oficiais» (o livro oficial, Rust by Example, a documentação da biblioteca padrão, o Cargo Book, docs.rs) e foram abertas e conferidas pelo título.

## Regenerar os ficheiros Office

    pip install python-docx python-pptx
    python tools/montar_exercicios.py
    python tools/build_course_artifacts.py
    python tools/build_course_artifacts.py --only 05,06

## Convenções

- **DICA** sugere uma forma prática de fazer.
- **ATENÇÃO** assinala um erro frequente ou uma armadilha.
- **NOTA** acrescenta contexto ou aprofunda.
- **PRATICAR** remete para os exercícios do módulo 16.
- Preços sempre em cêntimos inteiros, nunca em `f64`. Identificadores do domínio em português (produto, preco_cent, encomenda); os da biblioteca padrão ficam em inglês.
