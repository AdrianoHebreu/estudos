# 07 Testes automáticos

Um teste automático é um programa que verifica outro programa, sempre da mesma forma e em segundos. Nesta aula vês porque se testa, os níveis de teste e a pirâmide que os equilibra, o bun test (describe, test, expect, os matchers, beforeEach e test.each), o padrão Preparar, Agir, Verificar, os duplos de teste (dummy, stub, spy, mock e fake), como controlar o tempo e o que a cobertura diz e não diz. Precisas das regras da Biblioteca (módulo 00) e do código limpo do módulo 06: funções puras e dependências recebidas por parâmetro testam-se muito melhor. Os exemplos estão na pasta `exemplos/` deste módulo.

## Porque testar

Testar à mão uma vez é fácil. O difícil é voltar a testar tudo a cada alteração, durante anos. Os testes automáticos dão-te quatro coisas:

| Benefício | Na Biblioteca |
|---|---|
| Confiança para mudar | Refatorizar o cálculo das multas (módulo 09) sem medo de partir os casos antigos |
| Defeitos apanhados cedo, quando custam pouco | O erro no limite de 500 cêntimos aparece no teu computador, não na fatura de um leitor |
| Documentação que não fica desatualizada | O teste «devolvido no último dia não paga multa» explica a regra e falha se ela mudar |
| Melhor design | Uma função difícil de testar costuma ter dependências escondidas |

Os testes têm limites. Edsger Dijkstra escreveu em 1970, nas Notes on Structured Programming, que os testes podem mostrar a presença de erros, mas nunca a ausência deles. Por isso combinam-se com os tipos (bun check), a revisão de código (módulo 10) e a observação em produção (módulo 13).

## Níveis de teste

| Nível | O que verifica | Exemplo na Biblioteca | Velocidade |
|---|---|---|---|
| Unidade | Uma função ou classe, isolada | `multaCent("adulto", "2026-12-09", "2026-12-12")` dá 60 | Milissegundos |
| Integração | Várias peças juntas, ou o código com uma base de dados real | O repositório com bun:sqlite (módulo 08) | Dezenas de milissegundos |
| Sistema (ponta a ponta) | A aplicação inteira, como o utilizador a usa | Requisitar um livro pela API HTTP (módulo 14) | Segundos |
| Aceitação | Que o sistema faz o que a parte interessada pediu | Os critérios Dado/Quando/Então do módulo 02 | Depende do nível usado |

O nível de aceitação não é uma camada técnica: é uma pergunta de negócio, e pode responder-se com testes de unidade, de integração ou de sistema.

## A pirâmide dos testes

Mike Cohn descreveu a pirâmide no livro Succeeding with Agile (2009): muitos testes de unidade na base, menos testes de integração no meio, poucos testes de ponta a ponta no topo. Martin Fowler explica a razão no artigo Test Pyramid (2012): quanto mais alto o teste, mais lento, mais frágil e mais caro de manter. Um teste de ponta a ponta que falha diz «algo está mal»; um teste de unidade que falha diz «a multa infantil está mal».

O antipadrão é o cone de gelado: quase tudo testado pela interface, à mão ou com ferramentas que gravam cliques, e quase nada por baixo. Cada alteração demora horas a verificar e os testes partem-se por razões que nada têm a ver com o erro. Ham Vocke mostra uma pirâmide completa, com exemplos de cada camada, em The Practical Test Pyramid (2018).

## O bun test

O bun test encontra os ficheiros terminados em `.test.ts` e corre-os. Um ficheiro agrupa os testes com `describe`, cada caso é um `test` e cada verificação começa em `expect`. O exemplo 01 testa as regras das multas e da data-limite; o `test.each` corre o mesmo teste com várias linhas de dados, e os `%s` e `%p` do nome são substituídos pelos valores de cada linha:

    test.each([
      ["adulto", "2026-12-09", "2026-12-12", 60],
      ["estudante", "2026-11-03", "2026-11-10", 140],
      ["infantil", "2026-11-16", "2026-11-20", 40],
      ["adulto", "2026-10-15", "2026-12-01", 500],
    ] as const)(
      "%s, prazo até %s, devolvido a %s: %p cêntimos",
      (tipo, limite, fim, esperado) => {
        expect(multaCent(tipo, limite, fim)).toBe(esperado);
      },
    );

    test("recusa um texto que não é uma data", () => {
      expect(() => calcularDataLimite("amanhã")).toThrow("data inválida: amanhã");
    });

