### Exercício 57

O cálculo fica na biblioteca: para cada cliente, filtra as suas encomendas não canceladas e usa fold para contar e somar ao mesmo tempo. Em calculo.rs, acrescenta Cliente ao use crate::modelo e esta função:

    /// Para cada cliente: quantas encomendas (sem as canceladas) e quanto gastou.
    pub fn resumo_clientes(loja: &Loja) -> Vec<(&Cliente, usize, u64)> {
        loja.clientes
            .iter()
            .map(|c| {
                let dele = loja
                    .encomendas
                    .iter()
                    .filter(|e| e.cliente_id == c.id && e.estado != Estado::Cancelada);
                let (n, total) = dele.fold((0, 0), |(n, t), e| (n + 1, t + e.total_cent()));
                (c, n, total)
            })
            .collect()
    }

Em main.rs, uma variante nova no enum Comando:

        /// Lista os clientes, com o número de encomendas e o total gasto
        Clientes,

E o braço correspondente no match de executar; o email `Option<String>` passa a `Option<&str>` com as_deref, para o unwrap_or poder dar um texto fixo:

            Comando::Clientes => {
                for (c, n, total) in calculo::resumo_clientes(&loja) {
                    let email = c.email.as_deref().unwrap_or("(sem email)");
                    println!(
                        "{:<14} {:<8} {:<24} {n:>2} enc. {:>7} EUR",
                        c.nome,
                        c.cidade,
                        email,
                        euros(total)
                    );
                }
            }

A saída de cargo run -- clientes:

    Ana Ribeiro    Lisboa   ana.ribeiro@exemplo.pt    3 enc.  185,00 EUR
    Bruno Costa    Porto    bruno.costa@exemplo.pt    3 enc.  296,69 EUR
    Carla Mendes   Braga    carla.mendes@exemplo.pt   1 enc.  158,90 EUR
    Diogo Pires    Lisboa   diogo.pires@exemplo.pt    2 enc.  192,50 EUR
    Eva Martins    Coimbra  eva.martins@exemplo.pt    1 enc.   47,50 EUR
    Filipe Lopes   Porto    filipe.lopes@exemplo.pt   1 enc.   35,00 EUR
    Graça Nunes    Faro     graca.nunes@exemplo.pt    0 enc.    0,00 EUR
    Hugo Teixeira  Lisboa   (sem email)               0 enc.    0,00 EUR

**Critérios:** o cálculo está na biblioteca e devolve dados (não escreve); as encomendas canceladas não contam; o Hugo aparece com «(sem email)» e a Graça com 0 encomendas; cargo clippy sem avisos.

### Exercício 58

Basta acrescentar serde::Serialize ao derive de Relatorio (os `BTreeMap<String, u64>` já são serializáveis e saem por ordem). A variante Relatorio passa a ter um campo:

        /// Totais por categoria e por mês, sem as encomendas canceladas
        Relatorio {
            /// Escreve o relatório em JSON
            #[arg(long)]
            json: bool,
        },

No match, o braço antigo passa a Comando::Relatorio { json: false } e acrescenta-se o novo. O ? funciona porque LojaErro já tem From<serde_json::Error>:

            Comando::Relatorio { json: true } => {
                let r = calculo::relatorio(&loja);
                println!("{}", serde_json::to_string_pretty(&r)?);
            }

O teste, em tests/integracao.rs:

    #[test]
    fn relatorio_em_json() {
        let saida = Command::new(env!("CARGO_BIN_EXE_loja"))
            .args(["relatorio", "--json"])
            .output()
            .expect("correr o loja");
        assert!(saida.status.success());
        let v: serde_json::Value = serde_json::from_slice(&saida.stdout).unwrap();
        assert_eq!(v["total_cent"], 91559);
        assert_eq!(v["encomendas"], 11);
        assert_eq!(v["por_categoria"]["Casa"], 35690);
    }

A saída de cargo run -- relatorio --json:

    {
      "encomendas": 11,
      "por_categoria": {
        "Casa": 35690,
        "Eletrónica": 38290,
        "Livros": 17579
      },
      "por_mes": {
        "2025-01": 10550,
        "2025-02": 4450,
        "2025-03": 19569,
        "2025-04": 18230,
        "2025-05": 24260,
        "2025-06": 14500
      },
      "total_cent": 91559
    }

E o teste a passar (cargo test --test integracao relatorio_em_json):

    running 1 test
    test relatorio_em_json ... ok
    test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 5 filtered out; finished in 0.04s

**Critérios:** Relatorio deriva Serialize; sem --json a saída é a de antes; o JSON é válido e o teste lê-o com serde_json::Value em vez de comparar texto.

### Exercício 59

