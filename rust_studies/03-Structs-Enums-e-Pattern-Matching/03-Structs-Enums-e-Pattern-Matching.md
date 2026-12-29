# 03 Structs, enums e pattern matching

Até aqui usaste tipos que já vinham com a linguagem. Neste módulo crias os teus: **structs** (um produto com nome, preço e stock), **enums** (o estado de uma encomenda, que pode ser uma de várias coisas) e o `Option`, que substitui o null. Vais escrever métodos com impl e usar o match a fundo, com padrões de todos os tipos. Precisas dos módulos 01 e 02 (os métodos recebem self por valor ou por referência). Os cinco exemplos estão na pasta exemplos/.

## Structs com nome, tuplo e unitárias

Uma struct junta vários valores com nome num tipo novo, como um objeto de JavaScript com forma fixa ou uma dataclass de Python. Excerto do exemplo 01-structs:

    #[derive(Debug, Clone, PartialEq)]
    struct Produto {
        id: u32,
        nome: String,
        preco_cent: u32,
        stock: u32,
    }

    fn main() {
        let nome = String::from("Atlas Mundial");
        let atlas = Produto {
            id: 3,
            nome, // atalho: o campo `nome` recebe a variável `nome`
            preco_cent: 2999,
            stock: 10,
        };
        let atlas_promo = Produto {
            preco_cent: 2499,
            ..atlas.clone()
        };
        println!("iguais? {}", atlas == atlas_promo);
        println!("{atlas_promo:?}");

A saída inclui:

    iguais? false
    Produto { id: 3, nome: "Atlas Mundial", preco_cent: 2499, stock: 10 }

- Crias um valor dando todos os campos (faltar um é o erro E0063). Quando a variável tem o nome do campo, basta escrevê-lo uma vez, e ..atlas.clone() preenche os campos em falta a partir de outro valor.
- `#[derive(...)]` pede ao compilador que escreva implementações de traits: Debug permite {:?} e {:#?} (este em várias linhas), Clone dá o método clone e PartialEq dá == e !=. Os traits têm o módulo 06.
- O exemplo define também struct Cent(u32);, uma **struct tuplo**: campos sem nome, acedidos com .0. Serve para criar um tipo novo à volta de outro (newtype): uma função que recebe `Cent` não aceita um u32 qualquer por engano. Uma **struct unitária** (struct SemDesconto;) não tem campos e serve de marcador.

## Métodos e funções associadas

Os métodos escrevem-se num bloco impl. O primeiro parâmetro diz o que o método faz ao valor: &self só lê, &mut self altera e self consome (é o ownership do módulo 02). Uma função sem self, como new, é uma **função associada** e chama-se com Produto::new. Excerto do exemplo 02-metodos:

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
        fn vender(&mut self, quantidade: u32) -> bool {
            if quantidade > self.stock {
                return false;
            }
            self.stock -= quantidade;
            true
        }
        fn into_nome(self) -> String {
            self.nome
        }
    }

Com let mut panelas = Produto::new("Conjunto de Panelas", 8990, 8), a saída é:

    Conjunto de Panelas a 89,90 EUR
    vender 3: true
    vender 9: false
    stock: 5
    só resta o nome: Conjunto de Panelas

- Self é um nome curto para o tipo do impl. new não é palavra reservada: é a convenção para o construtor. panelas.vender(3) é açúcar para Produto::vender(&mut panelas, 3): o Rust empresta sozinho, e por isso panelas tem de ser let mut.
- Depois de panelas.into_nome(), panelas foi movida para dentro do método e já não pode ser usada. Os métodos into_ seguem esta convenção.

## Enums com dados

Um enum é um tipo que é **uma de várias variantes**. Ao contrário dos enums de TypeScript, cada variante pode levar dados diferentes. O estado de uma encomenda é o caso natural. Excerto do exemplo 03-enums:

    enum Estado {
        Pendente,
        Enviada { transportadora: String },
        Entregue(String), // data da entrega
        Cancelada,
    }

    impl Estado {
        fn descricao(&self) -> String {
            match self {
                Self::Pendente => String::from("à espera de pagamento"),
                Self::Enviada { transportadora } => format!("enviada por {transportadora}"),
                Self::Entregue(data) => format!("entregue a {data}"),
                Self::Cancelada => String::from("cancelada"),
            }
        }
    }

Para cada estado, o exemplo escreve o formato Debug e a descrição:

    Entregue("2025-01-12")                        entregue a 2025-01-12
    Enviada { transportadora: "CTT" }             enviada por CTT
    Pendente                                      à espera de pagamento
    Cancelada                                     cancelada

Uma variante pode não ter dados (Pendente), ter campos com nome (Enviada) ou campos sem nome (Entregue). Assim, um estado inválido nem se consegue escrever: uma encomenda pendente não tem transportadora, porque essa variante não tem esse campo.

O match tem de cobrir **todas** as variantes. Esquece Cancelada e o programa não compila:

    error[E0004]: non-exhaustive patterns: `&Estado::Cancelada` not covered
      --> src\main.rs:9:11
       |
     9 |     match estado {
       |           ^^^^^^ pattern `&Estado::Cancelada` not covered

Quando acrescentas uma variante a um enum, o compilador aponta todos os match que têm de a tratar; por isso, evita o _ em enums teus.

## Option em vez de null

O Rust não tem null. Um valor que pode faltar tem o tipo `Option<T>`, um enum da biblioteca padrão com duas variantes: Some(valor) e None. No exemplo 03, a struct Cliente tem o campo email: Option<String>, porque o cliente 8 da loja, Hugo Teixeira, não tem email:

    for c in &clientes {
        match &c.email {
            Some(email) => println!("{}: {email}", c.nome),
            None => println!("{}: sem email, contactar por carta", c.nome),
        }

A saída:

    Ana Ribeiro: ana.ribeiro@exemplo.pt
    Hugo Teixeira: sem email, contactar por carta
    1 de 2 clientes têm email

Um `Option<String>` não é uma `String`: não consegues chamar len() sem antes tratar o caso None. É isso que acaba com os erros «undefined is not a function» e NullPointerException: o compilador obriga-te a decidir o que fazer quando o valor falta. Métodos úteis: is_some(), is_none(), unwrap_or(valor) e, no módulo 05, ok_or e o operador ?.

## Padrões

Os braços de um match aceitam muito mais do que valores. Excerto do exemplo 04-padroes:

    match produto_id {
        1..=3 => String::from("Livros"),
        id @ 4..=6 => format!("Eletrónica (produto {id})"),
        7..=10 => String::from("Casa"),
        outro => format!("produto {outro} desconhecido"),
    }

    match linha {
        Linha { quantidade: 0, .. } => String::from("linha vazia"),
        Linha {
            produto_id: 10,
            quantidade: q,
        } if *q >= 5 => format!("{q} canecas: desconto de quantidade"),
        Linha {
            produto_id,
            quantidade,
        } => format!("{quantidade} x produto {produto_id}"),
    }

Parte da saída:

    id 5: Eletrónica (produto 5)
    id 42: produto 42 desconhecido
    6 canecas: desconto de quantidade
    2 x produto 10

- Um literal encaixa um valor exato; 1..=3 encaixa um intervalo inclusive; id @ 4..=6 encaixa o intervalo e guarda o valor em id; um nome solto (outro) encaixa tudo e guarda o valor. Os padrões também destruturam structs, tuplos e enums: Linha { produto_id, quantidade } tira os dois campos para variáveis. .. ignora os campos restantes e _ ignora um valor.
- Uma **guarda** (if depois do padrão) junta uma condição. Usa `*q` porque linha é uma referência e q fica uma `&u32`.
- Dois padrões partilham um braço com a barra vertical: o exemplo termina com um match sobre um tuplo em que (0, y) e (y, 0) estão no mesmo braço.

## if let, while let, matches! e guardas if let

Quando só interessa um caso, o match é comprido demais. Excerto do exemplo 05-if-let-while-let:

    if let Some(e) = email {
        println!("enviar fatura para {e}");
    }

    let mut fila = vec!["encomenda 9", "encomenda 8", "encomenda 12"];
    while let Some(proxima) = fila.pop() {
        println!("a preparar {proxima}");
    }

    for e in &estados {
        if matches!(e, Estado::Pendente | Estado::Enviada { .. }) {
            por_entregar += 1;
        }
    }

    match e {
        Estado::Entregue(d) if let Some((ano, resto)) = d.split_once('-') => {
            println!("entregue no ano {ano} (mês e dia {resto})")
        }
        Estado::Enviada { transportadora: t } => println!("a caminho, pela {t}"),
        outro => println!("ainda não entregue: {outro:?}"),
    }

Parte da saída:

    a preparar encomenda 12
    por entregar: 2
    entregue no ano 2025 (mês e dia 03-07)

- if let executa o bloco só se o padrão encaixar (aceita else). while let repete enquanto encaixar: pop() devolve Some até a fila ficar vazia e depois None. matches!(valor, padrão) devolve um bool.
- Um braço pode ter uma **guarda if let**: só é escolhido se o padrão e a guarda encaixarem, e os nomes da guarda (ano, resto) ficam disponíveis no braço. Está estável desde a 1.95. Se split_once devolvesse None, o match passava ao braço seguinte. Já transportadora: t destrutura o campo dando-lhe outro nome.

## Resumo

| Construção | Para que serve | Exemplo |
|---|---|---|
| `struct` | agrupar campos com nome | `struct Produto { nome: String }` |
| `impl` e `Self` | métodos e funções associadas | `fn new(...) -> Self` |
| `&self`, `&mut self`, `self` | ler, alterar, consumir | `fn vender(&mut self, q: u32)` |
| `enum` com dados | uma de várias variantes | `Entregue(String)` |
| `Option<T>` | valor que pode faltar | `email: Option<String>` |
| `if let` e `while let` | tratar só um padrão | `while let Some(x) = v.pop()` |
| guarda if let | condição com padrão num braço (1.95) | `X(d) if let Some(a) = f(d) =>` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| E0004 non-exhaustive patterns | falta uma variante no match | trata a variante (evita `_` em enums teus) |
| E0063 missing field | faltou um campo ao criar a struct | dá todos os campos ou usa `..outro` |
| E0277 doesn't implement `Debug` | `{:?}` num tipo sem Debug | acrescenta `#[derive(Debug)]` |
| E0596 cannot borrow as mutable | método `&mut self` numa variável sem mut | declara com `let mut` |
| E0369 binary operation `==` | comparar structs sem PartialEq | acrescenta `#[derive(PartialEq)]` |

## Exercícios

**PRATICAR:** exercícios 9 a 12 do módulo 16 (soluções no módulo 18).

## Fontes oficiais

- The Rust Programming Language, capítulo 5 (structs): https://doc.rust-lang.org/book/ch05-00-structs.html
- The Rust Programming Language, capítulo 6 (enums e pattern matching): https://doc.rust-lang.org/book/ch06-00-enums.html
- The Rust Programming Language, capítulo 19 (padrões): https://doc.rust-lang.org/book/ch19-00-patterns.html
- Biblioteca padrão, Option: https://doc.rust-lang.org/std/option/enum.Option.html
