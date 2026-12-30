// Módulo 01 · Exemplo 01: velocidade da equipa e previsão em intervalo
// Executar: bun run 01-Processos-e-Equipas/exemplos/01-velocidade.ts
import { SPRINTS, TAREFAS, type Tarefa } from "./tarefas.ts";

// Pontos das tarefas concluídas em cada sprint.
export function velocidades(tarefas: readonly Tarefa[]): number[] {
  return SPRINTS.map((s) =>
    tarefas
      .filter((t) => t.sprint === s.numero && t.concluida !== null)
      .reduce((soma, t) => soma + t.pontos, 0),
  );
}

export interface Previsao {
  otimista: number;
  provavel: number;
  pessimista: number;
}

// Quantos sprints faltam, com a melhor, a média e a pior velocidade.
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

if (import.meta.main) {
  const v = velocidades(TAREFAS);
  v.forEach((pontos, i) => console.log(`Sprint ${i + 1}: ${pontos} pontos`));
  const media = v.reduce((a, b) => a + b, 0) / v.length;
  console.log(`Velocidade média: ${media} pontos por sprint`);

  const emFalta = TAREFAS.filter((t) => t.concluida === null).reduce(
    (soma, t) => soma + t.pontos,
    0,
  );
  const p = preverSprints(v, emFalta);
  console.log(`Por fazer no backlog: ${emFalta} pontos`);
  console.log(`Previsão: ${p.otimista} a ${p.pessimista} sprints`);
  console.log(`Mais provável: ${p.provavel} sprints`);
}
