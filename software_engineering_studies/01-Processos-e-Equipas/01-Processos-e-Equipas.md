# 01 Processos, ciclos de vida e equipas

Antes de escrever a primeira linha de código, uma equipa decide como vai trabalhar: em que ordem faz as coisas, de quanto em quanto tempo entrega, quem decide o quê e como sabe se está a andar depressa ou devagar. Nesta aula vês os grandes modelos de processo (cascata, V, espiral, iterativo), o Manifesto Ágil, o Scrum, o Kanban, o XP e o Lean, o efeito do tamanho da equipa na comunicação, as estimativas e as métricas de fluxo. Do módulo 00 precisas só do projeto Biblioteca e de saber correr o Bun. Os exemplos estão na pasta `exemplos/` e usam o quadro de tarefas da equipa que constrói o sistema da Biblioteca (`exemplos/tarefas.ts`).

## O que é um processo de software

Um processo é a resposta combinada a quatro perguntas: que atividades se fazem, por que ordem, quem as faz e o que cada uma produz. Seja qual for o modelo, aparecem sempre as mesmas atividades de base; o que muda é a ordem e o tamanho de cada ciclo.

| Atividade | Pergunta | Na Biblioteca |
|---|---|---|
| Especificação | O que é preciso construir? | Falar com os bibliotecários sobre renovações e multas (módulo 02) |
| Design e implementação | Como se constrói? | Modelar empréstimos e reservas e escrever o código (módulos 03 a 06) |
| Validação | Faz o que devia? | Testes automáticos e demonstração aos bibliotecários (módulos 07 e 08) |
| Evolução | Como muda depois de entregue? | A câmara decide criar o cartão de leitor sénior (módulos 09 a 11) |

Há duas famílias. Nos processos orientados por um plano, as atividades fazem-se por fases e cada fase fecha antes de a seguinte abrir. Nos processos iterativos, a equipa passa pelas quatro atividades em ciclos curtos e entrega uma parte do sistema no fim de cada um.

## Cascata, modelo em V e espiral

O modelo em cascata põe as fases em fila: requisitos, análise, design, código, testes e operação. O desenho costuma ser atribuído a um artigo de Winston Royce de 1970, Managing the Development of Large Software Systems, que nem sequer usa a palavra cascata. O curioso é o que o artigo dizia de facto: Royce apresentou a versão em fila para a criticar, porque os testes só aconteciam no fim, e chamou-lhe arriscada. A seguir propôs cinco correções: fazer o design do programa primeiro, documentar o design, fazer o trabalho duas vezes se possível (um piloto antes da versão final), planear e controlar os testes e envolver o cliente. O diagrama que ele achava defeituoso foi o que ficou conhecido.

O modelo em V (descrito por Kevin Forsberg e Harold Mooz em 1991) dobra a cascata ao meio: a cada fase do lado que desce corresponde um nível de teste do lado que sobe, planeado logo nessa fase. Os requisitos do utilizador ficam ligados aos testes de aceitação, o design do sistema aos testes de sistema, a arquitetura aos testes de integração e o design dos módulos aos testes de unidade (módulo 07).

O modelo em espiral, de Barry Boehm (1986, e numa versão mais divulgada em 1988), organiza o trabalho em voltas guiadas pelo risco: em cada volta fixam-se objetivos, analisam-se os riscos, desenvolve-se e verifica-se uma parte e planeia-se a volta seguinte. O próprio Boehm descreveu-o mais tarde como um gerador de processos: conforme os riscos, uma volta pode parecer cascata, protótipo ou incremento.

| Modelo | Ideia | Serve bem quando | Risco principal |
|---|---|---|---|
| Cascata | Uma fase de cada vez, cada uma fechada | Os requisitos são estáveis e bem conhecidos | Descobrir os erros de requisitos só no fim |
| V | Cada fase tem o seu nível de teste | Há regulação e é preciso provar a verificação | O mesmo da cascata, com mais documentação |
| Espiral | Voltas guiadas pelo maior risco | Projetos grandes e com incerteza técnica | Exige saber avaliar riscos |
| Iterativo e incremental | Ciclos curtos que entregam partes que funcionam | Os requisitos vão mudar | Arquitetura que não aguenta o crescimento |

