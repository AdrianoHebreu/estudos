# 02 Requisitos e histórias de utilizador

A maior parte dos projetos que falham não falha no código: falha porque se construiu outra coisa que não a que era precisa. Nesta aula vês quem tem interesse no sistema, como se descobre o que essas pessoas precisam, a diferença entre requisitos funcionais e não funcionais, como se escrevem histórias de utilizador e critérios de aceitação no formato Dado/Quando/Então, como se prioriza e como se acompanha cada requisito até ao teste que o confirma. Do módulo 01 precisas da ideia de backlog; do 00, das regras da Biblioteca. Os exemplos estão na pasta `exemplos/`: a regra da renovação escrita a partir dos critérios de aceitação, os testes que são a especificação executável e uma matriz de rastreabilidade.

## Partes interessadas

Uma parte interessada (stakeholder) é qualquer pessoa ou grupo que é afetado pelo sistema ou que o pode influenciar. Esquecer uma delas é a forma mais rápida de descobrir um requisito em produção.

| Parte interessada | O que quer | Um requisito que vem daí |
|---|---|---|
| Leitores adultos e estudantes | Requisitar, renovar e reservar sem ir ao balcão | Renovar um empréstimo pelo site |
| Pais dos leitores infantis | Saber o que os filhos levaram | Avisos para o email da família |
| Bibliotecários | Atender depressa e não perder exemplares | Devolver um exemplar com um só gesto |
| Direção da biblioteca e câmara | Estatísticas e custos controlados | Relatório mensal de empréstimos |
| Equipa de informática da câmara | Um sistema fácil de manter e de pôr a funcionar | Correr no servidor que a câmara já tem |
| Encarregado da proteção de dados | Cumprir o RGPD | Guardar só os dados pessoais necessários |

Os interesses chocam: os bibliotecários querem multas para os livros voltarem, um vereador pode querer acabar com as multas das crianças. Quem decide entre eles é o dono do produto (o Product Owner do módulo 01), mas só pode decidir se o conflito estiver à vista.

## Técnicas de levantamento

Levantar requisitos não é perguntar «o que querem?». As pessoas descrevem soluções, esquecem o que fazem sem pensar e não conhecem as possibilidades técnicas. Combinam-se várias técnicas:

| Técnica | Serve para | Cuidado |
|---|---|---|
| Entrevista | Perceber os objetivos e os problemas de uma pessoa | Perguntas abertas («conte-me como foi a última renovação»), não sugestivas |
| Workshop | Pôr várias partes interessadas a decidir juntas | Precisa de quem modere e de um objetivo claro |
| Observação | Ver o trabalho real, que difere do descrito | Leva tempo e muda o comportamento de quem é observado |
| Protótipo | Testar uma ideia antes de a construir | Um protótipo em papel basta; não o confundas com o produto |
| Análise de documentos | Regras escritas, como o regulamento da biblioteca | Os documentos podem estar desatualizados |

Um mini-caso: nas entrevistas, ninguém falou de renovações por telefone. Numa manhã de observação no balcão, a equipa contou onze chamadas a pedir para renovar. O requisito «renovar pelo site» passou para o topo do backlog, e a regra «não renova se houver reservas» apareceu porque uma bibliotecária explicou porque recusava algumas dessas chamadas.

## Requisitos funcionais e não funcionais

Um requisito funcional diz o que o sistema faz: «o leitor pode renovar um empréstimo». Um requisito não funcional diz quão bem o faz: desempenho, disponibilidade, segurança, usabilidade, acessibilidade, manutenção (a lista completa de atributos de qualidade está no módulo 12). Os não funcionais são os que mais vezes ficam vagos, e um requisito vago não se consegue testar.

| Vago | Mensurável |
|---|---|
| O site deve ser rápido | 95% das pesquisas no catálogo respondem em menos de 300 ms com 50 utilizadores ao mesmo tempo |
| O sistema deve estar sempre disponível | Disponível 99,5% do tempo em cada mês, fora das janelas de manutenção anunciadas |
| Deve ser fácil de usar | Um leitor novo renova um empréstimo sem ajuda em menos de 1 minuto, em 9 de cada 10 testes |
| Os dados devem estar seguros | As passwords guardam-se com argon2id; só os bibliotecários veem o email dos leitores |
| Deve ser acessível | As páginas públicas cumprem o nível AA das WCAG 2.2 |

## Histórias de utilizador

