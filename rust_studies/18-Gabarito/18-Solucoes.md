# 18 Soluções e critérios

Soluções dos 60 exercícios do módulo 16, pela mesma ordem e com a mesma numeração. Todo o código foi compilado e executado com o Rust 1.101.0 (edição 2024), e as saídas mostradas são as reais. Há quase sempre mais de uma solução certa: compara a ideia, não as linhas. Os critérios no fim de cada solução dizem o que tem de estar certo.

## Módulo 01 · Variáveis, tipos e controlo de fluxo

### Exercício 1

Um for sobre o array destrutura cada tuplo em três variáveis. O estado é um if com três ramos que vale uma `&str`, e o preço é montado com format! a partir de preco_cent / 100 e preco_cent % 100 (com {:02} para os cêntimos). A largura da linha final ({preco:>7}) aplica-se à `String` já formatada.

    fn main() {
        let produtos = [
            ("Romance Policial", 1290, 40),
            ("Teclado Mecânico", 7900, 0),
            ("Conjunto de Panelas", 8990, 8),
            ("Caneca de Cerâmica", 650, 200),
        ];

        for (nome, preco_cent, stock) in produtos {
            let estado = if stock == 0 {
                "esgotado"
            } else if stock < 10 {
                "stock baixo"
            } else {
                "disponível"
            };
            let preco = format!("{},{:02}", preco_cent / 100, preco_cent % 100);
            println!("{nome:<22}{preco:>7} EUR  {estado}");
        }
    }

A saída:

    Romance Policial        12,90 EUR  disponível
    Teclado Mecânico        79,00 EUR  esgotado
    Conjunto de Panelas     89,90 EUR  stock baixo
    Caneca de Cerâmica       6,50 EUR  disponível

**Critérios:** usa um array de tuplos e um for com destruturação; o estado vem de um if usado como expressão; não há f64; os cêntimos têm sempre dois dígitos (6,50 e não 6,5); as colunas ficam alinhadas.

### Exercício 2

Cada função termina com uma expressão sem ponto e vírgula, por isso não precisa de return. Em portes, o if inteiro é a expressão devolvida. A função mostrar evita repetir as quatro linhas para cada encomenda.

    fn total_linha(preco_cent: u32, quantidade: u32) -> u32 {
        preco_cent * quantidade
    }

    fn portes(subtotal_cent: u32) -> u32 {
        if subtotal_cent >= 5000 { 0 } else { 399 }
    }

    fn euros(cent: u32) -> String {
        format!("{},{:02} EUR", cent / 100, cent % 100)
    }

    fn mostrar(numero: u32, subtotal: u32) {
        let envio = portes(subtotal);
        let total = subtotal + envio;
        println!("Encomenda {numero}");
        println!("  subtotal {:>10}", euros(subtotal));
        println!("  portes   {:>10}", euros(envio));
        println!("  total    {:>10}", euros(total));
    }

    fn main() {
        // Encomenda 6: 1 Atlas Mundial, 2 Candeeiro de Mesa, 1 Romance Policial.
        let subtotal6 = total_linha(2999, 1) + total_linha(2200, 2) + total_linha(1290, 1);
        // Encomenda 7: 1 Manta de Sofá, 2 Caneca de Cerâmica.
        let subtotal7 = total_linha(3450, 1) + total_linha(650, 2);
        mostrar(6, subtotal6);
        mostrar(7, subtotal7);
    }

A saída:

    Encomenda 6
      subtotal  86,89 EUR
      portes     0,00 EUR
      total     86,89 EUR
    Encomenda 7
      subtotal  47,50 EUR
      portes     3,99 EUR
      total     51,49 EUR

**Critérios:** as três funções têm os tipos dos parâmetros e do resultado declarados; nenhuma usa return; os portes são 0 a partir de 5000 cêntimos e 399 abaixo; os totais batem certo (86,89 e 51,49 EUR).

### Exercício 3

checked_sub devolve None quando o resultado seria negativo. O let-else desembrulha o Some e, no caso None, o else conta a recusa e usa continue para passar à venda seguinte (o else de um let-else tem sempre de sair do fluxo normal).

    fn main() {
        let mut stock: u32 = 10; // Atlas Mundial
        let vendas = [3, 4, 5, 2, 1];
        let mut recusadas = 0;

        for venda in vendas {
            let Some(novo) = stock.checked_sub(venda) else {
                println!("venda de {venda} recusada: só há {stock}");
                recusadas += 1;
                continue;
            };
            stock = novo;
            println!("venda de {venda} aceite: ficam {stock}");
        }

        println!("stock final: {stock}, vendas recusadas: {recusadas}");
    }

A saída:

    venda de 3 aceite: ficam 7
    venda de 4 aceite: ficam 3
    venda de 5 recusada: só há 3
    venda de 2 aceite: ficam 1
    venda de 1 aceite: ficam 0
    stock final: 0, vendas recusadas: 1

**Critérios:** o stock é `u32` e nunca é subtraído diretamente com -; usa checked_sub com let-else e continue; a venda de 5 é recusada e as seguintes continuam a ser processadas; o resultado é o mesmo em debug e em release.

### Exercício 4

Cada falha tem o seu let-else, por ordem: split_once devolve None sem o «:»; o tuplo de dois parse só encaixa no padrão (Ok(id), Ok(qtd)) quando ambos funcionam; produto devolve None para ids desconhecidos. No fim, uma cadeia let junta checked_mul e checked_add: o ramo else apanha qualquer um dos dois overflows (4990 × 999 999 999 não cabe num `u32`).

    fn produto(id: u32) -> Option<(&'static str, u32)> {
        match id {
            1 => Some(("Romance Policial", 1290)),
            4 => Some(("Auscultadores Bluetooth", 4990)),
            5 => Some(("Carregador USB-C", 1490)),
            10 => Some(("Caneca de Cerâmica", 650)),
            _ => None,
        }
    }

    fn euros(cent: u32) -> String {
        format!("{},{:02} EUR", cent / 100, cent % 100)
    }

    fn main() {
        let pedidos = ["5:3", "10:x", "11:1", "1:2", "abc", "4:999999999", "10:6"];
        let mut total: u32 = 0;
        let mut aceites = 0;

        for pedido in pedidos {
            let Some((id, qtd)) = pedido.split_once(':') else {
                println!("{pedido:<12} -> formato inválido (esperava id:quantidade)");
                continue;
            };
            let (Ok(id), Ok(qtd)) = (id.parse::<u32>(), qtd.parse::<u32>()) else {
                println!("{pedido:<12} -> id ou quantidade não é um número");
                continue;
            };
            let Some((nome, preco)) = produto(id) else {
                println!("{pedido:<12} -> produto {id} não existe");
                continue;
            };
            if let Some(linha) = preco.checked_mul(qtd)
                && let Some(novo_total) = total.checked_add(linha)
            {
                total = novo_total;
                aceites += 1;
                println!("{pedido:<12} -> {nome} x {qtd} = {}", euros(linha));
            } else {
                println!("{pedido:<12} -> recusado: valor demasiado grande");
            }
        }

        println!("{aceites} linhas aceites, total {}", euros(total));
    }

A saída:

    5:3          -> Carregador USB-C x 3 = 44,70 EUR
    10:x         -> id ou quantidade não é um número
    11:1         -> produto 11 não existe
    1:2          -> Romance Policial x 2 = 25,80 EUR
    abc          -> formato inválido (esperava id:quantidade)
    4:999999999  -> recusado: valor demasiado grande
    10:6         -> Caneca de Cerâmica x 6 = 39,00 EUR
    3 linhas aceites, total 109,50 EUR

**Critérios:** a função produto usa match e devolve `Option`; as quatro falhas dão mensagens diferentes e não interrompem o processamento; nenhum unwrap nem pânico; o overflow é detetado com checked_mul e checked_add; o total final é 109,50 EUR.

## Módulo 02 · Ownership e borrowing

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

## Módulo 03 · Structs, enums e pattern matching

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

## Módulo 04 · Coleções e strings

### Exercício 13

retain e sort_by_key recebem closures que destruturam o tuplo (|&(_, _, stock)| stock > 0); o módulo 08 explica as closures a fundo. Depois de ordenar por preço, reverse inverte a ordem. &catalogo[..3] é um slice com os três primeiros, e o for sobre ele dá referências aos tuplos.

    fn main() {
        let mut catalogo = vec![
            ("Romance Policial", 1290, 40),
            ("Atlas Mundial", 2999, 10),
            ("Auscultadores Bluetooth", 4990, 30),
            ("Teclado Mecânico", 7900, 0),
            ("Candeeiro de Mesa", 2200, 15),
            ("Conjunto de Panelas", 8990, 8),
            ("Caneca de Cerâmica", 650, 200),
        ];

        catalogo.retain(|&(_, _, stock)| stock > 0);
        println!("{} produtos com stock", catalogo.len());

        catalogo.sort_by_key(|&(_, preco, _)| preco);
        catalogo.reverse();
        println!("Os três mais caros:");
        for (nome, preco, _) in &catalogo[..3] {
            println!("  {nome:<24}{:>4},{:02} EUR", preco / 100, preco % 100);
        }

        println!("posição 5: {:?}", catalogo.get(5));
        println!("posição 6: {:?}", catalogo.get(6));
        println!("remover a posição 9: {:?}", catalogo.try_remove(9));
    }

A saída:

    6 produtos com stock
    Os três mais caros:
      Conjunto de Panelas       89,90 EUR
      Auscultadores Bluetooth   49,90 EUR
      Atlas Mundial             29,99 EUR
    posição 5: Some(("Caneca de Cerâmica", 650, 200))
    posição 6: None
    remover a posição 9: None

**Critérios:** o Teclado Mecânico (stock 0) desaparece; a ordem é decrescente; os três primeiros vêm de um slice, sem copiar o vetor; get e try_remove com índices inexistentes devolvem None em vez de pânico.

### Exercício 14

chars().count() e chars().take(n) trabalham em caracteres, por isso o corte nunca cai a meio de um carácter de dois bytes. A diferença entre bytes e chars aparece nos nomes com acentos: «Teclado Mecânico» tem 17 bytes e 16 caracteres. Em iniciais, a cadeia let só aceita a primeira letra se for maiúscula, o que deixa de fora o «de».

    fn abreviar(nome: &str, max: usize) -> String {
        if nome.chars().count() <= max {
            return nome.to_string();
        }
        let mut curto: String = nome.chars().take(max - 1).collect();
        curto.push('…');
        curto
    }

    fn iniciais(nome: &str) -> String {
        let mut resultado = String::new();
        for palavra in nome.split_whitespace() {
            if let Some(primeira) = palavra.chars().next()
                && primeira.is_uppercase()
            {
                resultado.push(primeira);
            }
        }
        resultado
    }

    fn main() {
        let nomes = [
            "Atlas Mundial",
            "Teclado Mecânico",
            "Caneca de Cerâmica",
            "Auscultadores Bluetooth",
        ];
        for nome in nomes {
            println!(
                "{:<12} {:>2} bytes {:>2} chars  {}",
                abreviar(nome, 12),
                nome.len(),
                nome.chars().count(),
                iniciais(nome)
            );
        }
    }

A saída:

    Atlas Mundi… 13 bytes 13 chars  AM
    Teclado Mec… 17 bytes 16 chars  TM
    Caneca de C… 19 bytes 18 chars  CC
    Auscultador… 23 bytes 23 chars  AB

**Critérios:** abreviar conta caracteres e nunca usa slices de bytes; os nomes curtos ficam iguais; os bytes e os caracteres batem certo com a saída; iniciais ignora as palavras em minúsculas.

### Exercício 15

HashMap::from cria o mapa a partir de um array de pares. O tipo das encomendas usa um alias (type Linhas) para não ficar ilegível (o clippy queixa-se de tipos demasiado complexos). O for interior destrutura cada par com &(produto, quantidade), e o let-else trata o produto desconhecido. Como as chaves dos `BTreeMap` estão sempre ordenadas, a saída sai por id e por nome de categoria sem ordenar nada.

    use std::collections::{BTreeMap, HashMap};

    // As linhas de uma encomenda: (produto, quantidade). O 'static diz que os dados
    // vivem durante todo o programa (escritos no código); o módulo 07 explica.
    type Linhas = &'static [(u32, u32)];

    fn main() {
        // Produtos do loja.json: id -> (categoria, preço em cêntimos).
        let produtos: HashMap<u32, (&str, u32)> = HashMap::from([
            (1, ("Livros", 1290)),
            (2, ("Livros", 1850)),
            (3, ("Livros", 2999)),
            (4, ("Eletrónica", 4990)),
            (5, ("Eletrónica", 1490)),
            (6, ("Eletrónica", 7900)),
            (7, ("Casa", 2200)),
            (8, ("Casa", 8990)),
            (9, ("Casa", 3450)),
            (10, ("Casa", 650)),
        ]);
        // Encomendas do loja.json: (id, estado, linhas (produto, quantidade)).
        let encomendas: [(u32, &str, Linhas); 12] = [
            (1, "entregue", &[(1, 2), (5, 1)]),
            (2, "entregue", &[(4, 1), (5, 1)]),
            (3, "entregue", &[(2, 1), (10, 4)]),
            (4, "cancelada", &[(8, 1)]),
            (5, "entregue", &[(6, 1), (5, 2)]),
            (6, "enviada", &[(3, 1), (7, 2), (1, 1)]),
            (7, "enviada", &[(9, 1), (10, 2)]),
            (8, "pendente", &[(1, 1), (2, 2), (4, 1)]),
            (9, "pendente", &[(7, 1), (10, 2)]),
            (10, "entregue", &[(5, 3), (10, 6)]),
            (11, "enviada", &[(8, 1), (9, 2)]),
            (12, "pendente", &[(4, 2), (1, 3), (10, 1)]),
        ];

        let mut unidades: BTreeMap<u32, u32> = BTreeMap::new();
        let mut receita: BTreeMap<&str, u32> = BTreeMap::new();
        for (id, estado, linhas) in encomendas {
            if estado == "cancelada" {
                println!("encomenda {id} ignorada (cancelada)");
                continue;
            }
            for &(produto, quantidade) in linhas {
                let Some(&(categoria, preco)) = produtos.get(&produto) else {
                    println!("produto {produto} desconhecido");
                    continue;
                };
                *unidades.entry(produto).or_insert(0) += quantidade;
                *receita.entry(categoria).or_insert(0) += preco * quantidade;
            }
        }

        for (produto, n) in &unidades {
            println!("produto {produto:>2}: {n:>2} unidades");
        }
        for (categoria, cent) in &receita {
            println!("{categoria:<11}{:>4},{:02} EUR", cent / 100, cent % 100);
        }
    }