## O Manifesto Ágil

De 11 a 13 de fevereiro de 2001, dezassete pessoas reuniram-se na estância de esqui de Snowbird, no Utah. Vinham de métodos diferentes (XP, Scrum, DSDM, Crystal, Feature-Driven Development e outros) e concordaram num texto curto, o Manifesto para o Desenvolvimento Ágil de Software. Tem quatro valores, cada um escrito como uma preferência e não como uma exclusão:

| Valorizamos mais | Do que |
|---|---|
| Indivíduos e interações | Processos e ferramentas |
| Software que funciona | Documentação exaustiva |
| Colaboração com o cliente | Negociação de contratos |
| Responder à mudança | Seguir um plano |

O texto termina a dizer que os itens da direita também têm valor. Um contrato e um plano continuam a ser úteis; só não podem impedir a equipa de entregar o que o cliente precisa. Os doze princípios que acompanham o manifesto, agrupados e por palavras minhas:

| Tema | Princípios (número no original) |
|---|---|
| Entregar | Satisfazer o cliente com entregas cedo e contínuas (1); entregar com frequência, de semanas a meses, quanto mais curto melhor (3); o software que funciona é a principal medida de progresso (7) |
| Mudar | Aceitar mudanças de requisitos, mesmo tarde (2) |
| Pessoas | Negócio e programadores juntos todos os dias (4); pessoas motivadas e de confiança (5); conversa cara a cara (6); ritmo sustentável (8); equipas auto-organizadas (11) |
| Técnica | Excelência técnica e bom design (9); simplicidade, a arte de maximizar o trabalho que não se faz (10) |
| Melhorar | A equipa reflete com regularidade e ajusta a forma de trabalhar (12) |

## Scrum

O Scrum é uma estrutura leve para trabalho complexo, definida no Scrum Guide de Ken Schwaber e Jeff Sutherland. A versão em vigor é a de novembro de 2020. A equipa Scrum tem normalmente dez pessoas ou menos, sem subequipas nem hierarquias, e trabalha para um objetivo de cada vez.

| Tipo | Elemento | O que é (Scrum Guide 2020) |
|---|---|---|
| Responsabilidade | Product Owner | Maximiza o valor do produto e gere o Product Backlog |
| Responsabilidade | Scrum Master | Faz a equipa e a organização usarem bem o Scrum |
| Responsabilidade | Developers | Criam o incremento e respondem pela qualidade |
| Evento | Sprint | Ciclo fixo de um mês ou menos que contém todos os outros |
| Evento | Sprint Planning | Decide o porquê, o quê e o como do sprint; até 8 horas num sprint de um mês |
| Evento | Daily Scrum | 15 minutos dos Developers para ajustar o plano rumo ao objetivo do sprint |
| Evento | Sprint Review | Mostra o resultado às partes interessadas; até 4 horas num sprint de um mês |
| Evento | Sprint Retrospective | A equipa melhora a forma de trabalhar; até 3 horas num sprint de um mês |
| Artefacto e compromisso | Product Backlog e Product Goal | Lista ordenada do que o produto precisa, rumo a um objetivo de longo prazo |
| Artefacto e compromisso | Sprint Backlog e Sprint Goal | O que se escolheu para o sprint e o objetivo que lhe dá sentido |
| Artefacto e compromisso | Increment e Definition of Done | Cada passo utilizável, que só conta se cumprir a definição de feito |

Os valores do Scrum são compromisso, foco, abertura, respeito e coragem. Um sprint da Biblioteca podia ter como Sprint Goal «um leitor consegue renovar um empréstimo pelo site», e a Definition of Done podia exigir bun check, bun lint e testes a passar, revisão de código e a funcionalidade no ambiente de testes.

