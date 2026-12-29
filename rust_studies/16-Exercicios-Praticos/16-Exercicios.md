# 16 Exercícios práticos

São 60 exercícios, quatro por módulo (do 01 ao 15), numerados de 1 a 60 pela ordem das aulas. Cada aula indica com **PRATICAR** os seus exercícios. Em cada módulo vão do mais fácil ao mais difícil, e o nível está indicado: Iniciante, Intermédio ou Avançado.

Resolve cada exercício num projeto teu (cargo new exNN) ou num ficheiro novo em src/bin de um projeto de treino. Um exercício só está feito quando cargo build não dá erros nem avisos, cargo clippy não se queixa e, quando o enunciado pede testes, cargo test passa. Só consultas as soluções do módulo 18 depois de tentares.

## Módulo 01 · Variáveis, tipos e controlo de fluxo

### Exercício 1 · Etiquetas de preço

**Nível:** Iniciante

Guarda num array de tuplos quatro produtos da loja, cada um com nome, preço em cêntimos e stock: Romance Policial (1290, 40), Teclado Mecânico (7900, 0), Conjunto de Panelas (8990, 8) e Caneca de Cerâmica (650, 200). Percorre o array com for e escreve uma linha por produto: o nome alinhado à esquerda em 22 caracteres, o preço em euros com vírgula e dois decimais alinhado à direita em 7 caracteres, a palavra EUR e o estado. O estado é «esgotado» com stock 0, «stock baixo» abaixo de 10 e «disponível» nos outros casos, e calcula-se com um if usado como expressão. Não uses f64: obtém os euros e os cêntimos com / e % sobre o inteiro.

    Romance Policial        12,90 EUR  disponível
    Teclado Mecânico        79,00 EUR  esgotado
    Conjunto de Panelas     89,90 EUR  stock baixo
    Caneca de Cerâmica       6,50 EUR  disponível

### Exercício 2 · Subtotal, portes e total

**Nível:** Iniciante

Escreve três funções: total_linha(preco_cent, quantidade) devolve o valor de uma linha; portes(subtotal_cent) devolve 0 quando o subtotal chega a 50 EUR (5000 cêntimos) e 399 nos outros casos; euros(cent) devolve uma `String` como «86,89 EUR» (usa format!). Nenhuma das funções usa return: todas devolvem a última expressão. Com elas, mostra a encomenda 6 (1 Atlas Mundial a 2999, 2 Candeeiro de Mesa a 2200 e 1 Romance Policial a 1290) e a encomenda 7 (1 Manta de Sofá a 3450 e 2 Caneca de Cerâmica a 650), com os valores alinhados à direita em 10 caracteres:

    Encomenda 6
      subtotal  86,89 EUR
      portes     0,00 EUR
      total     86,89 EUR
    Encomenda 7
      subtotal  47,50 EUR
      portes     3,99 EUR
      total     51,49 EUR

### Exercício 3 · Vendas sem stock negativo

**Nível:** Intermédio

O Atlas Mundial tem 10 unidades em stock (um `u32`). Processa as vendas [3, 4, 5, 2, 1] por ordem. Para cada venda, usa checked_sub e let-else: se o stock não chega, escreve que a venda foi recusada, conta-a e passa à seguinte com continue; se chega, atualiza o stock. No fim, mostra o stock e o número de vendas recusadas. O programa não pode entrar em pânico nem dar a volta ao valor em nenhum modo de compilação.

    venda de 3 aceite: ficam 7
    venda de 4 aceite: ficam 3
    venda de 5 recusada: só há 3
    venda de 2 aceite: ficam 1
    venda de 1 aceite: ficam 0
    stock final: 0, vendas recusadas: 1

### Exercício 4 · Interpretar pedidos em texto

**Nível:** Avançado

Os pedidos chegam como texto no formato id:quantidade. Escreve uma função produto(id: u32) que, com um match, devolve Some((nome, preco_cent)) para os produtos 1 (Romance Policial, 1290), 4 (Auscultadores Bluetooth, 4990), 5 (Carregador USB-C, 1490) e 10 (Caneca de Cerâmica, 650), e None para qualquer outro id. Processa a lista ["5:3", "10:x", "11:1", "1:2", "abc", "4:999999999", "10:6"] e, para cada pedido, distingue quatro falhas com let-else ou cadeias let: falta o «:», o id ou a quantidade não são números, o produto não existe, ou o valor não cabe num `u32` (usa checked_mul e checked_add, que devolvem None quando transbordam). Soma as linhas aceites e mostra o total no fim. Escreve o pedido alinhado à esquerda em 12 caracteres:

    5:3          -> Carregador USB-C x 3 = 44,70 EUR
    10:x         -> id ou quantidade não é um número
    11:1         -> produto 11 não existe
    1:2          -> Romance Policial x 2 = 25,80 EUR
    abc          -> formato inválido (esperava id:quantidade)
    4:999999999  -> recusado: valor demasiado grande
    10:6         -> Caneca de Cerâmica x 6 = 39,00 EUR
    3 linhas aceites, total 109,50 EUR

## Módulo 02 · Ownership e borrowing

### Exercício 5 · Emprestar em vez de mover

**Nível:** Iniciante

Este programa não compila (dois erros E0382):

    fn mostrar(nome: String) {
        println!("Produto: {nome}");
    }

    fn main() {
        let nome = String::from("Candeeiro de Mesa");
        mostrar(nome);
        mostrar(nome);
        println!("{} bytes", nome.len());
    }

Corrige-o sem usar clone: muda o parâmetro de mostrar e a forma como a função é chamada. Explica numa frase porque é que a versão original falha na segunda chamada. A saída esperada:

    Produto: Candeeiro de Mesa
    Produto: Candeeiro de Mesa
    17 bytes

### Exercício 6 · Vender e repor com &mut

**Nível:** Intermédio

Os stocks do Romance Policial, do Livro de Receitas e do Atlas Mundial estão num array [40, 25, 10]. Escreve vender(stock: &mut u32, quantidade: u32) -> bool, que retira a quantidade e devolve true quando há stock suficiente, e não mexe no stock e devolve false quando não há. Escreve também repor_todos(stocks: &mut [u32], unidades: u32), que soma as unidades a todos os elementos do slice. No main, vende 4 e depois 7 unidades do Atlas Mundial (passa &mut stocks[2]) e repõe 5 unidades em todos:

    vender 4 Atlas: true, stock 6
    vender 7 Atlas: false, stock 6
    depois de repor: [45, 30, 11]

### Exercício 7 · Base e extensão de um nome de ficheiro

**Nível:** Intermédio

Escreve dividir_nome(nome: &str) -> (&str, &str), que devolve a parte antes do último ponto e a parte depois dele, sem criar nenhuma `String` (usa rfind e slices). Sem ponto, a base é o nome inteiro e a extensão é "". Testa com os literais "relatorio-2025-03.csv", "LEIA-ME" e "copia.tar.gz" e com uma `String` criada com String::from("loja.json"), todos no mesmo array:

    relatorio-2025-03.csv -> base "relatorio-2025-03", extensão "csv"
    LEIA-ME -> base "LEIA-ME", extensão ""
    copia.tar.gz -> base "copia.tar", extensão "gz"
    loja.json -> base "loja", extensão "json"

### Exercício 8 · Três erros do borrow checker

**Nível:** Avançado

