# 17 Soluções e critérios

Soluções dos 60 exercícios do módulo 15, pela mesma ordem e com a mesma numeração. Todo o código foi executado com o Bun 1.5.0 no Windows, e as saídas mostradas são as reais. Há quase sempre mais de uma solução certa: compara a ideia, não as linhas. Os critérios no fim de cada solução dizem o que tem de estar certo.

## Módulo 00 · Introdução, ferramentas e o projeto Biblioteca

### Exercício 1

Uma resposta-modelo:

| Situação | Resposta | Porquê |
|---|---|---|
| 1. Renomear fotografias | Basta programar | Usa-o uma pessoa, uma vez; se falhar, corre-se outra vez |
| 2. Biblioteca municipal | Engenharia | Dez anos de mudanças, uma equipa que muda e dados de pessoas |
| 3. Protótipo para amanhã | Basta programar | Vai ser deitado fora; o risco é baixo, desde que ninguém o ponha em produção |
| 4. Marcação de consultas | Engenharia | Muitos utilizadores, dados de saúde, disponibilidade e segurança |
| 5. Folha de cálculo pessoal | Basta programar | Uma pessoa, pouca escala, erros com pouco impacto |
| 6. Bomba de insulina | Engenharia, com o rigor mais alto | Um defeito pode matar; há normas e certificação |

**Critérios:** a justificação usa pelo menos uma das dimensões (tempo, pessoas, escala, risco) e reconhece que o protótipo deixa de ser «só programar» se acabar por ir para produção.

### Exercício 2

| Problema | Área do SWEBOK | Módulo |
|---|---|---|
| 1. Faz o que pediu, não o que precisava | Requisitos | 02 |
| 2. Uma alteração partiu três ecrãs | Testes (e Manutenção) | 07, 08 e 09 |
| 3. Que versão está em produção? | Gestão de configuração | 10 e 11 |
| 4. Passwords em texto simples | Segurança | 13 |
| 5. O servidor parou de noite | Operações | 13 |
| 6. Custa o dobro do previsto | Gestão da engenharia de software e Economia | 01 |

**Critérios:** as seis áreas certas; no problema 2 aceita-se Testes, Qualidade ou Manutenção, desde que se explique que faltaram testes automáticos.

### Exercício 3

A ideia é a mesma do exemplo 02: converter a data em milissegundos em UTC, somar os dias e voltar a texto com `toISOString`, que também está em UTC. O último teste compara a função com os dados reais e encontra o empréstimo renovado.

    const MS_POR_DIA = 24 * 60 * 60 * 1000;

    export function dataLimite(dataEmprestimo: string, dias = 14): string {
      const inicio = Date.parse(`${dataEmprestimo}T00:00:00Z`);
      return new Date(inicio + dias * MS_POR_DIA).toISOString().slice(0, 10);
    }

Os testes:

    import { describe, expect, test } from "bun:test";
    import { carregarBiblioteca } from "../../00-Introducao/exemplos/biblioteca.ts";
    import { dataLimite } from "./ex03.ts";

    describe("dataLimite", () => {
      test("soma 14 dias dentro do mesmo mês", () => {
        expect(dataLimite("2026-12-05")).toBe("2026-12-19");
      });

      test("passa para o mês seguinte", () => {
        expect(dataLimite("2026-10-20")).toBe("2026-11-03");
      });

      test("passa para o ano seguinte", () => {
        expect(dataLimite("2026-12-20")).toBe("2027-01-03");
      });

      test("conta o 29 de fevereiro dos anos bissextos", () => {
        expect(dataLimite("2028-02-20")).toBe("2028-03-05");
        expect(dataLimite("2027-02-20")).toBe("2027-03-06");
      });

      test("bate certo com os dados, exceto nos empréstimos renovados", () => {
        const { emprestimos } = carregarBiblioteca();
        const diferentes = emprestimos
          .filter((e) => dataLimite(e.dataEmprestimo) !== e.dataLimite)
          .map((e) => `${e.id} (${e.renovacoes} renovação)`);
        expect(diferentes).toEqual(["P04 (1 renovação)"]);
      });
    });

Com bun test treino/ex03:

    treino\ex03\ex03.test.ts:
    (pass) dataLimite > soma 14 dias dentro do mesmo mês [0.62ms]
    (pass) dataLimite > passa para o mês seguinte [0.11ms]
    (pass) dataLimite > passa para o ano seguinte [0.06ms]
    (pass) dataLimite > conta o 29 de fevereiro dos anos bissextos [0.07ms]
    (pass) dataLimite > bate certo com os dados, exceto nos empréstimos renovados [1.32ms]

     5 pass
     0 fail
     6 expect() calls

**Critérios:** a função trabalha em UTC (com new Date("2026-12-05") e getDate em hora local, o resultado pode mudar com o fuso horário); os cinco casos passam; a comparação com os dados encontra só o P04.

### Exercício 4

A função junta três regras: o fim do atraso é a devolução ou, se ainda não houve, hoje; a taxa depende do tipo de leitor; o resultado nunca passa do máximo. Os números vêm todos de `REGRAS`, por isso uma mudança de regra faz-se num só sítio.

    import {
      carregarBiblioteca,
      REGRAS,
      type Emprestimo,
      type TipoDeLeitor,
    } from "../../00-Introducao/exemplos/biblioteca.ts";
    import { diasDeAtraso } from "../../00-Introducao/exemplos/02-atraso.ts";

    export function multaCent(
      emprestimo: Emprestimo,
      tipo: TipoDeLeitor,
      hoje: string,
    ): number {
      const fim = emprestimo.dataDevolucao ?? hoje;
      const dias = diasDeAtraso(emprestimo.dataLimite, fim);
      const multa = dias * REGRAS.multaPorDiaCent[tipo];
      return Math.min(multa, REGRAS.multaMaximaCent);
    }

    function euros(cent: number): string {
      return `${(cent / 100).toFixed(2).replace(".", ",")} €`;
    }

    if (import.meta.main) {
      const biblioteca = carregarBiblioteca();
      const hoje = biblioteca.dataDeReferencia;
      for (const emprestimo of biblioteca.emprestimos) {
        const leitor = biblioteca.leitores.find(
          (l) => l.id === emprestimo.leitorId,
        );
        if (!leitor) continue;
        const multa = multaCent(emprestimo, leitor.tipo, hoje);
        if (multa > 0) {
          const estado = emprestimo.dataDevolucao ? "devolvido" : "ativo";
          console.log(
            `${emprestimo.id} ${leitor.nome} (${estado}): ${euros(multa)}`,
          );
        }
      }
    }

Os testes, com uma função auxiliar que constrói o empréstimo:

    import { describe, expect, test } from "bun:test";
    import type { TipoDeLeitor } from "../../00-Introducao/exemplos/biblioteca.ts";
    import { multaCent } from "./ex04.ts";

    const HOJE = "2026-12-15";

    // Multa de um empréstimo de teste com a data-limite e a devolução dadas.
    function multa(limite: string, devolucao: string | null, tipo: TipoDeLeitor) {
      const emprestimo = {
        id: "T01",
        exemplarId: "E01",
        leitorId: 1,
        dataEmprestimo: "2026-11-01",
        dataLimite: limite,
        dataDevolucao: devolucao,
        renovacoes: 0,
      };
      return multaCent(emprestimo, tipo, HOJE);
    }

    describe("multaCent", () => {
      test("sem atraso não há multa", () => {
        expect(multa("2026-11-15", "2026-11-15", "adulto")).toBe(0);
      });

      test("20 cêntimos por dia para adultos e estudantes", () => {
        expect(multa("2026-11-03", "2026-11-10", "estudante")).toBe(140);
      });

      test("10 cêntimos por dia para leitores infantis", () => {
        expect(multa("2026-11-03", "2026-11-10", "infantil")).toBe(70);
      });

      test("nunca passa de 5,00 €", () => {
        expect(multa("2026-10-15", "2026-12-01", "adulto")).toBe(500);
      });

      test("um empréstimo ativo conta até hoje", () => {
        expect(multa("2026-12-08", null, "estudante")).toBe(140);
      });
    });

Com bun run treino/ex04/ex04.ts:

    P02 Bruno Costa (devolvido): 1,40 €
    P04 Eva Rodrigues (ativo): 1,40 €
    P05 Carla Mendes (devolvido): 0,60 €
    P08 Gabriela Lopes (devolvido): 5,00 €

E bun test treino/ex04 dá 5 pass, 0 fail.

**Critérios:** usa `REGRAS` e `diasDeAtraso` em vez de números soltos; trata o empréstimo ativo com `??` (ou equivalente); aplica o máximo de 500 cêntimos; mostra os valores em euros com vírgula; os cinco testes passam.

## Módulo 01 · Processos, ciclos de vida e equipas

### Exercício 5

O critério é o tipo de incerteza: requisitos estáveis e regulados pedem fases verificáveis; requisitos desconhecidos pedem ciclos curtos; trabalho que chega a qualquer hora pede fluxo; risco técnico pede protótipos primeiro.

| Projeto | Modelo | Porquê |
|---|---|---|
| Bomba de insulina | V (ou cascata com o V) | Requisitos fixos e uma certificação que exige provar que cada requisito foi testado, nível a nível |
| Aplicação móvel | Iterativo e incremental com Scrum | Só se descobre o que os leitores querem entregando cedo e ouvindo-os em cada Sprint Review |
| Pedidos de suporte | Kanban | O trabalho chega continuamente e não cabe num sprint planeado; limites de WIP e métricas de fluxo bastam |
| Catálogo nacional | Espiral | O maior risco é técnico; a primeira volta é um protótipo que prova se a tecnologia serve |

**Critérios:** cada escolha justificada pela incerteza ou pelo risco do projeto, não por gosto; reconhecer que um projeto regulado também pode entregar por incrementos.

### Exercício 6

Cada ponto contraria uma regra explícita do Scrum Guide de 2020:

| Situação | O que diz o guia | Correção |
|---|---|---|
| Sprints de seis semanas | Um sprint dura um mês ou menos | Sprints de duas a quatro semanas |
| Daily de 45 minutos a relatar ao chefe | A Daily Scrum é um evento de 15 minutos dos Developers, para inspecionar o progresso rumo ao Sprint Goal | 15 minutos, entre Developers, a ajustar o plano do dia |
| O diretor troca tarefas a meio | Durante o sprint não se fazem mudanças que ponham em risco o Sprint Goal, e o Product Backlog é ordenado pelo Product Owner | O diretor fala com o Product Owner; se o Sprint Goal ficar obsoleto, só o Product Owner pode cancelar o sprint |
| Sem definição de feito | Um trabalho só faz parte do incremento se cumprir a Definition of Done | Escrever a Definition of Done (testes, revisão, bun check, bun lint) |
| O Scrum Master distribui tarefas | Os Developers são autogeridos: decidem quem faz o quê, quando e como | O Scrum Master ajuda a equipa a auto-organizar-se, não atribui trabalho |
| Retrospetiva saltada | É um dos cinco eventos e é onde a equipa melhora | Manter a retrospetiva, mais curta se for preciso |
| 14 pessoas | A equipa tem normalmente dez pessoas ou menos | Dividir em duas equipas com o mesmo Product Goal |

**Critérios:** os sete problemas encontrados, cada um ligado a uma regra do guia; a correção do terceiro ponto passa pelo Product Owner.

### Exercício 7

Pela lei de Little, WIP = throughput × cycle time, por isso cycle time = WIP / throughput = 12 / 3 = 4 semanas. Para 2 semanas com o mesmo throughput, WIP = 3 × 2 = 6 tarefas. O ficheiro `little.ts`:

    // Lei de Little: WIP = throughput × cycle time.
    export const cycleTimeEsperado = (wip: number, throughput: number) =>
      wip / throughput;

    export const limiteDeWip = (throughput: number, cycleTimeAlvo: number) =>
      Math.floor(throughput * cycleTimeAlvo);

    if (import.meta.main) {
      console.log(`Cycle time atual: ${cycleTimeEsperado(12, 3)} semanas`);
      console.log(`Limite de WIP para 2 semanas: ${limiteDeWip(3, 2)} tarefas`);
    }

E o `little.test.ts`:

    import { expect, test } from "bun:test";
    import { cycleTimeEsperado, limiteDeWip } from "./little.ts";

    test("12 tarefas em curso a 3 por semana demoram 4 semanas", () => {
      expect(cycleTimeEsperado(12, 3)).toBe(4);
    });

    test("para 2 semanas a 3 por semana, o limite é 6", () => {
      expect(limiteDeWip(3, 2)).toBe(6);
    });

    test("o limite arredonda para baixo, para não passar do alvo", () => {
      expect(limiteDeWip(2.5, 3)).toBe(7);
    });

Com bun run little.ts:

    Cycle time atual: 4 semanas
    Limite de WIP para 2 semanas: 6 tarefas

Com bun test little.test.ts:

    bun test v1.5.0 (9749a871a)

    little.test.ts:
    (pass) 12 tarefas em curso a 3 por semana demoram 4 semanas [0.14ms]
    (pass) para 2 semanas a 3 por semana, o limite é 6 [0.13ms]
    (pass) o limite arredonda para baixo, para não passar do alvo [0.03ms]

     3 pass
     0 fail
     3 expect() calls
    Ran 3 tests across 1 file. [32.00ms]

**Critérios:** 4 semanas e 6 tarefas; as funções aplicam a lei de Little; o limite arredonda para baixo; os testes passam.

### Exercício 8

Cada simulação é um futuro possível, construído com semanas reais do passado. Contar em quantas simulações a equipa acaba em 4, 5, 6 semanas dá uma distribuição, e os percentis dão a resposta com um grau de confiança. O ficheiro `montecarlo.ts`:

    // Previsão por simulação de Monte Carlo a partir do throughput semanal.

    // Gerador pseudoaleatório com semente (mulberry32): a mesma semente dá
    // sempre a mesma sequência, por isso o resultado é reproduzível.
    export function gerador(semente: number): () => number {
      let a = semente >>> 0;
      return () => {
        a = (a + 0x6d2b79f5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    // Quantas semanas demora a entregar `tarefas`, sorteando cada semana
    // um throughput do histórico.
    export function simularSemanas(
      historico: readonly number[],
      tarefas: number,
      aleatorio: () => number,
    ): number {
      let feitas = 0;
      let semanas = 0;
      while (feitas < tarefas) {
        const i = Math.floor(aleatorio() * historico.length);
        feitas += historico[i] ?? 0;
        semanas++;
      }
      return semanas;
    }

    export function percentil(valores: readonly number[], p: number): number {
      const ordenados = [...valores].sort((a, b) => a - b);
      const i = Math.ceil((p / 100) * ordenados.length) - 1;
      return ordenados[Math.max(0, i)] ?? Number.NaN;
    }

    if (import.meta.main) {
      const historico = [3, 5, 2, 4, 4, 6, 3, 5];
      const aleatorio = gerador(2026);
      const resultados = Array.from({ length: 10_000 }, () =>
        simularSemanas(historico, 20, aleatorio),
      );
      const contagem = new Map<number, number>();
      for (const s of resultados) contagem.set(s, (contagem.get(s) ?? 0) + 1);
      for (const [semanas, vezes] of [...contagem].sort((a, b) => a[0] - b[0])) {
        console.log(`${semanas} semanas: ${vezes} em 10 000`);
      }
      console.log(`50% de confiança: ${percentil(resultados, 50)} semanas`);
      console.log(`85% de confiança: ${percentil(resultados, 85)} semanas`);
    }

E o `montecarlo.test.ts`:

    import { expect, test } from "bun:test";
    import { gerador, percentil, simularSemanas } from "./montecarlo.ts";

    test("a mesma semente dá a mesma sequência", () => {
      const a = gerador(7);
      const b = gerador(7);
      expect([a(), a(), a()]).toEqual([b(), b(), b()]);
    });

    test("com throughput constante, a simulação é exata", () => {
      expect(simularSemanas([4], 20, gerador(1))).toBe(5);
      expect(simularSemanas([4], 21, gerador(1))).toBe(6);
    });

    test("o percentil 85 de 1 a 20 é 17", () => {
      const valores = Array.from({ length: 20 }, (_, i) => i + 1);
      expect(percentil(valores, 85)).toBe(17);
    });

Com bun run montecarlo.ts:

    4 semanas: 744 em 10 000
    5 semanas: 4894 em 10 000
    6 semanas: 3696 em 10 000
    7 semanas: 630 em 10 000
    8 semanas: 35 em 10 000
    9 semanas: 1 em 10 000
    50% de confiança: 5 semanas
    85% de confiança: 6 semanas

Com bun test montecarlo.test.ts:

    bun test v1.5.0 (9749a871a)

    montecarlo.test.ts:
    (pass) a mesma semente dá a mesma sequência [0.51ms]
    (pass) com throughput constante, a simulação é exata [0.17ms]
    (pass) o percentil 85 de 1 a 20 é 17 [0.57ms]

     3 pass
     0 fail
     4 expect() calls
    Ran 3 tests across 1 file. [32.00ms]

A resposta para o cliente é «com 85% de confiança, em 6 semanas ou menos», e não «em 5 semanas», que só acontece em metade dos futuros simulados.

**Critérios:** o gerador tem semente e o resultado repete-se; cada semana sorteia um valor do histórico; os percentis calculam-se sobre os resultados ordenados; a resposta é dada com um grau de confiança; os testes passam.

## Módulo 02 · Requisitos e histórias de utilizador

### Exercício 9

Os funcionais dizem o que o sistema faz; os não funcionais, quão bem. Um não funcional só está bem escrito quando se sabe como o testar.

| Nº | Tipo | Versão mensurável (para os não funcionais) |
|---|---|---|
| 1 | Funcional | Já é verificável como está |
| 2 | Não funcional (desempenho) | 95% das pesquisas no catálogo respondem em menos de 300 ms com 50 utilizadores ao mesmo tempo, medido com um teste de carga |
| 3 | Funcional | Já é verificável como está |
| 4 | Não funcional (disponibilidade) | Disponível 99,5% do tempo em cada mês, fora das janelas de manutenção anunciadas com 48 horas de antecedência |
| 5 | Não funcional (segurança e privacidade) | Os emails dos leitores só são visíveis para bibliotecários autenticados; as passwords guardam-se com argon2id; cada acesso a dados pessoais fica registado |
| 6 | Funcional | Já é verificável como está |
| 7 | Não funcional (usabilidade) | Um bibliotecário novo regista uma devolução sem ajuda em menos de 30 segundos, em 9 de cada 10 tentativas, num teste com cinco bibliotecários |

**Critérios:** os três funcionais (1, 3 e 6) e os quatro não funcionais bem identificados; cada versão mensurável tem um número, a condição em que se mede e uma forma de verificar.

### Exercício 10

Uma resposta-modelo (há outras certas):

    H09 · Reservar um livro
    Como leitor,
    quero reservar um livro que está todo emprestado,
    para o levantar assim que um exemplar for devolvido.

A lista INVEST: independente (usa os empréstimos que já existem), negociável (o texto do aviso ainda se combina), valiosa (o leitor não tem de ir perguntar ao balcão), estimável, pequena (cabe num sprint se os avisos ficarem noutra história) e testável (pelos cenários).

    Funcionalidade: Reservar um livro

      Cenário: reserva de um livro sem exemplares disponíveis
        Dado que o único exemplar de A Cidade e as Serras está emprestado
        E que a Carla e a Ana já o reservaram
        Quando o Filipe reserva A Cidade e as Serras a 2026-12-15
        Então o Filipe fica em terceiro lugar na fila

      Cenário: o leitor já tem uma reserva do mesmo livro
        Dado que a Eva reservou Bichos a 2026-12-10
        Quando a Eva reserva Bichos outra vez
        Então a reserva é recusada com «já tens uma reserva deste livro»

      Cenário: há um exemplar disponível
        Dado que o exemplar E03 de Os Maias está disponível
        Quando a Ana reserva Os Maias
        Então a reserva é recusada com «há um exemplar disponível para requisitar»

      Cenário: leitor bloqueado
        Dado que a Gabriela tem 5,00 € de multas por pagar
        Quando a Gabriela reserva A Cidade e as Serras
        Então a reserva é recusada com «tens multas por pagar»

      Cenário: devolução com fila de reservas
        Dado que a Carla é a primeira da fila de A Cidade e as Serras
        Quando o Filipe devolve o exemplar E05 a 2026-12-15
        Então o E05 fica reservado para a Carla até 2026-12-18
        E a Carla recebe um aviso

**Critérios:** a história tem papel, objetivo e benefício; a verificação INVEST é feita letra a letra; os cenários usam dados concretos e as palavras-chave em português; há pelo menos um caso de recusa e um caso-limite (a reserva repetida ou o prazo de 3 dias).

### Exercício 11

Primeiro escolhe-se o que torna a versão inútil se faltar, até 18 pontos; depois enche-se o resto da capacidade, deixando margem; o que não cabe fica escrito como Won't.

| Grupo | Pedidos | Pontos | Porquê |
|---|---|---|---|
| Must | A, G, I | 13 | A renovação é o objetivo da versão; a acessibilidade e o RGPD são obrigações que não se adiam |
| Should | B, E | 8 | Importantes, mas hoje há alternativa: o leitor vê a data no talão, e o tutor acompanha ao balcão |
| Could | H, F | 5 | Úteis, mas raros ou só para a direção |
| Won't (desta vez) | C, D | 29 | Não cabem: só a aplicação móvel ocupa mais de dois terços da capacidade |

Planeados: 26 de 30 pontos, com 4 de margem. Se o sprint correr mal, caem primeiro os Could e depois os Should, e os Must continuam a caber.

**Critérios:** os Must somam 18 pontos ou menos; o total planeado não passa de 30; o Won't está escrito; cada escolha tem uma justificação ligada ao valor ou a uma obrigação.

### Exercício 12

Cada critério vira uma verificação na função, pela ordem em que o bibliotecário as faria, e um teste com o mesmo identificador. As multas calculam-se a partir dos empréstimos devolvidos, com o limite por empréstimo, e descontam-se os pagamentos. O ficheiro `requisitar.ts`:

    import { diasDeAtraso } from "../../00-Introducao/exemplos/02-atraso.ts";
    import {
      type Biblioteca,
      REGRAS,
    } from "../../00-Introducao/exemplos/biblioteca.ts";

    export type Decisao = { ok: true } | { ok: false; motivo: string };

    // Multas por pagar: as dos empréstimos devolvidos, menos os pagamentos.
    export function multasPorPagarCent(b: Biblioteca, leitorId: number): number {
      const leitor = b.leitores.find((l) => l.id === leitorId);
      if (leitor === undefined) return 0;
      let total = 0;
      for (const e of b.emprestimos) {
        if (e.leitorId !== leitorId || e.dataDevolucao === null) continue;
        const dias = diasDeAtraso(e.dataLimite, e.dataDevolucao);
        const multa = dias * REGRAS.multaPorDiaCent[leitor.tipo];
        total += Math.min(multa, REGRAS.multaMaximaCent);
      }
      const pago = b.pagamentos
        .filter((p) => p.leitorId === leitorId)
        .reduce((soma, p) => soma + p.valorCent, 0);
      return total - pago;
    }

    export function podeRequisitar(
      b: Biblioteca,
      leitorId: number,
      exemplarId: string,
      hoje: string,
    ): Decisao {
      const leitor = b.leitores.find((l) => l.id === leitorId);
      if (leitor === undefined) return { ok: false, motivo: "leitor inexistente" };
      const exemplar = b.exemplares.find((x) => x.id === exemplarId);
      if (exemplar?.estado !== "disponivel") {
        return { ok: false, motivo: "exemplar não disponível" };
      }
      const ativos = b.emprestimos.filter(
        (e) => e.leitorId === leitorId && e.dataDevolucao === null,
      );
      if (ativos.some((e) => diasDeAtraso(e.dataLimite, hoje) > 0)) {
        return { ok: false, motivo: "tem um empréstimo em atraso" };
      }
      if (multasPorPagarCent(b, leitorId) >= REGRAS.bloqueioMultasCent) {
        return { ok: false, motivo: "tem multas por pagar" };
      }
      if (ativos.length >= REGRAS.limiteDeEmprestimos[leitor.tipo]) {
        return { ok: false, motivo: "atingiu o limite de empréstimos" };
      }
      return { ok: true };
    }

E o `requisitar.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { carregarBiblioteca } from "../../00-Introducao/exemplos/biblioteca.ts";
    import { multasPorPagarCent, podeRequisitar } from "./requisitar.ts";

    const HOJE = "2026-12-15";

    describe("H03 · requisitar um exemplar", () => {
      test("CA1 · leitor sem impedimentos e exemplar disponível: aceite", () => {
        const b = carregarBiblioteca();
        expect(podeRequisitar(b, 1, "E02", HOJE)).toEqual({ ok: true });
      });

      test("CA2 · com um empréstimo em atraso: recusado", () => {
        const b = carregarBiblioteca();
        expect(podeRequisitar(b, 5, "E02", HOJE)).toEqual({
          ok: false,
          motivo: "tem um empréstimo em atraso",
        });
      });

      test("CA3 · com 2,00 € ou mais de multas por pagar: recusado", () => {
        const b = carregarBiblioteca();
        expect(multasPorPagarCent(b, 7)).toBe(500);
        expect(podeRequisitar(b, 7, "E02", HOJE)).toEqual({
          ok: false,
          motivo: "tem multas por pagar",
        });
      });

      test("CA4 · com multas abaixo de 2,00 €: aceite", () => {
        const b = carregarBiblioteca();
        expect(multasPorPagarCent(b, 3)).toBe(60);
        expect(podeRequisitar(b, 3, "E02", HOJE)).toEqual({ ok: true });
      });

      test("CA5 · exemplar em reparação: recusado", () => {
        const b = carregarBiblioteca();
        expect(podeRequisitar(b, 1, "E07", HOJE)).toEqual({
          ok: false,
          motivo: "exemplar não disponível",
        });
      });

      test("CA6 · leitor infantil com 3 empréstimos ativos: recusado", () => {
        const b = carregarBiblioteca();
        for (const exemplarId of ["E03", "E04", "E10"]) {
          b.emprestimos.push({
            id: `X-${exemplarId}`,
            exemplarId,
            leitorId: 4,
            dataEmprestimo: "2026-12-10",
            dataLimite: "2026-12-24",
            dataDevolucao: null,
            renovacoes: 0,
          });
        }
        expect(podeRequisitar(b, 4, "E14", HOJE)).toEqual({
          ok: false,
          motivo: "atingiu o limite de empréstimos",
        });
      });
    });

Com bun test requisitar.test.ts:

    bun test v1.5.0 (9749a871a)

    requisitar.test.ts:
    (pass) H03 · requisitar um exemplar > CA1 · leitor sem impedimentos e exemplar disponível: aceite [0.59ms]
    (pass) H03 · requisitar um exemplar > CA2 · com um empréstimo em atraso: recusado [0.05ms]
    (pass) H03 · requisitar um exemplar > CA3 · com 2,00 € ou mais de multas por pagar: recusado [0.04ms]
    (pass) H03 · requisitar um exemplar > CA4 · com multas abaixo de 2,00 €: aceite [0.69ms]
    (pass) H03 · requisitar um exemplar > CA5 · exemplar em reparação: recusado [0.06ms]
    (pass) H03 · requisitar um exemplar > CA6 · leitor infantil com 3 empréstimos ativos: recusado [0.15ms]

     6 pass
     0 fail
     8 expect() calls
    Ran 6 tests across 1 file. [33.00ms]

O CA6 acrescenta os empréstimos a uma cópia dos dados: cada chamada a `carregarBiblioteca()` devolve uma cópia nova, por isso os testes não se afetam uns aos outros.

**Critérios:** os seis critérios têm um teste cada, com o identificador no nome; a multa respeita o máximo de 500 cêntimos e desconta os pagamentos (a Gabriela tem 500, a Carla 60, o Bruno 0); o limite depende do tipo de leitor; a data de hoje entra como parâmetro; os testes passam.

## Módulo 03 · Modelação e design do domínio

### Exercício 13

O texto confunde livro com exemplar (L03 é um livro, E05 é um exemplar) e chama «requisitar outra vez» à renovação. Uma versão com a linguagem ubíqua:

    A Carla reservou o livro A Cidade e as Serras (L03), porque o único
    exemplar, o E05, está emprestado ao Filipe. O Filipe só poderia renovar
    o empréstimo (nova data-limite: 29 de dezembro) se não houvesse reservas
    para o livro; como há, não pode. Quando o E05 for devolvido, fica
    reservado 3 dias para a Carla, a primeira da fila.

| Conceito | Classificação | Porquê |
|---|---|---|
| Leitor | Entidade | Tem identidade (o número de leitor) que se mantém se mudar de email |
| Exemplar | Entidade | O E05 é aquela cópia física, mesmo que mude de estado |
| Empréstimo | Entidade | O P06 tem identidade e um ciclo de vida (ativo, devolvido) |
| Valor de uma multa | Objeto de valor | 140 cêntimos são iguais a quaisquer outros 140 cêntimos |
| Intervalo de datas | Objeto de valor | Define-se só pelas duas datas e não muda: um intervalo novo substitui-o |
| Endereço de email | Objeto de valor | Dois emails com o mesmo texto são o mesmo email |

**Critérios:** livro e exemplar no sítio certo; «renovar» em vez de «requisitar outra vez»; a regra das reservas aplicada; as três entidades e os três objetos de valor bem classificados.

### Exercício 14

    stateDiagram-v2
        [*] --> na_fila: reservar
        na_fila --> a_aguardar: exemplarDevolvido
        na_fila --> cancelada: cancelar
        a_aguardar --> levantada: levantar
        a_aguardar --> expirada: prazoPassou
        a_aguardar --> cancelada: cancelar
        levantada --> [*]
        expirada --> [*]
        cancelada --> [*]

| Estado | Evento | Novo estado |
|---|---|---|
| na_fila | exemplarDevolvido (e é o primeiro da fila) | a_aguardar, guardado 3 dias |
| na_fila | cancelar | cancelada |
| a_aguardar | levantar (dentro do prazo) | levantada |
| a_aguardar | prazoPassou | expirada (o exemplar passa ao seguinte) |
| a_aguardar | cancelar | cancelada (o exemplar passa ao seguinte) |

Ficam proibidas, entre outras: na_fila para levantada (não há exemplar para levantar), qualquer saída de levantada, expirada ou cancelada (são estados finais; quem quiser outra vez o livro faz uma reserva nova) e a_aguardar para na_fila (o leitor perderia o lugar sem regra que o diga).

**Critérios:** estado inicial e três estados finais; as cinco transições com o evento escrito; a condição «é o primeiro da fila» e o prazo de 3 dias indicados; pelo menos duas transições proibidas justificadas.

### Exercício 15

Um tipo de marca sobre `number` transforma os cêntimos num objeto de valor: só o construtor cria um `Cent`, e por isso só ele precisa de validar. O ficheiro `cent.ts`:

    // Dinheiro como objeto de valor: cêntimos inteiros com marca própria.
    declare const marca: unique symbol;
    export type Cent = number & { readonly [marca]: "Cent" };

    export function cent(n: number): Cent {
      if (!Number.isInteger(n) || n < 0) {
        throw new Error(`valor em cêntimos inválido: ${n}`);
      }
      return n as Cent;
    }

    export const somar = (a: Cent, b: Cent): Cent => cent(a + b);

    export function formatar(c: Cent): string {
      const euros = Math.floor(c / 100);
      const resto = String(c % 100).padStart(2, "0");
      return `${euros},${resto} €`;
    }

    if (import.meta.main) {
      const multa = somar(cent(140), cent(60));
      console.log(formatar(multa));
      console.log(formatar(cent(5)));
    }

O `cent.test.ts`:

    import { expect, test } from "bun:test";
    import { cent, formatar, somar } from "./cent.ts";

    test("formata cêntimos com vírgula e o símbolo do euro", () => {
      expect(formatar(cent(140))).toBe("1,40 €");
      expect(formatar(cent(5))).toBe("0,05 €");
      expect(formatar(cent(500))).toBe("5,00 €");
    });

    test("somar dois valores dá outro valor", () => {
      expect(somar(cent(140), cent(60))).toBe(cent(200));
    });

    test("recusa valores negativos ou com fração", () => {
      expect(() => cent(-1)).toThrow("inválido");
      expect(() => cent(1.4)).toThrow("inválido");
    });

Com bun run cent.ts:

    2,00 €
    0,05 €

Com bun test cent.test.ts:

    bun test v1.5.0 (9749a871a)

    cent.test.ts:
    (pass) formata cêntimos com vírgula e o símbolo do euro [0.29ms]
    (pass) somar dois valores dá outro valor [0.05ms]
    (pass) recusa valores negativos ou com fração [0.18ms]

     3 pass
     0 fail
     6 expect() calls
    Ran 3 tests across 1 file. [20.00ms]

E o rascunho com `somar(cent(140), 60)`, verificado com bun check --no-follow-imports rascunho.ts:

    rascunho.ts(3,18): error TS2345: Argument of type 'number' is not assignable to parameter of type 'Cent'.
      Type 'number' is not assignable to type '{ readonly [marca]: "Cent"; }'.
    Found 1 error in 1 file, checked 1 file [26.10ms]

**Critérios:** o construtor recusa negativos e frações; `somar` não aceita um `number` simples (o bun check acusa-o); a formatação usa vírgula e dois algarismos de cêntimos; os testes passam.

### Exercício 16

A raiz do agregado é a única dona da lista: o campo privado `#reservas` impede alterações por fora, e `ativas` devolve cópias. Cada método garante as invariantes antes de mudar o estado. O ficheiro `fila.ts`:

    // A fila de reservas de um livro como agregado: todas as alterações passam
    // pela raiz (FilaDeReservas), que garante as invariantes.

    export type EstadoDaReserva =
      | { tipo: "na_fila" }
      | { tipo: "a_aguardar"; exemplarId: string; guardadoAte: string }
      | { tipo: "levantada"; data: string }
      | { tipo: "expirada"; data: string };

    export interface Reserva {
      readonly id: string;
      readonly leitorId: number;
      readonly data: string;
      estado: EstadoDaReserva;
    }

    const DIAS_GUARDADO = 3;

    function somarDias(data: string, dias: number): string {
      const d = new Date(`${data}T00:00:00Z`);
      d.setUTCDate(d.getUTCDate() + dias);
      return d.toISOString().slice(0, 10);
    }

    const ativa = (r: Reserva) =>
      r.estado.tipo === "na_fila" || r.estado.tipo === "a_aguardar";

    export class FilaDeReservas {
      readonly #reservas: Reserva[] = [];

      constructor(readonly livroId: string) {}

      // Invariante 1: um leitor tem no máximo uma reserva ativa deste livro.
      // Invariante 2: a fila está sempre ordenada pela data da reserva.
      reservar(id: string, leitorId: number, data: string): void {
        if (this.#reservas.some((r) => r.leitorId === leitorId && ativa(r))) {
          throw new Error(`o leitor ${leitorId} já tem uma reserva deste livro`);
        }
        this.#reservas.push({ id, leitorId, data, estado: { tipo: "na_fila" } });
        this.#reservas.sort((a, b) => a.data.localeCompare(b.data));
      }

      get ativas(): readonly Reserva[] {
        return this.#reservas
          .filter(ativa)
          .map((r) => ({ ...r, estado: { ...r.estado } }));
      }

      // Invariante 3: só o primeiro da fila fica com o exemplar guardado.
      exemplarDevolvido(exemplarId: string, hoje: string): Reserva | null {
        const primeiro = this.#reservas.find((r) => r.estado.tipo === "na_fila");
        if (primeiro === undefined) return null;
        const guardadoAte = somarDias(hoje, DIAS_GUARDADO);
        primeiro.estado = { tipo: "a_aguardar", exemplarId, guardadoAte };
        return { ...primeiro, estado: { ...primeiro.estado } };
      }

      levantar(leitorId: number, hoje: string): void {
        const r = this.#reservas.find(
          (x) => x.leitorId === leitorId && x.estado.tipo === "a_aguardar",
        );
        if (r?.estado.tipo !== "a_aguardar") {
          throw new Error(`o leitor ${leitorId} não tem um exemplar à espera`);
        }
        if (hoje > r.estado.guardadoAte) {
          throw new Error(`o prazo acabou a ${r.estado.guardadoAte}`);
        }
        r.estado = { tipo: "levantada", data: hoje };
      }

      // As reservas cujo prazo passou expiram e o exemplar passa ao seguinte.
      expirar(hoje: string): Reserva[] {
        const passados: Reserva[] = [];
        for (const r of this.#reservas) {
          if (r.estado.tipo === "a_aguardar" && hoje > r.estado.guardadoAte) {
            const { exemplarId } = r.estado;
            r.estado = { tipo: "expirada", data: hoje };
            const seguinte = this.exemplarDevolvido(exemplarId, hoje);
            if (seguinte !== null) passados.push(seguinte);
          }
        }
        return passados;
      }
    }

    if (import.meta.main) {
      const fila = new FilaDeReservas("L03");
      fila.reservar("R03", 1, "2026-12-11");
      fila.reservar("R01", 3, "2026-12-03");
      const mostrar = (r: Reserva) =>
        `${r.id} leitor ${r.leitorId}: ${JSON.stringify(r.estado)}`;
      console.log("Fila:", fila.ativas.map((r) => r.id).join(", "));
      const guardada = fila.exemplarDevolvido("E05", "2026-12-15");
      if (guardada !== null) console.log(mostrar(guardada));
      for (const r of fila.expirar("2026-12-19")) console.log(mostrar(r));
      console.log("Fila:", fila.ativas.map((r) => r.id).join(", "));
    }

O `fila.test.ts`:

    import { beforeEach, describe, expect, test } from "bun:test";
    import { FilaDeReservas } from "./fila.ts";

    let fila: FilaDeReservas;

    beforeEach(() => {
      // As reservas de A Cidade e as Serras, entradas fora de ordem.
      fila = new FilaDeReservas("L03");
      fila.reservar("R03", 1, "2026-12-11");
      fila.reservar("R01", 3, "2026-12-03");
    });

    describe("fila de reservas de L03", () => {
      test("a fila fica ordenada pela data da reserva", () => {
        expect(fila.ativas.map((r) => r.id)).toEqual(["R01", "R03"]);
      });

      test("um leitor não tem duas reservas ativas do mesmo livro", () => {
        expect(() => fila.reservar("R09", 3, "2026-12-15")).toThrow(
          "já tem uma reserva",
        );
      });

      test("o exemplar devolvido fica guardado 3 dias para o primeiro", () => {
        const r = fila.exemplarDevolvido("E05", "2026-12-15");
        expect(r?.leitorId).toBe(3);
        expect(r?.estado).toEqual({
          tipo: "a_aguardar",
          exemplarId: "E05",
          guardadoAte: "2026-12-18",
        });
      });

      test("levantar dentro do prazo tira a reserva da fila", () => {
        fila.exemplarDevolvido("E05", "2026-12-15");
        fila.levantar(3, "2026-12-18");
        expect(fila.ativas.map((r) => r.id)).toEqual(["R03"]);
      });

      test("levantar depois do prazo é recusado", () => {
        fila.exemplarDevolvido("E05", "2026-12-15");
        expect(() => fila.levantar(3, "2026-12-19")).toThrow("o prazo acabou");
      });

      test("quando o prazo passa, o exemplar vai para o seguinte", () => {
        fila.exemplarDevolvido("E05", "2026-12-15");
        const passados = fila.expirar("2026-12-19");
        expect(passados.map((r) => [r.id, r.estado])).toEqual([
          [
            "R03",
            { tipo: "a_aguardar", exemplarId: "E05", guardadoAte: "2026-12-22" },
          ],
        ]);
        expect(fila.ativas.map((r) => r.id)).toEqual(["R03"]);
      });

      test("as cópias devolvidas não mudam o agregado", () => {
        const copia = fila.ativas[0];
        if (copia) copia.estado = { tipo: "expirada", data: "2026-12-15" };
        expect(fila.ativas[0]?.estado).toEqual({ tipo: "na_fila" });
      });
    });

Com bun run fila.ts:

    Fila: R01, R03
    R01 leitor 3: {"tipo":"a_aguardar","exemplarId":"E05","guardadoAte":"2026-12-18"}
    R03 leitor 1: {"tipo":"a_aguardar","exemplarId":"E05","guardadoAte":"2026-12-22"}
    Fila: R03

Com bun test fila.test.ts:

    bun test v1.5.0 (9749a871a)

    fila.test.ts:
    (pass) fila de reservas de L03 > a fila fica ordenada pela data da reserva [1.10ms]
    (pass) fila de reservas de L03 > um leitor não tem duas reservas ativas do mesmo livro [0.09ms]
    (pass) fila de reservas de L03 > o exemplar devolvido fica guardado 3 dias para o primeiro [0.15ms]
    (pass) fila de reservas de L03 > levantar dentro do prazo tira a reserva da fila [0.09ms]
    (pass) fila de reservas de L03 > levantar depois do prazo é recusado [0.03ms]
    (pass) fila de reservas de L03 > quando o prazo passa, o exemplar vai para o seguinte [0.08ms]
    (pass) fila de reservas de L03 > as cópias devolvidas não mudam o agregado [0.02ms]

     7 pass
     0 fail
     9 expect() calls
    Ran 7 tests across 1 file. [19.00ms]

**Critérios:** as três invariantes garantidas pela classe e testadas; o estado da reserva é uma união discriminada; a fila fica R01, R03 mesmo com as reservas entradas fora de ordem; as datas 2026-12-18 e 2026-12-22 estão certas; ninguém consegue mudar o agregado através das cópias; os testes passam.

## Módulo 04 · Princípios de design

### Exercício 17

| Excerto | Princípio violado | Correção |
|---|---|---|
| a) | DRY: o mesmo conhecimento (20 cêntimos por dia, teto de 500) em dois sítios | Uma função `calcularMulta` que lê `REGRAS`, chamada pelos dois |
| b) | Responsabilidade única e coesão: quatro razões para mudar (regra, email, PDF, base de dados) | O leitor fica com os dados e as regras; avisos, PDF e persistência vão para módulos próprios |
| c) | Lei de Deméter: o código percorre quatro objetos | Pedir a quem sabe, por exemplo `avisos.codigoPostalDoLeitor(reserva.leitorId)`, ou passar só o dado necessário |
| d) | Inversão de dependências: o serviço cria a sua dependência concreta | Uma interface `RepositorioDeReservas` recebida no construtor; o SQLite escolhe-se na raiz de composição |
| e) | Segregação de interfaces e YAGNI: o cliente depende de três métodos que não usa, feitos para um futuro imaginado | Uma interface `ExportadorCsv` com um só método; os outros formatos só quando houver quem os use |