**ATENÇÃO:** o Scrum Guide não fala de pontos de história nem de velocidade, e só cita os gráficos de burndown como exemplo de prática útil, que não substitui a inspeção do que já aconteceu. São práticas que muitas equipas juntam ao Scrum, mas não fazem parte dele.

## Kanban, XP e Lean

O Kanban para software (o livro de referência é de David J. Anderson, 2010) não tem papéis nem sprints. Assenta em duas práticas: tornar o trabalho visível num quadro e limitar o trabalho em curso (WIP, de work in progress). Com um limite de 3 na coluna «Em curso», ninguém começa uma tarefa nova enquanto houver três a meio: primeiro ajuda-se a acabar.

    Por fazer      Em curso (máx. 3)   Em revisão (máx. 2)   Feito
    T18 T19 T20    T17                                        T01 ... T16

O XP (Extreme Programming) nasceu com Kent Beck no projeto de salários C3 da Chrysler, onde ele passou a liderar o projeto em março de 1996, e ficou descrito no livro Extreme Programming Explained (1999). Leva as boas práticas ao extremo: se rever código é bom, revê-se continuamente, a programar a pares.

| Prática do XP | O que é | Onde a vês |
|---|---|---|
| Histórias e jogo do planeamento | O cliente escreve histórias e escolhe as próximas | Módulo 02 |
| Pequenas entregas | Versões em produção com frequência | Módulo 11 |
| Testes primeiro (TDD) | O teste escreve-se antes do código | Módulo 08 |
| Design simples e refatorização | Só o necessário hoje, melhorado sempre | Módulos 04 e 09 |
| Programação a pares e propriedade coletiva | Qualquer pessoa pode mudar qualquer parte | Módulo 10 |
| Integração contínua | Juntar o trabalho de todos várias vezes ao dia | Módulo 11 |

O Lean vem da produção industrial da Toyota, e o livro Lean Software Development, de Mary e Tom Poppendieck (2003), traduziu-o para software em sete princípios: eliminar o desperdício, amplificar a aprendizagem, decidir o mais tarde possível, entregar o mais depressa possível, dar poder à equipa, construir a qualidade por dentro e otimizar o todo. Em software, desperdício é trabalho a meio parado, funcionalidades que ninguém usa, esperas por aprovações e mudanças constantes de tarefa.

## Equipas e comunicação: a lei de Brooks

Em The Mythical Man-Month (1975), Fred Brooks escreveu que acrescentar pessoas a um projeto de software atrasado o atrasa ainda mais. As pessoas novas precisam de ser formadas por quem já lá está, e o número de canais de comunicação cresce muito mais depressa do que a equipa. O exemplo 03 conta os canais, um por cada par de pessoas:

    export const canais = (pessoas: number) => (pessoas * (pessoas - 1)) / 2;

Executa com bun run 01-Processos-e-Equipas/exemplos/03-brooks.ts e vês:

     3 pessoas: 3 canais
     5 pessoas: 10 canais
     7 pessoas: 21 canais
    10 pessoas: 45 canais
    15 pessoas: 105 canais
    10 pessoas em duas equipas de 5: 21 canais

Passar de 5 para 10 pessoas multiplica os canais por 4,5. Dividir as 10 em duas equipas de 5 com um ponto de contacto deixa 21. É por isso que o Scrum fala em dez pessoas ou menos e que as organizações grandes se dividem em equipas pequenas com fronteiras claras (a lei de Conway, no módulo 12, liga essas fronteiras à arquitetura).

## Estimativas e velocidade

