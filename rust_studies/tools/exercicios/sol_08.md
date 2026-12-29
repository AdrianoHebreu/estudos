### Exercício 29

O parâmetro `impl Fn(&Produto) -> bool` aceita qualquer closure que só leia. A segunda closure captura limite por referência (é um `u32`, podia ser cópia) e a terceira captura palavra por referência; por isso as duas variáveis continuam utilizáveis nos println! seguintes.

    struct Produto {
        nome: &'static str,
        preco_cent: u32,
        stock: u32,
    }

    fn filtrar(produtos: &[Produto], criterio: impl Fn(&Produto) -> bool) -> Vec<&str> {
        let mut nomes = Vec::new();
        for p in produtos {
            if criterio(p) {
                nomes.push(p.nome);
            }
        }
        nomes
    }

    fn main() {
        let produtos = [
            Produto {
                nome: "Romance Policial",
                preco_cent: 1290,
                stock: 40,
            },
            Produto {
                nome: "Livro de Receitas",
                preco_cent: 1850,
                stock: 25,
            },
            Produto {
                nome: "Teclado Mecânico",
                preco_cent: 7900,
                stock: 0,
            },
            Produto {
                nome: "Candeeiro de Mesa",
                preco_cent: 2200,
                stock: 15,
            },
            Produto {
                nome: "Caneca de Cerâmica",
                preco_cent: 650,
                stock: 200,
            },
        ];

        let limite = 2000;
        let palavra = String::from("de");

        println!("Sem stock: {:?}", filtrar(&produtos, |p| p.stock == 0));
        println!(
            "Abaixo de {limite}: {:?}",
            filtrar(&produtos, |p| p.preco_cent < limite)
        );
        let com_palavra = filtrar(&produtos, |p| p.nome.split(' ').any(|w| w == palavra));
        println!("Com a palavra {palavra:?}: {com_palavra:?}");
    }

A saída:

    Sem stock: ["Teclado Mecânico"]
    Abaixo de 2000: ["Romance Policial", "Livro de Receitas", "Caneca de Cerâmica"]
    Com a palavra "de": ["Livro de Receitas", "Candeeiro de Mesa", "Caneca de Cerâmica"]

**Critérios:** filtrar recebe a closure com um bound Fn; as closures do limite e da palavra capturam variáveis em vez de terem valores escritos dentro; limite e palavra são usados depois das chamadas (prova de que não foram movidos).

### Exercício 30

Cada pergunta é uma cadeia: filter escolhe, map transforma, e um consumidor (sum, max_by_key, count, collect, fold) dá a resposta. A função total é ela própria uma soma com iteradores, e pode passar-se diretamente a map. A pequena função enc só encurta a criação dos dados.

    #[derive(PartialEq)]
    enum Estado {
        Pendente,
        Enviada,
        Entregue,
        Cancelada,
    }

    struct Encomenda {
        id: u32,
        cliente_id: u32,
        estado: Estado,
        linhas: Vec<(u32, u32)>, // (quantidade, preco_unitario_cent)
    }

    fn total(e: &Encomenda) -> u32 {
        e.linhas.iter().map(|(q, p)| q * p).sum()
    }

    fn enc(id: u32, cliente_id: u32, estado: Estado, linhas: &[(u32, u32)]) -> Encomenda {
        Encomenda {
            id,
            cliente_id,
            estado,
            linhas: linhas.to_vec(),
        }
    }

    fn main() {
        use Estado::*;
        let encomendas = [
            enc(1, 1, Entregue, &[(2, 1290), (1, 1490)]),
            enc(2, 2, Entregue, &[(1, 4990), (1, 1490)]),
            enc(3, 1, Entregue, &[(1, 1850), (4, 650)]),
            enc(4, 3, Cancelada, &[(1, 8990)]),
            enc(5, 4, Entregue, &[(1, 7900), (2, 1490)]),
            enc(6, 2, Enviada, &[(1, 2999), (2, 2200), (1, 1290)]),
            enc(8, 1, Pendente, &[(1, 1290), (2, 1850), (1, 4990)]),
        ];
        let totais: Vec<(u32, u32)> = encomendas.iter().map(|e| (e.id, total(e))).collect();
        println!("Totais: {totais:?}");

        let entregues: u32 = encomendas
            .iter()
            .filter(|e| e.estado == Entregue)
            .map(total)
            .sum();
        println!("Total entregue: {entregues} cêntimos");

        let maior = encomendas
            .iter()
            .filter(|e| e.estado != Cancelada)
            .max_by_key(|e| total(e))
            .map(|e| e.id);
        println!("Maior encomenda não cancelada: {maior:?}");

        let pendentes = encomendas.iter().filter(|e| e.estado == Pendente).count();
        println!("Pendentes: {pendentes}");

        let mut clientes: Vec<u32> = encomendas.iter().map(|e| e.cliente_id).collect();
        clientes.sort();
        clientes.dedup();
        println!("Clientes com encomendas: {clientes:?}");

        let da_ana = encomendas
            .iter()
            .filter(|e| e.cliente_id == 1)
            .fold(0, |acc, e| acc + total(e));
        println!("Total da cliente 1: {da_ana} cêntimos");
    }

