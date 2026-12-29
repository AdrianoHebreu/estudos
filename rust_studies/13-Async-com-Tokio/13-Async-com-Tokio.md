# 13 Async com Tokio

Neste módulo aprendes programação assíncrona: o que é um `Future`, o que faz o .await, como o runtime Tokio corre milhares de tarefas em poucas threads, como esperar por várias coisas ao mesmo tempo (join! e select!), canais e `Mutex` do Tokio, um servidor TCP de eco com o seu cliente, as closures async (estáveis desde a 1.85) e o spawn_blocking para trabalho de CPU. Precisas das closures (módulo 08), dos smart pointers (módulo 11) e das threads (módulo 12). Se vens de JavaScript, a sintaxe async e await é familiar; a diferença é que em Rust nada corre sem um runtime e um future parado não faz nada. Os exemplos estão na pasta exemplos/.

## Porquê async, Future e .await

As threads do módulo 12 são boas para trabalho de CPU. Mas um servidor passa quase todo o tempo à **espera** (da rede, do disco, da base de dados), e uma thread por ligação gasta memória (cada thread reserva a sua própria pilha) e tempo do sistema a trocar de thread. Com async, uma tarefa que espera devolve a thread ao runtime, que a usa noutra tarefa: milhares de ligações cabem em poucas threads. Async serve para I/O, não para acelerar cálculos. Uma async fn devolve um `Future`: um valor que representa um trabalho por fazer. O .await (só permitido dentro de código async) espera pelo resultado sem bloquear a thread. A biblioteca padrão define o trait `Future`, mas não traz um runtime para o executar; o mais usado é o Tokio. No Cargo.toml dos exemplos, só com as features precisas:

    [dependencies]
    tokio = { version = "1.55.1", features = ["rt-multi-thread", "macros", "time", "sync", "net", "io-util"] }

No exemplo 01, buscar_stock é uma async fn que simula uma consulta lenta: espera com tokio::time::sleep(...).await, escreve «respondeu» e devolve o stock. O main mostra que os futures são preguiçosos:

    let futuro = buscar_stock("Atlas Mundial", 300);
    println!("future criado, ainda nada aconteceu");
    let stock = futuro.await;
    println!("stock do atlas: {stock}");

A saída (cargo run --bin 01-primeiro-async):

    future criado, ainda nada aconteceu
      respondeu: Atlas Mundial
    stock do atlas: 10
      respondeu: Atlas Mundial
      respondeu: Manta de Sofá
    sequencial: 30 unidades em ~500 ms

`#[tokio::main]` é uma macro de atributo que transforma o main async num main normal que cria o runtime. A segunda parte do exemplo faz dois .await seguidos (300 ms e 200 ms): demoraram 500 ms, porque .await espera antes de passar à linha seguinte. Para esperar ao mesmo tempo precisas de tarefas ou de join!.

## Tarefas: tokio::spawn e JoinHandle

tokio::spawn entrega um future ao runtime como uma **tarefa** independente e devolve um `JoinHandle`; fazer .await no handle dá um `Result` com o valor da tarefa (Err se entrou em pânico). Uma tarefa é muito mais leve do que uma thread. O exemplo 02 lança uma tarefa por encomenda, cada uma com 200 ms de espera simulada, soma os resultados com h.await e depois lança dez mil tarefas de 100 ms:

    for t in totais {
        handles.push(tokio::spawn(total_encomenda(t)));
    }

A saída (cargo run --bin 02-spawn):

    soma: 43559, 6 tarefas em ~200 ms
    10000 tarefas: 5000 ímpares em ~100 ms

As seis esperas sobrepuseram-se (200 ms no total, não 1200), e as dez mil tarefas couberam nas poucas threads do runtime. Como na thread::spawn, o future de tokio::spawn tem de ser `'static` (daí o async move) e `Send`, porque o runtime pode mudá-lo de thread em cada .await.

## join!, select! e timeout

tokio::join! corre vários futures ao mesmo tempo, na mesma tarefa, e espera por todos. tokio::select! espera pelo primeiro que terminar e **cancela** os outros (um future largado deixa de correr). tokio::time::timeout desiste ao fim de um tempo máximo e devolve Err. O exemplo 03 usa os três:

    let (a, b, c) = tokio::join!(
        consultar("stock", 300),
        consultar("preços", 200),
        consultar("clientes", 100)
    );

    tokio::select! {
        r = consultar("armazém de Lisboa", 300) => println!("select!: {r}"),
        r = consultar("armazém do Porto", 100) => println!("select!: {r}"),
    }

A saída (cargo run --bin 03-join-select):

    join!: stock (300 ms), preços (200 ms), clientes (100 ms) em ~300 ms
    select!: armazém do Porto (100 ms)
    select! demorou ~100 ms
    timeout: deadline has elapsed

O join! demorou o tempo da consulta mais lenta, não a soma. O select! ficou com o Porto e a consulta a Lisboa foi cancelada. O timeout de 150 ms deu Err numa consulta de 400 ms: a mensagem é o Display do erro `Elapsed`.

