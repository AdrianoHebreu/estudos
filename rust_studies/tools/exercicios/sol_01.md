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
