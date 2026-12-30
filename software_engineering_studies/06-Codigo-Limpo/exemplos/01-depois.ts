// Módulo 06 · Exemplo 01: o mesmo relatório, com bons nomes e funções pequenas
// Executar: bun run 06-Codigo-Limpo/exemplos/01-depois.ts
import {
  type Biblioteca,
  type Emprestimo,
  type Leitor,
  carregarBiblioteca,
  REGRAS,
} from "../../00-Introducao/exemplos/biblioteca.ts";

const MS_POR_DIA = 24 * 60 * 60 * 1000;

// O Date.parse lê as datas ISO sem hora em UTC (vê a secção das datas).
export function diasDeAtraso(dataLimite: string, dataFim: string): number {
  const diferencaMs = Date.parse(dataFim) - Date.parse(dataLimite);
  return Math.max(0, diferencaMs / MS_POR_DIA);
}

export function multaCent(
  emprestimo: Emprestimo,
  leitor: Leitor,
  hoje: string,
): number {
  const fim = emprestimo.dataDevolucao ?? hoje;
  const dias = diasDeAtraso(emprestimo.dataLimite, fim);
  const multa = dias * REGRAS.multaPorDiaCent[leitor.tipo];
  return Math.min(multa, REGRAS.multaMaximaCent);
}

export function dividaCent(
  biblioteca: Biblioteca,
  leitor: Leitor,
  hoje: string,
): number {
  const multas = biblioteca.emprestimos
    .filter((e) => e.leitorId === leitor.id)
    .reduce((total, e) => total + multaCent(e, leitor, hoje), 0);
  const pagos = biblioteca.pagamentos
    .filter((p) => p.leitorId === leitor.id)
    .reduce((total, p) => total + p.valorCent, 0);
  return multas - pagos;
}

// Só para valores não negativos: o exercício 25 trata dos outros casos.
export function formatarCent(cent: number): string {
  const euros = Math.trunc(cent / 100);
  const resto = String(cent % 100).padStart(2, "0");
  return `${euros},${resto} €`;
}

export function relatorioDeDividas(
  biblioteca: Biblioteca,
  hoje: string,
): string[] {
  return biblioteca.leitores
    .map((leitor) => ({ leitor, divida: dividaCent(biblioteca, leitor, hoje) }))
    .filter(({ divida }) => divida > 0)
    .map(({ leitor, divida }) => `${leitor.nome}: ${formatarCent(divida)}`);
}

if (import.meta.main) {
  const biblioteca = carregarBiblioteca();
  const linhas = relatorioDeDividas(biblioteca, biblioteca.dataDeReferencia);
  console.log(linhas.join("\n"));
}