**Critérios:** os cinco princípios identificados; cada correção diz o que muda de sítio e não apenas o nome do princípio.

### Exercício 18

O relógio passa a ser um parâmetro (podia ser também um campo de uma classe, recebido no construtor). As contas fazem-se em dias UTC, e a regra deixa de depender do dia em que corre. O ficheiro `aviso.ts`:

    import type { Emprestimo } from "../../00-Introducao/exemplos/biblioteca.ts";

    export interface Relogio {
      hoje(): string;
    }

    const MS_POR_DIA = 86_400_000;
    const dia = (data: string) => Date.parse(`${data}T00:00:00Z`) / MS_POR_DIA;

    export function avisoDePrazo(e: Emprestimo, relogio: Relogio): string | null {
      if (e.dataDevolucao !== null) return null;
      const faltam = dia(e.dataLimite) - dia(relogio.hoje());
      if (faltam < 0) return `O empréstimo ${e.id} está em atraso`;
      if (faltam === 2) return `O empréstimo ${e.id} termina dentro de 2 dias`;
      return null;
    }

    // O relógio verdadeiro só se cria aqui, na raiz de composição.
    if (import.meta.main) {
      const relogioDoSistema: Relogio = {
        hoje: () => new Date().toISOString().slice(0, 10),
      };
      console.log(`Hoje é ${relogioDoSistema.hoje()}`);
    }

O `aviso.test.ts`:

    import { expect, test } from "bun:test";
    import { carregarBiblioteca } from "../../00-Introducao/exemplos/biblioteca.ts";
    import { avisoDePrazo, type Relogio } from "./aviso.ts";

    const em = (dia: string): Relogio => ({ hoje: () => dia });
    const emprestimo = (id: string) => {
      const e = carregarBiblioteca().emprestimos.find((x) => x.id === id);
      if (e === undefined) throw new Error(`não existe ${id}`);
      return e;
    };

    test("dois dias antes da data-limite há aviso", () => {
      expect(avisoDePrazo(emprestimo("P09"), em("2026-12-22"))).toBe(
        "O empréstimo P09 termina dentro de 2 dias",
      );
    });

    test("noutros dias dentro do prazo não há aviso", () => {
      expect(avisoDePrazo(emprestimo("P09"), em("2026-12-15"))).toBeNull();
      expect(avisoDePrazo(emprestimo("P09"), em("2026-12-24"))).toBeNull();
    });

    test("depois da data-limite o aviso é de atraso", () => {
      expect(avisoDePrazo(emprestimo("P04"), em("2026-12-15"))).toBe(
        "O empréstimo P04 está em atraso",
      );
    });

    test("um empréstimo devolvido não tem aviso", () => {
      expect(avisoDePrazo(emprestimo("P08"), em("2026-12-15"))).toBeNull();
    });

Com bun test aviso.test.ts:

    bun test v1.5.0 (9749a871a)

    aviso.test.ts:
    (pass) dois dias antes da data-limite há aviso [0.48ms]
    (pass) noutros dias dentro do prazo não há aviso [0.08ms]
    (pass) depois da data-limite o aviso é de atraso [0.03ms]
    (pass) um empréstimo devolvido não tem aviso [0.86ms]

     4 pass
     0 fail
     5 expect() calls
    Ran 4 tests across 1 file. [24.00ms]

**Critérios:** nenhuma chamada a `new Date()` dentro da regra (só na raiz de composição); a interface `Relogio` tem um só método; os testes escolhem o dia e passam todos; o empréstimo devolvido não tem aviso.

### Exercício 19

As duas regras puras não leem nada de fora e testam-se com valores simples; a coordenação usa-as e não decide nada sozinha. Como `devolver` devolve um resultado em vez de escrever no ecrã, o balcão, o site e os testes usam-na da mesma maneira. O ficheiro `devolucao.ts`:

    import { diasDeAtraso } from "../../00-Introducao/exemplos/02-atraso.ts";
    import {
      type Biblioteca,
      carregarBiblioteca,
      type EstadoDoExemplar,
      REGRAS,
      type TipoDeLeitor,
    } from "../../00-Introducao/exemplos/biblioteca.ts";

    // Regra pura: a multa de um empréstimo.
    export function calcularMulta(
      tipo: TipoDeLeitor,
      dataLimite: string,
      dataDevolucao: string,
    ): number {
      const dias = diasDeAtraso(dataLimite, dataDevolucao);
      return Math.min(dias * REGRAS.multaPorDiaCent[tipo], REGRAS.multaMaximaCent);
    }

    // Regra pura: para onde vai o exemplar devolvido.
    export const estadoDepoisDaDevolucao = (
      haReservas: boolean,
    ): EstadoDoExemplar => (haReservas ? "reservado" : "disponivel");

    export interface Devolucao {
      emprestimoId: string;
      multaCent: number;
      estadoDoExemplar: EstadoDoExemplar;
    }

    // Coordenação: lê os dados, aplica as regras e regista a devolução.
    // Não escreve no ecrã: quem a chama decide como mostrar o resultado.
    export function devolver(
      b: Biblioteca,
      emprestimoId: string,
      hoje: string,
    ): Devolucao {
      const e = b.emprestimos.find((x) => x.id === emprestimoId);
      if (e === undefined || e.dataDevolucao !== null) {
        throw new Error(`${emprestimoId} não está ativo`);
      }
      const leitor = b.leitores.find((l) => l.id === e.leitorId);
      const exemplar = b.exemplares.find((x) => x.id === e.exemplarId);
      if (leitor === undefined || exemplar === undefined) {
        throw new Error(`${emprestimoId} tem dados incompletos`);
      }
      const haReservas = b.reservas.some((r) => r.livroId === exemplar.livroId);
      e.dataDevolucao = hoje;
      exemplar.estado = estadoDepoisDaDevolucao(haReservas);
      return {
        emprestimoId,
        multaCent: calcularMulta(leitor.tipo, e.dataLimite, hoje),
        estadoDoExemplar: exemplar.estado,
      };
    }

    if (import.meta.main) {
      const b = carregarBiblioteca();
      for (const [id, dia] of [
        ["P04", "2026-12-15"],
        ["P06", "2026-12-15"],
        ["P10", "2026-12-20"],
      ] as const) {
        const d = devolver(b, id, dia);
        console.log(`${id}: multa ${d.multaCent}, exemplar ${d.estadoDoExemplar}`);
      }
    }

