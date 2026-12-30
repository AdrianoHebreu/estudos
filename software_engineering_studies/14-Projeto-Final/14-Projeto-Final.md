# 14 Projeto final: a Biblioteca

Neste módulo juntas o que o curso ensinou num só projeto: a Biblioteca de ponta a ponta, das histórias de utilizador à API HTTP. Vais ver as histórias e os critérios de aceitação (módulo 02), três decisões registadas em ADR (módulo 12), o modelo do domínio (módulo 03), as regras escritas com TDD (módulo 08), dois repositórios atrás da mesma porta (módulos 05 e 12), a API com Bun.serve e os registos estruturados (módulo 13) e uma verificação local com as etapas do pipeline (módulo 11). O projeto está na pasta `biblioteca/`, com o código em `src/` e os testes em `testes/`. Os quatro exercícios acrescentam-lhe funcionalidades.

## Histórias e critérios de aceitação

A primeira versão cabe em seis histórias, no formato «Como... quero... para...»:

| Como | Quero | Para |
|---|---|---|
| Leitor | ver que livros têm exemplares disponíveis | não ir à biblioteca em vão |
| Funcionário do balcão | registar um empréstimo | o leitor levar o livro com um prazo |
| Funcionário do balcão | registar uma devolução | o exemplar voltar a circular ou ficar guardado |
| Leitor | renovar um empréstimo | ficar com o livro mais 14 dias |
| Leitor | reservar um livro sem exemplares livres | ser o próximo a levá-lo |
| Leitor | consultar as minhas multas | saber se posso requisitar |

Os critérios de aceitação da segunda história, em Dado/Quando/Então:

    Cenário: requisição aceite
      Dado um leitor sem multas por pagar nem empréstimos em atraso
      E um exemplar disponível
      Quando o balcão regista o empréstimo a 2026-12-15
      Então o empréstimo fica com a data-limite 2026-12-29
      E o exemplar passa a «emprestado»
    Cenário: leitor bloqueado
      Dado que a Gabriela Lopes tem 5,00 € de multas por pagar
      Quando o balcão tenta registar um empréstimo
      Então o pedido é recusado com o motivo «multas por pagar (5,00 €)»

Cada cenário é um teste em `testes/servico.test.ts`, com o nome do critério: «dado um leitor sem bloqueio, o prazo é de 14 dias», «dadas multas de 5,00 € por pagar, recusa».

## Três decisões registadas em ADR

    ADR 001: Arquitetura hexagonal. Estado: aceite.
      Contexto: as regras mudam pouco; a forma de as servir e de guardar os
      dados vai mudar. Decisão: um núcleo (dominio.ts e servico.ts) que só
      conhece portas (portas.ts); HTTP, SQLite e registos são adaptadores,
      ligados em principal.ts. Consequências: o núcleo testa-se sem rede nem
      base de dados; há mais ficheiros e uma regra a vigiar, com um teste.

    ADR 002: Dois repositórios atrás da mesma porta. Estado: aceite.
      Contexto: os testes querem rapidez; a produção quer transações.
      Decisão: uma porta Repositorio síncrona, implementada em memória e em
      bun:sqlite, com um teste de contrato comum. Consequências: trocar é
      uma linha; cada método novo da porta faz-se duas vezes.

    ADR 003: Recusas de negócio como valores. Estado: aceite.
      Contexto: «leitor bloqueado» não é um erro do programa, é uma resposta
      esperada. Decisão: os casos de uso devolvem um Resultado com o tipo de
      falha (invalido, nao_encontrado, recusado); as exceções ficam para
      dados incoerentes. Consequências: o TypeScript obriga a tratar a falha
      e o adaptador HTTP traduz cada tipo num estado (400, 404, 409).

## O modelo e a estrutura do projeto

O projeto usa os tipos e as regras do módulo partilhado `00-Introducao/exemplos/biblioteca.ts`. O estado de um exemplar é uma pequena máquina de estados (as reparações ficam para outra versão):

    stateDiagram-v2
      disponivel --> emprestado: requisitar
      emprestado --> disponivel: devolver, sem reservas
      emprestado --> reservado: devolver, com reservas
      reservado --> emprestado: requisitar, só o primeiro da fila
      em_reparacao --> disponivel: reparar

    biblioteca/
      src/dominio.ts              regras puras: atraso, multa, bloqueio
      src/portas.ts               Repositorio, Relogio e Registo
      src/servico.ts              os casos de uso (o núcleo)
      src/repositorio-memoria.ts  adaptador: os dados em memória
      src/repositorio-sqlite.ts   adaptador: bun:sqlite em ":memory:"
      src/http.ts                 adaptador: a API com Bun.serve
      src/registo.ts              adaptador: registos em JSON
      src/principal.ts            raiz de composição e demonstração
      testes/                     5 ficheiros, 59 testes
      verificar.ts                as etapas do pipeline, localmente

## As regras, com TDD

