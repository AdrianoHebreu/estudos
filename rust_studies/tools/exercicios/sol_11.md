### Exercício 41

O campo recursivo fica numa `Box`, que tem sempre o tamanho de um ponteiro, por isso o enum tem tamanho conhecido. As três funções seguem a mesma forma: o caso Vazio para a recursão e o caso Item trata o primeiro elemento e chama-se a si próprio com o resto.

    enum Cesto {
        Vazio,
        Item(&'static str, u32, Box<Cesto>),
    }

    fn total(c: &Cesto) -> u32 {
        match c {
            Cesto::Vazio => 0,
            Cesto::Item(_, preco, resto) => preco + total(resto),
        }
    }

    fn contar(c: &Cesto) -> usize {
        match c {
            Cesto::Vazio => 0,
            Cesto::Item(_, _, resto) => 1 + contar(resto),
        }
    }

    fn listar(c: &Cesto) {
        if let Cesto::Item(nome, preco, resto) = c {
            println!("- {nome:<20} {preco:>5}");
            listar(resto);
        }
    }

    fn main() {
        let cesto = Cesto::Item(
            "Romance Policial",
            1290,
            Box::new(Cesto::Item(
                "Carregador USB-C",
                1490,
                Box::new(Cesto::Item(
                    "Caneca de Cerâmica",
                    650,
                    Box::new(Cesto::Vazio),
                )),
            )),
        );
        listar(&cesto);
        let t = total(&cesto);
        println!("Itens: {}", contar(&cesto));
        println!("Total: {t} cêntimos ({},{:02} EUR)", t / 100, t % 100);
    }

A saída:

    - Romance Policial      1290
    - Carregador USB-C      1490
    - Caneca de Cerâmica     650
    Itens: 3
    Total: 3430 cêntimos (34,30 EUR)

**Critérios:** o enum usa `Box<Cesto>` no campo recursivo; total e contar são recursivas e recebem `&Cesto` (não consomem o cesto); o total é 3430 e aparece em euros com duas casas; sem avisos do clippy.

### Exercício 42

Cada dispositivo guarda um `Rc::clone` do mesmo carrinho. Como adicionar só recebe &self, a alteração passa pela `RefCell` com borrow_mut, que dura só até ao fim da instrução.

    use std::cell::RefCell;
    use std::rc::Rc;

    type Carrinho = Rc<RefCell<Vec<(String, u32)>>>;

    struct Dispositivo {
        nome: &'static str,
        carrinho: Carrinho,
    }

    impl Dispositivo {
        fn adicionar(&self, produto: &str, preco_cent: u32) {
            self.carrinho
                .borrow_mut()
                .push((produto.to_string(), preco_cent));
            println!("{} adicionou {produto}", self.nome);
        }
    }

    fn total(carrinho: &Carrinho) -> u32 {
        carrinho.borrow().iter().map(|(_, preco)| preco).sum()
    }

    fn main() {
        let carrinho: Carrinho = Rc::new(RefCell::new(Vec::new()));
        let telemovel = Dispositivo {
            nome: "telemóvel",
            carrinho: Rc::clone(&carrinho),
        };
        let computador = Dispositivo {
            nome: "computador",
            carrinho: Rc::clone(&carrinho),
        };

        telemovel.adicionar("Manta de Sofá", 3450);
        computador.adicionar("Candeeiro de Mesa", 2200);
        telemovel.adicionar("Caneca de Cerâmica", 650);

        println!("Donos do carrinho: {}", Rc::strong_count(&carrinho));
        println!("Itens: {}", carrinho.borrow().len());
        println!("Total: {} cêntimos", total(&carrinho));

        drop(telemovel);
        println!(
            "Depois de fechar o telemóvel: {}",
            Rc::strong_count(&carrinho)
        );
        computador.adicionar("Romance Policial", 1290);
        println!("Total: {} cêntimos", total(&carrinho));
    }

A saída:

    telemóvel adicionou Manta de Sofá
    computador adicionou Candeeiro de Mesa
    telemóvel adicionou Caneca de Cerâmica
    Donos do carrinho: 3
    Itens: 3
    Total: 6300 cêntimos
    Depois de fechar o telemóvel: 2
    computador adicionou Romance Policial
    Total: 7590 cêntimos

**Critérios:** usa `Rc<RefCell<...>>` e Rc::clone (não clona o vetor); adicionar recebe &self; o número de donos passa de 3 para 2 depois do drop; os empréstimos da `RefCell` são curtos (nenhum pânico); total final 7590.

### Exercício 43

Se o nome já cabe, devolve-se a referência que entrou, sem alocar. Só no outro caso se cria uma `String`, com chars().take(max - 1), que corta por caracteres e nunca a meio de um carácter UTF-8.

    use std::borrow::Cow;

    /// Encurta o nome para no máximo `max` caracteres, acabando em "…".
    /// Só cria uma String nova quando o nome é demasiado comprido.
    fn nome_curto(nome: &str, max: usize) -> Cow<'_, str> {
        if nome.chars().count() <= max {
            return Cow::Borrowed(nome);
        }
        let mut curto: String = nome.chars().take(max - 1).collect();
        curto.push('…');
        Cow::Owned(curto)
    }

    fn main() {
        let nomes = [
            "Atlas Mundial",
            "Auscultadores Bluetooth",
            "Teclado Mecânico",
        ];
        for nome in nomes {
            println!("{:<24} -> {}", nome, nome_curto(nome, 14));
        }
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        #[test]
        fn nome_curto_fica_emprestado() {
            let r = nome_curto("Atlas Mundial", 15);
            assert!(matches!(r, Cow::Borrowed("Atlas Mundial")));
        }

        #[test]
        fn nome_comprido_e_cortado() {
            let r = nome_curto("Auscultadores Bluetooth", 12);
            assert_eq!(r, "Auscultador…");
            assert!(matches!(r, Cow::Owned(_)));
        }

        #[test]
        fn conta_caracteres_e_nao_bytes() {
            assert_eq!(nome_curto("Teclado Mecânico", 16), "Teclado Mecânico");
            assert_eq!(nome_curto("Teclado Mecânico", 12).chars().count(), 12);
        }
    }

