// Módulo 07 · Exemplo 03: controlar o tempo nos testes
// Executar: bun test 07-Testes-Automaticos/exemplos
import { afterEach, describe, expect, setSystemTime, test } from "bun:test";
import { novoEmprestimo, relogioDoSistema } from "./03-relogio.ts";

describe("novoEmprestimo", () => {
  afterEach(() => {
    setSystemTime(); // sem argumentos, volta à hora verdadeira
  });

  test("com um relógio injetado, o teste escolhe o dia", () => {
    const relogio = () => new Date("2026-12-15T10:00:00Z");

    const emprestimo = novoEmprestimo("P11", "E02", 1, relogio);

    expect(emprestimo.dataEmprestimo).toBe("2026-12-15");
    expect(emprestimo.dataLimite).toBe("2026-12-29");
  });

  test("com setSystemTime, até o relógio do sistema obedece", () => {
    setSystemTime(new Date("2026-12-31T23:30:00Z"));

    const emprestimo = novoEmprestimo("P12", "E03", 2, relogioDoSistema);

    expect(emprestimo.dataEmprestimo).toBe("2026-12-31");
    expect(emprestimo.dataLimite).toBe("2027-01-14");
  });
});