Os pontos de história medem o tamanho relativo de uma tarefa (esforço, complexidade e incerteza), não horas. O planning poker, definido por James Grenning em 2002 e divulgado por Mike Cohn em Agile Estimating and Planning (2005), evita que a primeira opinião contamine as outras: cada pessoa escolhe uma carta em segredo (0, 1, 2, 3, 5, 8, 13, 21...), mostram-se todas ao mesmo tempo e quem deu o valor mais alto e o mais baixo explica porquê. A velocidade é a soma dos pontos entregues num sprint. O exemplo 01 calcula-a e transforma-a numa previsão em intervalo:

    export function preverSprints(
      historico: readonly number[],
      pontosEmFalta: number,
    ): Previsao {
      const media = historico.reduce((a, b) => a + b, 0) / historico.length;
      return {
        otimista: Math.ceil(pontosEmFalta / Math.max(...historico)),
        provavel: Math.ceil(pontosEmFalta / media),
        pessimista: Math.ceil(pontosEmFalta / Math.min(...historico)),
      };
    }

Executa com bun run 01-Processos-e-Equipas/exemplos/01-velocidade.ts e vês:

    Sprint 1: 18 pontos
    Sprint 2: 21 pontos
    Sprint 3: 15 pontos
    Sprint 4: 20 pontos
    Velocidade média: 18.5 pontos por sprint
    Por fazer no backlog: 60 pontos
    Previsão: 3 a 4 sprints
    Mais provável: 4 sprints

Uma estimativa honesta é um intervalo. O cone da incerteza (Boehm, 1981) mostra porquê: no início de um projeto, o esforço real pode ser até quatro vezes maior ou quatro vezes menor do que a primeira estimativa, e a incerteza só diminui à medida que se decide e se aprende. O movimento #NoEstimates vai mais longe e pergunta se estimar compensa o tempo gasto; propõe partir o trabalho em itens de tamanho parecido, contá-los e prever a partir do ritmo real (o exercício 8 faz isso com uma simulação).

**ATENÇÃO:** a velocidade serve para a própria equipa planear. Não mede produtividade nem serve para comparar equipas: cada equipa tem a sua escala de pontos, e uma velocidade usada como meta sobe sozinha, porque as estimativas incham.

## Métricas de fluxo

As métricas de fluxo medem o tempo real e não precisam de estimativas:

| Métrica | O que mede | Na Biblioteca |
|---|---|---|
| Lead time | Do pedido à entrega | Da entrada da história no backlog até estar em produção |
| Cycle time | Do início do trabalho à entrega | De alguém pegar na tarefa até estar feita |
| Throughput | Itens entregues por unidade de tempo | Tarefas acabadas por dia ou por semana |
| WIP | Itens começados e por acabar | Cartões nas colunas do meio do quadro |

A lei de Little, provada por John Little em 1961 para filas de espera, liga três delas: o WIP médio é igual ao throughput vezes o cycle time médio. A consequência prática é forte: com o mesmo ritmo de entrega, a única forma de as tarefas demorarem menos é ter menos tarefas começadas. O exemplo 02 mede o WIP dia a dia e compara-o com a lei:

    for (let d = inicio; d < fim; d++) {
      somaWip += feitas.filter(
        (t) => dia(t.iniciada) <= d && d < dia(t.concluida),
      ).length;
    }

Executa com bun run 01-Processos-e-Equipas/exemplos/02-fluxo.ts e vês:

    Tarefas entregues: 16
    Lead time médio: 22.25 dias
    Cycle time médio: 5.75 dias
    Período: 53 dias
    Throughput: 0.302 tarefas por dia
    WIP médio medido: 1.736 tarefas
    Lei de Little (throughput × cycle time): 1.736

O lead time médio (22 dias) é quase quatro vezes o cycle time (6 dias): cada história passou mais tempo à espera no backlog do que a ser feita. Os testes ao lado verificam as métricas e a previsão. Corre bun test 01-Processos-e-Equipas/exemplos (cortei as linhas de cada teste):

    bun test v1.5.0 (9749a871a)
    ...
     6 pass
     0 fail
     6 expect() calls
    Ran 6 tests across 1 file. [134.00ms]

### Caso real: FBI Virtual Case File (2000 a 2005)

