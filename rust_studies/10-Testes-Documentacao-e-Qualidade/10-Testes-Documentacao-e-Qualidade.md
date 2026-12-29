# 10 Testes, documentação e qualidade

Neste módulo aprendes as ferramentas que o Rust traz para garantir que o código está certo e se mantém assim: testes unitários, testes de integração e **doc-tests** (exemplos na documentação que são executados como testes), as macros de asserção, como filtrar e ignorar testes, o cargo fmt, o cargo clippy com os seus níveis e os atributos allow e expect, o cargo doc e medições simples de desempenho com `std::time::Instant`. Tudo vem com o cargo: não precisas de instalar nenhuma framework de testes. Precisas dos erros com `Result` do módulo 05, das closures do módulo 08 e da organização em biblioteca do módulo 09. Os exemplos estão na pasta exemplos/: uma biblioteca com um carrinho de compras (src/lib.rs), testes de integração (tests/carrinho.rs) e duas binárias.

## Testes unitários

Um teste é uma função sem argumentos marcada com `#[test]`. Os testes unitários ficam no mesmo ficheiro que o código, num módulo marcado com `#[cfg(test)]`, que só é compilado quando corres cargo test:

    #[cfg(test)]
    mod testes {
        use super::*;

        #[test]
        fn carrinho_novo_esta_vazio() {
            let carrinho = Carrinho::new();
            assert_eq!(carrinho.total_cent(), 0);
            assert!(carrinho.linhas.is_empty()); // os testes veem os campos privados
        }

        #[test]
        fn total_da_encomenda_1() {
            let mut carrinho = Carrinho::new();
            carrinho.adicionar(1, 1290, 2).unwrap();
            carrinho.adicionar(5, 1490, 1).unwrap();
            assert_eq!(carrinho.total_cent(), 4070, "2 x 12,90 + 14,90");
            assert_ne!(carrinho.unidades(), 0);
        }
    }

- `use super::*;` traz tudo o que está no módulo pai, incluindo o que é privado: os testes unitários podem testar funções e campos internos.
- assert! verifica uma condição; assert_eq! e assert_ne! comparam dois valores (que têm de implementar PartialEq e Debug). O último argumento opcional é uma mensagem, com a sintaxe do format!.
- Cada teste corre na sua própria thread. Um teste falha quando entra em pânico (as asserções falhadas são pânicos).

Se o total estivesse errado, cargo test mostraria (encurtado):

    running 1 test
    testes::total_da_encomenda_1 --- FAILED
    failures:
    ---- testes::total_da_encomenda_1 stdout ----
    thread 'testes::total_da_encomenda_1' (25208) panicked at src\lib.rs:29:9:
    assertion `left == right` failed: 2 x 12,90 + 14,90
      left: 4060
     right: 4070
    test result: FAILED. 0 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

O left é o valor calculado e o right o esperado: põe sempre o valor calculado primeiro, para a mensagem se ler bem.

## Verificar erros, padrões e pânicos

Testar o caminho feliz não chega: os erros também fazem parte do contrato de uma função. Há três ferramentas:

    use std::assert_matches;

    #[test]
    fn produto_repetido_da_erro() {
        let mut carrinho = Carrinho::new();
        carrinho.adicionar(1, 1290, 1).unwrap();
        let erro = carrinho.adicionar(1, 1290, 3);
        assert_matches!(erro, Err(ErroCarrinho::ProdutoRepetido(1)));
    }

    #[test]
    #[should_panic(expected = "tem de ser positivo")]
    fn zero_prestacoes_entra_em_panico() {
        prestacoes(1000, 0);
    }

    // Um teste que devolve Result pode usar o operador ?.
    #[test]
    fn cupoes_com_interrogacao() -> Result<(), ErroCarrinho> {
        let mut carrinho = Carrinho::new();
        carrinho.adicionar(8, 8990, 1)?;
        assert_eq!(carrinho.total_com_cupao("PORTES")?, 8591);
        Ok(())
    }

- assert_matches! (estável desde a 1.96) verifica que um valor encaixa num padrão, com guarda opcional: `assert_matches!(r, Err(ErroCarrinho::CupaoDesconhecido(c)) if c == "METADE")`. Não está no prelúdio: importa-a com `use std::assert_matches;`, senão dá cannot find macro `assert_matches` in this scope. É útil quando o tipo não implementa PartialEq ou quando só interessa a variante.
- `#[should_panic]` passa se a função entrar em pânico. Usa sempre expected com um pedaço da mensagem: sem ele, um pânico por outro motivo também passaria.
- Um teste que devolve `Result<(), E>` falha se devolver Err. Evita os unwrap em cadeia e mostra o erro na falha.

