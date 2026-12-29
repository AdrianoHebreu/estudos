### Exercício 33

Os dois módulos ficam no mesmo ficheiro. separar não tem pub, por isso só o módulo moeda a vê; o campo quantidade também não, por isso só os métodos de Artigo o alteram e o main tem de usar quantidade() e retirar.

    mod moeda {
        /// Formata cêntimos como 12,90 EUR.
        pub fn euros(cent: u32) -> String {
            let (e, c) = separar(cent);
            format!("{e},{c:02} EUR")
        }

        // Privada: só o módulo moeda a usa.
        fn separar(cent: u32) -> (u32, u32) {
            (cent / 100, cent % 100)
        }
    }

    mod stock {
        pub struct Artigo {
            pub nome: String,
            quantidade: u32,
        }

        impl Artigo {
            pub fn new(nome: &str, quantidade: u32) -> Self {
                Artigo {
                    nome: nome.to_string(),
                    quantidade,
                }
            }

            pub fn quantidade(&self) -> u32 {
                self.quantidade
            }

            pub fn retirar(&mut self, n: u32) -> Result<(), String> {
                if n > self.quantidade {
                    return Err(format!("só há {} de {}", self.quantidade, self.nome));
                }
                self.quantidade -= n;
                Ok(())
            }
        }
    }

    use moeda::euros;
    use stock::Artigo;

    fn main() {
        let mut panelas = Artigo::new("Conjunto de Panelas", 8);
        println!("{} custa {}", panelas.nome, euros(8990));
        println!("{:?}", panelas.retirar(3));
        println!("{:?}", panelas.retirar(10));
        println!("Restam {}", panelas.quantidade());
    }

A saída:

    Conjunto de Panelas custa 89,90 EUR
    Ok(())
    Err("só há 5 de Conjunto de Panelas")
    Restam 5

**Critérios:** separar e o campo quantidade são privados; o main usa use para os dois nomes; retirar devolve Err sem alterar a quantidade quando não chega; `artigo.quantidade = 0` no main dá E0616.

### Exercício 34

Cada módulo tem o seu ficheiro: relatorio.rs declara `pub mod formato;` e o conteúdo está em relatorio/formato.rs. A binária é outro crate e usa a biblioteca como uma dependência, pelo nome com `_`. O Cargo.toml só precisa de `name = "loja-mini"`; src/lib.rs e src/main.rs são descobertos sozinhos.

src/lib.rs:

    //! Uma biblioteca mínima da loja.

    pub mod modelo;
    pub mod relatorio;

    pub use modelo::Produto;

src/modelo.rs:

    pub struct Produto {
        pub nome: String,
        pub preco_cent: u32,
        pub stock: u32,
    }

    impl Produto {
        pub fn new(nome: &str, preco_cent: u32, stock: u32) -> Self {
            Produto {
                nome: nome.to_string(),
                preco_cent,
                stock,
            }
        }
    }

src/relatorio.rs:

    pub mod formato;

    use crate::modelo::Produto;

    /// Uma linha por produto e o valor total do stock.
    pub fn inventario(produtos: &[Produto]) -> String {
        let mut texto = String::new();
        for p in produtos {
            texto.push_str(&formato::linha(&p.nome, p.preco_cent, p.stock));
            texto.push('\n');
        }
        let total: u32 = produtos.iter().map(|p| p.preco_cent * p.stock).sum();
        texto.push_str(&format!("Valor do stock: {}", formato::euros(total)));
        texto
    }

src/relatorio/formato.rs:

    pub fn euros(cent: u32) -> String {
        format!("{},{:02} EUR", cent / 100, cent % 100)
    }

    // pub(crate): o relatório usa-a, mas não faz parte da API pública.
    pub(crate) fn linha(nome: &str, preco_cent: u32, stock: u32) -> String {
        format!("{nome:<20} {:>10} x {stock:>3}", euros(preco_cent))
    }

src/main.rs:

    use loja_mini::Produto;
    use loja_mini::relatorio::{formato, inventario};

    fn main() {
        let produtos = [
            Produto::new("Candeeiro de Mesa", 2200, 15),
            Produto::new("Manta de Sofá", 3450, 20),
            Produto::new("Caneca de Cerâmica", 650, 200),
        ];
        println!("{}", inventario(&produtos));
        println!("Só a formatação: {}", formato::euros(3450));
    }

A saída de cargo run:

    Candeeiro de Mesa     22,00 EUR x  15
    Manta de Sofá         34,50 EUR x  20
    Caneca de Cerâmica     6,50 EUR x 200
    Valor do stock: 2320,00 EUR
    Só a formatação: 34,50 EUR

**Critérios:** quatro ficheiros de módulo na árvore certa; `pub use` em lib.rs; a binária importa `loja_mini::Produto`; chamar `formato::linha` na binária dá E0603 (é `pub(crate)`).

### Exercício 35