Em 2000, o FBI lançou o programa Trilogy para modernizar a informática. Uma das partes era o Virtual Case File, que devia substituir o sistema de gestão de processos de investigação. O contrato de software foi entregue à SAIC em junho de 2001. Depois do 11 de Setembro, em dezembro de 2001, o âmbito mudou de uma interface web sobre o sistema antigo para a substituição completa de todas as aplicações, e o prazo foi antecipado para dezembro de 2003. Seguiram-se mudanças constantes de especificação, cinco responsáveis diferentes pelo projeto, equipas que competiam entre si e um código que chegou a ter mais de 700 000 linhas. A versão entregue em dezembro de 2003 foi considerada inadequada, e o projeto foi abandonado em abril de 2005, depois de custar perto de 170 milhões de dólares. A lição: um plano grande, com requisitos instáveis e uma única entrega no fim, esconde os problemas até ser tarde demais. O sucessor, o Sentinel, adotou métodos ágeis e entrou em uso em toda a agência a 1 de julho de 2012.

## Resumo

| Conceito ou prática | Para que serve | Exemplo |
|---|---|---|
| Cascata e V | Fases sequenciais, cada uma fechada | Requisitos, design, código, testes |
| Manifesto Ágil | 4 valores e 12 princípios | Software que funciona mais do que documentação exaustiva |
| Scrum | Sprints com 3 responsabilidades, 5 eventos e 3 artefactos | Sprint Goal: renovar pelo site |
| Kanban | Fluxo visível com limites de WIP | Máximo de 3 tarefas em curso |
| XP | Práticas técnicas levadas ao extremo | Pares, TDD, integração contínua |
| Lei de Brooks | Mais pessoas, muitos mais canais | 10 pessoas, 45 canais |
| Velocidade | Planear o próximo sprint | 18,5 pontos por sprint |
| Lei de Little | Ligar WIP, throughput e cycle time | WIP = throughput × cycle time |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| Achar que Royce defendeu a cascata | Só se conhece o diagrama | Lê o que o artigo propõe: iterar e envolver o cliente |
| Fazer uma cascata em sprints de duas semanas | Requisitos num sprint, código noutro, testes noutro | Cada sprint entrega um incremento testado |
| Usar a velocidade como meta ou para comparar equipas | Parece um número de produtividade | Usa-a só para a equipa planear |
| Dar uma estimativa como um número exato | Pressão para prometer uma data | Dá um intervalo e atualiza-o |
| Começar tarefas novas para não ficar parado | Parece produtivo | Respeita o limite de WIP e ajuda a acabar o que está a meio |
| Pôr mais pessoas num projeto atrasado | Parece que acelera | Reduz o âmbito ou o prazo; a lei de Brooks explica porquê |

## Exercícios

**PRATICAR:** faz os exercícios 5 a 8 no módulo 15 e confere as soluções no módulo 17.

## Fontes e leituras

- [Manifesto para o Desenvolvimento Ágil de Software](https://agilemanifesto.org/iso/ptpt/manifesto.html)
- [Princípios do Manifesto Ágil](https://agilemanifesto.org/iso/ptpt/principles.html)
- [História do Manifesto Ágil (em inglês)](https://agilemanifesto.org/history.html)
- [The Scrum Guide, versão de 2020](https://scrumguides.org/scrum-guide.html)
- [Waterfall model (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Waterfall_model)
- [V-model (Wikipédia em inglês)](https://en.wikipedia.org/wiki/V-model_%28software_development%29)
- [Spiral model (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Spiral_model)
- [Kanban (development) (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Kanban_%28development%29)
- [Extreme programming (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Extreme_programming)
- [Lean software development (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Lean_software_development)
- [Brooks's law (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Brooks%27s_law)
- [Planning poker (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Planning_poker)
- [Cone of uncertainty (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Cone_of_uncertainty)
- [Little's law (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Little%27s_law)
- [Virtual Case File (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Virtual_Case_File)
