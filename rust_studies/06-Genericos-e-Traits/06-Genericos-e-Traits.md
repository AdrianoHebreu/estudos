# 06 Genéricos e traits

Neste módulo aprendes a escrever código que serve para vários tipos sem o repetir: funções e structs **genéricas**, e **traits**, que descrevem o que um tipo sabe fazer (parecidos com as interfaces do TypeScript). Vês como limitar um genérico com trait bounds e where, a diferença entre impl Trait e dyn Trait, os traits mais usados da biblioteca padrão, a sobrecarga de operadores e a regra órfã. Precisas das structs, enums e métodos do módulo 03 e do `Result` do módulo 05. Os exemplos estão na pasta exemplos/ (cargo run --bin 01-funcoes-genericas, e assim por diante).

## Funções genéricas

Uma função que procura o maior preço de uma lista de `u32` serviria também para nomes (`&str`) ou para caracteres. Em vez de escrever três funções, escreves uma com um **parâmetro de tipo** T entre `< >`:

    // T é um parâmetro de tipo; o bound PartialOrd diz que T tem de saber comparar-se.
    fn maior<T: PartialOrd>(lista: &[T]) -> Option<&T> {
        let mut maior = lista.first()?;
        for item in lista {
            if item > maior {
                maior = item;
            }
        }
        Some(maior)
    }

Com uma lista de preços, uma de nomes, uma vazia e uma de `f64`, cargo run --bin 01-funcoes-genericas mostra (excerto):

    Preço mais alto: Some(4990)
    Último nome por ordem alfabética: Some("Romance Policial")
    Lista vazia: None
    Com turbofish: Some(2.5)

- `T: PartialOrd` é um **trait bound**: T pode ser qualquer tipo, desde que implemente o trait PartialOrd (que dá os operadores `<`, `>`, `<=` e `>=`).
- O compilador deduz T a partir dos argumentos. Quando não consegue, ou queres ser explícito, usas o **turbofish**: `maior::<f64>(&[0.5, 2.5, 1.0])`, como no `parse::<u32>()` do módulo 05.
- O compilador gera uma cópia da função para cada tipo usado. Chama-se **monomorfização**: os genéricos não custam nada em tempo de execução, ao contrário dos genéricos do TypeScript, que só existem na verificação de tipos.

