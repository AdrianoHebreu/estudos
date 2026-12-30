// Módulo 00 · Exemplo 02: os testes da regra dos dias de atraso
// Executar: bun test 00-Introducao/exemplos
import { describe, expect, test } from "bun:test";
import { diasDeAtraso } from "./02-atraso.ts";

describe("diasDeAtraso", () => {
  test("devolvido antes do prazo não tem atraso", () => {
    expect(diasDeAtraso("2026-10-15", "2026-10-14")).toBe(0);
  });

  test("devolvido no último dia não tem atraso", () => {
    expect(diasDeAtraso("2026-11-16", "2026-11-16")).toBe(0);
  });

  test("conta os dias depois da data-limite", () => {
    expect(diasDeAtraso("2026-11-03", "2026-11-10")).toBe(7);
  });

  test("atravessa o fim do mês", () => {
    expect(diasDeAtraso("2026-10-15", "2026-12-01")).toBe(47);
  });
});