A saída:

    encomenda 4 ignorada (cancelada)
    produto  1:  7 unidades
    produto  2:  3 unidades
    produto  3:  1 unidades
    produto  4:  4 unidades
    produto  5:  7 unidades
    produto  6:  1 unidades
    produto  7:  3 unidades
    produto  8:  1 unidades
    produto  9:  3 unidades
    produto 10: 15 unidades
    Casa        356,90 EUR
    Eletrónica  382,90 EUR
    Livros      175,79 EUR

**Critérios:** a encomenda cancelada não conta; as somas usam entry e or_insert; os mapas de saída são `BTreeMap` (ou as chaves são ordenadas antes de mostrar); os valores batem certo com o loja.json (15 canecas, 382,90 EUR de Eletrónica).

### Exercício 16

O padrão de slice [_, nome, categoria, preco, _] só encaixa quando há exatamente cinco campos e dá nomes aos que interessam. A cadeia let continua só se a categoria for um número e o preço for válido; qualquer falha cai no else e devolve None. preco_para_cent exige dois decimais, o que rejeita "0.5". entry(...).or_default() cria um `Vec` vazio na primeira vez que aparece uma categoria. No módulo 05 vais escrever o mesmo com Result e ?, dizendo também porque é que cada linha falhou.

    use std::collections::BTreeMap;
    use std::fs;

    #[derive(Debug)]
    struct Produto {
        nome: String,
        categoria_id: u32,
        preco_cent: u32,
    }

    fn preco_para_cent(texto: &str) -> Option<u32> {
        if let Some((euros, cent)) = texto.split_once('.')
            && cent.len() == 2
            && let (Ok(euros), Ok(cent)) = (euros.parse::<u32>(), cent.parse::<u32>())
        {
            Some(euros * 100 + cent)
        } else {
            None
        }
    }

    fn ler_linha(linha: &str) -> Option<Produto> {
        let campos: Vec<&str> = linha.split(',').collect();
        if let [_, nome, categoria, preco, _] = campos[..]
            && let Ok(categoria_id) = categoria.parse::<u32>()
            && let Some(preco_cent) = preco_para_cent(preco)
        {
            Some(Produto {
                nome: nome.trim().to_string(),
                categoria_id,
                preco_cent,
            })
        } else {
            None
        }
    }

    fn main() {
        let caminho = concat!(env!("CARGO_MANIFEST_DIR"), "/produtos.csv");
        let mut texto = fs::read_to_string(caminho).expect("falta o produtos.csv");
        texto.push_str("11,Vaso,3,doze,5\n12,Lápis,1,0.5,100\n13,Sem campos\n");

        let mut por_categoria: BTreeMap<u32, Vec<Produto>> = BTreeMap::new();
        let mut rejeitadas = Vec::new();
        for (numero, linha) in texto.lines().enumerate().skip(1) {
            match ler_linha(linha) {
                Some(p) => por_categoria.entry(p.categoria_id).or_default().push(p),
                None => rejeitadas.push(numero + 1),
            }
        }

        for (categoria, produtos) in &mut por_categoria {
            produtos.sort_by_key(|p| p.preco_cent);
            let mut nomes = Vec::new();
            for p in produtos.iter() {
                nomes.push(p.nome.as_str());
            }
            println!("categoria {categoria}: {}", nomes.join(", "));
        }
        println!("linhas rejeitadas: {rejeitadas:?}");
    }

A saída:

    categoria 1: Romance Policial, Livro de Receitas, Atlas Mundial
    categoria 2: Carregador USB-C, Auscultadores Bluetooth, Teclado Mecânico
    categoria 3: Caneca de Cerâmica, Candeeiro de Mesa, Manta de Sofá, Conjunto de Panelas
    linhas rejeitadas: [12, 13, 14]

**Critérios:** nenhum unwrap, expect ou índice que possa entrar em pânico ao ler uma linha; as três linhas inválidas são rejeitadas e as dez boas aceites; cada categoria vem ordenada por preço; os números das linhas rejeitadas estão certos.

## Módulo 05 · Tratamento de erros

### Exercício 17

Cada passo que pode falhar produz um `Result<_, String>` e termina em ?. split_once devolve um Option, que ok_or transforma em Result; a condição dos dois decimais vira Result com bool::ok_or; os erros do parse são ParseIntError, que map_err transforma em String com contexto. A ordem das verificações decide a mensagem: "7.5" passa o ponto mas falha nos decimais.

    fn parse_preco(texto: &str) -> Result<u32, String> {
        let (euros, cent) = texto
            .split_once('.')
            .ok_or(format!("'{texto}': falta o ponto decimal"))?;
        (cent.len() == 2).ok_or(format!("'{texto}': são precisos dois decimais"))?;
        let euros: u32 = euros
            .parse()
            .map_err(|e| format!("'{texto}': euros inválidos ({e})"))?;
        let cent: u32 = cent
            .parse()
            .map_err(|e| format!("'{texto}': cêntimos inválidos ({e})"))?;
        Ok(euros * 100 + cent)
    }

    fn main() {
        for texto in ["12.90", "7.5", "abc", "12,90", "x.50", "0.99"] {
            match parse_preco(texto) {
                Ok(cent) => println!("{texto:>6} -> {cent} cêntimos"),
                Err(e) => println!("{texto:>6} -> erro: {e}"),
            }
        }
    }

A saída:

     12.90 -> 1290 cêntimos
       7.5 -> erro: '7.5': são precisos dois decimais
       abc -> erro: 'abc': falta o ponto decimal
     12,90 -> erro: '12,90': falta o ponto decimal
      x.50 -> erro: 'x.50': euros inválidos (invalid digit found in string)
      0.99 -> 99 cêntimos

**Critérios:** a função devolve `Result<u32, String>` e não tem unwrap, expect nem f64; usa ok_or, bool::ok_or, map_err e ?; cada mensagem inclui o texto original; "0.99" dá 99 cêntimos.

### Exercício 18

O alias type Stocks encurta a assinatura. Os três ? fazem as validações por ordem e saem ao primeiro erro; o stock só é alterado na última linha, depois de todas as verificações, por isso uma venda recusada não lhe toca. O derive(PartialEq) no erro permite comparar resultados inteiros com assert_eq!; para um campo que não interessa, matches! com .. chega.

    use std::collections::HashMap;
    use std::error::Error;
    use std::fmt;

    type Stocks = HashMap<u32, u32>;

    #[derive(Debug, PartialEq)]
    enum ErroVenda {
        ProdutoInexistente(u32),
        QuantidadeInvalida,
        StockInsuficiente { pedido: u32, disponivel: u32 },
    }

    impl fmt::Display for ErroVenda {
        fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
            match self {
                ErroVenda::ProdutoInexistente(id) => write!(f, "o produto {id} não existe"),
                ErroVenda::QuantidadeInvalida => write!(f, "quantidade inválida"),
                ErroVenda::StockInsuficiente { pedido, disponivel } => {
                    write!(f, "pediste {pedido}, mas só há {disponivel}")
                }
            }
        }
    }

    impl Error for ErroVenda {}

    fn vender(stocks: &mut Stocks, id: u32, quantidade: u32) -> Result<u32, ErroVenda> {
        (quantidade > 0).ok_or(ErroVenda::QuantidadeInvalida)?;
        let stock = stocks
            .get_mut(&id)
            .ok_or(ErroVenda::ProdutoInexistente(id))?;
        let restante = stock
            .checked_sub(quantidade)
            .ok_or(ErroVenda::StockInsuficiente {
                pedido: quantidade,
                disponivel: *stock,
            })?;
        *stock = restante;
        Ok(restante)
    }

    fn main() {
        let mut stocks = HashMap::from([(3, 10), (6, 0), (8, 8)]);
        for (id, q) in [(3, 4), (8, 9), (6, 1), (42, 1), (3, 0), (3, 6)] {
            match vender(&mut stocks, id, q) {
                Ok(r) => println!("vender {q} do produto {id}: ok, ficam {r}"),
                Err(e) => println!("vender {q} do produto {id}: erro: {e}"),
            }
        }
    }

    #[cfg(test)]
    mod testes {
        use super::*;

        fn stocks() -> Stocks {
            HashMap::from([(3, 10)])
        }

        #[test]
        fn venda_valida_desconta_o_stock() {
            let mut s = stocks();
            assert_eq!(vender(&mut s, 3, 4), Ok(6));
            assert_eq!(s[&3], 6);
        }

        #[test]
        fn produto_inexistente() {
            assert_eq!(
                vender(&mut stocks(), 42, 1),
                Err(ErroVenda::ProdutoInexistente(42))
            );
        }

        #[test]
        fn stock_insuficiente_nao_altera_o_stock() {
            let mut s = stocks();
            let erro = vender(&mut s, 3, 11).unwrap_err();
            assert!(matches!(
                erro,
                ErroVenda::StockInsuficiente { disponivel: 10, .. }
            ));
            assert_eq!(s[&3], 10);
        }

        #[test]
        fn quantidade_zero_e_invalida() {
            assert_eq!(
                vender(&mut stocks(), 3, 0),
                Err(ErroVenda::QuantidadeInvalida)
            );
        }
    }

A saída de cargo run:

    vender 4 do produto 3: ok, ficam 6
    vender 9 do produto 8: erro: pediste 9, mas só há 8
    vender 1 do produto 6: erro: pediste 1, mas só há 0
    vender 1 do produto 42: erro: o produto 42 não existe
    vender 0 do produto 3: erro: quantidade inválida
    vender 6 do produto 3: ok, ficam 0

A saída de cargo test (a ordem dos testes pode variar, porque correm em paralelo):

    running 4 tests
    test testes::produto_inexistente ... ok
    test testes::venda_valida_desconta_o_stock ... ok
    test testes::stock_insuficiente_nao_altera_o_stock ... ok
    test testes::quantidade_zero_e_invalida ... ok

    test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

**Critérios:** o enum tem as três variantes e implementa Display e Error; vender usa ?, bool::ok_or, ok_or e checked_sub, sem unwrap; uma venda recusada deixa o stock igual; os quatro testes passam com cargo test e o clippy não dá avisos.

### Exercício 19

Com `Box<dyn Error>`, o ? aceita erros de tipos diferentes: as Strings de ok_or e o ParseIntError convertem-se sozinhos. O preço é pago em contexto: a encomenda 3 só diz invalid digit found in string, sem dizer que linha falhou. Para isso, usa map_err com uma mensagem (como no exercício 17) ou um enum próprio (como no 20). No fim, o main propaga o erro: o Rust escreve-o com Debug (por isso aparecem as aspas) e o programa termina com o código 1.

    use std::collections::HashMap;
    use std::error::Error;

    // Cada linha tem o formato "produto x quantidade", por exemplo "5 x 3".
    fn total(texto: &str, precos: &HashMap<u32, u32>) -> Result<u32, Box<dyn Error>> {
        let mut total = 0;
        for linha in texto.lines() {
            let (id, qtd) = linha
                .split_once(" x ")
                .ok_or(format!("linha '{linha}' sem ' x '"))?;
            let id: u32 = id.trim().parse()?;
            let qtd: u32 = qtd.trim().parse()?;
            let preco = precos
                .get(&id)
                .ok_or(format!("produto {id} desconhecido"))?;
            total += preco * qtd;
        }
        Ok(total)
    }

    fn main() -> Result<(), Box<dyn Error>> {
        let precos = HashMap::from([(1, 1290), (2, 1850), (4, 4990), (5, 1490), (10, 650)]);
        let encomendas = [
            "1 x 2\n5 x 1",
            "1 x 1\n2 x 2\n4 x 1",
            "5 x 3\n10 x seis",
            "4 x 1\n7 x 2",
            "10 - 2",
        ];
        for (i, texto) in encomendas.iter().enumerate() {
            match total(texto, &precos) {
                Ok(t) => println!("encomenda {}: {},{:02} EUR", i + 1, t / 100, t % 100),
                Err(e) => println!("encomenda {}: erro: {e}", i + 1),
            }
        }
        // Aqui o erro é propagado: o main termina com Err e código 1.
        let t = total("5 x 0\n99 x 1", &precos)?;
        println!("nunca chega aqui: {t}");
        Ok(())
    }