O `devolucao.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { carregarBiblioteca } from "../../00-Introducao/exemplos/biblioteca.ts";
    import {
      calcularMulta,
      devolver,
      estadoDepoisDaDevolucao,
    } from "./devolucao.ts";

    describe("regras puras", () => {
      test("adulto: 20 cêntimos por dia, no máximo 500", () => {
        expect(calcularMulta("adulto", "2026-12-09", "2026-12-12")).toBe(60);
        expect(calcularMulta("adulto", "2026-10-15", "2026-12-01")).toBe(500);
      });

      test("infantil: 10 cêntimos por dia", () => {
        expect(calcularMulta("infantil", "2026-12-16", "2026-12-20")).toBe(40);
      });

      test("com reservas o exemplar fica reservado", () => {
        expect(estadoDepoisDaDevolucao(true)).toBe("reservado");
        expect(estadoDepoisDaDevolucao(false)).toBe("disponivel");
      });
    });

    describe("devolver", () => {
      test("a Eva devolve o P04 com 7 dias de atraso", () => {
        expect(devolver(carregarBiblioteca(), "P04", "2026-12-15")).toEqual({
          emprestimoId: "P04",
          multaCent: 140,
          estadoDoExemplar: "disponivel",
        });
      });

      test("o Filipe devolve o P06 e o E05 fica para a fila de L03", () => {
        const b = carregarBiblioteca();
        expect(devolver(b, "P06", "2026-12-15").estadoDoExemplar).toBe("reservado");
        expect(b.exemplares.find((x) => x.id === "E05")?.estado).toBe("reservado");
      });

      test("não se devolve duas vezes", () => {
        expect(() => devolver(carregarBiblioteca(), "P01", "2026-12-15")).toThrow(
          "não está ativo",
        );
      });
    });

Com bun run devolucao.ts:

    P04: multa 140, exemplar disponivel
    P06: multa 0, exemplar reservado
    P10: multa 40, exemplar disponivel

Com bun test devolucao.test.ts:

    bun test v1.5.0 (9749a871a)

    devolucao.test.ts:
    (pass) regras puras > adulto: 20 cêntimos por dia, no máximo 500 [0.19ms]
    (pass) regras puras > infantil: 10 cêntimos por dia [0.02ms]
    (pass) regras puras > com reservas o exemplar fica reservado [0.03ms]
    (pass) devolver > a Eva devolve o P04 com 7 dias de atraso [0.33ms]
    (pass) devolver > o Filipe devolve o P06 e o E05 fica para a fila de L03 [0.07ms]
    (pass) devolver > não se devolve duas vezes [0.11ms]

     6 pass
     0 fail
     9 expect() calls
    Ran 6 tests across 1 file. [21.00ms]

**Critérios:** as regras puras não recebem a biblioteca; `devolver` não escreve no ecrã; as multas são 140, 0 e 40; o E05 fica reservado; os testes passam.

### Exercício 20

Cada ajuste faz uma só coisa e devolve uma política nova, por isso combinam-se livremente e a política base nunca muda. Uma exceção nova (por exemplo, multa a metade para leitores com mais de 65 anos) é mais um ajuste, sem tocar nos outros. O ficheiro `politicas.ts`:

    // Composição: cada leitor tem uma política, e as políticas combinam-se
    // com funções pequenas, em vez de uma subclasse por combinação.
    import {
      REGRAS,
      type TipoDeLeitor,
    } from "../../00-Introducao/exemplos/biblioteca.ts";

    export interface Politica {
      readonly descricao: string;
      readonly limiteDeEmprestimos: number;
      readonly multaPorDiaCent: number;
      readonly multaMaximaCent: number;
    }

    export function politicaBase(tipo: TipoDeLeitor): Politica {
      return {
        descricao: tipo,
        limiteDeEmprestimos: REGRAS.limiteDeEmprestimos[tipo],
        multaPorDiaCent: REGRAS.multaPorDiaCent[tipo],
        multaMaximaCent: REGRAS.multaMaximaCent,
      };
    }

    export type Ajuste = (p: Politica) => Politica;

    export const comIsencaoDeMultas: Ajuste = (p) => ({
      ...p,
      descricao: `${p.descricao}, isento de multas`,
      multaPorDiaCent: 0,
    });

    export const comLimiteAlargado =
      (extra: number): Ajuste =>
      (p) => ({
        ...p,
        descricao: `${p.descricao}, limite +${extra}`,
        limiteDeEmprestimos: p.limiteDeEmprestimos + extra,
      });

    export function compor(base: Politica, ...ajustes: Ajuste[]): Politica {
      return ajustes.reduce((p, ajuste) => ajuste(p), base);
    }

    export function multaCent(p: Politica, diasDeAtraso: number): number {
      return Math.min(diasDeAtraso * p.multaPorDiaCent, p.multaMaximaCent);
    }

    if (import.meta.main) {
      const exemplos = [
        compor(politicaBase("adulto")),
        compor(politicaBase("infantil"), comLimiteAlargado(2)),
        compor(politicaBase("estudante"), comIsencaoDeMultas),
        compor(politicaBase("estudante"), comIsencaoDeMultas, comLimiteAlargado(4)),
      ];
      for (const p of exemplos) {
        console.log(
          `${p.descricao}: limite ${p.limiteDeEmprestimos}, ` +
            `multa de 47 dias ${multaCent(p, 47)}`,
        );
      }
    }

O `politicas.test.ts`:

    import { describe, expect, test } from "bun:test";
    import {
      comIsencaoDeMultas,
      comLimiteAlargado,
      compor,
      multaCent,
      politicaBase,
    } from "./politicas.ts";

    describe("políticas de leitor", () => {
      test("as políticas base seguem as regras da Biblioteca", () => {
        expect(politicaBase("adulto").limiteDeEmprestimos).toBe(5);
        expect(politicaBase("estudante").limiteDeEmprestimos).toBe(8);
        expect(politicaBase("infantil").multaPorDiaCent).toBe(10);
      });

      test("a multa tem o teto de 500 cêntimos", () => {
        expect(multaCent(politicaBase("adulto"), 47)).toBe(500);
        expect(multaCent(politicaBase("infantil"), 47)).toBe(470);
      });

      test("a isenção anula a multa sem mudar o limite", () => {
        const p = compor(politicaBase("estudante"), comIsencaoDeMultas);
        expect(multaCent(p, 10)).toBe(0);
        expect(p.limiteDeEmprestimos).toBe(8);
      });

      test("os ajustes combinam-se, por qualquer ordem", () => {
        const a = compor(
          politicaBase("infantil"),
          comIsencaoDeMultas,
          comLimiteAlargado(2),
        );
        const b = compor(
          politicaBase("infantil"),
          comLimiteAlargado(2),
          comIsencaoDeMultas,
        );
        expect(a.limiteDeEmprestimos).toBe(5);
        expect(b.limiteDeEmprestimos).toBe(5);
        expect(multaCent(a, 3)).toBe(multaCent(b, 3));
      });

      test("compor não altera a política base", () => {
        const base = politicaBase("adulto");
        compor(base, comIsencaoDeMultas);
        expect(base.multaPorDiaCent).toBe(20);
      });
    });

Com bun run politicas.ts:

    adulto: limite 5, multa de 47 dias 500
    infantil, limite +2: limite 5, multa de 47 dias 470
    estudante, isento de multas: limite 8, multa de 47 dias 0
    estudante, isento de multas, limite +4: limite 12, multa de 47 dias 0

Com bun test politicas.test.ts:

    bun test v1.5.0 (9749a871a)

    politicas.test.ts:
    (pass) políticas de leitor > as políticas base seguem as regras da Biblioteca [0.08ms]
    (pass) políticas de leitor > a multa tem o teto de 500 cêntimos [0.12ms]
    (pass) políticas de leitor > a isenção anula a multa sem mudar o limite [0.22ms]
    (pass) políticas de leitor > os ajustes combinam-se, por qualquer ordem [0.10ms]
    (pass) políticas de leitor > compor não altera a política base [0.02ms]

     5 pass
     0 fail
     11 expect() calls
    Ran 5 tests across 1 file. [24.00ms]

**Critérios:** nenhuma subclasse; os ajustes são funções de `Politica` para `Politica` e não alteram a original; o teto de 500 cêntimos é respeitado (o adulto com 47 dias paga 500, o infantil 470); a ordem dos ajustes não muda o resultado; os testes passam.

## Módulo 05 · Padrões de design

### Exercício 21

| Problema | Padrão | Porquê |
|---|---|---|
| 1. Leitor de códigos de barras | Adapter | A interface do aparelho é diferente da que o balcão espera; o adaptador traduz `code` para `ExemplarId` e fica como o único sítio que conhece o formato do aparelho |
| 2. Reações ao pagamento de uma multa | Observer | Várias reações independentes a um evento, e mais a caminho; o pagamento publica e não conhece quem reage |
| 3. Renovação diferente na época de exames | Strategy | O algoritmo varia e escolhe-se em execução; uma política de renovação por período, com a mesma interface |
| 4. Medir o tempo das pesquisas | Decorator | Acrescenta comportamento à volta de `procurar` sem mudar o catálogo, como o registo do exemplo 04 |
| 5. Testes sem base de dados | Repository | O serviço depende de uma coleção abstrata; os testes usam a implementação em memória |
| 6. Uma só forma de calcular o prazo | Nenhum | Não há variação: uma função simples chega (YAGNI); a Strategy só quando aparecer a segunda forma |
| 7. Email, SMS ou papel conforme o leitor | Factory | Um só sítio escolhe e cria o notificador certo a partir dos dados do leitor, como `criarNotificador` |

**Critérios:** os sete casos com o padrão certo; a resposta 6 é «nenhum», com a razão; cada justificação fala do problema (o que varia, quem não deve conhecer quem) e não só do nome.

### Exercício 22

A estratégia nova é mais uma classe que implementa `PoliticaDeMulta`; nem a interface, nem `multaDoEmprestimo`, nem as outras políticas mudam (é o princípio aberto e fechado do módulo 04). Os valores entram pelo construtor, por isso a mesma classe serve para outras tolerâncias. A pasta da solução fica dois níveis abaixo da pasta do curso, para importar o exemplo com `../../05-Padroes-de-Design/exemplos/01-strategy.ts`. O ficheiro `senior.ts`:

    import {
      multaDoEmprestimo,
      type PoliticaDeMulta,
      POLITICAS,
    } from "../../05-Padroes-de-Design/exemplos/01-strategy.ts";

    // Uma estratégia nova: alguns dias de tolerância, depois um valor por dia.
    export class MultaComTolerancia implements PoliticaDeMulta {
      constructor(
        readonly nome: string,
        private readonly diasDeTolerancia: number,
        private readonly centPorDia: number,
        private readonly maximoCent: number,
      ) {}

      calcular(diasDeAtraso: number): number {
        const diasPagos = Math.max(0, diasDeAtraso - this.diasDeTolerancia);
        return Math.min(diasPagos * this.centPorDia, this.maximoCent);
      }
    }

    export const senior = new MultaComTolerancia("sénior", 3, 10, 300);

    if (import.meta.main) {
      for (const dias of [2, 3, 7, 47]) {
        const s = multaDoEmprestimo(senior, "2026-12-01", diaDepois(dias));
        const a = POLITICAS.adulto.calcular(dias);
        console.log(`${dias} dias: sénior ${s}, adulto ${a}`);
      }
    }

    function diaDepois(dias: number): string {
      const ms = Date.parse("2026-12-01T00:00:00Z") + dias * 86_400_000;
      return new Date(ms).toISOString().slice(0, 10);
    }

O `senior.test.ts`:

    import { expect, test } from "bun:test";
    import {
      multaDoEmprestimo,
      type PoliticaDeMulta,
    } from "../../05-Padroes-de-Design/exemplos/01-strategy.ts";
    import { MultaComTolerancia, senior } from "./senior.ts";

    test.each([
      [0, 0],
      [3, 0],
      [4, 10],
      [7, 40],
      [47, 300],
    ])("sénior com %d dias de atraso paga %d cêntimos", (dias, cent) => {
      expect(senior.calcular(dias)).toBe(cent);
    });

    test("o contexto usa a política nova sem mudar", () => {
      const politica: PoliticaDeMulta = senior;
      expect(multaDoEmprestimo(politica, "2026-12-01", "2026-12-08")).toBe(40);
    });

    test("a tolerância e os valores são parâmetros", () => {
      const semTolerancia = new MultaComTolerancia("teste", 0, 20, 500);
      expect(semTolerancia.calcular(3)).toBe(60);
    });

Com bun run senior.ts:

    2 dias: sénior 0, adulto 40
    3 dias: sénior 0, adulto 60
    7 dias: sénior 40, adulto 140
    47 dias: sénior 300, adulto 500

Com bun test senior.test.ts:

    bun test v1.5.0 (9749a871a)

    senior.test.ts:
    (pass) sénior com 0 dias de atraso paga 0 cêntimos [0.10ms]
    (pass) sénior com 3 dias de atraso paga 0 cêntimos
    (pass) sénior com 4 dias de atraso paga 10 cêntimos
    (pass) sénior com 7 dias de atraso paga 40 cêntimos
    (pass) sénior com 47 dias de atraso paga 300 cêntimos
    (pass) o contexto usa a política nova sem mudar [0.07ms]
    (pass) a tolerância e os valores são parâmetros [0.02ms]

     7 pass
     0 fail
     7 expect() calls
    Ran 7 tests across 1 file. [22.00ms]

**Critérios:** a interface `PoliticaDeMulta` do exemplo não muda; 3 dias pagam 0 e 4 dias pagam 10; o teto de 300 cêntimos é respeitado; os testes passam.

### Exercício 23

O adaptador é o único sítio que conhece o CSV: o separador, a barra entre autores, o cabeçalho e as linhas com erros. Para o resto da Biblioteca, é só mais uma `FonteDeLivros`. As linhas inválidas não interrompem a importação, ficam registadas com o número da linha (contando o cabeçalho como linha 1), para alguém as corrigir. O ficheiro `csv.ts`:

    import type { Livro } from "../../00-Introducao/exemplos/biblioteca.ts";
    import type { FonteDeLivros } from "../../05-Padroes-de-Design/exemplos/03-adapter.ts";

    export interface LinhaRejeitada {
      linha: number;
      motivo: string;
    }

    // Adapter: o texto CSV do fornecedor passa a ser uma FonteDeLivros.
    export class CatalogoCsvAdapter implements FonteDeLivros {
      readonly #livros: Livro[] = [];
      readonly rejeitadas: LinhaRejeitada[] = [];

      constructor(texto: string) {
        const linhas = texto.trim().split(/\r?\n/).slice(1); // sem o cabeçalho
        linhas.forEach((conteudo, i) => {
          const resultado = paraLivro(conteudo);
          if (typeof resultado === "string") {
            this.rejeitadas.push({ linha: i + 2, motivo: resultado });
          } else {
            this.#livros.push(resultado);
          }
        });
      }

      procurar(termo: string): readonly Livro[] {
        const t = termo.toLowerCase();
        return this.#livros.filter(
          (l) =>
            l.titulo.toLowerCase().includes(t) || l.autor.toLowerCase().includes(t),
        );
      }
    }

    function paraLivro(conteudo: string): Livro | string {
      const campos = conteudo.split(";").map((c) => c.trim());
      if (campos.length !== 4) return `esperava 4 campos, há ${campos.length}`;
      const [isbn = "", titulo = "", autores = "", ano = ""] = campos;
      if (!/^\d{13}$/.test(isbn)) return `ISBN inválido: ${isbn}`;
      if (!/^\d{4}$/.test(ano)) return `ano inválido: ${ano}`;
      return {
        id: `ISBN-${isbn}`,
        titulo,
        autor: autores.split("/").join(" e "),
        ano: Number(ano),
        genero: "outro",
      };
    }

    export const EXEMPLO = `isbn;titulo;autores;ano
    9780000000001;Os Lusíadas;Luís de Camões;1572
    9780000000002;Contos Exemplares;Sophia de Mello Breyner Andresen;1962
    9780000000003;Guia de Lisboa;Ana Lopes/Rui Neves;2019
    978972;Livro sem ISBN;Alguém;2001
    9780000000004;Sem ano;Alguém
    `;

    if (import.meta.main) {
      const catalogo = new CatalogoCsvAdapter(EXEMPLO);
      for (const l of catalogo.procurar("")) {
        console.log(`${l.id} ${l.titulo}, ${l.autor} (${l.ano})`);
      }
      for (const r of catalogo.rejeitadas) {
        console.log(`Linha ${r.linha} rejeitada: ${r.motivo}`);
      }
    }

O `csv.test.ts`:

    import { describe, expect, test } from "bun:test";
    import type { FonteDeLivros } from "../../05-Padroes-de-Design/exemplos/03-adapter.ts";
    import { CatalogoCsvAdapter, EXEMPLO } from "./csv.ts";

    describe("CatalogoCsvAdapter", () => {
      const catalogo: FonteDeLivros = new CatalogoCsvAdapter(EXEMPLO);

      test("traduz uma linha para Livro", () => {
        expect(catalogo.procurar("Lusíadas")).toEqual([
          {
            id: "ISBN-9780000000001",
            titulo: "Os Lusíadas",
            autor: "Luís de Camões",
            ano: 1572,
            genero: "outro",
          },
        ]);
      });

      test("junta vários autores com «e»", () => {
        expect(catalogo.procurar("lisboa")[0]?.autor).toBe("Ana Lopes e Rui Neves");
      });

      test("procura também pelo autor", () => {
        expect(catalogo.procurar("sophia").map((l) => l.ano)).toEqual([1962]);
      });

      test("rejeita linhas inválidas e diz porquê", () => {
        expect(new CatalogoCsvAdapter(EXEMPLO).rejeitadas).toEqual([
          { linha: 5, motivo: "ISBN inválido: 978972" },
          { linha: 6, motivo: "esperava 4 campos, há 3" },
        ]);
      });

      test("aceita fins de linha do Windows", () => {
        const texto = "isbn;titulo;autores;ano\r\n9780000000001;A;B;2000\r\n";
        expect(new CatalogoCsvAdapter(texto).procurar("a")).toHaveLength(1);
      });
    });

Com bun run csv.ts:

    ISBN-9780000000001 Os Lusíadas, Luís de Camões (1572)
    ISBN-9780000000002 Contos Exemplares, Sophia de Mello Breyner Andresen (1962)
    ISBN-9780000000003 Guia de Lisboa, Ana Lopes e Rui Neves (2019)
    Linha 5 rejeitada: ISBN inválido: 978972
    Linha 6 rejeitada: esperava 4 campos, há 3

Com bun test csv.test.ts:

    bun test v1.5.0 (9749a871a)

    csv.test.ts:
    (pass) CatalogoCsvAdapter > traduz uma linha para Livro [0.11ms]
    (pass) CatalogoCsvAdapter > junta vários autores com «e» [0.03ms]
    (pass) CatalogoCsvAdapter > procura também pelo autor [0.03ms]
    (pass) CatalogoCsvAdapter > rejeita linhas inválidas e diz porquê [0.70ms]
    (pass) CatalogoCsvAdapter > aceita fins de linha do Windows [0.06ms]

     5 pass
     0 fail
     5 expect() calls
    Ran 5 tests across 1 file. [19.00ms]

**Critérios:** implementa `FonteDeLivros` sem a mudar; autores juntos com « e »; as linhas 5 e 6 rejeitadas com o motivo certo; os fins de linha do Windows funcionam; os testes passam.

### Exercício 24

O relógio injetado é o que torna a validade testável sem esperar um minuto: o `RelogioManual` avança o que o teste mandar. Cada entrada guarda o momento em que foi criada, e a comparação usa «menos de» `validadeMs`, por isso aos 60 000 ms a entrada já expirou. Como o decorador tem a mesma interface, empilha-se com o `ComRegisto` do exemplo 04 sem nenhuma alteração. O ficheiro `cache.ts`:

    import {
      carregarBiblioteca,
      type Livro,
    } from "../../00-Introducao/exemplos/biblioteca.ts";
    import {
      CatalogoLocal,
      type FonteDeLivros,
    } from "../../05-Padroes-de-Design/exemplos/03-adapter.ts";

    export interface Relogio {
      agoraMs(): number;
    }

    interface Entrada {
      resultado: readonly Livro[];
      guardadoEm: number;
    }

    // Decorator: a mesma interface, com cache que expira ao fim de validadeMs.
    export function comCacheComValidade(
      interior: FonteDeLivros,
      relogio: Relogio,
      validadeMs: number,
    ): FonteDeLivros {
      const cache = new Map<string, Entrada>();
      return {
        procurar(termo) {
          const chave = termo.trim().toLowerCase();
          const agora = relogio.agoraMs();
          const entrada = cache.get(chave);
          if (entrada !== undefined && agora - entrada.guardadoEm < validadeMs) {
            return entrada.resultado;
          }
          const resultado = interior.procurar(termo);
          cache.set(chave, { resultado, guardadoEm: agora });
          return resultado;
        },
      };
    }

    // Um relógio que só avança quando o teste manda.
    export class RelogioManual implements Relogio {
      #agora = 0;
      agoraMs(): number {
        return this.#agora;
      }
      avancar(ms: number): void {
        this.#agora += ms;
      }
    }

    if (import.meta.main) {
      const local = new CatalogoLocal(carregarBiblioteca().livros);
      let pesquisas = 0;
      const contado: FonteDeLivros = {
        procurar: (t) => {
          pesquisas++;
          return local.procurar(t);
        },
      };
      const relogio = new RelogioManual();
      const catalogo = comCacheComValidade(contado, relogio, 60_000);
      for (const [segundos, termo] of [
        [0, "Eça"],
        [30, "eça"],
        [61, "Eça"],
        [62, " EÇA "],
      ] as const) {
        relogio.avancar(segundos * 1000 - relogio.agoraMs());
        const n = catalogo.procurar(termo).length;
        console.log(
          `${segundos} s, "${termo}": ${n} livros, pesquisas ${pesquisas}`,
        );
      }
    }

O `cache.test.ts`:

    import { beforeEach, describe, expect, test } from "bun:test";
    import type { FonteDeLivros } from "../../05-Padroes-de-Design/exemplos/03-adapter.ts";
    import { ComRegisto } from "../../05-Padroes-de-Design/exemplos/04-decorator.ts";
    import { comCacheComValidade, RelogioManual } from "./cache.ts";

    describe("comCacheComValidade", () => {
      let pesquisas: string[];
      let relogio: RelogioManual;
      let catalogo: FonteDeLivros;

      beforeEach(() => {
        pesquisas = [];
        relogio = new RelogioManual();
        const falso: FonteDeLivros = {
          procurar: (t) => {
            pesquisas.push(t);
            return [];
          },
        };
        catalogo = comCacheComValidade(falso, relogio, 60_000);
      });

      test("dentro da validade não repete a pesquisa", () => {
        catalogo.procurar("Eça");
        relogio.avancar(59_999);
        catalogo.procurar("eça");
        expect(pesquisas).toEqual(["Eça"]);
      });

      test("ao fim da validade pesquisa outra vez", () => {
        catalogo.procurar("Eça");
        relogio.avancar(60_000);
        catalogo.procurar("Eça");
        expect(pesquisas).toEqual(["Eça", "Eça"]);
      });

      test("termos diferentes têm entradas diferentes", () => {
        catalogo.procurar("Eça");
        catalogo.procurar("Pessoa");
        catalogo.procurar(" PESSOA ");
        expect(pesquisas).toEqual(["Eça", "Pessoa"]);
      });

      test("empilha-se com o decorador de registo", () => {
        const linhas: string[] = [];
        const comRegisto = new ComRegisto(catalogo, (l) => linhas.push(l));
        comRegisto.procurar("Eça");
        comRegisto.procurar("Eça");
        expect(linhas).toHaveLength(2);
        expect(pesquisas).toHaveLength(1);
      });
    });

Com bun run cache.ts, que simula pesquisas aos 0, 30, 61 e 62 segundos:

    0 s, "Eça": 2 livros, pesquisas 1
    30 s, "eça": 2 livros, pesquisas 1
    61 s, "Eça": 2 livros, pesquisas 2
    62 s, " EÇA ": 2 livros, pesquisas 2

Com bun test cache.test.ts:

    bun test v1.5.0 (9749a871a)

    cache.test.ts:
    (pass) comCacheComValidade > dentro da validade não repete a pesquisa [0.24ms]
    (pass) comCacheComValidade > ao fim da validade pesquisa outra vez [0.03ms]
    (pass) comCacheComValidade > termos diferentes têm entradas diferentes [0.02ms]
    (pass) comCacheComValidade > empilha-se com o decorador de registo [0.07ms]

     4 pass
     0 fail
     5 expect() calls
    Ran 4 tests across 1 file. [21.00ms]

**Critérios:** a cache não lê o relógio do sistema; aos 59 999 ms não repete a pesquisa e aos 60 000 ms repete; maiúsculas e espaços nas pontas dão a mesma entrada; o empilhamento com o registo funciona; os testes passam sem esperas reais.

## Módulo 06 · Código limpo e tratamento de erros

### Exercício 25

O sinal trata-se à parte: formata o valor absoluto e põe o `-` à frente. A verificação com `Number.isSafeInteger` recusa ao mesmo tempo os decimais, o `NaN` e o infinito. Aqui uma exceção é a resposta certa, porque um valor assim só chega por erro de quem chama a função, não por uma situação normal do negócio.

    // Exercício 25: formatar cêntimos em euros, com os casos difíceis
    export function formatarCent(cent: number): string {
      if (!Number.isSafeInteger(cent)) {
        throw new RangeError(`esperava cêntimos inteiros e recebi ${cent}`);
      }
      const sinal = cent < 0 ? "-" : "";
      const absoluto = Math.abs(cent);
      const euros = Math.floor(absoluto / 100);
      const resto = String(absoluto % 100).padStart(2, "0");
      return `${sinal}${euros},${resto} €`;
    }

Os testes, em `exercicio-25.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { formatarCent } from "./exercicio-25.ts";

    describe("formatarCent", () => {
      test.each([
        [140, "1,40 €"],
        [5, "0,05 €"],
        [0, "0,00 €"],
        [500, "5,00 €"],
        [-50, "-0,50 €"],
        [-1405, "-14,05 €"],
        [123456, "1234,56 €"],
      ])("%p cêntimos escrevem-se %p", (cent, texto) => {
        expect(formatarCent(cent)).toBe(texto);
      });

      test.each([1.4, Number.NaN, Number.POSITIVE_INFINITY])(
        "recusa %p, que não é um número inteiro de cêntimos",
        (valor) => {
          expect(() => formatarCent(valor)).toThrow(RangeError);
        },
      );
    });

Executa com bun test exercicio-25.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-25.test.ts:
    (pass) formatarCent > 140 cêntimos escrevem-se "1,40 €" [0.54ms]
    (pass) formatarCent > 5 cêntimos escrevem-se "0,05 €" [0.04ms]
    (pass) formatarCent > 0 cêntimos escrevem-se "0,00 €"
    (pass) formatarCent > 500 cêntimos escrevem-se "5,00 €"
    (pass) formatarCent > -50 cêntimos escrevem-se "-0,50 €"
    (pass) formatarCent > -1405 cêntimos escrevem-se "-14,05 €"
    (pass) formatarCent > 123456 cêntimos escrevem-se "1234,56 €"
    (pass) formatarCent > recusa 1.4, que não é um número inteiro de cêntimos [0.52ms]
    (pass) formatarCent > recusa NaN, que não é um número inteiro de cêntimos [0.04ms]
    (pass) formatarCent > recusa Infinity, que não é um número inteiro de cêntimos [0.01ms]

     10 pass
     0 fail
     10 expect() calls
    Ran 10 tests across 1 file. [86.00ms]

**Critérios:** os sete valores dão o texto esperado; os negativos têm o sinal antes dos euros (e não `0,-50 €`); 1.4, `NaN` e `Infinity` lançam `RangeError`; os testes usam `test.each` e passam no bun check e no bun lint.

### Exercício 26

A regra tem duas partes (o limite por tipo de leitor e o bloqueio por multas), por isso ficam duas funções pequenas com nome, e a função pública lê-se como a frase da regra. Os números passam a constantes, e o tipo `TipoDeLeitor` impede que alguém escreva `"Adulto"` ou `"aluno"`.

    // Exercício 26: a mesma regra, com nomes, constantes e um só nível
    export type TipoDeLeitor = "adulto" | "estudante" | "infantil";

    const LIMITE_DE_EMPRESTIMOS: Readonly<Record<TipoDeLeitor, number>> = {
      adulto: 5,
      estudante: 8,
      infantil: 3,
    };
    const BLOQUEIO_POR_MULTAS_CENT = 200;

    function atingiuOLimite(tipo: TipoDeLeitor, ativos: number): boolean {
      return ativos >= LIMITE_DE_EMPRESTIMOS[tipo];
    }

    function temMultasABloquear(multasPorPagarCent: number): boolean {
      return multasPorPagarCent >= BLOQUEIO_POR_MULTAS_CENT;
    }

    export function podeRequisitar(
      tipo: TipoDeLeitor,
      ativos: number,
      multasPorPagarCent: number,
    ): boolean {
      return (
        !atingiuOLimite(tipo, ativos) && !temMultasABloquear(multasPorPagarCent)
      );
    }

O teste compara as duas versões em 3 × 10 × 4 = 120 combinações. É uma forma simples do que o módulo 09 chama teste de caracterização: antes de mudar código antigo, prende-se o que ele faz hoje.

    import { expect, test } from "bun:test";
    import { f } from "./exercicio-26-antigo.ts";
    import { podeRequisitar, type TipoDeLeitor } from "./exercicio-26.ts";

    const tipos: TipoDeLeitor[] = ["adulto", "estudante", "infantil"];
    const casos = tipos.flatMap((tipo) =>
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((ativos) =>
        [0, 199, 200, 500].map((multas) => ({ tipo, ativos, multas })),
      ),
    );

    test(`a versão nova responde como a antiga nos ${casos.length} casos`, () => {
      for (const { tipo, ativos, multas } of casos) {
        expect(podeRequisitar(tipo, ativos, multas)).toBe(
          f({ t: tipo }, ativos, multas),
        );
      }
    });

    test("exemplos que se leem como a regra", () => {
      expect(podeRequisitar("infantil", 2, 0)).toBe(true);
      expect(podeRequisitar("infantil", 3, 0)).toBe(false);
      expect(podeRequisitar("estudante", 7, 199)).toBe(true);
      expect(podeRequisitar("adulto", 0, 200)).toBe(false);
    });

Executa com bun test exercicio-26.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-26.test.ts:
    (pass) a versão nova responde como a antiga nos 120 casos [24.56ms]
    (pass) exemplos que se leem como a regra [0.21ms]

     2 pass
     0 fail
     124 expect() calls
    Ran 2 tests across 1 file. [141.00ms]

**Critérios:** nenhum número mágico na versão nova; nomes que dizem o tipo, a quantidade e a unidade (`multasPorPagarCent`); `===` em vez de `==`; o teste de comparação cobre as 120 combinações e passa sem alterações na versão antiga.

### Exercício 27

A função segue o padrão do exemplo 03 do módulo 06: guarda cada condição numa constante, devolve o valor com o tipo certo quando todas são verdadeiras e, se não, junta as mensagens. Os campos a mais descobrem-se comparando `Object.keys(entrada)` com a lista dos campos conhecidos.

    // Exercício 27: validar um pedido de renovação na fronteira
    export type Resultado<T, E> = { ok: true; valor: T } | { ok: false; erro: E };

    export interface PedidoDeRenovacao {
      readonly emprestimoId: string;
      readonly hoje: string;
    }

    const CAMPOS = ["emprestimoId", "hoje"];
    const ID_DE_EMPRESTIMO = /^P\d{2}$/;
    const DATA_ISO = /^\d{4}-\d{2}-\d{2}$/;

    function eDataReal(texto: string): boolean {
      const ms = Date.parse(`${texto}T00:00:00Z`);
      return !Number.isNaN(ms) && new Date(ms).toISOString().startsWith(texto);
    }

    export function lerPedidoDeRenovacao(
      entrada: unknown,
    ): Resultado<PedidoDeRenovacao, string[]> {
      if (typeof entrada !== "object" || entrada === null) {
        return { ok: false, erro: ["o pedido tem de ser um objeto"] };
      }
      const { emprestimoId, hoje } = entrada as Record<string, unknown>;
      const aMais = Object.keys(entrada).filter((c) => !CAMPOS.includes(c));
      const idOk =
        typeof emprestimoId === "string" && ID_DE_EMPRESTIMO.test(emprestimoId);
      const hojeOk =
        typeof hoje === "string" && DATA_ISO.test(hoje) && eDataReal(hoje);
      if (idOk && hojeOk && aMais.length === 0) {
        return { ok: true, valor: { emprestimoId, hoje } };
      }
      const erros: string[] = [];
      if (!idOk) erros.push("emprestimoId tem de ter a forma P01");
      if (!hojeOk) erros.push("hoje tem de ser um dia real no formato AAAA-MM-DD");
      for (const campo of aMais) erros.push(`campo desconhecido: ${campo}`);
      return { ok: false, erro: erros };
    }