A saída:

    Totais: [(1, 4070), (2, 6480), (3, 4450), (4, 8990), (5, 10880), (6, 8689), (8, 9980)]
    Total entregue: 25880 cêntimos
    Maior encomenda não cancelada: Some(5)
    Pendentes: 1
    Clientes com encomendas: [1, 2, 3, 4]
    Total da cliente 1: 18500 cêntimos

**Critérios:** nenhum ciclo for nos cálculos; os totais estão em cêntimos inteiros; a encomenda cancelada fica fora da maior; os clientes saem ordenados e sem repetições (sort e dedup, ou um BTreeSet).

### Exercício 31

O iterador guarda a parte da slice que falta. split_at corta a próxima página sem copiar nada, e o `'a` no Item diz que as páginas vêm da slice original, não do iterador (como no exemplo 04 do módulo 07).

    // Um iterador que devolve páginas (fatias) de uma slice.
    struct Paginas<'a, T> {
        resto: &'a [T],
        tamanho: usize,
    }

    fn paginas<T>(itens: &[T], tamanho: usize) -> Paginas<'_, T> {
        assert!(tamanho > 0, "o tamanho da página tem de ser positivo");
        Paginas {
            resto: itens,
            tamanho,
        }
    }

    impl<'a, T> Iterator for Paginas<'a, T> {
        type Item = &'a [T];

        fn next(&mut self) -> Option<&'a [T]> {
            if self.resto.is_empty() {
                return None;
            }
            let n = self.tamanho.min(self.resto.len());
            let (pagina, resto) = self.resto.split_at(n);
            self.resto = resto;
            Some(pagina)
        }
    }

    fn main() {
        let produtos = [
            "Romance Policial",
            "Livro de Receitas",
            "Atlas Mundial",
            "Auscultadores Bluetooth",
            "Carregador USB-C",
            "Teclado Mecânico",
            "Candeeiro de Mesa",
            "Conjunto de Panelas",
            "Manta de Sofá",
            "Caneca de Cerâmica",
        ];
        for (i, pagina) in paginas(&produtos, 4).enumerate() {
            println!("Página {}: {}", i + 1, pagina.join(", "));
        }
        println!("Número de páginas de 3: {}", paginas(&produtos, 3).count());
    }

    #[cfg(test)]
    mod testes {
        use super::*;

        #[test]
        fn divide_em_paginas_com_resto() {
            let numeros: Vec<u32> = (1..=10).collect();
            let tamanhos: Vec<usize> = paginas(&numeros, 4).map(|p| p.len()).collect();
            assert_eq!(tamanhos, vec![4, 4, 2]);
        }

        #[test]
        fn igual_a_chunks() {
            let numeros: Vec<u32> = (1..=7).collect();
            let nossas: Vec<&[u32]> = paginas(&numeros, 3).collect();
            let da_std: Vec<&[u32]> = numeros.chunks(3).collect();
            assert_eq!(nossas, da_std);
        }

        #[test]
        fn lista_vazia_nao_tem_paginas() {
            let vazia: [u32; 0] = [];
            assert_eq!(paginas(&vazia, 5).next(), None);
        }

        #[test]
        #[should_panic(expected = "tem de ser positivo")]
        fn tamanho_zero_entra_em_panico() {
            paginas(&[1, 2, 3], 0);
        }
    }

