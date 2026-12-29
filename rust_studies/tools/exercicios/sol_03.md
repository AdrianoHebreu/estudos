### Exercício 9

new usa Self e o atalho dos campos (preco_cent, stock). Os métodos que só leem recebem &self; aplicar_desconto recebe &mut self, e por isso as duas variáveis do main são let mut. O desconto multiplica antes de dividir para não perder precisão: 7900 × 75 / 100 = 5925.

    #[derive(Debug)]
    struct Produto {
        nome: String,
        preco_cent: u32,
        stock: u32,
    }

    impl Produto {
        fn new(nome: &str, preco_cent: u32, stock: u32) -> Self {
            Self {
                nome: nome.to_string(),
                preco_cent,
                stock,
            }
        }

        fn preco_euros(&self) -> String {
            format!("{},{:02} EUR", self.preco_cent / 100, self.preco_cent % 100)
        }

        fn em_stock(&self) -> bool {
            self.stock > 0
        }

        fn aplicar_desconto(&mut self, percentagem: u32) {
            self.preco_cent = self.preco_cent * (100 - percentagem) / 100;
        }
    }

    fn main() {
        let mut teclado = Produto::new("Teclado Mecânico", 7900, 0);
        let mut manta = Produto::new("Manta de Sofá", 3450, 20);

        println!(
            "{} a {}, em stock: {}",
            teclado.nome,
            teclado.preco_euros(),
            teclado.em_stock()
        );
        println!(
            "{} a {}, em stock: {}",
            manta.nome,
            manta.preco_euros(),
            manta.em_stock()
        );

        teclado.aplicar_desconto(25);
        manta.aplicar_desconto(10);
        println!(
            "Com desconto: {} e {}",
            teclado.preco_euros(),
            manta.preco_euros()
        );
        println!("{manta:?}");
    }

A saída:

    Teclado Mecânico a 79,00 EUR, em stock: false
    Manta de Sofá a 34,50 EUR, em stock: true
    Com desconto: 59,25 EUR e 31,05 EUR
    Produto { nome: "Manta de Sofá", preco_cent: 3105, stock: 20 }

**Critérios:** new é uma função associada que devolve Self; cada método recebe o tipo certo de self; não há f64; os preços com desconto são 59,25 e 31,05 EUR; o Debug vem do derive.

### Exercício 10

avancar recebe self por valor: consome o estado antigo e devolve o novo, o que combina com a atribuição estado = estado.avancar(). O último braço (outro => outro) devolve o próprio valor para os estados finais. pode_cancelar só lê, por isso recebe &self. No fim, clone() é preciso porque avancar consumiria cancelada antes da comparação.

    #[derive(Debug, Clone, PartialEq)]
    enum Estado {
        Pendente,
        Enviada { transportadora: String },
        Entregue(String),
        Cancelada { motivo: String },
    }

    impl Estado {
        fn avancar(self) -> Estado {
            match self {
                Estado::Pendente => Estado::Enviada {
                    transportadora: String::from("CTT"),
                },
                Estado::Enviada { .. } => Estado::Entregue(String::from("2025-06-10")),
                outro => outro, // Entregue e Cancelada já não mudam
            }
        }

        fn pode_cancelar(&self) -> bool {
            matches!(self, Estado::Pendente | Estado::Enviada { .. })
        }
    }

    fn main() {
        let mut estado = Estado::Pendente;
        for passo in 1..=4 {
            println!(
                "{passo}: {estado:?} (pode cancelar: {})",
                estado.pode_cancelar()
            );
            estado = estado.avancar();
        }

        let cancelada = Estado::Cancelada {
            motivo: String::from("sem stock"),
        };
        if let Estado::Cancelada { motivo } = &cancelada {
            println!("encomenda 4 cancelada: {motivo}");
        }
        println!(
            "continua igual: {}",
            cancelada.clone().avancar() == cancelada
        );
    }

A saída:

    1: Pendente (pode cancelar: true)
    2: Enviada { transportadora: "CTT" } (pode cancelar: true)
    3: Entregue("2025-06-10") (pode cancelar: false)
    4: Entregue("2025-06-10") (pode cancelar: false)
    encomenda 4 cancelada: sem stock
    continua igual: true

**Critérios:** as quatro variantes têm os dados pedidos; avancar recebe self e pode_cancelar recebe &self; pode_cancelar usa matches! com o padrão Pendente | Enviada { .. }; os estados finais não mudam; o motivo é lido com if let.

### Exercício 11