## Canais do Tokio: mpsc e oneshot

Os canais de tokio::sync funcionam como os do módulo 12, mas send e recv são async: esperam sem bloquear a thread. O mpsc::channel(n) do Tokio tem sempre capacidade n, e send espera se o canal estiver cheio. O oneshot leva uma só mensagem e serve para respostas. No exemplo 04, uma tarefa é a única dona do stock (não é preciso `Mutex`) e cada pedido leva o canal por onde vem a resposta:

    for qtd in [5, 4, 3] {
        let (resp_tx, resp_rx) = oneshot::channel();
        let pedido = Pedido::Reservar {
            produto: "Conjunto de Panelas",
            qtd,
            resposta: resp_tx,
        };
        tx.send(pedido).await.expect("o gestor terminou");
        println!("reservar {qtd}: {:?}", resp_rx.await.expect("sem resposta"));
    }

O gestor recebe com while let Some(pedido) = rx.recv().await, que dá None quando todos os emissores foram largados. Este padrão (uma tarefa dona do estado, que recebe pedidos) evita partilhar um `Mutex` entre muitas tarefas. A saída (cargo run --bin 04-canais):

    reservar 5: Ok(3)
    reservar 4: Err("só há 3 de Conjunto de Panelas")
    reservar 3: Ok(0)
    gestor: todos os emissores fecharam, stock final 0

## O Mutex do Tokio e o da std

Em código async podes usar os dois. O `Mutex` da std bloqueia a thread enquanto espera, mas é mais rápido; serve quando o guarda é largado antes de qualquer .await. O `tokio::sync::Mutex` espera com lock().await e o seu guarda pode atravessar um .await. Se guardares um `MutexGuard` da std durante um .await dentro de tokio::spawn, o compilador recusa:

    error: future cannot be sent between threads safely
       --> src\bin\e3.rs:8:13
        = help: within `{async block@src\bin\e3.rs:8:26: 8:36}`, the trait `Send` is not implemented for `std::sync::MutexGuard<'_, Vec<&str>>`
    note: future is not `Send` as this value is used across an await
      9 |         let mut guarda = c.lock().unwrap();
        |             ---------- has type `std::sync::MutexGuard<'_, Vec<&str>>` which is not `Send`
     10 |         tokio::time::sleep(Duration::from_millis(10)).await;
        |                                                       ^^^^^ await occurs here, with `mut guarda` maybe used later

O exemplo 05 faz o mesmo com o `Mutex` do Tokio, e depois conta visitas com o da std, largando o guarda na própria instrução:

    let mut c = carrinho.lock().await;
    sleep(Duration::from_millis(10)).await; // por exemplo, gravar numa BD
    c.push(produto);

    *visitas.lock().unwrap() += 1; // o guarda é largado no fim da instrução

A saída (cargo run --bin 05-mutex):

    carrinho: ["Atlas Mundial", "Manta de Sofá", "Caneca de Cerâmica"]
    visitas: 100

## Um servidor TCP de eco

tokio::net tem as versões async de `TcpListener` e `TcpStream`. O servidor do exemplo 06 escuta em 127.0.0.1:4400 e lança uma tarefa por ligação, que devolve cada linha recebida com «eco: » à frente:

    loop {
        let (socket, cliente) = listener.accept().await?;
        println!("ligação de {cliente}");
        tokio::spawn(async move {
            let (leitor, mut escritor) = socket.into_split();
            let mut linhas = BufReader::new(leitor).lines();
            while let Ok(Some(linha)) = linhas.next_line().await {
                let resposta = format!("eco: {linha}\n");
                if escritor.write_all(resposta.as_bytes()).await.is_err() {
                    break;
                }
            }
            println!("{cliente} desligou");
        });
    }

O cliente (exemplo 07) liga-se com TcpStream::connect, envia três linhas com write_all e lê as respostas com next_line. Corre o servidor num terminal e o cliente noutro (cargo run --bin 07-eco-cliente):

    enviei "olá, loja", recebi "eco: olá, loja"
    enviei "stock do Atlas Mundial?", recebi "eco: stock do Atlas Mundial?"
    enviei "adeus", recebi "eco: adeus"

No terminal do servidor (a porta do cliente muda em cada ligação):

    servidor de eco à escuta em 127.0.0.1:4400
    ligação de 127.0.0.1:54225
    127.0.0.1:54225 desligou

into_split separa a ligação numa metade de leitura e outra de escrita. lines vem do trait `AsyncBufReadExt` e write_all do `AsyncWriteExt`, que tens de importar. Para o servidor com Ctrl+C. Se o servidor não estiver a correr, o cliente termina com Error: Os { code: 10061, kind: ConnectionRefused, ... }.

## Closures async