Este programa dá três erros: E0502, E0382 e E0499. Para cada um, identifica a linha, explica a regra que viola e corrige-o com a menor mudança possível, sem clone e sem mudar o que o programa escreve. A função total deve continuar a somar os preços, mas sem ficar com o vetor.

    fn total(precos: Vec<u32>) -> u32 {
        let mut soma = 0;
        for p in precos {
            soma += p;
        }
        soma
    }

    fn main() {
        let mut precos = vec![1290, 1850, 2999];
        let primeiro = &precos[0];
        precos.push(4990);
        println!("primeiro: {primeiro}");

        let t = total(precos);
        println!("total: {t}, quantos: {}", precos.len());

        let mut nome = String::from("Atlas");
        let a = &mut nome;
        let b = &mut nome;
        a.push_str(" Mundial");
        b.push('!');
        println!("{nome}");
    }

A saída do programa corrigido:

    primeiro: 1290
    total: 11129, quantos: 4
    Atlas Mundial!

## Módulo 03 · Structs, enums e pattern matching

### Exercício 9 · Um Produto com métodos

**Nível:** Iniciante

Define uma struct Produto com nome (`String`), preco_cent e stock (`u32`), com derive(Debug). No impl, escreve a função associada new(nome: &str, preco_cent: u32, stock: u32) -> Self e três métodos: preco_euros(&self) -> String (como «79,00 EUR»), em_stock(&self) -> bool e aplicar_desconto(&mut self, percentagem: u32), que reduz o preço com aritmética de inteiros. Cria o Teclado Mecânico (7900, stock 0) e a Manta de Sofá (3450, stock 20), mostra-os, aplica 25% ao teclado e 10% à manta e mostra os preços novos e a manta com {:?}:

    Teclado Mecânico a 79,00 EUR, em stock: false
    Manta de Sofá a 34,50 EUR, em stock: true
    Com desconto: 59,25 EUR e 31,05 EUR
    Produto { nome: "Manta de Sofá", preco_cent: 3105, stock: 20 }

### Exercício 10 · O ciclo de vida de uma encomenda

**Nível:** Intermédio

Define o enum Estado com as variantes Pendente, Enviada { transportadora: String }, Entregue(String) (a data) e Cancelada { motivo: String }, com derive(Debug, Clone, PartialEq). Escreve dois métodos: avancar(self) -> Estado, que passa de Pendente para Enviada pela «CTT», de Enviada para Entregue a «2025-06-10» e deixa Entregue e Cancelada como estão; e pode_cancelar(&self) -> bool, escrito com matches!, verdadeiro só para Pendente e Enviada. Começa em Pendente e avança quatro vezes, mostrando o estado antes de cada passo. Depois cria uma encomenda cancelada por «sem stock», mostra o motivo com if let e confirma com == que avancar não a altera:

    1: Pendente (pode cancelar: true)
    2: Enviada { transportadora: "CTT" } (pode cancelar: true)
    3: Entregue("2025-06-10") (pode cancelar: false)
    4: Entregue("2025-06-10") (pode cancelar: false)
    encomenda 4 cancelada: sem stock
    continua igual: true

### Exercício 11 · Clientes com e sem email

**Nível:** Intermédio

Define uma struct Cliente com nome, email (`Option<String>`) e cidade. A função associada new recebe três `&str`, e um email vazio ("") fica None. Escreve o método dominio(&self) -> Option<&str>, que devolve a parte do email depois do @, ou None quando não há email (usa uma cadeia let com split_once, sem unwrap). Cria a Ana Ribeiro (Lisboa), a Graça Nunes (Faro), o Hugo Teixeira (Lisboa, sem email) e o Diogo Pires (Lisboa), com os emails da loja, e mostra o domínio de cada um. Conta os clientes de Lisboa com email usando um match com destruturação da struct e uma guarda:

    Ana Ribeiro (Lisboa): domínio exemplo.pt
    Graça Nunes (Faro): domínio exemplo.pt
    Hugo Teixeira (Lisboa): sem email
    Diogo Pires (Lisboa): domínio exemplo.pt
    clientes de Lisboa com email: 2

### Exercício 12 · Regras de desconto com padrões

**Nível:** Avançado

Cada linha de encomenda tem produto_id, quantidade e preco_cent. Escreve desconto(linha: &Linha) -> (u32, String), que devolve a percentagem e o motivo com **um só match** sobre o tuplo (produto_id, quantidade), por esta ordem: quantidade 0 é «linha vazia» (0%); 6 ou mais canecas (produto 10) têm 20% (usa @ com um intervalo aberto, 6..); 3 ou mais unidades de um livro (produtos 1 a 3) têm 10% (usa @ e uma guarda); um produto em promoção tem a percentagem que a função promocao(id) -> Option<u32> devolver (só o 6, com 15%), com uma guarda if let; o resto não tem desconto. Aplica-o às linhas (1, 2, 1290), (2, 3, 1850), (10, 6, 650), (6, 1, 7900), (5, 0, 1490) e (4, 1, 4990) e mostra o total:

    produto  1:  2580 ->  2580  sem desconto
    produto  2:  5550 ->  4995  livro 2, 3 unidades: 10%
    produto 10:  3900 ->  3120  6 canecas: 20%
    produto  6:  7900 ->  6715  promoção: 15%
    produto  5:     0 ->     0  linha vazia
    produto  4:  4990 ->  4990  sem desconto
    total: 224,00 EUR

## Módulo 04 · Coleções e strings

### Exercício 13 · Os três produtos mais caros

**Nível:** Iniciante

Cria um `Vec` de tuplos (nome, preço em cêntimos, stock) com sete produtos da loja: Romance Policial (1290, 40), Atlas Mundial (2999, 10), Auscultadores Bluetooth (4990, 30), Teclado Mecânico (7900, 0), Candeeiro de Mesa (2200, 15), Conjunto de Panelas (8990, 8) e Caneca de Cerâmica (650, 200). Tira os produtos sem stock com retain, ordena do mais caro para o mais barato (sort_by_key e reverse) e mostra os três primeiros com um slice. Por fim, mostra o resultado de get(5), de get(6) e de try_remove(9), para veres que nenhum entra em pânico:

    6 produtos com stock
    Os três mais caros:
      Conjunto de Panelas       89,90 EUR
      Auscultadores Bluetooth   49,90 EUR
      Atlas Mundial             29,99 EUR
    posição 5: Some(("Caneca de Cerâmica", 650, 200))
    posição 6: None
    remover a posição 9: None

### Exercício 14 · Abreviar nomes com acentos

**Nível:** Intermédio

Escreve abreviar(nome: &str, max: usize) -> String, que devolve o nome igual se tiver até max caracteres e, se for maior, os primeiros max - 1 caracteres seguidos de «…» (contas em caracteres, não em bytes, para nunca cortar um «â» a meio). Escreve também iniciais(nome: &str) -> String, com as primeiras letras das palavras que começam por maiúscula («Caneca de Cerâmica» dá «CC»). Para os quatro nomes Atlas Mundial, Teclado Mecânico, Caneca de Cerâmica e Auscultadores Bluetooth, mostra o nome abreviado a 12 caracteres, o número de bytes, o número de caracteres e as iniciais:

    Atlas Mundi… 13 bytes 13 chars  AM
    Teclado Mec… 17 bytes 16 chars  TM
    Caneca de C… 19 bytes 18 chars  CC
    Auscultador… 23 bytes 23 chars  AB

### Exercício 15 · Unidades por produto e receita por categoria

**Nível:** Intermédio

Guarda os produtos do loja.json num `HashMap` de id para (categoria, preço em cêntimos) e as doze encomendas num array de (id, estado, linhas), em que as linhas são pares (produto, quantidade) copiados do loja.json. Ignorando a encomenda cancelada, soma as unidades vendidas de cada produto e a receita de cada categoria com a API entry, em dois `BTreeMap`, para que a saída saia ordenada. Um produto que não exista no mapa deve ser assinalado sem parar o programa (usa let-else):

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

### Exercício 16 · Ler o CSV sem entrar em pânico

**Nível:** Avançado