dominio devolve uma `Option<&str>` que aponta para dentro do email guardado no cliente (sem cópias). A cadeia let só chega ao Some quando há email e ele tem @. O segundo match destrutura o cliente: email: Some(_) exige que haja email, cidade fica com uma referência ao campo e .. ignora o nome; a guarda compara a cidade.

    struct Cliente {
        nome: String,
        email: Option<String>,
        cidade: String,
    }

    impl Cliente {
        fn new(nome: &str, email: &str, cidade: &str) -> Self {
            // Um email vazio quer dizer «sem email».
            let email = if email.is_empty() {
                None
            } else {
                Some(email.to_string())
            };
            Self {
                nome: nome.to_string(),
                email,
                cidade: cidade.to_string(),
            }
        }

        fn dominio(&self) -> Option<&str> {
            if let Some(email) = &self.email
                && let Some((_, dominio)) = email.split_once('@')
            {
                Some(dominio)
            } else {
                None
            }
        }
    }

    fn main() {
        let clientes = [
            Cliente::new("Ana Ribeiro", "ana.ribeiro@exemplo.pt", "Lisboa"),
            Cliente::new("Graça Nunes", "graca.nunes@exemplo.pt", "Faro"),
            Cliente::new("Hugo Teixeira", "", "Lisboa"),
            Cliente::new("Diogo Pires", "diogo.pires@exemplo.pt", "Lisboa"),
        ];

        let mut lisboa_com_email = 0;
        for c in &clientes {
            match c.dominio() {
                Some(d) => println!("{} ({}): domínio {d}", c.nome, c.cidade),
                None => println!("{} ({}): sem email", c.nome, c.cidade),
            }
            match c {
                Cliente {
                    email: Some(_),
                    cidade,
                    ..
                } if cidade == "Lisboa" => lisboa_com_email += 1,
                _ => {}
            }
        }
        println!("clientes de Lisboa com email: {lisboa_com_email}");
    }

A saída:

    Ana Ribeiro (Lisboa): domínio exemplo.pt
    Graça Nunes (Faro): domínio exemplo.pt
    Hugo Teixeira (Lisboa): sem email
    Diogo Pires (Lisboa): domínio exemplo.pt
    clientes de Lisboa com email: 2

**Critérios:** email é `Option<String>` e o Hugo fica com None; dominio não usa unwrap nem cria Strings; a contagem usa destruturação com guarda; o resultado é 2 (Ana e Diogo).

### Exercício 12

A ordem dos braços importa: o primeiro que encaixa ganha, por isso a linha vazia vem primeiro. q @ 6.. guarda a quantidade quando é 6 ou mais. O braço dos livros encaixa id @ 1..=3, mas a guarda q >= 3 deixa o livro 1 com 2 unidades seguir para os braços seguintes. A guarda if let chama promocao e só escolhe o braço quando devolve Some, deixando p disponível (guardas if let estáveis desde a 1.95).

    struct Linha {
        produto_id: u32,
        quantidade: u32,
        preco_cent: u32,
    }

    fn promocao(produto_id: u32) -> Option<u32> {
        match produto_id {
            6 => Some(15), // Teclado Mecânico
            _ => None,
        }
    }

    fn desconto(linha: &Linha) -> (u32, String) {
        match (linha.produto_id, linha.quantidade) {
            (_, 0) => (0, String::from("linha vazia")),
            (10, q @ 6..) => (20, format!("{q} canecas: 20%")),
            (id @ 1..=3, q) if q >= 3 => (10, format!("livro {id}, {q} unidades: 10%")),
            (id, _) if let Some(p) = promocao(id) => (p, format!("promoção: {p}%")),
            _ => (0, String::from("sem desconto")),
        }
    }

    fn main() {
        let linhas = [
            Linha {
                produto_id: 1,
                quantidade: 2,
                preco_cent: 1290,
            },
            Linha {
                produto_id: 2,
                quantidade: 3,
                preco_cent: 1850,
            },
            Linha {
                produto_id: 10,
                quantidade: 6,
                preco_cent: 650,
            },
            Linha {
                produto_id: 6,
                quantidade: 1,
                preco_cent: 7900,
            },
            Linha {
                produto_id: 5,
                quantidade: 0,
                preco_cent: 1490,
            },
            Linha {
                produto_id: 4,
                quantidade: 1,
                preco_cent: 4990,
            },
        ];

        let mut total = 0;
        for linha in &linhas {
            let (percentagem, motivo) = desconto(linha);
            let bruto = linha.preco_cent * linha.quantidade;
            let liquido = bruto * (100 - percentagem) / 100;
            total += liquido;
            println!(
                "produto {:>2}: {:>5} -> {:>5}  {motivo}",
                linha.produto_id, bruto, liquido
            );
        }
        println!("total: {},{:02} EUR", total / 100, total % 100);
    }

A saída:

    produto  1:  2580 ->  2580  sem desconto
    produto  2:  5550 ->  4995  livro 2, 3 unidades: 10%
    produto 10:  3900 ->  3120  6 canecas: 20%
    produto  6:  7900 ->  6715  promoção: 15%
    produto  5:     0 ->     0  linha vazia
    produto  4:  4990 ->  4990  sem desconto
    total: 224,00 EUR

**Critérios:** um só match sobre o tuplo; usa @ com intervalo, uma guarda if e uma guarda if let; os braços estão na ordem certa (a linha vazia vem primeiro); os valores são calculados com inteiros; o total é 224,00 EUR.