As histórias de utilizador nasceram com o XP: Kent Beck usou-as no projeto C3 da Chrysler em 1997. O formato mais conhecido, inventado em 2001 pela equipa XP da Connextra, no Reino Unido, tem três partes: o papel, o objetivo e o benefício.

    H07 · Renovar um empréstimo
    Como leitor,
    quero renovar um empréstimo pelo site,
    para ficar com o livro mais 14 dias sem ir à biblioteca.

O benefício é a parte mais esquecida e a mais útil: diz porque a história existe e ajuda a decidir os casos-limite. Ron Jeffries resumiu-a em 2001 em três C: o cartão (a frase acima, um lembrete), a conversa (onde os detalhes se combinam) e a confirmação (os critérios de aceitação). Para saber se uma história está pronta, Bill Wake propôs em 2003 a lista INVEST:

| Letra | Qualidade | Pergunta para a H07 |
|---|---|---|
| I | Independente | Faz-se sem esperar por outra história? Sim, os empréstimos já existem |
| N | Negociável | Os detalhes ainda se discutem? Sim, por exemplo o texto dos avisos |
| V | Valiosa | Dá valor a alguém? Poupa a ida ao balcão |
| E | Estimável | A equipa consegue estimá-la? Sim, as regras são conhecidas |
| S | Pequena (small) | Cabe num sprint? Sim |
| T | Testável | Sabe-se quando está feita? Sim, pelos critérios de aceitação |

«Como bibliotecário, quero gerir a biblioteca» não passa: não é pequena, não é estimável e não se sabe quando está feita. Uma história assim é um épico e parte-se em histórias menores (requisitar, devolver, renovar, reservar).

## Critérios de aceitação em Dado/Quando/Então

O formato Dado/Quando/Então vem do BDD (behaviour-driven development), que Dan North descreveu em 2006 com o analista Chris Matts: dado um contexto inicial, quando acontece um evento, então garante-se um resultado. A linguagem Gherkin, usada pela ferramenta Cucumber, formaliza-o e tem palavras-chave em português:

    Funcionalidade: Renovar um empréstimo

      Cenário: CA1 renovação no prazo e sem reservas
        Dado que a Ana tem o empréstimo P09 com data-limite 2026-12-24
        E que o P09 nunca foi renovado
        E que não há reservas para o livro Memorial do Convento
        Quando a Ana renova o P09 a 2026-12-15
        Então a nova data-limite é 2027-01-07

      Cenário: CA5 há reservas para o livro
        Dado que o Bruno tem o P07, do livro Bichos
        E que a Eva reservou Bichos
        Quando o Bruno renova o P07
        Então a renovação é recusada com «há reservas para este livro»

A H07 tem seis critérios: no prazo e sem reservas ganha 14 dias (CA1); no último dia ainda renova (CA2); em atraso, recusa (CA3); já renovado, recusa (CA4); com reservas, recusa (CA5); já devolvido, recusa (CA6). Os casos de uso, apresentados por Ivar Jacobson em 1987, descrevem o mesmo com mais estrutura: um ator, um objetivo, um fluxo principal numerado e os fluxos alternativos. Servem bem para fluxos longos (por exemplo o processo completo de devolução com multa e reserva); as histórias servem melhor para planear em pedaços pequenos.

## A especificação executável

Os critérios de aceitação ficam muito mais fortes quando se tornam testes: deixam de ser um documento que envelhece e passam a ser verificados a cada alteração. O exemplo 01 tem a regra, escrita para cumprir os critérios e sem ler a data de hoje por dentro:

    export function renovar(
      b: Biblioteca,
      emprestimoId: string,
      hoje: string,
    ): Renovacao {
      const e = b.emprestimos.find((x) => x.id === emprestimoId);
      if (e === undefined) return { ok: false, motivo: "empréstimo inexistente" };
      if (e.dataDevolucao !== null) {
        return { ok: false, motivo: "já foi devolvido" };
      }
      if (e.renovacoes >= REGRAS.maxRenovacoes) {
        return { ok: false, motivo: "já foi renovado" };
      }
      if (diasDeAtraso(e.dataLimite, hoje) > 0) {
        return { ok: false, motivo: "está em atraso" };
      }
      const livroId = b.exemplares.find((x) => x.id === e.exemplarId)?.livroId;
      if (b.reservas.some((r) => r.livroId === livroId)) {
        return { ok: false, motivo: "há reservas para este livro" };
      }
      return {
        ok: true,
        novaDataLimite: somarDias(e.dataLimite, REGRAS.prazoDias),
      };
    }

