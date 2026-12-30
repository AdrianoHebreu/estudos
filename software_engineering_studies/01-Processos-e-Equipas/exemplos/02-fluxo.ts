// Módulo 01 · Exemplo 02: métricas de fluxo e a lei de Little
// Executar: bun run 01-Processos-e-Equipas/exemplos/02-fluxo.ts
import { TAREFAS, type Tarefa } from "./tarefas.ts";

const MS_POR_DIA = 24 * 60 * 60 * 1000;
const dia = (data: string) => Date.parse(`${data}T00:00:00Z`) / MS_POR_DIA;

type Concluida = Tarefa & { iniciada: string; concluida: string };

export function concluidas(tarefas: readonly Tarefa[]): Concluida[] {
  return tarefas.filter(
    (t): t is Concluida => t.iniciada !== null && t.concluida !== null,
  );
}

// Lead time: do pedido (entrada no backlog) até à entrega.
export const leadTime = (t: Concluida) => dia(t.concluida) - dia(t.criada);

// Cycle time: do início do trabalho até à entrega.
export const cycleTime = (t: Concluida) => dia(t.concluida) - dia(t.iniciada);

export const media = (xs: readonly number[]) =>
  xs.reduce((a, b) => a + b, 0) / xs.length;

export interface Fluxo {
  dias: number;
  throughput: number;
  cycleTimeMedio: number;
  wipMedio: number;
}

// Mede o fluxo entre o primeiro início e a última entrega.
export function medirFluxo(feitas: readonly Concluida[]): Fluxo {
  const inicio = Math.min(...feitas.map((t) => dia(t.iniciada)));
  const fim = Math.max(...feitas.map((t) => dia(t.concluida)));
  const dias = fim - inicio;
  // Trabalho em curso dia a dia: tarefas já iniciadas e ainda não entregues.
  let somaWip = 0;
  for (let d = inicio; d < fim; d++) {
    somaWip += feitas.filter(
      (t) => dia(t.iniciada) <= d && d < dia(t.concluida),
    ).length;
  }
  return {
    dias,
    throughput: feitas.length / dias,
    cycleTimeMedio: media(feitas.map(cycleTime)),
    wipMedio: somaWip / dias,
  };
}

if (import.meta.main) {
  const feitas = concluidas(TAREFAS);
  console.log(`Tarefas entregues: ${feitas.length}`);
  console.log(`Lead time médio: ${media(feitas.map(leadTime))} dias`);
  const f = medirFluxo(feitas);
  console.log(`Cycle time médio: ${f.cycleTimeMedio} dias`);
  console.log(`Período: ${f.dias} dias`);
  console.log(`Throughput: ${f.throughput.toFixed(3)} tarefas por dia`);
  console.log(`WIP médio medido: ${f.wipMedio.toFixed(3)} tarefas`);
  const little = f.throughput * f.cycleTimeMedio;
  console.log(`Lei de Little (throughput × cycle time): ${little.toFixed(3)}`);
}