Repara que o `toThrow` recebe uma função: se lhe passasses o resultado da chamada, a exceção saía antes de o `expect` a poder apanhar. Os matchers que vais usar mais:

| Matcher | Verifica | Exemplo |
|---|---|---|
| `toBe` | Igualdade estrita (`===`), para valores simples | `expect(multa).toBe(60)` |
| `toEqual` | A mesma estrutura, campo a campo | `expect(REGRAS.limiteDeEmprestimos).toEqual({ adulto: 5, estudante: 8, infantil: 3 })` |
| `toStrictEqual` | Como `toEqual`, mas também campos `undefined` e classes | `expect(r).toStrictEqual({ ok: true, valor: x })` |
| `toContain`, `toHaveLength` | Elementos e tamanho de listas e textos | `expect(atrasos).toContain(7)` |
| `toBeGreaterThan`, `toBeCloseTo` | Comparações e números decimais | `expect(0.1 + 0.2).toBeCloseTo(0.3)` |
| `toBeNull`, `toBeUndefined` | Ausência de valor | `expect(leitor.email).toBeNull()` |
| `toThrow` | Uma exceção, com tipo ou mensagem | `expect(() => f()).toThrow(RangeError)` |
| `toHaveBeenCalledWith` | Os argumentos de uma chamada a um mock | `expect(correio.enviar).toHaveBeenCalledWith(para, assunto)` |

## Preparar, Agir, Verificar e bons nomes

Um teste legível tem três partes, por esta ordem: prepara o mundo, age uma vez e verifica o resultado. Bill Wake deu-lhe o nome Arrange, Act, Assert em 2001; Gerard Meszaros chama-lhe teste em quatro fases (com a limpeza no fim), e o BDD escreve o mesmo como Dado, Quando, Então (módulo 08). O primeiro teste do exemplo 02 marca as partes com comentários:

    test("em 2026-12-15 avisa só a Eva, do P04", () => {
      // Preparar: o correio é uma função mock, que regista as chamadas.
      const correio = { enviar: mock((_para: string, _assunto: string) => {}) };
      const deps = {
        repositorio,
        catalogo,
        correio,
        registo: registoQueNaoInteressa,
        leitores,
      };

      // Agir
      const enviados = avisarAtrasados(deps, "2026-12-15");

      // Verificar
      expect(enviados).toBe(1);
      expect(correio.enviar).toHaveBeenCalledTimes(1);
      expect(correio.enviar).toHaveBeenCalledWith(
        "eva.rodrigues@exemplo.pt",
        "Atraso: Os Lusíadas",
      );
    });

Regras para os nomes e a organização: o `describe` diz a unidade testada e o `test` diz o cenário e o resultado, em português e sem a palavra «testa»; cada teste verifica um comportamento; nenhum teste depende de outro ter corrido antes. Para isso, o `beforeEach` cria estado novo antes de cada teste (no exemplo 02, um repositório acabado de encher) e o `afterEach` desfaz o que o teste mudou fora dele.

## Duplos de teste

O serviço `avisarAtrasados` do exemplo 02 depende de um repositório, de um catálogo, de um correio e de um registo. Nos testes, cada dependência é substituída por um duplo de teste (do inglês test double, como o duplo que substitui o ator nas cenas perigosas de um filme). Gerard Meszaros, no livro xUnit Test Patterns (2007), deu nomes aos cinco tipos:

| Duplo | O que faz | No exemplo 02 |
|---|---|---|
| Dummy | Preenche um parâmetro que o teste não usa | `registoQueNaoInteressa`, com um `aviso` vazio |
| Stub | Dá respostas fixas, preparadas pelo teste | `catalogo`, que devolve sempre «Os Lusíadas» |
| Spy | Regista as chamadas, para o teste as verificar no fim | `spyOn(registo, "aviso")` |
| Mock | Verifica as interações esperadas com a dependência | `mock()` no correio, com `toHaveBeenCalledWith` |
| Fake | Uma implementação que funciona, mas mais simples | `RepositorioEmMemoria`, com uma lista em vez de uma base de dados |

