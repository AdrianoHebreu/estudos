# 15 Projeto final

Neste módulo juntas o que aprendeste numa ferramenta completa: loja, uma CLI (programa de linha de comandos) que lê o loja.json e responde a perguntas sobre produtos, stock e encomendas, faz um relatório em euros e exporta CSV. Usa clap (com derive) para os argumentos e serde com serde_json para os dados, está organizada em biblioteca e binária, tem testes unitários, de integração e de documentação, passa no clippy e compila para um executável que medes. Precisas de quase todos os módulos anteriores, sobretudo dos erros (05), traits (06), iteradores (08), módulos e Cargo (09) e testes (10). O projeto está na pasta loja/, com os dados copiados para loja/dados/.

## O que a CLI faz

| Comando | O que mostra |
|---|---|
| `loja produtos` | os produtos, com `--categoria`, `--preco-max` (em euros) e `--ordenar id, nome ou preco` |
| `loja stock-baixo` | os produtos com stock até `--limite` (10 por omissão) |
| `loja encomendas` | as encomendas e os totais, com `--cliente` (id) e `--estado` |
| `loja relatorio` | o total por categoria e por mês, sem as encomendas canceladas |
| `loja exportar F` | escreve o ficheiro F em CSV, com `--tipo encomendas` ou `--tipo produtos` |

Dentro da pasta loja, corre os comandos com cargo run seguido dos argumentos da CLI, por exemplo cargo run -- produtos --categoria livros. O -- separa as opções do cargo das da CLI: é obrigatório quando o primeiro argumento começa por um hífen (cargo run -- --help mostra a ajuda da loja; cargo run --help mostra a do cargo). A opção global --dados escolhe outro ficheiro de dados. A ajuda é gerada pelo clap a partir dos comentários /// do código, e cargo run -- --version escreve «loja 0.1.0».

## Organização do pacote

Um só pacote com uma crate biblioteca (src/lib.rs) e uma crate binária (src/main.rs), como no módulo 09. A biblioteca não sabe nada de linha de comandos: só modelo, cálculos e erros, que os testes usam diretamente. A binária trata dos argumentos e da apresentação.

    loja/
        Cargo.toml
        rustfmt.toml          (max_width = 88)
        dados/loja.json
        src/lib.rs            (declara os módulos)
        src/modelo.rs         (structs e enums lidos com serde)
        src/erros.rs          (o enum LojaErro)
        src/calculo.rs        (filtros, relatório, CSV, testes unitários)
        src/main.rs           (a CLI com clap)
        tests/integracao.rs   (testes da biblioteca e do executável)

As dependências no Cargo.toml, só com as features precisas:

    [dependencies]
    clap = { version = "4.6.10", features = ["derive"] }
    serde = { version = "1.0.230", features = ["derive"] }
    serde_json = "1.0.157"

O rustfmt.toml baixa a largura máxima das linhas de 100 (o valor por omissão) para 88; o cargo fmt passa a partir as linhas a essa largura.

## O modelo com serde

Cada objeto do JSON corresponde a uma struct com `#[derive(Deserialize, Serialize)]`. Os nomes dos campos são os do ficheiro, os preços ficam em cêntimos (`u32`) e o email é um `Option<String>`, porque o Hugo Teixeira tem email a null. O estado da encomenda é um enum: rename_all = "lowercase" faz Pendente corresponder a "pendente" no JSON, e um estado desconhecido no ficheiro dá erro ao ler, em vez de passar despercebido.

    #[derive(Debug, Clone, Copy, PartialEq, Eq, Deserialize, Serialize)]
    #[serde(rename_all = "lowercase")]
    pub enum Estado {
        Pendente,
        Enviada,
        Entregue,
        Cancelada,
    }

    impl Encomenda {
        pub fn total_cent(&self) -> u64 {
            self.linhas.iter().map(Linha::total_cent).sum()
        }
    }