A saída (o programa termina com o código de saída 1):

    encomenda 1: 40,70 EUR
    encomenda 2: 99,80 EUR
    encomenda 3: erro: invalid digit found in string
    encomenda 4: erro: produto 7 desconhecido
    encomenda 5: erro: linha '10 - 2' sem ' x '
    Error: "produto 99 desconhecido"

**Critérios:** total devolve `Result<u32, Box<dyn Error>>` e usa ? para os três tipos de erro; o main trata os erros das cinco encomendas sem parar e propaga o último; os totais das encomendas válidas são 40,70 e 99,80 EUR.

### Exercício 20

O From<io::Error> deixa o ? converter o erro de leitura; para o ParseIntError, map_err cria a variante Numero com o número da linha, informação que um From não teria. source() devolve a causa guardada, e o main mostra-a por baixo da mensagem. O match final decide o código de saída pela variante do erro. Os testes chamam diretamente ler_linha e stock_baixo, sem passar pelo main.

    use std::error::Error;
    use std::fmt;
    use std::fs;
    use std::io;
    use std::num::ParseIntError;
    use std::process::ExitCode;

    #[derive(Debug)]
    enum ErroCsv {
        Io(io::Error),
        Campos { linha: usize, encontrados: usize },
        Numero { linha: usize, causa: ParseIntError },
    }

    impl fmt::Display for ErroCsv {
        fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
            match self {
                ErroCsv::Io(_) => write!(f, "não consegui ler o ficheiro"),
                ErroCsv::Campos { linha, encontrados } => {
                    write!(f, "linha {linha}: esperava 5 campos, há {encontrados}")
                }
                ErroCsv::Numero { linha, .. } => write!(f, "linha {linha}: stock inválido"),
            }
        }
    }

    impl Error for ErroCsv {
        fn source(&self) -> Option<&(dyn Error + 'static)> {
            match self {
                ErroCsv::Io(e) => Some(e),
                ErroCsv::Numero { causa, .. } => Some(causa),
                ErroCsv::Campos { .. } => None,
            }
        }
    }

    impl From<io::Error> for ErroCsv {
        fn from(e: io::Error) -> Self {
            ErroCsv::Io(e)
        }
    }

    fn ler_linha(numero: usize, linha: &str) -> Result<(String, u32), ErroCsv> {
        let campos: Vec<&str> = linha.split(',').collect();
        if campos.len() != 5 {
            return Err(ErroCsv::Campos {
                linha: numero,
                encontrados: campos.len(),
            });
        }
        let stock = campos[4].trim().parse().map_err(|causa| ErroCsv::Numero {
            linha: numero,
            causa,
        })?;
        Ok((campos[1].to_string(), stock))
    }

    fn stock_baixo(caminho: &str, limite: u32) -> Result<Vec<(String, u32)>, ErroCsv> {
        let texto = fs::read_to_string(caminho)?; // io::Error -> ErroCsv pelo From
        let mut baixos = Vec::new();
        for (i, linha) in texto.lines().enumerate().skip(1) {
            let (nome, stock) = ler_linha(i + 1, linha)?;
            if stock < limite {
                baixos.push((nome, stock));
            }
        }
        Ok(baixos)
    }

    fn main() -> ExitCode {
        let caminho = std::env::args()
            .nth(1)
            .unwrap_or(String::from("produtos.csv"));
        match stock_baixo(&caminho, 10) {
            Ok(baixos) => {
                for (nome, stock) in baixos {
                    println!("{nome}: {stock}");
                }
                ExitCode::SUCCESS
            }
            Err(e) => {
                eprintln!("erro: {e}");
                if let Some(causa) = e.source() {
                    eprintln!("  causa: {causa}");
                }
                match e {
                    ErroCsv::Io(_) => ExitCode::from(2),
                    _ => ExitCode::from(3),
                }
            }
        }
    }

    #[cfg(test)]
    mod testes {
        use super::*;

        #[test]
        fn linha_valida() {
            let (nome, stock) = ler_linha(2, "6,Teclado Mecânico,2,79.00,0").unwrap();
            assert_eq!(nome, "Teclado Mecânico");
            assert_eq!(stock, 0);
        }

        #[test]
        fn faltam_campos() {
            let erro = ler_linha(3, "6,Teclado Mecânico,2").unwrap_err();
            assert!(matches!(
                erro,
                ErroCsv::Campos {
                    linha: 3,
                    encontrados: 3
                }
            ));
            assert!(erro.source().is_none());
        }

        #[test]
        fn stock_nao_numerico_guarda_a_causa() {
            let erro = ler_linha(4, "8,Conjunto de Panelas,3,89.90,oito").unwrap_err();
            assert_eq!(erro.to_string(), "linha 4: stock inválido");
            assert!(erro.source().is_some());
        }

        #[test]
        fn ficheiro_inexistente_da_erro_io() {
            let erro = stock_baixo("nao-existe.csv", 10).unwrap_err();
            assert!(matches!(erro, ErroCsv::Io(_)));
        }
    }

A saída com o produtos.csv (código de saída 0):

    Teclado Mecânico: 0
    Conjunto de Panelas: 8

Com cargo run --bin ex20 -- nao-existe.csv (código de saída 2):

    erro: não consegui ler o ficheiro
      causa: O sistema não conseguiu localizar o ficheiro especificado. (os error 2)

Com um ficheiro em que a terceira linha tem o stock «oito» (código de saída 3):

    erro: linha 3: stock inválido
      causa: invalid digit found in string

A saída de cargo test:

    running 4 tests
    test testes::faltam_campos ... ok
    test testes::linha_valida ... ok
    test testes::ficheiro_inexistente_da_erro_io ... ok
    test testes::stock_nao_numerico_guarda_a_causa ... ok

    test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

**Critérios:** ErroCsv implementa Display, Error (com source) e From<io::Error>; os erros guardam o número da linha; o main devolve ExitCode com 0, 2 ou 3 conforme o caso e escreve os erros com eprintln!; os quatro testes passam; nenhum unwrap fora dos testes.

## Módulo 06 · Genéricos e traits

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

## Módulo 07 · Lifetimes

### Exercício 25

Em maior_nome o resultado pode vir de a ou de b, por isso as duas entradas e a saída partilham `'a`. Em ultima_palavra há uma só referência de entrada, e a regra 2 da elisão dá à saída a lifetime dela.

    // A saída pode vir de a ou de b: as duas entradas e a saída partilham 'a.
    fn maior_nome<'a>(a: &'a str, b: &'a str) -> &'a str {
        if a.chars().count() >= b.chars().count() {
            a
        } else {
            b
        }
    }

    // Uma só referência de entrada: a elisão (regra 2) chega.
    fn ultima_palavra(texto: &str) -> &str {
        match texto.rsplit_once(' ') {
            Some((_, ultima)) => ultima,
            None => texto,
        }
    }

    fn main() {
        let a = String::from("Conjunto de Panelas");
        let b = String::from("Candeeiro de Mesa");
        println!("Maior: {}", maior_nome(&a, &b));
        println!("Última palavra: {}", ultima_palavra(&a));
        println!("Última palavra: {}", ultima_palavra("Atlas"));
    }

A saída:

    Maior: Conjunto de Panelas
    Última palavra: Panelas
    Última palavra: Atlas

**Critérios:** maior_nome tem `<'a>` e `'a` nas duas entradas e na saída; ultima_palavra não tem nenhuma lifetime escrita; o clippy não dá avisos (se anotasses ultima_palavra, dava needless_lifetimes).

### Exercício 26

A struct não copia nada: utilizador e dominio são fatias do texto original. O método devolve `&'a str` e não `&str`: assim o domínio pode viver mais do que o próprio Email. `Option::and_then` aplica analisar só quando há email.

    #[derive(Debug)]
    struct Email<'a> {
        utilizador: &'a str,
        dominio: &'a str,
    }

    impl<'a> Email<'a> {
        // Devolve uma fatia do texto original ('a), não do Email.
        fn dominio(&self) -> &'a str {
            self.dominio
        }
    }

    fn analisar(email: &str) -> Option<Email<'_>> {
        let (utilizador, dominio) = email.split_once('@')?;
        if utilizador.is_empty() || !dominio.contains('.') {
            return None;
        }
        Some(Email {
            utilizador,
            dominio,
        })
    }

    fn main() {
        let clientes = [
            ("Ana Ribeiro", Some("ana.ribeiro@exemplo.pt")),
            ("Bruno Costa", Some("bruno.costa@exemplo.pt")),
            ("Hugo Teixeira", None),
            ("Teste", Some("sem-arroba.pt")),
        ];
        for (nome, email) in clientes {
            match email.and_then(analisar) {
                Some(e) => println!("{nome}: {} em {}", e.utilizador, e.dominio()),
                None => println!("{nome}: sem email válido"),
            }
        }
        println!("{:?}", analisar("eva.martins@exemplo.pt"));
    }

A saída:

    Ana Ribeiro: ana.ribeiro em exemplo.pt
    Bruno Costa: bruno.costa em exemplo.pt
    Hugo Teixeira: sem email válido
    Teste: sem email válido
    Some(Email { utilizador: "eva.martins", dominio: "exemplo.pt" })

**Critérios:** a struct tem `<'a>` e campos `&'a str`; analisar devolve `Option<Email<'_>>` e não cria nenhuma String; o cliente sem email e o email sem @ dão a mesma mensagem, sem pânico.

### Exercício 27

Só `produtos` leva `'a`; o termo fica com uma lifetime própria (elidida), por isso pode morrer antes do resultado. O ciclo guarda o melhor até agora numa `Option<&Produto>`.

    #[derive(Debug, PartialEq)]
    struct Produto {
        nome: String,
        preco_cent: u32,
    }

    // O resultado aponta para dentro de `produtos`; o termo só é lido.
    fn mais_barato_com<'a>(produtos: &'a [Produto], termo: &str) -> Option<&'a Produto> {
        let termo = termo.to_lowercase();
        let mut melhor: Option<&Produto> = None;
        for p in produtos {
            if !p.nome.to_lowercase().contains(&termo) {
                continue;
            }
            match melhor {
                Some(m) if m.preco_cent <= p.preco_cent => {}
                _ => melhor = Some(p),
            }
        }
        melhor
    }

    fn catalogo() -> Vec<Produto> {
        let dados = [
            ("Atlas Mundial", 2999),
            ("Romance Policial", 1290),
            ("Livro de Receitas", 1850),
            ("Teclado Mecânico", 7900),
        ];
        let mut produtos = Vec::new();
        for (nome, preco_cent) in dados {
            produtos.push(Produto {
                nome: nome.to_string(),
                preco_cent,
            });
        }
        produtos
    }

    fn main() {
        let produtos = catalogo();
        let encontrado;
        {
            let termo = String::from("AL");
            encontrado = mais_barato_com(&produtos, &termo);
        } // termo morre aqui; encontrado continua válido
        println!("{encontrado:?}");
        println!("{:?}", mais_barato_com(&produtos, "teclado"));
        println!("{:?}", mais_barato_com(&produtos, "panela"));
    }

    #[cfg(test)]
    mod testes {
        use super::*;

        #[test]
        fn escolhe_o_mais_barato_sem_distinguir_maiusculas() {
            let produtos = catalogo();
            let p = mais_barato_com(&produtos, "al").unwrap();
            assert_eq!(p.nome, "Romance Policial");
        }

        #[test]
        fn devolve_none_quando_nao_existe() {
            let produtos = catalogo();
            assert_eq!(mais_barato_com(&produtos, "panela"), None);
        }

        #[test]
        fn resultado_sobrevive_ao_termo() {
            let produtos = catalogo();
            let p = {
                let termo = String::from("mec");
                mais_barato_com(&produtos, &termo)
            };
            assert_eq!(p.unwrap().preco_cent, 7900);
        }
    }

A saída de cargo run:

    Some(Produto { nome: "Romance Policial", preco_cent: 1290 })
    Some(Produto { nome: "Teclado Mecânico", preco_cent: 7900 })
    None

E a de cargo test --bin ex27:

    running 3 tests
    test testes::devolve_none_quando_nao_existe ... ok
    test testes::resultado_sobrevive_ao_termo ... ok
    test testes::escolhe_o_mais_barato_sem_distinguir_maiusculas ... ok

    test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

**Critérios:** a assinatura é `fn mais_barato_com<'a>(produtos: &'a [Produto], termo: &str) -> Option<&'a Produto>`; se pusesses `'a` também no termo, o main e o terceiro teste deixavam de compilar (E0597); os três testes passam.

### Exercício 28

