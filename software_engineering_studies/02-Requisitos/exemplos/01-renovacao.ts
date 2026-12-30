// Módulo 02 · Exemplo 01: a regra da renovação, tirada dos critérios
// Executar os testes: bun test 02-Requisitos/exemplos
import { diasDeAtraso } from "../../00-Introducao/exemplos/02-atraso.ts";
import {
  type Biblioteca,
  REGRAS,
} from "../../00-Introducao/exemplos/biblioteca.ts";

export type Renovacao =
  { ok: true; novaDataLimite: string } | { ok: false; motivo: string };

export function somarDias(data: string, dias: number): string {
  const d = new Date(`${data}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}

// Não altera a biblioteca: diz só se pode renovar e qual seria a nova data.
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
