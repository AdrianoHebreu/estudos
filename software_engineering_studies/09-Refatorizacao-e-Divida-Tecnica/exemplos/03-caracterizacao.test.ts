// Módulo 09 · Exemplo 03: testes de caracterização para as duas versões
// Executar: bun test 09-Refatorizacao-e-Divida-Tecnica/exemplos
import { describe, expect, test } from "bun:test";
import { carregarBiblioteca } from "../../00-Introducao/exemplos/biblioteca.ts";
import { tratar as tratarLegado } from "./01-legado.ts";
import { tratar as tratarNovo } from "./02-refatorizado.ts";

// Resultados copiados de uma execução do código herdado, antes de lhe mexer.
const casos = [
  ["P04", "2026-12-15", false, "DEVOLVIDO COM MULTA 1.40"],
  ["P06", "2026-12-15", false, "DEVOLVIDO"],
  ["P10", "2026-12-20", false, "DEVOLVIDO COM MULTA 0.40"],
  ["P10", "2027-02-20", false, "DEVOLVIDO COM MULTA 5.00"],
  ["P02", "2026-12-15", false, "ERRO"],
  ["P99", "2026-12-15", false, "ERRO"],
  ["P09", "2026-12-15", true, "RENOVADO ATE 2027-01-07"],
  // Contra a regra (o L05 tem uma reserva), mas é o que o código faz hoje.
  ["P07", "2026-12-15", true, "RENOVADO ATE 2027-01-02"],
  ["P04", "2026-12-15", true, "RECUSADO"],
  ["P10", "2026-12-17", true, "RECUSADO"],
] as const;

const versoes = [
  ["legado", tratarLegado],
  ["refatorizado", tratarNovo],
] as const;

describe.each(versoes)("tratar, versão %s", (_versao, tratar) => {
  test.each(casos)("%s em %s, renovar %p: %s", (id, dia, renovar, esperado) => {
    expect(tratar(carregarBiblioteca(), id, dia, renovar)).toBe(esperado);
  });

  test("a devolução fica registada e a renovação muda o empréstimo", () => {
    const b = carregarBiblioteca();
    tratar(b, "P06", "2026-12-15", false);
    tratar(b, "P09", "2026-12-15", true);
    const porId = (id: string) => b.emprestimos.find((e) => e.id === id);
    expect(porId("P06")?.dataDevolucao).toBe("2026-12-15");
    expect(porId("P09")).toMatchObject({
      dataLimite: "2027-01-07",
      renovacoes: 1,
    });
  });
});
