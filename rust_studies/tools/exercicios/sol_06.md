### Exercício 21

O bound PartialOrd dá a comparação e o Copy deixa copiar o valor para fora da slice (`*lista.first()?` e o padrão `&item` no for). Sem Copy terias de devolver `Option<&T>` ou pedir Clone.

    fn menor<T: PartialOrd + Copy>(lista: &[T]) -> Option<T> {
        let mut menor = *lista.first()?;
        for &item in lista {
            if item < menor {
                menor = item;
            }
        }
        Some(menor)
    }

    fn main() {
        let precos = [1290, 650, 2999, 7900];
        let iniciais = ['R', 'A', 'C'];
        let cidades = ["Lisboa", "Porto", "Braga", "Faro"];
        let vazia: [u32; 0] = [];

        println!("Preço mais baixo: {:?}", menor(&precos));
        println!("Menor inicial: {:?}", menor(&iniciais));
        println!("Primeira cidade: {:?}", menor(&cidades));
        println!("Lista vazia: {:?}", menor(&vazia));
    }

A saída:

    Preço mais baixo: Some(650)
    Menor inicial: Some('A')
    Primeira cidade: Some("Braga")
    Lista vazia: None

**Critérios:** uma só função genérica serve para os três tipos; os bounds são só PartialOrd e Copy; a lista vazia dá None sem pânico (nada de `lista[0]`).

### Exercício 22

O método por omissão usa o método obrigatório, por isso cada tipo só escreve `preco_cent`. A versão genérica é monomorfizada (uma cópia por tipo); a versão com `dyn` aceita tipos misturados e chama os métodos pela vtable.

    trait Preco {
        fn preco_cent(&self) -> u32;

        fn em_euros(&self) -> String {
            let c = self.preco_cent();
            format!("{},{:02} EUR", c / 100, c % 100)
        }
    }

    struct Produto {
        nome: String,
        preco_cent: u32,
    }

    struct Portes {
        peso_kg: u32,
    }

    impl Preco for Produto {
        fn preco_cent(&self) -> u32 {
            self.preco_cent
        }
    }

    impl Preco for Portes {
        fn preco_cent(&self) -> u32 {
            399 + 100 * self.peso_kg
        }
    }

    // Versão genérica: todos os itens têm o mesmo tipo T.
    fn total<T: Preco>(itens: &[T]) -> u32 {
        let mut soma = 0;
        for item in itens {
            soma += item.preco_cent();
        }
        soma
    }

    // Versão dinâmica: tipos diferentes na mesma lista.
    fn total_misto(itens: &[Box<dyn Preco>]) -> u32 {
        let mut soma = 0;
        for item in itens {
            soma += item.preco_cent();
        }
        soma
    }

    fn main() {
        let livros = [
            Produto {
                nome: String::from("Romance Policial"),
                preco_cent: 1290,
            },
            Produto {
                nome: String::from("Atlas Mundial"),
                preco_cent: 2999,
            },
        ];
        for livro in &livros {
            println!("{}: {}", livro.nome, livro.em_euros());
        }
        println!("Total dos livros: {} cêntimos", total(&livros));

        let carrinho: Vec<Box<dyn Preco>> = vec![
            Box::new(Produto {
                nome: String::from("Caneca de Cerâmica"),
                preco_cent: 650,
            }),
            Box::new(Portes { peso_kg: 2 }),
        ];
        println!("Portes de 2 kg: {}", Portes { peso_kg: 2 }.em_euros());
        println!("Total do carrinho: {} cêntimos", total_misto(&carrinho));
    }

A saída:

    Romance Policial: 12,90 EUR
    Atlas Mundial: 29,99 EUR
    Total dos livros: 4289 cêntimos
    Portes de 2 kg: 5,99 EUR
    Total do carrinho: 1249 cêntimos

**Critérios:** em_euros está escrito uma só vez, no trait; `total` é genérica com o bound `T: Preco`; `total_misto` recebe `&[Box<dyn Preco>]` com tipos diferentes; os valores são inteiros em cêntimos.

### Exercício 23

Os derives dão a comparação, a cópia e o valor por omissão (`Cent(0)`). Add e Mul têm o tipo associado Output. Os testes ficam no mesmo ficheiro, num módulo que só é compilado por cargo test.

    use std::fmt;
    use std::ops::{Add, Mul};

    #[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Default)]
    struct Cent(u32);

    impl Add for Cent {
        type Output = Cent;

        fn add(self, outro: Cent) -> Cent {
            Cent(self.0 + outro.0)
        }
    }

    impl Mul<u32> for Cent {
        type Output = Cent;

        fn mul(self, quantidade: u32) -> Cent {
            Cent(self.0 * quantidade)
        }
    }

    impl fmt::Display for Cent {
        fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
            write!(f, "{},{:02} EUR", self.0 / 100, self.0 % 100)
        }
    }

    fn main() {
        // Encomenda 6: 1 x Atlas Mundial, 2 x Candeeiro de Mesa, 1 x Romance Policial.
        let linhas = [(Cent(2999), 1), (Cent(2200), 2), (Cent(1290), 1)];
        let mut total = Cent::default();
        for (preco, quantidade) in linhas {
            total = total + preco * quantidade;
        }
        println!("Total da encomenda 6: {total}");
        println!("Acima de 50 EUR? {}", total > Cent(5000));
    }

    #[cfg(test)]
    mod testes {
        use super::*;

        #[test]
        fn soma_e_multiplica() {
            assert_eq!(Cent(1290) * 2 + Cent(1490), Cent(4070));
        }

        #[test]
        fn mostra_em_euros() {
            assert_eq!(Cent(4070).to_string(), "40,70 EUR");
            assert_eq!(Cent(5).to_string(), "0,05 EUR");
        }

        #[test]
        fn compara() {
            assert!(Cent(650) < Cent(1290));
            assert_eq!(Cent::default(), Cent(0));
        }
    }

