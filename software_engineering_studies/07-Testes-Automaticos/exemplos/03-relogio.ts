// Módulo 07 · Exemplo 03: o tempo como dependência
// Executar os testes: bun test 07-Testes-Automaticos/exemplos
import type { Emprestimo } from "../../00-Introducao/exemplos/biblioteca.ts";
import { calcularDataLimite } from "./01-regras.ts";

export type Relogio = () => Date;

// O relógio verdadeiro: só a composição da aplicação o escolhe.
export const relogioDoSistema: Relogio = () => new Date();

export function novoEmprestimo(
  id: string,
  exemplarId: string,
  leitorId: number,
  relogio: Relogio,
): Emprestimo {
  const hoje = relogio().toISOString().slice(0, 10);
  return {
    id,
    exemplarId,
    leitorId,
    dataEmprestimo: hoje,
    dataLimite: calcularDataLimite(hoje),
    dataDevolucao: null,
    renovacoes: 0,
  };
}
