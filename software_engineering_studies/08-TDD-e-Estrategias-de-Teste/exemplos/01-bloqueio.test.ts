// Módulo 08 · Exemplo 01: os testes da regra do bloqueio, escritos com TDD
// Executar: bun test 08-TDD-e-Estrategias-de-Teste/exemplos
import { describe, expect, test } from "bun:test";
import { estaBloqueado } from "./01-bloqueio.ts";

const HOJE = "2026-12-15";

describe("estaBloqueado", () => {
  test("sem multas nem empréstimos ativos, pode requisitar", () => {
    const situacao = { multasPorPagarCent: 0, datasLimiteAtivas: [] };
    expect(estaBloqueado(situacao, HOJE)).toBe(false);
  });

  test("200 cêntimos de multas por pagar bloqueiam", () => {
    const situacao = { multasPorPagarCent: 200, datasLimiteAtivas: [] };
    expect(estaBloqueado(situacao, HOJE)).toBe(true);
  });

  test("199 cêntimos ainda não bloqueiam", () => {
    const situacao = { multasPorPagarCent: 199, datasLimiteAtivas: [] };
    expect(estaBloqueado(situacao, HOJE)).toBe(false);
  });

  test("um empréstimo em atraso bloqueia, mesmo sem multas", () => {
    const situacao = {
      multasPorPagarCent: 0,
      datasLimiteAtivas: ["2026-12-08"],
    };
    expect(estaBloqueado(situacao, HOJE)).toBe(true);
  });

  test("um empréstimo que acaba hoje ainda não está em atraso", () => {
    const situacao = { multasPorPagarCent: 0, datasLimiteAtivas: [HOJE] };
    expect(estaBloqueado(situacao, HOJE)).toBe(false);
  });
});