Copia o 00-Introducao/dados/produtos.csv para a pasta do teu projeto e lê-o com fs::read_to_string. Antes de o processar, acrescenta ao texto três linhas mal formadas: "11,Vaso,3,doze,5", "12,Lápis,1,0.5,100" e "13,Sem campos". Escreve ler_linha(linha: &str) -> Option<Produto>, que devolve None para qualquer linha inválida (número de campos errado, categoria que não é número, preço sem exatamente dois decimais), sem unwrap, expect nem pânicos: usa um padrão de slice ([_, nome, categoria, preco, _]) e cadeias let. Agrupa os produtos válidos por categoria num `BTreeMap<u32, Vec<Produto>>`, ordena cada grupo por preço e mostra os nomes separados por vírgulas. No fim, mostra os números das linhas rejeitadas (a primeira linha do ficheiro é a 1):

    categoria 1: Romance Policial, Livro de Receitas, Atlas Mundial
    categoria 2: Carregador USB-C, Auscultadores Bluetooth, Teclado Mecânico
    categoria 3: Caneca de Cerâmica, Candeeiro de Mesa, Manta de Sofá, Conjunto de Panelas
    linhas rejeitadas: [12, 13, 14]

## Módulo 05 · Tratamento de erros

### Exercício 17 · Converter um preço em texto

**Nível:** Iniciante

Escreve parse_preco(texto: &str) -> Result<u32, String>, que converte "12.90" em 1290 cêntimos sem f64 e sem pânicos. Cada falha devolve uma mensagem que inclui o texto original: falta o ponto decimal (usa split_once com ok_or), não há exatamente dois decimais (usa bool::ok_or, estável desde a 1.98) ou uma das partes não é um número (usa map_err para juntar a mensagem do ParseIntError). Propaga tudo com ?. Testa com "12.90", "7.5", "abc", "12,90", "x.50" e "0.99":

     12.90 -> 1290 cêntimos
       7.5 -> erro: '7.5': são precisos dois decimais
       abc -> erro: 'abc': falta o ponto decimal
     12,90 -> erro: '12,90': falta o ponto decimal
      x.50 -> erro: 'x.50': euros inválidos (invalid digit found in string)
      0.99 -> 99 cêntimos

### Exercício 18 · Vendas com um erro próprio e testes

**Nível:** Intermédio

Define o enum ErroVenda com as variantes ProdutoInexistente(u32), QuantidadeInvalida e StockInsuficiente { pedido: u32, disponivel: u32 }, com derive(Debug, PartialEq), e implementa Display e std::error::Error. Escreve vender(stocks: &mut HashMap<u32, u32>, id: u32, quantidade: u32) -> Result<u32, ErroVenda>, que devolve o stock restante; usa bool::ok_or para a quantidade, ok_or no get_mut e checked_sub com ok_or para o stock. Uma venda recusada não pode alterar o stock. Com os stocks {3: 10, 6: 0, 8: 8}, processa as vendas (3, 4), (8, 9), (6, 1), (42, 1), (3, 0) e (3, 6):

    vender 4 do produto 3: ok, ficam 6
    vender 9 do produto 8: erro: pediste 9, mas só há 8
    vender 1 do produto 6: erro: pediste 1, mas só há 0
    vender 1 do produto 42: erro: o produto 42 não existe
    vender 0 do produto 3: erro: quantidade inválida
    vender 6 do produto 3: ok, ficam 0

Escreve também, no mesmo ficheiro, um módulo de testes que corre com cargo test: põe as funções dentro de `#[cfg(test)] mod testes { use super::*; ... }` e marca cada uma com #[test]. Testa quatro casos com assert_eq! e assert!(matches!(...)): uma venda válida (o valor devolvido e o stock no mapa), um produto inexistente, um stock insuficiente que deixa o stock igual e a quantidade 0. Os testes têm o módulo 10; aqui basta este molde.

### Exercício 19 · Total de encomendas com Box de dyn Error

**Nível:** Intermédio

Uma encomenda chega como texto, com uma linha por produto no formato "produto x quantidade" (por exemplo "5 x 3"). Escreve total(texto: &str, precos: &HashMap<u32, u32>) -> Result<u32, Box<dyn Error>> que soma a encomenda e junta três tipos de erro com ?: uma linha sem " x " (uma String convertida pelo ?), um número inválido (ParseIntError) e um produto que não está no mapa (outra String). Com os preços dos produtos 1, 2, 4, 5 e 10 do loja.json, mostra o total ou o erro de cinco encomendas: "1 x 2\n5 x 1", "1 x 1\n2 x 2\n4 x 1", "5 x 3\n10 x seis", "4 x 1\n7 x 2" e "10 - 2". O main devolve Result<(), Box<dyn Error>> e, no fim, propaga com ? o erro de "5 x 0\n99 x 1", para veres como o programa termina:

    encomenda 1: 40,70 EUR
    encomenda 2: 99,80 EUR
    encomenda 3: erro: invalid digit found in string
    encomenda 4: erro: produto 7 desconhecido
    encomenda 5: erro: linha '10 - 2' sem ' x '
    Error: "produto 99 desconhecido"

### Exercício 20 · Relatório de stock baixo com códigos de saída

**Nível:** Avançado

Escreve um programa que lê um CSV de produtos (por omissão, o produtos.csv copiado para a pasta do projeto; o primeiro argumento muda o caminho) e lista os produtos com stock abaixo de 10. Define o enum ErroCsv com as variantes Io(io::Error), Campos { linha, encontrados } e Numero { linha, causa: ParseIntError }, com Display, Error (o método source devolve o io::Error ou o ParseIntError, quando existem) e From<io::Error>, para que fs::read_to_string(caminho)? funcione. Separa a leitura de uma linha numa função ler_linha(numero, linha) -> Result<(String, u32), ErroCsv>. O main devolve ExitCode: 0 quando corre bem, 2 para erros de leitura do ficheiro e 3 para erros de conteúdo, e escreve o erro e a causa no stderr. Com o ficheiro certo, um ficheiro inexistente e um ficheiro cuja terceira linha tem o stock «oito», a saída é:

    Teclado Mecânico: 0
    Conjunto de Panelas: 8

    erro: não consegui ler o ficheiro
      causa: O sistema não conseguiu localizar o ficheiro especificado. (os error 2)

    erro: linha 3: stock inválido
      causa: invalid digit found in string

Acrescenta quatro testes (com o molde do exercício 18): uma linha válida, uma linha com campos em falta (sem causa), um stock não numérico (com causa e a mensagem certa) e um ficheiro inexistente (variante Io).

## Módulo 06 · Genéricos e traits

### Exercício 21 · O menor de uma lista

**Nível:** Iniciante

Escreve uma função genérica `menor` que recebe uma slice `&[T]` e devolve `Option<T>` com o menor elemento (`None` se a lista estiver vazia). Escolhe os trait bounds mínimos para poderes comparar e devolver uma cópia do valor. No main, chama-a com os preços [1290, 650, 2999, 7900], com as iniciais ['R', 'A', 'C'], com as cidades ["Lisboa", "Porto", "Braga", "Faro"] e com uma lista vazia de `u32`. A saída esperada:

    Preço mais baixo: Some(650)
    Menor inicial: Some('A')
    Primeira cidade: Some("Braga")
    Lista vazia: None

### Exercício 22 · Um trait para tudo o que tem preço

**Nível:** Intermédio