O tipo `&[&str]` tem duas lifetimes: a do empréstimo da slice e a dos textos lá dentro. Sem anotações, o compilador responde com E0106 (the signature does not say which one of nomes's 2 lifetimes it is borrowed from). Pondo `'a` só nos textos, o índice pode sobreviver ao `Vec`. A função que lê o ficheiro não pode devolver `&str`, porque o texto lido morre no fim dela (seria o E0515): copia tudo para `String`.

    use std::collections::BTreeMap;
    use std::fs;

    // Duas lifetimes de entrada: a da slice (curta) e a dos textos ('a).
    // O índice só depende dos textos, por isso só eles levam 'a.
    fn indice<'a>(nomes: &[&'a str]) -> BTreeMap<&'a str, Vec<&'a str>> {
        let mut mapa: BTreeMap<&str, Vec<&str>> = BTreeMap::new();
        for &nome in nomes {
            for palavra in nome.split(' ') {
                if palavra.chars().count() > 3 {
                    mapa.entry(palavra).or_default().push(nome);
                }
            }
        }
        mapa
    }

    // Lê o ficheiro dentro da função: tem de devolver dados próprios.
    fn indice_do_ficheiro(caminho: &str) -> BTreeMap<String, Vec<String>> {
        let texto = fs::read_to_string(caminho).expect("não consegui ler o ficheiro");
        let mut nomes = Vec::new();
        for linha in texto.lines().skip(1) {
            if let Some(nome) = linha.split(',').nth(1) {
                nomes.push(nome);
            }
        }
        let mut proprio = BTreeMap::new();
        for (palavra, lista) in indice(&nomes) {
            let mut copia = Vec::new();
            for nome in lista {
                copia.push(nome.to_string());
            }
            proprio.insert(palavra.to_string(), copia);
        }
        proprio
    }

    fn main() {
        let texto = String::from("Livro de Receitas\nConjunto de Panelas\nLivro Infantil");
        let idx;
        {
            let nomes: Vec<&str> = texto.lines().collect();
            idx = indice(&nomes);
        } // nomes (o Vec) morre aqui; idx aponta para `texto`, que continua vivo
        println!("{idx:?}");

        let caminho = concat!(env!("CARGO_MANIFEST_DIR"), "/produtos.csv");
        let do_ficheiro = indice_do_ficheiro(caminho);
        println!("{} palavras no índice do ficheiro", do_ficheiro.len());
        println!("Mesa: {:?}", do_ficheiro.get("Mesa"));
    }

A saída:

    {"Conjunto": ["Conjunto de Panelas"], "Infantil": ["Livro Infantil"], "Livro": ["Livro de Receitas", "Livro Infantil"], "Panelas": ["Conjunto de Panelas"], "Receitas": ["Livro de Receitas"]}
    20 palavras no índice do ficheiro
    Mesa: Some(["Candeeiro de Mesa"])

**Critérios:** `fn indice<'a>(nomes: &[&'a str]) -> BTreeMap<&'a str, Vec<&'a str>>` (a slice não leva `'a`); o índice é usado depois de o Vec ser destruído; indice_do_ficheiro devolve só dados próprios e reutiliza indice.

## Módulo 08 · Closures e iteradores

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

## Módulo 09 · Módulos, crates e Cargo

### Exercício 33

Os dois módulos ficam no mesmo ficheiro. separar não tem pub, por isso só o módulo moeda a vê; o campo quantidade também não, por isso só os métodos de Artigo o alteram e o main tem de usar quantidade() e retirar.

    mod moeda {
        /// Formata cêntimos como 12,90 EUR.
        pub fn euros(cent: u32) -> String {
            let (e, c) = separar(cent);
            format!("{e},{c:02} EUR")
        }

        // Privada: só o módulo moeda a usa.
        fn separar(cent: u32) -> (u32, u32) {
            (cent / 100, cent % 100)
        }
    }

    mod stock {
        pub struct Artigo {
            pub nome: String,
            quantidade: u32,
        }

        impl Artigo {
            pub fn new(nome: &str, quantidade: u32) -> Self {
                Artigo {
                    nome: nome.to_string(),
                    quantidade,
                }
            }

            pub fn quantidade(&self) -> u32 {
                self.quantidade
            }

            pub fn retirar(&mut self, n: u32) -> Result<(), String> {
                if n > self.quantidade {
                    return Err(format!("só há {} de {}", self.quantidade, self.nome));
                }
                self.quantidade -= n;
                Ok(())
            }
        }
    }

    use moeda::euros;
    use stock::Artigo;

    fn main() {
        let mut panelas = Artigo::new("Conjunto de Panelas", 8);
        println!("{} custa {}", panelas.nome, euros(8990));
        println!("{:?}", panelas.retirar(3));
        println!("{:?}", panelas.retirar(10));
        println!("Restam {}", panelas.quantidade());
    }

A saída:

    Conjunto de Panelas custa 89,90 EUR
    Ok(())
    Err("só há 5 de Conjunto de Panelas")
    Restam 5

**Critérios:** separar e o campo quantidade são privados; o main usa use para os dois nomes; retirar devolve Err sem alterar a quantidade quando não chega; `artigo.quantidade = 0` no main dá E0616.

### Exercício 34

Cada módulo tem o seu ficheiro: relatorio.rs declara `pub mod formato;` e o conteúdo está em relatorio/formato.rs. A binária é outro crate e usa a biblioteca como uma dependência, pelo nome com `_`. O Cargo.toml só precisa de `name = "loja-mini"`; src/lib.rs e src/main.rs são descobertos sozinhos.

src/lib.rs:

    //! Uma biblioteca mínima da loja.

    pub mod modelo;
    pub mod relatorio;

    pub use modelo::Produto;

src/modelo.rs:

    pub struct Produto {
        pub nome: String,
        pub preco_cent: u32,
        pub stock: u32,
    }

    impl Produto {
        pub fn new(nome: &str, preco_cent: u32, stock: u32) -> Self {
            Produto {
                nome: nome.to_string(),
                preco_cent,
                stock,
            }
        }
    }

src/relatorio.rs:

    pub mod formato;

    use crate::modelo::Produto;

    /// Uma linha por produto e o valor total do stock.
    pub fn inventario(produtos: &[Produto]) -> String {
        let mut texto = String::new();
        for p in produtos {
            texto.push_str(&formato::linha(&p.nome, p.preco_cent, p.stock));
            texto.push('\n');
        }
        let total: u32 = produtos.iter().map(|p| p.preco_cent * p.stock).sum();
        texto.push_str(&format!("Valor do stock: {}", formato::euros(total)));
        texto
    }

src/relatorio/formato.rs:

    pub fn euros(cent: u32) -> String {
        format!("{},{:02} EUR", cent / 100, cent % 100)
    }

    // pub(crate): o relatório usa-a, mas não faz parte da API pública.
    pub(crate) fn linha(nome: &str, preco_cent: u32, stock: u32) -> String {
        format!("{nome:<20} {:>10} x {stock:>3}", euros(preco_cent))
    }

src/main.rs:

    use loja_mini::Produto;
    use loja_mini::relatorio::{formato, inventario};

    fn main() {
        let produtos = [
            Produto::new("Candeeiro de Mesa", 2200, 15),
            Produto::new("Manta de Sofá", 3450, 20),
            Produto::new("Caneca de Cerâmica", 650, 200),
        ];
        println!("{}", inventario(&produtos));
        println!("Só a formatação: {}", formato::euros(3450));
    }

A saída de cargo run:

    Candeeiro de Mesa     22,00 EUR x  15
    Manta de Sofá         34,50 EUR x  20
    Caneca de Cerâmica     6,50 EUR x 200
    Valor do stock: 2320,00 EUR
    Só a formatação: 34,50 EUR

**Critérios:** quatro ficheiros de módulo na árvore certa; `pub use` em lib.rs; a binária importa `loja_mini::Produto`; chamar `formato::linha` na binária dá E0603 (é `pub(crate)`).

### Exercício 35

As structs só declaram os campos que interessam; o serde ignora os outros. O total por cliente acumula-se num HashMap com entry. A ordenação usa cmp ao contrário para o total e depois o nome (then). Os testes usam um JSON pequeno numa raw string (`r#"..."#`), para não dependerem do ficheiro. Cargo.toml (dependências):

    [dependencies]
    serde = { version = "1.0.230", features = ["derive"] }
    serde_json = "1.0.157"

src/main.rs:

    use serde::{Deserialize, Serialize};
    use std::collections::HashMap;
    use std::error::Error;

    #[derive(Deserialize)]
    struct Cliente {
        id: u32,
        nome: String,
    }

    #[derive(Deserialize)]
    struct Linha {
        quantidade: u32,
        preco_unitario_cent: u32,
    }

    #[derive(Deserialize)]
    struct Encomenda {
        cliente_id: u32,
        estado: String,
        linhas: Vec<Linha>,
    }

    #[derive(Deserialize)]
    struct Loja {
        clientes: Vec<Cliente>,
        encomendas: Vec<Encomenda>,
    }

    #[derive(Serialize, Debug, PartialEq)]
    struct TotalCliente {
        nome: String,
        #[serde(rename = "totalCent")]
        total_cent: u32,
    }

    /// Total gasto por cliente (sem encomendas canceladas), do maior para o menor.
    fn totais(loja: &Loja) -> Vec<TotalCliente> {
        let mut por_cliente: HashMap<u32, u32> = HashMap::new();
        for e in loja.encomendas.iter().filter(|e| e.estado != "cancelada") {
            let total: u32 = e
                .linhas
                .iter()
                .map(|l| l.quantidade * l.preco_unitario_cent)
                .sum();
            *por_cliente.entry(e.cliente_id).or_insert(0) += total;
        }
        let mut lista: Vec<TotalCliente> = loja
            .clientes
            .iter()
            .map(|c| TotalCliente {
                nome: c.nome.clone(),
                total_cent: por_cliente.get(&c.id).copied().unwrap_or(0),
            })
            .collect();
        lista.sort_by(|a, b| b.total_cent.cmp(&a.total_cent).then(a.nome.cmp(&b.nome)));
        lista
    }

    fn main() -> Result<(), Box<dyn Error>> {
        let caminho = concat!(env!("CARGO_MANIFEST_DIR"), "/loja.json");
        let texto = std::fs::read_to_string(caminho)?;
        let loja: Loja = serde_json::from_str(&texto)?;
        let lista = totais(&loja);
        for t in &lista {
            println!("{:<15} {:>6}", t.nome, t.total_cent);
        }
        println!("{}", serde_json::to_string_pretty(&lista[..2])?);
        Ok(())
    }

    #[cfg(test)]
    mod testes {
        use super::*;

        const JSON: &str = r#"{
            "clientes": [{"id": 1, "nome": "Ana"}, {"id": 2, "nome": "Bruno"}],
            "encomendas": [
                {"cliente_id": 1, "estado": "entregue",
                 "linhas": [{"quantidade": 2, "preco_unitario_cent": 1290}]},
                {"cliente_id": 1, "estado": "cancelada",
                 "linhas": [{"quantidade": 1, "preco_unitario_cent": 8990}]}
            ]
        }"#;

        #[test]
        fn ignora_canceladas_e_inclui_clientes_sem_encomendas() {
            let loja: Loja = serde_json::from_str(JSON).unwrap();
            let lista = totais(&loja);
            assert_eq!(
                lista[0],
                TotalCliente {
                    nome: "Ana".into(),
                    total_cent: 2580
                }
            );
            assert_eq!(lista[1].total_cent, 0);
        }

        #[test]
        fn serializa_com_o_nome_do_campo_mudado() {
            let t = TotalCliente {
                nome: "Ana".into(),
                total_cent: 2580,
            };
            let json = serde_json::to_string(&t).unwrap();
            assert_eq!(json, r#"{"nome":"Ana","totalCent":2580}"#);
        }

        #[test]
        fn json_invalido_da_erro() {
            assert!(serde_json::from_str::<Loja>(r#"{"clientes": 3}"#).is_err());
        }
    }

A saída de cargo run:

    Bruno Costa      29669
    Diogo Pires      19250
    Ana Ribeiro      18500
    Carla Mendes     15890
    Eva Martins       4750
    Filipe Lopes      3500
    Graça Nunes          0
    Hugo Teixeira        0
    [
      {
        "nome": "Bruno Costa",
        "totalCent": 29669
      },
      {
        "nome": "Diogo Pires",
        "totalCent": 19250
      }
    ]

E a de cargo test (a ordem dos testes pode variar, porque correm em paralelo):

    running 3 tests
    test testes::json_invalido_da_erro ... ok
    test testes::ignora_canceladas_e_inclui_clientes_sem_encomendas ... ok
    test testes::serializa_com_o_nome_do_campo_mudado ... ok

    test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

**Critérios:** as canceladas não contam; todos os clientes aparecem, incluindo os que não têm encomendas; o JSON usa totalCent; os três testes passam; nenhum unwrap fora dos testes (o main devolve Result).

### Exercício 36

O workspace na raiz só tem `[workspace]`; cada pacote herda as versões com `workspace = true`. A dependência opcional só entra na compilação com a feature json, e os dois `#[cfg(...)]` escolhem a função mostrar certa. Cargo.toml da raiz:

    [workspace]
    members = ["nucleo", "cli"]
    resolver = "3"

    [workspace.dependencies]
    serde = { version = "1.0.230", features = ["derive"] }
    serde_json = "1.0.157"

nucleo/Cargo.toml:

    [package]
    name = "nucleo"
    version = "0.1.0"
    edition = "2024"

    [dependencies]
    serde = { workspace = true }
    serde_json = { workspace = true }

nucleo/src/lib.rs:

    //! O núcleo: modelo dos produtos e regras de stock.

    use serde::{Deserialize, Serialize};

    #[derive(Debug, Deserialize, Serialize, PartialEq)]
    pub struct Produto {
        pub id: u32,
        pub nome: String,
        pub stock: u32,
    }

    #[derive(Deserialize)]
    struct Loja {
        produtos: Vec<Produto>,
    }

    /// Lê os produtos de um texto JSON com o formato do loja.json.
    pub fn produtos_de_json(texto: &str) -> Result<Vec<Produto>, serde_json::Error> {
        let loja: Loja = serde_json::from_str(texto)?;
        Ok(loja.produtos)
    }

    /// Produtos com stock abaixo do limite, do menor para o maior stock.
    pub fn stock_baixo(produtos: &[Produto], limite: u32) -> Vec<&Produto> {
        let mut baixos: Vec<_> = produtos.iter().filter(|p| p.stock < limite).collect();
        baixos.sort_by_key(|p| p.stock);
        baixos
    }

    #[cfg(test)]
    mod testes {
        use super::*;

        #[test]
        fn ordena_e_filtra() {
            let json = r#"{"produtos": [
                {"id": 1, "nome": "A", "stock": 9},
                {"id": 2, "nome": "B", "stock": 0},
                {"id": 3, "nome": "C", "stock": 50}]}"#;
            let produtos = produtos_de_json(json).unwrap();
            let ids: Vec<u32> = stock_baixo(&produtos, 10).iter().map(|p| p.id).collect();
            assert_eq!(ids, vec![2, 1]);
        }
    }

