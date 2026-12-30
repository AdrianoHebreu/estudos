// Módulo 06 · Exemplo 03: os testes da validação na fronteira
// Executar: bun test 06-Codigo-Limpo/exemplos
import { describe, expect, test } from "bun:test";
import { lerPedido } from "./03-fronteira.ts";

describe("lerPedido", () => {
  test("aceita um pedido válido e devolve-o já com o tipo certo", () => {
    const entrada = { leitorId: 3, exemplarId: "E02", data: "2026-12-15" };
    expect(lerPedido(entrada)).toEqual({ ok: true, valor: entrada });
  });

  test("junta todos os erros, em vez de parar no primeiro", () => {
    const r = lerPedido({ leitorId: "3", exemplarId: "x", data: "ontem" });
    expect(r.ok).toBe(false);
    expect(r.ok ? [] : r.erro).toHaveLength(3);
  });

  test("recusa um dia que não existe", () => {
    const r = lerPedido({ leitorId: 3, exemplarId: "E02", data: "2026-02-30" });
    expect(r).toEqual({
      ok: false,
      erro: ["data tem de ser um dia real no formato AAAA-MM-DD"],
    });
  });

  test("recusa o que não é um objeto", () => {
    expect(lerPedido(null).ok).toBe(false);
    expect(lerPedido("E02").ok).toBe(false);
  });
});
