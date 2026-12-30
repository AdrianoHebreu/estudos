// Módulo 04 · Exemplo 01: uma responsabilidade por função e regras abertas
// Executar: bun run 04-Principios-de-Design/exemplos/01-bloqueio.ts
import { diasDeAtraso } from "../../00-Introducao/exemplos/02-atraso.ts";
import {
  type Biblioteca,
  carregarBiblioteca,
  REGRAS,
} from "../../00-Introducao/exemplos/biblioteca.ts";

// O que as regras precisam de saber sobre um leitor, já calculado.
export interface SituacaoDoLeitor {
  multasPorPagarCent: number;
  diasDoMaiorAtraso: number;
}

// Cálculo: lê os dados e devolve a situação, sem decidir nada.
export function situacaoDoLeitor(
  b: Biblioteca,
  leitorId: number,
  hoje: string,
): SituacaoDoLeitor {
  const tipo = b.leitores.find((l) => l.id === leitorId)?.tipo ?? "adulto";
  let multas = 0;
  let maiorAtraso = 0;
  for (const e of b.emprestimos.filter((x) => x.leitorId === leitorId)) {
    if (e.dataDevolucao === null) {
      maiorAtraso = Math.max(maiorAtraso, diasDeAtraso(e.dataLimite, hoje));
    } else {
      const dias = diasDeAtraso(e.dataLimite, e.dataDevolucao);
      multas += Math.min(
        dias * REGRAS.multaPorDiaCent[tipo],
        REGRAS.multaMaximaCent,
      );
    }
  }
  for (const p of b.pagamentos.filter((x) => x.leitorId === leitorId)) {
    multas -= p.valorCent;
  }
  return { multasPorPagarCent: multas, diasDoMaiorAtraso: maiorAtraso };
}

// Regra: cada uma devolve o motivo do bloqueio, ou null se não bloqueia.
export type RegraDeBloqueio = (s: SituacaoDoLeitor) => string | null;

export const multasAcimaDoLimite: RegraDeBloqueio = (s) =>
  s.multasPorPagarCent >= REGRAS.bloqueioMultasCent
    ? `multas por pagar (${s.multasPorPagarCent} cêntimos)`
    : null;

export const emprestimoEmAtraso: RegraDeBloqueio = (s) =>
  s.diasDoMaiorAtraso > 0
    ? `empréstimo com ${s.diasDoMaiorAtraso} dias de atraso`
    : null;

export const REGRAS_DE_BLOQUEIO: readonly RegraDeBloqueio[] = [
  multasAcimaDoLimite,
  emprestimoEmAtraso,
];

// Fechada para modificação: uma regra nova entra na lista, não aqui.
export function motivosDeBloqueio(
  s: SituacaoDoLeitor,
  regras: readonly RegraDeBloqueio[] = REGRAS_DE_BLOQUEIO,
): string[] {
  return regras.map((r) => r(s)).filter((m) => m !== null);
}

// Apresentação: só aqui se escreve texto para o ecrã.
if (import.meta.main) {
  const b = carregarBiblioteca();
  for (const leitor of b.leitores) {
    const motivos = motivosDeBloqueio(
      situacaoDoLeitor(b, leitor.id, b.dataDeReferencia),
    );
    const estado =
      motivos.length === 0 ? "pode requisitar" : `bloqueado, ${motivos[0]}`;
    console.log(`${leitor.nome}: ${estado}`);
  }
}