No bun:test, a função `mock()` cria uma função que regista as chamadas (em `.mock.calls`) e que aceita uma implementação ou um valor fixo (`mockReturnValue`); o `spyOn(objeto, "metodo")` espia um método que já existe e o `mockRestore()` devolve-lhe o original. O fake é uma classe normal, escrita no ficheiro de testes:

    class RepositorioEmMemoria implements RepositorioDeEmprestimos {
      #emprestimos: Emprestimo[] = [];

      guardar(emprestimo: Emprestimo): void {
        this.#emprestimos.push(emprestimo);
      }

      ativos(): Emprestimo[] {
        return this.#emprestimos.filter((e) => e.dataDevolucao === null);
      }
    }

**ATENÇÃO:** os mocks prendem o teste à forma como o código faz as coisas, não só ao que ele faz. Usa-os para as interações com o exterior que interessam ao negócio (enviar um email, cobrar uma multa) e prefere fakes e valores reais para o resto. Um teste com dez mocks parte-se a cada refatorização e não apanha quase nada.

## Controlar o tempo

Um teste que depende da data verdadeira passa hoje e falha no dia 31 de dezembro. Há duas formas de o evitar. A melhor é a do módulo 04: o relógio entra como dependência, e o teste passa um relógio parado. A outra é o `setSystemTime` do bun:test, que muda a data que `new Date()` e `Date.now()` devolvem durante o teste; serve para código que ainda não recebe o relógio. O exemplo 03 mostra as duas:

    afterEach(() => {
      setSystemTime(); // sem argumentos, volta à hora verdadeira
    });

    test("com setSystemTime, até o relógio do sistema obedece", () => {
      setSystemTime(new Date("2026-12-31T23:30:00Z"));

      const emprestimo = novoEmprestimo("P12", "E03", 2, relogioDoSistema);

      expect(emprestimo.dataEmprestimo).toBe("2026-12-31");
      expect(emprestimo.dataLimite).toBe("2027-01-14");
    });

Corre os três ficheiros com bun test 07-Testes-Automaticos/exemplos (cortei o meio):

    bun test v1.5.0 (9749a871a)

    07-Testes-Automaticos\exemplos\01-regras.test.ts:
    (pass) multaCent > adulto, prazo até 2026-12-09, devolvido a 2026-12-12: 60 cêntimos [0.21ms]
    (pass) multaCent > estudante, prazo até 2026-11-03, devolvido a 2026-11-10: 140 cêntimos [0.01ms]
    ...
    07-Testes-Automaticos\exemplos\03-relogio.test.ts:
    (pass) novoEmprestimo > com um relógio injetado, o teste escolhe o dia [0.07ms]
    (pass) novoEmprestimo > com setSystemTime, até o relógio do sistema obedece [0.03ms]

     14 pass
     0 fail
     22 expect() calls
    Ran 14 tests across 3 files. [22.00ms]

## Cobertura e os seus limites

A cobertura diz que linhas e funções do código os testes executaram. Com bun test --coverage aparece uma tabela no fim; com os três ficheiros do módulo, tudo fica a 100%. Para veres o que a tabela mostra quando falta alguma coisa, corre só os testes da multa, com o filtro -t:

    $ bun test --coverage 07-Testes-Automaticos/exemplos/01-regras.test.ts -t multaCent
    ---------------------------------------------|---------|---------|-------------------
    File                                         | % Funcs | % Lines | Uncovered Line #s
    ---------------------------------------------|---------|---------|-------------------
    All files                                    |   37.50 |   83.33 |
     00-Introducao\exemplos\biblioteca.ts        |    0.00 |   83.33 | 75,77
     07-Testes-Automaticos\exemplos\01-regras.ts |   75.00 |   83.33 | 30-32
    ---------------------------------------------|---------|---------|-------------------

     5 pass
     4 filtered out
     0 fail