E cada critério é um teste com o mesmo identificador, com o Dado, o Quando e o Então nos comentários:

    test("CA1 · no prazo e sem reservas: a data-limite ganha 14 dias", () => {
      // Dado: P09 da Ana, data-limite 2026-12-24, nunca renovado, sem reservas
      // Quando: a Ana renova a 2026-12-15
      const r = renovar(biblioteca, "P09", "2026-12-15");
      // Então: a nova data-limite é 2027-01-07
      expect(r).toEqual({ ok: true, novaDataLimite: "2027-01-07" });
    });

Corre bun test 02-Requisitos/exemplos e a saída lê-se como a especificação:

    bun test v1.5.0 (9749a871a)

    02-Requisitos\exemplos\01-renovacao.test.ts:
    (pass) H07 · renovar um empréstimo > CA1 · no prazo e sem reservas: a data-limite ganha 14 dias [2.25ms]
    (pass) H07 · renovar um empréstimo > CA2 · no último dia do prazo ainda pode renovar [0.23ms]
    (pass) H07 · renovar um empréstimo > CA3 · em atraso: a renovação é recusada [0.11ms]
    (pass) H07 · renovar um empréstimo > CA4 · já renovado uma vez: a renovação é recusada [0.08ms]
    (pass) H07 · renovar um empréstimo > CA5 · com reservas para o livro: a renovação é recusada [2.76ms]
    (pass) H07 · renovar um empréstimo > CA6 · empréstimo já devolvido: não há nada para renovar [0.27ms]

     6 pass
     0 fail
     7 expect() calls
    Ran 6 tests across 1 file. [60.00ms]

Repara no CA2: só existe porque alguém perguntou na conversa «e se for no próprio dia?». É nos casos-limite que os requisitos escritos à pressa falham.

## Priorização

O método MoSCoW, criado por Dai Clegg em 1994 e muito usado no DSDM, divide os requisitos de uma entrega em quatro grupos:

| Grupo | Significado | Na próxima versão da Biblioteca |
|---|---|---|
| Must have | Sem isto a entrega não serve | Renovar pelo site, com as regras de recusa |
| Should have | Importante, mas há alternativa por agora | Aviso por email dois dias antes da data-limite |
| Could have | Bom de ter, se sobrar tempo | O bibliotecário força uma renovação com justificação |
| Won't have (desta vez) | Combinado que fica de fora | Aplicação móvel |

O Won't have é o grupo mais valioso: põe por escrito o que não se vai fazer e evita discussões no fim. O modelo de Kano (Noriaki Kano, 1984) acrescenta uma pergunta útil: a funcionalidade é básica (a sua falta irrita, mas a sua presença não entusiasma), de desempenho (quanto mais, melhor) ou atrativa (ninguém a pediu, mas encanta)?

## Rastreabilidade e gestão de alterações

