# 12 Concorrência

Neste módulo pões várias threads a trabalhar ao mesmo tempo: crias threads com spawn e esperas por elas com join, empresta dados com thread::scope, trocas mensagens por canais, partilhas estado com `Arc`, `Mutex` e `RwLock`, usas tipos atómicos, percebes os traits `Send` e `Sync`, inicializas valores globais com `OnceLock` e `LazyLock`, evitas deadlocks e calculas o total das encomendas em paralelo. Precisas do ownership (módulo 02), das closures (módulo 08) e dos smart pointers (módulo 11). Ao contrário do JavaScript (um event loop) e do Python (o GIL), as threads do Rust correm mesmo em paralelo, e o compilador recusa as corridas de dados. Os exemplos estão na pasta exemplos/.

## Threads: spawn e join

thread::spawn cria uma thread do sistema operativo que corre a closure que lhe passas e devolve um `JoinHandle`. join espera que a thread termine e devolve um `Result`: Ok com o valor que a closure devolveu, ou Err se a thread entrou em pânico. O exemplo 01 divide os totais das 12 encomendas por três threads:

    let mut handles = Vec::new();
    for (n, parte) in totais.chunks(4).enumerate() {
        let parte = parte.to_vec(); // cada thread fica com a sua cópia
        let handle = thread::spawn(move || {
            let soma: u32 = parte.iter().sum();
            (n, parte.len(), soma)
        });
        handles.push(handle);
    }

O main faz join de cada handle, por ordem, e soma os resultados. A saída (cargo run --bin 01-threads):

    thread 0: 4 encomendas, 23990 cêntimos
    thread 1: 4 encomendas, 34299 cêntimos
    thread 2: 4 encomendas, 42260 cêntimos
    total: 100549 cêntimos (1005,49 EUR)

As threads podem acabar por qualquer ordem; a saída é sempre esta porque só o main escreve, depois de cada join. A thread pode viver mais do que a função que a criou, por isso a closure tem de ser dona de tudo o que usa (move). Sem o move, o compilador recusa:

    error[E0373]: closure may outlive the current function, but it borrows `totais`, which is owned by the current function
     --> src\bin\e1.rs:5:32
    5 |     let handle = thread::spawn(|| totais.iter().sum::<u32>());
      |                                ^^ ------ `totais` is borrowed here
    help: to force the closure to take ownership of `totais` (and any other referenced variables), use the `move` keyword

## Threads com âmbito: thread::scope

thread::scope (desde a 1.63) cria um âmbito em que todas as threads terminam antes de a função scope regressar. Como o compilador sabe isso, as threads podem **emprestar** variáveis locais, sem move nem `Arc`. O exemplo 02 soma as duas metades dos totais e depois aplica um desconto de 10% em paralelo, com cada thread a alterar a sua parte do array:

    let (a, b) = totais.split_at(6);
    let (soma_a, soma_b) = thread::scope(|s| {
        let h1 = s.spawn(|| a.iter().sum::<u32>());
        let h2 = s.spawn(|| b.iter().sum::<u32>());
        (h1.join().unwrap(), h2.join().unwrap())
    });

A saída (cargo run --bin 02-scope):

    metades: 43559 + 56990 = 100549
    com 10% de desconto: [1161, 1665, 2699, 4491, 1341, 7110, 1980, 8091, 3105, 585]

O desconto usa precos.chunks_mut(4): cada thread recebe uma `&mut [u32]` que não se sobrepõe às outras, e a regra «uma &mut de cada vez» continua cumprida. Sempre que as threads não precisam de sobreviver à função, prefere thread::scope.

## Canais: mensagens entre threads

Um canal mpsc (multiple producer, single consumer) tem um emissor (`Sender`), que se pode clonar, e um recetor (`Receiver`). send move o valor para o canal: depois de enviado, já não é da thread que o enviou. No exemplo 03, três canais de venda enviam as vendas para o main, que as agrega:

    for (canal, vendas) in canais {
        let tx = tx.clone(); // um emissor por thread
        thread::spawn(move || {
            for cent in vendas {
                tx.send(Venda { canal, cent }).expect("o recetor fechou");
            }
        });
    }
    drop(tx); // sem isto, o for abaixo nunca terminaria

