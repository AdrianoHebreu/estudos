// Módulo 08 · Exemplo 04: testes de mutação feitos à mão
// Executar: bun run 08-TDD-e-Estrategias-de-Teste/exemplos/04-mutantes.ts
import { estaBloqueado, type Situacao } from "./01-bloqueio.ts";

type Regra = (situacao: Situacao, hoje: string) => boolean;
type Caso = [nome: string, situacao: Situacao, esperado: boolean];

const HOJE = "2026-12-15";

// Os mesmos cinco casos do ficheiro 01-bloqueio.test.ts, como dados.
const casos: Caso[] = [
  ["sem nada", { multasPorPagarCent: 0, datasLimiteAtivas: [] }, false],
  ["200 bloqueiam", { multasPorPagarCent: 200, datasLimiteAtivas: [] }, true],
  [
    "em atraso",
    { multasPorPagarCent: 0, datasLimiteAtivas: ["2026-12-08"] },
    true,
  ],
  ["199 não", { multasPorPagarCent: 199, datasLimiteAtivas: [] }, false],
  ["acaba hoje", { multasPorPagarCent: 0, datasLimiteAtivas: [HOJE] }, false],
];

// Cada mutante é a regra com uma pequena alteração, como faria o Stryker.
const mutantes: [string, Regra][] = [
  [
    "200 passa a 199",
    (s, h) =>
      s.multasPorPagarCent >= 199 || s.datasLimiteAtivas.some((d) => d < h),
  ],
  [
    ">= passa a >",
    (s, h) =>
      s.multasPorPagarCent > 200 || s.datasLimiteAtivas.some((d) => d < h),
  ],
  [
    "< passa a <=",
    (s, h) =>
      s.multasPorPagarCent >= 200 || s.datasLimiteAtivas.some((d) => d <= h),
  ],
  [
    "ou passa a e",
    (s, h) =>
      s.multasPorPagarCent >= 200 && s.datasLimiteAtivas.some((d) => d < h),
  ],
  [
    "some passa a every",
    (s, h) =>
      s.multasPorPagarCent >= 200 || s.datasLimiteAtivas.every((d) => d < h),
  ],
];

function avaliar(titulo: string, casosUsados: Caso[]): void {
  console.log(titulo);
  for (const [nome, regra] of mutantes) {
    const assassino = casosUsados.find(
      ([, situacao, esperado]) => regra(situacao, HOJE) !== esperado,
    );
    const resultado = assassino ? `morto por «${assassino[0]}»` : "SOBREVIVEU";
    console.log(`  ${nome.padEnd(20)} ${resultado}`);
  }
}

// Antes de mutar, confirma que a regra verdadeira passa em todos os casos.
const original = casos.every(
  ([, s, esperado]) => estaBloqueado(s, HOJE) === esperado,
);
console.log(`Regra original: ${original ? "passa nos 5 casos" : "FALHA"}`);
avaliar("Com os 3 primeiros testes:", casos.slice(0, 3));
avaliar("Com os 5 testes:", casos);
