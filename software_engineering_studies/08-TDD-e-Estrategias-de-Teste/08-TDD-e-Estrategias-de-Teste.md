# 08 TDD e estratégias de teste

No módulo 07 escreveste testes para código que já existia. Nesta aula invertes a ordem: com o desenvolvimento guiado por testes (TDD), o teste vem primeiro e o código só existe para o fazer passar. Vês uma sessão completa de TDD, passo a passo e com as saídas reais, e depois as outras estratégias que completam a pirâmide: BDD, testes de integração com bun:sqlite, testes de contrato e de ponta a ponta, testes baseados em propriedades, testes de mutação, testes instáveis e medição de desempenho. Precisas do bun test e dos duplos do módulo 07. Os exemplos estão na pasta `exemplos/` deste módulo.

## O ciclo vermelho, verde, refatorizar

Kent Beck descreveu o TDD no livro Test-Driven Development: By Example (2002), e voltou a resumi-lo no artigo Canon TDD (2023). O ciclo tem três passos curtos, repetidos dezenas de vezes por hora:

| Passo | O que fazes | Como sabes que acabou |
|---|---|---|
| Vermelho | Escreves um teste para o próximo comportamento, e só um | O teste falha, pela razão que esperavas |
| Verde | Escreves o código mais simples que o faz passar | Todos os testes passam |
| Refatorizar | Melhoras nomes e estrutura, sem mudar o comportamento | Os testes continuam verdes |

Antes do primeiro ciclo, Beck faz uma lista de testes: os cenários que se lembra de testar, em frases curtas. A lista muda durante a sessão, porque cada teste ensina alguma coisa sobre o problema.

## Uma sessão de TDD: o bloqueio por multas

A regra: não pode requisitar quem tem multas por pagar de 200 cêntimos ou mais, ou um empréstimo em atraso. A lista de testes de partida: sem nada, pode requisitar; 200 cêntimos bloqueiam; 199 ainda não; um empréstimo em atraso bloqueia; um empréstimo que acaba hoje ainda não está em atraso.

Passo 1, vermelho. O teste vem antes do ficheiro `01-bloqueio.ts`, que ainda não existe:

    test("sem multas nem empréstimos ativos, pode requisitar", () => {
      const situacao = { multasPorPagarCent: 0, datasLimiteAtivas: [] };
      expect(estaBloqueado(situacao, HOJE)).toBe(false);
    });

O bun test 08-TDD-e-Estrategias-de-Teste/exemplos falha logo a carregar (cortei o caminho completo da pasta):

    # Unhandled error between tests
    -------------------------------
    error: Cannot find module './01-bloqueio.ts' from '...\exemplos\01-bloqueio.test.ts'

Passo 2, verde. O código mais simples que passa é fingir a resposta, e é isso que se escreve:

    export function estaBloqueado(_situacao: Situacao, _hoje: string): boolean {
      return false;
    }

O teste passa (1 pass, 0 fail). Passo 3, vermelho outra vez, com o teste «200 cêntimos de multas por pagar bloqueiam». A resposta fingida já não chega (cortei as linhas do código e a do caminho):

    error: expect(received).toBe(expected)

    Expected: true
    Received: false

    (fail) estaBloqueado > 200 cêntimos de multas por pagar bloqueiam [0.62ms]

     1 pass
     1 fail

Passo 4, verde: `return situacao.multasPorPagarCent >= 200;`. O teste dos 199 cêntimos passa à primeira, e mesmo assim fica: é ele que prende o limite (mudar `>=` para `>` não o parte, mas mudar 200 para 199 parte; vês porquê nos testes de mutação). O teste do empréstimo em atraso volta a dar vermelho (`Expected: true`, `Received: false`), e o passo seguinte acrescenta `|| situacao.datasLimiteAtivas.some((d) => d < hoje)`. O último teste da lista, o do empréstimo que acaba hoje, passa logo. Com tudo verde, o passo de refatorizar dá nomes às duas partes da regra e troca o 200 pela constante partilhada:

    function temMultasABloquear(situacao: Situacao): boolean {
      return situacao.multasPorPagarCent >= REGRAS.bloqueioMultasCent;
    }

    // As datas ISO comparam-se como texto: "2026-12-08" < "2026-12-15".
    function temEmprestimoEmAtraso(situacao: Situacao, hoje: string): boolean {
      return situacao.datasLimiteAtivas.some((dataLimite) => dataLimite < hoje);
    }

    export function estaBloqueado(situacao: Situacao, hoje: string): boolean {
      return temMultasABloquear(situacao) || temEmprestimoEmAtraso(situacao, hoje);
    }