O total é um `u64`: a multiplicação da quantidade pelo preço unitário faz-se depois de converter com u64::from, sem risco de overflow. Estado também implementa `Display` (com f.pad, para respeitar larguras como {:<9}) e `FromStr`, que o clap usa para ler --estado.

## Os erros

A biblioteca tem um só tipo de erro, como no módulo 05: um enum com uma variante por causa, `Display` com mensagens em português e `Error` com source, para não perder o erro original.

    #[derive(Debug)]
    pub enum LojaErro {
        Io { caminho: String, fonte: io::Error },
        Json(serde_json::Error),
        CategoriaDesconhecida(String),
        ClienteDesconhecido(u32),
    }

Há `impl From<serde_json::Error> for LojaErro`, por isso o ? converte os erros do serde_json sozinho. Para os erros de leitura não há From, de propósito: a mensagem deve dizer qual o ficheiro, e o `io::Error` não o sabe. Se escreveres fs::read_to_string(caminho)? em carregar, o compilador recusa:

    error[E0277]: `?` couldn't convert the error to `LojaErro`
       --> src\modelo.rs:118:48
    118 |         let texto = fs::read_to_string(caminho)?;
        |                     ---------------------------^ the trait `From<std::io::Error>` is not implemented for `LojaErro`
    note: `LojaErro` needs to implement `From<std::io::Error>`
        = note: the question mark operation (`?`) implicitly performs a conversion on the error value using the `From` trait

A versão do projeto (em src/modelo.rs) usa map_err para construir a variante Io com o caminho e a fonte, e só depois aplica o ?.

## Os cálculos

calculo.rs tem funções puras que recebem `&Loja` e devolvem dados, sem escrever nada no ecrã: são fáceis de testar. Os filtros usam Option::is_none_or (sem filtro, tudo passa) e uma cadeia let (edição 2024) para validar o cliente:

    pub fn filtrar_encomendas(
        loja: &Loja,
        cliente: Option<u32>,
        estado: Option<Estado>,
    ) -> Result<Vec<&Encomenda>, LojaErro> {
        if let Some(id) = cliente
            && loja.cliente(id).is_none()
        {
            return Err(LojaErro::ClienteDesconhecido(id));
        }
        Ok(loja
            .encomendas
            .iter()
            .filter(|e| cliente.is_none_or(|id| e.cliente_id == id))
            .filter(|e| estado.is_none_or(|est| e.estado == est))
            .collect())
    }

O relatório percorre as encomendas não canceladas e soma cada linha em dois `BTreeMap<String, u64>` (por categoria e por mês), que já ficam por ordem alfabética:

    *r.por_categoria.entry(categoria).or_default() += valor;
    *r.por_mes.entry(e.mes().to_string()).or_default() += valor;
    r.total_cent += valor;

Os cêntimos só passam a texto no fim, com euros(cent), que dá "40,70". O CSV usa ponto decimal (40.70), o formato mais comum para trocar dados entre programas, e a função campo_csv põe entre aspas os campos com vírgulas ou aspas.

## A linha de comandos com clap

Com o derive do clap, a interface é uma struct: cada campo é uma opção, os comentários /// são a ajuda e o tipo diz como validar. `Option<T>` é uma opção facultativa, default_value_t dá o valor por omissão, value_enum aceita só os nomes das variantes de um enum com `#[derive(ValueEnum)]`, e value_parser usa uma função tua:

    #[derive(Parser)]
    #[command(name = "loja", version)]
    struct Cli {
        /// Ficheiro de dados (por omissão, o dados/loja.json do pacote)
        #[arg(long, global = true)]
        dados: Option<PathBuf>,

        #[command(subcommand)]
        comando: Comando,
    }