cli/Cargo.toml:

    [package]
    name = "cli"
    version = "0.1.0"
    edition = "2024"

    [dependencies]
    nucleo = { path = "../nucleo" }
    serde_json = { workspace = true, optional = true }

    [features]
    json = ["dep:serde_json"]

cli/src/main.rs:

    use std::process::ExitCode;

    const LOJA: &str = concat!(env!("CARGO_MANIFEST_DIR"), "/../loja.json");

    fn main() -> ExitCode {
        let args: Vec<String> = std::env::args().skip(1).collect();
        let limite = match args.as_slice() {
            [comando, n] if comando == "stock-baixo" => match n.parse::<u32>() {
                Ok(n) => n,
                Err(_) => {
                    eprintln!("limite inválido: {n}");
                    return ExitCode::FAILURE;
                }
            },
            _ => {
                eprintln!("uso: cli stock-baixo <limite>");
                return ExitCode::FAILURE;
            }
        };
        let texto = std::fs::read_to_string(LOJA).expect("não consegui ler loja.json");
        let produtos = nucleo::produtos_de_json(&texto).expect("loja.json inválido");
        let baixos = nucleo::stock_baixo(&produtos, limite);
        mostrar(&baixos);
        ExitCode::SUCCESS
    }

    #[cfg(feature = "json")]
    fn mostrar(baixos: &[&nucleo::Produto]) {
        println!("{}", serde_json::to_string_pretty(baixos).unwrap());
    }

    #[cfg(not(feature = "json"))]
    fn mostrar(baixos: &[&nucleo::Produto]) {
        for p in baixos {
            println!("{:>3} {}", p.stock, p.nome);
        }
    }

A saída de cargo run -p cli -- stock-baixo 16:

      0 Teclado Mecânico
      8 Conjunto de Panelas
     10 Atlas Mundial
     15 Candeeiro de Mesa

E a de cargo run -p cli --features json -- stock-baixo 9:

    [
      {
        "id": 6,
        "nome": "Teclado Mecânico",
        "stock": 0
      },
      {
        "id": 8,
        "nome": "Conjunto de Panelas",
        "stock": 8
      }
    ]

E a de cargo tree -p cli --depth 1, sem e com a feature (sem o caminho de cada pacote local):

    cli v0.1.0
    └── nucleo v0.1.0

    cli v0.1.0
    ├── nucleo v0.1.0
    └── serde_json v1.0.157

**Critérios:** as versões do serde estão só em `[workspace.dependencies]`; o teste do núcleo passa (cargo test --workspace); a CLI devolve código 1 com argumentos errados; sem a feature, o serde_json não é dependência direta da CLI.

## Módulo 10 · Testes, documentação e qualidade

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

## Módulo 11 · Smart pointers e mutabilidade interior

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

## Módulo 12 · Concorrência

### Exercício 45

Cada thread recebe, por move, o nome e o vetor da sua categoria, e devolve um tuplo pelo join. Como o main faz join pela ordem de criação, a saída é sempre a mesma, mesmo que as threads acabem por outra ordem.

    use std::thread;

    fn main() {
        // (categoria, [(preço em cêntimos, stock)]) dos produtos da loja
        let categorias = vec![
            ("Livros", vec![(1290, 40), (1850, 25), (2999, 10)]),
            ("Eletrónica", vec![(4990, 30), (1490, 100), (7900, 0)]),
            ("Casa", vec![(2200, 15), (8990, 8), (3450, 20), (650, 200)]),
        ];

        let mut handles = Vec::new();
        for (nome, produtos) in categorias {
            handles.push(thread::spawn(move || {
                let valor: u32 = produtos.iter().map(|(preco, stock)| preco * stock).sum();
                (nome, valor)
            }));
        }

        let mut total = 0;
        for handle in handles {
            let (nome, valor) = handle.join().expect("a thread falhou");
            println!("{nome:<11} {:>5},{:02} EUR", valor / 100, valor % 100);
            total += valor;
        }
        println!("{:<11} {:>5},{:02} EUR", "Total", total / 100, total % 100);
    }

A saída:

    Livros       1278,40 EUR
    Eletrónica   2987,00 EUR
    Casa         3039,20 EUR
    Total        7304,60 EUR

**Critérios:** uma thread por categoria com move; os valores voltam pelo join (sem variáveis partilhadas); o total é 7304,60 EUR; o join trata o caso de pânico (expect ou match).

### Exercício 46

Cada ciclo for sobre um recetor termina quando todos os emissores desse canal forem largados. O tx_encomendas é largado quando a thread da etapa 1 acaba (foi movido para a closure), e isso termina o for da etapa 2; quando a etapa 2 acaba, larga o tx_linhas e termina o for do main. Como cada canal tem um só emissor, as mensagens chegam pela ordem em que foram enviadas.

    use std::sync::mpsc;
    use std::thread;

    struct Encomenda {
        id: u32,
        estado: &'static str,
        total_cent: u32,
    }

    fn main() {
        let (tx_encomendas, rx_encomendas) = mpsc::channel::<Encomenda>();
        let (tx_linhas, rx_linhas) = mpsc::channel::<String>();

        // Etapa 1: produz as encomendas da loja.
        let produtor = thread::spawn(move || {
            let dados = [
                (1, "entregue", 4070),
                (2, "entregue", 6480),
                (3, "entregue", 4450),
                (4, "cancelada", 8990),
                (5, "entregue", 10880),
                (6, "enviada", 8689),
                (7, "enviada", 4750),
                (8, "pendente", 9980),
                (9, "pendente", 3500),
                (10, "entregue", 8370),
                (11, "enviada", 15890),
                (12, "pendente", 14500),
            ];
            for (id, estado, total_cent) in dados {
                let e = Encomenda {
                    id,
                    estado,
                    total_cent,
                };
                tx_encomendas.send(e).expect("a etapa 2 fechou");
            }
        }); // tx_encomendas é largado aqui: a etapa 2 sabe que acabou

        // Etapa 2: ignora as canceladas e formata as outras em euros.
        let formatador = thread::spawn(move || {
            let mut soma = 0;
            for e in rx_encomendas {
                if e.estado == "cancelada" {
                    continue;
                }
                soma += e.total_cent;
                let linha = format!(
                    "#{:<2} {:<9} {:>4},{:02} EUR",
                    e.id,
                    e.estado,
                    e.total_cent / 100,
                    e.total_cent % 100
                );
                tx_linhas.send(linha).expect("o main fechou");
            }
            soma
        });

        // Etapa 3 (main): escreve as linhas pela ordem em que chegam.
        for linha in rx_linhas {
            println!("{linha}");
        }
        produtor.join().unwrap();
        let soma = formatador.join().unwrap();
        println!("Total sem canceladas: {},{:02} EUR", soma / 100, soma % 100);
    }

A saída:

    #1  entregue    40,70 EUR
    #2  entregue    64,80 EUR
    #3  entregue    44,50 EUR
    #5  entregue   108,80 EUR
    #6  enviada     86,89 EUR
    #7  enviada     47,50 EUR
    #8  pendente    99,80 EUR
    #9  pendente    35,00 EUR
    #10 entregue    83,70 EUR
    #11 enviada    158,90 EUR
    #12 pendente   145,00 EUR
    Total sem canceladas: 915,59 EUR

**Critérios:** dois canais e duas threads além do main; a encomenda 4 não aparece; nenhum emissor fica vivo depois de a sua etapa acabar (o programa termina); total 915,59 EUR.

### Exercício 47

Toda a verificação e o desconto acontecem com o `Mutex` trancado, por isso duas threads nunca veem o mesmo stock «antigo». O ? com map_err e ok_or_else (módulo 05) devolve os erros sem tocar no stock. O alias type Stock encurta as assinaturas.

    use std::collections::HashMap;
    use std::sync::Mutex;
    use std::thread;

    type Stock = Mutex<HashMap<String, u32>>;

    /// Reserva `qtd` unidades e devolve quantas ficam, ou um erro sem mexer no stock.
    fn reservar(stock: &Stock, produto: &str, qtd: u32) -> Result<u32, String> {
        let mut stock = stock.lock().map_err(|_| "stock envenenado".to_string())?;
        let atual = stock
            .get_mut(produto)
            .ok_or_else(|| format!("{produto} não existe"))?;
        if *atual < qtd {
            return Err(format!("só há {atual} de {produto}"));
        }
        *atual -= qtd;
        Ok(*atual)
    }

    fn stock_inicial() -> Stock {
        Mutex::new(HashMap::from([
            ("Conjunto de Panelas".to_string(), 8),
            ("Teclado Mecânico".to_string(), 0),
        ]))
    }

    /// Oito clientes pedem 3 unidades ao mesmo tempo; devolve quantos conseguiram.
    fn corrida(stock: &Stock) -> usize {
        thread::scope(|s| {
            let handles: Vec<_> = (0..8)
                .map(|_| s.spawn(|| reservar(stock, "Conjunto de Panelas", 3).is_ok()))
                .collect();
            handles
                .into_iter()
                .map(|h| h.join().unwrap())
                .filter(|&ok| ok)
                .count()
        })
    }

    fn main() {
        let stock = stock_inicial();
        println!("8 clientes pediram 3 panelas: {} aceites", corrida(&stock));
        println!("{:?}", reservar(&stock, "Conjunto de Panelas", 3));
        println!("{:?}", reservar(&stock, "Conjunto de Panelas", 2));
        println!("{:?}", reservar(&stock, "Teclado Mecânico", 1));
        println!("{:?}", reservar(&stock, "Caneca Azul", 1));
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        #[test]
        fn reserva_normal_desconta_o_stock() {
            let stock = stock_inicial();
            assert_eq!(reservar(&stock, "Conjunto de Panelas", 5), Ok(3));
        }

        #[test]
        fn falta_de_stock_nao_altera_nada() {
            let stock = stock_inicial();
            assert!(reservar(&stock, "Conjunto de Panelas", 9).is_err());
            assert_eq!(reservar(&stock, "Conjunto de Panelas", 8), Ok(0));
        }

        #[test]
        fn produto_inexistente_e_erro() {
            let stock = stock_inicial();
            assert_eq!(
                reservar(&stock, "Caneca Azul", 1),
                Err("Caneca Azul não existe".to_string())
            );
        }

        #[test]
        fn nunca_vende_mais_do_que_ha() {
            let stock = stock_inicial();
            assert_eq!(corrida(&stock), 2);
            assert_eq!(reservar(&stock, "Conjunto de Panelas", 0), Ok(2));
        }
    }

A saída de cargo run:

    8 clientes pediram 3 panelas: 2 aceites
    Err("só há 2 de Conjunto de Panelas")
    Ok(0)
    Err("só há 0 de Teclado Mecânico")
    Err("Caneca Azul não existe")

E a de cargo test:

    running 4 tests
    test tests::falta_de_stock_nao_altera_nada ... ok
    test tests::nunca_vende_mais_do_que_ha ... ok
    test tests::produto_inexistente_e_erro ... ok
    test tests::reserva_normal_desconta_o_stock ... ok
    test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out

**Critérios:** a verificação e o desconto ficam dentro do mesmo lock; os erros não alteram o stock; o teste da corrida dá sempre 2 aceites (corre cargo test várias vezes); os quatro testes passam.