E os testes continuam verdes:

    (pass) estaBloqueado > um empréstimo que acaba hoje ainda não está em atraso [0.03ms]

     5 pass
     0 fail

Repara nas três formas de chegar ao verde que Beck descreve, consoante a confiança que tens: fingir (o `return false` do passo 2), triangular (só o segundo exemplo, o dos 200, obrigou a escrever a comparação) e a implementação óbvia (a regra do atraso, escrita de uma vez). Passos pequenos parecem lentos e são o contrário: quando um teste falha, o erro está nas três ou quatro linhas que acabaste de escrever. Se um passo correr mal, desfazes e tentas um mais pequeno.

## BDD: o comportamento na língua do negócio

Dan North apresentou o desenvolvimento guiado por comportamento (BDD) no artigo Introducing BDD (2006): em vez de «testes», falar de comportamentos, escritos em frases que as partes interessadas percebem. O formato Dado, Quando, Então (Given, When, Then) é o dos critérios de aceitação do módulo 02, e a linguagem Gherkin, do Cucumber, torna-o executável:

    # language: pt
    Funcionalidade: Bloqueio de leitores
      Cenário: Multas por pagar acima do limite
        Dado que a Gabriela tem 500 cêntimos de multas por pagar
        Quando tenta requisitar o exemplar E02
        Então o pedido é recusado com o motivo "multas por pagar"

Sem ferramentas extra, o mesmo espírito cabe no bun test: um `describe` por situação («dado um leitor com 500 cêntimos por pagar») e nomes de testes que dizem o resultado em linguagem de negócio.

## Testes de integração com bun:sqlite

