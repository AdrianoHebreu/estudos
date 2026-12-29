# 11 Smart pointers e mutabilidade interior

Um **smart pointer** é um tipo que se usa como uma referência mas que é dono do valor para onde aponta e faz trabalho extra: guarda-o no heap, conta os donos ou verifica os empréstimos. Neste módulo vês `Box<T>`, os traits `Deref` e `Drop`, `Rc<T>` e `Weak<T>`, `Cell<T>` e `RefCell<T>`, os ciclos de referências, `Cow`, as funções novas da 1.100 e `LazyCell`. Precisas do ownership (módulo 02), dos traits (módulo 06) e das closures (módulo 08). Os exemplos estão na pasta exemplos/.

## Box: um valor no heap

Uma `Box<T>` guarda o valor no heap e fica, na pilha, só com o ponteiro (8 bytes). Quando a `Box` sai de âmbito, o valor é libertado. Usa-se para tipos recursivos, para valores grandes que queres mover sem copiar e para `dyn Trait` (módulo 06). O exemplo 01 descreve o preço de uma encomenda como uma árvore:

    enum Preco {
        Fixo(u32),
        Vezes(u32, Box<Preco>),
        Desconto(u32, Box<Preco>), // percentagem
        Soma(Box<Preco>, Box<Preco>),
    }

O método calcular percorre a árvore com um match (o braço do Desconto é p.calcular() vezes 100 menos a percentagem, a dividir por 100). O main monta a encomenda 1 (2 x Romance Policial + Carregador USB-C) com 10% de desconto e junta valores de tipos diferentes num `Vec<Box<dyn Display>>`. A saída (cargo run --bin 01-box):

    Box<u32> = 1290, mais 10 = 1300
    Box<u32>: 8 bytes, Box<[u32; 1000]>: 8 bytes
    Desconto(10, Soma(Vezes(2, Fixo(1290)), Fixo(1490)))
    total: 3663 cêntimos
    [Atlas Mundial] [2999] [€]

`*preco + 10` desreferencia a `Box` para chegar ao `u32` (nas chamadas de métodos o Rust faz isso sozinho). A `Box` de um array de 1000 inteiros tem 8 bytes: movê-la copia o ponteiro, não os 4000 bytes. Sem a `Box`, um `Preco` conteria um `Preco`, que conteria outro, e o tamanho seria infinito. Com Desconto(u32, Preco) o cargo build recusa:

    error[E0072]: recursive type `Preco` has infinite size
     --> src\bin\e1.rs:1:1
    3 |     Desconto(u32, Preco),
      |                   ----- recursive without indirection
    help: insert some indirection (e.g., a `Box`, `Rc`, or `&`) to break the cycle

## Deref e Drop

`Deref` diz o que `*x` devolve e ativa a **coerção de Deref**: uma `&Registo<String>` passa a `&String` e a `&str` sem escreveres nada. `Drop` corre código quando o valor é largado; é assim que `Box`, `Vec` e `File` libertam memória e ficheiros. O exemplo 02 define um smart pointer mínimo, `Registo<T>`, cujo `Deref` tem type Target = T e devolve &self.valor, e cujo `Drop` avisa quando é largado:

    impl<T: Debug> Drop for Registo<T> {
        fn drop(&mut self) {
            println!("[largado {} = {:?}]", self.nome, self.valor);
        }
    }

O main passa &cliente a uma função que pede `&str`, usa `*stock + 5` e larga um carrinho com drop(carrinho). A saída (cargo run --bin 02-deref-drop):

    Olá, Ana Ribeiro!
    stock + 5 = 45; o nome tem 11 bytes
    [largado carrinho = [1290, 1490]]
    fim do main
    [largado stock = 40]
    [largado cliente = "Ana Ribeiro"]

No fim do main as variáveis são largadas pela ordem inversa da criação. A função drop recebe o valor por move e larga-o logo; chamar o método diretamente não é permitido:

    error[E0040]: explicit use of destructor method
      --> src\bin\e2.rs:11:7
    11 |     r.drop();
       |       ^^^^ explicit destructor calls not allowed
    help: consider using `drop` function