Dentro de uma função genérica só podes fazer com T o que os bounds prometem. Sem o bound, o compilador recusa a função (projeto à parte):

    error[E0369]: binary operation `>` cannot be applied to type `&T`
     --> src\bin\e1.rs:4:17
    4 |         if item > maior {
      |            ---- ^ ----- &T
    help: consider restricting type parameter `T` with trait `PartialOrd`
      |
    1 | fn maior<T: std::cmp::PartialOrd>(lista: &[T]) -> Option<&T> {

## Structs genéricas e blocos impl

Uma struct também pode ter parâmetros de tipo. `Option<T>`, `Vec<T>`, `Result<T, E>` e `HashMap<K, V>` são exatamente isso. O exemplo 02 define um intervalo que serve para preços e para datas:

    #[derive(Debug)]
    struct Intervalo<T> {
        min: T,
        max: T,
    }

    impl<T: PartialOrd> Intervalo<T> {
        fn new(min: T, max: T) -> Self {
            Intervalo { min, max }
        }

        fn contem(&self, valor: &T) -> bool {
            &self.min <= valor && valor <= &self.max
        }
    }

    impl Intervalo<u32> {
        fn largura(&self) -> u32 {
            self.max - self.min
        }
    }

Com `Intervalo::new(1000, 3000)` e `Intervalo::new("2025-01-01", "2025-03-31")` (as datas ISO comparam-se bem como strings, porque a ordem alfabética coincide com a cronológica), cargo run --bin 02-structs-genericas mostra (excerto):

    4990 no intervalo? false
    Largura: 2000 cêntimos
    Intervalo { min: "2025-01-01", max: "2025-03-31" }
    2025-02-14 no 1.º trimestre? true

- `impl<T: PartialOrd> Intervalo<T>` declara T a seguir a impl e usa-o no tipo. Os métodos deste bloco existem para todos os T comparáveis.
- `impl Intervalo<u32>` não tem parâmetro: largura só existe para esse tipo concreto. Num intervalo de datas dá o erro E0599 (no method named largura).

## Traits: definir e implementar

Um **trait** é um conjunto de métodos que um tipo promete ter. Defines o trait e implementas o trait para cada tipo com `impl Trait for Tipo`. Um método pode ter uma implementação **por omissão**, que os tipos aceitam ou substituem:

    trait Descrever {
        fn nome(&self) -> String; // obrigatório

        fn descricao(&self) -> String {
            format!("{} (sem detalhes)", self.nome()) // por omissão
        }
    }

    impl Descrever for Produto {
        fn nome(&self) -> String {
            self.nome.clone()
        }

        fn descricao(&self) -> String {
            let (euros, cent) = (self.preco_cent / 100, self.preco_cent % 100);
            format!("{} a {euros},{cent:02} EUR, {} em stock", self.nome, self.stock)
        }
    }

O exemplo 03 também implementa o trait para Categoria, só com nome, e para `u32`, com `format!("o número {self}")`. A saída de cargo run --bin 03-traits:

    Atlas Mundial a 29,99 EUR, 10 em stock
    Casa (sem detalhes)
    o número 42 (sem detalhes)

Ao contrário das interfaces do TypeScript, que se satisfazem pela forma do objeto, um trait só fica implementado quando escreves o bloco impl. Podes acrescentar comportamento a tipos que não são teus, como o `u32`, desde que o trait seja teu (a regra órfã, no fim do módulo).

## Trait bounds, where e impl Trait

Há três formas de pedir «um tipo que implemente X»; nos argumentos são equivalentes e escolhes a mais legível:

    use std::fmt::Display;

    fn anunciar(item: impl Display) {
        println!("Novidade: {item}");
    }

    fn mais_caro<N, P>(itens: &[(N, P)]) -> Option<String>
    where
        N: Display,
        P: PartialOrd + Display,
    {
        let mut melhor = itens.first()?;
        for item in itens {
            if item.1 > melhor.1 {
                melhor = item;
            }
        }
        Some(format!("{} custa {}", melhor.0, melhor.1))
    }

    fn em_euros(cent: u32) -> impl Display {
        format!("{},{:02} EUR", cent / 100, cent % 100)
    }

O exemplo 04 tem ainda `fn entre_parenteses<T: Display>(item: T)`, a forma com o bound junto ao parâmetro, e `fn ids_impares(max: u32) -> impl Iterator<Item = u32>`, que devolve `(1..=max).step_by(2)`. A saída de cargo run --bin 04-bounds-e-impl-trait:

    Novidade: Manta de Sofá
    Novidade: 2999
    (X)
    Some("Teclado Mecânico custa 7900")
    40,70 EUR
    1 3 5 7

`T: A + B` junta bounds; a cláusula where arruma-os depois da assinatura quando são muitos. impl Trait no retorno esconde o tipo concreto (aqui `String` e `StepBy<RangeInclusive<u32>>`). Continua a haver um só tipo, que o compilador conhece; quem chama é que não o vê. É muito usado para devolver iteradores e closures (módulo 08).

Se passares um tipo que não cumpre o bound, como `anunciar(vec![1290, 4990])`, o erro é o E0277: `Vec<{integer}>` doesn't implement `std::fmt::Display`, com uma nota a apontar o bound da função.

## dyn Trait e despacho dinâmico

Os genéricos resolvem-se ao compilar. Às vezes só sabes o tipo em tempo de execução, ou queres guardar tipos diferentes no mesmo `Vec`. Para isso usas um **objeto trait**, `dyn Trait`, sempre atrás de um ponteiro (`&dyn Trait` ou `Box<dyn Trait>`, a caixa no heap que o módulo 11 aprofunda):

    // Debug é um supertrait: quem implementa Desconto tem de implementar Debug.
    trait Desconto: Debug {
        fn aplicar(&self, cent: u32) -> u32;
    }

    fn mostrar(desconto: &dyn Desconto, cent: u32) {
        println!("{desconto:?}: {cent} -> {}", desconto.aplicar(cent));
    }

    fn main() {
        let descontos: Vec<Box<dyn Desconto>> = vec![
            Box::new(Percentagem(10)),
            Box::new(ValorFixo(500)),
            Box::new(ValorFixo(9000)),
        ];
        for d in &descontos {
            mostrar(d.as_ref(), 4990);
        }
        println!("&dyn Desconto ocupa {} bytes", size_of::<&dyn Desconto>());

        // Upcasting (desde a 1.86): &dyn Desconto passa a &dyn Debug.
        let so_debug: &dyn Debug = descontos[0].as_ref();
        println!("Como Debug: {so_debug:?}");
    }

A saída de cargo run --bin 05-dyn-trait:

    Percentagem(10): 4990 -> 4491
    ValorFixo(500): 4990 -> 4490
    ValorFixo(9000): 4990 -> 0
    &dyn Desconto ocupa 16 bytes
    Como Debug: Percentagem(10)

- Um `&u32` ocupa 8 bytes; um `&dyn Desconto` é um **ponteiro largo**: 8 bytes para os dados e 8 para a **vtable**, a tabela com os endereços dos métodos do tipo concreto. Chamar aplicar é ir à tabela e saltar (despacho dinâmico), em vez de uma chamada direta (despacho estático, o dos genéricos). Os genéricos são mais rápidos, mas o executável cresce com cada tipo; dyn dá um só código e coleções mistas.
- Desde a 1.86, um `dyn Desconto` converte-se no `dyn` de um supertrait (upcasting).
- Um trait com métodos genéricos ou que devolvem Self não pode ser dyn (não é dyn compatible): a vtable não teria uma entrada fixa para eles.

## Traits da biblioteca padrão e derive

Muitos traits da std implementam-se automaticamente com `#[derive(...)]`. Display nunca é derivado: escreves tu o texto para o utilizador.

    #[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Hash, Default)]
    struct Cent(u32);

    impl fmt::Display for Cent {
        fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
            write!(f, "{},{:02} EUR", self.0 / 100, self.0 % 100)
        }
    }

O exemplo 06 ordena preços e estados, procura o máximo, usa um `HashSet` e preenche uma struct de filtro com `..Default::default()`. Um excerto da saída de cargo run --bin 06-derive-e-display:

    Ordenados: [Cent(650), Cent(1290), Cent(2999), Cent(7900)]
    Mais caro: 79,00 EUR
    Filtro { categoria_id: None, preco_max: None, so_com_stock: true }

| Trait | O que dá | Derivável |
|---|---|---|
| `Debug` | `{:?}` para programadores | sim |
| `Display` | `{}` para utilizadores, e `to_string()` | não |
| `Clone` e `Copy` | `.clone()`; Copy copia sem pedir (só tipos sem heap) | sim |
| `PartialEq` e `Eq` | `==` e `!=` (o `f64` não é Eq por causa do NaN) | sim |
| `PartialOrd` e `Ord` | `<`, `sort()`, `max()` (nos enums, a ordem das variantes) | sim |
| `Hash` | ser chave de `HashMap` ou elemento de `HashSet` (com Eq) | sim |
| `Default` | um valor inicial com `Default::default()` | sim |
| `From` e `TryFrom` | conversões que não falham e que podem falhar (com `Result`) | não |
| `Iterator` | `next()` e todos os adaptadores (módulo 08) | não |

O exemplo 07 mostra as conversões: implementas `From<u32> for Cent` e recebes Into de graça (`let b: Cent = 1850.into();`); implementas `TryFrom<i64> for Quantidade`, com `type Error = String`, e recebes TryInto. Para converter texto, o trait certo é FromStr, o que `str::parse` usa (o clippy da 1.101 avisa se implementares `TryFrom<&str>` em vez de FromStr). Um excerto de cargo run --bin 07-from-e-tryfrom:

       3 -> 3 unidades
       0 -> quantidade inválida: 0
    Ok(Enviada)
    Err("estado desconhecido: devolvida")
    u32::try_from(5 mil milhões) = Err(TryFromIntError(PosOverflow))

## Sobrecarga de operadores e tipos associados

Os operadores são traits do módulo `std::ops`: `a + b` chama `Add::add(a, b)`. Implementá-los para `Cent` deixa escrever contas de dinheiro com tipos próprios:

    impl Add for Cent {
        type Output = Cent;

        fn add(self, outro: Cent) -> Cent {
            Cent(self.0 + outro.0)
        }
    }

O exemplo implementa também `Mul<u32> for Cent` (preço vezes quantidade: o lado direito pode ser outro tipo), AddAssign (para `+=`) e Display. Assim, `romance * 2 + carregador` e `total += Cent(650)` dão (cargo run --bin 08-operadores):

    Total: 40,70 EUR
    Com uma caneca: 47,20 EUR
    Some("Carregador USB-C") None

`type Output = Cent;` é um **tipo associado**: um tipo que faz parte do trait e que cada implementação fixa uma vez. O Iterator usa o mesmo mecanismo (`type Item`). A diferença para um parâmetro genérico: `Mul<u32>` e `Mul<Cent>` podem coexistir no mesmo tipo, mas cada implementação tem um só Output. A última linha vem de um trait próprio do exemplo, Catalogo, com `type Item`.

## A regra órfã

Só podes implementar um trait para um tipo se **o trait ou o tipo** forem do teu crate. Implementar Display (da std) para `Vec<u32>` (da std) é recusado:

    error[E0117]: only traits defined in the current crate can be implemented for types defined outside of the crate
     --> src\bin\e2.rs:3:1
      |
    3 | impl fmt::Display for Vec<u32> {
      | ^^^^^^^^^^^^^^^^^^^^^^--------
      |                       |
      |                       `Vec` is not defined in the current crate
      = note: define and implement a trait or new type instead

A regra garante que dois crates nunca dão implementações diferentes do mesmo trait para o mesmo tipo. A solução habitual é o padrão **newtype**: embrulhas o tipo alheio numa struct tua com um só campo e implementas o trait para ela (exemplo 09):

    struct Precos(Vec<u32>);

    impl fmt::Display for Precos {
        fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
            write!(f, "{} preços:", self.0.len())?;
            for cent in &self.0 {
                write!(f, " {},{:02}", cent / 100, cent % 100)?;
            }
            Ok(())
        }
    }

Com `Precos(vec![1290, 1850, 2999])`, cargo run --bin 09-regra-orfa mostra `3 preços: 12,90 18,50 29,99`.

## Resumo

| Construção | Para que serve | Exemplo |
|---|---|---|
| função genérica | um código para vários tipos | `fn maior<T: PartialOrd>(l: &[T])` |
| struct genérica | campos de um tipo escolhido por quem usa | `struct Intervalo<T>` |
| trait | métodos que um tipo promete ter | `trait Descrever` |
| método por omissão | comportamento partilhado, substituível | `fn descricao(&self) -> String { ... }` |
| trait bound e where | limitar o que T pode ser | `where P: PartialOrd + Display` |
| `impl Trait` | aceitar ou devolver um tipo sem o nomear | `fn em_euros(c: u32) -> impl Display` |
| `dyn Trait` | tipos diferentes escolhidos em execução | `Vec<Box<dyn Desconto>>` |
| derive | implementar traits da std automaticamente | `#[derive(Debug, Clone, PartialEq)]` |
| sobrecarga de operadores | `+`, `*`, `+=` para tipos teus | `impl Add for Cent` |
| tipo associado | tipo fixado por cada implementação | `type Output = Cent;` |
| newtype | contornar a regra órfã | `struct Precos(Vec<u32>);` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| E0369 com `>` ou `+` num T | o T não tem o bound que dá o operador | acrescenta `T: PartialOrd` (ou `Add`, ...) |
| E0277 trait not implemented | o tipo passado não cumpre o bound | implementa o trait ou passa outro tipo |
| E0117 only traits defined in the current crate | trait e tipo são ambos alheios (regra órfã) | usa um newtype |
| E0599 no method named largura | o método está num impl de um tipo concreto | usa o tipo certo ou move o método para o impl genérico |
| E0782 expected a type, found a trait | escreveste `Box<Desconto>` sem dyn (obrigatório desde a edição 2021) | escreve `Box<dyn Desconto>` |
| E0038 the trait is not dyn compatible | o trait tem métodos genéricos ou que devolvem Self | usa genéricos, ou tira esses métodos do trait |

## Exercícios

**PRATICAR:** exercícios 21 a 24 do módulo 16 (soluções no módulo 18).

## Fontes oficiais

- The Rust Programming Language, capítulo 10.1 (genéricos): https://doc.rust-lang.org/book/ch10-01-syntax.html
- The Rust Programming Language, capítulo 10.2 (traits): https://doc.rust-lang.org/book/ch10-02-traits.html
- The Rust Programming Language, capítulo 18.2 (objetos trait): https://doc.rust-lang.org/book/ch18-02-trait-objects.html
- The Rust Programming Language, capítulo 20.2 (traits avançados e newtype): https://doc.rust-lang.org/book/ch20-02-advanced-traits.html
- Referência, regras órfãs: https://doc.rust-lang.org/reference/items/implementations.html#orphan-rules
- Notas da versão 1.86 (upcasting de objetos trait): https://blog.rust-lang.org/2025/04/03/Rust-1.86.0/
