// Módulo 08 · Exemplo 01: a regra do bloqueio, escrita com TDD
// Executar os testes: bun test 08-TDD-e-Estrategias-de-Teste/exemplos
import { REGRAS } from "../../00-Introducao/exemplos/biblioteca.ts";

export interface Situacao {
  multasPorPagarCent: number;
  datasLimiteAtivas: string[];
}

function temMultasABloquear(situacao: Situacao): boolean {
  return situacao.multasPorPagarCent >= REGRAS.bloqueioMultasCent;
}

// As datas ISO comparam-se como texto: "2026-12-08" < "2026-12-15".
function temEmprestimoEmAtraso(situacao: Situacao, hoje: string): boolean {
  return situacao.datasLimiteAtivas.some((dataLimite) => dataLimite < hoje);
}

export function estaBloqueado(situacao: Situacao, hoje: string): boolean {
  return temMultasABloquear(situacao) || temEmprestimoEmAtraso(situacao, hoje);
}