As linhas 30 a 32 são a função `calcularDataLimite`, que nenhum teste de multas chama. A cobertura é boa a mostrar o que nunca foi testado, e má a mostrar o que foi bem testado. Num ficheiro de treino, um teste sem nenhum `expect`, que só chama `diasDeAtraso`, dá 100% de linhas e funções e não verifica nada. A regra `bun:test/expect-expect` do linter apanha esse caso, mas não está ligada por omissão:

    $ bun lint --rule 'bun:test/expect-expect: error' treino/sem-expect.test.ts
    ...
    error: Test has no assertions  bun:test/expect-expect
        at treino/sem-expect.test.ts:4:1

Usa a cobertura como lanterna, para encontrar código esquecido, e não como meta: uma equipa obrigada a ter 90% escreve testes para chegar aos 90%, não para apanhar erros. O módulo 08 mostra uma medida mais exigente, os testes de mutação.

**NOTA:** os snapshots (`expect(texto).toMatchSnapshot()`) guardam o resultado da primeira execução num ficheiro na pasta `__snapshots__` e, nas seguintes, comparam com ele. Servem para saídas longas, como um recibo ou um relatório. O risco é aceitar uma diferença com bun test -u sem a ler. Como escrevem ficheiros, não há snapshots nos exemplos do curso; experimenta-os numa pasta de treino.

## Resumo

| Prática | Para que serve | Exemplo |
|---|---|---|
| Teste de unidade | Verificar uma regra isolada, em milissegundos | `multaCent` com `test.each` |
| Pirâmide dos testes | Equilibrar velocidade, confiança e custo | Muitos de unidade, poucos de ponta a ponta |
| Preparar, Agir, Verificar | Testes que se leem de cima para baixo | Três blocos separados por uma linha em branco |
| beforeEach | Estado novo em cada teste | Um repositório acabado de encher |
| Stub e fake | Substituir dependências por versões controladas | `RepositorioEmMemoria` |
| Mock e spy | Verificar interações com o exterior | `toHaveBeenCalledWith("eva.rodrigues@exemplo.pt", ...)` |
| Relógio injetado | Testes que não dependem do dia | `novoEmprestimo(id, exemplar, leitor, relogio)` |
| Cobertura | Encontrar código que nenhum teste executa | `bun test --coverage` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| Testes que dependem da ordem | Partilham estado entre testes | Cria o estado num `beforeEach` |
| Nomes como «teste 1» ou «funciona» | Pressa | O nome diz o cenário e o resultado esperado |
| Um teste que verifica dez coisas | Poupar trabalho | Um comportamento por teste; o `test.each` ajuda |
| Mocks para tudo | Parece isolar melhor | Mocks só para o exterior; fakes e valores reais no resto |
| `new Date()` dentro da regra | É o mais rápido de escrever | Injeta o relógio ou, no limite, usa `setSystemTime` |
| Perseguir 100% de cobertura | A métrica parece objetiva | Mede o que não está testado e revê a qualidade dos testes |
| `expect(f()).toThrow()` | A exceção sai antes do `expect` | Passa uma função: `expect(() => f()).toThrow()` |

## Exercícios

**PRATICAR:** faz os exercícios 29 a 32 no módulo 15 e confere as soluções no módulo 17.

## Fontes e leituras

- [Documentação do Bun: test runner](https://bun.com/docs/test)
- [Documentação do Bun: mocks](https://bun.com/docs/test/mocks)
- [Documentação do Bun: datas e horas nos testes](https://bun.com/docs/test/dates-times)
- [Documentação do Bun: cobertura](https://bun.com/docs/test/code-coverage)
- [Documentação do Bun: snapshots](https://bun.com/docs/test/snapshots)
- [Test Pyramid (Martin Fowler)](https://martinfowler.com/bliki/TestPyramid.html)
- [The Practical Test Pyramid (Ham Vocke)](https://martinfowler.com/articles/practical-test-pyramid.html)
- [Mocks Aren't Stubs (Martin Fowler)](https://martinfowler.com/articles/mocksArentStubs.html)
- [Given When Then (Martin Fowler)](https://martinfowler.com/bliki/GivenWhenThen.html)
- [Test Double (xUnit Patterns, Gerard Meszaros)](http://xunitpatterns.com/Test%20Double.html)
- [Edsger W. Dijkstra (Wikiquote)](https://en.wikiquote.org/wiki/Edsger_W._Dijkstra)
- [Code coverage (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Code_coverage)