A saída de cargo run:

    Atlas Mundial            -> Atlas Mundial
    Auscultadores Bluetooth  -> Auscultadores…
    Teclado Mecânico         -> Teclado Mecân…

E a de cargo test:

    running 3 tests
    test tests::conta_caracteres_e_nao_bytes ... ok
    test tests::nome_comprido_e_cortado ... ok
    test tests::nome_curto_fica_emprestado ... ok
    test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out

**Critérios:** devolve `Cow::Borrowed` quando não corta e `Cow::Owned` quando corta; conta caracteres (o «â» de Mecânico não parte o programa); os três testes passam.

### Exercício 44

As filhas são donas (`Rc`) e o pai é uma referência fraca (`Weak`), por isso não há ciclos. As contagens da Loja mostram um dono forte (a variável) e dois fracos (os pais de Casa e Livros). Ao largar a Loja, Casa e Livros ficam sem donos e são largadas; a Cozinha continua viva (a variável), mas o seu pai já não existe, por isso o caminho passa a ser só «Cozinha».

    use std::cell::RefCell;
    use std::rc::{Rc, Weak};

    struct Categoria {
        nome: &'static str,
        pai: RefCell<Weak<Categoria>>,
        filhas: RefCell<Vec<Rc<Categoria>>>,
    }

    impl Categoria {
        fn nova(nome: &'static str, pai: Option<&Rc<Categoria>>) -> Rc<Categoria> {
            let c = Rc::new(Categoria {
                nome,
                pai: RefCell::new(Weak::new()),
                filhas: RefCell::new(Vec::new()),
            });
            if let Some(pai) = pai {
                *c.pai.borrow_mut() = Rc::downgrade(pai);
                pai.filhas.borrow_mut().push(Rc::clone(&c));
            }
            c
        }

        fn caminho(&self) -> String {
            match self.pai.borrow().upgrade() {
                Some(pai) => format!("{} > {}", pai.caminho(), self.nome),
                None => self.nome.to_string(),
            }
        }

        fn profundidade(&self) -> usize {
            match self.pai.borrow().upgrade() {
                Some(pai) => 1 + pai.profundidade(),
                None => 0,
            }
        }
    }

    impl Drop for Categoria {
        fn drop(&mut self) {
            println!("largada: {}", self.nome);
        }
    }

    fn main() {
        let loja = Categoria::nova("Loja", None);
        let cozinha = {
            let casa = Categoria::nova("Casa", Some(&loja));
            let _livros = Categoria::nova("Livros", Some(&loja));
            Categoria::nova("Cozinha", Some(&casa))
        };

        println!(
            "{} (profundidade {})",
            cozinha.caminho(),
            cozinha.profundidade()
        );
        let nomes: Vec<_> = loja.filhas.borrow().iter().map(|c| c.nome).collect();
        println!("filhas de Loja: {nomes:?}");
        println!(
            "Loja: strong = {}, weak = {}",
            Rc::strong_count(&loja),
            Rc::weak_count(&loja)
        );

        drop(loja);
        println!("depois de largar Loja: {}", cozinha.caminho());
        println!("fim do main");
    }

A saída:

    Loja > Casa > Cozinha (profundidade 2)
    filhas de Loja: ["Casa", "Livros"]
    Loja: strong = 1, weak = 2
    largada: Loja
    largada: Casa
    largada: Livros
    depois de largar Loja: Cozinha
    fim do main
    largada: Cozinha

**Critérios:** o pai é `Weak` e as filhas são `Rc`; caminho e profundidade usam upgrade e tratam o None; strong = 1 e weak = 2 na Loja; as quatro mensagens «largada» aparecem, a da Cozinha depois de «fim do main».
