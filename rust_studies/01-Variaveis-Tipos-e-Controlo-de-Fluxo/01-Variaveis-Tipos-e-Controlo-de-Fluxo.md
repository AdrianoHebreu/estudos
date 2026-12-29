# 01 Variáveis, tipos e controlo de fluxo

Neste módulo aprendes as peças com que se escreve qualquer programa em Rust: variáveis (imutáveis por omissão), os tipos primitivos e o que acontece quando um inteiro transborda, tuplos e arrays, conversões, funções e expressões, os ciclos, um primeiro match e a formatação com println!. Precisas só do módulo 00. Os sete exemplos estão na pasta exemplos/ e correm com cargo run --bin NN-nome a partir dessa pasta.

## Variáveis: let, mut e shadowing

Em Rust, uma variável criada com let é **imutável**: depois de receber um valor, não muda. Para poder mudar, declara-a com let mut. É o contrário do JavaScript, onde let é mutável e const é a exceção. Excerto do exemplo 01-variaveis:

    const IVA_PERCENT: u32 = 23;
    static NOME_LOJA: &str = "Loja do Curso";
    fn main() {
        let produto = "Romance Policial";
        let mut stock = 40;
        println!("{NOME_LOJA}: {produto}, stock {stock}");
        stock -= 2; // vendidas duas unidades
        println!("Depois da venda: stock {stock}");
        // Shadowing: um novo `preco` com outro tipo, a partir do anterior.
        let preco = "12.90";
        let preco: u32 = preco.replace('.', "").parse().expect("preço inválido");
        let com_iva = preco * (100 + IVA_PERCENT) / 100;
        println!("Preço {preco} cêntimos, com IVA {com_iva} cêntimos");

A saída (cargo run --bin 01-variaveis) começa assim:

    Loja do Curso: Romance Policial, stock 40
    Depois da venda: stock 38
    Preço 1290 cêntimos, com IVA 1586 cêntimos

- **Shadowing** é declarar outra variável com o mesmo nome. O segundo preco é uma variável nova, até de outro tipo (`u32` em vez de `&str`), que esconde a primeira. Não é mutação. Um bloco { } também cria um âmbito: uma variável declarada lá dentro desaparece na chaveta de fecho.
- const é uma constante calculada ao compilar, com tipo obrigatório e nome em maiúsculas. static é um valor com endereço fixo durante todo o programa. Usa const quase sempre. Repara ainda que 1290 × 123 / 100 dá 1586,7, mas a divisão de inteiros corta a parte decimal: 1586.

Tira o mut e tenta mudar o stock. O compilador recusa e diz o que fazer:

    error[E0384]: cannot assign twice to immutable variable `stock`
     --> src\main.rs:3:5
      |
    2 |     let stock = 40;
      |         ----- first assignment to `stock`
    3 |     stock = stock - 2;
      |     ^^^^^^^^^^^^^^^^^ cannot assign twice to immutable variable
    help: consider making this binding mutable

## Inteiros e overflow

Os inteiros têm o tamanho no nome: i8, i16, i32, i64, i128 (com sinal), u8 a u128 (sem sinal), e isize e usize, que têm o tamanho de um endereço (64 bits no teu PC) e servem para índices e tamanhos. Sem indicação, um inteiro é i32. Na loja, preços em cêntimos e stocks são `u32`: nunca negativos.

E quando uma soma passa do máximo? Este programa soma ao u8 255 um valor que só se conhece ao executar:

    let extra = std::env::args().count() as u8; // 1 (o nome do programa)
    let stock: u8 = 255;
    let novo = stock + extra;

Em debug (cargo run), o programa para com um pânico:

    thread 'main' (13016) panicked at src\main.rs:5:16:
    attempt to add with overflow

Em release (cargo run --release) não há verificação e o valor dá a volta: novo stock: 0. Como o resultado muda com o modo de compilação, quando um overflow é possível diz o que queres. O exemplo 02-inteiros parte de let stock: u8 = 250 e escreve:

    checked_add(10): None
    checked_add(5): Some(255)
    wrapping_add(10): 4
    saturating_add(10): 255

| Método | Quando transborda | Uso típico |
|---|---|---|
| `stock.checked_add(10)` | devolve `None` (e `Some(valor)` quando cabe) | o overflow é um erro a tratar |
| `stock.wrapping_add(10)` | dá a volta (aritmética modular) | hashes, contadores circulares |
| `stock.saturating_add(10)` | fica no máximo (ou no mínimo, com sub) | stocks, barras de progresso |

Há os mesmos métodos para sub, mul e div. O `Option` (None e Some) aparece a fundo no módulo 03. O resto do exemplo 02 mostra os outros tipos primitivos:

    7.0 / 2.0 = 3.5, 7 / 2 = 3
    0.1 + 0.2 = 0.30000000000000004
    em stock: true, letras: ç 📦
    bytes: bool 1, char 4, u8 1, i32 4, f64 8

- f64 é a vírgula flutuante de 64 bits (o number do JavaScript, o float do Python): serve para médias e medidas, nunca para dinheiro. A divisão entre inteiros (7 / 2) dá um inteiro.
- bool vale true ou false e não há conversão automática: if n { } com n inteiro não compila (E0308, expected `bool`).
- char é um carácter Unicode e ocupa **4 bytes**: 'ç' e '📦' são um char cada. Escreve-se com plicas; as aspas são para strings (módulo 04).

## Tuplos, arrays e conversões

Um tuplo junta valores de tipos diferentes; um array junta valores do mesmo tipo, com um tamanho fixo que faz parte do tipo ([u32; 3]). Excerto do exemplo 03-tuplos-arrays:

    let linha: (&str, u32, u8) = ("Carregador USB-C", 1490, 1);
    let (nome, preco_cent, quantidade) = linha;
    let precos: [u32; 3] = [1290, 1850, 2999];
    let pequeno: u8 = 200;
    let grande = u32::from(pequeno);
    let tambem: u64 = grande.into();
    let total: u32 = 300;
    println!("300 as u8 = {}", total as u8);
    println!("-1 as u8 = {}", -1i32 as u8);
    println!("12.99 as u32 = {}", 12.99_f64 as u32);

Parte da saída:

    u8 200 -> u32 200 -> u64 200
    300 as u8 = 44
    -1 as u8 = 255
    12.99 as u32 = 12

- let (nome, preco_cent, quantidade) = linha destrutura o tuplo; linha.0 lê o primeiro campo e precos[1] o segundo elemento do array. O Rust **nunca converte números sozinho**: somar um u8 a um u32 não compila. From e into convertem só quando não se perde nada (de u8 para u32 existe, de u32 para u8 não).
- as converte sempre e em silêncio: 300 as u8 corta os bits de cima (44) e 12.99 as u32 corta a parte decimal. Usa as só quando sabes que o valor cabe; o módulo 06 mostra o TryFrom, que verifica.

## Funções, expressões e instruções

Uma função declara o tipo de cada parâmetro e o do resultado depois de ->. As **instruções** acabam em ponto e vírgula e não valem nada; as **expressões** valem alguma coisa. A última expressão de um bloco, sem ponto e vírgula, é o valor do bloco. Excerto do exemplo 04-funcoes:

    fn total_linha(preco_cent: u32, quantidade: u32) -> u32 {
        preco_cent * quantidade // sem ponto e vírgula: é o valor devolvido
    }

    fn main() {
        let subtotal = total_linha(1290, 2) + total_linha(1490, 1);
        let envio = portes(subtotal);
        let total = {
            let soma = subtotal + envio;
            soma - soma % 10 // arredonda para baixo à dezena de cêntimos
        };

A função portes devolve 0 com return (saída antecipada) quando o total chega a 50 EUR e 399 nos outros casos. O programa mostra os três valores em euros: 40,70 EUR, 3,99 EUR e 44,60 EUR. Uma função sem -> devolve (), o tipo unitário. Se puseres um ponto e vírgula depois de `preco_cent * quantidade`, a linha passa a ser uma instrução, a função passa a devolver () e o compilador diz E0308 (expected `u32`, found `()`) com a ajuda remove this semicolon to return this value.

## if, loop, while e for

if é uma expressão: cada ramo vale um valor do mesmo tipo, e a condição dispensa parênteses. O exemplo 05-controlo começa com let estado = if stock == 0 { "esgotado" } else if stock < 10 { "stock baixo" } else { "disponível" }; (o cargo fmt parte-o em várias linhas). loop repete até um break, que pode levar um valor:

    let unidades = loop {
        caixas += 1;
        if caixas * 12 >= 40 {
            break caixas * 12;
        }
    };

    'procura: for prateleira in 1..=3 {
        for posicao in 1..=4 {
            if prateleira * 10 + posicao == 23 {
                println!("Encontrado na prateleira {prateleira}, posição {posicao}");
                break 'procura;
            }
        }
    }

A saída completa:

    Conjunto de Panelas: stock baixo
    4 caixas de 12 levam 48 unidades
    while terminou com restante = -5
    mês 1 mês 2 mês 3
    8 4 0
    Encontrado na prateleira 2, posição 3

- for percorre um intervalo ou outra coisa iterável. 1..=3 vai de 1 a 3 inclusive e 0..10 exclui o 10; a linha 8 4 0 vem de (0..10).step_by(4).rev(). Os iteradores têm o módulo 08. while repete enquanto a condição for verdadeira. Uma etiqueta ('procura) dá nome a um ciclo: break 'procura sai do ciclo exterior, não só do interior. continue também aceita etiquetas.

## match, let-else e cadeias let

match compara um valor com padrões, por ordem, e executa o primeiro que encaixa. Tem de cobrir todos os casos: o padrão _ apanha o resto. O exemplo 06-match-let-else traduz códigos de estado (0 => "pendente", 2 => "entregue", 3 | 4 => "cancelada", _ => "desconhecido") e depois usa let-else e uma cadeia let:

    let Ok(n) = texto.trim().parse::<u32>() else {
        println!("  '{texto}' não é uma quantidade, uso 1");
        return 1;
    };

    if let Some((nome, qtd)) = pedido.split_once(':')
        && let Ok(qtd) = qtd.parse::<u32>()
        && qtd >= 5
    {
        println!("{nome}: {qtd} unidades, aplica desconto de quantidade");
    }

Com as quantidades " 3 " e "três" e o pedido "Caneca de Cerâmica:6", a saída é:

    quantidade: 3
      'três' não é uma quantidade, uso 1
    quantidade: 1
    Caneca de Cerâmica: 6 unidades, aplica desconto de quantidade

- 3 | 4 junta dois padrões num braço. Os padrões completos estão no módulo 03.
- **let-else** tenta encaixar um padrão; se falhar, o else tem de sair (return, break, continue ou pânico). Depois dele, n existe já sem embrulho. parse devolve um `Result` (Ok ou Err), que o módulo 05 explica.
- As **cadeias let** juntam if let e condições com &&, sem aninhar ifs. São da edição 2024, estáveis desde a 1.88. Cada let só corre se o anterior encaixou.

## Formatar com println! e format!

println! escreve no ecrã com uma linha nova, print! sem ela, e format! devolve uma `String`. Excerto do exemplo 07-formatar:

    println!("{nome} custa {euros:.2} EUR");
    println!("[{nome:<20}] [{stock:>8}] [{stock:^8}] [{stock:08}]");
    println!("{:?} {:?}", nome, (stock, 'A'));
    println!("{0} + {0} = {1}", stock, stock * 2);
    let etiqueta = format!("{nome} ({euros:.2} EUR)");

A saída das quatro primeiras linhas:

    Atlas Mundial custa 29.99 EUR
    [Atlas Mundial       ] [      10] [   10   ] [00000010]
    "Atlas Mundial" (10, 'A')
    10 + 10 = 20

{} usa o formato para pessoas (o trait Display) e {:?} o de depuração (Debug), que mostra as aspas e funciona com tuplos e arrays. Depois dos dois pontos vêm o alinhamento (< esquerda, > direita, ^ centro), a largura, o preenchimento com zeros e a precisão (.2). {nome} usa uma variável pelo nome e {0} um argumento pela posição. Para escrever uma chaveta, duplica-a: {{.

## Resumo

| Construção | Para que serve | Exemplo |
|---|---|---|
| `let` e `let mut` | variável imutável ou mutável | `let mut stock = 40;` |
| `const` e `static` | constante ao compilar, valor global | `const IVA: u32 = 23;` |
| `checked_`, `wrapping_`, `saturating_` | overflow explícito | `a.checked_add(b)` |
| tuplo e array | vários valores, tamanho fixo | `let p: [u32; 3] = [1, 2, 3];` |
| `From`, `into`, `as` | conversão segura ou forçada | `u32::from(x)` |
| `loop` com `break` | ciclo que devolve valor | `break caixas * 12;` |
| `let-else` | encaixar ou sair | `let Ok(n) = r else { return; };` |
| formatos | largura, alinhamento, casas | `{x:>8}`, `{x:.2}`, `{x:?}` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| E0384 cannot assign twice | a variável não é mutável | declara com `let mut` |
| E0308 found `()` | ponto e vírgula a mais na última expressão | tira o ponto e vírgula |
| E0308 e E0277 entre `u8` e `u32` | o Rust não converte números sozinho | usa `u32::from(x)` ou `into()` |
| attempt to add with overflow | um inteiro passou do máximo em debug | usa `checked_add` ou um tipo maior |
| E0004 non-exhaustive patterns | o match não cobre todos os valores | acrescenta os casos ou `_` |

## Exercícios

**PRATICAR:** exercícios 1 a 4 do módulo 16 (soluções no módulo 18).

## Fontes oficiais

- The Rust Programming Language, capítulo 3 (conceitos comuns): https://doc.rust-lang.org/book/ch03-00-common-programming-concepts.html
- Rust by Example, tipos primitivos: https://doc.rust-lang.org/rust-by-example/primitives.html
- Referência, expressões if e if let (cadeias let): https://doc.rust-lang.org/reference/expressions/if-expr.html
- Biblioteca padrão, formatação (std::fmt): https://doc.rust-lang.org/std/fmt/index.html
- Biblioteca padrão, o tipo u8 e os métodos checked, wrapping e saturating: https://doc.rust-lang.org/std/primitive.u8.html