O `dominio.ts` só tem funções puras, com a data de hoje como parâmetro. Um ciclo, para a regra «não se renova um empréstimo em atraso». Primeiro o teste:

    test("recusa um empréstimo em atraso", () => {
      const atrasado = { ...emprestimo("P09"), dataLimite: "2026-12-14" };
      expect(motivoParaNaoRenovar(atrasado, false, HOJE)).toBe("está em atraso");
    });

Sem a regra, bun test 14-Projeto-Final/biblioteca/testes/dominio.test.ts -t "em atraso" fica vermelho (mostro as linhas do erro e o fim):

    error: expect(received).toBe(expected)

    Expected: "está em atraso"
    Received: null

    (fail) motivoParaNaoRenovar > recusa um empréstimo em atraso [1.49ms]

     3 pass
     11 filtered out
     1 fail

Fica verde com uma linha em `motivoParaNaoRenovar`, antes da verificação das reservas: `if (estaEmAtraso(e, hoje)) return "está em atraso";`. A ordem das verificações é uma decisão: o P04 da Eva está renovado e em atraso, e a mensagem diz o primeiro motivo. Os testes do domínio usam os factos dos dados com test.each: 140 cêntimos para o P02, 500 (e não 940) para o P08, nenhum atraso no último dia do prazo.

## Dois repositórios atrás da mesma porta

A porta diz o que o núcleo precisa, sem dizer como se guarda. Um excerto:

    export interface Repositorio {
      exemplar(id: string): Exemplar | undefined;
      reservas(livroId?: string): Reserva[]; // por ordem de data
      guardarEmprestimo(e: Emprestimo): void; // cria ou substitui
      proximoId(prefixo: PrefixoDeId): string;
      // Ou todas as escritas de f ficam feitas, ou nenhuma.
      emTransacao<T>(f: () => T): T;
    }

Requisitar escreve duas coisas (o empréstimo e o estado do exemplar), por isso o serviço fá-lo dentro de `emTransacao`. No SQLite é `this.bd.transaction(f)()`; em memória, guarda-se uma cópia e repõe-se se houver uma exceção (é a A10 do OWASP do módulo 13). O SQLite abre a base com `strict: true`, que dá erro num parâmetro sem valor em vez de gravar NULL, e o SQL só junta nomes de colunas fixos no código: os valores vão sempre como parâmetros. O mesmo teste de contrato corre para os dois, com describe.each:

    const implementacoes: [string, () => Repositorio][] = [
      ["em memória", () => new RepositorioEmMemoria()],
      ["SQLite", () => new RepositorioSqlite()],
    ];

Corre bun test 14-Projeto-Final/biblioteca/testes/repositorios.test.ts (mostro três dos testes do SQLite e o fim):

    (pass) repositório SQLite > lê os dados iniciais [3.12ms]
    (pass) repositório SQLite > os ids novos nunca se repetem, mesmo depois de apagar [0.65ms]
    (pass) repositório SQLite > uma exceção na transação desfaz todas as escritas [0.62ms]

     14 pass
     0 fail

## A API HTTP

O adaptador HTTP usa as rotas do Bun.serve, com parâmetros no caminho (`pedido.params.id`), e traduz cada falha num estado:

| Pedido | Caso de uso | Sucesso | Recusas |
|---|---|---|---|
| GET /livros | listarLivros | 200 | nenhuma |
| POST /emprestimos | requisitar | 201 | 400, 404, 409 |
| POST /emprestimos/:id/devolucao | devolver | 200 | 404, 409 |
| POST /emprestimos/:id/renovacao | renovar | 200 | 404, 409 |
| POST /reservas | reservar | 201 | 400, 404, 409 |
| GET /leitores/:id/multas | consultarMultas | 200 | 400, 404 |

O corpo dos pedidos é validado na fronteira, como no módulo 13: um leitorId que não é um inteiro positivo dá 400 antes de chegar ao serviço. A raiz de composição, `principal.ts`, escolhe as peças, arranca o servidor com `port: 0`, faz uma sequência de pedidos e para-o. Executa com bun run 14-Projeto-Final/biblioteca/src/principal.ts (mostro uma parte):

    POST /emprestimos {"leitorId":7,"exemplarId":"E02"} → 409
      {"erro":"Gabriela Lopes não pode requisitar: multas por pagar (5,00 €)"}
    POST /emprestimos/P06/devolucao → 200
      {"emprestimoId":"P06","exemplarId":"E05","multaCent":0,"estado":"reservado","guardadoPara":3}
    POST /emprestimos {"leitorId":1,"exemplarId":"E05"} → 409
      {"erro":"O exemplar E05 está reservado"}
    POST /emprestimos {"leitorId":3,"exemplarId":"E05"} → 201
      {"id":"P12","exemplarId":"E05","leitorId":3,"dataEmprestimo":"2026-12-15","dataLimite":"2026-12-29","dataDevolucao":null,"renovacoes":0}
    GET /leitores/5/multas → 200
      {"leitorId":5,"porPagarCent":0,"aCorrerCent":140,"bloqueio":"empréstimo em atraso"}

