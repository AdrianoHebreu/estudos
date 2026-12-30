# 06 Código limpo e tratamento de erros

O código é lido muitas mais vezes do que é escrito: por quem o revê, por quem o muda daqui a um ano e por ti, quando já não te lembras porque o escreveste assim. Nesta aula vês o que torna o código fácil de ler (nomes, funções pequenas, comentários úteis, formatação automática e linter) e como tratar o que corre mal: exceções, erros como valores, validação nas fronteiras, `null` e `undefined` no modo estrito, imutabilidade, dinheiro e datas. Precisas dos tipos da Biblioteca (módulo 00) e das uniões discriminadas do módulo 03. Os exemplos estão na pasta `exemplos/` deste módulo.

## Nomes que dizem o que são

Um bom nome poupa um comentário e evita um erro. Usa as palavras do domínio (a linguagem ubíqua do módulo 03), põe a unidade no nome quando há mais de uma possível, escreve os booleanos como perguntas e as funções como verbos. Letras soltas só em âmbitos de uma linha, como `(e) => e.id`.

| Antes | Depois | Porquê |
|---|---|---|
| `calc(d)` | `relatorioDeDividas(biblioteca, hoje)` | Diz o que devolve e de que depende |
| `t` | `dividaCent` | Diz o que guarda e em que unidade |
| `86400000` | `MS_POR_DIA` | Um número mágico ganha nome e explica-se sozinho |
| `flag` | `estaBloqueado` | Um booleano lê-se como uma pergunta |
| `dados`, `info`, `gestor` | `emprestimosAtivos` | Nomes vagos servem para tudo e não dizem nada |

## Funções pequenas e sem surpresas