Os testes, em `exercicio-27.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { lerPedidoDeRenovacao } from "./exercicio-27.ts";

    describe("lerPedidoDeRenovacao", () => {
      test("aceita um pedido válido", () => {
        const pedido = { emprestimoId: "P09", hoje: "2026-12-15" };
        expect(lerPedidoDeRenovacao(pedido)).toEqual({ ok: true, valor: pedido });
      });

      test("junta os erros de todos os campos", () => {
        expect(
          lerPedidoDeRenovacao({ emprestimoId: 9, hoje: "15/12/2026" }),
        ).toEqual({
          ok: false,
          erro: [
            "emprestimoId tem de ter a forma P01",
            "hoje tem de ser um dia real no formato AAAA-MM-DD",
          ],
        });
      });

      test("recusa um dia que não existe", () => {
        const r = lerPedidoDeRenovacao({ emprestimoId: "P09", hoje: "2026-11-31" });
        expect(r.ok).toBe(false);
      });

      test("recusa campos que não conhece", () => {
        const r = lerPedidoDeRenovacao({
          emprestimoId: "P09",
          hoje: "2026-12-15",
          dataLimite: "2027-12-31",
        });
        expect(r).toEqual({ ok: false, erro: ["campo desconhecido: dataLimite"] });
      });

      test("recusa o que não é um objeto com campos", () => {
        expect(lerPedidoDeRenovacao(null).ok).toBe(false);
        expect(lerPedidoDeRenovacao("P09").ok).toBe(false);
        expect(lerPedidoDeRenovacao([]).ok).toBe(false);
      });
    });

Executa com bun test exercicio-27.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-27.test.ts:
    (pass) lerPedidoDeRenovacao > aceita um pedido válido [0.63ms]
    (pass) lerPedidoDeRenovacao > junta os erros de todos os campos [0.08ms]
    (pass) lerPedidoDeRenovacao > recusa um dia que não existe [0.05ms]
    (pass) lerPedidoDeRenovacao > recusa campos que não conhece [0.05ms]
    (pass) lerPedidoDeRenovacao > recusa o que não é um objeto com campos [0.04ms]

     5 pass
     0 fail
     7 expect() calls
    Ran 5 tests across 1 file. [27.00ms]

**Critérios:** recebe `unknown` e não usa `any`; devolve todos os erros de uma vez; 2026-11-31 é recusado apesar do formato certo; um campo desconhecido é recusado com o nome dele na mensagem; `null`, um texto e uma lista são recusados sem exceções.

**ATENÇÃO:** não passes uma lista vazia a `test.each` como se fosse um caso (por exemplo `test.each([null, "P09", []])`). O `test.each` trata cada lista como a lista de argumentos do teste, e uma lista vazia deixa o teste sem argumentos: o bun test passa então, no lugar do parâmetro, a função `done` dos testes com callback e, como ninguém a chama, o teste fica à espera até ao tempo limite e falha. Embrulha cada caso numa lista (`[[null], ["P09"], [[]]]`) ou escreve um teste normal.

### Exercício 28

As datas contam-se em dias UTC, como no módulo 00, e a soma dos 14 dias volta a dar texto ISO. A ordem dos `if` é a ordem dos motivos do enunciado, e cada um devolve logo a recusa. O empréstimo renovado é um objeto novo, feito com o operador de espalhamento.

    // Exercício 28: renovar um empréstimo com Resultado, sem mudar o original
    export type Resultado<T, E> = { ok: true; valor: T } | { ok: false; erro: E };

    export interface Emprestimo {
      readonly id: string;
      readonly livroId: string;
      readonly dataLimite: string;
      readonly dataDevolucao: string | null;
      readonly renovacoes: number;
    }

    export interface Reserva {
      readonly livroId: string;
      readonly leitorId: number;
    }

    export type RecusaDeRenovacao =
      | { motivo: "ja_devolvido" }
      | { motivo: "em_atraso"; dias: number }
      | { motivo: "limite_de_renovacoes"; maximo: number }
      | { motivo: "ha_reservas"; quantas: number };

    const MS_POR_DIA = 24 * 60 * 60 * 1000;
    const PRAZO_DIAS = 14;
    const MAX_RENOVACOES = 1;

    function diaUTC(data: string): number {
      return Date.parse(`${data}T00:00:00Z`) / MS_POR_DIA;
    }

    function somarDias(data: string, dias: number): string {
      const ms = (diaUTC(data) + dias) * MS_POR_DIA;
      return new Date(ms).toISOString().slice(0, 10);
    }

    export function renovar(
      emprestimo: Emprestimo,
      reservas: readonly Reserva[],
      hoje: string,
    ): Resultado<Emprestimo, RecusaDeRenovacao> {
      if (emprestimo.dataDevolucao !== null) {
        return { ok: false, erro: { motivo: "ja_devolvido" } };
      }
      const atraso = diaUTC(hoje) - diaUTC(emprestimo.dataLimite);
      if (atraso > 0) {
        return { ok: false, erro: { motivo: "em_atraso", dias: atraso } };
      }
      if (emprestimo.renovacoes >= MAX_RENOVACOES) {
        return {
          ok: false,
          erro: { motivo: "limite_de_renovacoes", maximo: MAX_RENOVACOES },
        };
      }
      const doLivro = reservas.filter((r) => r.livroId === emprestimo.livroId);
      if (doLivro.length > 0) {
        return {
          ok: false,
          erro: { motivo: "ha_reservas", quantas: doLivro.length },
        };
      }
      return {
        ok: true,
        valor: {
          ...emprestimo,
          dataLimite: somarDias(emprestimo.dataLimite, PRAZO_DIAS),
          renovacoes: emprestimo.renovacoes + 1,
        },
      };
    }

    export function explicar(recusa: RecusaDeRenovacao): string {
      switch (recusa.motivo) {
        case "ja_devolvido":
          return "o empréstimo já foi devolvido";
        case "em_atraso":
          return `está em atraso há ${recusa.dias} dias`;
        case "limite_de_renovacoes":
          return `já foi renovado ${recusa.maximo} vez, o máximo`;
        case "ha_reservas":
          return `há ${recusa.quantas} reserva(s) para este livro`;
        default: {
          const impossivel: never = recusa;
          return impossivel;
        }
      }
    }

Os testes, em `exercicio-28.test.ts`:

    import { describe, expect, test } from "bun:test";
    import {
      type Emprestimo,
      explicar,
      type Reserva,
      renovar,
    } from "./exercicio-28.ts";

    const HOJE = "2026-12-15";
    const reservas: Reserva[] = [
      { livroId: "L03", leitorId: 3 },
      { livroId: "L05", leitorId: 5 },
      { livroId: "L03", leitorId: 1 },
    ];

    // Os empréstimos ativos do curso, com o livro de cada exemplar.
    const p04: Emprestimo = {
      id: "P04",
      livroId: "L01",
      dataLimite: "2026-12-08",
      dataDevolucao: null,
      renovacoes: 1,
    };
    const p06 = {
      ...p04,
      id: "P06",
      livroId: "L03",
      dataLimite: HOJE,
      renovacoes: 0,
    };
    const p07 = { ...p06, id: "P07", livroId: "L05", dataLimite: "2026-12-19" };
    const p09 = { ...p06, id: "P09", livroId: "L08", dataLimite: "2026-12-24" };

    describe("renovar", () => {
      test("P09, sem reservas: mais 14 dias a contar da data-limite", () => {
        const r = renovar(Object.freeze(p09), reservas, HOJE);
        expect(r).toEqual({
          ok: true,
          valor: { ...p09, dataLimite: "2027-01-07", renovacoes: 1 },
        });
        expect(p09.dataLimite).toBe("2026-12-24");
      });

      test("P04 está em atraso: é o primeiro motivo a contar", () => {
        expect(renovar(p04, reservas, HOJE)).toEqual({
          ok: false,
          erro: { motivo: "em_atraso", dias: 7 },
        });
      });

      test("P06 acaba hoje, não está em atraso, mas o L03 tem 2 reservas", () => {
        expect(renovar(p06, reservas, HOJE)).toEqual({
          ok: false,
          erro: { motivo: "ha_reservas", quantas: 2 },
        });
      });

      test("P07 tem uma reserva da Eva para o L05", () => {
        const r = renovar(p07, reservas, HOJE);
        expect(r.ok ? "" : explicar(r.erro)).toBe(
          "há 1 reserva(s) para este livro",
        );
      });

      test("um empréstimo já renovado não volta a renovar", () => {
        const renovado = { ...p09, renovacoes: 1 };
        const r = renovar(renovado, [], HOJE);
        expect(r.ok ? "" : explicar(r.erro)).toBe(
          "já foi renovado 1 vez, o máximo",
        );
      });

      test("um empréstimo devolvido não se renova", () => {
        const devolvido = { ...p09, dataDevolucao: "2026-12-14" };
        expect(renovar(devolvido, [], HOJE).ok).toBe(false);
      });
    });

Executa com bun test exercicio-28.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-28.test.ts:
    (pass) renovar > P09, sem reservas: mais 14 dias a contar da data-limite [0.32ms]
    (pass) renovar > P04 está em atraso: é o primeiro motivo a contar [0.02ms]
    (pass) renovar > P06 acaba hoje, não está em atraso, mas o L03 tem 2 reservas [0.03ms]
    (pass) renovar > P07 tem uma reserva da Eva para o L05 [0.05ms]
    (pass) renovar > um empréstimo já renovado não volta a renovar [0.02ms]
    (pass) renovar > um empréstimo devolvido não se renova [0.01ms]

     6 pass
     0 fail
     7 expect() calls
    Ran 6 tests across 1 file. [22.00ms]

**Critérios:** a função não muda o empréstimo que recebe (o teste com `Object.freeze` passa); a nova data-limite do P09 é 2027-01-07; o P06, cuja data-limite é hoje, não está em atraso; os quatro motivos são uma união discriminada e o `switch` de `explicar` termina com a verificação `never`.

## Módulo 07 · Testes automáticos

### Exercício 29

Uma linha da tabela por caso, com os valores no nome, e um teste à parte para a regra que interessa contar em palavras. As datas ISO comparam-se como texto porque têm sempre o mesmo comprimento e vão do ano para o dia.

    import { describe, expect, test } from "bun:test";
    import { estadoDoPrazo } from "./exercicio-29.ts";

    describe("estadoDoPrazo", () => {
      test.each([
        ["2026-12-24", "2026-12-15", "no prazo"],
        ["2026-12-15", "2026-12-15", "último dia"],
        ["2026-12-08", "2026-12-15", "em atraso"],
        ["2027-01-07", "2026-12-31", "no prazo"],
        ["2026-12-31", "2027-01-01", "em atraso"],
        ["2026-11-30", "2026-12-01", "em atraso"],
      ] as const)("data-limite %s, hoje %s: %s", (dataLimite, hoje, esperado) => {
        expect(estadoDoPrazo(dataLimite, hoje)).toBe(esperado);
      });

      test("o P06 da Biblioteca acaba hoje e ainda não está em atraso", () => {
        // Preparar
        const p06 = { dataLimite: "2026-12-15" };
        const hoje = "2026-12-15";

        // Agir
        const estado = estadoDoPrazo(p06.dataLimite, hoje);

        // Verificar
        expect(estado).toBe("último dia");
      });
    });

Executa com bun test exercicio-29.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-29.test.ts:
    (pass) estadoDoPrazo > data-limite 2026-12-24, hoje 2026-12-15: no prazo [0.06ms]
    (pass) estadoDoPrazo > data-limite 2026-12-15, hoje 2026-12-15: último dia
    (pass) estadoDoPrazo > data-limite 2026-12-08, hoje 2026-12-15: em atraso
    (pass) estadoDoPrazo > data-limite 2027-01-07, hoje 2026-12-31: no prazo
    (pass) estadoDoPrazo > data-limite 2026-12-31, hoje 2027-01-01: em atraso
    (pass) estadoDoPrazo > data-limite 2026-11-30, hoje 2026-12-01: em atraso
    (pass) estadoDoPrazo > o P06 da Biblioteca acaba hoje e ainda não está em atraso [0.03ms]

     7 pass
     0 fail
     7 expect() calls
    Ran 7 tests across 1 file. [17.00ms]

**Critérios:** os três estados aparecem; há pelo menos um caso a atravessar o mês e outro a atravessar o ano; os nomes gerados mostram os valores; o teste de regra tem as três partes separadas.

### Exercício 30

A fila ordena-se com `toSorted`, que devolve uma lista nova e não muda a que o stub devolveu. Os dois stubs são funções simples; as duas funções com efeitos são `mock()`, para o teste poder ver as chamadas. O `satisfies Dependencias` confirma que o objeto tem a forma certa sem perder os tipos dos mocks.

    // Exercício 30: avisar o primeiro da fila quando um livro reservado volta
    export interface Reserva {
      id: string;
      livroId: string;
      leitorId: number;
      data: string;
    }

    export interface Leitor {
      id: number;
      nome: string;
      email: string | null;
    }

    export interface Dependencias {
      reservasDoLivro(livroId: string): Reserva[];
      leitor(id: number): Leitor | undefined;
      enviar(para: string, assunto: string): void;
      aviso(mensagem: string): void;
    }

    // Devolve o id da reserva avisada, ou null se não há reservas.
    export function avisarReservaDisponivel(
      livroId: string,
      deps: Dependencias,
    ): string | null {
      const fila = deps
        .reservasDoLivro(livroId)
        .toSorted((a, b) => a.data.localeCompare(b.data));
      const primeira = fila[0];
      if (primeira === undefined) return null;
      const leitor = deps.leitor(primeira.leitorId);
      if (leitor === undefined || leitor.email === null) {
        deps.aviso(`reserva ${primeira.id}: leitor sem email, avisar no balcão`);
      } else {
        deps.enviar(leitor.email, `O livro ${livroId} está à sua espera`);
      }
      return primeira.id;
    }

Os testes, em `exercicio-30.test.ts`:

    import { describe, expect, mock, test } from "bun:test";
    import {
      avisarReservaDisponivel,
      type Dependencias,
      type Leitor,
      type Reserva,
    } from "./exercicio-30.ts";

    const leitores: Leitor[] = [
      { id: 1, nome: "Ana Ferreira", email: "ana.ferreira@exemplo.pt" },
      { id: 3, nome: "Carla Mendes", email: "carla.mendes@exemplo.pt" },
      { id: 4, nome: "Diogo Martins", email: null },
    ];

    // A fila do L03 chega fora de ordem, de propósito.
    const reservasL03: Reserva[] = [
      { id: "R03", livroId: "L03", leitorId: 1, data: "2026-12-11" },
      { id: "R01", livroId: "L03", leitorId: 3, data: "2026-12-03" },
    ];

    function criarDependencias(reservas: Reserva[]) {
      return {
        reservasDoLivro: () => reservas, // stub
        leitor: (id: number) => leitores.find((l) => l.id === id), // stub
        enviar: mock((_para: string, _assunto: string) => {}), // mock
        aviso: mock((_mensagem: string) => {}), // spy do registo
      } satisfies Dependencias;
    }

    describe("avisarReservaDisponivel", () => {
      test("avisa a Carla, a primeira da fila por data", () => {
        const deps = criarDependencias(reservasL03);

        const avisada = avisarReservaDisponivel("L03", deps);

        expect(avisada).toBe("R01");
        expect(deps.enviar).toHaveBeenCalledTimes(1);
        expect(deps.enviar).toHaveBeenCalledWith(
          "carla.mendes@exemplo.pt",
          "O livro L03 está à sua espera",
        );
      });

      test("sem reservas não envia nada", () => {
        const deps = criarDependencias([]);

        expect(avisarReservaDisponivel("L01", deps)).toBeNull();
        expect(deps.enviar).not.toHaveBeenCalled();
        expect(deps.aviso).not.toHaveBeenCalled();
      });

      test("se o primeiro não tem email, pede o aviso no balcão", () => {
        const deps = criarDependencias([
          { id: "R09", livroId: "L10", leitorId: 4, data: "2026-12-14" },
        ]);

        avisarReservaDisponivel("L10", deps);

        expect(deps.enviar).not.toHaveBeenCalled();
        expect(deps.aviso.mock.calls).toEqual([
          ["reserva R09: leitor sem email, avisar no balcão"],
        ]);
      });
    });

Executa com bun test exercicio-30.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-30.test.ts:
    (pass) avisarReservaDisponivel > avisa a Carla, a primeira da fila por data [1.36ms]
    (pass) avisarReservaDisponivel > sem reservas não envia nada [0.08ms]
    (pass) avisarReservaDisponivel > se o primeiro não tem email, pede o aviso no balcão [0.10ms]

     3 pass
     0 fail
     8 expect() calls
    Ran 3 tests across 1 file. [20.00ms]

**Critérios:** é a Carla (R01, a reserva mais antiga) que recebe o email, mesmo com a fila fora de ordem; sem reservas, nenhum dos dois mocks é chamado (`not.toHaveBeenCalled`); o leitor sem email dá uma linha no registo e nenhum email; cada teste cria os seus duplos, sem estado partilhado.

### Exercício 31

A versão antiga só se testa mexendo no relógio do sistema, e o terceiro teste mostra o defeito: às 00:30 de 15 de julho em Lisboa ainda é dia 14 em UTC, e o P20, que acaba nesse dia, não aparece. A versão nova recebe o relógio e conta o dia em Lisboa com `Intl.DateTimeFormat`; a localização `en-CA` escreve as datas como AAAA-MM-DD.

    // Exercício 31: o mesmo cálculo, com o relógio injetado e o dia de Lisboa
    import type { Emprestimo } from "./exercicio-31-antigo.ts";

    export type Relogio = () => Date;

    // en-CA escreve as datas como AAAA-MM-DD.
    const DIA_EM_LISBOA = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Lisbon",
    });

    export function diaEmLisboa(instante: Date): string {
      return DIA_EM_LISBOA.format(instante);
    }

    export function vencemNoDia(
      emprestimos: Emprestimo[],
      relogio: Relogio,
    ): string[] {
      const hoje = diaEmLisboa(relogio());
      return emprestimos
        .filter((e) => e.dataDevolucao === null && e.dataLimite === hoje)
        .map((e) => e.id);
    }

Os testes, em `exercicio-31.test.ts` (a versão antiga está em `exercicio-31-antigo.ts`, com o tipo `Emprestimo`):

    import { afterEach, describe, expect, setSystemTime, test } from "bun:test";
    import { type Emprestimo, vencemHoje } from "./exercicio-31-antigo.ts";
    import { diaEmLisboa, vencemNoDia } from "./exercicio-31.ts";

    const ativos: Emprestimo[] = [
      { id: "P06", dataLimite: "2026-12-15", dataDevolucao: null },
      { id: "P10", dataLimite: "2026-12-16", dataDevolucao: null },
      { id: "P05", dataLimite: "2026-12-15", dataDevolucao: "2026-12-12" },
      { id: "P20", dataLimite: "2026-07-15", dataDevolucao: null },
    ];

    describe("vencemHoje, a versão antiga, com setSystemTime", () => {
      afterEach(() => {
        setSystemTime();
      });

      test("em 2026-12-15 vence o P06; o P05 já foi devolvido", () => {
        setSystemTime(new Date("2026-12-15T09:00:00Z"));
        expect(vencemHoje(ativos)).toEqual(["P06"]);
      });

      test("em 2026-12-16 vence o P10", () => {
        setSystemTime(new Date("2026-12-16T09:00:00Z"));
        expect(vencemHoje(ativos)).toEqual(["P10"]);
      });

      test("às 00:30 de 15 de julho em Lisboa, em UTC ainda é dia 14", () => {
        setSystemTime(new Date("2026-07-15T00:30:00+01:00"));
        expect(vencemHoje(ativos)).toEqual([]);
      });
    });

    describe("vencemNoDia, com o relógio injetado", () => {
      test("o teste escolhe o instante sem mexer no relógio do sistema", () => {
        const relogio = () => new Date("2026-12-15T09:00:00Z");
        expect(vencemNoDia(ativos, relogio)).toEqual(["P06"]);
      });

      test("conta o dia do calendário de Lisboa, também no verão", () => {
        const relogio = () => new Date("2026-07-15T00:30:00+01:00");
        expect(vencemNoDia(ativos, relogio)).toEqual(["P20"]);
      });

      test("diaEmLisboa dá o dia no formato AAAA-MM-DD", () => {
        expect(diaEmLisboa(new Date("2026-12-31T23:30:00Z"))).toBe("2026-12-31");
      });
    });

Executa com bun test exercicio-31.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-31.test.ts:
    (pass) vencemHoje, a versão antiga, com setSystemTime > em 2026-12-15 vence o P06; o P05 já foi devolvido [0.40ms]
    (pass) vencemHoje, a versão antiga, com setSystemTime > em 2026-12-16 vence o P10 [0.05ms]
    (pass) vencemHoje, a versão antiga, com setSystemTime > às 00:30 de 15 de julho em Lisboa, em UTC ainda é dia 14 [0.02ms]
    (pass) vencemNoDia, com o relógio injetado > o teste escolhe o instante sem mexer no relógio do sistema [0.13ms]
    (pass) vencemNoDia, com o relógio injetado > conta o dia do calendário de Lisboa, também no verão [0.03ms]
    (pass) vencemNoDia, com o relógio injetado > diaEmLisboa dá o dia no formato AAAA-MM-DD [0.02ms]

     6 pass
     0 fail
     6 expect() calls
    Ran 6 tests across 1 file. [23.00ms]

**Critérios:** os testes da versão antiga repõem o relógio no `afterEach`; há um teste que mostra o dia errado no verão; a versão nova não chama `new Date()` e os testes dela não usam `setSystemTime`; o dia é o do calendário de Lisboa.

### Exercício 32

O serviço não sabe onde os dados estão guardados: só conhece a interface. O fake implementa-a com dois `Map` e um contador, e o `beforeEach` cria um novo antes de cada teste, por isso a ordem dos testes não importa.

    // Exercício 32: um serviço de empréstimos que depende de um repositório
    export type Resultado<T> = { ok: true; valor: T } | { ok: false; erro: string };

    export interface Exemplar {
      id: string;
      estado: "disponivel" | "emprestado" | "reservado" | "em_reparacao";
    }

    export interface Emprestimo {
      id: string;
      exemplarId: string;
      leitorId: number;
      dataLimite: string;
      dataDevolucao: string | null;
    }

    export interface Repositorio {
      exemplar(id: string): Exemplar | undefined;
      emprestimo(id: string): Emprestimo | undefined;
      ativosDoLeitor(leitorId: number): Emprestimo[];
      guardar(registo: { exemplar?: Exemplar; emprestimo?: Emprestimo }): void;
      novoId(): string;
    }

    const MS_POR_DIA = 24 * 60 * 60 * 1000;
    const dia = (data: string) => Date.parse(`${data}T00:00:00Z`) / MS_POR_DIA;
    const somarDias = (data: string, dias: number) =>
      new Date((dia(data) + dias) * MS_POR_DIA).toISOString().slice(0, 10);

    export function requisitar(
      repo: Repositorio,
      pedido: { leitorId: number; exemplarId: string; limite: number },
      hoje: string,
    ): Resultado<Emprestimo> {
      const exemplar = repo.exemplar(pedido.exemplarId);
      if (exemplar === undefined)
        return { ok: false, erro: "exemplar inexistente" };
      if (exemplar.estado !== "disponivel") {
        return { ok: false, erro: `exemplar ${exemplar.estado}` };
      }
      if (repo.ativosDoLeitor(pedido.leitorId).length >= pedido.limite) {
        return { ok: false, erro: "limite de empréstimos atingido" };
      }
      const emprestimo: Emprestimo = {
        id: repo.novoId(),
        exemplarId: exemplar.id,
        leitorId: pedido.leitorId,
        dataLimite: somarDias(hoje, 14),
        dataDevolucao: null,
      };
      repo.guardar({ exemplar: { ...exemplar, estado: "emprestado" }, emprestimo });
      return { ok: true, valor: emprestimo };
    }

    export function devolver(
      repo: Repositorio,
      emprestimoId: string,
      hoje: string,
    ): Resultado<{ multaCent: number }> {
      const emprestimo = repo.emprestimo(emprestimoId);
      if (emprestimo === undefined || emprestimo.dataDevolucao !== null) {
        return { ok: false, erro: "não há empréstimo ativo com esse id" };
      }
      const atraso = Math.max(0, dia(hoje) - dia(emprestimo.dataLimite));
      repo.guardar({
        exemplar: { id: emprestimo.exemplarId, estado: "disponivel" },
        emprestimo: { ...emprestimo, dataDevolucao: hoje },
      });
      return { ok: true, valor: { multaCent: Math.min(atraso * 20, 500) } };
    }

Os testes, em `exercicio-32.test.ts`:

    import { beforeEach, describe, expect, test } from "bun:test";
    import {
      devolver,
      type Emprestimo,
      type Exemplar,
      type Repositorio,
      requisitar,
    } from "./exercicio-32.ts";

    // Fake: guarda tudo em dois Map, como faria uma base de dados.
    class RepositorioEmMemoria implements Repositorio {
      readonly exemplares = new Map<string, Exemplar>();
      readonly emprestimos = new Map<string, Emprestimo>();
      #contador = 10;

      exemplar(id: string) {
        return this.exemplares.get(id);
      }
      emprestimo(id: string) {
        return this.emprestimos.get(id);
      }
      ativosDoLeitor(leitorId: number) {
        return [...this.emprestimos.values()].filter(
          (e) => e.leitorId === leitorId && e.dataDevolucao === null,
        );
      }
      guardar(registo: { exemplar?: Exemplar; emprestimo?: Emprestimo }) {
        if (registo.exemplar) {
          this.exemplares.set(registo.exemplar.id, registo.exemplar);
        }
        if (registo.emprestimo) {
          this.emprestimos.set(registo.emprestimo.id, registo.emprestimo);
        }
      }
      novoId() {
        this.#contador += 1;
        return `P${this.#contador}`;
      }
    }

    const HOJE = "2026-12-15";
    let repo: RepositorioEmMemoria;

    beforeEach(() => {
      repo = new RepositorioEmMemoria();
      repo.guardar({ exemplar: { id: "E02", estado: "disponivel" } });
      repo.guardar({ exemplar: { id: "E03", estado: "disponivel" } });
      repo.guardar({ exemplar: { id: "E07", estado: "em_reparacao" } });
    });

    describe("requisitar", () => {
      test("cria o empréstimo com 14 dias e marca o exemplar", () => {
        const r = requisitar(
          repo,
          { leitorId: 1, exemplarId: "E02", limite: 5 },
          HOJE,
        );

        expect(r).toEqual({
          ok: true,
          valor: {
            id: "P11",
            exemplarId: "E02",
            leitorId: 1,
            dataLimite: "2026-12-29",
            dataDevolucao: null,
          },
        });
        expect(repo.exemplar("E02")?.estado).toBe("emprestado");
      });

      test("recusa um exemplar em reparação", () => {
        const r = requisitar(
          repo,
          { leitorId: 1, exemplarId: "E07", limite: 5 },
          HOJE,
        );
        expect(r).toEqual({ ok: false, erro: "exemplar em_reparacao" });
      });

      test("recusa um exemplar que não existe", () => {
        const r = requisitar(
          repo,
          { leitorId: 1, exemplarId: "E99", limite: 5 },
          HOJE,
        );
        expect(r.ok).toBe(false);
      });

      test("recusa quando o leitor já está no limite", () => {
        requisitar(repo, { leitorId: 4, exemplarId: "E02", limite: 1 }, HOJE);
        const r = requisitar(
          repo,
          { leitorId: 4, exemplarId: "E03", limite: 1 },
          HOJE,
        );
        expect(r).toEqual({ ok: false, erro: "limite de empréstimos atingido" });
      });
    });

    describe("devolver", () => {
      test("no prazo: sem multa e o exemplar volta a estar disponível", () => {
        requisitar(repo, { leitorId: 1, exemplarId: "E02", limite: 5 }, HOJE);

        expect(devolver(repo, "P11", "2026-12-29")).toEqual({
          ok: true,
          valor: { multaCent: 0 },
        });
        expect(repo.exemplar("E02")?.estado).toBe("disponivel");
      });

      test("com 7 dias de atraso: 140 cêntimos", () => {
        requisitar(repo, { leitorId: 1, exemplarId: "E02", limite: 5 }, HOJE);
        const r = devolver(repo, "P11", "2027-01-05");
        expect(r).toEqual({ ok: true, valor: { multaCent: 140 } });
      });

      // A cobertura já estava a 100% sem este teste: o Math.min corria sempre.
      test("com 47 dias de atraso, a multa fica nos 500 cêntimos", () => {
        requisitar(repo, { leitorId: 1, exemplarId: "E02", limite: 5 }, HOJE);
        const r = devolver(repo, "P11", "2027-02-14");
        expect(r).toEqual({ ok: true, valor: { multaCent: 500 } });
      });

      test("não se devolve duas vezes", () => {
        requisitar(repo, { leitorId: 1, exemplarId: "E02", limite: 5 }, HOJE);
        devolver(repo, "P11", "2026-12-20");
        expect(devolver(repo, "P11", "2026-12-21").ok).toBe(false);
      });
    });

Executa com bun test --coverage exercicio-32.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-32.test.ts:
    (pass) requisitar > cria o empréstimo com 14 dias e marca o exemplar [0.71ms]
    (pass) requisitar > recusa um exemplar em reparação [0.04ms]
    (pass) requisitar > recusa um exemplar que não existe [0.02ms]
    (pass) requisitar > recusa quando o leitor já está no limite [0.08ms]
    (pass) devolver > no prazo: sem multa e o exemplar volta a estar disponível [0.16ms]
    (pass) devolver > com 7 dias de atraso: 140 cêntimos [0.05ms]
    (pass) devolver > com 47 dias de atraso, a multa fica nos 500 cêntimos [0.03ms]
    (pass) devolver > não se devolve duas vezes [0.91ms]
    -----------------|---------|---------|-------------------
    File             | % Funcs | % Lines | Uncovered Line #s
    -----------------|---------|---------|-------------------
    All files        |  100.00 |  100.00 |
     exercicio-32.ts |  100.00 |  100.00 |
    -----------------|---------|---------|-------------------

     8 pass
     0 fail
     10 expect() calls
    Ran 8 tests across 1 file. [24.00ms]

Sem o teste dos 47 dias, a tabela já mostrava 100% de linhas e funções: a linha com `Math.min(atraso * 20, 500)` corria em todas as devoluções, mas nenhum teste chegava ao limite de 500 cêntimos. Se alguém trocasse o 500 por 5000, todos os testes continuavam a passar. Cobertura a 100% quer dizer que todas as linhas correram, não que todas as regras foram verificadas.

**Critérios:** o fake implementa a interface `Repositorio` e é criado de novo em cada teste; as três recusas de `requisitar` e a de `devolver` estão testadas; a multa de 140 cêntimos para 7 dias está certa; a resposta à pergunta aponta o limite de 500 cêntimos e o teste novo verifica-o.

## Módulo 08 · TDD e estratégias de teste

### Exercício 33

Uma lista de testes possível: um adulto sem empréstimos; um adulto com 5; um adulto com 4; um leitor infantil com 3; os estudantes com 7 e 8. O primeiro teste, sozinho em `exercicio-33.test.ts`, falha porque o ficheiro da função ainda não existe (cortei o caminho completo da pasta):

    # Unhandled error between tests
    -------------------------------
    error: Cannot find module './exercicio-33.ts' from '...\exercicio-33.test.ts'

O verde mais simples é `return false`, com os dois parâmetros prefixados por `_` para o linter não se queixar. O segundo teste, o do adulto com 5, dá vermelho (cortei as linhas do código e a do caminho):

    error: expect(received).toBe(expected)

    Expected: true
    Received: false

    (fail) atingiuOLimite > um adulto com 5 empréstimos ativos atingiu o limite [15.44ms]

     1 pass
     1 fail

O verde seguinte é `return ativos >= 5;`, e o teste do adulto com 4 passa à primeira. O do leitor infantil com 3 obriga a usar o tipo, porque o 5 fixo já não chega (mesmos cortes):

    error: expect(received).toBe(expected)

    Expected: true
    Received: false

    (fail) atingiuOLimite > um leitor infantil atinge o limite aos 3 [15.60ms]

     3 pass
     1 fail

Com a tabela de limites, os quatro passam, e o passo de refatorizar acrescenta o `test.each` com os casos que faltavam. A versão final:

    // Exercício 33: o limite de empréstimos ativos, escrito com TDD
    export type TipoDeLeitor = "adulto" | "estudante" | "infantil";

    const LIMITE_DE_EMPRESTIMOS: Readonly<Record<TipoDeLeitor, number>> = {
      adulto: 5,
      estudante: 8,
      infantil: 3,
    };

    export function atingiuOLimite(tipo: TipoDeLeitor, ativos: number): boolean {
      return ativos >= LIMITE_DE_EMPRESTIMOS[tipo];
    }

Os testes, em `exercicio-33.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { atingiuOLimite } from "./exercicio-33.ts";

    describe("atingiuOLimite", () => {
      test("um adulto sem empréstimos não atingiu o limite", () => {
        expect(atingiuOLimite("adulto", 0)).toBe(false);
      });

      test("um adulto com 5 empréstimos ativos atingiu o limite", () => {
        expect(atingiuOLimite("adulto", 5)).toBe(true);
      });

      test("um adulto com 4 ainda pode levar mais um", () => {
        expect(atingiuOLimite("adulto", 4)).toBe(false);
      });

      test("um leitor infantil atinge o limite aos 3", () => {
        expect(atingiuOLimite("infantil", 3)).toBe(true);
      });

      test.each([
        ["estudante", 7, false],
        ["estudante", 8, true],
        ["infantil", 2, false],
      ] as const)("%s com %p ativos: atingiu = %p", (tipo, ativos, esperado) => {
        expect(atingiuOLimite(tipo, ativos)).toBe(esperado);
      });
    });

Executa com bun test exercicio-33.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-33.test.ts:
    (pass) atingiuOLimite > um adulto sem empréstimos não atingiu o limite [0.05ms]
    (pass) atingiuOLimite > um adulto com 5 empréstimos ativos atingiu o limite [0.01ms]
    (pass) atingiuOLimite > um adulto com 4 ainda pode levar mais um
    (pass) atingiuOLimite > um leitor infantil atinge o limite aos 3
    (pass) atingiuOLimite > estudante com 7 ativos: atingiu = false [0.01ms]
    (pass) atingiuOLimite > estudante com 8 ativos: atingiu = true
    (pass) atingiuOLimite > infantil com 2 ativos: atingiu = false

     7 pass
     0 fail
     7 expect() calls
    Ran 7 tests across 1 file. [19.00ms]

**Critérios:** cada teste foi visto a falhar antes de passar (ou passou à primeira e ficou, por prender um limite); o primeiro verde é a resposta fingida; o tipo só entra no código quando um teste o exige; os limites ficam numa tabela tipada por `TipoDeLeitor`, sem `if` por tipo.

### Exercício 34

A restrição `UNIQUE (livro_id, leitor_id)` põe a regra na base de dados, que a aplica mesmo a quem escreva nela por outro caminho. O `ORDER BY data, id` dá uma ordem total: sem o desempate pelo id, a ordem de duas reservas no mesmo dia ficaria ao critério do SQLite. Os nomes das colunas ficam em snake_case na base de dados e em camelCase no TypeScript, e a conversão faz-se num só sítio.

    // Exercício 34: a fila de reservas guardada em bun:sqlite
    import type { Database } from "bun:sqlite";

    export interface Reserva {
      id: string;
      livroId: string;
      leitorId: number;
      data: string;
    }

    export function criarTabela(db: Database): void {
      db.run(`
        CREATE TABLE reservas (
          id TEXT PRIMARY KEY,
          livro_id TEXT NOT NULL,
          leitor_id INTEGER NOT NULL,
          data TEXT NOT NULL,
          UNIQUE (livro_id, leitor_id)
        )`);
    }

    export function reservar(db: Database, r: Reserva): void {
      db.query("INSERT INTO reservas VALUES (?, ?, ?, ?)").run(
        r.id,
        r.livroId,
        r.leitorId,
        r.data,
      );
    }

    // Por data e, no mesmo dia, por id: a ordem nunca depende do acaso.
    export function filaDeReservas(db: Database, livroId: string): Reserva[] {
      return db
        .query<
          { id: string; livro_id: string; leitor_id: number; data: string },
          [string]
        >(
          `SELECT id, livro_id, leitor_id, data FROM reservas
           WHERE livro_id = ? ORDER BY data, id`,
        )
        .all(livroId)
        .map((l) => ({
          id: l.id,
          livroId: l.livro_id,
          leitorId: l.leitor_id,
          data: l.data,
        }));
    }

Os testes, em `exercicio-34.test.ts`:

    import { Database } from "bun:sqlite";
    import { afterEach, beforeEach, describe, expect, test } from "bun:test";
    import { criarTabela, filaDeReservas, reservar } from "./exercicio-34.ts";

    let db: Database;

    beforeEach(() => {
      db = new Database(":memory:");
      criarTabela(db);
      // As reservas do curso, guardadas fora de ordem de propósito.
      reservar(db, { id: "R03", livroId: "L03", leitorId: 1, data: "2026-12-11" });
      reservar(db, { id: "R02", livroId: "L05", leitorId: 5, data: "2026-12-10" });
      reservar(db, { id: "R01", livroId: "L03", leitorId: 3, data: "2026-12-03" });
    });

    afterEach(() => {
      db.close();
    });

    describe("filaDeReservas", () => {
      test("a fila do L03 começa pela Carla, que reservou primeiro", () => {
        expect(filaDeReservas(db, "L03").map((r) => r.leitorId)).toEqual([3, 1]);
      });

      test("devolve as reservas completas, com os nomes do domínio", () => {
        expect(filaDeReservas(db, "L05")).toEqual([
          { id: "R02", livroId: "L05", leitorId: 5, data: "2026-12-10" },
        ]);
      });

      test("um livro sem reservas tem a fila vazia", () => {
        expect(filaDeReservas(db, "L01")).toEqual([]);
      });

      test("no mesmo dia desempata pelo id", () => {
        reservar(db, {
          id: "R05",
          livroId: "L09",
          leitorId: 2,
          data: "2026-12-14",
        });
        reservar(db, {
          id: "R04",
          livroId: "L09",
          leitorId: 6,
          data: "2026-12-14",
        });
        expect(filaDeReservas(db, "L09").map((r) => r.id)).toEqual(["R04", "R05"]);
      });

      test("a base de dados recusa a mesma pessoa duas vezes na fila", () => {
        const repetida = {
          id: "R09",
          livroId: "L03",
          leitorId: 3,
          data: "2026-12-15",
        };
        expect(() => reservar(db, repetida)).toThrow("UNIQUE constraint failed");
      });
    });

Executa com bun test exercicio-34.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-34.test.ts:
    (pass) filaDeReservas > a fila do L03 começa pela Carla, que reservou primeiro [1.95ms]
    (pass) filaDeReservas > devolve as reservas completas, com os nomes do domínio [0.47ms]
    (pass) filaDeReservas > um livro sem reservas tem a fila vazia [0.31ms]
    (pass) filaDeReservas > no mesmo dia desempata pelo id [0.66ms]
    (pass) filaDeReservas > a base de dados recusa a mesma pessoa duas vezes na fila [0.37ms]

     5 pass
     0 fail
     5 expect() calls
    Ran 5 tests across 1 file. [32.00ms]

**Critérios:** a base de dados é `":memory:"` e nova em cada teste, e fecha-se no `afterEach`; as reservas entram fora de ordem e saem por data; o desempate pelo id está testado; a recusa da reserva repetida vem da base de dados, verificada com a mensagem `UNIQUE constraint failed`.

### Exercício 35

As contas fazem-se em dias UTC, como no módulo 07: a data passa a um número de dias desde 1970, soma-se e volta a texto. O gerador fica num ficheiro à parte, para os dois ficheiros de teste o partilharem.

    // Exercício 35: somar dias a uma data ISO, em dias UTC
    const MS_POR_DIA = 24 * 60 * 60 * 1000;

    function diaUTC(data: string): number {
      return Date.parse(`${data}T00:00:00Z`) / MS_POR_DIA;
    }

    export function somarDias(data: string, dias: number): string {
      return new Date((diaUTC(data) + dias) * MS_POR_DIA)
        .toISOString()
        .slice(0, 10);
    }

    export function diasEntre(inicio: string, fim: string): number {
      return diaUTC(fim) - diaUTC(inicio);
    }

    // A versão ingénua, em hora local, só para comparar nos testes.
    export function somarDiasIngenuo(data: string, dias: number): string {
      const instante = new Date(`${data}T00:00`);
      instante.setDate(instante.getDate() + dias);
      return instante.toISOString().slice(0, 10);
    }

O gerador, em `gerador.ts`:

    // Gerador pseudoaleatório mulberry32: a mesma semente dá os mesmos números.
    export function criarGerador(semente: number): (max: number) => number {
      let estado = semente >>> 0;
      return (max) => {
        estado = (estado + 0x6d2b79f5) >>> 0;
        let t = estado;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return Math.floor((((t ^ (t >>> 14)) >>> 0) / 4294967296) * max);
      };
    }

As propriedades, em `exercicio-35.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { diasEntre, somarDias } from "./exercicio-35.ts";
    import { criarGerador } from "./gerador.ts";

    const SEMENTE = 35;
    const inteiro = criarGerador(SEMENTE);
    const inicio = Date.parse("2026-01-01T00:00:00Z");

    // 500 casos: um dia entre 2026 e 2030 e dois saltos entre -400 e 400 dias.
    const casos = Array.from({ length: 500 }, () => ({
      data: new Date(inicio + inteiro(1826) * 86_400_000)
        .toISOString()
        .slice(0, 10),
      a: inteiro(801) - 400,
      b: inteiro(801) - 400,
    }));

    describe(`somarDias, com a semente ${SEMENTE}`, () => {
      test("dá sempre uma data ISO real", () => {
        const contraexemplo = casos.find(({ data, a }) => {
          const r = somarDias(data, a);
          return !/^\d{4}-\d{2}-\d{2}$/.test(r) || Number.isNaN(Date.parse(r));
        });
        expect(contraexemplo).toBeUndefined();
      });

      test("somar 0 dias não muda a data", () => {
        expect(
          casos.find(({ data }) => somarDias(data, 0) !== data),
        ).toBeUndefined();
      });

      test("diasEntre desfaz somarDias", () => {
        const contraexemplo = casos.find(
          ({ data, a }) => diasEntre(data, somarDias(data, a)) !== a,
        );
        expect(contraexemplo).toBeUndefined();
      });

      test("somar a e depois b é o mesmo que somar a + b", () => {
        const contraexemplo = casos.find(
          ({ data, a, b }) =>
            somarDias(somarDias(data, a), b) !== somarDias(data, a + b),
        );
        expect(contraexemplo).toBeUndefined();
      });
    });

