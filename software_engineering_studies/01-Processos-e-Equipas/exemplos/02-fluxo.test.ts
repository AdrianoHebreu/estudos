// Módulo 01 · Exemplo 02: testes das métricas de fluxo
// Executar: bun test 01-Processos-e-Equipas/exemplos
import { describe, expect, test } from "bun:test";
import { preverSprints, velocidades } from "./01-velocidade.ts";
import { concluidas, cycleTime, leadTime, medirFluxo } from "./02-fluxo.ts";
import { TAREFAS, type Tarefa } from "./tarefas.ts";

const tarefa = (iniciada: string, concluida: string): Tarefa => ({
  id: "X",
  titulo: "teste",
  pontos: 1,
  sprint: 1,
  criada: "2026-11-01",
  iniciada,
  concluida,
});

describe("métricas de fluxo", () => {
  test("o lead time conta desde a entrada no backlog", () => {
    const [t] = concluidas([tarefa("2026-11-05", "2026-11-09")]);
    expect(t && leadTime(t)).toBe(8);
  });

  test("o cycle time conta desde o início do trabalho", () => {
    const [t] = concluidas([tarefa("2026-11-05", "2026-11-09")]);
    expect(t && cycleTime(t)).toBe(4);
  });

  test("tarefas por começar não entram nas métricas", () => {
    expect(concluidas(TAREFAS)).toHaveLength(16);
  });

  test("o WIP médio é throughput × cycle time (lei de Little)", () => {
    const f = medirFluxo(concluidas(TAREFAS));
    expect(f.wipMedio).toBeCloseTo(f.throughput * f.cycleTimeMedio, 10);
  });
});

describe("velocidade e previsão", () => {
  test("soma os pontos das tarefas concluídas em cada sprint", () => {
    expect(velocidades(TAREFAS)).toEqual([18, 21, 15, 20]);
  });

  test("a previsão é um intervalo, não um número", () => {
    expect(preverSprints([18, 21, 15, 20], 60)).toEqual({
      otimista: 3,
      provavel: 4,
      pessimista: 4,
    });
  });
});