Um `BTreeMap` acumula as unidades e a receita por produto; depois passa-se a um vetor, ordena-se por unidades e receita, decrescentes, e corta-se com truncate. O filter_map ignora ids que não existam nos produtos.

    /// Os n produtos mais vendidos (em unidades, sem as canceladas), com a receita.
    /// Em caso de empate, primeiro o de maior receita.
    pub fn mais_vendidos(loja: &Loja, n: usize) -> Vec<(&Produto, u32, u64)> {
        let mut vendas: BTreeMap<u32, (u32, u64)> = BTreeMap::new();
        let validas = loja
            .encomendas
            .iter()
            .filter(|e| e.estado != Estado::Cancelada);
        for e in validas {
            for l in &e.linhas {
                let (qtd, receita) = vendas.entry(l.produto_id).or_default();
                *qtd += l.quantidade;
                *receita += l.total_cent();
            }
        }
        let mut lista: Vec<(&Produto, u32, u64)> = vendas
            .into_iter()
            .filter_map(|(id, (qtd, receita))| Some((loja.produto(id)?, qtd, receita)))
            .collect();
        lista.sort_by(|a, b| b.1.cmp(&a.1).then(b.2.cmp(&a.2)));
        lista.truncate(n);
        lista
    }

O teste unitário, no mod tests de calculo.rs:

        #[test]
        fn top_tres_com_desempate_pela_receita() {
            let caminho = concat!(env!("CARGO_MANIFEST_DIR"), "/dados/loja.json");
            let loja = Loja::carregar(std::path::Path::new(caminho)).unwrap();
            let top: Vec<(u32, u32)> = mais_vendidos(&loja, 3)
                .iter()
                .map(|(p, qtd, _)| (p.id, *qtd))
                .collect();
            assert_eq!(top, [(10, 15), (5, 7), (1, 7)]);
        }

A variante e o braço em main.rs:

        /// Os produtos mais vendidos
        Top {
            #[arg(long, default_value_t = 3)]
            n: usize,
        },

            Comando::Top { n } => {
                let top = calculo::mais_vendidos(&loja, n);
                for (i, (p, qtd, receita)) in top.iter().enumerate() {
                    let receita = euros(*receita);
                    println!("{}. {:<24} {qtd:>3} un. {receita:>7} EUR", i + 1, p.nome);
                }
            }

A saída de cargo run -- top --n 5:

    1. Caneca de Cerâmica        15 un.   97,50 EUR
    2. Carregador USB-C           7 un.  104,30 EUR
    3. Romance Policial           7 un.   90,30 EUR
    4. Auscultadores Bluetooth    4 un.  199,60 EUR
    5. Manta de Sofá              3 un.  103,50 EUR

**Critérios:** só contam as encomendas não canceladas; o desempate pela receita põe o Carregador USB-C antes do Romance Policial; --n muda o número de linhas; o teste passa.

### Exercício 60

A regra mais importante é validar tudo antes de alterar a loja: a função constrói as linhas num vetor à parte e só depois de todas as verificações desconta o stock e acrescenta a encomenda. Assim, um erro a meio nunca deixa a loja meio alterada. Em erros.rs, as variantes novas e os braços do Display:

        /// Não há nenhum produto com este id.
        ProdutoDesconhecido(u32),
        /// O pedido é maior do que o stock.
        StockInsuficiente {
            produto: String,
            pedido: u32,
            disponivel: u32,
        },

                LojaErro::ProdutoDesconhecido(id) => write!(f, "o produto {id} não existe"),
                LojaErro::StockInsuficiente {
                    produto,
                    pedido,
                    disponivel,
                } => write!(f, "{produto}: pediste {pedido}, só há {disponivel}"),

Em calculo.rs (com Linha acrescentado ao use crate::modelo):

    /// Cria uma encomenda pendente e desconta o stock. Valida tudo antes de mudar
    /// alguma coisa: se der erro, a loja fica igual. Devolve o id da encomenda.
    pub fn criar_encomenda(
        loja: &mut Loja,
        cliente: u32,
        pedidos: &[(u32, u32)],
        data: &str,
    ) -> Result<u32, LojaErro> {
        if loja.cliente(cliente).is_none() {
            return Err(LojaErro::ClienteDesconhecido(cliente));
        }
        let mut linhas = Vec::new();
        for &(produto_id, quantidade) in pedidos {
            let p = loja
                .produto(produto_id)
                .ok_or(LojaErro::ProdutoDesconhecido(produto_id))?;
            // Soma o que já foi pedido deste produto noutras linhas do mesmo pedido.
            let total_pedido: u32 = pedidos
                .iter()
                .filter(|(id, _)| *id == produto_id)
                .map(|(_, q)| q)
                .sum();
            if total_pedido > p.stock {
                return Err(LojaErro::StockInsuficiente {
                    produto: p.nome.clone(),
                    pedido: total_pedido,
                    disponivel: p.stock,
                });
            }
            linhas.push(Linha {
                produto_id,
                quantidade,
                preco_unitario_cent: p.preco_cent,
            });
        }
        // Tudo validado: agora sim, altera a loja.
        for l in &linhas {
            if let Some(p) = loja.produtos.iter_mut().find(|p| p.id == l.produto_id) {
                p.stock -= l.quantidade;
            }
        }
        let id = loja.encomendas.iter().map(|e| e.id).max().unwrap_or(0) + 1;
        loja.encomendas.push(Encomenda {
            id,
            cliente_id: cliente,
            data: data.to_string(),
            estado: Estado::Pendente,
            linhas,
        });
        Ok(id)
    }