Comando é um enum com `#[derive(Subcommand)]`: cada variante é um subcomando (StockBaixo passa a stock-baixo) e os seus campos são as opções. O main devolve um `ExitCode`: 0 se correu bem, 1 com a mensagem em stderr se a biblioteca devolveu um erro. Os erros de argumentos são do clap, que termina com o código 2. O trabalho fica numa função executar, que devolve `Result<(), LojaErro>` e pode usar o ?; o main só faz Cli::parse(), chama executar e escolhe entre ExitCode::SUCCESS e ExitCode::FAILURE, escrevendo o erro com eprintln!.

## A CLI a funcionar

Saídas reais, dentro da pasta loja. cargo run -- produtos --categoria casa --ordenar preco:

     id  produto                  categoria     preço  stock
     10  Caneca de Cerâmica       Casa           6,50    200
      7  Candeeiro de Mesa        Casa          22,00     15
      9  Manta de Sofá            Casa          34,50     20
      8  Conjunto de Panelas      Casa          89,90      8
    4 produtos

cargo run -- stock-baixo e cargo run -- encomendas --cliente 1:

    Teclado Mecânico         stock   0  (esgotado)
    Conjunto de Panelas      stock   8
    Atlas Mundial            stock  10

    #1   2025-01-10  Ana Ribeiro    entregue    40,70 EUR
    #3   2025-02-02  Ana Ribeiro    entregue    44,50 EUR
    #8   2025-04-15  Ana Ribeiro    pendente    99,80 EUR
    3 encomendas, total 185,00 EUR

cargo run -- relatorio:

    Encomendas consideradas: 11 (sem as canceladas)
    Por categoria:
      Casa           356,90 EUR
      Eletrónica     382,90 EUR
      Livros         175,79 EUR
    Por mês:
      2025-01        105,50 EUR
      2025-02         44,50 EUR
      2025-03        195,69 EUR
      2025-04        182,30 EUR
      2025-05        242,60 EUR
      2025-06        145,00 EUR
    Total:           915,59 EUR

cargo run -- exportar encomendas.csv escreve «exportei 12 encomendas para encomendas.csv» e o ficheiro começa assim:

    id,cliente,data,estado,total
    1,Ana Ribeiro,2025-01-10,entregue,40.70
    2,Bruno Costa,2025-01-18,entregue,64.80

Os erros, primeiro um da biblioteca (código de saída 1) e depois um do clap (código 2):

    erro: o cliente 99 não existe

    error: invalid value 'perdida' for '--estado <ESTADO>': estado desconhecido: perdida

    For more information, try '--help'.

## Testes e qualidade

Há três tipos de testes. Os unitários ficam em calculo.rs, num mod tests, e verificam as funções pequenas (euros, cent_de_texto, campo_csv). O exemplo na documentação de euros é um doc-test. Os de integração, em tests/integracao.rs, usam a biblioteca como um utilizador externo, com os dados reais, e correm o próprio executável: o Cargo define CARGO_BIN_EXE_loja com o caminho do binário compilado.

    #[test]
    fn executavel_falha_com_cliente_inexistente() {
        let saida = Command::new(env!("CARGO_BIN_EXE_loja"))
            .args(["encomendas", "--cliente", "99"])
            .output()
            .expect("correr o loja");
        assert!(!saida.status.success());
        let erro = String::from_utf8(saida.stderr).unwrap();
        assert_eq!(erro.trim(), "erro: o cliente 99 não existe");
    }

A saída de cargo test (encurtada: sem as linhas Running e as dos grupos vazios):

    running 3 tests
    test calculo::tests::campos_csv_com_virgulas_ficam_entre_aspas ... ok
    test calculo::tests::euros_com_duas_casas ... ok
    test calculo::tests::preco_em_euros_para_cent ... ok
    test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
    running 5 tests
    test filtros_de_encomendas ... ok
    test le_todos_os_dados ... ok
    test relatorio_bate_certo ... ok
    test executavel_falha_com_cliente_inexistente ... ok
    test executavel_relatorio ... ok
    test result: ok. 5 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.04s
       Doc-tests loja
    test src\calculo.rs - calculo::euros (line 10) ... ok
    test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s

