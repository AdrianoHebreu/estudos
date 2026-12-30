// Módulo 07 · Exemplo 01: as regras que os testes vão verificar
// Executar os testes: bun test 07-Testes-Automaticos/exemplos
import {
  REGRAS,
  type TipoDeLeitor,
} from "../../00-Introducao/exemplos/biblioteca.ts";

const MS_POR_DIA = 24 * 60 * 60 * 1000;

function diaUTC(data: string): number {
  const ms = Date.parse(`${data}T00:00:00Z`);
  if (Number.isNaN(ms)) throw new RangeError(`data inválida: ${data}`);
  return ms / MS_POR_DIA;
}

export function diasDeAtraso(dataLimite: string, dataFim: string): number {
  return Math.max(0, diaUTC(dataFim) - diaUTC(dataLimite));
}

export function multaCent(
  tipo: TipoDeLeitor,
  dataLimite: string,
  dataFim: string,
): number {
  const multa =
    diasDeAtraso(dataLimite, dataFim) * REGRAS.multaPorDiaCent[tipo];
  return Math.min(multa, REGRAS.multaMaximaCent);
}

export function calcularDataLimite(dataEmprestimo: string): string {
  const ms = (diaUTC(dataEmprestimo) + REGRAS.prazoDias) * MS_POR_DIA;
  return new Date(ms).toISOString().slice(0, 10);
}
