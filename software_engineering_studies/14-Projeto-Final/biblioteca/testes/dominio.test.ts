// Módulo 14 · Projeto Biblioteca: testes das regras do domínio
// Testes: bun test 14-Projeto-Final/biblioteca/testes/dominio.test.ts
import { describe, expect, test } from "bun:test";
import {
  carregarBiblioteca,
  type Emprestimo,
} from "../../../00-Introducao/exemplos/biblioteca.ts";
import {
  estaEmAtraso,
  motivoDeBloqueio,
  motivoParaNaoRenovar,
  multaCent,
  somarDias,
} from "../src/dominio.ts";

const HOJE = "2026-12-15";
const dados = carregarBiblioteca();

function emprestimo(id: string): Emprestimo {
  const e = dados.emprestimos.find((x) => x.id === id);
  if (!e) throw new Error(`Falta ${id} nos dados`);
  return e;
}

describe("multaCent", () => {
  test.each([
    ["P02", "estudante", 140], // devolvido com 7 dias de atraso
    ["P05", "adulto", 60], // devolvido com 3 dias de atraso
    ["P08", "adulto", 500], // 47 dias dariam 940: fica no máximo
    ["P04", "estudante", 140], // ativo: conta até hoje
    ["P06", "adulto", 0], // a data-limite é hoje
  ] as const)("%s (%s) tem %i cêntimos", (id, tipo, esperado) => {
    expect(multaCent(emprestimo(id), tipo, HOJE)).toBe(esperado);
  });

  test("um leitor infantil paga 10 cêntimos por dia", () => {
    expect(multaCent(emprestimo("P02"), "infantil", HOJE)).toBe(70);
  });
});

describe("motivoDeBloqueio", () => {
  test("bloqueia a partir de 2,00 € por pagar", () => {
    expect(motivoDeBloqueio(199, [], HOJE)).toBeNull();
    expect(motivoDeBloqueio(200, [], HOJE)).toBe("multas por pagar (2,00 €)");
  });

  test("bloqueia quem tem um empréstimo em atraso", () => {
    const ativos = [emprestimo("P04")];
    expect(motivoDeBloqueio(0, ativos, HOJE)).toBe("empréstimo em atraso");
  });

  test("no último dia do prazo ainda não está em atraso", () => {
    expect(estaEmAtraso(emprestimo("P06"), HOJE)).toBe(false);
  });
});

describe("motivoParaNaoRenovar", () => {
  test("renova uma vez, sem atraso nem reservas", () => {
    expect(motivoParaNaoRenovar(emprestimo("P09"), false, HOJE)).toBeNull();
  });

  test.each([
    ["P04", false, "já foi renovado 1 vez"],
    ["P06", true, "há reservas para este livro"],
    ["P02", false, "o empréstimo já foi devolvido"],
  ] as const)("recusa %s (reservas: %p): %s", (id, reservas, motivo) => {
    expect(motivoParaNaoRenovar(emprestimo(id), reservas, HOJE)).toBe(motivo);
  });

  test("recusa um empréstimo em atraso", () => {
    const atrasado = { ...emprestimo("P09"), dataLimite: "2026-12-14" };
    expect(motivoParaNaoRenovar(atrasado, false, HOJE)).toBe("está em atraso");
  });
});

test("somarDias atravessa o fim do ano", () => {
  expect(somarDias("2026-12-24", 14)).toBe("2027-01-07");
});