Depois, for venda in rx recebe as mensagens até todos os emissores terem sido largados. A saída (cargo run --bin 03-canais):

    loja física  vendas: 2  total:  4100 cêntimos
    online       vendas: 3  total:  5779 cêntimos
    telefone     vendas: 1  total:  8990 cêntimos

As mensagens chegam por uma ordem que muda de execução para execução; a saída é estável porque o resumo é um `BTreeMap`. recv bloqueia à espera de uma mensagem, try_recv não bloqueia e recv_timeout espera um tempo máximo. mpsc::sync_channel(n) cria um canal com capacidade n, em que send bloqueia quando o canal está cheio.

## Arc, Mutex e RwLock

Para várias threads alterarem o mesmo valor, juntas dois tipos: `Arc<T>` (atomic reference counted), o `Rc` com contador atómico, que dá vários donos entre threads; e `Mutex<T>`, que deixa uma só thread de cada vez aceder ao valor. lock devolve um guarda (`MutexGuard`) que dá acesso ao valor e liberta o `Mutex` quando é largado. No exemplo 04, quatro caixas vendem do mesmo stock:

    for caixa in 1..=4 {
        let stock = Arc::clone(&stock);
        handles.push(thread::spawn(move || {
            for _ in 0..25 {
                let mut s = stock.lock().unwrap();
                *s.get_mut("Caneca de Cerâmica").unwrap() -= 1;
                *s.get_mut("Carregador USB-C").unwrap() -= caixa % 2;
            } // o guarda é largado aqui e o Mutex fica livre
        }));
    }

O exemplo acaba com um `RwLock`, que aceita várias leituras ao mesmo tempo (read) ou uma escrita (write). A saída (cargo run --bin 04-arc-mutex):

    stock final: {"Caneca de Cerâmica": 100, "Carregador USB-C": 50}
    lidos: [1290, 1850, 2999]; depois: [1290, 1850, 2999, 4990]

Se uma thread entra em pânico com o guarda na mão, o `Mutex` fica **envenenado** (poisoned): o valor pode ter ficado a meio de uma alteração, e os lock seguintes devolvem Err. O exemplo 05 provoca isso numa thread chamada caixa-2, que soma 1290 ao total e entra em pânico. A saída completa, com a mensagem de pânico (cargo run --bin 05-envenenamento):

    thread 'caixa-2' (31064) panicked at src\bin\05-envenenamento.rs:15:13:
    leitor de cartões avariado
    note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace
    a thread falhou? true
    envenenado? true
    lock() deu Err; o valor: 1290
    depois de clear_poison: false

O erro (`PoisonError`) traz o guarda: into_inner dá-te o valor mesmo assim, e clear_poison retira a marca quando sabes que o valor está consistente. É por isso que se vê tanto lock().unwrap(): na maioria dos programas, um `Mutex` envenenado é um erro de que não vale a pena recuperar.

## Tipos atómicos

Para um contador ou uma flag, um `Mutex` é pesado. Os tipos de std::sync::atomic (`AtomicUsize`, `AtomicU32`, `AtomicBool`, ...) alteram o valor numa só instrução do processador, sem bloquear, e podem ficar numa variável static. Cada operação recebe uma `Ordering`: Relaxed chega para um contador; SeqCst é a mais forte e a escolha segura quando tens dúvidas. O exemplo 06 conta visitas com fetch_add em oito threads e usa update e try_update (desde a 1.95), que aplicam uma closure ao valor de forma atómica e devolvem o valor anterior:

    maior.update(Ordering::SeqCst, Ordering::SeqCst, |m| m.max(t));

    let r = stock.try_update(Ordering::SeqCst, Ordering::SeqCst, |s| {
        s.checked_sub(pedido)
    });