cargo fmt --check e cargo clippy --all-targets -- -D warnings (que trata os avisos como erros) terminam sem mensagens. É a regra para dar o projeto por acabado.

## Compilar em release e medir

cargo build --release cria target\release\loja.exe, um executável que corre sozinho: copia-o para qualquer pasta e indica os dados com --dados. Os tamanhos medidos no Windows:

| Compilação | Tamanho de loja.exe |
|---|---|
| debug (cargo build) | 2 093 056 bytes |
| release (cargo build --release) | 905 216 bytes |
| release otimizado para tamanho | 412 672 bytes |

A última linha usou um perfil próprio para tamanho. Para o teres sempre, acrescenta ao Cargo.toml:

    [profile.release]
    opt-level = "z"     # otimizar para tamanho
    lto = true          # otimizar entre crates ao ligar
    codegen-units = 1   # menos paralelismo, melhor otimização
    panic = "abort"     # sem desenrolar a pilha num pânico
    strip = true        # sem símbolos de depuração

O executável ficou com menos de metade do tamanho e o relatório dá o mesmo resultado; em troca, a compilação demora mais e um pânico termina o programa de imediato. Para a maioria das ferramentas, o release normal chega.

## Resumo

| Peça | Para que serve | Exemplo |
|---|---|---|
| biblioteca e binária | separar a lógica da apresentação | `src/lib.rs` e `src/main.rs` |
| `#[derive(Deserialize)]` | ler JSON para structs | `serde_json::from_str(texto)?` |
| `#[serde(rename_all = "lowercase")]` | ligar variantes a textos | `Estado::Pendente` e `"pendente"` |
| enum de erros com `From` | o ? converte os erros | `impl From<serde_json::Error> for LojaErro` |
| `#[derive(Parser)]` e `Subcommand` | a CLI a partir de tipos | `Cli::parse()` |
| `ValueEnum` e `value_parser` | validar argumentos | `--ordenar preco` |
| `ExitCode` | código de saída do programa | `ExitCode::FAILURE` |
| `CARGO_BIN_EXE_loja` | testar o executável | `Command::new(env!("CARGO_BIN_EXE_loja"))` |
| `[profile.release]` | ajustar a compilação | `opt-level = "z"` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| cargo run --help mostra a ajuda do cargo | sem --, as opções com hífen são do cargo | escreve cargo run -- --help |
| E0277 couldn't convert the error | falta um `From` para esse erro | implementa From ou usa map_err |
| JSON inválido: unknown variant | um estado no ficheiro que o enum não conhece | acrescenta a variante ou corrige os dados |
| não consegui ler dados/loja.json | o executável foi copiado sem os dados | indica o ficheiro com --dados |
| totais com cêntimos errados | contas com `f64` | guarda cêntimos em inteiros e formata só no fim |
| medir o tamanho ou a velocidade em debug | o debug não otimiza | compila com --release |

## Exercícios

**PRATICAR:** exercícios 57 a 60 do módulo 16 (soluções no módulo 18). São extensões deste projeto: faz uma cópia da pasta loja e trabalha nela.

## Fontes oficiais

- Documentação do clap: https://docs.rs/clap/latest/clap/
- Tutorial do derive do clap: https://docs.rs/clap/latest/clap/_derive/_tutorial/index.html
- Documentação do serde: https://docs.rs/serde/latest/serde/
- Documentação do serde_json: https://docs.rs/serde_json/latest/serde_json/
- The Rust Programming Language, capítulo 12 (um programa de linha de comandos): https://doc.rust-lang.org/book/ch12-00-an-io-project.html
- The Cargo Book, perfis de compilação: https://doc.rust-lang.org/cargo/reference/profiles.html
- The Cargo Book, variáveis de ambiente (CARGO_BIN_EXE): https://doc.rust-lang.org/cargo/reference/environment-variables.html