### Exercício 48

O deadlock aparecia se uma thread trancasse Lisboa e depois Porto enquanto outra trancava Porto e depois Lisboa. Trancar sempre pelo id mais baixo dá uma ordem global: quem tranca o 1 primeiro passa à frente e a outra espera, sem ciclo. Depois de trancar, escolhe-se qual dos dois guardas é a origem e qual é o destino. Os 5000 iniciais chegam para que nenhuma transferência falhe, seja qual for a ordem em que as threads correm, por isso a saída é sempre a mesma.

    use std::sync::Mutex;
    use std::sync::atomic::{AtomicU32, Ordering};
    use std::thread;

    struct Armazem {
        id: u32,
        nome: &'static str,
        stock: Mutex<u32>,
    }

    static TRANSFERENCIAS: AtomicU32 = AtomicU32::new(0);

    /// Move `qtd` unidades de um armazém para outro, sem deadlocks:
    /// tranca sempre primeiro o armazém com o id mais baixo.
    fn transferir(de: &Armazem, para: &Armazem, qtd: u32) -> Result<(), String> {
        if de.id == para.id {
            return Err("origem e destino iguais".to_string());
        }
        let (primeiro, segundo) = if de.id < para.id {
            (de, para)
        } else {
            (para, de)
        };
        let mut a = primeiro.stock.lock().unwrap();
        let mut b = segundo.stock.lock().unwrap();
        let (origem, destino) = if de.id < para.id {
            (&mut *a, &mut *b)
        } else {
            (&mut *b, &mut *a)
        };
        if *origem < qtd {
            return Err(format!("{} só tem {}", de.nome, origem));
        }
        *origem -= qtd;
        *destino += qtd;
        TRANSFERENCIAS.fetch_add(1, Ordering::Relaxed);
        Ok(())
    }

    fn main() {
        let armazens = [
            Armazem {
                id: 1,
                nome: "Lisboa",
                stock: Mutex::new(5000),
            },
            Armazem {
                id: 2,
                nome: "Porto",
                stock: Mutex::new(5000),
            },
            Armazem {
                id: 3,
                nome: "Faro",
                stock: Mutex::new(5000),
            },
        ];
        let [lisboa, porto, faro] = &armazens;

        // Quatro threads em sentidos opostos: com a ordem errada isto bloqueava.
        let trabalhos = [
            (lisboa, porto, 1),
            (porto, lisboa, 1),
            (porto, faro, 2),
            (faro, porto, 2),
        ];
        thread::scope(|s| {
            for (de, para, qtd) in trabalhos {
                s.spawn(move || {
                    for _ in 0..1000 {
                        transferir(de, para, qtd).expect("há stock de sobra");
                    }
                });
            }
        });

        let mut total = 0;
        for a in &armazens {
            let stock = *a.stock.lock().unwrap();
            println!("{:<7} {stock}", a.nome);
            total += stock;
        }
        println!("total: {total} (tem de ser 15000)");
        println!("transferências: {}", TRANSFERENCIAS.load(Ordering::Relaxed));
        println!("{:?}", transferir(faro, lisboa, 6000));
        println!("{:?}", transferir(faro, faro, 1));
    }

A saída:

    Lisboa  5000
    Porto   5000
    Faro    5000
    total: 15000 (tem de ser 15000)
    transferências: 4000
    Err("Faro só tem 5000")
    Err("origem e destino iguais")

**Critérios:** os dois `Mutex` são trancados sempre pela ordem do id; o programa termina (sem deadlock) e o total continua 15000; 4000 transferências contadas no atómico; as transferências inválidas devolvem Err.

## Módulo 13 · Async com Tokio

### Exercício 49

Cada .await espera que o future acabe antes de passar à linha seguinte, por isso a versão sequencial soma os três tempos. O join! põe os três futures a avançar ao mesmo tempo na mesma tarefa e só acaba quando o último (os portes, 300 ms) termina.

    use std::time::{Duration, Instant};
    use tokio::time::sleep;

    async fn verificar_stock() -> bool {
        sleep(Duration::from_millis(200)).await;
        true
    }

    async fn calcular_portes() -> u32 {
        sleep(Duration::from_millis(300)).await;
        450 // 4,50 EUR
    }

    async fn validar_pagamento() -> bool {
        sleep(Duration::from_millis(100)).await;
        true
    }

    fn ms(inicio: Instant) -> u128 {
        (inicio.elapsed().as_millis() + 50) / 100 * 100
    }

    #[tokio::main]
    async fn main() {
        let inicio = Instant::now();
        let stock = verificar_stock().await;
        let portes = calcular_portes().await;
        let pago = validar_pagamento().await;
        println!(
            "sequencial: stock={stock} portes={portes} pago={pago} em ~{} ms",
            ms(inicio)
        );

        let inicio = Instant::now();
        let (stock, portes, pago) =
            tokio::join!(verificar_stock(), calcular_portes(), validar_pagamento());
        println!(
            "join!:      stock={stock} portes={portes} pago={pago} em ~{} ms",
            ms(inicio)
        );
    }

A saída:

    sequencial: stock=true portes=450 pago=true em ~600 ms
    join!:      stock=true portes=450 pago=true em ~300 ms

**Critérios:** as três funções são async e usam tokio::time::sleep (não std::thread::sleep); a versão com join! demora ~300 ms; os valores devolvidos são os mesmos nas duas versões.

### Exercício 50

timeout devolve Ok com o valor do future ou Err se o tempo acabar; o future do Livros do Sul é largado (cancelado) aos 250 ms. O join! espera pelos três timeouts, que acabam todos até aos 250 ms. Um alias de tipo encurta a assinatura.

    use std::time::Duration;
    use tokio::time::{sleep, timeout};

    type Oferta = (&'static str, u32);

    // Simula um fornecedor que demora `ms` milissegundos a dar o preço.
    async fn pedir_preco(fornecedor: &'static str, ms: u64, preco_cent: u32) -> Oferta {
        sleep(Duration::from_millis(ms)).await;
        (fornecedor, preco_cent)
    }

    #[tokio::main]
    async fn main() {
        let limite = Duration::from_millis(250);
        let (a, b, c) = tokio::join!(
            timeout(limite, pedir_preco("Papelaria Norte", 100, 2899)),
            timeout(limite, pedir_preco("Livros do Sul", 400, 2499)),
            timeout(limite, pedir_preco("Distribuidora Centro", 200, 2950)),
        );

        let mut respostas = Vec::new();
        for r in [a, b, c] {
            match r {
                Ok((nome, preco)) => {
                    println!("{nome:<21} {preco:>5} cêntimos");
                    respostas.push((nome, preco));
                }
                Err(_) => println!("um fornecedor não respondeu a tempo"),
            }
        }
        match respostas.iter().min_by_key(|(_, preco)| *preco) {
            Some((nome, preco)) => println!("melhor oferta: {nome}, {preco} cêntimos"),
            None => println!("nenhuma oferta"),
        }
    }

A saída:

    Papelaria Norte        2899 cêntimos
    um fornecedor não respondeu a tempo
    Distribuidora Centro   2950 cêntimos
    melhor oferta: Papelaria Norte, 2899 cêntimos

**Critérios:** os três pedidos correm ao mesmo tempo (o programa demora cerca de 250 ms, não 700); o Err do timeout é tratado sem unwrap; a melhor oferta é escolhida só entre as respostas que chegaram.

### Exercício 51

A tarefa do gestor é a única que toca no stock, por isso não há `Mutex`: os pedidos chegam um a um pelo canal e cada resposta volta pelo seu oneshot. O ? em reservar converte os erros de envio e de receção em String, e o último ? desembrulha o `Result` que veio na resposta. `#[tokio::test]` cria um runtime para cada teste.

    use tokio::sync::{mpsc, oneshot};

    type Resposta = oneshot::Sender<Result<u32, String>>;
    type Gestor = mpsc::Sender<(u32, Resposta)>;

    /// Lança a tarefa que é dona do stock e devolve o emissor para lhe fazer pedidos.
    fn iniciar_gestor(mut stock: u32) -> Gestor {
        let (tx, mut rx) = mpsc::channel::<(u32, Resposta)>(16);
        tokio::spawn(async move {
            while let Some((qtd, resposta)) = rx.recv().await {
                let r = if qtd <= stock {
                    stock -= qtd;
                    Ok(stock)
                } else {
                    Err(format!("só há {stock}"))
                };
                let _ = resposta.send(r);
            }
        });
        tx
    }

    /// Pede uma reserva ao gestor e espera pela resposta.
    async fn reservar(gestor: &Gestor, qtd: u32) -> Result<u32, String> {
        let (tx, rx) = oneshot::channel();
        gestor
            .send((qtd, tx))
            .await
            .map_err(|_| "o gestor terminou".to_string())?;
        rx.await.map_err(|_| "sem resposta".to_string())?
    }

    #[tokio::main]
    async fn main() {
        let gestor = iniciar_gestor(8); // Conjunto de Panelas
        println!("{:?}", reservar(&gestor, 5).await);
        println!("{:?}", reservar(&gestor, 4).await);
        println!("{:?}", reservar(&gestor, 3).await);
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        #[tokio::test]
        async fn reserva_desconta() {
            let gestor = iniciar_gestor(8);
            assert_eq!(reservar(&gestor, 5).await, Ok(3));
        }

        #[tokio::test]
        async fn recusa_sem_alterar() {
            let gestor = iniciar_gestor(8);
            assert_eq!(reservar(&gestor, 9).await, Err("só há 8".to_string()));
            assert_eq!(reservar(&gestor, 8).await, Ok(0));
        }

        #[tokio::test]
        async fn dez_clientes_ao_mesmo_tempo() {
            let gestor = iniciar_gestor(8);
            let mut handles = Vec::new();
            for _ in 0..10 {
                let g = gestor.clone();
                handles.push(tokio::spawn(async move { reservar(&g, 1).await.is_ok() }));
            }
            let mut aceites = 0;
            for h in handles {
                if h.await.unwrap() {
                    aceites += 1;
                }
            }
            assert_eq!(aceites, 8);
            assert_eq!(reservar(&gestor, 1).await, Err("só há 0".to_string()));
        }
    }

A saída de cargo run:

    Ok(3)
    Err("só há 3")
    Ok(0)

E a de cargo test:

    running 3 tests
    test tests::dez_clientes_ao_mesmo_tempo ... ok
    test tests::recusa_sem_alterar ... ok
    test tests::reserva_desconta ... ok
    test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out

**Critérios:** o stock só existe dentro da tarefa do gestor; reservar não usa unwrap; os três testes passam, incluindo os 8 aceites em 10 pedidos concorrentes.

### Exercício 52

O servidor faz accept num ciclo e lança uma tarefa por ligação; a tabela de preços vive num `Arc` partilhado pelas tarefas. A função responder não é async (só trata texto), o que facilita testá-la. Os clientes correm ao mesmo tempo com join!, mas cada um devolve as suas linhas num `Vec`, por isso a saída sai pela ordem A, B, C. Quando o main regressa, o runtime termina e larga a tarefa do servidor, que liberta a porta.

    use std::collections::HashMap;
    use std::sync::Arc;
    use tokio::io::{AsyncBufReadExt, AsyncWriteExt, BufReader};
    use tokio::net::{TcpListener, TcpStream};

    const ENDERECO: &str = "127.0.0.1:4401";

    fn euros(cent: u32) -> String {
        format!("{},{:02} EUR", cent / 100, cent % 100)
    }

    fn responder(linha: &str, precos: &HashMap<u32, (&str, u32)>) -> String {
        match linha.split_once(' ') {
            Some(("PRECO", id)) => match id.trim().parse::<u32>() {
                Ok(id) => match precos.get(&id) {
                    Some((nome, cent)) => format!("{nome}: {}", euros(*cent)),
                    None => format!("ERRO produto {id} desconhecido"),
                },
                Err(_) => "ERRO id inválido".to_string(),
            },
            _ => "ERRO comando desconhecido".to_string(),
        }
    }

    async fn servidor(listener: TcpListener) {
        let precos: Arc<HashMap<u32, (&str, u32)>> = Arc::new(HashMap::from([
            (1, ("Romance Policial", 1290)),
            (4, ("Auscultadores Bluetooth", 4990)),
            (10, ("Caneca de Cerâmica", 650)),
        ]));
        loop {
            let Ok((socket, _)) = listener.accept().await else {
                continue;
            };
            let precos = Arc::clone(&precos);
            tokio::spawn(async move {
                let (leitor, mut escritor) = socket.into_split();
                let mut linhas = BufReader::new(leitor).lines();
                while let Ok(Some(linha)) = linhas.next_line().await {
                    if linha == "SAIR" {
                        break;
                    }
                    let resposta = responder(&linha, &precos) + "\n";
                    if escritor.write_all(resposta.as_bytes()).await.is_err() {
                        break;
                    }
                }
            });
        }
    }

    async fn cliente(nome: &str, pedidos: &[&str]) -> std::io::Result<Vec<String>> {
        let socket = TcpStream::connect(ENDERECO).await?;
        let (leitor, mut escritor) = socket.into_split();
        let mut linhas = BufReader::new(leitor).lines();
        let mut saida = Vec::new();
        for pedido in pedidos {
            escritor.write_all(format!("{pedido}\n").as_bytes()).await?;
            let resposta = linhas.next_line().await?.unwrap_or_default();
            saida.push(format!("{nome} > {pedido:<10} < {resposta}"));
        }
        escritor.write_all(b"SAIR\n").await?;
        Ok(saida)
    }

    #[tokio::main]
    async fn main() -> std::io::Result<()> {
        let listener = TcpListener::bind(ENDERECO).await?;
        tokio::spawn(servidor(listener));

        let (a, b, c) = tokio::join!(
            cliente("A", &["PRECO 1", "PRECO 10"]),
            cliente("B", &["PRECO 4", "PRECO 99"]),
            cliente("C", &["PRECO x", "LISTAR"]),
        );
        for linha in [a?, b?, c?].concat() {
            println!("{linha}");
        }
        Ok(()) // o runtime termina e leva consigo a tarefa do servidor
    }

A saída:

    A > PRECO 1    < Romance Policial: 12,90 EUR
    A > PRECO 10   < Caneca de Cerâmica: 6,50 EUR
    B > PRECO 4    < Auscultadores Bluetooth: 49,90 EUR
    B > PRECO 99   < ERRO produto 99 desconhecido
    C > PRECO x    < ERRO id inválido
    C > LISTAR     < ERRO comando desconhecido

**Critérios:** uma tarefa por ligação; os quatro tipos de resposta estão certos; os clientes usam a mesma ligação para os dois pedidos e terminam com SAIR; o programa termina sozinho e a porta 4401 fica livre.

## Módulo 14 · Macros, unsafe e FFI

### Exercício 53

O primeiro braço trata o caso de uma só expressão e acaba a recursão; o segundo exige pelo menos mais uma ($(...),+) e chama maximo! com o resto. Os {{ ... }} duplos fazem a expansão ser um bloco, que pode ter variáveis: assim cada expressão é avaliada uma vez, mesmo que tenha efeitos.

    // Devolve a maior de uma ou mais expressões.
    macro_rules! maximo {
        ($x:expr $(,)?) => {
            $x
        };
        ($x:expr, $($resto:expr),+ $(,)?) => {{
            let a = $x;
            let b = maximo!($($resto),+);
            if a > b { a } else { b }
        }};
    }

    fn main() {
        println!("um só: {}", maximo!(1290));
        println!("livros: {}", maximo!(1290, 1850, 2999));
        println!("casa: {}", maximo!(2200, 8990, 3450, 650,));
        let stock = [40, 25, 10, 30];
        println!(
            "maior stock: {}",
            maximo!(stock[0], stock[1], stock[2], stock[3])
        );
    }

A saída:

    um só: 1290
    livros: 2999
    casa: 8990
    maior stock: 40

**Critérios:** dois braços, um deles recursivo; aceita a vírgula final; cada argumento é avaliado uma só vez; funciona com qualquer tipo que tenha PartialOrd e seja Copy.

### Exercício 54

O padrão captura o nome do enum (ident) e pares variante => texto (ident e literal) numa repetição. A mesma repetição aparece quatro vezes na expansão: nas variantes, na constante TODOS, nos braços de de_texto e nos braços do Display. Os testes ficam no mesmo ficheiro e usam o código gerado como se tivesse sido escrito à mão.

    use std::fmt;

    // Gera o enum, o Display e a conversão a partir do texto.
    macro_rules! estados {
        ($nome:ident { $($variante:ident => $texto:literal),+ $(,)? }) => {
            #[derive(Debug, Clone, Copy, PartialEq)]
            enum $nome {
                $($variante),+
            }

            impl $nome {
                const TODOS: &'static [$nome] = &[$($nome::$variante),+];

                fn de_texto(s: &str) -> Option<$nome> {
                    match s {
                        $($texto => Some($nome::$variante),)+
                        _ => None,
                    }
                }
            }

            impl fmt::Display for $nome {
                fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
                    let texto = match self {
                        $($nome::$variante => $texto),+
                    };
                    f.write_str(texto)
                }
            }
        };
    }

    estados!(Estado {
        Pendente => "pendente",
        Enviada => "enviada",
        Entregue => "entregue",
        Cancelada => "cancelada",
    });

    fn main() {
        for e in Estado::TODOS {
            println!("{e:?} -> {e}");
        }
        println!("{:?}", Estado::de_texto("enviada"));
        println!("{:?}", Estado::de_texto("perdida"));
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        #[test]
        fn display_usa_o_texto() {
            assert_eq!(Estado::Cancelada.to_string(), "cancelada");
        }

        #[test]
        fn de_texto_e_display_sao_inversos() {
            for &e in Estado::TODOS {
                assert_eq!(Estado::de_texto(&e.to_string()), Some(e));
            }
        }

        #[test]
        fn texto_desconhecido_da_none() {
            assert_eq!(Estado::de_texto("Pendente"), None);
        }
    }