Define o trait `Preco` com o método obrigatório `preco_cent(&self) -> u32` e o método por omissão `em_euros(&self) -> String`, que formata o preço como 12,90 EUR. Implementa-o para uma struct `Produto` (nome e preço) e para uma struct `Portes` (peso em kg; custam 3,99 EUR mais 1,00 EUR por kg). Escreve duas funções: `total<T: Preco>(itens: &[T]) -> u32`, para listas de um só tipo, e `total_misto(itens: &[Box<dyn Preco>]) -> u32`, para listas com tipos diferentes. Com os livros Romance Policial (1290) e Atlas Mundial (2999), e com um carrinho que tem uma Caneca de Cerâmica (650) e portes de 2 kg, a saída esperada:

    Romance Policial: 12,90 EUR
    Atlas Mundial: 29,99 EUR
    Total dos livros: 4289 cêntimos
    Portes de 2 kg: 5,99 EUR
    Total do carrinho: 1249 cêntimos

### Exercício 23 · Cêntimos com operadores e testes

**Nível:** Intermédio

Cria o newtype `Cent(u32)` com derive de Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord e Default. Implementa `Add` (Cent + Cent), `Mul<u32>` (Cent vezes quantidade) e `Display` (no formato 40,70 EUR). No main, calcula o total da encomenda 6 da loja (1 x Atlas Mundial a 2999, 2 x Candeeiro de Mesa a 2200, 1 x Romance Policial a 1290) partindo de `Cent::default()`, e diz se passa dos 50 EUR. Escreve pelo menos três testes num módulo `#[cfg(test)] mod testes` com funções marcadas `#[test]` (os testes vês a fundo no módulo 10): a soma e a multiplicação (`Cent(1290) * 2 + Cent(1490)` dá `Cent(4070)`), o Display (incluindo `Cent(5)`, que tem de dar 0,05 EUR) e a comparação. cargo test tem de passar. A saída de cargo run:

    Total da encomenda 6: 86,89 EUR
    Acima de 50 EUR? true

### Exercício 24 · Um catálogo genérico

**Nível:** Avançado

Define o trait `Identificavel` com `fn id(&self) -> u32` e uma struct genérica `Catalogo<T>` que guarda os itens num `BTreeMap<u32, T>`. Para qualquer `T: Identificavel`, implementa `new()`, `adicionar(&mut self, item: T) -> Result<(), String>` (devolve erro se o id já existir) e `procurar(&self, id: u32) -> Option<&T>`. Implementa Display para `Catalogo<T>` só quando T também é Display, com uma linha por item no formato #id texto. Usa o catálogo com produtos (nome e preço) e com clientes (nome e email opcional; o Hugo Teixeira, cliente 8, não tem email). A saída esperada:

    Err("o id 5 já existe")
    #1 Romance Policial (12,90 EUR)
    #5 Carregador USB-C (14,90 EUR)
    #1 Ana Ribeiro <ana.ribeiro@exemplo.pt>
    #8 Hugo Teixeira (sem email)
    Encontrado: Hugo Teixeira (sem email)
    Cliente 3 existe? false

## Módulo 07 · Lifetimes

### Exercício 25 · Anotar ou deixar a elisão trabalhar

**Nível:** Iniciante

Esta função não compila (erro E0106):

    fn maior_nome(a: &str, b: &str) -> &str {
        if a.chars().count() >= b.chars().count() { a } else { b }
    }

Corrige-a com as anotações de lifetime necessárias. Depois escreve `ultima_palavra(texto: &str) -> &str`, que devolve a última palavra de um texto (ou o texto todo, se não tiver espaços), **sem** escrever nenhuma lifetime, e explica num comentário porque é que esta não precisa. Com "Conjunto de Panelas", "Candeeiro de Mesa" e "Atlas", a saída esperada:

    Maior: Conjunto de Panelas
    Última palavra: Panelas
    Última palavra: Atlas

### Exercício 26 · Analisar emails sem copiar

**Nível:** Intermédio

Cria a struct `Email<'a>` com os campos `utilizador` e `dominio`, ambos `&'a str`, e a função `analisar(email: &str) -> Option<Email<'_>>`, que parte o texto no @ e devolve None se não houver @, se o utilizador estiver vazio ou se o domínio não tiver um ponto. Acrescenta o método `dominio(&self) -> &'a str`. Percorre a lista de clientes abaixo (o Hugo Teixeira não tem email) e mostra o resultado:

    let clientes = [
        ("Ana Ribeiro", Some("ana.ribeiro@exemplo.pt")),
        ("Bruno Costa", Some("bruno.costa@exemplo.pt")),
        ("Hugo Teixeira", None),
        ("Teste", Some("sem-arroba.pt")),
    ];

A saída esperada (a última linha é `analisar("eva.martins@exemplo.pt")` com {:?}):

    Ana Ribeiro: ana.ribeiro em exemplo.pt
    Bruno Costa: bruno.costa em exemplo.pt
    Hugo Teixeira: sem email válido
    Teste: sem email válido
    Some(Email { utilizador: "eva.martins", dominio: "exemplo.pt" })

### Exercício 27 · Procurar sem prender o termo

**Nível:** Intermédio

Escreve `mais_barato_com(produtos: &[Produto], termo: &str) -> Option<&Produto>`, que devolve o produto mais barato cujo nome contém o termo, sem distinguir maiúsculas de minúsculas (o `Produto` tem `nome: String` e `preco_cent: u32`). A assinatura sem anotações não compila: escolhe as lifetimes de modo que o resultado dependa só de `produtos`, e mostra no main que o resultado continua utilizável depois de o termo (uma `String` criada dentro de um bloco) ter sido destruído. Usa o catálogo Atlas Mundial (2999), Romance Policial (1290), Livro de Receitas (1850) e Teclado Mecânico (7900). Escreve três testes (`#[cfg(test)]` e `#[test]`): escolhe o mais barato sem distinguir maiúsculas ("al" dá Romance Policial), devolve None quando nada corresponde, e o resultado sobrevive ao termo. A saída de cargo run, com os termos "AL", "teclado" e "panela":

    Some(Produto { nome: "Romance Policial", preco_cent: 1290 })
    Some(Produto { nome: "Teclado Mecânico", preco_cent: 7900 })
    None

### Exercício 28 · Um índice de palavras com duas lifetimes

**Nível:** Avançado

Escreve `indice(nomes: &[&str]) -> BTreeMap<&str, Vec<&str>>`, que associa cada palavra com mais de 3 letras aos nomes que a contêm. Sem anotações o compilador diz que não sabe de qual das duas lifetimes de nomes vem o resultado: anota de forma a que o índice dependa só dos textos e não da slice. Prova-o no main: cria o `Vec<&str>` dentro de um bloco, a partir de uma `String` que vive fora, e usa o índice depois do bloco. Escreve depois `indice_do_ficheiro(caminho: &str) -> BTreeMap<String, Vec<String>>`, que lê o produtos.csv (copia-o de 00-Introducao/dados para a pasta do teu projeto), reutiliza `indice` e devolve dados próprios; explica num comentário porque é que esta não pode devolver `&str`. Com o texto "Livro de Receitas\nConjunto de Panelas\nLivro Infantil", a saída esperada:

    {"Conjunto": ["Conjunto de Panelas"], "Infantil": ["Livro Infantil"], "Livro": ["Livro de Receitas", "Livro Infantil"], "Panelas": ["Conjunto de Panelas"], "Receitas": ["Livro de Receitas"]}
    20 palavras no índice do ficheiro
    Mesa: Some(["Candeeiro de Mesa"])

## Módulo 08 · Closures e iteradores

### Exercício 29 · Filtrar produtos com closures

**Nível:** Iniciante

