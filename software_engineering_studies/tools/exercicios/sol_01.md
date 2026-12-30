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