As structs só declaram os campos que interessam; o serde ignora os outros. O total por cliente acumula-se num HashMap com entry. A ordenação usa cmp ao contrário para o total e depois o nome (then). Os testes usam um JSON pequeno numa raw string (`r#"..."#`), para não dependerem do ficheiro. Cargo.toml (dependências):

    [dependencies]
    serde = { version = "1.0.230", features = ["derive"] }
    serde_json = "1.0.157"

src/main.rs:

    use serde::{Deserialize, Serialize};
    use std::collections::HashMap;
    use std::error::Error;

    #[derive(Deserialize)]
    struct Cliente {
        id: u32,
        nome: String,
    }

    #[derive(Deserialize)]
    struct Linha {
        quantidade: u32,
        preco_unitario_cent: u32,
    }

    #[derive(Deserialize)]
    struct Encomenda {
        cliente_id: u32,
        estado: String,
        linhas: Vec<Linha>,
    }

    #[derive(Deserialize)]
    struct Loja {
        clientes: Vec<Cliente>,
        encomendas: Vec<Encomenda>,
    }

    #[derive(Serialize, Debug, PartialEq)]
    struct TotalCliente {
        nome: String,
        #[serde(rename = "totalCent")]
        total_cent: u32,
    }

    /// Total gasto por cliente (sem encomendas canceladas), do maior para o menor.
    fn totais(loja: &Loja) -> Vec<TotalCliente> {
        let mut por_cliente: HashMap<u32, u32> = HashMap::new();
        for e in loja.encomendas.iter().filter(|e| e.estado != "cancelada") {
            let total: u32 = e
                .linhas
                .iter()
                .map(|l| l.quantidade * l.preco_unitario_cent)
                .sum();
            *por_cliente.entry(e.cliente_id).or_insert(0) += total;
        }
        let mut lista: Vec<TotalCliente> = loja
            .clientes
            .iter()
            .map(|c| TotalCliente {
                nome: c.nome.clone(),
                total_cent: por_cliente.get(&c.id).copied().unwrap_or(0),
            })
            .collect();
        lista.sort_by(|a, b| b.total_cent.cmp(&a.total_cent).then(a.nome.cmp(&b.nome)));
        lista
    }

    fn main() -> Result<(), Box<dyn Error>> {
        let caminho = concat!(env!("CARGO_MANIFEST_DIR"), "/loja.json");
        let texto = std::fs::read_to_string(caminho)?;
        let loja: Loja = serde_json::from_str(&texto)?;
        let lista = totais(&loja);
        for t in &lista {
            println!("{:<15} {:>6}", t.nome, t.total_cent);
        }
        println!("{}", serde_json::to_string_pretty(&lista[..2])?);
        Ok(())
    }

    #[cfg(test)]
    mod testes {
        use super::*;

        const JSON: &str = r#"{
            "clientes": [{"id": 1, "nome": "Ana"}, {"id": 2, "nome": "Bruno"}],
            "encomendas": [
                {"cliente_id": 1, "estado": "entregue",
                 "linhas": [{"quantidade": 2, "preco_unitario_cent": 1290}]},
                {"cliente_id": 1, "estado": "cancelada",
                 "linhas": [{"quantidade": 1, "preco_unitario_cent": 8990}]}
            ]
        }"#;

        #[test]
        fn ignora_canceladas_e_inclui_clientes_sem_encomendas() {
            let loja: Loja = serde_json::from_str(JSON).unwrap();
            let lista = totais(&loja);
            assert_eq!(
                lista[0],
                TotalCliente {
                    nome: "Ana".into(),
                    total_cent: 2580
                }
            );
            assert_eq!(lista[1].total_cent, 0);
        }

        #[test]
        fn serializa_com_o_nome_do_campo_mudado() {
            let t = TotalCliente {
                nome: "Ana".into(),
                total_cent: 2580,
            };
            let json = serde_json::to_string(&t).unwrap();
            assert_eq!(json, r#"{"nome":"Ana","totalCent":2580}"#);
        }

        #[test]
        fn json_invalido_da_erro() {
            assert!(serde_json::from_str::<Loja>(r#"{"clientes": 3}"#).is_err());
        }
    }

A saída de cargo run:

    Bruno Costa      29669
    Diogo Pires      19250
    Ana Ribeiro      18500
    Carla Mendes     15890
    Eva Martins       4750
    Filipe Lopes      3500
    Graça Nunes          0
    Hugo Teixeira        0
    [
      {
        "nome": "Bruno Costa",
        "totalCent": 29669
      },
      {
        "nome": "Diogo Pires",
        "totalCent": 19250
      }
    ]

E a de cargo test (a ordem dos testes pode variar, porque correm em paralelo):

    running 3 tests
    test testes::json_invalido_da_erro ... ok
    test testes::ignora_canceladas_e_inclui_clientes_sem_encomendas ... ok
    test testes::serializa_com_o_nome_do_campo_mudado ... ok

    test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

**Critérios:** as canceladas não contam; todos os clientes aparecem, incluindo os que não têm encomendas; o JSON usa totalCent; os três testes passam; nenhum unwrap fora dos testes (o main devolve Result).

### Exercício 36

O workspace na raiz só tem `[workspace]`; cada pacote herda as versões com `workspace = true`. A dependência opcional só entra na compilação com a feature json, e os dois `#[cfg(...)]` escolhem a função mostrar certa. Cargo.toml da raiz:

    [workspace]
    members = ["nucleo", "cli"]
    resolver = "3"

    [workspace.dependencies]
    serde = { version = "1.0.230", features = ["derive"] }
    serde_json = "1.0.157"

nucleo/Cargo.toml:

    [package]
    name = "nucleo"
    version = "0.1.0"
    edition = "2024"

    [dependencies]
    serde = { workspace = true }
    serde_json = { workspace = true }

nucleo/src/lib.rs:

    //! O núcleo: modelo dos produtos e regras de stock.

    use serde::{Deserialize, Serialize};

    #[derive(Debug, Deserialize, Serialize, PartialEq)]
    pub struct Produto {
        pub id: u32,
        pub nome: String,
        pub stock: u32,
    }

    #[derive(Deserialize)]
    struct Loja {
        produtos: Vec<Produto>,
    }

    /// Lê os produtos de um texto JSON com o formato do loja.json.
    pub fn produtos_de_json(texto: &str) -> Result<Vec<Produto>, serde_json::Error> {
        let loja: Loja = serde_json::from_str(texto)?;
        Ok(loja.produtos)
    }

    /// Produtos com stock abaixo do limite, do menor para o maior stock.
    pub fn stock_baixo(produtos: &[Produto], limite: u32) -> Vec<&Produto> {
        let mut baixos: Vec<_> = produtos.iter().filter(|p| p.stock < limite).collect();
        baixos.sort_by_key(|p| p.stock);
        baixos
    }

    #[cfg(test)]
    mod testes {
        use super::*;

        #[test]
        fn ordena_e_filtra() {
            let json = r#"{"produtos": [
                {"id": 1, "nome": "A", "stock": 9},
                {"id": 2, "nome": "B", "stock": 0},
                {"id": 3, "nome": "C", "stock": 50}]}"#;
            let produtos = produtos_de_json(json).unwrap();
            let ids: Vec<u32> = stock_baixo(&produtos, 10).iter().map(|p| p.id).collect();
            assert_eq!(ids, vec![2, 1]);
        }
    }