Define uma struct `Produto` com `nome: &'static str`, `preco_cent: u32` e `stock: u32`, e escreve `filtrar(produtos: &[Produto], criterio: impl Fn(&Produto) -> bool) -> Vec<&str>`, que devolve os nomes dos produtos que cumprem o critério. Com os produtos Romance Policial (1290, 40), Livro de Receitas (1850, 25), Teclado Mecânico (7900, 0), Candeeiro de Mesa (2200, 15) e Caneca de Cerâmica (650, 200), chama-a três vezes: produtos sem stock; produtos abaixo de um limite guardado numa variável `limite = 2000`; e produtos cujo nome tem a palavra guardada numa variável `palavra` (uma `String` com "de"). As duas últimas closures têm de capturar as variáveis. A saída esperada:

    Sem stock: ["Teclado Mecânico"]
    Abaixo de 2000: ["Romance Policial", "Livro de Receitas", "Caneca de Cerâmica"]
    Com a palavra "de": ["Livro de Receitas", "Candeeiro de Mesa", "Caneca de Cerâmica"]

### Exercício 30 · Relatório de encomendas só com iteradores

**Nível:** Intermédio

Representa as encomendas abaixo (id, cliente, estado e linhas com quantidade e preço unitário em cêntimos) com um enum `Estado` e uma struct `Encomenda`:

    1, cliente 1, entregue, 2 x 1290 e 1 x 1490
    2, cliente 2, entregue, 1 x 4990 e 1 x 1490
    3, cliente 1, entregue, 1 x 1850 e 4 x 650
    4, cliente 3, cancelada, 1 x 8990
    5, cliente 4, entregue, 1 x 7900 e 2 x 1490
    6, cliente 2, enviada, 1 x 2999, 2 x 2200 e 1 x 1290
    8, cliente 1, pendente, 1 x 1290, 2 x 1850 e 1 x 4990

Sem escrever nenhum ciclo for (só adaptadores e consumidores), calcula: o total de cada encomenda, o total das entregues, a maior encomenda não cancelada, quantas estão pendentes, os clientes distintos com encomendas (ordenados) e o total da cliente 1. A saída esperada:

    Totais: [(1, 4070), (2, 6480), (3, 4450), (4, 8990), (5, 10880), (6, 8689), (8, 9980)]
    Total entregue: 25880 cêntimos
    Maior encomenda não cancelada: Some(5)
    Pendentes: 1
    Clientes com encomendas: [1, 2, 3, 4]
    Total da cliente 1: 18500 cêntimos

### Exercício 31 · Um iterador de páginas

**Nível:** Intermédio

Escreve a struct `Paginas<'a, T>`, que guarda o que falta de uma slice e o tamanho da página, a função `paginas(itens: &[T], tamanho: usize) -> Paginas<'_, T>` (entra em pânico com a mensagem «o tamanho da página tem de ser positivo» se o tamanho for 0) e implementa Iterator com `type Item = &'a [T]`, devolvendo fatias de até `tamanho` elementos. No main, mostra os 10 nomes de produtos da loja em páginas de 4 (junta os nomes com `join(", ")`) e conta as páginas de 3. Escreve quatro testes: 10 números em páginas de 4 dão tamanhos [4, 4, 2]; o resultado é igual ao de `chunks` da biblioteca padrão; uma lista vazia não tem páginas; e o tamanho 0 entra em pânico (usa `#[should_panic(expected = "...")]`). A saída de cargo run:

    Página 1: Romance Policial, Livro de Receitas, Atlas Mundial, Auscultadores Bluetooth
    Página 2: Carregador USB-C, Teclado Mecânico, Candeeiro de Mesa, Conjunto de Panelas
    Página 3: Manta de Sofá, Caneca de Cerâmica
    Número de páginas de 3: 4

### Exercício 32 · Regras de preço configuráveis

**Nível:** Avançado

Uma loja quer configurar as regras de preço num texto como "desc:10 menos:200 iva:23 arred:10". Escreve `regra_de_texto(texto: &str) -> Option<Box<dyn Fn(u32) -> u32>>`, que converte cada parte numa closure: desc (desconto em percentagem), menos (subtrai cêntimos, sem passar abaixo de 0), iva (soma a percentagem) e arred (arredonda para baixo ao múltiplo indicado); devolve None para nomes desconhecidos ou valores inválidos. Escreve `compor(regras: Vec<Box<dyn Fn(u32) -> u32>>) -> impl Fn(u32) -> u32`, que aplica as regras pela ordem (usa fold). Converte a configuração inteira com collect para `Option<Vec<...>>` (uma regra inválida torna tudo None) e aplica o resultado aos preços [1290, 2999, 7900, 650]. Testa também a configuração "desc:10 dobro:2". A saída esperada:

    [1290, 2999, 7900, 650] -> [1180, 3070, 8490, 470]
    Configuração com regra desconhecida: false
    Total com as regras: 13210 cêntimos

## Módulo 09 · Módulos, crates e Cargo

### Exercício 33 · Arrumar um programa em módulos

**Nível:** Iniciante

Num só ficheiro src/main.rs, cria dois módulos. O módulo `moeda` tem a função pública `euros(cent: u32) -> String` (formato 89,90 EUR), que usa uma função **privada** `separar(cent: u32) -> (u32, u32)`. O módulo `stock` tem a struct pública `Artigo` com o campo público `nome` e o campo **privado** `quantidade`, e os métodos `new`, `quantidade()` e `retirar(&mut self, n: u32) -> Result<(), String>` (erro se não houver quantidade suficiente). No main, importa `euros` e `Artigo` com use e cria um Conjunto de Panelas com 8 unidades. Confirma que `artigo.quantidade = 0` no main não compila (E0616). A saída esperada:

    Conjunto de Panelas custa 89,90 EUR
    Ok(())
    Err("só há 5 de Conjunto de Panelas")
    Restam 5

### Exercício 34 · Biblioteca e binária em ficheiros

**Nível:** Intermédio

Cria um pacote chamado `loja-mini` (cargo new --lib loja-mini e depois um src/main.rs) com esta árvore de módulos, cada um no seu ficheiro: `modelo` (a struct `Produto` com nome, preço e stock), `relatorio` (a função pública `inventario(produtos: &[Produto]) -> String`) e `relatorio::formato` (a função pública `euros` e a função `pub(crate)` `linha`, que formata uma linha do inventário). Em lib.rs, reexporta `Produto`. A binária usa a biblioteca pelo nome `loja_mini` e mostra o inventário de Candeeiro de Mesa (2200, 15), Manta de Sofá (3450, 20) e Caneca de Cerâmica (650, 200). Confirma que a binária consegue chamar `formato::euros` mas não `formato::linha`. A saída esperada:

    Candeeiro de Mesa     22,00 EUR x  15
    Manta de Sofá         34,50 EUR x  20
    Caneca de Cerâmica     6,50 EUR x 200
    Valor do stock: 2320,00 EUR
    Só a formatação: 34,50 EUR

### Exercício 35 · Totais por cliente com serde, e testes

**Nível:** Intermédio

Num projeto com serde (feature derive) e serde_json, copia o loja.json de 00-Introducao/dados para a pasta do projeto e lê-o. Calcula o total gasto por cada cliente, sem contar as encomendas canceladas, e mostra todos os clientes do maior para o menor total (empates por nome; os clientes sem encomendas aparecem com 0). Depois imprime os dois primeiros como JSON indentado, com o campo do total chamado totalCent (usa `#[serde(rename = "...")]`). Escreve três testes com um JSON pequeno escrito no próprio teste: as canceladas são ignoradas e um cliente sem encomendas tem 0; a serialização usa o nome totalCent; e um JSON com o formato errado dá erro. A saída de cargo run:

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

### Exercício 36 · Um workspace com uma feature opcional

**Nível:** Avançado