Executa com bun test exercicio-35.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-35.test.ts:
    (pass) somarDias, com a semente 35 > dá sempre uma data ISO real [0.87ms]
    (pass) somarDias, com a semente 35 > somar 0 dias não muda a data [0.25ms]
    (pass) somarDias, com a semente 35 > diasEntre desfaz somarDias [0.65ms]
    (pass) somarDias, com a semente 35 > somar a e depois b é o mesmo que somar a + b [0.70ms]

     4 pass
     0 fail
     4 expect() calls
    Ran 4 tests across 1 file. [23.00ms]

O teste da versão ingénua, em `exercicio-35-ingenuo.test.ts`, muda o fuso horário dentro do próprio ficheiro, como no módulo 06:

    import { expect, test } from "bun:test";
    import { somarDiasIngenuo } from "./exercicio-35.ts";
    import { criarGerador } from "./gerador.ts";

    process.env.TZ = "Europe/Lisbon";
    const inteiro = criarGerador(35);
    const inicio = Date.parse("2026-01-01T00:00:00Z");
    const datas = Array.from({ length: 500 }, () =>
      new Date(inicio + inteiro(1826) * 86_400_000).toISOString().slice(0, 10),
    );

    test("a versão ingénua também não muda a data quando soma 0 dias", () => {
      const contraexemplo = datas.find(
        (data) => somarDiasIngenuo(data, 0) !== data,
      );
      expect(contraexemplo).toBeUndefined();
    });

O bun test exercicio-35-ingenuo.test.ts falha (cortei as linhas do código e a do caminho):

    error: expect(received).toBeUndefined()

    Received: "2028-07-11"

    (fail) a versão ingénua também não muda a data quando soma 0 dias [2.63ms]

     0 pass
     1 fail

O contraexemplo é uma data de verão. Em julho, Lisboa está uma hora à frente de UTC, e a meia-noite local de 11 de julho é às 23:00 UTC de 10 de julho: o `toISOString()`, que escreve em UTC, dá o dia anterior. Em janeiro a hora de Lisboa coincide com UTC e o defeito não aparece, por isso um exemplo escrito à mão em dezembro nunca o mostraria. A propriedade mais simples da lista, somar 0 dias, foi a que o encontrou.

**Critérios:** a semente é fixa e aparece no nome do `describe`; os casos cobrem saltos negativos e anos bissextos (2028); cada propriedade procura o primeiro contraexemplo com `find`; a explicação do contraexemplo fala do fuso horário e da hora de verão.

### Exercício 36

Cada mutante é uma função com a mesma assinatura da multa, e o avaliador procura, para cada um, o primeiro caso da suite cujo resultado mude. A suite fraca só tem adultos e estudantes com poucos dias, e por isso não vê a taxa infantil, o teto de 500 nem as devoluções antecipadas.

    // Exercício 36: um avaliador de mutantes para a multa
    export type Tipo = "adulto" | "estudante" | "infantil";
    export type Multa = (tipo: Tipo, diasDeAtraso: number) => number;
    export type Caso = [nome: string, tipo: Tipo, dias: number, esperado: number];

    const taxa = (tipo: Tipo) => (tipo === "infantil" ? 10 : 20);

    export const multaCent: Multa = (tipo, dias) =>
      Math.min(Math.max(0, dias) * taxa(tipo), 500);

    export const mutantes: [string, Multa][] = [
      ["min passa a max", (t, d) => Math.max(Math.max(0, d) * taxa(t), 500)],
      [
        "=== passa a !==",
        (t, d) => Math.min(Math.max(0, d) * (t !== "infantil" ? 10 : 20), 500),
      ],
      ["infantil paga 20", (_t, d) => Math.min(Math.max(0, d) * 20, 500)],
      ["500 passa a 5000", (t, d) => Math.min(Math.max(0, d) * taxa(t), 5000)],
      ["sem Math.max(0, ...)", (t, d) => Math.min(d * taxa(t), 500)],
    ];

    export const suiteFraca: Caso[] = [
      ["adulto, 3 dias", "adulto", 3, 60],
      ["estudante, 7 dias", "estudante", 7, 140],
    ];

    export const suiteForte: Caso[] = [
      ...suiteFraca,
      ["infantil, 4 dias", "infantil", 4, 40],
      ["adulto, 47 dias: fica nos 500", "adulto", 47, 500],
      ["devolvido 2 dias antes", "adulto", -2, 0],
    ];

    // Para cada mutante, o nome do primeiro caso que o mata, ou null.
    export function avaliar(suite: Caso[]): [string, string | null][] {
      return mutantes.map(([nome, mutante]) => {
        const assassino = suite.find(
          ([, tipo, dias, esperado]) => mutante(tipo, dias) !== esperado,
        );
        return [nome, assassino ? assassino[0] : null];
      });
    }

    function mostrar(titulo: string, suite: Caso[]): void {
      const resultados = avaliar(suite);
      const mortos = resultados.filter(([, assassino]) => assassino !== null);
      console.log(`${titulo}: ${mortos.length} de ${resultados.length} mortos`);
      for (const [nome, assassino] of resultados) {
        console.log(`  ${nome.padEnd(22)} ${assassino ?? "SOBREVIVEU"}`);
      }
    }

    if (import.meta.main) {
      mostrar("Suite fraca", suiteFraca);
      mostrar("Suite forte", suiteForte);
    }

Executa com bun run exercicio-36.ts:

    Suite fraca: 2 de 5 mortos
      min passa a max        adulto, 3 dias
      === passa a !==        adulto, 3 dias
      infantil paga 20       SOBREVIVEU
      500 passa a 5000       SOBREVIVEU
      sem Math.max(0, ...)   SOBREVIVEU
    Suite forte: 5 de 5 mortos
      min passa a max        adulto, 3 dias
      === passa a !==        adulto, 3 dias
      infantil paga 20       infantil, 4 dias
      500 passa a 5000       adulto, 47 dias: fica nos 500
      sem Math.max(0, ...)   devolvido 2 dias antes