A devolução do Filipe deixa o E05 guardado para a Carla, a primeira da fila de L03; a Ana, segunda da fila, não o pode levar. Com bun run 14-Projeto-Final/biblioteca/src/principal.ts --sqlite, a saída é igual linha a linha, menos a primeira, que diz «Repositório: SQLite». Os testes de ponta a ponta (`testes/http.test.ts`) fazem o mesmo contra o repositório SQLite.

## Registos estruturados

O adaptador HTTP regista uma linha por pedido (com um pedidoId, o método, o caminho e o estado) e o serviço regista os acontecimentos de negócio. A demonstração guarda as linhas e mostra no fim as que não são pedidos aceites:

    {"ts":"2026-12-15T10:00:00.000Z","nivel":"aviso","msg":"pedido recusado","pedidoId":"p2","metodo":"POST","caminho":"/emprestimos","estado":409}
    {"ts":"2026-12-15T10:00:00.000Z","nivel":"info","msg":"exemplar guardado","exemplarId":"E05","reservaId":"R01","leitorId":3}

O relógio dos registos é injetado e os registos levam identificadores, nunca emails nem nomes. Em produção, as linhas vão para a saída padrão e a plataforma recolhe-as, como manda o fator XI do Twelve-Factor App (módulo 11).

## Verificar antes de entregar

O `verificar.ts` corre localmente as etapas do pipeline do módulo 11 e acrescenta a demonstração com SQLite. Executa com bun run 14-Projeto-Final/biblioteca/verificar.ts:

    ✓ tipos (609 ms)
    ✓ lint (737 ms)
    ✓ formato (776 ms)
    ✓ testes: 59 pass, 0 fail (608 ms)
    ✓ demonstração com SQLite (652 ms)
    Pronto para revisão.

Verde não chega: a revisão de código (módulo 10) olha para o que as ferramentas não veem. Uma lista para este projeto:

| Pergunta | Onde se vê |
|---|---|
| A alteração faz o que a história pede, e os critérios são testes? | `testes/servico.test.ts` |
| O núcleo continua sem HTTP, SQL nem Bun? | `testes/arquitetura.test.ts` |
| Os dois repositórios passam o mesmo contrato? | `testes/repositorios.test.ts` |
| A entrada é validada na fronteira e o SQL só usa parâmetros? | `http.ts` e `repositorio-sqlite.ts` |
| O dinheiro está em cêntimos e a data vem do relógio? | `dominio.ts` e `servico.ts` |
| As escritas que andam juntas estão numa transação? | `servico.ts` |
| Os registos não têm dados pessoais nem segredos? | `registo.ts` e quem o chama |
| A alteração é pequena o bastante para rever de uma vez? | o pull request |

## Resumo

| Prática | Para que serve | No projeto |
|---|---|---|
| Histórias e critérios | Saber o que construir e quando está feito | Seis histórias; cenários como testes |
| ADR | Guardar o porquê das decisões | Hexagonal, dois repositórios, Resultado |
| Arquitetura hexagonal | Núcleo testável e adaptadores trocáveis | `portas.ts` e `principal.ts` |
| TDD | Regras certas e com testes desde o início | `motivoParaNaoRenovar` |
| Teste de contrato | Garantir que as implementações se trocam | describe.each nos dois repositórios |
| Registos estruturados | Seguir o que aconteceu | Uma linha JSON por pedido |
| Verificação local | Não pedir revisão com o pipeline vermelho | `verificar.ts` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| Começar pela base de dados | Parece a parte «a sério» | Começar pelas regras e pelas portas; o SQLite é um adaptador |
| Regras de negócio no adaptador HTTP | É onde chega o pedido | O adaptador valida a forma e traduz; as regras ficam no serviço |
| Lançar exceções para recusas normais | É o hábito | Um Resultado com o tipo de falha (ADR 003) |
| Duas escritas sem transação | Funciona quando nada falha | `emTransacao` |
| Ler a data com new Date() no serviço | É mais rápido de escrever | Um relógio injetado na raiz de composição |
| Pedir revisão sem correr a verificação | Pressa | `verificar.ts` antes de cada pull request |

## Exercícios

**PRATICAR:** faz os exercícios 57 a 60 no módulo 15 e confere as soluções no módulo 17. Cada um acrescenta uma funcionalidade ao projeto: copia a pasta `biblioteca/` e trabalha na cópia.

## Fontes e leituras

- [Alistair Cockburn, Hexagonal Architecture](https://alistair.cockburn.us/hexagonal-architecture/)
- [Michael Nygard, Documenting Architecture Decisions](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions)
- [Cucumber, referência do Gherkin](https://cucumber.io/docs/gherkin/reference/)
- [Mermaid, diagramas de estados](https://mermaid.js.org/syntax/stateDiagram.html)
- [Martin Fowler, Contract Test](https://martinfowler.com/bliki/ContractTest.html)
- [Google, What to look for in a code review](https://google.github.io/eng-practices/review/reviewer/looking-for.html)
- [Documentação do Bun: rotas do Bun.serve](https://bun.com/docs/runtime/http/routing)
- [Documentação do Bun: SQLite](https://bun.com/docs/runtime/sqlite)
- [The Twelve-Factor App, XI. Logs](https://12factor.net/logs)