A saída (cargo run --bin 06-atomicos):

    visitas: 8000
    maior encomenda: 15890
    pedido de 4: Ok(10)
    pedido de 3: Ok(6)
    pedido de 5: Err(3)
    pedido de 2: Ok(3)
    stock final: 1

As 8000 visitas estão certas porque fetch_add é indivisível: com uma variável normal, duas threads podiam ler o mesmo valor e perder um incremento (e o compilador nem deixaria partilhá-la). Em try_update, a closure devolve None para recusar: o pedido de 5 falhou porque só havia 3, e o Err traz o valor atual.

## Send e Sync

Dois traits marcadores dizem ao compilador o que pode atravessar threads. Um tipo é `Send` se pode ser **movido** para outra thread, e `Sync` se pode ser **partilhado** por referência entre threads (T é `Sync` quando `&T` é `Send`). O compilador implementa-os sozinho: uma struct é `Send` se todos os campos forem. `Rc` não é nenhum dos dois (o contador não é atómico) e `RefCell` não é `Sync`. Mover um `Rc` para uma thread dá:

    error[E0277]: `Rc<Vec<i32>>` cannot be sent between threads safely
     --> src\bin\e2.rs:7:32
      = help: within `{closure@src\bin\e2.rs:7:32: 7:39}`, the trait `Send` is not implemented for `Rc<Vec<i32>>`
    note: required because `copia` is used within this closure

A correção é trocar `Rc` por `Arc`, e `RefCell` por `Mutex` ou `RwLock`. É assim que o Rust impede corridas de dados: não há uma verificação ao executar, o programa simplesmente não compila.

## OnceLock e LazyLock

Uma variável static mutável exigiria unsafe (módulo 14). Para um valor global que se calcula uma vez, a biblioteca padrão tem dois tipos seguros entre threads. `OnceLock<T>` começa vazio e é preenchido uma vez, com set ou get_or_init. `LazyLock<T>` recebe a função de inicialização na declaração e corre-a no primeiro acesso; é o `LazyCell` do módulo 11 para várias threads.

    static NOME_LOJA: OnceLock<String> = OnceLock::new();

    static IVA: LazyLock<HashMap<&str, u32>> = LazyLock::new(|| {
        println!("(a construir a tabela de IVA)");
        HashMap::from([("Livros", 6), ("Eletrónica", 23), ("Casa", 23)])
    });

O main do exemplo 07 inicializa o nome, tenta um segundo set e lê o IVA em três threads ao mesmo tempo. A saída (cargo run --bin 07-oncelock-lazylock):

    loja: Loja do Curso
    segundo set aceite? false
    (a construir a tabela de IVA)
    taxas: [6, 23, 23]

A tabela foi construída uma só vez, embora três threads lhe tenham acedido.

## Deadlocks

Um deadlock acontece quando duas threads esperam uma pela outra para sempre. O caso clássico: a thread 1 tranca o armazém e depois a loja, enquanto a thread 2 tranca a loja e depois o armazém. Este programa compila sem avisos:

    let t1 = thread::spawn(move || {
        let mut origem = a.lock().unwrap(); // 1.º armazém
        thread::sleep(Duration::from_millis(50));
        let mut destino = l.lock().unwrap(); // 2.º loja
        *origem -= 5;
        *destino += 5;
    });

A t2 faz o mesmo com a ordem trocada (primeiro l, depois a). Executado com timeout 5, o programa não escreveu nada e foi terminado ao fim de 5 segundos: cada thread tinha um `Mutex` e esperava pelo outro. O compilador não deteta deadlocks. As regras para os evitar:

- Tranca sempre os `Mutex` pela mesma ordem (por exemplo, por id crescente).
- Segura o guarda o mínimo possível: copia o que precisas e larga-o (com um bloco ou drop) antes de chamar outras funções ou de trancar outro `Mutex`.
- Prefere canais quando as threads só precisam de passar dados umas às outras.
- try_lock não bloqueia: devolve Err se o `Mutex` estiver ocupado.

