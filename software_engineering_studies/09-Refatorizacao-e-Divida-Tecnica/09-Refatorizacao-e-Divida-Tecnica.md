# 09 Refatorização e dívida técnica

Quase todo o trabalho de um programador é mudar código que já existe, muitas vezes escrito por outra pessoa e sem testes. Nesta aula aprendes a melhorar esse código sem lhe mudar o comportamento: reconhecer os cheiros que pedem uma refatorização, prender o comportamento atual com testes de caracterização, refatorizar em passos pequenos e medir a complexidade antes e depois. Vês também o que é a dívida técnica, como se regista e como se paga, e os tipos de manutenção. Precisas do bun test (módulos 07 e 08). Os exemplos estão na pasta `exemplos/` deste módulo.

## O que é refatorizar

Refatorizar é mudar a estrutura interna do código sem mudar o que ele faz para quem o usa. Martin Fowler deu a forma moderna à ideia no livro Refactoring (1999, com uma segunda edição em 2018): um catálogo de transformações pequenas, cada uma com nome e com passos seguros, como Extrair função, Renomear variável ou Introduzir objeto parâmetro. Uma refatorização grande é uma sequência destas, com os testes a passar depois de cada uma.

Duas regras práticas. Não misturas refatorizar com acrescentar funcionalidades: ou mudas a estrutura, ou mudas o comportamento, e os commits mostram qual das duas. E a regra de três, que Fowler atribui a Don Roberts: a primeira vez escreves, a segunda vez toleras a duplicação, à terceira refatorizas. Abstrair cedo demais, com um só exemplo, costuma dar a abstração errada.

## Cheiros no código

Um cheiro (code smell, um termo de Kent Beck popularizado pelo livro de Fowler) é um sinal à superfície de que o desenho pode ter um problema. Não é um erro: é um convite a olhar com atenção.

| Cheiro | Como se reconhece | Refatorização habitual |
|---|---|---|
| Função longa | Precisas de fazer scroll para a ler toda | Extrair função |
| Código duplicado | A mesma regra escrita em dois sítios | Extrair função, mover função |
| Obsessão por primitivos | Datas, cêntimos e ids passados como string e number soltos | Substituir primitivo por objeto ou tipo |
| Lista longa de parâmetros | Quatro ou mais, alguns sempre juntos | Introduzir objeto parâmetro |
| Argumento-bandeira | Um booleano que escolhe entre duas funções | Remover argumento-bandeira |
| Condicionais repetidas | O mesmo switch pelo tipo de leitor em vários sítios | Substituir condicional por polimorfismo |
| Números mágicos | Um 14 ou um 500 sem nome | Substituir por constante com nome |

## Código legado e testes de caracterização

