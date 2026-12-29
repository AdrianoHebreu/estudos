### Exercício 37

Somar 50 antes de dividir por 100 arredonda ao cêntimo mais próximo. O `assert_ne!(com_iva(1), 1)` falharia: 1 cêntimo com IVA são 1,23 cêntimos, que arredondam para 1. É o tipo de caso de fronteira que os testes servem para descobrir; o teste final regista-o com assert_eq!.

    /// Preço com IVA a 23 %, arredondado ao cêntimo (meio cêntimo arredonda para cima).
    pub fn com_iva(cent: u32) -> u32 {
        (cent * 123 + 50) / 100
    }

    #[cfg(test)]
    mod testes {
        use super::*;

        #[test]
        fn zero_fica_zero() {
            assert_eq!(com_iva(0), 0);
        }

        #[test]
        fn valores_redondos() {
            assert_eq!(com_iva(1000), 1230);
            assert_eq!(com_iva(1290), 1587, "Romance Policial");
        }

        #[test]
        fn meio_centimo_arredonda_para_cima() {
            assert_eq!(com_iva(650), 800); // 799,5 cêntimos
        }

        #[test]
        fn nunca_baixa_o_preco() {
            for cent in [1, 99, 1490, 8990] {
                assert!(com_iva(cent) >= cent, "falhou com {cent}");
            }
            assert_eq!(com_iva(1), 1); // 1,23 cêntimos arredonda para 1
            assert_ne!(com_iva(99), 99);
        }
    }

A saída de cargo test --lib (a ordem pode variar):

    running 4 tests
    test testes::meio_centimo_arredonda_para_cima ... ok
    test testes::nunca_baixa_o_preco ... ok
    test testes::valores_redondos ... ok
    test testes::zero_fica_zero ... ok

    test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

**Critérios:** os testes estão num módulo `#[cfg(test)]` com `use super::*;`; há assert!, assert_eq! (com mensagem) e assert_ne!; o caso de 650 cêntimos dá 800; os quatro testes passam.

### Exercício 38

O doc-test é compilado como um crate externo, por isso começa com `use stock::...`. Os testes de integração também só veem a API pública. assert_matches! precisa de `use std::assert_matches;`. Cargo.toml: só `name = "stock"` e a edição 2024.

src/lib.rs:

    //! Inventário simples: entradas e saídas de stock por id de produto.

    use std::collections::HashMap;
    use std::fmt;

    /// Erros das operações de stock.
    #[derive(Debug, PartialEq)]
    pub enum ErroStock {
        /// Não há unidades suficientes: (id, pedidas, disponíveis).
        Insuficiente(u32, u32, u32),
        /// A quantidade tem de ser positiva.
        QuantidadeZero,
    }

    impl fmt::Display for ErroStock {
        fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
            match self {
                Self::Insuficiente(id, pedidas, ha) => {
                    write!(f, "produto {id}: pedidas {pedidas}, há {ha}")
                }
                Self::QuantidadeZero => write!(f, "a quantidade tem de ser positiva"),
            }
        }
    }

    /// Quantidades em stock por id de produto.
    #[derive(Debug, Default)]
    pub struct Inventario {
        quantidades: HashMap<u32, u32>,
    }

    impl Inventario {
        /// Cria um inventário vazio.
        pub fn new() -> Self {
            Self::default()
        }

        /// Unidades em stock de um produto (0 se nunca entrou).
        pub fn quantidade(&self, id: u32) -> u32 {
            self.quantidades.get(&id).copied().unwrap_or(0)
        }

        /// Regista a entrada de unidades.
        pub fn entrada(&mut self, id: u32, quantidade: u32) {
            *self.quantidades.entry(id).or_insert(0) += quantidade;
        }

        /// Regista uma saída.
        ///
        /// # Errors
        ///
        /// [`ErroStock::QuantidadeZero`] se `quantidade` for 0 e
        /// [`ErroStock::Insuficiente`] se não houver unidades que cheguem.
        ///
        /// ```
        /// use stock::{ErroStock, Inventario};
        ///
        /// let mut inv = Inventario::new();
        /// inv.entrada(6, 2);
        /// assert_eq!(inv.saida(6, 5), Err(ErroStock::Insuficiente(6, 5, 2)));
        /// assert_eq!(inv.quantidade(6), 2); // nada mudou
        /// ```
        pub fn saida(&mut self, id: u32, quantidade: u32) -> Result<(), ErroStock> {
            if quantidade == 0 {
                return Err(ErroStock::QuantidadeZero);
            }
            let disponivel = self.quantidade(id);
            if quantidade > disponivel {
                return Err(ErroStock::Insuficiente(id, quantidade, disponivel));
            }
            self.quantidades.insert(id, disponivel - quantidade);
            Ok(())
        }
    }