Desde a 1.85 há closures async (async |x| { ... }) e os traits `AsyncFn`, `AsyncFnMut` e `AsyncFnOnce`. Antes escrevia-se uma closure que devolvia um bloco async (|x| async move { ... }), que não podia emprestar o que capturava. O exemplo 08:

    async fn somar_precos(ids: &[u32], buscar: impl AsyncFn(u32) -> u32) -> u32 {
        let mut total = 0;
        for &id in ids {
            total += buscar(id).await;
        }
        total
    }

    let buscar = async |id: u32| -> u32 {
        sleep(Duration::from_millis(20)).await; // simula uma consulta
        precos.iter().find(|(p, _)| *p == id).map_or(0, |&(_, c)| c)
    };

O exemplo também tem uma closure async que acrescenta ids a um vetor capturado (`AsyncFnMut`). A saída (cargo run --bin 08-closures-async):

    preço do produto 5: 1490
    2 x produto 1 + produto 10: 3230
    consultas registadas: [5, 1]
    ainda posso usar precos: 3 produtos

## spawn_blocking e como não bloquear o runtime

O runtime tem poucas threads e cada uma corre muitas tarefas. Uma tarefa que faz trabalho de CPU demorado, ou chama uma função bloqueante (std::thread::sleep, std::fs, um `Mutex` da std muito disputado), prende a thread e atrasa todas as outras. Com o runtime de uma só thread (`#[tokio::main(flavor = "current_thread")]`), duas tarefas com std::thread::sleep(100 ms) duas vezes cada, num join!, correram uma depois da outra:

    A passo 1
    A passo 2
    B passo 1
    B passo 2
    ~400 ms

Com tokio::time::sleep(...).await, as duas intercalaram-se e o join! demorou ~200 ms. Para trabalho de CPU, tokio::task::spawn_blocking corre a closure num conjunto de threads à parte e devolve um `JoinHandle`. O exemplo 09 conta os primos até 300 000 enquanto uma tarefa async continua a responder:

    let calculo = tokio::task::spawn_blocking(|| contar_primos(300_000));

A saída (cargo run --bin 09-spawn-blocking):

    tarefa async: batimento 1
    tarefa async: batimento 2
    tarefa async: batimento 3
    primos até 300000: 25997

Os outros dois erros típicos são apanhados ao compilar. Chamar uma async fn sem .await só cria o future, que nunca corre (o programa escreveu apenas «fim»):

    warning: unused implementer of `Future` that must be used
      --> src\bin\e2.rs:10:5
    10 |     gravar_encomenda();
       |     ^^^^^^^^^^^^^^^^^^
       = note: futures do nothing unless you `.await` or poll them

## Resumo

| Construção | Para que serve | Exemplo |
|---|---|---|
| async fn e .await | escrever código que espera sem bloquear | `buscar_stock("Atlas Mundial", 300).await` |
| `tokio::spawn` | lançar uma tarefa independente | `tokio::spawn(async move { ... })` |
| `tokio::join!` | esperar por vários futures ao mesmo tempo | `tokio::join!(a, b, c)` |
| `tokio::select!` | ficar com o primeiro e cancelar os outros | `tokio::select! { r = a => ... }` |
| `mpsc` e `oneshot` | mensagens entre tarefas; uma resposta | `oneshot::channel()` |
| `tokio::sync::Mutex` | guarda que atravessa um .await | `carrinho.lock().await` |
| `TcpListener`, `TcpStream` | rede async | `listener.accept().await?` |
| closures async | closures com .await (1.85) | `impl AsyncFn(u32) -> u32` |
| `spawn_blocking` | trabalho de CPU fora do runtime | `spawn_blocking(f)` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| unused implementer of `Future` | chamaste uma async fn sem .await | acrescenta .await (ou passa o future a spawn ou join!) |
| E0728 await is only allowed inside async | .await numa função normal | marca a função como async |
| future cannot be sent between threads safely | um valor que não é `Send` atravessa um .await | larga o guarda antes do .await ou usa o `Mutex` do Tokio |
| tarefas lentas sem razão | std::thread::sleep ou CPU pesado numa tarefa | usa tokio::time::sleep e spawn_blocking |
| dois .await seguidos demoram a soma | .await espera antes de continuar | usa join! ou tokio::spawn |
| ConnectionRefused (10061) | o servidor não está a correr ou a porta está errada | arranca o servidor primeiro |

## Exercícios

**PRATICAR:** exercícios 49 a 52 do módulo 16 (soluções no módulo 18).

## Fontes oficiais

- Tutorial do Tokio: https://tokio.rs/tokio/tutorial
- Documentação do crate tokio: https://docs.rs/tokio/latest/tokio/
- The Rust Programming Language, capítulo 17 (async e await): https://doc.rust-lang.org/book/ch17-00-async-await.html
- Documentação do trait Future: https://doc.rust-lang.org/std/future/trait.Future.html
- Documentação do trait AsyncFn: https://doc.rust-lang.org/std/ops/trait.AsyncFn.html
- Anúncio do Rust 1.85 (closures async e edição 2024): https://blog.rust-lang.org/2025/02/20/Rust-1.85.0/