## Correr, filtrar e ignorar testes

cargo test compila tudo em modo de teste e corre os testes unitários, os de integração e os doc-tests. Na pasta exemplos (com as linhas de cada grupo encurtadas):

    running 7 tests
    test testes::prestacoes_somam_sempre_o_total ... ignored, lento: percorre 10 milhões de totais
    test testes::carrinho_novo_esta_vazio ... ok
    test testes::cupao_desconhecido ... ok
    test testes::cupoes_com_interrogacao ... ok
    test testes::produto_repetido_da_erro ... ok
    test testes::total_da_encomenda_1 ... ok
    test testes::zero_prestacoes_entra_em_panico - should panic ... ok

    test result: ok. 6 passed; 0 failed; 1 ignored; 0 measured; 0 filtered out; finished in 0.00s

Um teste lento marca-se com `#[ignore = "motivo"]` e só corre quando o pedes. Os argumentos depois de -- vão para o programa de testes, não para o cargo:

| Comando | O que faz |
|---|---|
| `cargo test cupao` | só os testes cujo nome contém cupao |
| `cargo test --lib` | só os testes unitários da biblioteca |
| `cargo test --test carrinho` | só o ficheiro tests/carrinho.rs |
| `cargo test --doc` | só os doc-tests |
| `cargo test -- --ignored` | só os ignorados (`--include-ignored` corre todos) |
| `cargo test -- --nocapture` | mostra o que os testes escrevem com println! (por omissão fica escondido) |
| `cargo test -- --test-threads=1` | um teste de cada vez (para testes que partilham um ficheiro, por exemplo) |

Com cargo test --lib cupao:

    running 1 test
    test testes::cupao_desconhecido ... ok
    test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 6 filtered out; finished in 0.00s

E cargo test --lib -- --ignored corre o teste lento, que percorre 10 milhões de totais em debug: test result: ok. 1 passed (...) finished in 4.70s.

## Testes de integração

Os testes de integração ficam na pasta tests/, ao lado de src/. Cada ficheiro é um crate à parte, que usa a biblioteca como qualquer utilizador: só vê o que é pub. Não precisam de `#[cfg(test)]`, porque a pasta só é compilada pelo cargo test:

    // Testes de integração: só veem a API pública, como quem usa a biblioteca.

    use m10_exemplos::{Carrinho, ErroCarrinho, preco_em_cent, prestacoes};

    #[test]
    fn compra_completa_com_cupao() {
        let mut carrinho = Carrinho::new();
        let preco = preco_em_cent("49,90").expect("preço válido");
        carrinho.adicionar(4, preco, 1).unwrap();
        carrinho.adicionar(10, preco_em_cent("6,50").unwrap(), 2).unwrap();
        assert_eq!(carrinho.unidades(), 3);
        assert_eq!(carrinho.total_cent(), 6290);
        assert_eq!(carrinho.total_com_cupao("DEZ"), Ok(5661));
    }

O grupo correspondente na saída do cargo test:

         Running tests\carrinho.rs (target\debug\...)

    running 3 tests
    test quantidade_zero_e_recusada ... ok
    test compra_completa_com_cupao ... ok
    test prestacoes_do_total_do_carrinho ... ok

Os testes de integração só funcionam com uma biblioteca (src/lib.rs): é uma das razões para pôr a lógica numa biblioteca e deixar o main.rs fino, como no workspace do módulo 09. Código partilhado entre ficheiros de tests/ vai para tests/comum/mod.rs (e não tests/comum.rs, que seria tratado como mais um ficheiro de testes).

## Doc-tests

Os comentários `///` documentam o item seguinte e `//!` documentam o módulo ou o crate onde estão. São Markdown, e os blocos de código dentro deles são compilados e executados pelo cargo test:

    /// Converte um preço escrito em euros ("12,90" ou "12.90") em cêntimos.
    ///
    /// ```
    /// use m10_exemplos::preco_em_cent;
    ///
    /// assert_eq!(preco_em_cent("12,90"), Some(1290));
    /// assert_eq!(preco_em_cent("6.5"), Some(650));
    /// assert_eq!(preco_em_cent("doze"), None);
    /// ```
    pub fn preco_em_cent(texto: &str) -> Option<u32> {
        // ...
    }

