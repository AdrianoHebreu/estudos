// Módulo 05 · Exemplo 01: Strategy, a multa por tipo de leitor
// Executar: bun run 05-Padroes-de-Design/exemplos/01-strategy.ts
import { diasDeAtraso } from "../../00-Introducao/exemplos/02-atraso.ts";
import {
  carregarBiblioteca,
  REGRAS,
  type TipoDeLeitor,
} from "../../00-Introducao/exemplos/biblioteca.ts";

// A estratégia: uma família de algoritmos com a mesma interface.
export interface PoliticaDeMulta {
  readonly nome: string;
  calcular(diasDeAtraso: number): number;
}

export class MultaPorDia implements PoliticaDeMulta {
  constructor(
    readonly nome: string,
    private readonly centPorDia: number,
    private readonly maximoCent: number,
  ) {}
  calcular(diasDeAtraso: number): number {
    return Math.min(diasDeAtraso * this.centPorDia, this.maximoCent);
  }
}

export const POLITICAS: Record<TipoDeLeitor, PoliticaDeMulta> = {
  adulto: new MultaPorDia("adulto", 20, REGRAS.multaMaximaCent),
  estudante: new MultaPorDia("estudante", 20, REGRAS.multaMaximaCent),
  infantil: new MultaPorDia("infantil", 10, REGRAS.multaMaximaCent),
};

// O contexto usa a estratégia sem saber qual é.
export function multaDoEmprestimo(
  politica: PoliticaDeMulta,
  dataLimite: string,
  dataFim: string,
): number {
  return politica.calcular(diasDeAtraso(dataLimite, dataFim));
}

// Versão leve: em TypeScript, uma estratégia pode ser só uma função.
export type CalculoDeMulta = (diasDeAtraso: number) => number;
export const amnistia: CalculoDeMulta = () => 0;

if (import.meta.main) {
  const b = carregarBiblioteca();
  for (const id of ["P02", "P05", "P08", "P04"]) {
    const e = b.emprestimos.find((x) => x.id === id);
    const leitor = b.leitores.find((l) => l.id === e?.leitorId);
    if (e === undefined || leitor === undefined) continue;
    const politica = POLITICAS[leitor.tipo];
    const fim = e.dataDevolucao ?? b.dataDeReferencia;
    const multa = multaDoEmprestimo(politica, e.dataLimite, fim);
    console.log(`${id} ${leitor.nome} (${politica.nome}): ${multa} cêntimos`);
  }
  const infantil = POLITICAS.infantil.calcular(4);
  console.log(`P10 devolvido a 2026-12-20 (infantil): ${infantil} cêntimos`);
  console.log(`Com a amnistia, 47 dias de atraso: ${amnistia(47)} cêntimos`);
}