Os testes, no mod tests de calculo.rs:

        fn loja_real() -> Loja {
            let caminho = concat!(env!("CARGO_MANIFEST_DIR"), "/dados/loja.json");
            Loja::carregar(std::path::Path::new(caminho)).unwrap()
        }

        #[test]
        fn nova_encomenda_desconta_o_stock() {
            let mut loja = loja_real();
            let id =
                criar_encomenda(&mut loja, 7, &[(3, 2), (10, 1)], "2025-06-15").unwrap();
            assert_eq!(id, 13);
            assert_eq!(loja.produto(3).unwrap().stock, 8);
            assert_eq!(loja.encomendas.last().unwrap().total_cent(), 2 * 2999 + 650);
        }

        #[test]
        fn stock_insuficiente_nao_altera_nada() {
            let mut loja = loja_real();
            // 6 + 6 Atlas, mas só há 10: o erro vem antes de mexer no stock.
            let r = criar_encomenda(&mut loja, 7, &[(3, 6), (10, 1), (3, 6)], "2025-06-15");
            assert!(matches!(
                r,
                Err(LojaErro::StockInsuficiente { pedido: 12, .. })
            ));
            assert_eq!(loja.produto(3).unwrap().stock, 10);
            assert_eq!(loja.produto(10).unwrap().stock, 200);
            assert_eq!(loja.encomendas.len(), 12);
        }

        #[test]
        fn produto_e_cliente_desconhecidos() {
            let mut loja = loja_real();
            let r = criar_encomenda(&mut loja, 7, &[(99, 1)], "2025-06-15");
            assert!(matches!(r, Err(LojaErro::ProdutoDesconhecido(99))));
            let r = criar_encomenda(&mut loja, 42, &[(1, 1)], "2025-06-15");
            assert!(matches!(r, Err(LojaErro::ClienteDesconhecido(42))));
        }

Em main.rs, a variante (com um `Vec<(u32, u32)>` e um value_parser próprio, a função produto_e_qtd), a função e o braço:

        /// Cria uma encomenda pendente e grava os dados num ficheiro novo
        NovaEncomenda {
            #[arg(long)]
            cliente: u32,
            /// Produto e quantidade, como 3:2 (repete a opção para mais produtos)
            #[arg(long = "produto", required = true, value_parser = produto_e_qtd)]
            produtos: Vec<(u32, u32)>,
            /// Data no formato AAAA-MM-DD
            #[arg(long)]
            data: String,
            /// Ficheiro onde gravar a loja atualizada
            #[arg(long)]
            saida: PathBuf,
        },

    fn produto_e_qtd(texto: &str) -> Result<(u32, u32), String> {
        let (id, qtd) = texto
            .split_once(':')
            .ok_or_else(|| format!("esperava produto:quantidade, recebi {texto}"))?;
        let id = id.parse().map_err(|_| format!("id inválido: {id}"))?;
        let qtd: u32 = qtd
            .parse()
            .map_err(|_| format!("quantidade inválida: {qtd}"))?;
        if qtd == 0 {
            return Err("a quantidade tem de ser pelo menos 1".to_string());
        }
        Ok((id, qtd))
    }

            Comando::NovaEncomenda {
                cliente,
                produtos,
                data,
                saida,
            } => {
                let mut loja = loja;
                let id = calculo::criar_encomenda(&mut loja, cliente, &produtos, &data)?;
                let json = serde_json::to_string_pretty(&loja)?;
                fs::write(&saida, json + "\n").map_err(|fonte| LojaErro::Io {
                    caminho: saida.display().to_string(),
                    fonte,
                })?;
                let e = loja.encomendas.last().expect("acabou de ser criada");
                println!("encomenda {id} criada: {} EUR", euros(e.total_cent()));
                println!("dados gravados em {}", saida.display());
            }

A saída de cargo run -- nova-encomenda --cliente 7 --produto 3:2 --produto 10:1 --data 2025-06-15 --saida loja-nova.json:

    encomenda 13 criada: 66,48 EUR
    dados gravados em loja-nova.json

E as consultas ao ficheiro novo (o stock do Atlas Mundial passou de 10 para 8):

    #13  2025-06-15  Graça Nunes    pendente    66,48 EUR
    1 encomenda, total 66,48 EUR

     id  produto                  categoria     preço  stock
      1  Romance Policial         Livros        12,90     40
      2  Livro de Receitas        Livros        18,50     25
      3  Atlas Mundial            Livros        29,99      8
    3 produtos

Os erros: um pedido de 5 + 4 panelas quando só há 8 (a loja não é gravada) e um --produto sem quantidade:

    erro: Conjunto de Panelas: pediste 9, só há 8

    error: invalid value '3' for '--produto <PRODUTOS>': esperava produto:quantidade, recebi 3

    For more information, try '--help'.

**Critérios:** nenhuma alteração antes de todas as validações (o teste do stock insuficiente prova-o); as linhas repetidas do mesmo produto somam-se; o id é o maior existente mais 1; o ficheiro original nunca é reescrito; os três testes passam e o clippy não se queixa.