Rastrear um requisito é conseguir segui-lo nos dois sentidos: da necessidade da parte interessada até ao código e ao teste, e do teste de volta à necessidade. A norma ISO/IEC/IEEE 29148 (revista em 2018, sucessora da IEEE 830) trata a engenharia de requisitos e os critérios de qualidade de um requisito bem escrito. O exemplo 02 constrói uma matriz de rastreabilidade simples: lê o ficheiro de testes e conta os testes de cada critério.

    const fonte = await Bun.file(`${import.meta.dir}/01-renovacao.test.ts`).text();
    const testesPorCriterio = new Map<string, number>();
    for (const [, id] of fonte.matchAll(/test\("(CA\d+)/g)) {
      if (id) testesPorCriterio.set(id, (testesPorCriterio.get(id) ?? 0) + 1);
    }

Executa com bun run 02-Requisitos/exemplos/02-rastreabilidade.ts e vês:

    Rastreabilidade da história H07 (renovar um empréstimo)
    CA1  Must   no prazo e sem reservas: +14 dias  1 teste
    CA2  Must   no último dia ainda renova         1 teste
    CA3  Must   em atraso: recusada                1 teste
    CA4  Must   já renovado: recusada              1 teste
    CA5  Must   com reservas: recusada             1 teste
    CA6  Should já devolvido: recusada             1 teste
    CA7  Could  forçada pelo bibliotecário         SEM TESTES
    Critérios com testes: 6 de 7

O CA7 é um Could have que ainda não foi feito, e a matriz mostra-o. Quando chega um pedido de alteração (por exemplo, «as crianças podem renovar duas vezes»), a rastreabilidade responde à primeira pergunta de qualquer alteração: o que é afetado? Aqui, o CA4, o teste do CA4 e a constante `maxRenovacoes`. Os passos seguintes são decidir com o dono do produto, atualizar o critério, mudar o teste e só depois o código.

### Caso real: Mars Climate Orbiter (1999)

A sonda Mars Climate Orbiter, da NASA, foi lançada em dezembro de 1998 e perdeu-se a 23 de setembro de 1999, ao tentar entrar na órbita de Marte. Passou muito mais perto do planeta do que o previsto e foi destruída na atmosfera ou saiu para o espaço. A investigação encontrou a causa num software de terra fornecido pela Lockheed Martin: calculava o impulso dos propulsores em libras-força segundo, contra o que mandava a especificação de interface do software, enquanto o software de navegação da NASA, cumprindo a mesma especificação, esperava newtons segundo. O erro era um fator de 4,45 em cada correção de trajetória. Pelo menos dois navegadores tinham notado a discrepância, mas as preocupações foram postas de lado por não terem seguido o formulário próprio. O requisito estava escrito; faltou verificá-lo na fronteira entre os dois sistemas. A lição para a prática: um requisito de interface (unidades, formatos, fusos) precisa de um teste automático dos dois lados, e um sinal de alarme vale mais do que o formulário em que chega.

## Resumo

| Conceito ou prática | Para que serve | Exemplo |
|---|---|---|
| Partes interessadas | Saber quem afeta e é afetado pelo sistema | Bibliotecários, leitores, encarregado da proteção de dados |
| Requisito não funcional mensurável | Poder testar a qualidade | 95% das pesquisas em menos de 300 ms |
| História de utilizador | Pedaço de valor, do ponto de vista de quem usa | Como leitor, quero renovar pelo site |
| Dado/Quando/Então | Critérios de aceitação sem ambiguidade | Dado o P09 no prazo, quando renova, então 2027-01-07 |
| Especificação executável | Critérios verificados a cada alteração | `bun test 02-Requisitos/exemplos` |
| MoSCoW | Decidir o que entra e o que fica de fora | Won't have: aplicação móvel |
| Rastreabilidade | Ligar necessidade, critério, teste e código | CA7 sem testes |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| Escrever a solução em vez da necessidade | «Quero um botão verde» é mais fácil de dizer | Pergunta porquê até chegares ao benefício |
| Requisitos não funcionais vagos | «Rápido» parece claro a quem o diz | Põe um número, uma condição e uma forma de medir |
| Critérios de aceitação só com o caminho feliz | Os casos-limite não aparecem na primeira conversa | Pergunta pelos limites: no próprio dia, zero, o máximo, sem email |
| Tudo é Must have | Ninguém quer abdicar de nada | Define a capacidade e escreve o Won't have |
| Mudar o código antes do requisito | Pressa | Atualiza o critério e o teste primeiro |

## Exercícios

**PRATICAR:** faz os exercícios 9 a 12 no módulo 15 e confere as soluções no módulo 17.

## Fontes e leituras

- [User story (Wikipédia em inglês)](https://en.wikipedia.org/wiki/User_story)
- [User Story Template (Agile Alliance)](https://www.agilealliance.org/glossary/user-story-template/)
- [INVEST (Agile Alliance)](https://www.agilealliance.org/glossary/invest/)
- [Essential XP: Card, Conversation, Confirmation (Ron Jeffries)](https://ronjeffries.com/xprog/articles/expcardconversationconfirmation/)
- [Introducing BDD (Dan North)](https://dannorth.net/blog/introducing-bdd/)
- [Gherkin Reference (Cucumber)](https://cucumber.io/docs/gherkin/reference/)
- [Gherkin: palavras-chave noutras línguas (Cucumber)](https://cucumber.io/docs/gherkin/languages/)
- [Use case (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Use_case)
- [Non-functional requirement (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Non-functional_requirement)
- [MoSCoW method (Wikipédia em inglês)](https://en.wikipedia.org/wiki/MoSCoW_method)
- [Kano model (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Kano_model)
- [Requirements traceability (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Requirements_traceability)
- [Software requirements specification (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Software_requirements_specification)
- [Mars Climate Orbiter (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Mars_Climate_Orbiter)