tests/inventario.rs:

    use std::assert_matches;
    use stock::{ErroStock, Inventario};

    #[test]
    fn entradas_somam() {
        let mut inv = Inventario::new();
        inv.entrada(10, 150);
        inv.entrada(10, 50);
        assert_eq!(inv.quantidade(10), 200);
        assert_eq!(inv.quantidade(99), 0);
    }

    #[test]
    fn saida_com_stock_suficiente() -> Result<(), ErroStock> {
        let mut inv = Inventario::new();
        inv.entrada(1, 40);
        inv.saida(1, 3)?;
        inv.saida(1, 37)?;
        assert_eq!(inv.quantidade(1), 0);
        Ok(())
    }

    #[test]
    fn erros_de_saida() {
        let mut inv = Inventario::new();
        inv.entrada(8, 8);
        assert_matches!(inv.saida(8, 0), Err(ErroStock::QuantidadeZero));
        assert_matches!(inv.saida(8, 9), Err(ErroStock::Insuficiente(8, 9, d)) if d == 8);
        assert_eq!(
            inv.saida(7, 1).unwrap_err().to_string(),
            "produto 7: pedidas 1, há 0"
        );
    }

A saída de cargo test (sem as linhas Compiling, Running e Doc-tests):

    running 0 tests

    test result: ok. 0 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s


    running 3 tests
    test entradas_somam ... ok
    test erros_de_saida ... ok
    test saida_com_stock_suficiente ... ok

    test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s


    running 1 test
    test src\lib.rs - Inventario::saida (line 55) ... ok

    test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.02s

    all doctests ran in 0.49s; merged doctests compilation took 0.44s

**Critérios:** o HashMap é privado; saida não altera o inventário quando falha; o doc-test passa e aparece na documentação (cargo doc); os três testes de integração passam e usam assert_matches!, ? e a mensagem do Display.

### Exercício 39

Os oito avisos: o return desnecessário, `&Vec<T>` em vez de `&[T]` (três vezes), `soma = soma + *p` em vez de `+=`, o if que devolve true ou false, `len() == 0` em vez de `is_empty()` e o ciclo com índice. Em total, a soma passou a `iter().sum()`; o clone desaparece porque to_uppercase só precisa de `&str`.

    // Versão corrigida: passa em cargo clippy -- -D warnings.

    fn total(precos: &[u32]) -> u32 {
        precos.iter().sum()
    }

    fn tem_produtos(precos: &[u32]) -> bool {
        !precos.is_empty()
    }

    fn nomes_em_maiusculas(nomes: &[String]) -> Vec<String> {
        nomes.iter().map(|n| n.to_uppercase()).collect()
    }

    fn tabela(precos: &[u32]) -> String {
        let mut s = String::new();
        // O índice faz parte do resultado, por isso o ciclo com índice fica.
        #[expect(clippy::needless_range_loop, reason = "a posição aparece na tabela")]
        for i in 0..precos.len() {
            s.push_str(&format!("{}. {}\n", i + 1, precos[i]));
        }
        s
    }

    fn main() {
        let precos = vec![1290, 1850, 2999];
        let nomes = vec![String::from("Atlas Mundial"), String::from("Manta de Sofá")];
        println!("Total: {}", total(&precos));
        println!("Tem produtos? {}", tem_produtos(&precos));
        println!("{:?}", nomes_em_maiusculas(&nomes));
        print!("{}", tabela(&precos));
    }

A saída de cargo run:

    Total: 6139
    Tem produtos? true
    ["ATLAS MUNDIAL", "MANTA DE SOFÁ"]
    1. 1290
    2. 1850
    3. 2999

**Critérios:** cargo clippy -- -D warnings não mostra nada; as funções recebem slices; o único `#[expect]` tem reason e está no ciclo de tabela; a saída não mudou.