Os testes, em `exercicio-36.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { avaliar, multaCent, suiteForte } from "./exercicio-36.ts";

    describe("a suite forte", () => {
      test.each(suiteForte)(
        "passa na multa verdadeira: %s",
        (_n, t, d, esperado) => {
          expect(multaCent(t, d)).toBe(esperado);
        },
      );

      test("mata todos os mutantes", () => {
        const sobreviventes = avaliar(suiteForte).filter(([, a]) => a === null);
        expect(sobreviventes).toEqual([]);
      });
    });

Executa com bun test exercicio-36.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-36.test.ts:
    (pass) a suite forte > passa na multa verdadeira: adulto, 3 dias [0.15ms]
    (pass) a suite forte > passa na multa verdadeira: estudante, 7 dias
    (pass) a suite forte > passa na multa verdadeira: infantil, 4 dias
    (pass) a suite forte > passa na multa verdadeira: adulto, 47 dias: fica nos 500
    (pass) a suite forte > passa na multa verdadeira: devolvido 2 dias antes
    (pass) a suite forte > mata todos os mutantes [0.42ms]

     6 pass
     0 fail
     6 expect() calls
    Ran 6 tests across 1 file. [19.00ms]

**Critérios:** há pelo menos cinco mutantes, cada um com uma só alteração; a suite forte passa primeiro na multa verdadeira (um caso errado mataria os mutantes pelas razões erradas); cada caso novo da suite forte mata um sobrevivente e tem um nome que diz o que prende; o teste falha se um mutante sobreviver.

## Módulo 09 · Refatorização, código legado e dívida técnica

### Exercício 37

Os cheiros e as refatorizações que os tratam:

| Cheiro | Onde | Refatorização |
|---|---|---|
| Nomes de uma letra | `d`, `v`, `t`, `h`, `dl` | Renomear variável |
| Números mágicos | 86400000, 20, 10, 500 e 3 | Substituir por constante com nome |
| Lista longa de parâmetros | quatro strings seguidas, fáceis de trocar | Introduzir objeto parâmetro |
| Obsessão por primitivos | o tipo de leitor é uma `string` qualquer | Substituir primitivo por tipo |
| Código duplicado | a saudação escrita duas vezes | Extrair função |
| Regra escondida | a multa calculada no meio do texto | Extrair função |
| Valor especial | `""` quer dizer «sem aviso» | Fica registado como dívida (mudá-lo muda o comportamento) |

Os textos de caracterização saem de uma execução da função antiga (o ficheiro tem um bloco `import.meta.main` com os cinco casos). O aviso do Filipe, «acaba dentro de 0 dias», é estranho, mas é o que o código faz: o teste guarda-o e o comentário manda-o para a lista da dívida. A versão nova:

    // Exercício 37: o aviso de prazo, refatorizado sem mudar o texto
    export type TipoDeLeitor = "adulto" | "estudante" | "infantil";

    const MS_POR_DIA = 24 * 60 * 60 * 1000;
    const MULTA_POR_DIA_CENT: Readonly<Record<TipoDeLeitor, number>> = {
      adulto: 20,
      estudante: 20,
      infantil: 10,
    };
    const MULTA_MAXIMA_CENT = 500;
    const DIAS_DE_AVISO_ANTES = 3;

    export interface PedidoDeAviso {
      nome: string;
      dataLimite: string;
      hoje: string;
      tipo: TipoDeLeitor;
    }

    function diasDeAtraso(dataLimite: string, hoje: string): number {
      return (Date.parse(hoje) - Date.parse(dataLimite)) / MS_POR_DIA;
    }

    function multaCent(tipo: TipoDeLeitor, dias: number): number {
      return Math.min(dias * MULTA_POR_DIA_CENT[tipo], MULTA_MAXIMA_CENT);
    }

    function saudacao(nome: string): string {
      return `Caro(a) ${nome}, o empréstimo`;
    }

    // Devolve "" quando não há aviso, como o código antigo.
    export function textoDoAviso(pedido: PedidoDeAviso): string {
      const { nome, dataLimite, hoje, tipo } = pedido;
      const atraso = diasDeAtraso(dataLimite, hoje);
      if (atraso > 0) {
        const multa = (multaCent(tipo, atraso) / 100).toFixed(2);
        const texto = `está atrasado ${atraso} dias. Multa: ${multa} euros.`;
        return `${saudacao(nome)} ${texto}`;
      }
      if (-atraso < DIAS_DE_AVISO_ANTES) {
        return `${saudacao(nome)} acaba dentro de ${-atraso} dias.`;
      }
      return "";
    }

Os testes, em `exercicio-37.test.ts`, correm contra as duas versões:

    import { describe, expect, test } from "bun:test";
    import { aviso } from "./exercicio-37-antigo.ts";
    import { textoDoAviso, type TipoDeLeitor } from "./exercicio-37.ts";

    // Textos copiados de uma execução de exercicio-37-antigo.ts.
    const casos: [string, string, string, TipoDeLeitor, string][] = [
      [
        "Eva",
        "2026-12-08",
        "2026-12-15",
        "estudante",
        "Caro(a) Eva, o empréstimo está atrasado 7 dias. Multa: 1.40 euros.",
      ],
      [
        "Henrique",
        "2026-12-16",
        "2027-03-01",
        "infantil",
        "Caro(a) Henrique, o empréstimo está atrasado 75 dias. Multa: 5.00 euros.",
      ],
      [
        "Ana",
        "2026-12-24",
        "2026-12-22",
        "adulto",
        "Caro(a) Ana, o empréstimo acaba dentro de 2 dias.",
      ],
      // Estranho, mas é o que o código faz hoje: fica na lista da dívida.
      [
        "Filipe",
        "2026-12-15",
        "2026-12-15",
        "adulto",
        "Caro(a) Filipe, o empréstimo acaba dentro de 0 dias.",
      ],
      ["Bruno", "2026-12-19", "2026-12-15", "estudante", ""],
    ];

    const versoes = [
      [
        "antiga",
        (n: string, dl: string, h: string, t: TipoDeLeitor) => aviso(n, dl, h, t),
      ],
      [
        "nova",
        (nome: string, dataLimite: string, hoje: string, tipo: TipoDeLeitor) =>
          textoDoAviso({ nome, dataLimite, hoje, tipo }),
      ],
    ] as const;

    describe.each(versoes)("aviso, versão %s", (_versao, avisar) => {
      test.each(casos)("%s, limite %s, hoje %s", (nome, dl, h, tipo, esperado) => {
        expect(avisar(nome, dl, h, tipo)).toBe(esperado);
      });
    });

Executa com bun test exercicio-37.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-37.test.ts:
    (pass) aviso, versão antiga > Eva, limite 2026-12-08, hoje 2026-12-15 [0.17ms]
    (pass) aviso, versão antiga > Henrique, limite 2026-12-16, hoje 2027-03-01 [0.01ms]
    (pass) aviso, versão antiga > Ana, limite 2026-12-24, hoje 2026-12-22
    (pass) aviso, versão antiga > Filipe, limite 2026-12-15, hoje 2026-12-15
    (pass) aviso, versão antiga > Bruno, limite 2026-12-19, hoje 2026-12-15
    (pass) aviso, versão nova > Eva, limite 2026-12-08, hoje 2026-12-15 [0.16ms]
    (pass) aviso, versão nova > Henrique, limite 2026-12-16, hoje 2027-03-01
    (pass) aviso, versão nova > Ana, limite 2026-12-24, hoje 2026-12-22
    (pass) aviso, versão nova > Filipe, limite 2026-12-15, hoje 2026-12-15
    (pass) aviso, versão nova > Bruno, limite 2026-12-19, hoje 2026-12-15

     10 pass
     0 fail
     10 expect() calls
    Ran 10 tests across 1 file. [18.00ms]

E as medidas, com bun lint --rule 'complexity: [warn, {max: 3}]' --rule 'max-params: warn' exercicio-37-antigo.ts exercicio-37.ts (cortei as linhas do código):

    warn: Function 'aviso' has too many parameters (4). Maximum allowed is 3.  @typescript-eslint/max-params
       at exercicio-37-antigo.ts:1:8

    warn: Function 'aviso' has a complexity of 5. Maximum allowed is 3.  complexity
       at exercicio-37-antigo.ts:1:8

    2 problems (0 errors, 2 warnings)
    Linted 2 files [8.12ms]

A versão nova não aparece: `textoDoAviso` tem complexidade 3 e um só parâmetro.

**Critérios:** a tabela tem pelo menos cinco cheiros com nomes de refatorizações do catálogo; os testes de caracterização foram escritos antes da versão nova e correm contra as duas; o texto de cada aviso fica igual, letra a letra, incluindo o «0 dias»; não sobra nenhum número mágico.

### Exercício 38

A versão nova é a mesma função com duas costuras: os dados e o dia passam a parâmetros da função pura `relatorio`, e o relógio entra na antiga como parâmetro opcional. No teu projeto editavas o próprio ficheiro; aqui ficam os dois lado a lado, para os testes de caracterização correrem contra ambos.

    // Exercício 38: abrir pontos de costura no relatório de atrasos
    import type { Emprestimo } from "./exercicio-38-antigo.ts";

    const emprestimos: Emprestimo[] = [
      { id: "P04", leitorId: 5, dataLimite: "2026-12-08", dataDevolucao: null },
      {
        id: "P05",
        leitorId: 3,
        dataLimite: "2026-12-09",
        dataDevolucao: "2026-12-12",
      },
      { id: "P06", leitorId: 6, dataLimite: "2026-12-15", dataDevolucao: null },
      { id: "P07", leitorId: 2, dataLimite: "2026-12-19", dataDevolucao: null },
      { id: "P10", leitorId: 8, dataLimite: "2026-12-16", dataDevolucao: null },
    ];

    export type Relogio = () => Date;

    // A função nova: os dados e o dia entram como parâmetros.
    export function relatorio(lista: readonly Emprestimo[], hoje: string): string {
      const linhas = lista
        .filter((e) => e.dataDevolucao === null && e.dataLimite < hoje)
        .map((e) => `${e.id} (leitor ${e.leitorId})\n`);
      return linhas.length === 0 ? "Sem atrasos." : linhas.join("");
    }

    // A assinatura antiga continua a funcionar para quem a chama, e o relógio
    // pode ser trocado nos testes (o valor por omissão é o do sistema).
    export function relatorioDeAtrasos(
      relogio: Relogio = () => new Date(),
    ): string {
      return relatorio(emprestimos, relogio().toISOString().slice(0, 10));
    }

Os testes, em `exercicio-38.test.ts`:

    import { afterEach, describe, expect, setSystemTime, test } from "bun:test";
    import { relatorioDeAtrasos as antigo } from "./exercicio-38-antigo.ts";
    import { relatorio, relatorioDeAtrasos as novo } from "./exercicio-38.ts";

    // Caracterização: sem costura, só mudando o relógio do sistema.
    describe.each([
      ["antiga", antigo],
      ["nova", () => novo()],
    ] as const)("relatorioDeAtrasos, versão %s", (_versao, relatorioDeAtrasos) => {
      afterEach(() => {
        setSystemTime();
      });

      test.each([
        ["2026-12-01T10:00:00Z", "Sem atrasos."],
        ["2026-12-15T10:00:00Z", "P04 (leitor 5)\n"],
        [
          "2026-12-17T10:00:00Z",
          "P04 (leitor 5)\nP06 (leitor 6)\nP10 (leitor 8)\n",
        ],
      ])("em %s", (instante, esperado) => {
        setSystemTime(new Date(instante));
        expect(relatorioDeAtrasos()).toBe(esperado);
      });
    });

    // Com as costuras, os testes novos já não precisam de mexer no relógio.
    describe("relatorio, com os dados e o dia como parâmetros", () => {
      test("um empréstimo que acaba hoje ainda não aparece", () => {
        const lista = [
          { id: "P20", leitorId: 1, dataLimite: "2027-01-05", dataDevolucao: null },
        ];
        expect(relatorio(lista, "2027-01-05")).toBe("Sem atrasos.");
      });

      test("um empréstimo já devolvido nunca aparece", () => {
        const lista = [
          {
            id: "P21",
            leitorId: 2,
            dataLimite: "2027-01-01",
            dataDevolucao: "2027-01-03",
          },
        ];
        expect(relatorio(lista, "2027-02-01")).toBe("Sem atrasos.");
      });

      test("o relógio entra pela costura nova", () => {
        expect(novo(() => new Date("2026-12-16T10:00:00Z"))).toBe(
          "P04 (leitor 5)\nP06 (leitor 6)\n",
        );
      });
    });

Executa com bun test exercicio-38.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-38.test.ts:
    (pass) relatorioDeAtrasos, versão antiga > em 2026-12-01T10:00:00Z [0.17ms]
    (pass) relatorioDeAtrasos, versão antiga > em 2026-12-15T10:00:00Z [0.02ms]
    (pass) relatorioDeAtrasos, versão antiga > em 2026-12-17T10:00:00Z
    (pass) relatorioDeAtrasos, versão nova > em 2026-12-01T10:00:00Z [0.18ms]
    (pass) relatorioDeAtrasos, versão nova > em 2026-12-15T10:00:00Z [0.03ms]
    (pass) relatorioDeAtrasos, versão nova > em 2026-12-17T10:00:00Z [0.01ms]
    (pass) relatorio, com os dados e o dia como parâmetros > um empréstimo que acaba hoje ainda não aparece [0.02ms]
    (pass) relatorio, com os dados e o dia como parâmetros > um empréstimo já devolvido nunca aparece [0.02ms]
    (pass) relatorio, com os dados e o dia como parâmetros > o relógio entra pela costura nova [0.03ms]

     9 pass
     0 fail
     9 expect() calls
    Ran 9 tests across 1 file. [37.00ms]

**Critérios:** os testes de caracterização usam `setSystemTime` e repõem o relógio no `afterEach`; correm contra as duas versões com os mesmos dias; quem chama `relatorioDeAtrasos()` sem argumentos não muda nada; os testes novos não tocam no relógio do sistema.

### Exercício 39

Com os testes escritos e o código ainda por mudar, o bun test ./09-Refatorizacao-e-Divida-Tecnica/exemplos/exercicio-39.test.ts falha nos dois testes de recusa (mostro o primeiro; cortei as linhas do código e a do caminho):

    error: expect(received).toBe(expected)

    Expected: "RECUSADO"
    Received: "RENOVADO ATE 2027-01-02"

    (fail) renovar, com a regra das reservas > recusa o P07, porque a Eva reservou o L05 [15.44ms]
    error: expect(received).toBe(expected)

A correção acrescenta uma função que encontra o livro do exemplar emprestado e procura reservas para ele, e uma linha no `renovar`. O comentário `// DÍVIDA:` sai, porque a dívida está paga. As partes que mudaram em `exercicio-39.ts`:

    // O livro é o do exemplar emprestado: as reservas são por livro.
    function livroTemReservas(b: Biblioteca, emprestimo: Emprestimo): boolean {
      const exemplar = b.exemplares.find((x) => x.id === emprestimo.exemplarId);
      return b.reservas.some((r) => r.livroId === exemplar?.livroId);
    }

    export function renovar(b: Biblioteca, id: string, dia: string): string {
      const emprestimo = emprestimoAtivo(b, id);
      if (!emprestimo) return "ERRO";
      const jaRenovou = emprestimo.renovacoes >= REGRAS.maxRenovacoes;
      if (jaRenovou || diasDeAtraso(emprestimo, dia) > 0) return "RECUSADO";
      if (livroTemReservas(b, emprestimo)) return "RECUSADO";

Os testes, em `exercicio-39.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { carregarBiblioteca } from "../../00-Introducao/exemplos/biblioteca.ts";
    import { renovar } from "./exercicio-39.ts";

    const porId = (b: ReturnType<typeof carregarBiblioteca>, id: string) =>
      b.emprestimos.find((e) => e.id === id);

    describe("renovar, com a regra das reservas", () => {
      test("recusa o P07, porque a Eva reservou o L05", () => {
        const b = carregarBiblioteca();
        expect(renovar(b, "P07", "2026-12-15")).toBe("RECUSADO");
        expect(porId(b, "P07")).toMatchObject({
          dataLimite: "2026-12-19",
          renovacoes: 0,
        });
      });

      test("recusa o P06, porque o L03 tem duas reservas", () => {
        expect(renovar(carregarBiblioteca(), "P06", "2026-12-14")).toBe("RECUSADO");
      });

      test("continua a renovar o P09, porque ninguém reservou o L08", () => {
        const resultado = renovar(carregarBiblioteca(), "P09", "2026-12-15");
        expect(resultado).toBe("RENOVADO ATE 2027-01-07");
      });

      test("renova o P07 quando a reserva do L05 deixa de existir", () => {
        const b = carregarBiblioteca();
        b.reservas = b.reservas.filter((r) => r.livroId !== "L05");
        expect(renovar(b, "P07", "2026-12-15")).toBe("RENOVADO ATE 2027-01-02");
      });
    });

Executa outra vez:

    bun test v1.5.0 (9749a871a)

    09-Refatorizacao-e-Divida-Tecnica\exemplos\exercicio-39.test.ts:
    (pass) renovar, com a regra das reservas > recusa o P07, porque a Eva reservou o L05 [0.50ms]
    (pass) renovar, com a regra das reservas > recusa o P06, porque o L03 tem duas reservas [0.06ms]
    (pass) renovar, com a regra das reservas > continua a renovar o P09, porque ninguém reservou o L08 [0.07ms]
    (pass) renovar, com a regra das reservas > renova o P07 quando a reserva do L05 deixa de existir [0.08ms]

     4 pass
     0 fail
     5 expect() calls
    Ran 4 tests across 1 file. [20.00ms]

Se correres os testes de caracterização do exemplo 03 contra esta versão (troquei o import de `./02-refatorizado.ts` por `./exercicio-39.ts` numa cópia do ficheiro), falha exatamente a linha que tinha o comentário «Contra a regra» (sem as linhas do código e do caminho):

    error: expect(received).toBe(expected)

    Expected: "RENOVADO ATE 2027-01-02"
    Received: "RECUSADO"

    (fail) tratar, versão refatorizado > P07 em 2026-12-15, renovar true: RENOVADO ATE 2027-01-02 [0.36ms]

     21 pass
     1 fail

É o que se quer: a única diferença de comportamento é a combinada. Os testes de caracterização cumpriram a sua função e, agora que o comportamento muda de propósito, a linha do P07 passa a esperar `RECUSADO` na versão nova (e fica como estava na herdada, se ela ainda existir). Uma alteração destas vai num commit à parte, com uma mensagem que diga que o comportamento mudou.

**Critérios:** os testes foram vistos a falhar antes da correção; a reserva procura-se pelo livro do exemplar, não pelo exemplar; um empréstimo recusado fica exatamente como estava; o teste do P09 prova que a correção não recusa tudo; a explicação distingue refatorizar (o 03 passa) de mudar o comportamento (o 03 muda, de propósito).

### Exercício 40

A marca no tipo faz com que uma `string` qualquer não passe por `DataISO` sem passar por `dataISO`, que verifica se a data existe. A janela deslizante experimenta primeiro o século 21 e recua para o 20 se a data cair no futuro: em 2026, «20» é 2020 e «27» é 1927, e em 2027 um «27» que já passou passa a ser 2027 sem ninguém mexer no código, o que uma janela fixa não faz. Tem um limite, que fica escrito na lista da dívida: parte do princípio de que nenhum leitor tem 100 anos ou mais (uma leitora nascida em maio de 1920 seria lida como 2020). A correção completa é o sistema antigo exportar os quatro dígitos.

    // Exercício 40: migrar datas de nascimento com o ano em dois dígitos
    export type DataISO = string & { readonly marca: "DataISO" };

    // A única porta de entrada para uma DataISO: só passa uma data real.
    export function dataISO(texto: string): DataISO | null {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(texto)) return null;
      const instante = new Date(`${texto}T00:00:00Z`);
      if (Number.isNaN(instante.getTime())) return null;
      // O Date aceita 2027-02-29 e passa-o a 1 de março: compara o texto.
      const real = instante.toISOString().slice(0, 10) === texto;
      return real ? (texto as DataISO) : null;
    }

    // Janela deslizante: o século mais recente que não dá uma data no futuro.
    export function converterNascimento(
      antiga: string,
      hoje: DataISO,
    ): DataISO | null {
      const partes = /^(\d{2})\/(\d{2})\/(\d{2})$/.exec(antiga);
      if (!partes) return null;
      const [, dia, mes, aa] = partes;
      for (const seculo of ["20", "19"]) {
        const data = dataISO(`${seculo}${aa}-${mes}-${dia}`);
        if (data !== null && data <= hoje) return data;
      }
      return null;
    }

    export interface LeitorMigrado {
      nome: string;
      nascimento: DataISO;
    }

    export interface Migracao {
      migrados: LeitorMigrado[];
      rejeitadas: string[];
    }

    // Cada linha do sistema antigo: "nome;DD/MM/AA".
    export function migrar(linhas: readonly string[], hoje: DataISO): Migracao {
      const resultado: Migracao = { migrados: [], rejeitadas: [] };
      for (const linha of linhas) {
        const [nome = "", antiga = ""] = linha.split(";");
        const nascimento = converterNascimento(antiga, hoje);
        if (nome.trim() === "" || nascimento === null) {
          resultado.rejeitadas.push(linha);
        } else {
          resultado.migrados.push({ nome: nome.trim(), nascimento });
        }
      }
      return resultado;
    }

    if (import.meta.main) {
      const hoje = dataISO("2026-12-15");
      if (hoje === null) throw new Error("data de hoje inválida");
      const { migrados, rejeitadas } = migrar(
        [
          "Diogo Martins;03/05/18",
          "Henrique Almeida;20/02/20",
          "Carla Mendes;11/09/79",
          "Leitor de Teste;29/02/27",
          "Avó Rosa;24/12/26",
          ";01/01/01",
        ],
        hoje,
      );
      for (const l of migrados) console.log(`${l.nome}: ${l.nascimento}`);
      console.log(`rejeitadas: ${JSON.stringify(rejeitadas)}`);
    }

Os testes, em `exercicio-40.test.ts`:

    import { describe, expect, test } from "bun:test";
    import {
      converterNascimento,
      dataISO,
      migrar,
      type DataISO,
    } from "./exercicio-40.ts";

    const HOJE = "2026-12-15" as DataISO;

    describe("converterNascimento, a 2026-12-15", () => {
      test.each([
        ["03/05/18", "2018-05-03"],
        ["20/02/20", "2020-02-20"],
        ["15/12/26", "2026-12-15"],
        ["16/12/26", "1926-12-16"],
        ["01/01/27", "1927-01-01"],
        ["11/09/79", "1979-09-11"],
        ["29/02/00", "2000-02-29"],
      ])("%s dá %s", (antiga, esperada) => {
        expect(converterNascimento(antiga, HOJE)).toBe(esperada as DataISO);
      });

      test.each([["31/04/90"], ["29/02/27"], ["1/2/03"], ["03-05-18"], [""]])(
        "%p é recusada",
        (antiga) => {
          expect(converterNascimento(antiga, HOJE)).toBeNull();
        },
      );
    });

    test("dataISO só aceita datas reais", () => {
      expect(dataISO("2028-02-29")).toBe("2028-02-29" as DataISO);
      expect(dataISO("2027-02-29")).toBeNull();
      expect(dataISO("2026-13-01")).toBeNull();
    });

    test("migrar separa as linhas boas das rejeitadas", () => {
      const { migrados, rejeitadas } = migrar(
        ["Diogo Martins;03/05/18", "Avó Rosa;24/12/26", ";01/01/01", "sem data"],
        HOJE,
      );
      expect(migrados).toEqual([
        { nome: "Diogo Martins", nascimento: "2018-05-03" as DataISO },
        { nome: "Avó Rosa", nascimento: "1926-12-24" as DataISO },
      ]);
      expect(rejeitadas).toEqual([";01/01/01", "sem data"]);
    });

A primeira versão desta solução não tinha a linha do `Number.isNaN`, e o teste do mês 13 encontrou o defeito: o `new Date` de uma data impossível dá uma data inválida, e o `toISOString()` rebenta em vez de devolver texto (sem as linhas do código e do caminho):

    RangeError: Invalid Date
    (fail) dataISO só aceita datas reais [0.47ms]

Com a linha acrescentada, executa com bun test exercicio-40.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-40.test.ts:
    (pass) converterNascimento, a 2026-12-15 > 03/05/18 dá 2018-05-03 [0.42ms]
    (pass) converterNascimento, a 2026-12-15 > 20/02/20 dá 2020-02-20 [0.02ms]
    (pass) converterNascimento, a 2026-12-15 > 15/12/26 dá 2026-12-15
    (pass) converterNascimento, a 2026-12-15 > 16/12/26 dá 1926-12-16
    (pass) converterNascimento, a 2026-12-15 > 01/01/27 dá 1927-01-01
    (pass) converterNascimento, a 2026-12-15 > 11/09/79 dá 1979-09-11
    (pass) converterNascimento, a 2026-12-15 > 29/02/00 dá 2000-02-29
    (pass) converterNascimento, a 2026-12-15 > "31/04/90" é recusada [0.04ms]
    (pass) converterNascimento, a 2026-12-15 > "29/02/27" é recusada
    (pass) converterNascimento, a 2026-12-15 > "1/2/03" é recusada
    (pass) converterNascimento, a 2026-12-15 > "03-05-18" é recusada
    (pass) converterNascimento, a 2026-12-15 > "" é recusada
    (pass) dataISO só aceita datas reais [0.02ms]
    (pass) migrar separa as linhas boas das rejeitadas [0.19ms]

     14 pass
     0 fail
     17 expect() calls
    Ran 14 tests across 1 file. [23.00ms]

E a migração das linhas de exemplo, com bun run exercicio-40.ts:

    Diogo Martins: 2018-05-03
    Henrique Almeida: 2020-02-20
    Carla Mendes: 1979-09-11
    Avó Rosa: 1926-12-24
    rejeitadas: ["Leitor de Teste;29/02/27",";01/01/01"]

**Critérios:** só `dataISO` cria valores do tipo `DataISO`; «20/02/20» dá 2020 e «16/12/26» dá 1926; o 29 de fevereiro só passa em anos bissextos; datas impossíveis e formatos errados são recusados sem exceções; as linhas rejeitadas ficam guardadas para alguém as ver, em vez de desaparecerem.

## Módulo 10 · Controlo de versões e colaboração

### Exercício 41

As seis mensagens e a subida que cada uma pede:

| Alteração | Mensagem | Subida |
|---|---|---|
| Multa infantil | `fix(multas): cobrar 10 cêntimos por dia aos leitores infantis` | PATCH |
| Pesquisa por autor | `feat(catalogo): pesquisar livros por autor` | MINOR |
| README | `docs: explicar no README como correr os testes` | nenhuma |
| Retirar `tratar` | `refactor(emprestimos)!: substituir tratar por devolver e renovar` | MAJOR |
| Testes de propriedades | `test(multas): acrescentar testes de propriedades` | nenhuma |
| Índice por leitor | `perf(emprestimos): indexar os empréstimos por leitor` | nenhuma |

A quarta é uma `refactor` e mesmo assim pede uma MAJOR: o que conta é a quebra, marcada com `!` e explicada no rodapé `BREAKING CHANGE:`. Da 2.3.1 sai a 3.0.0; sem a quarta, a maior subida é a do `feat`, e sai a 2.4.0. Os testes, em `exercicio-41.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { lerCommit, proximaVersao, subidaDoCommit } from "./01-commits.ts";

    const mensagens = [
      "fix(multas): cobrar 10 cêntimos por dia aos leitores infantis",
      "feat(catalogo): pesquisar livros por autor",
      "docs: explicar no README como correr os testes",
      [
        "refactor(emprestimos)!: substituir tratar por devolver e renovar",
        "",
        "A função tratar(b, id, dia, renovar) foi retirada.",
        "",
        "BREAKING CHANGE: quem chamava tratar passa a chamar devolver ou renovar.",
      ].join("\n"),
      "test(multas): acrescentar testes de propriedades",
      "perf(emprestimos): indexar os empréstimos por leitor",
    ];

    describe("as seis mensagens do exercício 41", () => {
      test.each(mensagens)("%p segue a especificação", (mensagem) => {
        expect(lerCommit(mensagem)).not.toBeNull();
      });

      test("cada uma pede a subida esperada", () => {
        const subidas = mensagens.map((m) => {
          const commit = lerCommit(m);
          return commit ? subidaDoCommit(commit) : "inválida";
        });
        expect(subidas).toEqual([
          "patch",
          "minor",
          "nenhuma",
          "major",
          "nenhuma",
          "nenhuma",
        ]);
      });

      test("a partir da 2.3.1, a versão seguinte é a 3.0.0", () => {
        expect(proximaVersao("2.3.1", mensagens)).toBe("3.0.0");
      });

      test("sem a quebra, seria a 2.4.0", () => {
        const semQuebra = mensagens.filter((_, i) => i !== 3);
        expect(proximaVersao("2.3.1", semQuebra)).toBe("2.4.0");
      });
    });

Executa com bun test ./10-Versoes-e-Colaboracao/exemplos/exercicio-41.test.ts:

    bun test v1.5.0 (9749a871a)

    10-Versoes-e-Colaboracao\exemplos\exercicio-41.test.ts:
    (pass) as seis mensagens do exercício 41 > "fix(multas): cobrar 10 cêntimos por dia aos leitores infantis" segue a especificação [0.31ms]
    (pass) as seis mensagens do exercício 41 > "feat(catalogo): pesquisar livros por autor" segue a especificação [0.02ms]
    (pass) as seis mensagens do exercício 41 > "docs: explicar no README como correr os testes" segue a especificação
    (pass) as seis mensagens do exercício 41 > "refactor(emprestimos)!: substituir tratar por devolver e renovar\n\nA função tratar(b, id, dia, renovar) foi retirada.\n\nBREAKING CHANGE: quem chamava tratar passa a chamar devolver ou renovar." segue a especificação
    (pass) as seis mensagens do exercício 41 > "test(multas): acrescentar testes de propriedades" segue a especificação
    (pass) as seis mensagens do exercício 41 > "perf(emprestimos): indexar os empréstimos por leitor" segue a especificação
    (pass) as seis mensagens do exercício 41 > cada uma pede a subida esperada [0.13ms]
    (pass) as seis mensagens do exercício 41 > a partir da 2.3.1, a versão seguinte é a 3.0.0 [0.17ms]
    (pass) as seis mensagens do exercício 41 > sem a quebra, seria a 2.4.0 [0.07ms]

     9 pass
     0 fail
     9 expect() calls
    Ran 9 tests across 1 file. [20.00ms]

**Critérios:** cada mensagem tem um tipo em minúsculas, dois pontos e espaço, e uma descrição curta no imperativo; o âmbito diz que parte da Biblioteca muda; a quebra está marcada com `!` e explicada no rodapé; as versões calculadas são 3.0.0 e 2.4.0.

### Exercício 42

O script lê a mensagem, tira as linhas de comentário que o Git lá põe e usa o `lerCommit` do exemplo 01. Em `ganchos/validar-mensagem.ts`:

    // Usado pelo gancho commit-msg: recusa mensagens fora da especificação.
    import { lerCommit } from "./01-commits.ts";

    const caminho = Bun.argv[2] ?? "";
    const texto = await Bun.file(caminho).text();
    const mensagem = texto
      .split("\n")
      .filter((linha) => !linha.startsWith("#"))
      .join("\n")
      .trim();

    if (lerCommit(mensagem) === null) {
      const primeira = mensagem.split("\n")[0];
      console.error(`mensagem recusada: «${primeira}»`);
      console.error(
        "usa tipo(âmbito): descrição, por exemplo docs: corrigir o README",
      );
      process.exit(1);
    }

O gancho, em `ganchos/commit-msg`, é só a chamada (no Linux e no macOS, torna-o executável com `chmod +x ganchos/commit-msg`):

    #!/bin/sh
    # Recebe o caminho do ficheiro com a mensagem; um erro cancela o commit.
    bun ganchos/validar-mensagem.ts "$1"

A sessão, depois do `git init -q -b main`, das duas linhas de `git config` com o nome e o email da Ana Silva e do `git config core.hooksPath ganchos`. Primeiro, o gancho a trabalhar:

    $ git add README.md ganchos
    $ git commit -m "arrumei o README"
    mensagem recusada: «arrumei o README»
    usa tipo(âmbito): descrição, por exemplo docs: corrigir o README
    $ git commit -m "docs: criar o README e o gancho commit-msg"
    [main (root-commit) e4502fb] docs: criar o README e o gancho commit-msg
     4 files changed, 109 insertions(+)
     create mode 100644 README.md
     create mode 100644 ganchos/01-commits.ts
     create mode 100644 ganchos/commit-msg
     create mode 100644 ganchos/validar-mensagem.ts

Depois, os dois ramos e o rebase (cortei a linha de progresso do rebase):

    $ git switch -c docs-testes
    Switched to a new branch 'docs-testes'
    $ git commit -am "docs: indicar a pasta dos testes"
    [docs-testes c276203] docs: indicar a pasta dos testes
     1 file changed, 1 insertion(+), 1 deletion(-)
    $ git switch main
    Switched to branch 'main'
    $ git commit -am "docs: pedir a cobertura nos testes"
    [main 3ce952c] docs: pedir a cobertura nos testes
     1 file changed, 1 insertion(+), 1 deletion(-)
    $ git switch docs-testes
    Switched to branch 'docs-testes'
    $ git rebase main
    Auto-merging README.md
    CONFLICT (content): Merge conflict in README.md
    error: could not apply c276203... docs: indicar a pasta dos testes
    hint: Resolve all conflicts manually, mark them as resolved with
    hint: "git add/rm <conflicted_files>", then run "git rebase --continue".
    hint: You can instead skip this commit: run "git rebase --skip".
    hint: To abort and get back to the state before "git rebase", run "git rebase --abort".
    Could not apply c276203... docs: indicar a pasta dos testes
    $ git status --short
    UU README.md
    $ git add README.md
    $ git rebase --continue
    [detached HEAD c490c18] docs: indicar a pasta dos testes
     1 file changed, 1 insertion(+), 1 deletion(-)
    Successfully rebased and updated refs/heads/docs-testes.
    $ git switch main
    Switched to branch 'main'
    $ git merge --ff-only docs-testes
    Updating 3ce952c..c490c18
    Fast-forward
     README.md | 2 +-
     1 file changed, 1 insertion(+), 1 deletion(-)
    $ git log --oneline --graph
    * c490c18 docs: indicar a pasta dos testes
    * 3ce952c docs: pedir a cobertura nos testes
    * e4502fb docs: criar o README e o gancho commit-msg

No momento do conflito, o README tinha as duas versões da linha:

    # Biblioteca

    <<<<<<< HEAD
    Testes: bun test --coverage
    =======
    Testes: bun test 10-Versoes-e-Colaboracao/exemplos
    >>>>>>> c276203 (docs: indicar a pasta dos testes)

A resolução junta as duas intenções numa só linha, `Testes: bun test --coverage 10-Versoes-e-Colaboracao/exemplos`, antes do `git add` e do `git rebase --continue`. Como o ramo foi refeito por cima do `main`, a fusão final é um avanço e a história fica linear. Repara que o commit do ramo mudou de identificador no rebase (`c276203` passou a `c490c18`).

**Critérios:** o autor está configurado no repositório, não em `--global`; o gancho recusa a mensagem má e aceita a boa; o conflito foi resolvido com as duas intenções e sem marcas no ficheiro; o rebase terminou com `--continue` e a fusão com `--ff-only`; o gancho está numa pasta do projeto, para a equipa o partilhar.

### Exercício 43

A secção de cada commit decide-se numa função pequena, e a ordem das secções vem de uma lista fixa, não da ordem dos commits. A versão calcula-se com o `proximaVersao`, que também é quem recusa mensagens fora da especificação. Em `exercicio-43.ts` (com uma cópia do `01-commits.ts` na mesma pasta):

    // Exercício 43: gerar a secção do changelog a partir dos commits
    import { lerCommit, proximaVersao, type Commit } from "./01-commits.ts";

    type Seccao = "Added" | "Changed" | "Fixed";

    // A ordem do Keep a Changelog, só com as secções que usamos.
    const ORDEM: readonly Seccao[] = ["Added", "Changed", "Fixed"];

    function seccaoDe(commit: Commit): Seccao | null {
      if (commit.quebra || commit.tipo === "perf") return "Changed";
      if (commit.tipo === "feat") return "Added";
      if (commit.tipo === "fix") return "Fixed";
      return null; // docs, test, refactor, chore...: não interessam a quem usa
    }

    function linha(commit: Commit): string {
      const ambito = commit.ambito ? `${commit.ambito}: ` : "";
      const quebra = commit.quebra ? " (BREAKING CHANGE)" : "";
      return `- ${ambito}${commit.descricao}${quebra}`;
    }

    export function seccaoDoChangelog(
      versaoAnterior: string,
      data: string,
      mensagens: string[],
    ): string {
      const versao = proximaVersao(versaoAnterior, mensagens);
      const porSeccao = new Map<Seccao, string[]>();
      for (const mensagem of mensagens) {
        const commit = lerCommit(mensagem);
        const seccao = commit && seccaoDe(commit);
        if (!commit || !seccao) continue;
        porSeccao.set(seccao, [...(porSeccao.get(seccao) ?? []), linha(commit)]);
      }
      const partes = [`## [${versao}] - ${data}`];
      for (const seccao of ORDEM) {
        const linhas = porSeccao.get(seccao);
        if (linhas) partes.push(`### ${seccao}\n\n${linhas.join("\n")}`);
      }
      return partes.join("\n\n");
    }

    if (import.meta.main) {
      console.log(
        seccaoDoChangelog("2.3.1", "2026-12-15", [
          "fix(multas): cobrar 10 cêntimos por dia aos leitores infantis",
          "feat(catalogo): pesquisar livros por autor",
          "docs: explicar no README como correr os testes",
          "refactor(emprestimos)!: substituir tratar por devolver e renovar",
          "test(multas): acrescentar testes de propriedades",
          "perf(emprestimos): indexar os empréstimos por leitor",
        ]),
      );
    }

Executa com bun run exercicio-43.ts:

    ## [3.0.0] - 2026-12-15

    ### Added

    - catalogo: pesquisar livros por autor

    ### Changed

    - emprestimos: substituir tratar por devolver e renovar (BREAKING CHANGE)
    - emprestimos: indexar os empréstimos por leitor

    ### Fixed

    - multas: cobrar 10 cêntimos por dia aos leitores infantis

Os testes, em `exercicio-43.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { seccaoDoChangelog } from "./exercicio-43.ts";

    describe("seccaoDoChangelog", () => {
      test("só correções: sobe a PATCH e só há Fixed", () => {
        const texto = seccaoDoChangelog("1.4.2", "2026-12-15", [
          "fix(multas): limitar a multa a 5 euros",
        ]);
        expect(texto.split("\n")).toEqual([
          "## [1.4.3] - 2026-12-15",
          "",
          "### Fixed",
          "",
          "- multas: limitar a multa a 5 euros",
        ]);
      });

      test("as secções saem pela ordem Added, Changed, Fixed", () => {
        const texto = seccaoDoChangelog("1.4.2", "2026-12-15", [
          "fix: a",
          "perf: b",
          "feat: c",
        ]);
        const titulos = texto.split("\n").filter((l) => l.startsWith("### "));
        expect(titulos).toEqual(["### Added", "### Changed", "### Fixed"]);
      });

      test("uma quebra vai para Changed, marcada, e sobe a MAJOR", () => {
        const texto = seccaoDoChangelog("1.4.2", "2026-12-15", [
          "feat(api)!: devolver as multas em cêntimos",
        ]);
        expect(texto).toContain("## [2.0.0]");
        expect(texto).toContain(
          "### Changed\n\n- api: devolver as multas em cêntimos (BREAKING CHANGE)",
        );
      });

      test("commits só internos não criam secções", () => {
        const texto = seccaoDoChangelog("1.4.2", "2026-12-15", [
          "docs: a",
          "test: b",
        ]);
        expect(texto).toBe("## [1.4.2] - 2026-12-15");
      });

      test("uma mensagem fora da especificação é um erro", () => {
        expect(() => seccaoDoChangelog("1.4.2", "2026-12-15", ["arrumei"])).toThrow(
          "mensagem inválida: arrumei",
        );
      });
    });

Executa com bun test exercicio-43.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-43.test.ts:
    (pass) seccaoDoChangelog > só correções: sobe a PATCH e só há Fixed [0.61ms]
    (pass) seccaoDoChangelog > as secções saem pela ordem Added, Changed, Fixed [0.10ms]
    (pass) seccaoDoChangelog > uma quebra vai para Changed, marcada, e sobe a MAJOR [0.04ms]
    (pass) seccaoDoChangelog > commits só internos não criam secções [0.02ms]
    (pass) seccaoDoChangelog > uma mensagem fora da especificação é um erro [0.07ms]

     5 pass
     0 fail
     6 expect() calls
    Ran 5 tests across 1 file. [18.00ms]

**Critérios:** as secções saem sempre pela ordem Added, Changed, Fixed; uma quebra vai para Changed, marcada, qualquer que seja o tipo; os commits internos não aparecem; a versão do título bate certo com as regras do SemVer; uma mensagem inválida dá erro, em vez de desaparecer em silêncio.

### Exercício 44

Cada aviso compara-se duas vezes com o `Bun.semver.satisfies`: a versão bloqueada está no intervalo vulnerável? E a versão corrigida cabe no intervalo declarado? Se cabe, um `bun audit fix` resolve sem tocar no `package.json`; se não cabe, como numa versão fixa, alguém tem de decidir mudar a declaração.

    // Exercício 44: rever as dependências com o ficheiro de bloqueio e os avisos
    export type Gravidade = "low" | "moderate" | "high" | "critical";

    export interface Aviso {
      id: string;
      pacote: string;
      vulneraveis: string;
      corrigidaEm: string;
      gravidade: Gravidade;
    }

    const NIVEL: Readonly<Record<Gravidade, number>> = {
      low: 0,
      moderate: 1,
      high: 2,
      critical: 3,
    };

    function revisaoDoAviso(declarado: string, bloqueada: string, a: Aviso) {
      const dentro = Bun.semver.satisfies(a.corrigidaEm, declarado);
      const correcao = dentro
        ? `dentro do intervalo ${declarado}`
        : `fora do intervalo ${declarado}: muda o package.json`;
      return (
        `${a.pacote} ${bloqueada}: ${a.gravidade} ${a.id}, ` +
        `corrigida em ${a.corrigidaEm}, ${correcao}`
      );
    }

    export function rever(
      declaradas: Readonly<Record<string, string>>,
      bloqueadas: Readonly<Record<string, string>>,
      avisos: readonly Aviso[],
      nivelMinimo: Gravidade = "low",
    ): string[] {
      const linhas: string[] = [];
      for (const pacote of Object.keys(declaradas).toSorted()) {
        const declarado = declaradas[pacote] ?? "*";
        const bloqueada = bloqueadas[pacote];
        if (bloqueada === undefined) {
          linhas.push(`${pacote}: falta no bun.lock`);
          continue;
        }
        if (!Bun.semver.satisfies(bloqueada, declarado)) {
          linhas.push(`${pacote}: ${bloqueada} não cumpre ${declarado}`);
        }
        const doPacote = avisos.filter(
          (a) =>
            a.pacote === pacote &&
            NIVEL[a.gravidade] >= NIVEL[nivelMinimo] &&
            Bun.semver.satisfies(bloqueada, a.vulneraveis),
        );
        for (const a of doPacote) {
          linhas.push(revisaoDoAviso(declarado, bloqueada, a));
        }
      }
      return linhas;
    }

    // Avisos copiados de uma execução do bun audit (dezembro de 2026).
    export const AVISOS: Aviso[] = [
      {
        id: "GHSA-xvch-5gv4-984h",
        pacote: "minimist",
        vulneraveis: ">=1.0.0 <1.2.6",
        corrigidaEm: "1.2.6",
        gravidade: "critical",
      },
      {
        id: "GHSA-c2qf-rxjj-qqgw",
        pacote: "semver",
        vulneraveis: ">=7.0.0 <7.5.2",
        corrigidaEm: "7.5.2",
        gravidade: "high",
      },
      {
        id: "GHSA-rfgr-cjwv-66j6",
        pacote: "semver",
        vulneraveis: ">=7.0.0 <7.8.6",
        corrigidaEm: "7.8.6",
        gravidade: "moderate",
      },
    ];

    if (import.meta.main) {
      const declaradas = {
        "date-fns": "^4.1.0",
        "left-pad": "^1.3.0",
        minimist: "1.2.5",
        semver: "^7.5.0",
      };
      const bloqueadas = {
        "left-pad": "1.3.0",
        minimist: "1.2.5",
        semver: "7.5.1",
      };
      for (const linha of rever(declaradas, bloqueadas, AVISOS)) console.log(linha);
      console.log("\nSó high e critical:");
      for (const linha of rever(declaradas, bloqueadas, AVISOS, "high")) {
        console.log(linha);
      }
    }

Executa com bun run exercicio-44.ts:

    date-fns: falta no bun.lock
    minimist 1.2.5: critical GHSA-xvch-5gv4-984h, corrigida em 1.2.6, fora do intervalo 1.2.5: muda o package.json
    semver 7.5.1: high GHSA-c2qf-rxjj-qqgw, corrigida em 7.5.2, dentro do intervalo ^7.5.0
    semver 7.5.1: moderate GHSA-rfgr-cjwv-66j6, corrigida em 7.8.6, dentro do intervalo ^7.5.0

    Só high e critical:
    date-fns: falta no bun.lock
    minimist 1.2.5: critical GHSA-xvch-5gv4-984h, corrigida em 1.2.6, fora do intervalo 1.2.5: muda o package.json
    semver 7.5.1: high GHSA-c2qf-rxjj-qqgw, corrigida em 7.5.2, dentro do intervalo ^7.5.0

O resultado do minimist bate com o que o `bun audit fix --dry-run` da aula mostrou para uma versão fixa (`package.json: 1.2.5 -> 1.2.6`). Os testes, em `exercicio-44.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { AVISOS, rever } from "./exercicio-44.ts";

    describe("rever", () => {
      test("sem avisos nem diferenças, não há nada a dizer", () => {
        expect(
          rever({ "left-pad": "^1.3.0" }, { "left-pad": "1.3.0" }, AVISOS),
        ).toEqual([]);
      });

      test("um pacote declarado que falta no bun.lock", () => {
        expect(rever({ "date-fns": "^4.1.0" }, {}, AVISOS)).toEqual([
          "date-fns: falta no bun.lock",
        ]);
      });

      test("um bun.lock que já não cumpre o package.json", () => {
        expect(rever({ semver: "^7.9.0" }, { semver: "7.8.6" }, AVISOS)).toEqual([
          "semver: 7.8.6 não cumpre ^7.9.0",
        ]);
      });

      test("a correção cabe no intervalo ^1.2.0", () => {
        const [linha] = rever(
          { minimist: "^1.2.0" },
          { minimist: "1.2.5" },
          AVISOS,
        );
        expect(linha).toEndWith("dentro do intervalo ^1.2.0");
      });

      test("a correção não cabe numa versão fixa", () => {
        const [linha] = rever({ minimist: "1.2.5" }, { minimist: "1.2.5" }, AVISOS);
        expect(linha).toEndWith("fora do intervalo 1.2.5: muda o package.json");
      });

      test("o nível mínimo deixa de fora os avisos menos graves", () => {
        const declaradas = { semver: "^7.5.0" };
        const bloqueadas = { semver: "7.5.1" };
        expect(rever(declaradas, bloqueadas, AVISOS)).toHaveLength(2);
        expect(rever(declaradas, bloqueadas, AVISOS, "high")).toHaveLength(1);
      });

      test("a versão 7.8.6 já não tem avisos", () => {
        expect(rever({ semver: "^7.5.0" }, { semver: "7.8.6" }, AVISOS)).toEqual(
          [],
        );
      });
    });

Executa com bun test exercicio-44.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-44.test.ts:
    (pass) rever > sem avisos nem diferenças, não há nada a dizer [0.40ms]
    (pass) rever > um pacote declarado que falta no bun.lock [0.06ms]
    (pass) rever > um bun.lock que já não cumpre o package.json [0.05ms]
    (pass) rever > a correção cabe no intervalo ^1.2.0 [0.12ms]
    (pass) rever > a correção não cabe numa versão fixa [0.03ms]
    (pass) rever > o nível mínimo deixa de fora os avisos menos graves [0.07ms]
    (pass) rever > a versão 7.8.6 já não tem avisos [0.02ms]

     7 pass
     0 fail
     8 expect() calls
    Ran 7 tests across 1 file. [23.00ms]

**Critérios:** os pacotes saem por ordem alfabética; um pacote em falta no bun.lock não rebenta a função; uma versão bloqueada fora do intervalo é assinalada; a distinção entre correção dentro e fora do intervalo está testada; o nível mínimo filtra pela gravidade, não pelo nome.

## Módulo 11 · Integração e entrega contínuas

### Exercício 45

Uma função pequena cria cada implantação, para a lista caber em poucas linhas, e a mediana resiste melhor do que a média a uma implantação fora do normal (a I11 levou um commit de três dias antes).

    // Exercício 45: as métricas DORA de uma semana de implantações
    interface Implantacao {
      em: string;
      primeiroCommit: string;
      recuperadaEm: string | null; // só nas que falharam
      naoPlaneada: boolean;
    }

    function imp(
      em: string,
      primeiroCommit: string,
      recuperadaEm: string | null = null,
      naoPlaneada = false,
    ): Implantacao {
      return { em, primeiroCommit, recuperadaEm, naoPlaneada };
    }

    const semana = [
      imp("2026-12-14T09:00Z", "2026-12-11T16:00Z"), // I11
      imp("2026-12-14T15:00Z", "2026-12-14T10:00Z", "2026-12-14T15:45Z"), // I12
      imp("2026-12-14T16:10Z", "2026-12-14T15:50Z", null, true), // I13
      imp("2026-12-16T11:00Z", "2026-12-16T03:00Z"), // I14
      imp("2026-12-17T10:00Z", "2026-12-16T18:00Z", "2026-12-17T10:15Z"), // I15
      imp("2026-12-18T14:00Z", "2026-12-18T12:00Z"), // I16
    ];

    const minutos = (de: string, ate: string) =>
      (Date.parse(ate) - Date.parse(de)) / 60_000;

    function mediana(valores: number[]): number {
      const v = [...valores].sort((a, b) => a - b);
      const meio = Math.floor(v.length / 2);
      if (v.length % 2 === 1) return v[meio] ?? 0;
      return ((v[meio - 1] ?? 0) + (v[meio] ?? 0)) / 2;
    }

    const falhadas = semana.filter((i) => i.recuperadaEm !== null);
    const leadTime = mediana(semana.map((i) => minutos(i.primeiroCommit, i.em)));
    const recuperacao = mediana(
      falhadas.map((i) => minutos(i.em, i.recuperadaEm ?? i.em)),
    );
    const naoPlaneadas = semana.filter((i) => i.naoPlaneada).length;
    const pct = (n: number) => `${Math.round((n / semana.length) * 100)} %`;
    const horas = String(leadTime / 60).replace(".", ",");

    console.log(`Frequência de implantação: ${semana.length} por semana`);
    console.log(`Lead time de alteração (mediana): ${horas} h`);
    console.log(`Recuperação de implantação falhada: ${recuperacao} min`);
    console.log(`Taxa de falhas das alterações: ${pct(falhadas.length)}`);
    console.log(`Taxa de retrabalho: ${pct(naoPlaneadas)}`);

Saída de bun run dora.ts:

    Frequência de implantação: 6 por semana
    Lead time de alteração (mediana): 6,5 h
    Recuperação de implantação falhada: 30 min
    Taxa de falhas das alterações: 33 %
    Taxa de retrabalho: 17 %

**Critérios:** as cinco métricas com os valores certos; a mediana calculada com a lista ordenada (com seis valores, a média dos dois do meio: 5 h e 8 h); as datas tratadas como UTC; a taxa de falhas conta as implantações que falharam (I12 e I15), não a correção I13.

### Exercício 46

A data de remoção transforma a flag numa dívida com prazo: depois dele, a funcionalidade desliga-se e `flagsExpiradas` dá ao pipeline uma lista para avisar a equipa. As datas ISO comparam-se como texto.

    // Exercício 46: flags por tipo de leitor e com data de remoção
    type TipoDeLeitor = "adulto" | "estudante" | "infantil";

    export interface Flag {
      readonly nome: string;
      readonly ligada: boolean;
      readonly percentagem: number;
      readonly leitores: readonly number[];
      readonly tipos: readonly TipoDeLeitor[]; // vazio: todos os tipos
      readonly removerAte: string; // depois deste dia, a flag conta como desligada
    }

    export interface LeitorDaFlag {
      id: number;
      tipo: TipoDeLeitor;
    }

    function hash(texto: string): number {
      let h = 0x811c9dc5;
      for (const c of new TextEncoder().encode(texto)) {
        h = Math.imul(h ^ c, 0x01000193) >>> 0;
      }
      return h;
    }

    export function balde(nomeDaFlag: string, leitorId: number): number {
      return hash(`${nomeDaFlag}:${leitorId}`) % 100;
    }

    // As datas ISO comparam-se como texto: "2026-12-20" > "2026-12-15".
    export function expirou(flag: Flag, hoje: string): boolean {
      return hoje > flag.removerAte;
    }

    export function estaAtiva(
      flag: Flag,
      leitor: LeitorDaFlag,
      hoje: string,
    ): boolean {
      if (!flag.ligada || expirou(flag, hoje)) return false;
      if (flag.tipos.length > 0 && !flag.tipos.includes(leitor.tipo)) return false;
      if (flag.leitores.includes(leitor.id)) return true;
      return balde(flag.nome, leitor.id) < flag.percentagem;
    }

    // Para o pipeline avisar: as flags que já deviam ter sido apagadas.
    export function flagsExpiradas(flags: readonly Flag[], hoje: string): string[] {
      return flags.filter((f) => expirou(f, hoje)).map((f) => f.nome);
    }

Os testes, em `flags.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { estaAtiva, flagsExpiradas, type Flag } from "./flags.ts";

    const flag: Flag = {
      nome: "multas-por-sms",
      ligada: true,
      percentagem: 100,
      leitores: [],
      tipos: ["estudante"],
      removerAte: "2027-01-31",
    };
    const bruno = { id: 2, tipo: "estudante" } as const;
    const ana = { id: 1, tipo: "adulto" } as const;

    describe("estaAtiva com tipos e data de remoção", () => {
      test("ativa para um tipo da lista", () => {
        expect(estaAtiva(flag, bruno, "2026-12-15")).toBe(true);
      });

      test("inativa para um tipo fora da lista, mesmo a 100%", () => {
        expect(estaAtiva(flag, ana, "2026-12-15")).toBe(false);
      });

      test("a lista de tipos vazia aceita todos", () => {
        expect(estaAtiva({ ...flag, tipos: [] }, ana, "2026-12-15")).toBe(true);
      });

      test("no último dia ainda está ativa", () => {
        expect(estaAtiva(flag, bruno, "2027-01-31")).toBe(true);
      });

      test("depois da data de remoção fica desligada", () => {
        expect(estaAtiva(flag, bruno, "2027-02-01")).toBe(false);
      });
    });

    test("flagsExpiradas devolve só as que passaram o prazo", () => {
      const velha = { ...flag, nome: "catalogo-antigo", removerAte: "2026-11-30" };
      expect(flagsExpiradas([flag, velha], "2026-12-15")).toEqual([
        "catalogo-antigo",
      ]);
    });

Saída de bun test flags.test.ts:

    flags.test.ts:
    (pass) estaAtiva com tipos e data de remoção > ativa para um tipo da lista [0.41ms]
    (pass) estaAtiva com tipos e data de remoção > inativa para um tipo fora da lista, mesmo a 100% [0.02ms]
    (pass) estaAtiva com tipos e data de remoção > a lista de tipos vazia aceita todos [0.87ms]
    (pass) estaAtiva com tipos e data de remoção > no último dia ainda está ativa [0.05ms]
    (pass) estaAtiva com tipos e data de remoção > depois da data de remoção fica desligada [0.02ms]
    (pass) flagsExpiradas devolve só as que passaram o prazo [0.17ms]

     6 pass
     0 fail

**Critérios:** a data de hoje entra como parâmetro (nada de new Date dentro da função); o prazo é inclusivo (no dia `removerAte` a flag ainda funciona); o filtro de tipos vem antes da lista de leitores e da percentagem; os seis testes passam.

### Exercício 47

A decisão é uma função pura sobre duas amostras, por isso testa-se sem servidores. Os limites ficam numa constante com nome, para se poderem rever numa revisão de código.

    // Exercício 47: promover ou recuar um canary
    export interface Amostra {
      pedidos: number;
      erros: number;
      p95Ms: number; // percentil 95 do tempo de resposta
    }

    export type Decisao = "promover" | "recuar" | "esperar";

    export const LIMITES = {
      pedidosMinimos: 200, // abaixo disto a amostra é pequena demais
      margemDeErros: 0.01, // um ponto percentual acima da versão atual
      margemDeLatencia: 1.2, // até 20% mais lenta
    } as const;

    const taxa = (a: Amostra) => (a.pedidos === 0 ? 0 : a.erros / a.pedidos);

    export function decidirCanary(atual: Amostra, canary: Amostra): Decisao {
      if (canary.pedidos < LIMITES.pedidosMinimos) return "esperar";
      if (taxa(canary) > taxa(atual) + LIMITES.margemDeErros) return "recuar";
      if (canary.p95Ms > atual.p95Ms * LIMITES.margemDeLatencia) return "recuar";
      return "promover";
    }

Os testes, em `canary.test.ts`:

    import { expect, test } from "bun:test";
    import { decidirCanary, type Amostra } from "./canary.ts";

    const atual: Amostra = { pedidos: 9500, erros: 19, p95Ms: 120 }; // 0,2 %

    test.each([
      ["poucos pedidos", { pedidos: 150, erros: 0, p95Ms: 100 }, "esperar"],
      ["erros iguais", { pedidos: 500, erros: 1, p95Ms: 110 }, "promover"],
      [
        "erros a 1 %, dentro da margem",
        { pedidos: 500, erros: 5, p95Ms: 125 },
        "promover",
      ],
      [
        "erros a 1,4 %, fora da margem",
        { pedidos: 500, erros: 7, p95Ms: 110 },
        "recuar",
      ],
      ["25 % mais lento", { pedidos: 500, erros: 1, p95Ms: 150 }, "recuar"],
    ] as const)("%s", (_nome, canary, esperado) => {
      expect(decidirCanary(atual, canary)).toBe(esperado);
    });

Saída de bun test canary.test.ts:

    canary.test.ts:
    (pass) poucos pedidos [0.11ms]
    (pass) erros iguais [0.05ms]
    (pass) erros a 1 %, dentro da margem
    (pass) erros a 1,4 %, fora da margem
    (pass) 25 % mais lento

     5 pass
     0 fail

**Critérios:** a amostra pequena decide primeiro («esperar» antes de qualquer comparação); a margem de erros é somada à taxa da versão atual (pontos percentuais), não multiplicada; a latência compara o percentil 95, não a média; nenhum caso de teste fica exatamente no limite.

### Exercício 48

Cada fase é uma lista de etapas que correm ao mesmo tempo com Promise.all. O modo --continuar só muda a condição de paragem; a saída das etapas falhadas fica guardada e mostra-se toda no fim.

    // Exercício 48: pipeline com etapas em paralelo e modo --continuar
    interface Etapa {
      nome: string;
      comando: string[];
    }

    interface Resultado {
      nome: string;
      ok: boolean;
      ms: number;
      saida: string;
    }

    const args = Bun.argv.slice(2);
    const continuar = args.includes("--continuar");
    const pasta = args.find((a) => !a.startsWith("--")) ?? ".";
    const bun = process.execPath;

    // Cada fase é uma lista de etapas independentes, que correm em paralelo.
    const fases: Etapa[][] = [
      [{ nome: "verificar tipos", comando: [bun, "check", pasta] }],
      [
        { nome: "lint", comando: [bun, "lint", pasta] },
        { nome: "formato", comando: [bun, "fmt", "--check", pasta] },
      ],
      [{ nome: "testes", comando: [bun, "test", pasta] }],
    ];

    async function executar(etapa: Etapa): Promise<Resultado> {
      const inicio = performance.now();
      const p = Bun.spawn(etapa.comando, { stdout: "pipe", stderr: "pipe" });
      const [texto, erros, codigo] = await Promise.all([
        new Response(p.stdout).text(),
        new Response(p.stderr).text(),
        p.exited,
      ]);
      const ms = Math.round(performance.now() - inicio);
      return { nome: etapa.nome, ok: codigo === 0, ms, saida: texto + erros };
    }

    const inicio = performance.now();
    const resultados: Resultado[] = [];
    for (const fase of fases) {
      const desta = await Promise.all(fase.map(executar));
      resultados.push(...desta);
      for (const r of desta) {
        console.log(`${r.ok ? "✓" : "✗"} ${r.nome} (${r.ms} ms)`);
      }
      if (!continuar && desta.some((r) => !r.ok)) break;
    }

    const falhadas = resultados.filter((r) => !r.ok);
    for (const r of falhadas) {
      console.log(`--- ${r.nome} ---`);
      console.log(r.saida.trim());
    }
    const total = Math.round(performance.now() - inicio);
    const cor = falhadas.length === 0 ? "verde" : "vermelho";
    const resumo = `${resultados.length} etapas, ${falhadas.length} com falhas`;
    console.log(`Pipeline ${cor}: ${resumo}, ${total} ms`);
    process.exitCode = falhadas.length === 0 ? 0 : 1;

Saída de bun run pipeline.ts treino --continuar, com o ficheiro `treino/multa.ts` mal formatado e com um debugger:

    ✓ verificar tipos (637 ms)
    ✗ lint (1042 ms)
    ✗ formato (559 ms)
    ✓ testes (570 ms)
    --- lint ---
    1 | export function multaCent(dias: number, porDia: number): number {
    2 |   const total = dias * porDia;
    3 |   debugger;
          ^
    error: Unexpected 'debugger' statement.  no-debugger
        at treino/multa.ts:3:3

    1 problem (1 error, 0 warnings)
    Linted 2 files [11.33ms]
    --- formato ---
    treino/multa.ts
    1 file needs formatting. Run bun fmt to fix it.
    Pipeline vermelho: 4 etapas, 2 com falhas, 2263 ms

Sem --continuar, a mesma pasta para depois da segunda fase (3 etapas, 2 com falhas) e os testes não correm. Depois de corrigido o ficheiro:

    ✓ verificar tipos (625 ms)
    ✓ lint (1601 ms)
    ✓ formato (626 ms)
    ✓ testes (559 ms)
    Pipeline verde: 4 etapas, 0 com falhas, 2794 ms

**Critérios:** o lint e o formato correm em paralelo e as fases correm por ordem; sem --continuar, o pipeline para no fim da fase que falhou; o código de saída é 1 quando há falhas; o caminho do Bun vem de process.execPath, para funcionar em qualquer sistema.

## Módulo 12 · Arquitetura de software

### Exercício 49

Uma resposta-modelo:

    ADR 002: Avisos aos leitores por eventos
    Estado: aceite (2026-12-15)
    Contexto: quando um exemplar fica guardado para uma reserva, o leitor tem
      de ser avisado. O servidor de email da câmara falha algumas vezes por
      semana, há leitores sem email e no próximo ano a câmara quer avisos por
      SMS. A devolução é o caso de uso mais usado no balcão e não pode
      falhar por causa do email.
    Decisão: a devolução publica o evento ExemplarGuardado e termina. Um
      módulo de avisos subscreve o evento, escolhe o canal de cada leitor e
      tenta de novo quando o envio falha. Os leitores sem contacto ficam numa
      lista para o balcão avisar.
    Consequências: uma falha do email já não impede devoluções; o SMS é um
      ouvinte novo, sem mexer na devolução. Em contrapartida, o aviso chega
      com algum atraso, o fluxo deixa de estar numa só função e é preciso
      registar os eventos para seguir um aviso que não chegou (módulo 13).

**Critérios:** as cinco partes do formato de Nygard; o contexto descreve forças reais e em tensão (falhas do email, leitores sem email, SMS no futuro), sem tomar partido; a decisão está na voz ativa e escolhe uma opção; as consequências incluem pelo menos um custo da decisão; cabe em 20 linhas.

### Exercício 50

Uma resposta-modelo:

| Característica | Situação | Resposta esperada | Medida | Decisão que ajuda |
|---|---|---|---|---|
| Eficiência de desempenho | 50 pedidos de disponibilidade por segundo às 18h | Responde sem fila | 95% em menos de 200 ms | Monólito sem chamadas de rede internas |
| Fiabilidade | O servidor de email falha durante uma hora | As devoluções continuam e os avisos saem depois | 0 devoluções perdidas; avisos enviados até 1 h depois | Avisos por eventos (ADR 002) |
| Segurança (security) | Um leitor pede as multas de outro leitor | Pedido recusado e registado | 100% dos pedidos alheios com 403 | Verificação de acesso no adaptador HTTP |
| Manutenibilidade | O regulamento muda a multa infantil | Só muda a regra e os seus testes | 1 módulo alterado, menos de 1 dia | Núcleo hexagonal com regras isoladas |
| Flexibilidade | A câmara troca o SQLite por outro servidor de base de dados | Só muda um adaptador | 0 linhas alteradas no núcleo | Porta `RepositorioDoCatalogo` |

Conflitos: segurança contra desempenho, porque cada verificação de acesso e cada registo de auditoria acrescenta tempo a cada pedido; flexibilidade contra manutenibilidade a curto prazo, porque cada porta e cada adaptador é mais código e mais um sítio para mudar quando o domínio muda.

**Critérios:** cada cenário tem um número que se pode medir; a resposta diz o que o sistema faz, não como é construído; a decisão de arquitetura está ligada ao cenário certo; os conflitos são concretos e explicados.

### Exercício 51

O adaptador implementa a mesma porta, por isso o núcleo não muda uma linha. As consultas usam parâmetros `?` e o `get` do bun:sqlite devolve null quando não encontra nada, que se converte em undefined para cumprir o contrato da porta.

    // Exercício 51: um segundo adaptador de saída, com bun:sqlite
    import { Database } from "bun:sqlite";
    import {
      carregarBiblioteca,
      type Exemplar,
      type Livro,
    } from "../../00-Introducao/exemplos/biblioteca.ts";
    import type { RepositorioDoCatalogo } from "./01-nucleo.ts";

    export class RepositorioSqlite implements RepositorioDoCatalogo {
      private readonly bd = new Database(":memory:");

      constructor() {
        this.bd.run(`CREATE TABLE livros (
          id TEXT PRIMARY KEY, titulo TEXT, autor TEXT, ano INTEGER, genero TEXT)`);
        this.bd.run(`CREATE TABLE exemplares (
          id TEXT PRIMARY KEY, livroId TEXT REFERENCES livros (id), estado TEXT)`);
        const dados = carregarBiblioteca();
        const livro = this.bd.prepare("INSERT INTO livros VALUES (?, ?, ?, ?, ?)");
        const exemplar = this.bd.prepare("INSERT INTO exemplares VALUES (?, ?, ?)");
        this.bd.transaction(() => {
          for (const l of dados.livros) {
            livro.run(l.id, l.titulo, l.autor, l.ano, l.genero);
          }
          for (const e of dados.exemplares) exemplar.run(e.id, e.livroId, e.estado);
        })();
      }

      livros(): readonly Livro[] {
        return this.bd.query<Livro, []>("SELECT * FROM livros ORDER BY id").all();
      }

      livro(id: string): Livro | undefined {
        const sql = "SELECT * FROM livros WHERE id = ?";
        return this.bd.query<Livro, [string]>(sql).get(id) ?? undefined;
      }

      exemplaresDoLivro(livroId: string): readonly Exemplar[] {
        const sql = "SELECT * FROM exemplares WHERE livroId = ? ORDER BY id";
        return this.bd.query<Exemplar, [string]>(sql).all(livroId);
      }

      exemplar(id: string): Exemplar | undefined {
        const sql = "SELECT * FROM exemplares WHERE id = ?";
        return this.bd.query<Exemplar, [string]>(sql).get(id) ?? undefined;
      }

      guardar(e: Exemplar): void {
        const sql = "UPDATE exemplares SET livroId = ?, estado = ? WHERE id = ?";
        this.bd.query(sql).run(e.livroId, e.estado, e.id);
      }
    }

O teste de contrato, em `06-repositorios.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { type RepositorioDoCatalogo, ServicoDoCatalogo } from "./01-nucleo.ts";
    import { RepositorioEmMemoria } from "./02-adaptadores.ts";
    import { RepositorioSqlite } from "./06-repositorio-sqlite.ts";

    const adaptadores: [string, () => RepositorioDoCatalogo][] = [
      ["em memória", () => new RepositorioEmMemoria()],
      ["SQLite", () => new RepositorioSqlite()],
    ];

    describe.each(adaptadores)("repositório %s", (_nome, criar) => {
      test("tem os 10 livros, por ordem de id", () => {
        const ids = criar()
          .livros()
          .map((l) => l.id);
        expect(ids).toHaveLength(10);
        expect(ids[0]).toBe("L01");
      });

      test("encontra os exemplares de um livro", () => {
        const exemplares = criar().exemplaresDoLivro("L04");
        expect(exemplares.map((e) => [e.id, e.estado])).toEqual([
          ["E06", "emprestado"],
          ["E07", "em_reparacao"],
        ]);
      });

      test("um id que não existe dá undefined", () => {
        const repositorio = criar();
        expect(repositorio.livro("L99")).toBeUndefined();
        expect(repositorio.exemplar("E99")).toBeUndefined();
      });

      test("guardar muda o estado do exemplar", () => {
        const repositorio = criar();
        repositorio.guardar({ id: "E02", livroId: "L01", estado: "emprestado" });
        expect(repositorio.exemplar("E02")?.estado).toBe("emprestado");
      });

      test("o serviço do núcleo funciona igual por cima", () => {
        const servico = new ServicoDoCatalogo(criar());
        expect(servico.emprestar("E02").ok).toBe(true);
        expect(servico.disponibilidadeDe("L01")).toMatchObject({
          ok: true,
          valor: { disponiveis: 0, total: 2 },
        });
      });
    });

Saída de bun test 06-repositorios.test.ts:

    (pass) repositório em memória > tem os 10 livros, por ordem de id [0.26ms]
    (pass) repositório em memória > encontra os exemplares de um livro [0.12ms]
    (pass) repositório em memória > um id que não existe dá undefined [0.08ms]
    (pass) repositório em memória > guardar muda o estado do exemplar [0.08ms]
    (pass) repositório em memória > o serviço do núcleo funciona igual por cima [0.15ms]
    (pass) repositório SQLite > tem os 10 livros, por ordem de id [1.45ms]
    (pass) repositório SQLite > encontra os exemplares de um livro [1.70ms]
    (pass) repositório SQLite > um id que não existe dá undefined [0.49ms]
    (pass) repositório SQLite > guardar muda o estado do exemplar [0.41ms]
    (pass) repositório SQLite > o serviço do núcleo funciona igual por cima [0.43ms]

     10 pass
     0 fail

Na raiz de composição, a troca é um import e uma linha:

    import { RepositorioSqlite } from "./06-repositorio-sqlite.ts";

    const servico = new ServicoDoCatalogo(new RepositorioSqlite());

A saída de bun run 03-arranque.ts é a mesma do exemplo do módulo, linha a linha. O teste de arquitetura do exemplo 05 fica vermelho, e ainda bem: a raiz de composição passou a importar um terceiro ficheiro e a regra tem de ser revista de propósito.

    error: expect(received).toEqual(expected)

      [
        "./01-nucleo.ts",
        "./02-adaptadores.ts",
    +   "./06-repositorio-sqlite.ts",
      ]

Depois de acrescentares "./06-repositorio-sqlite.ts" à lista esperada, a pasta inteira passa: 21 pass, 0 fail.

**Critérios:** o adaptador implementa a porta sem a mudar; consultas parametrizadas; null convertido em undefined; os mesmos testes correm contra os dois adaptadores; a troca na raiz de composição não mexe no núcleo nem no adaptador HTTP; percebes porque o teste de arquitetura falhou.

### Exercício 52

O evento sai pelo núcleo através de uma porta nova, por isso o núcleo continua sem saber quem ouve. Acrescentos ao `01-nucleo.ts`:

    // Segunda porta de saída: o núcleo anuncia factos, sem saber quem ouve.
    export type EventoDoCatalogo = {
      tipo: "ExemplarDevolvido";
      exemplarId: string;
      livroId: string;
    };

    export interface PublicadorDeEventos {
      publicar(evento: EventoDoCatalogo): void;
    }

    // Em CasosDeUsoDoCatalogo:
      devolver(exemplarId: string): Resultado<Exemplar>;

    // Em ServicoDoCatalogo, o construtor recebe as duas portas:
      constructor(
        private readonly repositorio: RepositorioDoCatalogo,
        private readonly eventos: PublicadorDeEventos,
      ) {}

      devolver(exemplarId: string): Resultado<Exemplar> {
        const exemplar = this.repositorio.exemplar(exemplarId);
        if (exemplar === undefined) {
          const mensagem = `Não existe o exemplar ${exemplarId}`;
          return { ok: false, falha: "nao_encontrado", mensagem };
        }
        if (exemplar.estado !== "emprestado") {
          const mensagem = `O exemplar ${exemplarId} não está emprestado`;
          return { ok: false, falha: "indisponivel", mensagem };
        }
        const devolvido: Exemplar = { ...exemplar, estado: "disponivel" };
        this.repositorio.guardar(devolvido);
        this.eventos.publicar({
          tipo: "ExemplarDevolvido",
          exemplarId,
          livroId: exemplar.livroId,
        });
        return { ok: true, valor: devolvido };
      }

Acrescentos ao `02-adaptadores.ts` (importa também os tipos `EventoDoCatalogo` e `PublicadorDeEventos`):

    // Adaptador de saída para os eventos: por agora, escreve-os no registo.
    export class PublicadorNaConsola implements PublicadorDeEventos {
      publicar(evento: EventoDoCatalogo): void {
        console.log(`  [evento] ${evento.tipo} ${evento.exemplarId}`);
      }
    }

    // Em criarAdaptadorHttp, antes da rota desconhecida:
        const devolucao = /^\/exemplares\/([^/]+)\/devolucao$/.exec(pathname)?.[1];
        if (pedido.method === "POST" && devolucao !== undefined) {
          return responder(casos.devolver(devolucao));
        }

Na raiz de composição, o serviço recebe `new PublicadorNaConsola()` como segundo argumento e os pedidos passam a ser estes:

    await pedir("POST", "/exemplares/E05/devolucao");
    await pedir("POST", "/exemplares/E05/devolucao");
    await pedir("GET", "/livros/L03");

Saída de bun run 03-arranque.ts (o evento aparece antes da linha do pedido porque é escrito enquanto o servidor trata o pedido):

      [evento] ExemplarDevolvido E05
    POST /exemplares/E05/devolucao → 200
      {"id":"E05","livroId":"L03","estado":"disponivel"}
    POST /exemplares/E05/devolucao → 409
      {"erro":"O exemplar E05 não está emprestado"}
    GET /livros/L03 → 200
      {"livroId":"L03","titulo":"A Cidade e as Serras","disponiveis":1,"total":1}

Nos testes do núcleo, o publicador falso é um objeto com uma função que guarda os eventos numa lista:

    let publicados: EventoDoCatalogo[];

    beforeEach(() => {
      repositorio = new RepositorioDeTeste();
      publicados = [];
      servico = new ServicoDoCatalogo(repositorio, {
        publicar: (e) => publicados.push(e),
      });
    });

    describe("devolver", () => {
      test("devolve, guarda e publica ExemplarDevolvido", () => {
        servico.emprestar("E03");
        expect(servico.devolver("E03").ok).toBe(true);
        expect(repositorio.exemplar("E03")?.estado).toBe("disponivel");
        expect(publicados).toEqual([
          { tipo: "ExemplarDevolvido", exemplarId: "E03", livroId: "L02" },
        ]);
      });

      test("não devolve um exemplar que não está emprestado", () => {
        expect(servico.devolver("E04")).toMatchObject({ falha: "indisponivel" });
        expect(publicados).toEqual([]);
      });
    });

No teste do adaptador, o stub ganha `devolver` e um teste novo:

      devolver: (id) => ({
        ok: true,
        valor: { id, livroId: "L01", estado: "disponivel" },
      }),

      test("POST /exemplares/:id/devolucao chama devolver", async () => {
        const resposta = pedido("POST", "/exemplares/E05/devolucao");
        expect(resposta.status).toBe(200);
        expect(await resposta.json()).toMatchObject({ estado: "disponivel" });
      });

Saída de bun test na pasta (cortei os tempos):

    (pass) devolver > devolve, guarda e publica ExemplarDevolvido
    (pass) devolver > não devolve um exemplar que não está emprestado
    ...
    (pass) adaptador HTTP > POST /exemplares/:id/devolucao chama devolver
    (pass) o núcleo não depende de nada em tempo de execução
    (pass) o núcleo não conhece HTTP nem o Bun
    (pass) só a raiz de composição junta o núcleo e os adaptadores

     14 pass
     0 fail

**Critérios:** o evento é publicado só depois de o exemplar ser guardado, e só quando a devolução é aceite; o núcleo conhece a porta `PublicadorDeEventos`, nunca o `PublicadorNaConsola`; a rota nova só traduz HTTP; o teste de arquitetura continua verde sem ser alterado.

## Módulo 13 · Segurança, fiabilidade e operação

### Exercício 53

O SQL passa a ser fixo e o texto vai como parâmetro. O padrão do LIKE monta-se em TypeScript, já com o texto escapado: cada `%`, `_` ou `\` ganha uma barra antes, e a cláusula ESCAPE diz ao SQLite que a barra é o carácter de escape. Guarda o ficheiro em `13-Seguranca-Fiabilidade-e-Operacao/exercicios/pesquisa.ts`:

    // Exercício 53: pesquisar livros por título sem injeção de SQL
    import { Database } from "bun:sqlite";
    import { carregarBiblioteca } from "../../00-Introducao/exemplos/biblioteca.ts";

    const bd = new Database(":memory:");
    bd.run("CREATE TABLE livros (id TEXT PRIMARY KEY, titulo TEXT)");
    const inserir = bd.prepare("INSERT INTO livros VALUES (?, ?)");
    for (const l of carregarBiblioteca().livros) inserir.run(l.id, l.titulo);

    // O % e o _ são curingas no LIKE: escapam-se para valerem como texto.
    function escaparLike(texto: string): string {
      return texto.replace(/[\\%_]/g, (c) => `\\${c}`);
    }

    const SQL = "SELECT id FROM livros WHERE titulo LIKE ? ESCAPE '\\' ORDER BY id";

    function procurarPorTitulo(texto: string, escapar = true): string[] {
      const padrao = `%${escapar ? escaparLike(texto) : texto}%`;
      const linhas = bd.query<{ id: string }, [string]>(SQL).all(padrao);
      return linhas.map((l) => l.id);
    }

    for (const texto of ["os", "Maias", "' OR 1=1 --", "%", "_"]) {
      console.log(`«${texto}» → [${procurarPorTitulo(texto).join(", ")}]`);
    }
    console.log(`«%» sem escapar → ${procurarPorTitulo("%", false).length} livros`);
    bd.close();

Saída de bun run 13-Seguranca-Fiabilidade-e-Operacao/exercicios/pesquisa.ts:

    «os» → [L01, L02, L05]
    «Maias» → [L02]
    «' OR 1=1 --» → []
    «%» → []
    «_» → []
    «%» sem escapar → 10 livros

A tentativa de injeção é procurada como texto e não encontra nada. Sem o escape, o «%» do utilizador junta-se aos do padrão e a pesquisa devolve os dez livros: não é uma injeção de SQL, mas é uma pesquisa que não faz o que o utilizador pediu (e, numa tabela grande, uma consulta cara).

**Critérios:** nenhum texto do utilizador é concatenado ao SQL; o parâmetro tem o tipo certo no query; `%` e `_` são escapados e a cláusula ESCAPE está presente; a saída mostra os cinco casos; a base de dados é `:memory:` e fecha-se no fim.

### Exercício 54

A função segue o modelo do exemplo 02: primeiro recolhe todos os erros e só depois decide. O guarda de tipo ehInteiroPositivo evita conversões, e o limite vem de quem chama:

    // Exercício 54: validar um pedido de pagamento de multas
    export interface PedidoDePagamento {
      leitorId: number;
      valorCent: number;
    }

    export type Validacao =
      { ok: true; valor: PedidoDePagamento } | { ok: false; erros: string[] };

    const CAMPOS = new Set(["leitorId", "valorCent"]);
    const ehInteiroPositivo = (x: unknown): x is number =>
      Number.isSafeInteger(x) && (x as number) > 0;

    // O valor em dívida vem do servidor, nunca do pedido.
    export function validarPagamento(
      corpo: unknown,
      porPagarCent: number,
    ): Validacao {
      if (typeof corpo !== "object" || corpo === null || Array.isArray(corpo)) {
        return { ok: false, erros: ["o corpo tem de ser um objeto JSON"] };
      }
      const dados = corpo as Record<string, unknown>;
      const erros = Object.keys(dados)
        .filter((c) => !CAMPOS.has(c))
        .map((c) => `campo desconhecido: ${c}`);
      const { leitorId, valorCent } = dados;
      if (!ehInteiroPositivo(leitorId)) erros.push("leitorId inválido");
      if (!ehInteiroPositivo(valorCent)) {
        erros.push("valorCent tem de ser um inteiro positivo, em cêntimos");
      } else if (valorCent > porPagarCent) {
        erros.push(`valorCent passa o que está por pagar (${porPagarCent})`);
      }
      if (erros.length > 0 || !ehInteiroPositivo(leitorId)) {
        return { ok: false, erros };
      }
      return { ok: true, valor: { leitorId, valorCent: valorCent as number } };
    }

Os testes (`pagamento.test.ts`):

    import { describe, expect, test } from "bun:test";
    import { validarPagamento } from "./pagamento.ts";

    describe("validarPagamento", () => {
      test("aceita pagar parte do que está em dívida", () => {
        expect(validarPagamento({ leitorId: 7, valorCent: 200 }, 500)).toEqual({
          ok: true,
          valor: { leitorId: 7, valorCent: 200 },
        });
      });

      test("aceita pagar tudo", () => {
        expect(validarPagamento({ leitorId: 3, valorCent: 60 }, 60).ok).toBe(true);
      });

      test("recusa pagar mais do que se deve", () => {
        expect(validarPagamento({ leitorId: 3, valorCent: 61 }, 60)).toEqual({
          ok: false,
          erros: ["valorCent passa o que está por pagar (60)"],
        });
      });

      test.each([[0], [-60], [0.6], ["60"]])("recusa o valor %p", (valorCent) => {
        expect(validarPagamento({ leitorId: 3, valorCent }, 60).ok).toBe(false);
      });

      test("recusa campos a mais, como um desconto vindo do cliente", () => {
        const r = validarPagamento(
          { leitorId: 3, valorCent: 60, desconto: 60 },
          60,
        );
        expect(r).toEqual({ ok: false, erros: ["campo desconhecido: desconto"] });
      });
    });

Saída de bun test pagamento.test.ts:

    bun test v1.5.0 (9749a871a)

    pagamento.test.ts:
    (pass) validarPagamento > aceita pagar parte do que está em dívida [0.31ms]
    (pass) validarPagamento > aceita pagar tudo [0.03ms]
    (pass) validarPagamento > recusa pagar mais do que se deve [0.04ms]
    (pass) validarPagamento > recusa o valor 0 [0.02ms]
    (pass) validarPagamento > recusa o valor -60
    (pass) validarPagamento > recusa o valor 0.6
    (pass) validarPagamento > recusa o valor "60"
    (pass) validarPagamento > recusa campos a mais, como um desconto vindo do cliente [0.04ms]

     8 pass
     0 fail
     8 expect() calls
    Ran 8 tests across 1 file. [16.00ms]

**Critérios:** os campos desconhecidos são recusados pelo nome; 0, valores negativos, decimais e textos são recusados; pagar exatamente o que se deve é aceite e pagar mais é recusado; o valor em dívida não vem do corpo do pedido; o test.each tem cada caso dentro de um array; todos os testes passam.

### Exercício 55

A limpeza é uma função pura, separada da escrita, o que a torna fácil de testar. O registo aplica-a a todos os campos antes de os juntar à linha:

    // Exercício 55: um registo estruturado que esconde dados sensíveis
    type Valor = string | number | boolean;
    type Campos = Record<string, Valor>;

    const SENSIVEIS = new Set(["password", "token", "email", "authorization"]);
    const EMAIL = /[\w.+-]+@[\w-]+(\.[\w-]+)+/g;

    function limparValor(chave: string, valor: Valor): Valor {
      if (SENSIVEIS.has(chave.toLowerCase())) return "[oculto]";
      if (typeof valor === "string") return valor.replace(EMAIL, "[email]");
      return valor;
    }

    // Esconde os campos sensíveis e qualquer email que apareça num texto.
    export function limpar(campos: Campos): Campos {
      const pares = Object.entries(campos).map(([c, v]) => [c, limparValor(c, v)]);
      return Object.fromEntries(pares);
    }

    export function criarRegisto(
      escrever: (linha: string) => void,
      agora: () => Date,
    ) {
      return (nivel: string, msg: string, campos: Campos = {}) =>
        escrever(
          JSON.stringify({
            ts: agora().toISOString(),
            nivel,
            msg,
            ...limpar(campos),
          }),
        );
    }

    if (import.meta.main) {
      const registar = criarRegisto(
        console.log,
        () => new Date("2026-12-15T10:00:00Z"),
      );
      registar("aviso", "início de sessão falhado", {
        email: "eva.rodrigues@exemplo.pt",
        password: "segredo123",
        tentativas: 3,
      });
      registar("info", "aviso enviado", {
        detalhe: "para carla.mendes@exemplo.pt",
      });
    }

Saída de bun run registo-seguro.ts:

    {"ts":"2026-12-15T10:00:00.000Z","nivel":"aviso","msg":"início de sessão falhado","email":"[oculto]","password":"[oculto]","tentativas":3}
    {"ts":"2026-12-15T10:00:00.000Z","nivel":"info","msg":"aviso enviado","detalhe":"para [email]"}

Os testes (`registo-seguro.test.ts`):

    import { expect, test } from "bun:test";
    import { criarRegisto, limpar } from "./registo-seguro.ts";

    test("esconde os campos sensíveis, sem olhar a maiúsculas", () => {
      expect(limpar({ Password: "x", token: "abc", leitorId: 5 })).toEqual({
        Password: "[oculto]",
        token: "[oculto]",
        leitorId: 5,
      });
    });

    test("esconde emails dentro de textos", () => {
      expect(limpar({ detalhe: "de ana.ferreira@exemplo.pt e b@c.pt" })).toEqual({
        detalhe: "de [email] e [email]",
      });
    });

    test("a linha escrita não contém a password", () => {
      const linhas: string[] = [];
      const registar = criarRegisto(
        (l) => linhas.push(l),
        () => new Date(0),
      );
      registar("aviso", "falhou", { password: "segredo123" });
      expect(linhas[0]).not.toContain("segredo123");
      expect(JSON.parse(linhas[0] ?? "{}")).toMatchObject({ password: "[oculto]" });
    });

Saída de bun test registo-seguro.test.ts:

    bun test v1.5.0 (9749a871a)

    registo-seguro.test.ts:
    (pass) esconde os campos sensíveis, sem olhar a maiúsculas [0.34ms]
    (pass) esconde emails dentro de textos [0.12ms]
    (pass) a linha escrita não contém a password [0.19ms]

     3 pass
     0 fail
     4 expect() calls
    Ran 3 tests across 1 file. [20.00ms]

Esconder o email não impede a investigação de um incidente: o leitorId continua no registo e chega para o encontrar na base de dados, onde o acesso é controlado.

**Critérios:** os campos sensíveis ficam ocultos sem olhar a maiúsculas; os emails dentro de textos são substituídos; o relógio é injetado; os campos não sensíveis passam intactos; há um teste que prova que a password não aparece na linha escrita.

### Exercício 56

O estado meio-aberto não precisa de ser guardado: calcula-se a partir do momento em que o disjuntor abriu e do relógio. Uma falha na experiência volta a abrir e reinicia a contagem do tempo:

    // Exercício 56: um disjuntor (circuit breaker) com relógio injetado
    export type Estado = "fechado" | "aberto" | "meio-aberto";

    export class DisjuntorAberto extends Error {
      constructor() {
        super("disjuntor aberto: o serviço não foi chamado");
      }
    }

    export interface OpcoesDoDisjuntor {
      limiteDeFalhas: number; // falhas seguidas que abrem o disjuntor
      esperaMs: number; // tempo aberto antes de deixar passar uma experiência
      agora: () => number; // milissegundos; nos testes, um relógio falso
    }

    export class Disjuntor {
      private aberto = false;
      private falhasSeguidas = 0;
      private abertoEm = 0;

      constructor(private readonly o: OpcoesDoDisjuntor) {}

      get estado(): Estado {
        if (!this.aberto) return "fechado";
        const passou = this.o.agora() - this.abertoEm >= this.o.esperaMs;
        return passou ? "meio-aberto" : "aberto";
      }

      async chamar<T>(operacao: () => Promise<T>): Promise<T> {
        if (this.estado === "aberto") throw new DisjuntorAberto();
        try {
          const resultado = await operacao();
          this.aberto = false; // um sucesso fecha e repõe a contagem
          this.falhasSeguidas = 0;
          return resultado;
        } catch (erro) {
          this.falhasSeguidas += 1;
          const experiencia = this.estado === "meio-aberto";
          if (experiencia || this.falhasSeguidas >= this.o.limiteDeFalhas) {
            this.aberto = true;
            this.abertoEm = this.o.agora();
          }
          throw erro;
        }
      }
    }

Os testes (`disjuntor.test.ts`) usam um relógio falso, que avança quando se muda a variável agora:

    import { beforeEach, describe, expect, test } from "bun:test";
    import { Disjuntor, DisjuntorAberto } from "./disjuntor.ts";

    let agora = 0;
    let chamadas = 0;
    let disjuntor: Disjuntor;
    const falha = async () => {
      chamadas += 1;
      throw new Error("503");
    };
    const sucesso = async () => {
      chamadas += 1;
      return "ok";
    };

    async function falharVezes(n: number): Promise<void> {
      for (let i = 0; i < n; i++) {
        await disjuntor.chamar(falha).catch(() => undefined);
      }
    }

    beforeEach(() => {
      agora = 0;
      chamadas = 0;
      disjuntor = new Disjuntor({
        limiteDeFalhas: 3,
        esperaMs: 30_000,
        agora: () => agora,
      });
    });

    describe("Disjuntor", () => {
      test("abre ao fim de três falhas seguidas", async () => {
        await falharVezes(2);
        expect(disjuntor.estado).toBe("fechado");
        await falharVezes(1);
        expect(disjuntor.estado).toBe("aberto");
      });

      test("aberto, recusa logo sem chamar o serviço", async () => {
        await falharVezes(3);
        await expect(disjuntor.chamar(sucesso)).rejects.toBeInstanceOf(
          DisjuntorAberto,
        );
        expect(chamadas).toBe(3);
      });

      test("depois da espera deixa passar uma experiência que fecha", async () => {
        await falharVezes(3);
        agora = 30_000;
        expect(disjuntor.estado).toBe("meio-aberto");
        expect(await disjuntor.chamar(sucesso)).toBe("ok");
        expect(disjuntor.estado).toBe("fechado");
      });

      test("uma falha na experiência volta a abrir por mais 30 s", async () => {
        await falharVezes(3);
        agora = 30_000;
        await falharVezes(1);
        expect(disjuntor.estado).toBe("aberto");
        agora = 59_999;
        expect(disjuntor.estado).toBe("aberto");
      });

      test("um sucesso pelo meio repõe a contagem", async () => {
        await falharVezes(2);
        await disjuntor.chamar(sucesso);
        await falharVezes(2);
        expect(disjuntor.estado).toBe("fechado");
      });
    });

Saída de bun test disjuntor.test.ts:

    bun test v1.5.0 (9749a871a)

    disjuntor.test.ts:
    (pass) Disjuntor > abre ao fim de três falhas seguidas [0.40ms]
    (pass) Disjuntor > aberto, recusa logo sem chamar o serviço [0.10ms]
    (pass) Disjuntor > depois da espera deixa passar uma experiência que fecha [0.07ms]
    (pass) Disjuntor > uma falha na experiência volta a abrir por mais 30 s [0.70ms]
    (pass) Disjuntor > um sucesso pelo meio repõe a contagem [0.10ms]

     5 pass
     0 fail
     10 expect() calls
    Ran 5 tests across 1 file. [17.00ms]

O segundo teste confirma o que interessa ao catálogo externo: com o disjuntor aberto, o contador de chamadas fica em 3 e o serviço em baixo deixa de receber pedidos. Na Biblioteca, o disjuntor envolve a chamada com novas tentativas do exemplo 04, e, quando está aberto, a página do livro mostra os dados locais sem a capa vinda do catálogo.

**Critérios:** os três estados estão implementados; com o disjuntor aberto, o serviço não é chamado; o relógio é injetado e nenhum teste espera tempo real; uma falha na experiência volta a abrir; um sucesso repõe a contagem; as asserções assíncronas usam await; todos os testes passam.

## Módulo 14 · Projeto final: a Biblioteca

### Exercício 57

O caso de uso fica no serviço, que já sabe calcular o atraso e a multa com as funções do domínio. Em `src/servico.ts` acrescenta diasDeAtraso ao import de `./dominio.ts`, o tipo da resposta e o método:

    export interface EmprestimoAtivo {
      id: string;
      exemplarId: string;
      titulo: string;
      dataLimite: string;
      diasDeAtraso: number;
      multaCent: number;
    }

    emprestimosAtivos(leitorId: number): Resultado<EmprestimoAtivo[]> {
      const leitor = this.repo.leitor(leitorId);
      if (!leitor) return naoExiste(`o leitor ${leitorId}`);
      const hoje = this.hoje();
      const ativos = this.repo.emprestimos(leitorId).filter(ativo);
      return sucesso(
        ativos.map((e) => {
          const livroId = this.repo.exemplar(e.exemplarId)?.livroId ?? "";
          return {
            id: e.id,
            exemplarId: e.exemplarId,
            titulo: this.repo.livro(livroId)?.titulo ?? "?",
            dataLimite: e.dataLimite,
            diasDeAtraso: diasDeAtraso(e.dataLimite, hoje),
            multaCent: multaCent(e, leitor.tipo, hoje),
          };
        }),
      );
    }

Em `src/http.ts`, a rota nova, ao lado da das multas:

    "/leitores/:id/emprestimos": {
      GET: (pedido) => {
        const id = Number(pedido.params.id);
        if (!ehId(id)) return responder(pedido, invalido("Leitor inválido"));
        return responder(pedido, servico.emprestimosAtivos(id));
      },
    },

Os testes (`testes/emprestimos-do-leitor.test.ts`):

    // Módulo 14 · Exercício 57: os empréstimos ativos de um leitor
    // Testes: bun test 14-Projeto-Final/biblioteca/testes/emprestimos-do-leitor.test.ts
    import { afterAll, expect, test } from "bun:test";
    import { iniciarServidor } from "../src/http.ts";
    import { RepositorioEmMemoria } from "../src/repositorio-memoria.ts";
    import { ServicoDaBiblioteca } from "../src/servico.ts";

    const silencioso = { info: () => {}, aviso: () => {} };
    const servico = new ServicoDaBiblioteca(
      new RepositorioEmMemoria(),
      () => "2026-12-15",
      silencioso,
    );
    const servidor = iniciarServidor(servico, silencioso);
    afterAll(() => {
      servidor.stop();
    });

    const pedir = (caminho: string) => fetch(new URL(caminho, servidor.url));

    test("a Eva tem um empréstimo ativo com 7 dias de atraso", async () => {
      const resposta = await pedir("/leitores/5/emprestimos");
      expect(resposta.status).toBe(200);
      expect(await resposta.json()).toEqual([
        {
          id: "P04",
          exemplarId: "E01",
          titulo: "Os Lusíadas",
          dataLimite: "2026-12-08",
          diasDeAtraso: 7,
          multaCent: 140,
        },
      ]);
    });

    test("os devolvidos não aparecem", async () => {
      const resposta = await pedir("/leitores/2/emprestimos");
      const lista = (await resposta.json()) as { id: string }[];
      expect(lista.map((e) => e.id)).toEqual(["P07"]); // o P02 já foi devolvido
    });

    test("um leitor sem empréstimos ativos recebe uma lista vazia", async () => {
      expect(await (await pedir("/leitores/7/emprestimos")).json()).toEqual([]);
    });

    test.each([
      ["/leitores/99/emprestimos", 404],
      ["/leitores/zero/emprestimos", 400],
    ])("%s dá %i", async (caminho, estado) => {
      expect((await pedir(caminho)).status).toBe(estado);
    });

Saída de bun test 14-Projeto-Final/biblioteca/testes/emprestimos-do-leitor.test.ts:

    bun test v1.5.0 (9749a871a)

    14-Projeto-Final\biblioteca\testes\emprestimos-do-leitor.test.ts:
    (pass) a Eva tem um empréstimo ativo com 7 dias de atraso [1.89ms]
    (pass) os devolvidos não aparecem [0.33ms]
    (pass) um leitor sem empréstimos ativos recebe uma lista vazia [0.17ms]
    (pass) /leitores/99/emprestimos dá 404 [0.22ms]
    (pass) /leitores/zero/emprestimos dá 400 [0.12ms]

     5 pass
     0 fail
     6 expect() calls
    Ran 5 tests across 1 file. [30.00ms]

**Critérios:** a lógica está no serviço e o adaptador só valida e traduz; os devolvidos ficam de fora; os dias de atraso e a multa usam as funções do domínio e o relógio injetado; 404 e 400 testados; o servidor arranca com `port: 0` e para no fim dos testes; os testes antigos continuam a passar.

### Exercício 58

A porta muda primeiro. Em `src/portas.ts`, o prefixo novo e, na interface Repositorio, o método novo:

    export type PrefixoDeId = "P" | "R" | "G";
    guardarPagamento(p: Pagamento): void;

Os dois repositórios ganham o contador G (a partir do G01 dos dados) e o método. No repositório em memória (importa também o tipo Pagamento), no construtor e como método:

    G: maiorNumero(dados.pagamentos),

    guardarPagamento(p: Pagamento) {
      substituir(this.dados.pagamentos, p);
    }

No repositório SQLite, também no construtor e como método:

    inserir.run({ prefixo: "G", ultimo: maior(dados.pagamentos) });

    guardarPagamento(p: Pagamento) {
      this.gravar("pagamentos", p);
    }

O caso de uso, em `src/servico.ts` (importa euros do domínio e o tipo Pagamento):

    pagar(
      leitorId: number,
      valorCent: number,
    ): Resultado<Pagamento & { porPagarCent: number }> {
      const leitor = this.repo.leitor(leitorId);
      if (!leitor) return naoExiste(`o leitor ${leitorId}`);
      if (!Number.isSafeInteger(valorCent) || valorCent <= 0) {
        return falha("invalido", "O valor tem de ser um inteiro positivo");
      }
      // O valor em dívida calcula-o o servidor; nunca vem do pedido.
      const { porPagarCent } = this.situacao(leitor);
      if (valorCent > porPagarCent) {
        return falha("recusado", `Só há ${euros(porPagarCent)} por pagar`);
      }
      const pagamento: Pagamento = {
        id: this.repo.proximoId("G"),
        leitorId,
        valorCent,
        data: this.hoje(),
      };
      this.repo.guardarPagamento(pagamento);
      return sucesso({ ...pagamento, porPagarCent: porPagarCent - valorCent });
    }

E a rota, em `src/http.ts`:

    "/leitores/:id/pagamentos": {
      POST: async (pedido) => {
        const id = Number(pedido.params.id);
        const { valorCent } = await lerCorpo(pedido);
        if (!ehId(id) || !ehId(valorCent)) {
          const texto = "Indica valorCent, em cêntimos inteiros";
          return responder(pedido, invalido(texto));
        }
        return responder(pedido, servico.pagar(id, valorCent), 201);
      },
    },

Os testes (`testes/pagamentos.test.ts`):

    // Módulo 14 · Exercício 58: pagar multas
    // Testes: bun test 14-Projeto-Final/biblioteca/testes/pagamentos.test.ts
    import { describe, expect, test } from "bun:test";
    import type { Resultado } from "../src/dominio.ts";
    import { iniciarServidor } from "../src/http.ts";
    import type { Repositorio } from "../src/portas.ts";
    import { RepositorioEmMemoria } from "../src/repositorio-memoria.ts";
    import { RepositorioSqlite } from "../src/repositorio-sqlite.ts";
    import { ServicoDaBiblioteca } from "../src/servico.ts";

    const silencioso = { info: () => {}, aviso: () => {} };
    const mensagem = <T>(r: Resultado<T>) => (r.ok ? "" : r.falha.mensagem);
    const implementacoes: [string, () => Repositorio][] = [
      ["em memória", () => new RepositorioEmMemoria()],
      ["SQLite", () => new RepositorioSqlite()],
    ];

    describe.each(implementacoes)("pagar, com o repositório %s", (_n, criar) => {
      const novoServico = () =>
        new ServicoDaBiblioteca(criar(), () => "2026-12-15", silencioso);

      test("a Gabriela paga 3,00 € e só desbloqueia com mais 1 cêntimo", () => {
        const servico = novoServico();
        const primeiro = servico.pagar(7, 300);
        expect(
          primeiro.ok && [primeiro.valor.id, primeiro.valor.porPagarCent],
        ).toEqual(["G02", 200]);
        expect(servico.requisitar(7, "E02").ok).toBe(false);
        expect(servico.pagar(7, 1).ok).toBe(true);
        expect(servico.requisitar(7, "E02").ok).toBe(true);
      });

      test("não aceita pagar mais do que se deve", () => {
        expect(mensagem(novoServico().pagar(3, 61))).toBe("Só há 0,60 € por pagar");
      });

      test("quem já pagou tudo não tem nada para pagar", () => {
        expect(novoServico().pagar(2, 1).ok).toBe(false);
      });
    });

    test("pela API, o valor tem de ser um inteiro em cêntimos", async () => {
      const servico = new ServicoDaBiblioteca(
        new RepositorioEmMemoria(),
        () => "2026-12-15",
        silencioso,
      );
      const servidor = iniciarServidor(servico, silencioso);
      const pagar = (corpo: object) =>
        fetch(new URL("/leitores/3/pagamentos", servidor.url), {
          method: "POST",
          body: JSON.stringify(corpo),
        });
      const estados = [];
      for (const corpo of [
        { valorCent: "60" },
        { valorCent: 0.6 },
        { valorCent: 60 },
      ]) {
        estados.push((await pagar(corpo)).status);
      }
      servidor.stop();
      expect(estados).toEqual([400, 400, 201]);
    });

Saída de bun test 14-Projeto-Final/biblioteca/testes/pagamentos.test.ts:

    bun test v1.5.0 (9749a871a)

    14-Projeto-Final\biblioteca\testes\pagamentos.test.ts:
    (pass) pagar, com o repositório em memória > a Gabriela paga 3,00 € e só desbloqueia com mais 1 cêntimo [2.72ms]
    (pass) pagar, com o repositório em memória > não aceita pagar mais do que se deve [0.09ms]
    (pass) pagar, com o repositório em memória > quem já pagou tudo não tem nada para pagar [0.25ms]
    (pass) pagar, com o repositório SQLite > a Gabriela paga 3,00 € e só desbloqueia com mais 1 cêntimo [3.40ms]
    (pass) pagar, com o repositório SQLite > não aceita pagar mais do que se deve [0.91ms]
    (pass) pagar, com o repositório SQLite > quem já pagou tudo não tem nada para pagar [0.85ms]
    (pass) pela API, o valor tem de ser um inteiro em cêntimos [8.07ms]

     7 pass
     0 fail
     13 expect() calls
    Ran 7 tests across 1 file. [51.00ms]

O primeiro teste mostra porque o limite do bloqueio está escrito como «200 ou mais»: com 2,00 € por pagar, a Gabriela continua sem poder requisitar.

**Critérios:** o valor em dívida é calculado pelo servidor; valores que não são inteiros positivos dão 400; pagar mais do que se deve é recusado; os ids dos pagamentos vêm do contador; os testes correm com os dois repositórios; os testes antigos continuam a passar.

### Exercício 59

A normalização é uma regra pura, por isso vai para `src/dominio.ts`. A forma NFD separa cada letra do seu acento, e a expressão regular com a flag u apaga as marcas:

    // Para pesquisar: «Eça» e «eca» ficam iguais (sem acentos nem maiúsculas).
    export function normalizar(texto: string): string {
      return texto
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "")
        .toLowerCase();
    }

Em `src/servico.ts` (importa normalizar), o início de listarLivros passa a filtrar; o resto do método fica igual:

    listarLivros(pesquisa = ""): LivroNoCatalogo[] {
      const procurado = normalizar(pesquisa.trim());
      const encontrados = this.repo
        .livros()
        .filter((l) => normalizar(`${l.titulo} ${l.autor}`).includes(procurado));
      return encontrados.map((livro) => {

Em `src/http.ts`, a rota GET /livros lê o parâmetro q do URL, que chega já descodificado:

    GET: (pedido) => {
      const q = new URL(pedido.url).searchParams.get("q") ?? "";
      if (q.length > 50) {
        const texto = "Pesquisa com mais de 50 caracteres";
        return responder(pedido, invalido(texto));
      }
      return responder(pedido, sucesso(servico.listarLivros(q)));
    },

Os testes (`testes/pesquisa.test.ts`):

    // Módulo 14 · Exercício 59: pesquisar livros por título ou autor
    // Testes: bun test 14-Projeto-Final/biblioteca/testes/pesquisa.test.ts
    import { afterAll, describe, expect, test } from "bun:test";
    import { normalizar } from "../src/dominio.ts";
    import { iniciarServidor } from "../src/http.ts";
    import { RepositorioSqlite } from "../src/repositorio-sqlite.ts";
    import { ServicoDaBiblioteca } from "../src/servico.ts";

    const silencioso = { info: () => {}, aviso: () => {} };
    const servico = new ServicoDaBiblioteca(
      new RepositorioSqlite(),
      () => "2026-12-15",
      silencioso,
    );
    const ids = (texto: string) => servico.listarLivros(texto).map((l) => l.id);

    test("normalizar tira os acentos e as maiúsculas", () => {
      expect(normalizar("Aparição de Eça")).toBe("aparicao de eca");
    });

    describe("listarLivros com pesquisa", () => {
      test.each([
        ["eca", ["L02", "L03"]], // Eça de Queirós, pelo autor
        ["SARAMAGO", ["L08", "L09"]],
        ["aparicao", ["L07"]], // pelo título, sem o acento
        ["  mensagem ", ["L04"]],
        ["xyz", []],
      ])("«%s» encontra %j", (texto, esperado) => {
        expect(ids(texto)).toEqual(esperado);
      });

      test("sem pesquisa, lista os dez livros", () => {
        expect(ids("")).toHaveLength(10);
      });
    });

    describe("GET /livros?q=", () => {
      const servidor = iniciarServidor(servico, silencioso);
      afterAll(() => {
        servidor.stop();
      });
      const pedir = (q: string) =>
        fetch(new URL(`/livros?q=${encodeURIComponent(q)}`, servidor.url));

      test("a pesquisa chega ao serviço já descodificada", async () => {
        const livros = (await (await pedir("Eça")).json()) as { id: string }[];
        expect(livros.map((l) => l.id)).toEqual(["L02", "L03"]);
      });

      test("um % é só um carácter, não um curinga", async () => {
        expect(await (await pedir("%")).json()).toEqual([]);
      });

      test("uma pesquisa com mais de 50 caracteres é recusada", async () => {
        expect((await pedir("a".repeat(51))).status).toBe(400);
      });
    });

Saída de bun test 14-Projeto-Final/biblioteca/testes/pesquisa.test.ts:

    bun test v1.5.0 (9749a871a)

    14-Projeto-Final\biblioteca\testes\pesquisa.test.ts:
    (pass) normalizar tira os acentos e as maiúsculas [2.01ms]
    (pass) listarLivros com pesquisa > «eca» encontra ["L02","L03"] [0.58ms]
    (pass) listarLivros com pesquisa > «SARAMAGO» encontra ["L08","L09"] [0.07ms]
    (pass) listarLivros com pesquisa > «aparicao» encontra ["L07"] [0.05ms]
    (pass) listarLivros com pesquisa > «  mensagem » encontra ["L04"] [0.08ms]
    (pass) listarLivros com pesquisa > «xyz» encontra [] [0.04ms]
    (pass) listarLivros com pesquisa > sem pesquisa, lista os dez livros [0.16ms]
    (pass) GET /livros?q= > a pesquisa chega ao serviço já descodificada [1.61ms]
    (pass) GET /livros?q= > um % é só um carácter, não um curinga [0.25ms]
    (pass) GET /livros?q= > uma pesquisa com mais de 50 caracteres é recusada [0.22ms]

     10 pass
     0 fail
     10 expect() calls
    Ran 10 tests across 1 file. [33.00ms]

Como a pesquisa é feita em TypeScript, sobre os livros que o repositório devolve, funciona igual com os dois repositórios e o `%` não tem significado especial. Num catálogo com milhares de livros, a pesquisa passaria para a porta (com LIKE e ESCAPE, como no exercício 53), e o teste de contrato mostraria logo que o LIKE do SQLite não ignora os acentos.

**Critérios:** normalizar é pura e testada; a pesquisa ignora maiúsculas, acentos e espaços nas pontas e procura no título e no autor; sem pesquisa, a lista é a de sempre; a rota recusa textos longos com 400; o teste da rota usa um texto codificado no URL.

### Exercício 60

A porta nova, em `src/portas.ts`:

    // Envia um aviso a um leitor. Pode falhar: o servidor de email cai.
    export interface Notificador {
      enviar(para: string, assunto: string, texto: string): void;
    }

Em `src/servico.ts`, o construtor recebe o notificador (`private readonly notificador: Notificador`, com o tipo importado de `./portas.ts`), a devolução chama `this.avisar(primeira);` logo a seguir ao registo «exemplar guardado», e o aviso é um método privado:

    // Chamado depois de a devolução estar guardada: uma falha aqui não a desfaz.
    private avisar(reserva: Reserva): void {
      const leitor = this.repo.leitor(reserva.leitorId);
      const campos = { reservaId: reserva.id, leitorId: reserva.leitorId };
      if (!leitor?.email) {
        this.registo.aviso("leitor sem email: avisar no balcão", campos);
        return;
      }
      const titulo = this.repo.livro(reserva.livroId)?.titulo ?? reserva.livroId;
      const ate = somarDias(this.hoje(), REGRAS.diasDeReservaGuardada);
      try {
        this.notificador.enviar(
          leitor.email,
          `Reserva disponível: ${titulo}`,
          `Guardado no balcão até ${ate}.`,
        );
        this.registo.info("aviso enviado", campos);
      } catch {
        this.registo.aviso("aviso por enviar", campos);
      }
    }

O try e catch é o ponto do exercício: a devolução já está guardada quando o aviso sai, e uma falha do email só deixa um aviso no registo, nunca desfaz a devolução nem dá erro ao balcão. O adaptador para a raiz de composição (`src/notificador.ts`):

    // Módulo 14 · Exercício 60: um notificador que escreve na consola (adaptador)
    // Usado por: 14-Projeto-Final/biblioteca/src/principal.ts
    import type { Notificador } from "./portas.ts";

    // Em produção, seria um adaptador para o servidor de email da câmara.
    export class NotificadorNaConsola implements Notificador {
      enviar(para: string, assunto: string, texto: string): void {
        console.log(`  [email para ${para}] ${assunto}. ${texto}`);
      }
    }

Quem já constrói o serviço passa o quarto argumento: `new NotificadorNaConsola()` em `principal.ts` e `{ enviar: () => {} }` em `testes/servico.test.ts` e `testes/http.test.ts`. Os testes novos (`testes/avisos.test.ts`):

    // Módulo 14 · Exercício 60: avisar o leitor quando a reserva fica guardada
    // Testes: bun test 14-Projeto-Final/biblioteca/testes/avisos.test.ts
    import { beforeEach, expect, test } from "bun:test";
    import type { Notificador } from "../src/portas.ts";
    import { RepositorioEmMemoria } from "../src/repositorio-memoria.ts";
    import { ServicoDaBiblioteca } from "../src/servico.ts";

    let enviados: string[];
    let registos: string[];
    let emailEmBaixo: boolean;

    // Um notificador falso: guarda as mensagens ou falha, conforme o teste.
    const notificador: Notificador = {
      enviar: (para, assunto, texto) => {
        if (emailEmBaixo) throw new Error("servidor de email indisponível");
        enviados.push(`${para} · ${assunto} · ${texto}`);
      },
    };
    const registo = {
      info: (msg: string) => registos.push(msg),
      aviso: (msg: string) => registos.push(msg),
    };
    const novoServico = () =>
      new ServicoDaBiblioteca(
        new RepositorioEmMemoria(),
        () => "2026-12-15",
        registo,
        notificador,
      );

    beforeEach(() => {
      enviados = [];
      registos = [];
      emailEmBaixo = false;
    });

    test("avisa por email o primeiro da fila", () => {
      novoServico().devolver("P06");
      expect(enviados).toEqual([
        "carla.mendes@exemplo.pt · Reserva disponível: A Cidade e as Serras" +
          " · Guardado no balcão até 2026-12-18.",
      ]);
      expect(registos).toContain("aviso enviado");
    });

    test("um leitor sem email fica para o balcão avisar", () => {
      const servico = novoServico();
      servico.reservar(4, "L08"); // o Diogo não tem email
      servico.devolver("P09");
      expect(enviados).toEqual([]);
      expect(registos).toContain("leitor sem email: avisar no balcão");
    });

    test("se o email falhar, a devolução fica feita na mesma", () => {
      emailEmBaixo = true;
      const r = novoServico().devolver("P06");
      expect(r.ok && r.valor.estado).toBe("reservado");
      expect(registos).toContain("aviso por enviar");
    });

    test("sem reservas, não há aviso", () => {
      novoServico().devolver("P09");
      expect([enviados, registos]).toEqual([[], []]);
    });

Saída de bun test 14-Projeto-Final/biblioteca/testes/avisos.test.ts:

    bun test v1.5.0 (9749a871a)

    14-Projeto-Final\biblioteca\testes\avisos.test.ts:
    (pass) avisa por email o primeiro da fila [2.19ms]
    (pass) um leitor sem email fica para o balcão avisar [1.17ms]
    (pass) se o email falhar, a devolução fica feita na mesma [0.21ms]
    (pass) sem reservas, não há aviso [0.09ms]

     4 pass
     0 fail
     7 expect() calls
    Ran 4 tests across 1 file. [24.00ms]

Na demonstração (bun run 14-Projeto-Final/biblioteca/src/principal.ts), o email aparece antes da linha do pedido, porque é escrito enquanto o servidor trata a devolução:

      [email para carla.mendes@exemplo.pt] Reserva disponível: A Cidade e as Serras. Guardado no balcão até 2026-12-18.
    POST /emprestimos/P06/devolucao → 200
      {"emprestimoId":"P06","exemplarId":"E05","multaCent":0,"estado":"reservado","guardadoPara":3}

**Critérios:** o serviço depende da porta e não de um adaptador; o leitor sem email e a falha do envio estão tratados e testados; a devolução nunca falha por causa do aviso; o adaptador da consola fica na raiz de composição; os testes antigos foram atualizados e continuam a passar.

## Fontes e leituras

- Documentação do Bun (test runner): https://bun.com/docs/test
- SWEBOK, o corpo de conhecimento da engenharia de software (IEEE Computer Society): https://www.computer.org/education/bodies-of-knowledge/software-engineering
- Catálogo de refatorizações de Martin Fowler: https://refactoring.com/catalog/
- Manifesto Ágil em português: https://agilemanifesto.org/iso/ptpt/manifesto.html