## Rc: vários donos

Às vezes o mesmo valor pertence a várias partes do programa: três produtos partilham a categoria Livros e nenhum é «o» dono. `Rc<T>` (reference counted) guarda o valor no heap com um contador de donos. Rc::clone não copia o valor: cria mais um ponteiro e soma 1 ao contador. Quando o último `Rc` é largado, o valor também é.

    let romance = produto("Romance Policial", 1290, &livros);
    let receitas = produto("Livro de Receitas", 1850, &livros);
    println!("depois de 2 produtos: {}", Rc::strong_count(&livros));

A função produto guarda Rc::clone(categoria) no campo categoria, do tipo `Rc<Categoria>`. O exemplo 03 cria três produtos e depois larga-os. A saída (cargo run --bin 03-rc):

    contagem inicial: 1
    depois de 2 produtos: 3
    com o Atlas Mundial: 4
    o atlas saiu de âmbito: 3
    a mesma categoria na memória? true
    Romance Policial (1290 cent) é de Livros
    só resta a variável livros: 1

Escreve `Rc::clone(&x)` em vez de x.clone(): faz o mesmo, mas quem lê percebe que é barato. O `Rc` só funciona dentro de uma thread; entre threads usa-se `Arc` (módulo 12). E só dá acesso de leitura, porque vários donos a escrever quebrariam a regra «várias & ou uma &mut». Com stock do tipo `Rc<Vec<i32>>`, stock.push(8) dá:

    error[E0596]: cannot borrow data in an `Rc` as mutable
     --> src\bin\e3.rs:6:5
      = help: trait `DerefMut` is required to modify through a dereference, but it is not implemented for `Rc<Vec<i32>>`

## Cell e RefCell: mutabilidade interior

**Mutabilidade interior** é alterar um valor através de uma referência partilhada (&self). A regra do módulo 02 continua lá, mas é verificada em tempo de execução em vez de ao compilar. `Cell<T>` serve para valores `Copy` pequenos (get copia para fora, set substitui). `RefCell<T>` serve para qualquer valor: borrow devolve uma leitura, borrow_mut uma escrita, e a `RefCell` conta os empréstimos ativos.

    fn ver(&self) -> &str {
        self.consultas.set(self.consultas.get() + 1);
        &self.nome
    }

O exemplo 04 usa um teclado que não é mut, acrescenta notas com self.notas.borrow_mut().push(...), abre duas leituras e tenta escrever com try_borrow_mut, que devolve um `Result` em vez de entrar em pânico. A saída (cargo run --bin 04-cell-refcell):

    Teclado Mecânico: 3 consultas
    notas: ["stock a zero", "reposição pedida"]
    duas leituras ativas: 2 e 2 notas
    escrita recusada: RefCell already borrowed
    escrita aceite: 3 notas

Com borrow_mut em vez de try_borrow_mut, o mesmo conflito é um pânico. Um programa que guarda notas.borrow() numa variável e, com essa leitura ativa, chama notas.borrow_mut().push(...) compila sem avisos e termina assim:

    thread 'main' (10200) panicked at src\bin\e4.rs:6:11:
    RefCell already borrowed

**ATENÇÃO:** o erro por trás desta mensagem é um `BorrowMutError` (o que try_borrow_mut devolve no Err). O compilador não te protege aqui: mantém os empréstimos de uma `RefCell` curtos e não guardes o resultado de borrow numa variável que vive muito tempo.

## Rc de RefCell: estado partilhado e mutável

`Rc<RefCell<T>>` dá vários donos que podem todos alterar o valor. No exemplo 05, a loja online e a loja física guardam cada uma um `Rc::clone` do mesmo stock, do tipo `Rc<RefCell<BTreeMap<&'static str, u32>>>`:

    fn vender(&self, produto: &str, qtd: u32) {
        let mut stock = self.stock.borrow_mut();
        match stock.get_mut(produto) {
            Some(atual) if *atual >= qtd => *atual -= qtd,
            _ => println!("{}: venda de {produto} recusada", self.nome),
        }
    }

