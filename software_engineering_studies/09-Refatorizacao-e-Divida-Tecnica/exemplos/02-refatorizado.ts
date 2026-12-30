// Módulo 09 · Exemplo 02: o mesmo comportamento, refatorizado
// Executar: bun test 09-Refatorizacao-e-Divida-Tecnica/exemplos
import {
  REGRAS,
  type Biblioteca,
  type Emprestimo,
  type TipoDeLeitor,
} from "../../00-Introducao/exemplos/biblioteca.ts";

const MS_POR_DIA = 24 * 60 * 60 * 1000;

function diasDeAtraso(emprestimo: Emprestimo, dia: string): number {
  return (Date.parse(dia) - Date.parse(emprestimo.dataLimite)) / MS_POR_DIA;
}

function somarDias(data: string, dias: number): string {
  const instante = new Date(Date.parse(data) + dias * MS_POR_DIA);
  return instante.toISOString().slice(0, 10);
}

export function multaCent(tipo: TipoDeLeitor, diasDeAtraso: number): number {
  if (diasDeAtraso <= 0) return 0;
  const multa = diasDeAtraso * REGRAS.multaPorDiaCent[tipo];
  return Math.min(multa, REGRAS.multaMaximaCent);
}

function emprestimoAtivo(b: Biblioteca, id: string): Emprestimo | undefined {
  return b.emprestimos.find((e) => e.id === id && e.dataDevolucao === null);
}

// O código herdado tratava um leitor desconhecido como adulto.
function tipoDoLeitor(b: Biblioteca, leitorId: number): TipoDeLeitor {
  return b.leitores.find((l) => l.id === leitorId)?.tipo ?? "adulto";
}

export function devolver(b: Biblioteca, id: string, dia: string): string {
  const emprestimo = emprestimoAtivo(b, id);
  if (!emprestimo) return "ERRO";
  emprestimo.dataDevolucao = dia;
  const tipo = tipoDoLeitor(b, emprestimo.leitorId);
  const multa = multaCent(tipo, diasDeAtraso(emprestimo, dia));
  if (multa === 0) return "DEVOLVIDO";
  return `DEVOLVIDO COM MULTA ${(multa / 100).toFixed(2)}`;
}

// DÍVIDA: a regra proíbe renovar um livro com reservas, e o código herdado
// não o verifica. Corrige-se depois da refatorização, num passo à parte.
export function renovar(b: Biblioteca, id: string, dia: string): string {
  const emprestimo = emprestimoAtivo(b, id);
  if (!emprestimo) return "ERRO";
  const jaRenovou = emprestimo.renovacoes >= REGRAS.maxRenovacoes;
  if (jaRenovou || diasDeAtraso(emprestimo, dia) > 0) return "RECUSADO";
  emprestimo.dataLimite = somarDias(emprestimo.dataLimite, REGRAS.prazoDias);
  emprestimo.renovacoes += 1;
  return `RENOVADO ATE ${emprestimo.dataLimite}`;
}

/** @deprecated Usa devolver ou renovar: fica só para quem ainda a chama. */
export function tratar(b: Biblioteca, id: string, dia: string, r: boolean) {
  return r ? renovar(b, id, dia) : devolver(b, id, dia);
}