Michael Feathers, no livro Working Effectively with Legacy Code (2004), define código legado como código sem testes: não interessa a idade, interessa que não o podes mudar com segurança. O exemplo 01 é uma função assim, que trata uma devolução ou, com o último parâmetro a `true`, uma renovação:

    // trata devolucao ou renovacao (r = true)
    export function tratar(b: Biblioteca, id: string, dt: string, r: boolean) {
      let e = null;
      for (const x of b.emprestimos) {
        if (x.id == id) e = x;
      }
      if (e == null) return "ERRO";
    ...
        let m = 0;
        if (d > 0) {
          if (t == "infantil") {
            m = d * 10;
          } else {
            m = d * 20;
          }
          if (m > 500) m = 500;
        }

Antes de lhe mexer, descobres o que faz. Executa bun run 09-Refatorizacao-e-Divida-Tecnica/exemplos/01-legado.ts, que corre dez pedidos, cada um sobre uma cópia nova dos dados do curso:

    P04 2026-12-15 devolver: DEVOLVIDO COM MULTA 1.40
    P06 2026-12-15 devolver: DEVOLVIDO
    P10 2026-12-20 devolver: DEVOLVIDO COM MULTA 0.40
    P10 2027-02-20 devolver: DEVOLVIDO COM MULTA 5.00
    P02 2026-12-15 devolver: ERRO
    P99 2026-12-15 devolver: ERRO
    P09 2026-12-15 renovar: RENOVADO ATE 2027-01-07
    P07 2026-12-15 renovar: RENOVADO ATE 2027-01-02
    P04 2026-12-15 renovar: RECUSADO
    P10 2026-12-17 renovar: RECUSADO

Um teste de caracterização (outro nome de Feathers) regista o que o código faz hoje, não o que devia fazer. O exemplo 03 copia estas respostas para uma tabela e corre-a contra as duas versões, a herdada e a refatorizada:

    // Resultados copiados de uma execução do código herdado, antes de lhe mexer.
    const casos = [
      ["P04", "2026-12-15", false, "DEVOLVIDO COM MULTA 1.40"],
    ...
      // Contra a regra (o L05 tem uma reserva), mas é o que o código faz hoje.
      ["P07", "2026-12-15", true, "RENOVADO ATE 2027-01-02"],

Repara na linha do P07. A regra do curso proíbe renovar um livro com reservas, e o código herdado renova. O teste de caracterização guarda esse comportamento de propósito: durante a refatorização, nada muda; a correção vem depois, num passo à parte e com um teste novo (exercício 39).

**ATENÇÃO:** os testes de caracterização mostram que o comportamento não mudou, não que está certo. Cada estranheza que encontras (o P07, o «ERRO» igual para «não existe» e «já devolvido», o leitor desconhecido tratado como adulto) vai para a lista da dívida técnica.

## Pontos de costura

Feathers chama ponto de costura (seam) a um sítio onde podes mudar o comportamento do código sem o editar nesse sítio. A função herdada já tem dois: recebe a biblioteca e a data como parâmetros, e por isso o teste escolhe os dados e o dia. Se ela lesse `new Date()` e uma base de dados global, o primeiro passo seria criar a costura: passar o relógio e o repositório como parâmetros (módulos 04 e 07), uma mudança pequena e mecânica que se faz com cuidado, porque ainda não há testes que a protejam.

## Refatorizar passo a passo

Com a rede de segurança montada, a refatorização faz-se em passos com nome, e o bun test 09-Refatorizacao-e-Divida-Tecnica/exemplos corre depois de cada um (22 testes, 11 por versão):

| Passo | Refatorização | O que mudou |
|---|---|---|
| 1 | Extrair função | A conta da multa passou para `multaCent`, com as constantes de `REGRAS` |
| 2 | Substituir ciclo por pipeline | Os dois `for` deram `emprestimoAtivo` e `tipoDoLeitor`, com `find` |
| 3 | Remover argumento-bandeira | `tratar` partiu-se em `devolver` e `renovar`, e passou a delegar |
| 4 | Renomear e extrair função | `e` e `dt` passaram a `emprestimo` e `dia`; nasceram `diasDeAtraso` e `somarDias` |

Depois do passo 2, foi tentador trocar o `(m / 100).toFixed(2)` pelo `formatarCent` do módulo 06. Os testes de caracterização apanharam-no logo (cortei as linhas do código e a do caminho):

    error: expect(received).toBe(expected)

    Expected: "DEVOLVIDO COM MULTA 1.40"
    Received: "DEVOLVIDO COM MULTA 1,40 €"

    (fail) tratar, versão refatorizado > P04 em 2026-12-15, renovar false: DEVOLVIDO COM MULTA 1.40 [0.65ms]
    ...
     19 pass
     3 fail

O formato da resposta é comportamento: algum sistema pode estar a ler aquele «1.40». Melhorar o formato é uma mudança de comportamento, a combinar com quem usa a função. Desfeito esse passo, o resultado final do exemplo 02:

    export function devolver(b: Biblioteca, id: string, dia: string): string {
      const emprestimo = emprestimoAtivo(b, id);
      if (!emprestimo) return "ERRO";
      emprestimo.dataDevolucao = dia;
      const tipo = tipoDoLeitor(b, emprestimo.leitorId);
      const multa = multaCent(tipo, diasDeAtraso(emprestimo, dia));
      if (multa === 0) return "DEVOLVIDO";
      return `DEVOLVIDO COM MULTA ${(multa / 100).toFixed(2)}`;
    }

A função `tratar` fica, marcada como obsoleta com `@deprecated`, e só delega nas duas novas: quem a chama não parte, e o código novo já usa `devolver` e `renovar`. É a mesma ideia, em ponto pequeno, do padrão Strangler Fig de Fowler: o código novo cresce à volta do antigo até o antigo poder ser retirado. Com tudo verde:

     22 pass
     0 fail
     24 expect() calls
    Ran 22 tests across 1 file. [19.00ms]

## Medir: a complexidade ciclomática

Thomas McCabe propôs em 1976 a complexidade ciclomática: o número de caminhos independentes numa função, que é também o número mínimo de testes para passar por todos. McCabe sugeria dividir as funções acima de 10. O bun lint tem a regra `complexity`, desligada por omissão, que começa em 1 e soma um por cada `if`, ciclo, `case`, `catch`, operador `? :`, `&&`, `||`, `??` ou `?.`. Liga-se na linha de comando, aqui com um limite baixo: bun lint --rule 'complexity: [warn, {max: 5}]' 09-Refatorizacao-e-Divida-Tecnica/exemplos/01-legado.ts responde (cortei as linhas do código):

    warn: Function 'tratar' has a complexity of 14. Maximum allowed is 5.  complexity
       at 09-Refatorizacao-e-Divida-Tecnica/exemplos/01-legado.ts:9:8

    1 problem (0 errors, 1 warning)

O mesmo comando sobre o `02-refatorizado.ts` responde `✓ No problems in 1 file`: a função com mais caminhos, `renovar`, tem complexidade 4. A regra `max-params` (limite 3 por omissão) aponta outro cheiro que ficou de propósito: a `tratar` antiga continua com quatro parâmetros. Usa estes números como sinal, para saber onde olhar, e não como objetivo: uma função com complexidade 3 e maus nomes continua difícil de ler.

## Dívida técnica

Ward Cunningham criou a metáfora em 1992, no relatório sobre o sistema WyCash que apresentou na conferência OOPSLA: entregar código ainda imaturo é como contrair uma dívida. Um pouco de dívida acelera o desenvolvimento, desde que se pague depressa, reescrevendo; o perigo é não a pagar, porque cada minuto passado a trabalhar sobre código que não está bem é um juro. Martin Fowler arrumou-a num quadrante (2009), com duas perguntas: a dívida foi contraída de propósito, ou sem dar por isso? E foi uma decisão prudente, ou imprudente? Por palavras minhas:

| Tipo | Deliberada | Inadvertida |
|---|---|---|
| Imprudente | A equipa sabe fazer melhor, mas despacha por pressa | A equipa não conhece as práticas de desenho e nem sabe que se endivida |
| Prudente | A equipa aceita um atalho para cumprir uma data e pesa o custo de o pagar | Só depois de feito se percebe qual teria sido o desenho certo |

A dívida paga-se melhor quando está à vista: um comentário `// DÍVIDA:` no sítio (como o do `renovar` no exemplo 02), uma entrada no backlog com o custo de a deixar ficar, e tempo reservado em cada iteração. No dia a dia, vale a regra do escuteiro, que Robert C. Martin adaptou do fundador do escutismo, Baden-Powell, no livro 97 Things Every Programmer Should Know: deixa cada módulo um pouco mais limpo do que o encontraste.

### Caso real: o problema do ano 2000

A memória dos computadores foi cara durante décadas (entre 10 e mais de 100 dólares por kilobyte em 1975), e muitos programas guardavam o ano com dois dígitos, com o «19» implícito. Bob Bemer reparou no problema em 1958, mas a dívida só venceu perto do ano 2000: «00» seria lido como 1900. A correção custou, segundo as estimativas citadas na Wikipédia, mais de 300 mil milhões de dólares em todo o mundo, e houve poucos erros graves em 2000. Muitos sistemas preferiram a correção barata, uma janela de datas que lê 00 a 19 como 2000 a 2019 e 20 a 99 como 1920 a 1999. Em 2020, a dívida voltou: parquímetros de Nova Iorque recusaram cartões e houve faturas datadas de 1920. O exemplo 04 mostra as duas coisas, e o limite seguinte, o de 2038, para o tempo Unix guardado em 32 bits:

    Idade em 2026 de um leitor nascido no ano «aa»:
      "65": sem janela 61, com janela 61
      "99": sem janela 27, com janela 27
      "05": sem janela 121, com janela 21
      "19": sem janela 107, com janela 7
      "20": sem janela 106, com janela 106

    2147483647 s: 2038-01-19T03:14:07.000Z
    mais 1 s: -2147483648 s: 1901-12-13T20:45:52.000Z

Lição: uma correção que adia o problema é dívida com data de vencimento. Regista-a, com a data, e paga-a antes (a expansão para quatro dígitos é a correção completa).

## Manutenção e evolução

A norma ISO/IEC 14764 separa a manutenção em quatro tipos:

| Tipo | O que é | Na Biblioteca |
|---|---|---|
| Corretiva | Corrigir um defeito encontrado | Recusar a renovação de um livro reservado |
| Adaptativa | Acompanhar uma mudança no ambiente | Passar do Bun 1.4 para o 1.5 |
| Perfectiva | Melhorar desempenho ou facilidade de manutenção | A refatorização desta aula |
| Preventiva | Evitar um problema antes de aparecer | Guardar os anos com quatro dígitos |

As leis de Lehman, formuladas por Meir Lehman e Laszlo Belady a partir de 1974, resumem porque isto nunca acaba: um sistema em uso tem de mudar continuamente ou torna-se cada vez menos útil, e a sua complexidade cresce, a menos que se trabalhe ativamente para a reduzir.

## Resumo

| Ideia | Em poucas palavras | Na aula |
|---|---|---|
| Refatorizar | Mudar a estrutura sem mudar o comportamento | Passos 1 a 4, sempre verdes |
| Cheiro | Sinal de que o desenho pode ter um problema | Argumento-bandeira em `tratar` |
| Código legado | Código sem testes | O exemplo 01 |
| Teste de caracterização | Regista o que o código faz hoje | A tabela do exemplo 03 |
| Ponto de costura | Onde se muda o comportamento sem editar | A data como parâmetro |
| Complexidade ciclomática | Caminhos independentes numa função | 14 antes, 4 no máximo depois |
| Dívida técnica | Custo futuro de um atalho de hoje | O `// DÍVIDA:` do `renovar` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| Refatorizar sem testes | «É só arrumar» | Testes de caracterização primeiro |
| Corrigir defeitos durante a refatorização | Estás mesmo ali | Regista, termina a refatorização, corrige num passo à parte |
| Passos grandes | Parece mais rápido | Um passo com nome, testes, commit |
| Melhorar o formato da saída «de passagem» | Parece inofensivo | O formato é comportamento: combina-o com quem o usa |
| Reescrever tudo de raiz | O código antigo assusta | Substitui por partes, à volta do antigo |
| Dívida sem registo | «Depois trata-se» | Comentário no sítio, entrada no backlog e prazo |
| Perseguir métricas | É fácil medir | Usa a complexidade para escolher onde olhar |

## Exercícios

**PRATICAR:** faz os exercícios 37 a 40 no módulo 15 e confere as soluções no módulo 17.

## Fontes e leituras

- [Refactoring (Martin Fowler)](https://martinfowler.com/books/refactoring.html)
- [Catalog of Refactorings](https://refactoring.com/catalog/)
- [Code smell (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Code_smell)
- [Characterization test (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Characterization_test)
- [Strangler Fig (Martin Fowler)](https://martinfowler.com/bliki/StranglerFigApplication.html)
- [Cyclomatic complexity (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Cyclomatic_complexity)
- [Documentação do Bun: Linter](https://bun.com/docs/lint)
- [The WyCash Portfolio Management System (Ward Cunningham, 1992)](https://c2.com/doc/oopsla92.html)
- [Technical Debt Quadrant (Martin Fowler)](https://martinfowler.com/bliki/TechnicalDebtQuadrant.html)
- [The Boy Scout Rule (97 Things Every Programmer Should Know)](https://github.com/97-things/97-things-every-programmer-should-know/blob/master/en/thing_08/README.md)
- [Year 2000 problem (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Year_2000_problem)
- [Year 2038 problem (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Year_2038_problem)
- [Lehman's laws of software evolution (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Lehman%27s_laws_of_software_evolution)
