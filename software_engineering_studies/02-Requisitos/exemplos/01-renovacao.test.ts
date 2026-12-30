// Módulo 02 · Exemplo 01: os critérios de aceitação como testes
// Executar: bun test 02-Requisitos/exemplos
import { describe, expect, test } from "bun:test";
import { carregarBiblioteca } from "../../00-Introducao/exemplos/biblioteca.ts";
import { renovar } from "./01-renovacao.ts";

const biblioteca = carregarBiblioteca();

describe("H07 · renovar um empréstimo", () => {
  test("CA1 · no prazo e sem reservas: a data-limite ganha 14 dias", () => {
    // Dado: P09 da Ana, data-limite 2026-12-24, nunca renovado, sem reservas
    // Quando: a Ana renova a 2026-12-15
    const r = renovar(biblioteca, "P09", "2026-12-15");
    // Então: a nova data-limite é 2027-01-07
    expect(r).toEqual({ ok: true, novaDataLimite: "2027-01-07" });
  });

  test("CA2 · no último dia do prazo ainda pode renovar", () => {
    const r = renovar(biblioteca, "P10", "2026-12-16");
    expect(r).toEqual({ ok: true, novaDataLimite: "2026-12-30" });
  });

  test("CA3 · em atraso: a renovação é recusada", () => {
    const r = renovar(biblioteca, "P10", "2026-12-17");
    expect(r).toEqual({ ok: false, motivo: "está em atraso" });
  });

  test("CA4 · já renovado uma vez: a renovação é recusada", () => {
    const r = renovar(biblioteca, "P04", "2026-12-15");
    expect(r).toEqual({ ok: false, motivo: "já foi renovado" });
  });

  test("CA5 · com reservas para o livro: a renovação é recusada", () => {
    expect(renovar(biblioteca, "P07", "2026-12-15")).toEqual({
      ok: false,
      motivo: "há reservas para este livro",
    });
    expect(renovar(biblioteca, "P06", "2026-12-15")).toEqual({
      ok: false,
      motivo: "há reservas para este livro",
    });
  });

  test("CA6 · empréstimo já devolvido: não há nada para renovar", () => {
    const r = renovar(biblioteca, "P01", "2026-12-15");
    expect(r).toEqual({ ok: false, motivo: "já foi devolvido" });
  });
});
