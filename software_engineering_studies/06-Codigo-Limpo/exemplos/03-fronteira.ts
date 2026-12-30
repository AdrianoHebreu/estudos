// Módulo 06 · Exemplo 03: validar os dados na fronteira do sistema
// Executar: bun run 06-Codigo-Limpo/exemplos/03-fronteira.ts
import type { Resultado } from "./02-resultado.ts";

export interface PedidoDeEmprestimo {
  readonly leitorId: number;
  readonly exemplarId: string;
  readonly data: string;
}

const ID_DE_EXEMPLAR = /^E\d{2}$/;
const DATA_ISO = /^\d{4}-\d{2}-\d{2}$/;

// "2026-02-30" tem o formato certo, mas o dia não existe.
function eDataReal(texto: string): boolean {
  const ms = Date.parse(`${texto}T00:00:00Z`);
  return !Number.isNaN(ms) && new Date(ms).toISOString().startsWith(texto);
}

export function lerPedido(
  entrada: unknown,
): Resultado<PedidoDeEmprestimo, string[]> {
  if (typeof entrada !== "object" || entrada === null) {
    return { ok: false, erro: ["o pedido tem de ser um objeto"] };
  }
  const { leitorId, exemplarId, data } = entrada as Record<string, unknown>;
  const leitorOk = typeof leitorId === "number" && Number.isInteger(leitorId);
  const exemplarOk =
    typeof exemplarId === "string" && ID_DE_EXEMPLAR.test(exemplarId);
  const dataOk =
    typeof data === "string" && DATA_ISO.test(data) && eDataReal(data);
  if (leitorOk && exemplarOk && dataOk) {
    return { ok: true, valor: { leitorId, exemplarId, data } };
  }
  const erros: string[] = [];
  if (!leitorOk) erros.push("leitorId tem de ser um número inteiro");
  if (!exemplarOk) erros.push("exemplarId tem de ter a forma E01");
  if (!dataOk) erros.push("data tem de ser um dia real no formato AAAA-MM-DD");
  return { ok: false, erro: erros };
}

if (import.meta.main) {
  const pedidos = [
    '{"leitorId": 3, "exemplarId": "E02", "data": "2026-12-15"}',
    '{"leitorId": "3", "exemplarId": "livro 2", "data": "2026-02-30"}',
    "null",
  ];
  for (const texto of pedidos) {
    const r = lerPedido(JSON.parse(texto));
    if (r.ok) console.log(`aceite: ${JSON.stringify(r.valor)}`);
    else console.log(`recusado:\n  ${r.erro.join("\n  ")}`);
  }
}
