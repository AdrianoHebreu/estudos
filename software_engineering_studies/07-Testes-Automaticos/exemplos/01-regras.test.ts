// Módulo 07 · Exemplo 01: describe, test, expect, matchers e test.each
// Executar: bun test 07-Testes-Automaticos/exemplos
import { describe, expect, test } from "bun:test";
import { REGRAS } from "../../00-Introducao/exemplos/biblioteca.ts";
import { calcularDataLimite, diasDeAtraso, multaCent } from "./01-regras.ts";

describe("multaCent", () => {
  test.each([
    ["adulto", "2026-12-09", "2026-12-12", 60],
    ["estudante", "2026-11-03", "2026-11-10", 140],
    ["infantil", "2026-11-16", "2026-11-20", 40],
    ["adulto", "2026-10-15", "2026-12-01", 500],
  ] as const)(
    "%s, prazo até %s, devolvido a %s: %p cêntimos",
    (tipo, limite, fim, esperado) => {
      expect(multaCent(tipo, limite, fim)).toBe(esperado);
    },
  );

  test("devolvido no último dia não paga multa", () => {
    expect(multaCent("adulto", "2026-12-15", "2026-12-15")).toBe(0);
  });
});

describe("calcularDataLimite", () => {
  test("são 14 dias, mesmo a atravessar o ano", () => {
    expect(calcularDataLimite("2026-12-20")).toBe("2027-01-03");
  });

  test("recusa um texto que não é uma data", () => {
    expect(() => calcularDataLimite("amanhã")).toThrow("data inválida: amanhã");
  });
});

describe("outros matchers", () => {
  test("toEqual compara a estrutura, não a identidade", () => {
    expect(REGRAS.limiteDeEmprestimos).toEqual({
      adulto: 5,
      estudante: 8,
      infantil: 3,
    });
  });

  test("comparações, listas e números", () => {
    const atrasos = ["2026-12-08", "2026-12-09"].map((d) =>
      diasDeAtraso(d, "2026-12-15"),
    );
    expect(atrasos).toEqual([7, 6]);
    expect(atrasos).toContain(7);
    expect(atrasos).toHaveLength(2);
    expect(Math.max(...atrasos)).toBeGreaterThan(5);
    expect(0.1 + 0.2).toBeCloseTo(0.3);
  });
});