Uma linha começada por `# ` dentro do exemplo é compilada mas não aparece na documentação. Serve para os use e para o truque que deixa usar ? num doc-test:

    /// ```
    /// # use m10_exemplos::Carrinho;
    /// let mut carrinho = Carrinho::new();
    /// carrinho.adicionar(4, 4990, 1)?;
    /// assert_eq!(carrinho.total_com_cupao("DEZ")?, 4491);
    /// # Ok::<(), m10_exemplos::ErroCarrinho>(())
    /// ```

A saída de cargo test --doc:

    running 5 tests
    test src\lib.rs - Carrinho::adicionar (line 67) ... ok
    test src\lib.rs - Carrinho::total_com_cupao (line 108) ... ok
    test src\lib.rs - preco_em_cent (line 145) ... ok
    test src\lib.rs - Carrinho (line 41) ... ok
    test src\lib.rs - prestacoes (line 131) ... ok

Os doc-tests garantem que os exemplos da documentação compilam e dão o resultado escrito: se mudares a API e te esqueceres da documentação, o cargo test avisa. Só existem em bibliotecas e cada um é compilado como um crate externo, por isso usa o nome do crate (m10_exemplos) e só vê o que é pub.

## cargo fmt e cargo clippy

cargo fmt formata o código no estilo oficial; cargo fmt --check não altera nada e termina com erro se algum ficheiro não estiver formatado (é o que se corre na integração contínua). As opções ficam num rustfmt.toml, mas o estilo por omissão é o que quase todos os projetos usam.

O clippy organiza os lints em grupos:

| Grupo | Ligado por omissão | O que apanha |
|---|---|---|
| `correctness` | sim, como erro (deny) | código quase de certeza errado |
| `suspicious`, `style`, `complexity`, `perf` | sim, como aviso (warn) | código estranho, pouco idiomático, complicado ou lento |
| `pedantic` | não | sugestões mais exigentes, às vezes discutíveis |
| `restriction` | não | proibições para casos concretos (escolhe-se lint a lint) |

Os níveis são allow (ignorar), warn (aviso), deny (erro) e forbid (erro que um allow mais abaixo não pode desfazer). Na linha de comandos: cargo clippy -- -D warnings transforma os avisos em erros (como se faz neste curso) e -W clippy::pedantic liga o grupo pedantic. Na biblioteca do exemplo, o pedantic sugere, entre outros:

    warning: this method could have a `#[must_use]` attribute
    warning: docs for function returning `Result` missing `# Errors` section

No código, `#[allow(lint)]` desliga um lint num item. Desde a 1.81 há `#[expect(lint, reason = "...")]`, que é melhor: desliga o lint, mas avisa se ele deixar de disparar, para não ficarem exceções esquecidas:

    #[expect(clippy::needless_range_loop, reason = "o índice aparece na saída")]
    for i in 0..precos.len() {
        linhas.push(format!("{}: {}", i + 1, precos[i]));
    }

Num item onde o lint não dispara, o expect fica por cumprir e o compilador diz:

    warning: this lint expectation is unfulfilled
      --> src\lib.rs:14:10
       |
    14 | #[expect(clippy::needless_range_loop)]
       |          ^^^^^^^^^^^^^^^^^^^^^^^^^^^
       |
       = note: `#[warn(unfulfilled_lint_expectations)]` on by default

Para regras do projeto inteiro, usa a secção `[lints]` do Cargo.toml (módulo 09) em vez de atributos espalhados pelo código.

## cargo doc

cargo doc gera a documentação HTML a partir dos comentários de documentação; --open abre-a e --no-deps deixa de fora as dependências. Na pasta exemplos, cargo doc --no-deps termina com:

    Generated target\doc\m10_exemplos\index.html and 2 other files

As convenções da biblioteca padrão, que também segues:

- Uma primeira frase curta, que aparece nas listas, e depois os detalhes.
- Secções `# Examples` (ou `# Exemplo`), `# Errors` (quando devolve Result), `# Panics` (quando pode entrar em pânico) e `# Safety` (funções unsafe, módulo 14).
- Links entre itens com o caminho em código entre parênteses retos, por exemplo [`ErroCarrinho::QuantidadeInvalida`] (a documentação do adicionar usa-o). O cargo doc avisa se o link não existir.

## Medir o desempenho com Instant

