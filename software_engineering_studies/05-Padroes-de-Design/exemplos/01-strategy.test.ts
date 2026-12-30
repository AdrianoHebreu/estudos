// Módulo 05 · Exemplo 01: testes das estratégias de multa
// Executar: bun test 05-Padroes-de-Design/exemplos
import { describe, expect, test } from "bun:test";
import {
  amnistia,
  MultaPorDia,
  multaDoEmprestimo,
  POLITICAS,
} from "./01-strategy.ts";

describe("Strategy: políticas de multa", () => {
  test.each([
    ["adulto", 3, 60],
    ["estudante", 7, 140],
    ["infantil", 4, 40],
    ["adulto", 47, 500],
  ] as const)("%s com %d dias paga %d cêntimos", (tipo, dias, cent) => {
    expect(POLITICAS[tipo].calcular(dias)).toBe(cent);
  });

  test("o contexto aceita qualquer política", () => {
    const metade = new MultaPorDia("teste", 10, 300);
    expect(multaDoEmprestimo(metade, "2026-10-15", "2026-12-01")).toBe(300);
  });

  test("uma função também serve de estratégia", () => {
    expect(amnistia(47)).toBe(0);
  });
});