cli/Cargo.toml:

    [package]
    name = "cli"
    version = "0.1.0"
    edition = "2024"

    [dependencies]
    nucleo = { path = "../nucleo" }
    serde_json = { workspace = true, optional = true }

    [features]
    json = ["dep:serde_json"]

cli/src/main.rs:

    use std::process::ExitCode;

    const LOJA: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../loja.json");

    fn main() -> ExitCode {
        let args: Vec<String> = std::env::args().skip(1).collect();
        let limite = match args.as_slice() {
            [comando, n] if comando == "stock-baixo" => match n.parse::<u32>() {
                Ok(n) => n,
                Err(_) => {
                    eprintln!("limite inválido: {n}");
                    return ExitCode::FAILURE;
                }
            },
            _ => {
                eprintln!("uso: cli stock-baixo <limite>");
                return ExitCode::FAILURE;
            }
        };
        let texto = std::fs::read_to_string(LOJA).expect("não consegui ler loja.json");
        let produtos = nucleo::produtos_de_json(&texto).expect("loja.json inválido");
        let baixos = nucleo::stock_baixo(&produtos, limite);
        mostrar(&baixos);
        ExitCode::SUCCESS
    }

    #[cfg(feature = "json")]
    fn mostrar(baixos: &[&nucleo::Produto]) {
        println!("{}", serde_json::to_string_pretty(baixos).unwrap());
    }

    #[cfg(not(feature = "json"))]
    fn mostrar(baixos: &[&nucleo::Produto]) {
        for p in baixos {
            println!("{:>3} {}", p.stock, p.nome);
        }
    }

A saída de cargo run -p cli -- stock-baixo 16:

      0 Teclado Mecânico
      8 Conjunto de Panelas
     10 Atlas Mundial
     15 Candeeiro de Mesa

E a de cargo run -p cli --features json -- stock-baixo 9:

    [
      {
        "id": 6,
        "nome": "Teclado Mecânico",
        "stock": 0
      },
      {
        "id": 8,
        "nome": "Conjunto de Panelas",
        "stock": 8
      }
    ]

E a de cargo tree -p cli --depth 1, sem e com a feature (sem o caminho de cada pacote local):

    cli v0.1.0
    └── nucleo v0.1.0

    cli v0.1.0
    ├── nucleo v0.1.0
    └── serde_json v1.0.157

**Critérios:** as versões do serde estão só em `[workspace.dependencies]`; o teste do núcleo passa (cargo test --workspace); a CLI devolve código 1 com argumentos errados; sem a feature, o serde_json não é dependência direta da CLI.