O main vende 5 panelas online, 2 na loja física, tenta mais 3 online e uma caneca que não existe. A saída (cargo run --bin 05-rc-refcell):

    online: venda de Conjunto de Panelas recusada
    loja física: venda de Caneca Azul recusada
    donos do stock: 3
    stock final: {"Atlas Mundial": 10, "Conjunto de Panelas": 1}

A escrita dura até ao fim de vender, quando a variável stock é largada. Usa este padrão com moderação: muitas vezes um só dono que empresta `&mut` a quem precisa é mais simples e é verificado ao compilar.

## Ciclos de referências e Weak

Com `Rc` é possível criar um ciclo: A aponta para B e B para A. Os contadores nunca chegam a zero e a memória nunca é libertada. É uma fuga de memória, não um acesso inválido, por isso compila. A solução é `Weak<T>`, um ponteiro que não conta como dono: Rc::downgrade cria-o e upgrade devolve um `Option<Rc<T>>`, None se o valor já foi largado. O exemplo 06 faz primeiro um ciclo cliente-encomenda só com `Rc` e depois uma árvore de categorias:

    struct Categoria {
        nome: &'static str,
        pai: RefCell<Weak<Categoria>>,
        filhas: RefCell<Vec<Rc<Categoria>>>,
    }

A função adicionar liga uma filha ao pai com `*filha.pai.borrow_mut() = Rc::downgrade(pai)` e guarda um Rc::clone da filha em pai.filhas. A saída (cargo run --bin 06-weak):

      contagens: a = 2, b = 2
      fim do bloco: nada foi largado (fuga de memória)
      Casa > Cozinha > Panelas
      Casa: strong = 1, weak = 1
      largada: Casa
      depois de largar Casa, o pai da Cozinha é None
      largada: Cozinha
      largada: Panelas

No ciclo, nenhum Drop correu. Na árvore, a Casa tem um só dono forte (a variável), por isso largar a variável larga a Casa e o `Weak` da Cozinha passa a devolver None. A regra prática: a relação de dono (pai para filhas) usa `Rc`; a relação de volta (filha para pai) usa `Weak`.

## Cow: emprestar ou possuir

`Cow<'a, B>` (clone on write) é um enum com duas variantes: Borrowed, com uma referência, e Owned, com um valor próprio. Serve para funções que quase sempre devolvem o que receberam mas às vezes têm de criar um valor novo; só pagas a alocação quando é precisa. O exemplo 07 gera o identificador de URL de um produto:

    fn slug(nome: &str) -> Cow<'_, str> {
        if nome.chars().all(|c| c.is_ascii_lowercase() || c == '-') {
            return Cow::Borrowed(nome);
        }
        let trocar = |c| match c {
            ' ' => '-',
            'á' | 'â' => 'a',
            outro => outro,
        };
        Cow::Owned(nome.to_lowercase().chars().map(trocar).collect())
    }

O exemplo também devolve o email do cliente emprestado, ou um texto novo para o Hugo Teixeira (que não tem email), e usa to_mut, que clona o valor emprestado na primeira escrita (into_owned devolve o valor próprio, clonando só se for preciso). A saída (cargo run --bin 07-cow):

    atlas-mundial      -> atlas-mundial (emprestado)
    Teclado Mecânico   -> teclado-mecanico (String nova)
    Manta de Sofá      -> manta-de-sofa (String nova)
    ana.ribeiro@exemplo.pt (emprestado)
    (sem email: Hugo Teixeira) (String nova)
    emprestado? true
    emprestado? false -> Caneca de Cerâmica (promoção)

## Novidades da 1.100 e LazyCell

