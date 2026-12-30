// Módulo 06 · Exemplo 02: os testes da regra de requisitar com Resultado
// Executar: bun test 06-Codigo-Limpo/exemplos
import { describe, expect, test } from "bun:test";
import type { Leitor } from "../../00-Introducao/exemplos/biblioteca.ts";
import { explicar, podeRequisitar } from "./02-resultado.ts";

const carla: Leitor = {
  id: 3,
  nome: "Carla Mendes",
  tipo: "adulto",
  email: "carla.mendes@exemplo.pt",
};

describe("podeRequisitar", () => {
  test("sem atrasos, sem multas e abaixo do limite: aceita", () => {
    const r = podeRequisitar({
      leitor: carla,
      ativos: 0,
      dividaCent: 60,
      emAtraso: [],
    });
    expect(r).toEqual({ ok: true, valor: carla });
  });

  test("um empréstimo em atraso recusa, mesmo sem multas", () => {
    const r = podeRequisitar({
      leitor: carla,
      ativos: 1,
      dividaCent: 0,
      emAtraso: ["P04"],
    });
    expect(r).toEqual({
      ok: false,
      erro: { motivo: "emprestimo_em_atraso", emprestimoId: "P04" },
    });
  });

  test("200 cêntimos de multas por pagar já recusam", () => {
    const r = podeRequisitar({
      leitor: carla,
      ativos: 0,
      dividaCent: 200,
      emAtraso: [],
    });
    expect(r.ok).toBe(false);
  });

  test("um adulto com 5 empréstimos ativos atingiu o limite", () => {
    const r = podeRequisitar({
      leitor: carla,
      ativos: 5,
      dividaCent: 0,
      emAtraso: [],
    });
    expect(r).toEqual({
      ok: false,
      erro: { motivo: "limite_atingido", limite: 5 },
    });
  });
});

describe("explicar", () => {
  test("mostra o dinheiro em euros", () => {
    expect(explicar({ motivo: "multas_por_pagar", dividaCent: 500 })).toBe(
      "tem 5,00 € de multas por pagar",
    );
  });
});