A saída de cargo run:

    Pendente -> pendente
    Enviada -> enviada
    Entregue -> entregue
    Cancelada -> cancelada
    Some(Enviada)
    None

E a de cargo test:

    running 3 tests
    test tests::de_texto_e_display_sao_inversos ... ok
    test tests::display_usa_o_texto ... ok
    test tests::texto_desconhecido_da_none ... ok
    test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out

**Critérios:** a macro gera o enum, TODOS, de_texto e Display a partir de uma só lista; acrescentar um estado é mudar uma linha; os três testes passam.

### Exercício 55

A declaração usa a convenção "system" e só compila no Windows. A função segura regiao esconde o unsafe: cria um buffer do tamanho máximo, passa o ponteiro e o tamanho certos, trata o 0 como falha e retira o \0 final antes de converter de UTF-16. A saída abaixo é a da máquina onde o curso foi escrito; noutra máquina mostra a região dessa máquina.

    #[cfg(windows)]
    mod windows {
        // LOCALE_NAME_MAX_LENGTH na documentação da Microsoft.
        const MAXIMO: usize = 85;

        #[link(name = "kernel32")]
        unsafe extern "system" {
            fn GetUserDefaultLocaleName(nome: *mut u16, tamanho: i32) -> i32;
        }

        /// Nome da região do utilizador (por exemplo "pt-PT"), ou None se falhar.
        pub fn regiao() -> Option<String> {
            let mut buffer = [0_u16; MAXIMO];
            // SEGURANÇA: o buffer tem MAXIMO posições e é isso que dizemos à função.
            let n = unsafe { GetUserDefaultLocaleName(buffer.as_mut_ptr(), MAXIMO as i32) };
            if n == 0 {
                return None;
            }
            // n conta o \0 final.
            String::from_utf16(&buffer[..n as usize - 1]).ok()
        }
    }

    #[cfg(windows)]
    fn main() {
        match windows::regiao() {
            Some(r) => println!("região do utilizador: {r} ({} caracteres)", r.len()),
            None => println!("a chamada falhou"),
        }
    }

    #[cfg(not(windows))]
    fn main() {
        println!("só no Windows");
    }

A saída:

    região do utilizador: pt-PT (5 caracteres)

**Critérios:** o bloco extern é unsafe e tem `#[link(name = "kernel32")]`; o tamanho passado à função é o do buffer; o resultado 0 dá None; o \0 não aparece na String; há um main para os outros sistemas.

### Exercício 56

O assert garante 0 <= a <= b <= n antes de qualquer código unsafe, por isso as três fatias ficam dentro de v e não se sobrepõem: é exatamente a condição de que from_raw_parts_mut precisa. O tipo devolvido (alias Tres) liga as três fatias ao empréstimo de v, e o compilador impede que v seja usado enquanto elas existirem. As três fatias são `Send`, por isso cada uma pode ir para a sua thread do scope.

    use std::slice;
    use std::thread;

    type Tres<'a> = (&'a mut [u32], &'a mut [u32], &'a mut [u32]);

    /// Parte `v` em três fatias mutáveis: [..a], [a..b] e [b..].
    ///
    /// Entra em pânico se não for a <= b <= v.len().
    fn dividir_em_tres(v: &mut [u32], a: usize, b: usize) -> Tres<'_> {
        assert!(a <= b && b <= v.len(), "limites inválidos: {a}, {b}");
        let n = v.len();
        let p = v.as_mut_ptr();
        // SEGURANÇA: as três fatias estão dentro de v e não se sobrepõem,
        // porque 0 <= a <= b <= n; o empréstimo de v cobre as três.
        unsafe {
            (
                slice::from_raw_parts_mut(p, a),
                slice::from_raw_parts_mut(p.add(a), b - a),
                slice::from_raw_parts_mut(p.add(b), n - b),
            )
        }
    }

    fn main() {
        // Preços dos produtos, por categoria: livros, eletrónica, casa.
        let mut precos = [1290, 1850, 2999, 4990, 1490, 7900, 2200, 8990, 3450, 650];
        let (livros, eletronica, casa) = dividir_em_tres(&mut precos, 3, 6);

        // Cada categoria recebe a sua promoção numa thread própria.
        thread::scope(|s| {
            s.spawn(|| livros.iter_mut().for_each(|p| *p = *p * 90 / 100));
            s.spawn(|| eletronica.iter_mut().for_each(|p| *p = *p * 80 / 100));
            s.spawn(|| casa.iter_mut().for_each(|p| *p -= 50));
        });
        println!("{precos:?}");
    }

    #[cfg(test)]
    mod tests {
        use super::*;

        #[test]
        fn tres_partes_certas() {
            let mut v = [1, 2, 3, 4, 5];
            let (a, b, c) = dividir_em_tres(&mut v, 1, 3);
            assert_eq!((a.len(), b.len(), c.len()), (1, 2, 2));
            b[0] = 20;
            c[1] = 50;
            assert_eq!(v, [1, 20, 3, 4, 50]);
        }

        #[test]
        fn partes_vazias_sao_validas() {
            let mut v = [1, 2];
            let (a, b, c) = dividir_em_tres(&mut v, 0, 2);
            assert_eq!((a.len(), b.len(), c.len()), (0, 2, 0));
        }

        #[test]
        #[should_panic(expected = "limites inválidos")]
        fn limites_trocados_entram_em_panico() {
            let mut v = [1, 2, 3];
            dividir_em_tres(&mut v, 2, 1);
        }
    }

A saída de cargo run:

    [1161, 1665, 2699, 3992, 1192, 6320, 2150, 8940, 3400, 600]

E a de cargo test:

    running 3 tests
    test tests::limites_trocados_entram_em_panico - should panic ... ok
    test tests::partes_vazias_sao_validas ... ok
    test tests::tres_partes_certas ... ok
    test result: ok. 3 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out

**Critérios:** o unsafe só aparece dentro de dividir_em_tres e depois do assert; não usa split_at_mut; o comentário SEGURANÇA explica a ausência de sobreposição; os três testes passam, incluindo o should_panic.

## Módulo 15 · Projeto final

### Exercício 57

O cálculo fica na biblioteca: para cada cliente, filtra as suas encomendas não canceladas e usa fold para contar e somar ao mesmo tempo. Em calculo.rs, acrescenta Cliente ao use crate::modelo e esta função:

    /// Para cada cliente: quantas encomendas (sem as canceladas) e quanto gastou.
    pub fn resumo_clientes(loja: &Loja) -> Vec<(&Cliente, usize, u64)> {
        loja.clientes
            .iter()
            .map(|c| {
                let dele = loja
                    .encomendas
                    .iter()
                    .filter(|e| e.cliente_id == c.id && e.estado != Estado::Cancelada);
                let (n, total) = dele.fold((0, 0), |(n, t), e| (n + 1, t + e.total_cent()));
                (c, n, total)
            })
            .collect()
    }

Em main.rs, uma variante nova no enum Comando:

        /// Lista os clientes, com o número de encomendas e o total gasto
        Clientes,

E o braço correspondente no match de executar; o email `Option<String>` passa a `Option<&str>` com as_deref, para o unwrap_or poder dar um texto fixo:

            Comando::Clientes => {
                for (c, n, total) in calculo::resumo_clientes(&loja) {
                    let email = c.email.as_deref().unwrap_or("(sem email)");
                    println!(
                        "{:<14} {:<8} {:<24} {n:>2} enc. {:>7} EUR",
                        c.nome,
                        c.cidade,
                        email,
                        euros(total)
                    );
                }
            }

A saída de cargo run -- clientes:

    Ana Ribeiro    Lisboa   ana.ribeiro@exemplo.pt    3 enc.  185,00 EUR
    Bruno Costa    Porto    bruno.costa@exemplo.pt    3 enc.  296,69 EUR
    Carla Mendes   Braga    carla.mendes@exemplo.pt   1 enc.  158,90 EUR
    Diogo Pires    Lisboa   diogo.pires@exemplo.pt    2 enc.  192,50 EUR
    Eva Martins    Coimbra  eva.martins@exemplo.pt    1 enc.   47,50 EUR
    Filipe Lopes   Porto    filipe.lopes@exemplo.pt   1 enc.   35,00 EUR
    Graça Nunes    Faro     graca.nunes@exemplo.pt    0 enc.    0,00 EUR
    Hugo Teixeira  Lisboa   (sem email)               0 enc.    0,00 EUR