A saída de cargo run:

    Página 1: Romance Policial, Livro de Receitas, Atlas Mundial, Auscultadores Bluetooth
    Página 2: Carregador USB-C, Teclado Mecânico, Candeeiro de Mesa, Conjunto de Panelas
    Página 3: Manta de Sofá, Caneca de Cerâmica
    Número de páginas de 3: 4

E a de cargo test --bin ex31:

    running 4 tests
    test testes::divide_em_paginas_com_resto ... ok
    test testes::lista_vazia_nao_tem_paginas ... ok
    test testes::igual_a_chunks ... ok
    test testes::tamanho_zero_entra_em_panico - should panic ... ok

    test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

**Critérios:** Item é `&'a [T]` e nenhuma página é copiada; a última página pode ser mais curta; o resultado coincide com chunks; os quatro testes passam, incluindo o should_panic.

### Exercício 32

Cada regra é uma closure `move`, que leva o seu valor para dentro; como as closures têm tipos diferentes, vivem em `Box<dyn Fn(u32) -> u32>`. compor devolve uma closure que é dona do `Vec` de regras e as aplica com fold. collect para `Option<Vec<_>>` pára no primeiro None.

    type Regra = Box<dyn Fn(u32) -> u32>;

    // Converte uma regra escrita em texto ("desc:10", "menos:500", ...) numa closure.
    fn regra_de_texto(texto: &str) -> Option<Regra> {
        let (nome, valor) = texto.split_once(':')?;
        let valor: u32 = valor.parse().ok()?;
        let regra: Regra = match nome {
            "desc" => Box::new(move |c| c - c * valor / 100),
            "menos" => Box::new(move |c: u32| c.saturating_sub(valor)),
            "iva" => Box::new(move |c| c + c * valor / 100),
            "arred" => Box::new(move |c| c / valor * valor),
            _ => return None,
        };
        Some(regra)
    }

    // Junta várias regras numa só, aplicadas pela ordem dada.
    fn compor(regras: Vec<Regra>) -> impl Fn(u32) -> u32 {
        move |cent| regras.iter().fold(cent, |acc, regra| regra(acc))
    }

    fn main() {
        let config = "desc:10 menos:200 iva:23 arred:10";
        let regras: Option<Vec<Regra>> = config.split(' ').map(regra_de_texto).collect();
        let preco_final = compor(regras.expect("configuração inválida"));

        let precos = [1290, 2999, 7900, 650];
        let finais: Vec<u32> = precos.iter().map(|&p| preco_final(p)).collect();
        println!("{precos:?} -> {finais:?}");

        let outra = "desc:10 dobro:2";
        let invalida: Option<Vec<Regra>> = outra.split(' ').map(regra_de_texto).collect();
        println!(
            "Configuração com regra desconhecida: {}",
            invalida.is_some()
        );

        let total: u32 = precos.iter().map(|&p| preco_final(p)).sum();
        println!("Total com as regras: {total} cêntimos");
    }

A saída:

    [1290, 2999, 7900, 650] -> [1180, 3070, 8490, 470]
    Configuração com regra desconhecida: false
    Total com as regras: 13210 cêntimos

**Critérios:** as quatro regras funcionam e menos não dá overflow (saturating_sub); uma regra desconhecida dá None para a configuração inteira; compor usa fold e devolve `impl Fn(u32) -> u32`; o alias `type Regra` evita o aviso type_complexity do clippy.