O exemplo 01 tem duas versões do mesmo relatório: quanto deve cada leitor em 2026-12-15. A versão de partida funciona, mas obriga a ler tudo para perceber alguma coisa (um excerto):

    // calcula
    function calc(d: string) {
      const r: string[] = [];
      for (const l of b.leitores) {
        let t = 0;
        for (const e of b.emprestimos) {
          if (e.leitorId === l.id) {
            const f = e.dataDevolucao ?? d;
            const x = (Date.parse(f) - Date.parse(e.dataLimite)) / 86400000;
            if (x > 0) {
              let m = x * (l.tipo === "infantil" ? 10 : 20);
              if (m > 500) m = 500;
              t += m;
            }
    ...

A versão limpa separa cada decisão numa função com nome (`diasDeAtraso`, `multaCent`, `dividaCent`, `formatarCent`), usa as `REGRAS` partilhadas em vez de números soltos e recebe tudo o que precisa por parâmetro. A função de topo lê-se como a descrição do relatório:

    export function relatorioDeDividas(
      biblioteca: Biblioteca,
      hoje: string,
    ): string[] {
      return biblioteca.leitores
        .map((leitor) => ({ leitor, divida: dividaCent(biblioteca, leitor, hoje) }))
        .filter(({ divida }) => divida > 0)
        .map(({ leitor, divida }) => `${leitor.nome}: ${formatarCent(divida)}`);
    }

Executa bun run 06-Codigo-Limpo/exemplos/01-antes.ts e bun run 06-Codigo-Limpo/exemplos/01-depois.ts. As duas mostram o mesmo:

    Carla Mendes: 0,60 €
    Eva Rodrigues: 1,40 €
    Gabriela Lopes: 5,00 €

Três ideias explicam a diferença. Uma função faz uma coisa, e o nome diz qual. Cada função fica num só nível de abstração: `relatorioDeDividas` lê-se como uma frase, e as contas dos dias ficam escondidas em `diasDeAtraso`. E nenhuma tem efeitos secundários escondidos: a versão de partida lê a variável global `b`, a limpa recebe a biblioteca e o dia de hoje, por isso devolve sempre o mesmo para os mesmos argumentos e testa-se sem preparar nada. O `console.log` fica só no bloco `if (import.meta.main)`, que corre quando executas o ficheiro e não quando outro módulo o importa. Bertrand Meyer chamou a isto separação entre comandos e consultas (Object-Oriented Software Construction, 1988): uma função ou muda o estado ou responde a uma pergunta, nunca as duas coisas.

## Comentários úteis e inúteis

Um comentário que repete o código (`// calcula`) só ocupa espaço e, pior, fica desatualizado quando o código muda e ninguém lhe toca. O código comentado também não fica: o Git guarda a história (módulo 10). Um comentário vale a pena quando diz o que o código não consegue dizer: o porquê de uma decisão (`// O empréstimo em curso de quem está em atraso ainda não é multa por pagar.`), um aviso sobre um limite (`// Só para valores não negativos`), a origem de uma regra (o requisito, o regulamento da biblioteca) ou um TODO com dono e ligação para a tarefa, nunca um TODO solto.

**DICA:** antes de escrever um comentário que explica o quê, tenta mudar um nome ou extrair uma função. Muitas vezes o comentário deixa de ser preciso.

## Formatação automática e linter

Discutir espaços e vírgulas numa revisão de código é tempo perdido. O bun fmt formata segundo regras fixas (linhas de 80 caracteres, aspas duplas, vírgulas finais). Com --check só verifica, sem mudar nada, como faz a integração contínua (módulo 11): num ficheiro de treino mal formatado, bun fmt --check treino/formato.ts lista o ficheiro, escreve «1 file needs formatting. Run bun fmt to fix it.» e termina com erro; bun fmt treino/formato.ts corrige-o.

O linter vai mais longe: procura padrões que costumam ser erros. Num ficheiro de treino com uma variável que nunca muda e outra que nunca é usada (cortei o segundo aviso, sobre a variável `media`):

    $ bun lint treino/avisos.ts
    1 | export function totalEmCent(multas: number[]): number {
    2 |   let total = multas.reduce((soma, m) => soma + m, 0);
              ^
    warn: 'total' is never reassigned. Use 'const' instead.  prefer-const
       at treino/avisos.ts:2:7
    ...
    2 problems (0 errors, 2 warnings)
    1 can be fixed with --fix
    Linted 1 file [16.34ms]

Os avisos não fazem o bun lint falhar; com --max-warnings 0 já falha, o que convém num pipeline. O --fix corrige o que é seguro (aqui, o `let` passa a `const`), bun lint --rules lista as regras embutidas e bun lint --explain prefer-const explica uma delas.

## Erros: exceções ou valores

Há dois tipos de falha. Um erro de programação (um índice que não existe, um estado que não devia acontecer) merece uma exceção: algo está errado e continuar seria pior. Um resultado esperado do negócio (o leitor não pode requisitar) não é uma exceção, é uma das respostas possíveis, e o tipo da função deve dizê-lo. O exemplo 02 usa um tipo Resultado feito com uma união discriminada:

    export type Resultado<T, E> = { ok: true; valor: T } | { ok: false; erro: E };

    export type Recusa =
      | { motivo: "emprestimo_em_atraso"; emprestimoId: string }
      | { motivo: "multas_por_pagar"; dividaCent: number }
      | { motivo: "limite_atingido"; limite: number };

A função `podeRequisitar` devolve `{ ok: true, valor: leitor }` ou `{ ok: false, erro: recusa }`, e quem a chama é obrigado pelo bun check a ver o `ok` antes de usar o valor. A função `explicar` traduz cada motivo numa frase com um `switch`; no ramo `default`, a linha `const impossivel: never = recusa;` garante que todos os motivos foram tratados. Executa bun run 06-Codigo-Limpo/exemplos/02-resultado.ts:

    Ana Ferreira: pode requisitar
    Carla Mendes: pode requisitar
    Eva Rodrigues: o empréstimo P04 está em atraso
    Gabriela Lopes: tem 5,00 € de multas por pagar

Se um dia alguém acrescentar o motivo `cartao_caducado` à `Recusa` e se esquecer do `switch`, o bun check aponta a linha (numa cópia de treino do exemplo):

    06-Codigo-Limpo/exemplos/02-resultado.ts(57,13): error TS2322: Type '{ motivo: "cartao_caducado"; desde: string; }' is not assignable to type 'never'.
    Found 1 error in 1 file, checked 1 file [89.93ms]

### Caso real: Ariane 5, voo 501 (1996)

A 4 de junho de 1996, o primeiro Ariane 5 desviou-se da rota e autodestruiu-se 37 segundos depois da descolagem, com quatro satélites da missão Cluster. O sistema de referência inercial reutilizava código do Ariane 4. Uma função de alinhamento, que no Ariane 5 já não servia para nada depois da descolagem, converteu um número de vírgula flutuante de 64 bits num inteiro de 16 bits com sinal; com a velocidade horizontal maior do novo foguetão, o valor não cabia. Só quatro das sete variáveis estavam protegidas contra esse transbordo. A especificação mandava parar o processador perante qualquer exceção, e foi o que aconteceu; o sistema de reserva, com o mesmo software, parou pela mesma razão, e o computador de bordo leu os dados de diagnóstico como se fossem dados de voo. O relatório da comissão de inquérito, dirigida por Jacques-Louis Lions, notou ainda que o sistema não foi testado com a trajetória do Ariane 5. As perdas passaram os 370 milhões de dólares. Lições para o código de todos os dias: valida os intervalos dos números nas fronteiras, não deixes uma exceção numa função secundária derrubar o sistema inteiro, e lembra-te de que reutilizar código é reutilizar as suposições dele.

## Validar nas fronteiras

Tudo o que vem de fora (um pedido HTTP, um ficheiro JSON, um formulário) chega como `unknown`. Valida uma vez, à entrada, e converte em tipos do domínio; lá dentro, confia nos tipos. Alexis King resumiu a ideia no artigo Parse, don't validate (2019): em vez de verificar e deitar fora o resultado, a validação devolve um valor de um tipo mais preciso. O exemplo 03 lê um pedido de empréstimo e junta todos os erros, para quem enviou o pedido os corrigir de uma vez:

    const leitorOk = typeof leitorId === "number" && Number.isInteger(leitorId);
    const exemplarOk =
      typeof exemplarId === "string" && ID_DE_EXEMPLAR.test(exemplarId);
    const dataOk =
      typeof data === "string" && DATA_ISO.test(data) && eDataReal(data);
    if (leitorOk && exemplarOk && dataOk) {
      return { ok: true, valor: { leitorId, exemplarId, data } };
    }

Dentro do `if`, o TypeScript já sabe que `leitorId` é um número e que os outros dois são texto, porque se lembra das condições guardadas nas constantes. Executa bun run 06-Codigo-Limpo/exemplos/03-fronteira.ts:

    aceite: {"leitorId":3,"exemplarId":"E02","data":"2026-12-15"}
    recusado:
      leitorId tem de ser um número inteiro
      exemplarId tem de ter a forma E01
      data tem de ser um dia real no formato AAAA-MM-DD
    recusado:
      o pedido tem de ser um objeto

O 30 de fevereiro tem o formato certo e não existe; a função `eDataReal` apanha-o. Os testes dos exemplos 02 e 03 correm com bun test 06-Codigo-Limpo/exemplos (cortei as primeiras linhas):

    bun test v1.5.0 (9749a871a)
    ...
    (pass) lerPedido > recusa um dia que não existe [0.22ms]
    (pass) lerPedido > recusa o que não é um objeto [0.09ms]

     9 pass
     0 fail
     11 expect() calls
    Ran 9 tests across 2 files. [65.00ms]

## null e undefined no modo estrito

Tony Hoare introduziu a referência nula em 1965, na linguagem ALGOL W, e em 2009 chamou-lhe o seu erro de mil milhões de dólares. Com o modo estrito do TypeScript (`strict: true` no `tsconfig.json` do curso), `null` e `undefined` deixam de caber em qualquer tipo e o bun check obriga-te a tratá-los. O curso liga também a opção `noUncheckedIndexedAccess`, que faz o mesmo com `lista[0]`. Num ficheiro de treino que procura o Diogo e usa o email dele:

    const diogo = biblioteca.leitores.find((l) => l.id === 4);
    console.log(diogo.email.toLowerCase());

O bun check apanha os dois problemas antes de o programa correr:

    treino/nulos.ts(5,13): error TS18048: 'diogo' is possibly 'undefined'.
    treino/nulos.ts(5,13): error TS18047: 'diogo.email' is possibly 'null'.

O `find` pode não encontrar ninguém, e o Diogo não tem email. As correções: um `if` que sai mais cedo (`if (diogo === undefined) return;`), o encadeamento opcional `diogo?.email` ou um valor por omissão com `??`, como em `emprestimo.dataDevolucao ?? hoje`. No curso, `null` quer dizer «sabemos que não há» (o email do Diogo, a data de devolução de um empréstimo ativo) e `undefined` quer dizer «não encontrado» ou «não indicado».

## Imutabilidade

Um valor que não muda não te surpreende. O `as const` das `REGRAS` e o `readonly` dos tipos fazem o bun check recusar alterações. Num ficheiro de treino, estas duas linhas:

    REGRAS.prazoDias = 21;
    DIAS_DE_FERIAS.push("2026-12-24");

dão dois erros (a constante `DIAS_DE_FERIAS` tem o tipo `readonly string[]`):

    treino/imutavel.ts(5,8): error TS2540: Cannot assign to 'prazoDias' because it is a read-only property.
    treino/imutavel.ts(6,16): error TS2339: Property 'push' does not exist on type 'readonly string[]'.

O `readonly` só existe nos tipos: o programa executado não o vê. Se precisares de proteção também em execução, usa `Object.freeze`. No dia a dia, a regra é mais simples: em vez de mudar um objeto que recebeste, devolve um novo com o operador de espalhamento, por exemplo `{ ...emprestimo, renovacoes: 1 }`. É por isso que `carregarBiblioteca()` devolve uma cópia nova a cada chamada.

## Números, dinheiro e datas

Os números do JavaScript são de vírgula flutuante binária (a norma IEEE 754), e valores como 0,1 não têm representação exata. As datas têm outra armadilha: um texto sem hora e um texto com hora sem fuso são lidos de formas diferentes. O exemplo 04 mostra as duas coisas: muda `process.env.TZ` para simular um servidor no fuso de São Paulo e lê `new Date("2026-12-15")` e `new Date("2026-12-15T00:00")`. Executa bun run 06-Codigo-Limpo/exemplos/04-dinheiro-e-datas.ts:

    Dinheiro
      0.1 + 0.2 = 0.30000000000000004
      três multas de 1.4 euros = 4.199999999999999
      três multas de 140 cêntimos = 4,20 €
    Datas, com o fuso America/Sao_Paulo
      "2026-12-15" lido como 2026-12-15T00:00:00.000Z
        dia no calendário local: 14
      "2026-12-15T00:00" lido como 2026-12-15T03:00:00.000Z
        dia no calendário local: 15
      dias de atraso do P04: 7

Uma data só com dia é lida como meia-noite em UTC, e no calendário de São Paulo isso ainda é dia 14. Uma data com hora e sem fuso é lida na hora local. As regras do curso evitam as duas armadilhas: dinheiro em cêntimos inteiros, formatado só à saída (`formatarCent`); datas guardadas como texto `AAAA-MM-DD` e contadas em dias UTC; a data de hoje sempre como parâmetro.

## Resumo

| Prática | Para que serve | Exemplo |
|---|---|---|
| Nomes do domínio, com unidade | Ler o código sem adivinhar | `dividaCent`, `prazoDias` |
| Funções pequenas e puras | Perceber e testar cada decisão em separado | `multaCent(emprestimo, leitor, hoje)` |
| bun fmt e bun lint | Acabar com discussões de estilo e apanhar erros prováveis | `bun lint --max-warnings 0` |
| Resultado com união discriminada | Tornar os erros esperados parte do tipo | `{ ok: false, erro: recusa }` |
| Verificação exaustiva com never | Não esquecer um caso novo num switch | `const impossivel: never = recusa` |
| Validar na fronteira | Converter `unknown` em tipos do domínio uma só vez | `lerPedido(JSON.parse(texto))` |
| Modo estrito | Obrigar a tratar `null` e `undefined` | `diogo?.email ?? "sem email"` |
| Cêntimos e dias UTC | Contas exatas e datas sem fuso | `140 * 3` e `diaUTC("2026-12-15")` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| Nomes de uma letra ou vagos | Quem escreve sabe o que quer dizer | Escreve para quem lê daqui a um ano |
| Lançar exceções para recusas de negócio | Parece mais curto | Devolve um Resultado com o motivo |
| Usar `!` para calar o bun check | O aviso incomoda | Trata o caso `null` ou `undefined` |
| Dinheiro em números decimais | Parece natural escrever 1.4 | Cêntimos inteiros, formatados à saída |
| `new Date("2026-12-15")` e `getDate()` | O dia muda com o fuso do servidor | Conta em dias UTC ou trabalha com o texto ISO |

## Exercícios

**PRATICAR:** faz os exercícios 25 a 28 no módulo 15 e confere as soluções no módulo 17.

## Fontes e leituras

- [Ariane flight V88 (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Ariane_flight_V88)
- [Tony Hoare (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Tony_Hoare)
- [Command–query separation (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Command%E2%80%93query_separation)
- [Parse, don't validate (Alexis King, 2019)](https://lexi-lambda.github.io/blog/2019/11/05/parse-don-t-validate/)
- [TypeScript: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
- [TypeScript: strictNullChecks](https://www.typescriptlang.org/tsconfig/strictNullChecks.html)
- [TypeScript: noUncheckedIndexedAccess](https://www.typescriptlang.org/tsconfig/noUncheckedIndexedAccess.html)
- [Documentação do Bun: Linter](https://bun.com/docs/lint)
- [Documentação do Bun: Formatter](https://bun.com/docs/format)
- [Date.parse() (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/parse)
- [IEEE 754 (Wikipédia em inglês)](https://en.wikipedia.org/wiki/IEEE_754)