Para medições simples não precisas de crates de benchmark: `Instant::now()` e `elapsed()` chegam, desde que tomes três cuidados. O exemplo 02 compara procurar 1000 preços num `Vec` de 10 000 produtos (busca linear) com a procura num `HashMap`:

    fn medir(nome: &str, repeticoes: u32, mut f: impl FnMut()) -> Duration {
        f(); // aquecimento: a primeira execução costuma ser mais lenta
        let inicio = Instant::now();
        for _ in 0..repeticoes {
            f();
        }
        let media = inicio.elapsed() / repeticoes;
        println!("{nome:<24} {media:>12.2?} por execução");
        media
    }

Cada closure soma os preços encontrados e passa o resultado a `black_box`. A saída de cargo run --release --bin 02-medir numa execução (os tempos variam de máquina para máquina e de execução para execução):

    procurar no Vec                1.05ms por execução
    procurar no HashMap           12.03µs por execução
    O HashMap foi cerca de 87 vezes mais rápido

- Mede sempre em **release**: em debug o código não é otimizado e as conclusões podem inverter-se.
- `std::hint::black_box` impede o otimizador de apagar um cálculo cujo resultado ninguém usa (o que daria tempos perto de zero).
- Repete muitas vezes e faz a média; corre o programa mais do que uma vez antes de tirar conclusões.

Para comparações finas há crates de benchmark com estatística, mas o curso fica pela biblioteca padrão.

## Resumo

| Construção ou comando | Para que serve | Exemplo |
|---|---|---|
| `#[cfg(test)]` e `#[test]` | testes unitários no próprio ficheiro | `mod testes { use super::*; }` |
| `assert!`, `assert_eq!`, `assert_ne!` | verificar condições e valores | `assert_eq!(total, 4070, "msg")` |
| `assert_matches!` | verificar um padrão (desde a 1.96) | `assert_matches!(r, Err(ErroCarrinho::ProdutoRepetido(1)))` |
| `#[should_panic(expected)]` | testar um pânico | `#[should_panic(expected = "positivo")]` |
| teste que devolve `Result` | usar ? nos testes | `fn t() -> Result<(), ErroCarrinho>` |
| `#[ignore]` | só correr quando pedido | `cargo test -- --ignored` |
| pasta tests/ | testes de integração, só a API pública | `tests/carrinho.rs` |
| doc-tests | exemplos da documentação executados | `cargo test --doc` |
| cargo fmt | formatar e verificar formatação | `cargo fmt --check` |
| cargo clippy | lints, grupos e níveis | `cargo clippy -- -D warnings` |
| `#[expect]` | exceção a um lint, que avisa se ficar inútil | `#[expect(clippy::needless_range_loop)]` |
| cargo doc | documentação HTML | `cargo doc --open` |
| `Instant` | medir tempo | `let t = Instant::now(); t.elapsed()` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| cannot find macro `assert_matches` | a macro não está no prelúdio | `use std::assert_matches;` |
| assertion `left == right` failed | o valor calculado é diferente do esperado | lê o left e o right; põe o calculado à esquerda |
| should_panic passa pelo motivo errado | falta expected | acrescenta `expected = "parte da mensagem"` |
| um teste de integração não vê uma função | não é pub, ou o pacote não tem lib.rs | torna-a pub, ou move a lógica para a biblioteca |
| um doc-test não compila | falta o use, ou o exemplo usa algo privado | acrescenta `# use nome_do_crate::...;` |
| testes que falham só às vezes | correm em paralelo e partilham um recurso | usa recursos separados ou `--test-threads=1` |
| this lint expectation is unfulfilled | o `#[expect]` já não é preciso | apaga o atributo |
| tempos estranhos numa medição | medido em debug ou sem black_box | `--release` e `black_box` |

## Exercícios

**PRATICAR:** exercícios 37 a 40 do módulo 16 (soluções no módulo 18).

## Fontes oficiais

- The Rust Programming Language, capítulo 11 (testes): https://doc.rust-lang.org/book/ch11-00-testing.html
- The Rust Programming Language, capítulo 14.2 (comentários de documentação): https://doc.rust-lang.org/book/ch14-02-publishing-to-crates-io.html
- The rustdoc book, documentation tests: https://doc.rust-lang.org/rustdoc/write-documentation/documentation-tests.html
- The Cargo Book, cargo test: https://doc.rust-lang.org/cargo/commands/cargo-test.html
- Clippy, introdução e níveis dos lints: https://doc.rust-lang.org/clippy/
- Biblioteca padrão, macro assert_matches: https://doc.rust-lang.org/std/macro.assert_matches.html
- Biblioteca padrão, Instant: https://doc.rust-lang.org/std/time/struct.Instant.html
- Biblioteca padrão, black_box: https://doc.rust-lang.org/std/hint/fn.black_box.html