**Critérios:** o cálculo está na biblioteca e devolve dados (não escreve); as encomendas canceladas não contam; o Hugo aparece com «(sem email)» e a Graça com 0 encomendas; cargo clippy sem avisos.

### Exercício 58

Basta acrescentar serde::Serialize ao derive de Relatorio (os `BTreeMap<String, u64>` já são serializáveis e saem por ordem). A variante Relatorio passa a ter um campo:

        /// Totais por categoria e por mês, sem as encomendas canceladas
        Relatorio {
            /// Escreve o relatório em JSON
            #[arg(long)]
            json: bool,
        },

No match, o braço antigo passa a Comando::Relatorio { json: false } e acrescenta-se o novo. O ? funciona porque LojaErro já tem From<serde_json::Error>:

            Comando::Relatorio { json: true } => {
                let r = calculo::relatorio(&loja);
                println!("{}", serde_json::to_string_pretty(&r)?);
            }

O teste, em tests/integracao.rs:

    #[test]
    fn relatorio_em_json() {
        let saida = Command::new(env!("CARGO_BIN_EXE_loja"))
            .args(["relatorio", "--json"])
            .output()
            .expect("correr o loja");
        assert!(saida.status.success());
        let v: serde_json::Value = serde_json::from_slice(&saida.stdout).unwrap();
        assert_eq!(v["total_cent"], 91559);
        assert_eq!(v["encomendas"], 11);
        assert_eq!(v["por_categoria"]["Casa"], 35690);
    }

A saída de cargo run -- relatorio --json:

    {
      "encomendas": 11,
      "por_categoria": {
        "Casa": 35690,
        "Eletrónica": 38290,
        "Livros": 17579
      },
      "por_mes": {
        "2025-01": 10550,
        "2025-02": 4450,
        "2025-03": 19569,
        "2025-04": 18230,
        "2025-05": 24260,
        "2025-06": 14500
      },
      "total_cent": 91559
    }

E o teste a passar (cargo test --test integracao relatorio_em_json):

    running 1 test
    test relatorio_em_json ... ok
    test result: ok. 1 passed; 0 failed; 0 ignored; 0 measured; 5 filtered out; finished in 0.04s

**Critérios:** Relatorio deriva Serialize; sem --json a saída é a de antes; o JSON é válido e o teste lê-o com serde_json::Value em vez de comparar texto.

### Exercício 59

Um `BTreeMap` acumula as unidades e a receita por produto; depois passa-se a um vetor, ordena-se por unidades e receita, decrescentes, e corta-se com truncate. O filter_map ignora ids que não existam nos produtos.

    /// Os n produtos mais vendidos (em unidades, sem as canceladas), com a receita.
    /// Em caso de empate, primeiro o de maior receita.
    pub fn mais_vendidos(loja: &Loja, n: usize) -> Vec<(&Produto, u32, u64)> {
        let mut vendas: BTreeMap<u32, (u32, u64)> = BTreeMap::new();
        let validas = loja
            .encomendas
            .iter()
            .filter(|e| e.estado != Estado::Cancelada);
        for e in validas {
            for l in &e.linhas {
                let (qtd, receita) = vendas.entry(l.produto_id).or_default();
                *qtd += l.quantidade;
                *receita += l.total_cent();
            }
        }
        let mut lista: Vec<(&Produto, u32, u64)> = vendas
            .into_iter()
            .filter_map(|(id, (qtd, receita))| Some((loja.produto(id)?, qtd, receita)))
            .collect();
        lista.sort_by(|a, b| b.1.cmp(&a.1).then(b.2.cmp(&a.2)));
        lista.truncate(n);
        lista
    }

O teste unitário, no mod tests de calculo.rs:

        #[test]
        fn top_tres_com_desempate_pela_receita() {
            let caminho = concat!(env!("CARGO_MANIFEST_DIR"), "/dados/loja.json");
            let loja = Loja::carregar(std::path::Path::new(caminho)).unwrap();
            let top: Vec<(u32, u32)> = mais_vendidos(&loja, 3)
                .iter()
                .map(|(p, qtd, _)| (p.id, *qtd))
                .collect();
            assert_eq!(top, [(10, 15), (5, 7), (1, 7)]);
        }

A variante e o braço em main.rs:

        /// Os produtos mais vendidos
        Top {
            #[arg(long, default_value_t = 3)]
            n: usize,
        },

            Comando::Top { n } => {
                let top = calculo::mais_vendidos(&loja, n);
                for (i, (p, qtd, receita)) in top.iter().enumerate() {
                    let receita = euros(*receita);
                    println!("{}. {:<24} {qtd:>3} un. {receita:>7} EUR", i + 1, p.nome);
                }
            }

A saída de cargo run -- top --n 5:

    1. Caneca de Cerâmica        15 un.   97,50 EUR
    2. Carregador USB-C           7 un.  104,30 EUR
    3. Romance Policial           7 un.   90,30 EUR
    4. Auscultadores Bluetooth    4 un.  199,60 EUR
    5. Manta de Sofá              3 un.  103,50 EUR

**Critérios:** só contam as encomendas não canceladas; o desempate pela receita põe o Carregador USB-C antes do Romance Policial; --n muda o número de linhas; o teste passa.

### Exercício 60

A regra mais importante é validar tudo antes de alterar a loja: a função constrói as linhas num vetor à parte e só depois de todas as verificações desconta o stock e acrescenta a encomenda. Assim, um erro a meio nunca deixa a loja meio alterada. Em erros.rs, as variantes novas e os braços do Display:

        /// Não há nenhum produto com este id.
        ProdutoDesconhecido(u32),
        /// O pedido é maior do que o stock.
        StockInsuficiente {
            produto: String,
            pedido: u32,
            disponivel: u32,
        },

                LojaErro::ProdutoDesconhecido(id) => write!(f, "o produto {id} não existe"),
                LojaErro::StockInsuficiente {
                    produto,
                    pedido,
                    disponivel,
                } => write!(f, "{produto}: pediste {pedido}, só há {disponivel}"),

Em calculo.rs (com Linha acrescentado ao use crate::modelo):

    /// Cria uma encomenda pendente e desconta o stock. Valida tudo antes de mudar
    /// alguma coisa: se der erro, a loja fica igual. Devolve o id da encomenda.
    pub fn criar_encomenda(
        loja: &mut Loja,
        cliente: u32,
        pedidos: &[(u32, u32)],
        data: &str,
    ) -> Result<u32, LojaErro> {
        if loja.cliente(cliente).is_none() {
            return Err(LojaErro::ClienteDesconhecido(cliente));
        }
        let mut linhas = Vec::new();
        for &(produto_id, quantidade) in pedidos {
            let p = loja
                .produto(produto_id)
                .ok_or(LojaErro::ProdutoDesconhecido(produto_id))?;
            // Soma o que já foi pedido deste produto noutras linhas do mesmo pedido.
            let total_pedido: u32 = pedidos
                .iter()
                .filter(|(id, _)| *id == produto_id)
                .map(|(_, q)| q)
                .sum();
            if total_pedido > p.stock {
                return Err(LojaErro::StockInsuficiente {
                    produto: p.nome.clone(),
                    pedido: total_pedido,
                    disponivel: p.stock,
                });
            }
            linhas.push(Linha {
                produto_id,
                quantidade,
                preco_unitario_cent: p.preco_cent,
            });
        }
        // Tudo validado: agora sim, altera a loja.
        for l in &linhas {
            if let Some(p) = loja.produtos.iter_mut().find(|p| p.id == l.produto_id) {
                p.stock -= l.quantidade;
            }
        }
        let id = loja.encomendas.iter().map(|e| e.id).max().unwrap_or(0) + 1;
        loja.encomendas.push(Encomenda {
            id,
            cliente_id: cliente,
            data: data.to_string(),
            estado: Estado::Pendente,
            linhas,
        });
        Ok(id)
    }

Os testes, no mod tests de calculo.rs:

        fn loja_real() -> Loja {
            let caminho = concat!(env!("CARGO_MANIFEST_DIR"), "/dados/loja.json");
            Loja::carregar(std::path::Path::new(caminho)).unwrap()
        }

        #[test]
        fn nova_encomenda_desconta_o_stock() {
            let mut loja = loja_real();
            let id =
                criar_encomenda(&mut loja, 7, &[(3, 2), (10, 1)], "2025-06-15").unwrap();
            assert_eq!(id, 13);
            assert_eq!(loja.produto(3).unwrap().stock, 8);
            assert_eq!(loja.encomendas.last().unwrap().total_cent(), 2 * 2999 + 650);
        }

        #[test]
        fn stock_insuficiente_nao_altera_nada() {
            let mut loja = loja_real();
            // 6 + 6 Atlas, mas só há 10: o erro vem antes de mexer no stock.
            let r = criar_encomenda(&mut loja, 7, &[(3, 6), (10, 1), (3, 6)], "2025-06-15");
            assert!(matches!(
                r,
                Err(LojaErro::StockInsuficiente { pedido: 12, .. })
            ));
            assert_eq!(loja.produto(3).unwrap().stock, 10);
            assert_eq!(loja.produto(10).unwrap().stock, 200);
            assert_eq!(loja.encomendas.len(), 12);
        }

        #[test]
        fn produto_e_cliente_desconhecidos() {
            let mut loja = loja_real();
            let r = criar_encomenda(&mut loja, 7, &[(99, 1)], "2025-06-15");
            assert!(matches!(r, Err(LojaErro::ProdutoDesconhecido(99))));
            let r = criar_encomenda(&mut loja, 42, &[(1, 1)], "2025-06-15");
            assert!(matches!(r, Err(LojaErro::ClienteDesconhecido(42))));
        }

Em main.rs, a variante (com um `Vec<(u32, u32)>` e um value_parser próprio, a função produto_e_qtd), a função e o braço:

        /// Cria uma encomenda pendente e grava os dados num ficheiro novo
        NovaEncomenda {
            #[arg(long)]
            cliente: u32,
            /// Produto e quantidade, como 3:2 (repete a opção para mais produtos)
            #[arg(long = "produto", required = true, value_parser = produto_e_qtd)]
            produtos: Vec<(u32, u32)>,
            /// Data no formato AAAA-MM-DD
            #[arg(long)]
            data: String,
            /// Ficheiro onde gravar a loja atualizada
            #[arg(long)]
            saida: PathBuf,
        },

    fn produto_e_qtd(texto: &str) -> Result<(u32, u32), String> {
        let (id, qtd) = texto
            .split_once(':')
            .ok_or_else(|| format!("esperava produto:quantidade, recebi {texto}"))?;
        let id = id.parse().map_err(|_| format!("id inválido: {id}"))?;
        let qtd: u32 = qtd
            .parse()
            .map_err(|_| format!("quantidade inválida: {qtd}"))?;
        if qtd == 0 {
            return Err("a quantidade tem de ser pelo menos 1".to_string());
        }
        Ok((id, qtd))
    }

            Comando::NovaEncomenda {
                cliente,
                produtos,
                data,
                saida,
            } => {
                let mut loja = loja;
                let id = calculo::criar_encomenda(&mut loja, cliente, &produtos, &data)?;
                let json = serde_json::to_string_pretty(&loja)?;
                fs::write(&saida, json + "\n").map_err(|fonte| LojaErro::Io {
                    caminho: saida.display().to_string(),
                    fonte,
                })?;
                let e = loja.encomendas.last().expect("acabou de ser criada");
                println!("encomenda {id} criada: {} EUR", euros(e.total_cent()));
                println!("dados gravados em {}", saida.display());
            }

A saída de cargo run -- nova-encomenda --cliente 7 --produto 3:2 --produto 10:1 --data 2025-06-15 --saida loja-nova.json:

    encomenda 13 criada: 66,48 EUR
    dados gravados em loja-nova.json

E as consultas ao ficheiro novo (o stock do Atlas Mundial passou de 10 para 8):

    #13  2025-06-15  Graça Nunes    pendente    66,48 EUR
    1 encomenda, total 66,48 EUR

     id  produto                  categoria     preço  stock
      1  Romance Policial         Livros        12,90     40
      2  Livro de Receitas        Livros        18,50     25
      3  Atlas Mundial            Livros        29,99      8
    3 produtos

Os erros: um pedido de 5 + 4 panelas quando só há 8 (a loja não é gravada) e um --produto sem quantidade:

    erro: Conjunto de Panelas: pediste 9, só há 8

    error: invalid value '3' for '--produto <PRODUTOS>': esperava produto:quantidade, recebi 3

    For more information, try '--help'.

**Critérios:** nenhuma alteração antes de todas as validações (o teste do stock insuficiente prova-o); as linhas repetidas do mesmo produto somam-se; o id é o maior existente mais 1; o ficheiro original nunca é reescrito; os três testes passam e o clippy não se queixa.

## Fontes oficiais

- The Rust Programming Language (o livro): https://doc.rust-lang.org/book/
- Rust by Example: https://doc.rust-lang.org/rust-by-example/
- Documentação da biblioteca padrão: https://doc.rust-lang.org/std/
- Rustlings (exercícios oficiais): https://github.com/rust-lang/rustlings