Cria um workspace com dois pacotes, `nucleo` (biblioteca) e `cli` (binária), e as versões do serde e do serde_json em `[workspace.dependencies]`. O núcleo tem a struct `Produto` (id, nome, stock; Deserialize e Serialize), `produtos_de_json(texto: &str)`, que lê os produtos de um texto com o formato do loja.json, e `stock_baixo(produtos: &[Produto], limite: u32) -> Vec<&Produto>`, ordenada do menor para o maior stock, com um teste. A CLI recebe `stock-baixo <limite>`, lê o loja.json (na raiz do workspace) e mostra os produtos; com argumentos errados escreve o uso em stderr e termina com código 1. Acrescenta à CLI uma feature `json` que liga uma dependência opcional do serde_json (`optional = true` e `json = ["dep:serde_json"]`) e muda a saída para JSON. Mostra com cargo tree que, sem a feature, a CLI não depende diretamente do serde_json. A saída de cargo run -p cli -- stock-baixo 16:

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

## Módulo 10 · Testes, documentação e qualidade

### Exercício 37 · Testar o cálculo do IVA

**Nível:** Iniciante

Num projeto biblioteca (cargo new --lib), escreve a função `com_iva(cent: u32) -> u32`, que devolve o preço com IVA a 23 % arredondado ao cêntimo (meio cêntimo arredonda para cima), e um módulo `#[cfg(test)]` com quatro testes: 0 fica 0; 1000 dá 1230 e 1290 dá 1587 (com uma mensagem no assert_eq!); 650 dá 800 (são 799,5 cêntimos); e o IVA nunca baixa o preço, verificado com assert! para 1, 99, 1490 e 8990. Antes de o escreveres, pensa: `assert_ne!(com_iva(1), 1)` passaria? Confirma com cargo test. A saída esperada de cargo test (a ordem pode variar):

    running 4 tests
    test testes::zero_fica_zero ... ok
    test testes::valores_redondos ... ok
    test testes::meio_centimo_arredonda_para_cima ... ok
    test testes::nunca_baixa_o_preco ... ok

    test result: ok. 4 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s

### Exercício 38 · Inventário com testes de integração e doc-test

**Nível:** Intermédio

Cria a biblioteca `stock` com a struct `Inventario` (um `HashMap<u32, u32>` privado de id para quantidade) e o enum `ErroStock` com as variantes `Insuficiente(id, pedidas, disponiveis)` e `QuantidadeZero` (com Display: «produto 7: pedidas 1, há 0»). Métodos: `new`, `quantidade(id)` (0 se o produto nunca entrou), `entrada(id, quantidade)` e `saida(id, quantidade) -> Result<(), ErroStock>`, que não altera nada quando falha. Documenta saida com uma secção `# Errors` e um doc-test que mostra o erro de stock insuficiente e que a quantidade ficou igual. Em tests/inventario.rs escreve três testes de integração: as entradas somam-se; duas saídas com `?` num teste que devolve `Result`; e os dois erros verificados com assert_matches! (um deles com guarda) e a mensagem do Display. cargo test tem de mostrar 3 testes de integração e 1 doc-test a passar.

### Exercício 39 · Pôr o clippy contente

**Nível:** Intermédio

