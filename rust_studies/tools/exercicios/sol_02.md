### Exercício 5

A primeira chamada mostrar(nome) move a String para o parâmetro, e a String é libertada quando mostrar termina; a segunda chamada e o len() tentam usar um valor que já não existe. Com o parâmetro `&str` e a chamada mostrar(&nome), a função só empresta o texto e o main continua dono.

    fn mostrar(nome: &str) {
        println!("Produto: {nome}");
    }

    fn main() {
        let nome = String::from("Candeeiro de Mesa");
        mostrar(&nome);
        mostrar(&nome);
        println!("{} bytes", nome.len());
    }

A saída:

    Produto: Candeeiro de Mesa
    Produto: Candeeiro de Mesa
    17 bytes

**Critérios:** sem clone; o parâmetro é `&str` (o clippy desaconselha `&String`); as chamadas passam &nome; a explicação refere que a String foi movida na primeira chamada.

### Exercício 6

vender recebe uma referência mutável e usa `*stock` para ler e alterar o valor do array. repor_todos recebe um slice mutável: um for sobre um `&mut [u32]` dá uma `&mut u32` por elemento. O main empresta stocks[2] duas vezes seguidas, mas cada empréstimo acaba quando vender termina.

    fn vender(stock: &mut u32, quantidade: u32) -> bool {
        if *stock >= quantidade {
            *stock -= quantidade;
            true
        } else {
            false
        }
    }

    fn repor_todos(stocks: &mut [u32], unidades: u32) {
        for stock in stocks {
            *stock += unidades;
        }
    }

    fn main() {
        // Romance Policial, Livro de Receitas, Atlas Mundial
        let mut stocks = [40, 25, 10];

        let ok = vender(&mut stocks[2], 4);
        println!("vender 4 Atlas: {ok}, stock {}", stocks[2]);
        let ok = vender(&mut stocks[2], 7);
        println!("vender 7 Atlas: {ok}, stock {}", stocks[2]);

        repor_todos(&mut stocks, 5);
        println!("depois de repor: {stocks:?}");
    }

A saída:

    vender 4 Atlas: true, stock 6
    vender 7 Atlas: false, stock 6
    depois de repor: [45, 30, 11]

**Critérios:** as funções recebem `&mut u32` e `&mut [u32]`, não valores; a venda impossível não altera o stock; nenhuma subtração pode ficar negativa; o array final é [45, 30, 11].

### Exercício 7

rfind devolve a posição em bytes do último ponto (Some(i)) ou None. Os dois slices apontam para dentro do texto original, por isso não há cópias. A assinatura dispensa lifetimes porque há um só parâmetro de referência: o compilador sabe que os slices devolvidos vêm de nome (o módulo 07 explica esta regra). No array, &dono converte a `&String` em `&str`.

    fn dividir_nome(nome: &str) -> (&str, &str) {
        match nome.rfind('.') {
            Some(i) => (&nome[..i], &nome[i + 1..]),
            None => (nome, ""),
        }
    }

    fn main() {
        let dono = String::from("loja.json");
        let nomes = ["relatorio-2025-03.csv", "LEIA-ME", "copia.tar.gz", &dono];

        for nome in nomes {
            let (base, extensao) = dividir_nome(nome);
            println!("{nome} -> base {base:?}, extensão {extensao:?}");
        }
    }

A saída:

    relatorio-2025-03.csv -> base "relatorio-2025-03", extensão "csv"
    LEIA-ME -> base "LEIA-ME", extensão ""
    copia.tar.gz -> base "copia.tar", extensão "gz"
    loja.json -> base "loja", extensão "json"

**Critérios:** o tipo devolvido é (&str, &str) e não há String::from nem to_string na função; o ponto não aparece em nenhuma das partes; o nome sem ponto devolve extensão vazia; a mesma função serve para literais e para uma String.

### Exercício 8

E0502: primeiro empresta o vetor e o push precisa de o alterar enquanto o empréstimo está em uso (o push pode mudar o vetor de sítio no heap). Como o preço é um `u32`, que é Copy, basta guardar uma cópia: precos[0] em vez de &precos[0]. E0382: total(precos) move o vetor para a função, e precos.len() usa-o depois; total passa a receber `&[u32]` e a chamada passa &precos. E0499: a e b são duas referências mutáveis vivas ao mesmo tempo; pedir b depois do último uso de a resolve (NLL).

    fn total(precos: &[u32]) -> u32 {
        let mut soma = 0;
        for p in precos {
            soma += p;
        }
        soma
    }

    fn main() {
        let mut precos = vec![1290, 1850, 2999];
        let primeiro = precos[0]; // u32 é Copy: guarda uma cópia, não um empréstimo
        precos.push(4990);
        println!("primeiro: {primeiro}");

        let t = total(&precos); // empresta em vez de mover
        println!("total: {t}, quantos: {}", precos.len());

        let mut nome = String::from("Atlas");
        let a = &mut nome;
        a.push_str(" Mundial"); // último uso de `a`
        let b = &mut nome;
        b.push('!');
        println!("{nome}");
    }

A saída:

    primeiro: 1290
    total: 11129, quantos: 4
    Atlas Mundial!

**Critérios:** os três erros estão identificados e explicados pela regra certa (alterar com empréstimo partilhado ativo, uso depois de mover, duas referências mutáveis); não há clone; total recebe um slice; a saída é igual à pedida.