### Exercício 40

As três funções são a mesma cadeia filter e count, só muda a procura: `contains` num Vec percorre-o todo (tempo proporcional ao tamanho), `binary_search` divide ao meio a cada passo e o HashSet calcula o hash e vai direto. O assert_eq! no main garante que se compara o mesmo trabalho, e o black_box impede o compilador de apagar os cálculos.

    use std::collections::HashSet;
    use std::hint::black_box;
    use std::time::{Duration, Instant};

    // Três formas de contar quantos pedidos existem no catálogo de ids.
    fn contar_vec(catalogo: &[u32], pedidos: &[u32]) -> usize {
        pedidos.iter().filter(|id| catalogo.contains(id)).count()
    }

    fn contar_ordenado(ordenado: &[u32], pedidos: &[u32]) -> usize {
        pedidos
            .iter()
            .filter(|id| ordenado.binary_search(id).is_ok())
            .count()
    }

    fn contar_hashset(conjunto: &HashSet<u32>, pedidos: &[u32]) -> usize {
        pedidos.iter().filter(|id| conjunto.contains(id)).count()
    }

    fn medir(nome: &str, repeticoes: u32, mut f: impl FnMut() -> usize) -> Duration {
        black_box(f()); // aquecimento
        let inicio = Instant::now();
        for _ in 0..repeticoes {
            black_box(f());
        }
        let media = inicio.elapsed() / repeticoes;
        println!("{nome:<18} {media:>10.2?}");
        media
    }

    fn main() {
        // Catálogo com 20 000 ids pares, desordenado; 5 000 pedidos (metade existe).
        let catalogo: Vec<u32> = (0..20_000).rev().map(|i| i * 2).collect();
        let mut ordenado = catalogo.clone();
        ordenado.sort_unstable();
        let conjunto: HashSet<u32> = catalogo.iter().copied().collect();
        let pedidos: Vec<u32> = (0..5_000).map(|i| i * 7 % 40_000).collect();

        let n = contar_vec(&catalogo, &pedidos);
        assert_eq!(n, contar_ordenado(&ordenado, &pedidos));
        assert_eq!(n, contar_hashset(&conjunto, &pedidos));
        println!("Pedidos encontrados: {n} de {}", pedidos.len());

        let t_vec = medir("Vec::contains", 20, || contar_vec(&catalogo, &pedidos));
        let t_bin = medir("binary_search", 20, || contar_ordenado(&ordenado, &pedidos));
        let t_set = medir("HashSet::contains", 20, || {
            contar_hashset(&conjunto, &pedidos)
        });
        let mais_rapido = t_bin.min(t_set);
        println!(
            "Vec / melhor: {:.0}x",
            t_vec.as_secs_f64() / mais_rapido.as_secs_f64()
        );
    }

    #[cfg(test)]
    mod testes {
        use super::*;

        #[test]
        fn as_tres_formas_concordam() {
            let catalogo = vec![10, 4, 8, 2];
            let mut ordenado = catalogo.clone();
            ordenado.sort_unstable();
            let conjunto: HashSet<u32> = catalogo.iter().copied().collect();
            let pedidos = [2, 3, 8, 8, 11];
            assert_eq!(contar_vec(&catalogo, &pedidos), 3);
            assert_eq!(contar_ordenado(&ordenado, &pedidos), 3);
            assert_eq!(contar_hashset(&conjunto, &pedidos), 3);
        }

        #[test]
        fn sem_pedidos_da_zero() {
            assert_eq!(contar_vec(&[1, 2], &[]), 0);
        }
    }

A saída de cargo run --release numa execução:

    Pedidos encontrados: 2500 de 5000
    Vec::contains          7.56ms
    binary_search         54.66µs
    HashSet::contains     41.82µs
    Vec / melhor: 181x

E a de cargo test:

    running 2 tests
    test testes::as_tres_formas_concordam ... ok
    test testes::sem_pedidos_da_zero ... ok

    test result: ok. 2 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

**Critérios:** as três funções dão o mesmo resultado (verificado no main e nos testes); a medição tem aquecimento, repetições, média e black_box; os tempos são medidos em release; o Vec é a mais lenta por uma ordem de grandeza ou mais.
