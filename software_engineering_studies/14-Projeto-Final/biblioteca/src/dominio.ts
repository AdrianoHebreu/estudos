// Módulo 14 · Projeto Biblioteca: as regras do domínio, sem efeitos
// Testes: bun test 14-Projeto-Final/biblioteca/testes/dominio.test.ts
import {
  type Emprestimo,
  REGRAS,
  type TipoDeLeitor,
} from "../../../00-Introducao/exemplos/biblioteca.ts";

const MS_POR_DIA = 24 * 60 * 60 * 1000;

// Datas em texto ISO, contadas em dias UTC (módulo 00).
function diaUTC(data: string): number {
  return Date.parse(`${data}T00:00:00Z`) / MS_POR_DIA;
}

export function somarDias(data: string, dias: number): string {
  const ms = (diaUTC(data) + dias) * MS_POR_DIA;
  return new Date(ms).toISOString().slice(0, 10);
}

export function diasDeAtraso(dataLimite: string, dataFim: string): number {
  return Math.max(0, diaUTC(dataFim) - diaUTC(dataLimite));
}

export function estaEmAtraso(e: Emprestimo, hoje: string): boolean {
  return e.dataDevolucao === null && diasDeAtraso(e.dataLimite, hoje) > 0;
}

// Um empréstimo ativo conta os dias até hoje; um devolvido, até à devolução.
export function multaCent(
  e: Emprestimo,
  tipo: TipoDeLeitor,
  hoje: string,
): number {
  const dias = diasDeAtraso(e.dataLimite, e.dataDevolucao ?? hoje);
  return Math.min(dias * REGRAS.multaPorDiaCent[tipo], REGRAS.multaMaximaCent);
}

export function euros(cent: number): string {
  return `${(cent / 100).toFixed(2).replace(".", ",")} €`;
}

// Devolve o motivo do bloqueio, ou null se o leitor pode requisitar.
export function motivoDeBloqueio(
  porPagarCent: number,
  ativos: Emprestimo[],
  hoje: string,
): string | null {
  if (porPagarCent >= REGRAS.bloqueioMultasCent) {
    return `multas por pagar (${euros(porPagarCent)})`;
  }
  if (ativos.some((e) => estaEmAtraso(e, hoje))) return "empréstimo em atraso";
  return null;
}

// Devolve o motivo da recusa, ou null se o empréstimo pode ser renovado.
export function motivoParaNaoRenovar(
  e: Emprestimo,
  haReservas: boolean,
  hoje: string,
): string | null {
  if (e.dataDevolucao !== null) return "o empréstimo já foi devolvido";
  if (e.renovacoes >= REGRAS.maxRenovacoes) {
    return `já foi renovado ${REGRAS.maxRenovacoes} vez`;
  }
  if (estaEmAtraso(e, hoje)) return "está em atraso";
  if (haReservas) return "há reservas para este livro";
  return null;
}

export type TipoDeFalha = "invalido" | "nao_encontrado" | "recusado";
export interface Falha {
  tipo: TipoDeFalha;
  mensagem: string;
}
export type Resultado<T> = { ok: true; valor: T } | { ok: false; falha: Falha };

export const sucesso = <T>(valor: T): Resultado<T> => ({ ok: true, valor });
export const falha = <T>(
  tipo: TipoDeFalha,
  mensagem: string,
): Resultado<T> => ({
  ok: false,
  falha: { tipo, mensagem },
});