## Paralelizar o total das encomendas

O exemplo 08 junta tudo: repete as 26 linhas das encomendas da loja até 5,2 milhões, calcula o total numa thread e depois em tantas threads quantos os núcleos (available_parallelism), cada uma com um pedaço do vetor:

    let tamanho = linhas.len().div_ceil(nucleos);
    let paralelo: u64 = thread::scope(|s| {
        let handles: Vec<_> = linhas
            .chunks(tamanho)
            .map(|parte| s.spawn(move || total(parte)))
            .collect();
        handles.into_iter().map(|h| h.join().unwrap()).sum()
    });

Mede-se sempre em release. A saída de cargo run --release --bin 08-total-paralelo, numa máquina com 8 núcleos (os tempos mudam de execução para execução):

    linhas: 5200000, núcleos: 8
    sequencial: 20109800000 em 3.0913ms
    paralelo:   20109800000 em 2.1905ms
    iguais? true

O resultado é o mesmo e o ganho é pequeno: somar é tão rápido que o limite é a velocidade da memória, não o processador, e criar as threads também custa. Paralelizar compensa quando cada elemento dá trabalho a sério; mede antes e depois.

## Resumo

| Construção | Para que serve | Exemplo |
|---|---|---|
| `thread::spawn` e join | criar uma thread e esperar pelo resultado | `handle.join().unwrap()` |
| `thread::scope` | threads que emprestam dados locais | `thread::scope(f)` com `s.spawn(g)` |
| `mpsc::channel` | enviar mensagens entre threads | `tx.send(v)` e `for v in rx` |
| `Arc<T>` | vários donos entre threads | `Arc::clone(&stock)` |
| `Mutex<T>` | uma thread de cada vez | `stock.lock().unwrap()` |
| `RwLock<T>` | várias leituras ou uma escrita | `precos.read().unwrap()` |
| atómicos | contadores e flags sem bloquear | `VISITAS.fetch_add(1, Ordering::Relaxed)` |
| `update`, `try_update` | alterar um atómico com uma closure (1.95) | `a.update(o1, o2, f)` |
| `OnceLock`, `LazyLock` | valores globais inicializados uma vez | `static IVA: LazyLock<...>` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| E0373 closure may outlive the current function | a thread pode durar mais do que as variáveis emprestadas | usa move, ou thread::scope |
| E0277 cannot be sent between threads safely | `Rc` ou `RefCell` numa thread | usa `Arc` e `Mutex` |
| o for sobre o recetor nunca acaba | ainda há um `Sender` vivo (o original) | faz drop(tx) depois de distribuir os clones |
| lock() devolve Err | o `Mutex` está envenenado por um pânico | trata o `PoisonError` ou deixa o unwrap terminar |
| o programa fica parado | deadlock: dois `Mutex` trancados por ordens diferentes | tranca sempre pela mesma ordem e larga cedo os guardas |
| paralelo mais lento que o sequencial | pouco trabalho por thread ou medido em debug | mede em release e paraleliza só trabalho pesado |

## Exercícios

**PRATICAR:** exercícios 45 a 48 do módulo 16 (soluções no módulo 18).

## Fontes oficiais

- The Rust Programming Language, capítulo 16 (concorrência sem medo): https://doc.rust-lang.org/book/ch16-00-concurrency.html
- The Rust Programming Language, estado partilhado com Mutex e Arc: https://doc.rust-lang.org/book/ch16-03-shared-state.html
- Documentação de std::thread (spawn, scope): https://doc.rust-lang.org/std/thread/index.html
- Documentação de std::sync (Arc, Mutex, RwLock, OnceLock, LazyLock, mpsc): https://doc.rust-lang.org/std/sync/index.html
- Documentação de std::sync::atomic: https://doc.rust-lang.org/std/sync/atomic/index.html
- Rustonomicon, Send e Sync: https://doc.rust-lang.org/nomicon/send-and-sync.html
