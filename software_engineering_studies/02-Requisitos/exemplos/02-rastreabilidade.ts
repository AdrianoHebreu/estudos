// Módulo 02 · Exemplo 02: matriz de rastreabilidade entre critérios e testes
// Executar: bun run 02-Requisitos/exemplos/02-rastreabilidade.ts

interface Criterio {
  id: string;
  prioridade: "Must" | "Should" | "Could";
  texto: string;
}

const CRITERIOS: Criterio[] = [
  { id: "CA1", prioridade: "Must", texto: "no prazo e sem reservas: +14 dias" },
  { id: "CA2", prioridade: "Must", texto: "no último dia ainda renova" },
  { id: "CA3", prioridade: "Must", texto: "em atraso: recusada" },
  { id: "CA4", prioridade: "Must", texto: "já renovado: recusada" },
  { id: "CA5", prioridade: "Must", texto: "com reservas: recusada" },
  { id: "CA6", prioridade: "Should", texto: "já devolvido: recusada" },
  { id: "CA7", prioridade: "Could", texto: "forçada pelo bibliotecário" },
];

// Lê o ficheiro de testes e conta os testes de cada critério.
const fonte = await Bun.file(`${import.meta.dir}/01-renovacao.test.ts`).text();
const testesPorCriterio = new Map<string, number>();
for (const [, id] of fonte.matchAll(/test\("(CA\d+)/g)) {
  if (id) testesPorCriterio.set(id, (testesPorCriterio.get(id) ?? 0) + 1);
}

console.log("Rastreabilidade da história H07 (renovar um empréstimo)");
for (const c of CRITERIOS) {
  const n = testesPorCriterio.get(c.id) ?? 0;
  const estado = n === 0 ? "SEM TESTES" : `${n} teste${n > 1 ? "s" : ""}`;
  console.log(
    `${c.id}  ${c.prioridade.padEnd(6)} ${c.texto.padEnd(34)} ${estado}`,
  );
}
const cobertos = CRITERIOS.filter((c) => testesPorCriterio.has(c.id)).length;
console.log(`Critérios com testes: ${cobertos} de ${CRITERIOS.length}`);