O programa abaixo compila, mas cargo clippy mostra oito avisos:

    fn total(precos: &Vec<u32>) -> u32 {
        let mut soma = 0;
        for p in precos.iter() {
            soma = soma + *p;
        }
        return soma;
    }

    fn tem_produtos(precos: &Vec<u32>) -> bool {
        if precos.len() == 0 { false } else { true }
    }

    fn nomes_em_maiusculas(nomes: &Vec<String>) -> Vec<String> {
        let mut r = Vec::new();
        for n in nomes {
            r.push(n.clone().to_uppercase());
        }
        r
    }

    fn tabela(precos: &Vec<u32>) -> String {
        let mut s = String::new();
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

Corrige todos os avisos (e o clone desnecessário, que o clippy por omissão não apanha) sem mudar a saída, exceto o ciclo de tabela: aí o índice faz parte do resultado, por isso mantém o ciclo e cala o aviso com `#[expect(..., reason = "...")]`. No fim, cargo clippy -- -D warnings não pode dar nada. A saída, igual antes e depois:

    Total: 6139
    Tem produtos? true
    ["ATLAS MUNDIAL", "MANTA DE SOFÁ"]
    1. 1290
    2. 1850
    3. 2999

### Exercício 40 · Medir três formas de procurar

**Nível:** Avançado

Um catálogo tem 20 000 ids (os pares de 0 a 39 998, por ordem decrescente) e chegam 5 000 pedidos (`i * 7 % 40_000` para i de 0 a 4 999). Escreve três funções que contam quantos pedidos existem no catálogo: com `Vec::contains`, com `binary_search` numa cópia ordenada e com um `HashSet`. No main, confirma com assert_eq! que as três dão o mesmo número e mede cada uma com `Instant` (uma execução de aquecimento, 20 repetições, média, e `black_box` no resultado). Mostra quantas vezes a mais lenta é mais lenta do que a melhor. Escreve dois testes: as três concordam num caso pequeno feito à mão, e sem pedidos dá 0. Executa com cargo run --release. Um exemplo de saída (os tempos variam):

    Pedidos encontrados: 2500 de 5000
    Vec::contains          6.19ms
    binary_search         50.92µs
    HashSet::contains     40.90µs
    Vec / melhor: 151x

## Módulo 11 · Smart pointers e mutabilidade interior

### Exercício 41 · Um cesto recursivo com Box

**Nível:** Iniciante

Define o enum `Cesto` com duas variantes: Vazio, e Item com o nome do produto (`&'static str`), o preço em cêntimos (`u32`) e o resto do cesto numa `Box<Cesto>`. Escreve três funções recursivas: total (soma dos preços), contar (número de itens) e listar (mostra cada item numa linha). Constrói um cesto com o Romance Policial (1290), o Carregador USB-C (1490) e a Caneca de Cerâmica (650) e mostra:

    - Romance Policial      1290
    - Carregador USB-C      1490
    - Caneca de Cerâmica     650
    Itens: 3
    Total: 3430 cêntimos (34,30 EUR)

Experimenta também tirar a `Box` do enum e lê o erro E0072.

### Exercício 42 · Um carrinho partilhado com Rc e RefCell

**Nível:** Intermédio

Um cliente abre a loja no telemóvel e no computador, e os dois dispositivos mexem no mesmo carrinho. Define `type Carrinho = Rc<RefCell<Vec<(String, u32)>>>` e uma struct Dispositivo com um nome e um Carrinho. O método adicionar(&self, produto, preco_cent) acrescenta um item (repara que recebe &self) e escreve quem o adicionou. Escreve também uma função total. No main, o telemóvel adiciona a Manta de Sofá (3450) e a Caneca de Cerâmica (650), o computador adiciona o Candeeiro de Mesa (2200); mostra o número de donos (Rc::strong_count), o número de itens e o total. Depois larga o telemóvel com drop, mostra outra vez o número de donos, adiciona o Romance Policial (1290) pelo computador e mostra o total final (7590 cêntimos).

### Exercício 43 · Nomes curtos com Cow, com testes

**Nível:** Intermédio

Escreve `fn nome_curto(nome: &str, max: usize) -> Cow<'_, str>`, que devolve o nome emprestado se tiver no máximo max caracteres; se for mais comprido, devolve uma String nova com os primeiros max - 1 caracteres seguidos de «…». Conta caracteres, não bytes. Escreve três testes: um nome curto fica `Cow::Borrowed` (usa matches!), «Auscultadores Bluetooth» com max 12 dá «Auscultador…» e é `Cow::Owned`, e «Teclado Mecânico» cortado a 12 tem exatamente 12 caracteres. No main, mostra os nomes Atlas Mundial, Auscultadores Bluetooth e Teclado Mecânico com max 14.

### Exercício 44 · Uma árvore de categorias sem fugas de memória

**Nível:** Avançado

Define uma struct Categoria com nome, pai (`RefCell<Weak<Categoria>>`) e filhas (`RefCell<Vec<Rc<Categoria>>>`), e implementa Drop para escrever «largada: nome». Escreve nova(nome, pai: `Option<&Rc<Categoria>>`), que cria a categoria e a liga ao pai quando existe, e os métodos caminho (por exemplo «Loja > Casa > Cozinha») e profundidade (0 na raiz). Cria Loja, com as filhas Casa e Livros, e Cozinha dentro de Casa; só guarda em variáveis a Loja e a Cozinha (as outras criam-se num bloco interior). Mostra o caminho e a profundidade da Cozinha, os nomes das filhas da Loja e as contagens forte e fraca da Loja. Depois larga a Loja e mostra o caminho da Cozinha. A saída tem de provar que todas as categorias são largadas (nenhuma fuga de memória) e que a Cozinha só é largada no fim do main.

## Módulo 12 · Concorrência

### Exercício 45 · O valor do inventário em três threads

**Nível:** Iniciante

O valor do inventário de um produto é o preço vezes o stock. Cria um vetor com as três categorias da loja e, para cada uma, os pares (preço em cêntimos, stock) dos seus produtos: Livros (1290, 40), (1850, 25), (2999, 10); Eletrónica (4990, 30), (1490, 100), (7900, 0); Casa (2200, 15), (8990, 8), (3450, 20), (650, 200). Lança uma thread por categoria com thread::spawn e move; cada uma devolve o nome e o valor da categoria. O main faz join pela ordem de criação e mostra:

    Livros       1278,40 EUR
    Eletrónica   2987,00 EUR
    Casa         3039,20 EUR
    Total        7304,60 EUR

### Exercício 46 · Uma linha de montagem com dois canais

**Nível:** Intermédio

Monta três etapas ligadas por dois canais mpsc. A etapa 1 (uma thread) envia as 12 encomendas da loja como structs com id, estado e total em cêntimos (os totais são 4070, 6480, 4450, 8990, 10880, 8689, 4750, 9980, 3500, 8370, 15890 e 14500; a 4 está cancelada, a 6, 7 e 11 enviadas, a 8, 9 e 12 pendentes e as outras entregues). A etapa 2 (outra thread) ignora as canceladas, formata as outras numa String (por exemplo «#1  entregue    40,70 EUR»), envia-as pelo segundo canal e no fim devolve a soma pelo join. A etapa 3 é o main: escreve as linhas pela ordem em que chegam e termina com «Total sem canceladas: 915,59 EUR». Nenhuma etapa pode ficar à espera para sempre: explica em comentário porque é que cada ciclo for termina.

### Exercício 47 · Reservas concorrentes com Mutex, com testes

**Nível:** Intermédio

Escreve `fn reservar(stock: &Mutex<HashMap<String, u32>>, produto: &str, qtd: u32) -> Result<u32, String>`, que desconta qtd unidades e devolve quantas ficam, ou devolve um erro sem alterar o stock quando o produto não existe ou não há unidades suficientes. Com o stock inicial Conjunto de Panelas 8 e Teclado Mecânico 0, oito threads (usa thread::scope) pedem 3 panelas ao mesmo tempo: só duas podem conseguir. Escreve quatro testes: reserva normal, falta de stock (o stock fica igual), produto inexistente, e a corrida das oito threads (exatamente 2 aceites e 2 panelas no fim). No main mostra a corrida e quatro chamadas, como:

    8 clientes pediram 3 panelas: 2 aceites
    Err("só há 2 de Conjunto de Panelas")
    Ok(0)
    Err("só há 0 de Teclado Mecânico")
    Err("Caneca Azul não existe")

### Exercício 48 · Transferências entre armazéns sem deadlock

**Nível:** Avançado

Cada armazém (Lisboa, Porto e Faro, ids 1, 2 e 3) tem um stock de 5000 unidades num `Mutex<u32>`. Escreve `fn transferir(de: &Armazem, para: &Armazem, qtd: u32) -> Result<(), String>` que tranca os dois armazéns e move as unidades, recusando quando a origem não tem stock suficiente ou quando origem e destino são o mesmo armazém. Para não haver deadlocks, tranca sempre primeiro o armazém com o id mais baixo, seja ele a origem ou o destino. Conta as transferências feitas num `AtomicU32` static. Lança quatro threads com thread::scope, em sentidos opostos, cada uma com 1000 transferências: Lisboa para Porto (1 unidade), Porto para Lisboa (1), Porto para Faro (2) e Faro para Porto (2). No fim mostra o stock de cada armazém, o total (tem de continuar a ser 15000) e o número de transferências (4000), e duas transferências recusadas.

## Módulo 13 · Async com Tokio

### Exercício 49 · Preparar uma encomenda em paralelo com join!

**Nível:** Iniciante

Escreve três async fn que simulam os passos de preparar uma encomenda com tokio::time::sleep: verificar_stock (200 ms, devolve true), calcular_portes (300 ms, devolve 450 cêntimos) e validar_pagamento (100 ms, devolve true). No main com `#[tokio::main]`, chama-as primeiro uma a seguir à outra com .await e depois as três com tokio::join!, medindo o tempo com Instant (arredonda às centenas de milissegundos). A saída deve ser:

    sequencial: stock=true portes=450 pago=true em ~600 ms
    join!:      stock=true portes=450 pago=true em ~300 ms

Explica numa frase porque é que o segundo tempo é o do passo mais lento.

### Exercício 50 · O fornecedor mais barato que responde a tempo

**Nível:** Intermédio

A loja pede o preço do Atlas Mundial a três fornecedores ao mesmo tempo. Escreve `async fn pedir_preco(fornecedor: &'static str, ms: u64, preco_cent: u32)` que espera ms milissegundos e devolve o par (fornecedor, preço). Os fornecedores são Papelaria Norte (100 ms, 2899), Livros do Sul (400 ms, 2499) e Distribuidora Centro (200 ms, 2950). Envolve cada pedido num tokio::time::timeout de 250 ms, junta os três com join!, mostra as respostas e escolhe a mais barata entre as que chegaram a tempo:

    Papelaria Norte        2899 cêntimos
    um fornecedor não respondeu a tempo
    Distribuidora Centro   2950 cêntimos
    melhor oferta: Papelaria Norte, 2899 cêntimos

### Exercício 51 · Um gestor de stock com mpsc e oneshot, com testes

**Nível:** Intermédio

Escreve `fn iniciar_gestor(stock: u32)`, que lança com tokio::spawn uma tarefa dona do stock e devolve um `mpsc::Sender` por onde chegam pedidos (quantidade, `oneshot::Sender` para a resposta). Escreve `async fn reservar(gestor, qtd) -> Result<u32, String>`, que envia o pedido e espera pela resposta: Ok com o stock que sobra, ou Err("só há N") sem alterar o stock. No main, com 8 panelas, reserva 5, 4 e 3. Escreve três testes com `#[tokio::test]`: uma reserva normal, uma recusa que não altera o stock, e dez tarefas a pedir 1 unidade ao mesmo tempo (exatamente 8 aceites e depois Err("só há 0")).

### Exercício 52 · Um servidor de preços e três clientes

**Nível:** Avançado

Escreve um servidor TCP em 127.0.0.1:4401 que responde, linha a linha: a «PRECO id» com «nome: 12,90 EUR» (conhece os produtos 1, 4 e 10 da loja), a um id desconhecido com «ERRO produto 99 desconhecido», a um id que não é número com «ERRO id inválido», a outro comando com «ERRO comando desconhecido», e a «SAIR» fechando a ligação. Cada ligação é atendida numa tarefa própria e a tabela de preços é partilhada com `Arc`. No mesmo programa, depois de lançar o servidor com tokio::spawn, três clientes ligam-se ao mesmo tempo (join!), fazem dois pedidos cada um e enviam SAIR; o main escreve as respostas pela ordem dos clientes:

    A > PRECO 1    < Romance Policial: 12,90 EUR
    A > PRECO 10   < Caneca de Cerâmica: 6,50 EUR
    B > PRECO 4    < Auscultadores Bluetooth: 49,90 EUR
    B > PRECO 99   < ERRO produto 99 desconhecido
    C > PRECO x    < ERRO id inválido
    C > LISTAR     < ERRO comando desconhecido

Confirma com netstat que a porta 4401 fica livre quando o programa termina.

## Módulo 14 · Macros, unsafe e FFI

### Exercício 53 · A macro maximo!

**Nível:** Iniciante

Escreve com macro_rules! a macro maximo!, que aceita uma ou mais expressões separadas por vírgulas (com vírgula final opcional) e devolve a maior. Usa dois braços: um para uma só expressão e outro, recursivo, que compara a primeira com o máximo das restantes. Cada expressão deve ser avaliada uma só vez (guarda-a numa variável dentro de um bloco). Testa com:

    um só: 1290
    livros: 2999
    casa: 8990
    maior stock: 40

(os valores vêm de maximo!(1290), maximo!(1290, 1850, 2999), maximo!(2200, 8990, 3450, 650,) e do máximo dos quatro primeiros stocks 40, 25, 10 e 30).

### Exercício 54 · Uma macro que gera os estados das encomendas, com testes

**Nível:** Intermédio

Escreve a macro estados! que, chamada como estados!(Estado { Pendente => "pendente", Enviada => "enviada", Entregue => "entregue", Cancelada => "cancelada" }), gera: o enum Estado com derive(Debug, Clone, Copy, PartialEq); uma constante associada TODOS com todas as variantes; a função associada de_texto(&str) -> `Option<Estado>`; e a implementação de Display que escreve o texto. Usa os designadores ident e literal e repetições. No main, mostra cada estado com {:?} e com {}, e duas chamadas a de_texto. Escreve três testes: o Display da Cancelada, que de_texto e Display são inversos para todos os estados, e que um texto desconhecido (ou com maiúscula) dá None.

### Exercício 55 · A região do utilizador pela API do Windows

**Nível:** Intermédio

A função GetUserDefaultLocaleName da kernel32 escreve o nome da região do utilizador (por exemplo «pt-PT») num buffer de u16 que lhe passas, e devolve o número de caracteres escritos incluindo o 0 final, ou 0 se falhar. A assinatura em C é int GetUserDefaultLocaleName(LPWSTR lpLocaleName, int cchLocaleName), e o tamanho máximo é 85. Declara-a num bloco unsafe extern "system" com `#[link(name = "kernel32")]`, dentro de um módulo com `#[cfg(windows)]`, e escreve uma função segura regiao() -> `Option<String>` que cria o buffer, chama a função e converte o resultado com String::from_utf16. O main mostra a região e o número de caracteres; noutros sistemas, um main alternativo com `#[cfg(not(windows))]` diz que o exemplo só funciona no Windows. Justifica o bloco unsafe com um comentário SEGURANÇA.

### Exercício 56 · Dividir um slice em três, com unsafe e testes

**Nível:** Avançado

Escreve a função segura `dividir_em_tres(v: &mut [u32], a: usize, b: usize)`, que devolve três fatias mutáveis, v[..a], v[a..b] e v[b..], construídas com as_mut_ptr, add e slice::from_raw_parts_mut (sem usar split_at_mut), e que entra em pânico com «limites inválidos» se não for a <= b <= v.len(). Usa-a para dividir os preços dos dez produtos da loja pelas três categorias (posições 3 e 6) e aplica numa thread por categoria, com thread::scope: 10% de desconto nos livros, 20% na eletrónica e menos 50 cêntimos em cada produto da casa. A saída deve ser:

    [1161, 1665, 2699, 3992, 1192, 6320, 2150, 8940, 3400, 600]

Escreve três testes: as fatias têm os tamanhos certos e alterá-las altera o array, partes vazias são válidas, e limites trocados entram em pânico (#[should_panic]). Explica no comentário SEGURANÇA porque é que as três fatias não se sobrepõem.

## Módulo 15 · Projeto final

### Exercício 57 · O subcomando clientes

**Nível:** Iniciante

Numa cópia do projeto loja, acrescenta o subcomando clientes, que lista cada cliente com a cidade, o email (ou «(sem email)» para o Hugo Teixeira), o número de encomendas não canceladas e o total gasto em euros. Põe o cálculo na biblioteca, numa função `resumo_clientes(loja: &Loja) -> Vec<(&Cliente, usize, u64)>` em calculo.rs, e só a apresentação em main.rs. A saída de cargo run -- clientes deve começar assim e ter os oito clientes:

    Ana Ribeiro    Lisboa   ana.ribeiro@exemplo.pt    3 enc.  185,00 EUR
    Bruno Costa    Porto    bruno.costa@exemplo.pt    3 enc.  296,69 EUR

### Exercício 58 · O relatório em JSON, com teste

**Nível:** Intermédio

Acrescenta ao subcomando relatorio a opção --json, que escreve o relatório com serde_json::to_string_pretty em vez do texto. Para isso, a struct Relatorio tem de implementar `Serialize`. Os valores ficam em cêntimos (são dados para outros programas). Escreve um teste de integração que corre o executável com relatorio --json, lê a saída com serde_json::from_slice para um `serde_json::Value` e confirma o total (91559), o número de encomendas (11) e o total da categoria Casa (35690).

### Exercício 59 · Os produtos mais vendidos, com teste

**Nível:** Intermédio

Acrescenta o subcomando top, com a opção --n (3 por omissão), que mostra os n produtos com mais unidades vendidas nas encomendas não canceladas, com as unidades e a receita. Em caso de empate nas unidades, aparece primeiro o de maior receita. Escreve a função `mais_vendidos(loja: &Loja, n: usize) -> Vec<(&Produto, u32, u64)>` na biblioteca e um teste unitário que confirma os três primeiros (Caneca de Cerâmica com 15, Carregador USB-C com 7 e Romance Policial com 7, por esta ordem). A saída de cargo run -- top:

    1. Caneca de Cerâmica        15 un.   97,50 EUR
    2. Carregador USB-C           7 un.  104,30 EUR
    3. Romance Policial           7 un.   90,30 EUR

### Exercício 60 · Criar uma encomenda e gravar os dados, com testes

**Nível:** Avançado

Acrescenta o subcomando nova-encomenda com as opções --cliente, --produto (repetível, no formato id:quantidade, por exemplo --produto 3:2 --produto 10:1), --data e --saida. Na biblioteca, escreve `criar_encomenda(loja: &mut Loja, cliente: u32, pedidos: &[(u32, u32)], data: &str) -> Result<u32, LojaErro>`, que valida o cliente, os produtos e o stock (somando as linhas repetidas do mesmo produto) **antes** de alterar alguma coisa, cria a encomenda pendente com o id seguinte e o preço atual de cada produto, desconta o stock e devolve o id. Acrescenta ao LojaErro as variantes ProdutoDesconhecido e StockInsuficiente, com mensagens. A CLI grava a loja atualizada no ficheiro de --saida (nunca por cima do original) com serde_json::to_string_pretty. Escreve três testes unitários: uma encomenda válida desconta o stock e tem o total certo; um pedido sem stock suficiente devolve o erro e deixa a loja exatamente igual; produto e cliente desconhecidos dão os erros certos.

## Fontes oficiais

- The Rust Programming Language (o livro): https://doc.rust-lang.org/book/
- Rust by Example: https://doc.rust-lang.org/rust-by-example/
- Documentação da biblioteca padrão: https://doc.rust-lang.org/std/
- Rustlings (exercícios oficiais): https://github.com/rust-lang/rustlings