A versão 1.100 estabilizou quatro funções que transformam o conteúdo de um smart pointer. O exemplo 08 usa-as e acaba com `LazyCell`, um valor que só é calculado no primeiro acesso:

    let com_iva = Box::map(preco, |cent| cent * 123 / 100);
    let (valor, vazia) = Box::take(nome);
    let outra = Box::write(vazia, String::from("Manta de Sofá"));
    let letras = Rc::map(categoria, |c: &String| c.chars().count());
    let total = Arc::map(stock, |v: &Vec<u32>| v.iter().sum::<u32>());
    let catalogo = LazyCell::new(|| {
        println!("  (a carregar o catálogo...)");
        vec!["Romance Policial", "Livro de Receitas", "Atlas Mundial"]
    });

A saída (cargo run --bin 08-novidades):

    Box::map: 1586 cêntimos com IVA
    Box::take: tirei "Atlas Mundial", a caixa agora tem "Manta de Sofá"
    Rc::map: 10 letras
    Arc::map: stock total 75
    antes do primeiro acesso
      (a carregar o catálogo...)
    primeiro: Romance Policial
    segundo: Livro de Receitas

Box::map passa o valor por move à closure. Box::take devolve o valor e a caixa vazia (`Box<MaybeUninit<T>>`), que Box::write volta a encher sem nova alocação. Rc::map e Arc::map passam à closure uma referência (o valor pode ter outros donos). `LazyCell` corre a closure uma só vez, no primeiro acesso; só funciona numa thread (para threads e variáveis static há `LazyLock`, no módulo 12).

## Resumo

| Tipo ou função | Para que serve | Exemplo |
|---|---|---|
| `Box<T>` | um dono, valor no heap; tipos recursivos e `dyn Trait` | `Box::new(Preco::Fixo(1290))` |
| `Deref` e `Drop` | desreferenciar; código ao largar o valor | `drop(carrinho)` |
| `Rc<T>` | vários donos numa thread, só leitura | `Rc::clone(&livros)` |
| `Weak<T>` | referência que não é dona; quebra ciclos | `Rc::downgrade(&pai)` |
| `Cell<T>` e `RefCell<T>` | alterar através de &self; empréstimos verificados ao executar | `notas.borrow_mut()` |
| `Cow<'a, B>` | emprestar e só clonar quando é preciso | `Cow::Borrowed(nome)` |
| `Box::map`, `Rc::map`, `Arc::map` | transformar o conteúdo (1.100) | `Box::map(b, f)` |
| `LazyCell<T>` | valor calculado no primeiro acesso | `LazyCell::new(f)` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| E0072 recursive type has infinite size | o tipo contém-se a si próprio | guarda o campo recursivo numa `Box` |
| E0040 explicit use of destructor method | chamaste x.drop() | usa a função `drop(x)` |
| E0596 cannot borrow data in an `Rc` as mutable | `Rc` só dá referências partilhadas | põe uma `RefCell` (ou `Cell`) dentro do `Rc` |
| pânico RefCell already borrowed | escrita com uma leitura ainda ativa | encurta os empréstimos ou usa try_borrow_mut |
| memória que nunca é libertada | um ciclo de `Rc` | usa `Weak` na relação de volta |

## Exercícios

**PRATICAR:** exercícios 41 a 44 do módulo 16 (soluções no módulo 18).

## Fontes oficiais

- The Rust Programming Language, capítulo 15 (smart pointers): https://doc.rust-lang.org/book/ch15-00-smart-pointers.html
- The Rust Programming Language, ciclos de referências e Weak: https://doc.rust-lang.org/book/ch15-06-reference-cycles.html
- Rust by Example, Box, pilha e heap: https://doc.rust-lang.org/rust-by-example/std/box.html
- Documentação de std::rc: https://doc.rust-lang.org/std/rc/index.html
- Documentação de std::cell (Cell, RefCell, LazyCell): https://doc.rust-lang.org/std/cell/index.html
- Documentação de Cow: https://doc.rust-lang.org/std/borrow/enum.Cow.html
- Notas das versões (Box::take, Box::map, Rc::map e Arc::map na 1.100): https://doc.rust-lang.org/stable/releases.html