A saída de cargo run:

    Total da encomenda 6: 86,89 EUR
    Acima de 50 EUR? true

E a de cargo test (aqui com --bin ex23, porque a solução está em src/bin/ex23.rs; num projeto teu basta cargo test):

    running 3 tests
    test testes::compara ... ok
    test testes::mostra_em_euros ... ok
    test testes::soma_e_multiplica ... ok

    test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

**Critérios:** `Cent * u32` e `Cent + Cent` compilam e dão o valor certo; o Display escreve sempre dois dígitos nos cêntimos (0,05); os três testes passam; o clippy não dá avisos.

### Exercício 24

O impl dos métodos tem o bound `T: Identificavel`; o impl de Display tem um bound mais forte, `T: Identificavel + fmt::Display`, por isso um catálogo de um tipo sem Display continua a funcionar, só não se pode imprimir. O BTreeMap faz a procura pelo id e mantém a ordem.

    use std::collections::BTreeMap;
    use std::fmt;

    trait Identificavel {
        fn id(&self) -> u32;
    }

    // BTreeMap: procura pelo id e mantém os itens ordenados por id.
    struct Catalogo<T> {
        itens: BTreeMap<u32, T>,
    }

    impl<T: Identificavel> Catalogo<T> {
        fn new() -> Self {
            Catalogo {
                itens: BTreeMap::new(),
            }
        }

        fn adicionar(&mut self, item: T) -> Result<(), String> {
            let id = item.id();
            if self.itens.contains_key(&id) {
                return Err(format!("o id {id} já existe"));
            }
            self.itens.insert(id, item);
            Ok(())
        }

        fn procurar(&self, id: u32) -> Option<&T> {
            self.itens.get(&id)
        }
    }

    // Display para o catálogo só quando T também é Display.
    impl<T: Identificavel + fmt::Display> fmt::Display for Catalogo<T> {
        fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
            for (id, item) in &self.itens {
                writeln!(f, "#{id} {item}")?;
            }
            Ok(())
        }
    }

    struct Produto {
        id: u32,
        nome: String,
        preco_cent: u32,
    }

    struct Cliente {
        id: u32,
        nome: String,
        email: Option<String>,
    }

    impl Identificavel for Produto {
        fn id(&self) -> u32 {
            self.id
        }
    }

    impl Identificavel for Cliente {
        fn id(&self) -> u32 {
            self.id
        }
    }

    impl fmt::Display for Produto {
        fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
            let c = self.preco_cent;
            write!(f, "{} ({},{:02} EUR)", self.nome, c / 100, c % 100)
        }
    }

    impl fmt::Display for Cliente {
        fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
            match &self.email {
                Some(email) => write!(f, "{} <{email}>", self.nome),
                None => write!(f, "{} (sem email)", self.nome),
            }
        }
    }

    fn produto(id: u32, nome: &str, preco_cent: u32) -> Produto {
        Produto {
            id,
            nome: nome.to_string(),
            preco_cent,
        }
    }

    fn main() {
        let mut produtos = Catalogo::new();
        produtos
            .adicionar(produto(1, "Romance Policial", 1290))
            .unwrap();
        produtos
            .adicionar(produto(5, "Carregador USB-C", 1490))
            .unwrap();
        println!("{:?}", produtos.adicionar(produto(5, "Repetido", 100)));
        print!("{produtos}");

        let mut clientes = Catalogo::new();
        clientes
            .adicionar(Cliente {
                id: 1,
                nome: String::from("Ana Ribeiro"),
                email: Some(String::from("ana.ribeiro@exemplo.pt")),
            })
            .unwrap();
        clientes
            .adicionar(Cliente {
                id: 8,
                nome: String::from("Hugo Teixeira"),
                email: None,
            })
            .unwrap();
        print!("{clientes}");

        match clientes.procurar(8) {
            Some(c) => println!("Encontrado: {c}"),
            None => println!("Não existe"),
        }
        println!("Cliente 3 existe? {}", clientes.procurar(3).is_some());
    }

A saída:

    Err("o id 5 já existe")
    #1 Romance Policial (12,90 EUR)
    #5 Carregador USB-C (14,90 EUR)
    #1 Ana Ribeiro <ana.ribeiro@exemplo.pt>
    #8 Hugo Teixeira (sem email)
    Encontrado: Hugo Teixeira (sem email)
    Cliente 3 existe? false

**Critérios:** Catalogo é uma só struct genérica usada com dois tipos; o id repetido dá `Err` sem alterar o catálogo; Display só existe quando T é Display; o cliente sem email aparece como (sem email).