Um fake em memória é rápido, mas não é a base de dados. O exemplo 02 tem duas implementações da mesma interface `RepositorioDeEmprestimos`: uma com um `Map` e outra com bun:sqlite, numa base de dados `":memory:"` que desaparece no fim do teste. O `describe.each` corre exatamente os mesmos testes contra as duas:

    const implementacoes = [
      ["em memória", () => new RepositorioEmMemoria()],
      ["bun:sqlite", () => new RepositorioSqlite(new Database(":memory:"))],
    ] as const;

    describe.each(implementacoes)("repositório %s", (_nome, criar) => {
      let repo: RepositorioDeEmprestimos;

      beforeEach(() => {
        repo = criar();
        for (const emprestimo of emprestimos) repo.guardar(emprestimo);
      });
    ...

Um teste só existe para o SQLite: a tabela tem a restrição `CHECK (renovacoes BETWEEN 0 AND 1)`, e guardar um empréstimo com 2 renovações lança um erro com «CHECK constraint failed». O fake não tem essa regra, e é por isso que se testa também a implementação verdadeira. Os 16 testes dos exemplos 01 e 02, mais os 4 do exemplo 03, correm com bun test 08-TDD-e-Estrategias-de-Teste/exemplos:

     20 pass
     0 fail
     20 expect() calls
    Ran 20 tests across 3 files. [29.00ms]

## Testes de contrato e de ponta a ponta

Um teste de contrato verifica só a fronteira entre dois sistemas, por exemplo entre a Biblioteca e a API de um catálogo nacional de livros. Martin Fowler, no artigo Contract Test (2011), usa-os para confirmar que os duplos de um serviço externo continuam a responder como o serviço verdadeiro. A ferramenta Pact automatiza a versão guiada pelo consumidor: o consumidor regista os pedidos que faz e as respostas de que depende, e o fornecedor confirma, nos seus próprios testes, que continua a dá-las. Um teste de ponta a ponta percorre o sistema inteiro pela interface, com tudo ligado (requisitar pela API HTTP e ver o exemplar emprestado, no módulo 14). Dá a confiança maior e custa mais: poucos, para os percursos que não podem falhar.

## Testes baseados em propriedades

Em vez de escolher os exemplos, descreves uma propriedade que tem de valer sempre e deixas um gerador inventar centenas de casos. A ideia vem do QuickCheck, de Koen Claessen e John Hughes, para Haskell (1999). O exemplo 03 usa um gerador pseudoaleatório com semente, para que os mesmos casos se repitam em todas as execuções, e testa a `multaCent` do módulo 07 com 1000 casos:

    test("a multa fica sempre entre 0 e 500 cêntimos", () => {
      const contraexemplo = casos.find((c) => multa(c) < 0 || multa(c) > 500);
      expect(contraexemplo).toBeUndefined();
    });

As outras propriedades: devolver no prazo nunca dá multa, devolver um dia mais tarde nunca baixa a multa e um leitor infantil nunca paga mais do que um adulto. Para ver uma propriedade a falhar, tirei o limite de 500 a uma cópia de treino da `multaCent`. O bun test mostra o primeiro contraexemplo (cortei as linhas do código):

    error: expect(received).toBeUndefined()

    Received: {
      tipo: "infantil",
      dataLimite: "2026-05-06",
      dataFim: "2026-07-18",
    }

    (fail) multaCent em 1000 casos gerados com a semente 20261215 > a multa fica sempre entre 0 e 500 cêntimos [0.71ms]

São 73 dias de atraso a 10 cêntimos: 730 cêntimos, acima do limite. Nenhum dos exemplos escritos à mão no módulo 07 tinha um leitor infantil com tanto atraso.

### Caso real: Heartbleed (2014)

O Heartbleed foi um defeito na extensão heartbeat da biblioteca OpenSSL, que cifra uma grande parte das ligações seguras da Internet. Um pedido heartbeat traz uma mensagem e o comprimento dela, e o servidor devolve a mensagem. O código confiava no comprimento declarado, sem o comparar com o tamanho real: um pedido com uma mensagem pequena e um comprimento grande recebia de volta até 64 KiB da memória do servidor, com chaves privadas, cookies de sessão e passwords. O código entrou no repositório a 31 de dezembro de 2011, saiu na versão 1.0.1 a 14 de março de 2012 e foi revelado a 7 de abril de 2014 (CVE-2014-0160), depois de ter sido encontrado, de forma independente, por Neel Mehta, da Google, e pela empresa Codenomicon. Na altura, cerca de 17% dos servidores web seguros (perto de meio milhão) estariam vulneráveis. A alteração tinha sido revista por um programador do projeto, e o erro passou. Lição: os testes de valores no limite e de entradas que mentem (como as que um gerador ou uma ferramenta de fuzzing inventa) apanham o que os olhos não veem, e cada valor que vem de fora valida-se contra a realidade (módulo 06).

## Testes de mutação

Como sabes se os teus testes são bons? Os testes de mutação, propostos por Richard Lipton em 1971, respondem assim: faz pequenas alterações ao código (mutantes) e vê se algum teste falha. Um mutante que nenhum teste mata é um comportamento que ninguém verificou. Ferramentas como o Stryker fazem isto automaticamente; o exemplo 04 fá-lo à mão para a regra do bloqueio. Executa bun run 08-TDD-e-Estrategias-de-Teste/exemplos/04-mutantes.ts:

    Regra original: passa nos 5 casos
    Com os 3 primeiros testes:
      200 passa a 199      SOBREVIVEU
      >= passa a >         morto por «200 bloqueiam»
      < passa a <=         SOBREVIVEU
      ou passa a e         morto por «200 bloqueiam»
      some passa a every   morto por «sem nada»
    Com os 5 testes:
      200 passa a 199      morto por «199 não»
      >= passa a >         morto por «200 bloqueiam»
      < passa a <=         morto por «acaba hoje»
      ou passa a e         morto por «200 bloqueiam»
      some passa a every   morto por «sem nada»

Com os três primeiros testes, a cobertura de linhas já seria de 100%, e dois mutantes sobrevivem. Os dois testes de limite que pareciam redundantes no TDD são os que os matam.

## Testes instáveis e desempenho

Um teste instável (flaky) passa e falha sem o código mudar. É pior do que não ter o teste: a equipa aprende a ignorar o vermelho. As causas mais comuns (Martin Fowler discute-as no artigo Eradicating Non-Determinism in Tests, de 2011):

| Causa | Exemplo | Remédio |
|---|---|---|
| O relógio | Um teste que só falha à meia-noite | Relógio injetado ou `setSystemTime` (módulo 07) |
| A ordem dos testes | Um teste usa dados que outro deixou | Estado novo em cada `beforeEach` |
| Aleatoriedade sem semente | Um caso raro aparece uma vez em cem | Gerador com semente, mostrada no nome do teste |
| Rede e serviços externos | Um serviço lento ou em baixo | Duplos, ou testes de contrato |
| Concorrência e esperas fixas | Um `sleep` que às vezes é curto | Esperar pelo acontecimento, não por um tempo |

O bun test ajuda a encontrá-los: --randomize corre os testes por outra ordem (e mostra a semente, para repetir) e --rerun-each corre cada ficheiro várias vezes. Com bun test --randomize --seed 42 08-TDD-e-Estrategias-de-Teste/exemplos, os 20 testes passam numa ordem diferente; com --rerun-each 3, os 60 passam.

Medir o desempenho segue a mesma disciplina dos testes: antes de otimizar, mede. O exemplo 05 compara duas formas de encontrar os empréstimos de um leitor entre 200 000, com `performance.now()` e `Bun.nanoseconds()`, aquecendo o código antes de medir. Os números mudam de máquina para máquina; nesta execução:

    200000 empréstimos, 10000 leitores
    criar o índice: 22.6 ms, uma vez
    filter sobre a lista: 530.8 µs por pesquisa
    Map indexado por leitor: 0.2 µs por pesquisa
    mesmo resultado: true

O índice custa 22 ms a criar e compensa a partir de umas dezenas de pesquisas. Para uma biblioteca com 10 empréstimos, o `filter` chega e sobra.

## Resumo

| Prática | Para que serve | Exemplo |
|---|---|---|
| TDD | Desenhar o código a partir do comportamento, em passos pequenos | Vermelho, verde, refatorizar |
| BDD | Escrever o comportamento na língua do negócio | Dado, Quando, Então |
| Integração com bun:sqlite | Testar a dependência real, sem servidor | `new Database(":memory:")` |
| O mesmo teste para duas implementações | Garantir que o fake se porta como a base de dados | `describe.each(implementacoes)` |
| Propriedades | Centenas de casos gerados, com semente | A multa fica entre 0 e 500 |
| Mutação | Medir se os testes apanham alterações | O mutante «200 passa a 199» |
| Medir desempenho | Decidir com números, não com palpites | `Bun.nanoseconds()` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| Escrever vários testes antes de os pôr a passar | Parece adiantar trabalho | Um teste vermelho de cada vez |
| Não ver o teste falhar | Pressa de ir para o verde | Confirma que falha e pela razão certa |
| Confiar só no fake | É rápido | Corre os mesmos testes contra a implementação real |
| Aleatoriedade sem semente | `Math.random()` é o mais à mão | Gerador com semente, para repetir a falha |
| Ignorar um teste instável | «Às vezes falha» | Encontra a causa ou retira o teste e regista a dívida |
| Otimizar sem medir | Intuição | Mede, otimiza o que pesa e volta a medir |

## Exercícios

**PRATICAR:** faz os exercícios 33 a 36 no módulo 15 e confere as soluções no módulo 17.

## Fontes e leituras

- [Canon TDD (Kent Beck, 2023)](https://tidyfirst.substack.com/p/canon-tdd)
- [Test Driven Development (Martin Fowler)](https://martinfowler.com/bliki/TestDrivenDevelopment.html)
- [Introducing BDD (Dan North, 2006)](https://dannorth.net/blog/introducing-bdd/)
- [Referência do Gherkin (Cucumber)](https://cucumber.io/docs/gherkin/reference/)
- [Documentação do Bun: SQLite](https://bun.com/docs/runtime/sqlite)
- [Contract Test (Martin Fowler)](https://martinfowler.com/bliki/ContractTest.html)
- [Pact Docs](https://docs.pact.io/)
- [QuickCheck (Wikipédia em inglês)](https://en.wikipedia.org/wiki/QuickCheck)
- [Mutation testing (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Mutation_testing)
- [Stryker Mutator](https://stryker-mutator.io/)
- [Eradicating Non-Determinism in Tests (Martin Fowler)](https://martinfowler.com/articles/nonDeterminism.html)
- [Heartbleed (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Heartbleed)
- [Documentação do Bun: utilitários (Bun.nanoseconds)](https://bun.com/docs/runtime/utils)
