// Módulo 13 · Exemplo 02: testes da validação e do escape
// Executar: bun test 13-Seguranca-Fiabilidade-e-Operacao/exemplos/02-validacao.test.ts
import { describe, expect, test } from "bun:test";
import { comentarioEmHtml, validarRequisicao } from "./02-validacao.ts";

describe("validarRequisicao", () => {
  test("aceita um pedido bem formado", () => {
    expect(validarRequisicao({ leitorId: 1, exemplarId: "E02" })).toEqual({
      ok: true,
      valor: { leitorId: 1, exemplarId: "E02" },
    });
  });

  // Cada caso num array: um [] sozinho contaria como zero argumentos.
  test.each([[null], [[]], ["texto"], [42]])("recusa o corpo %p", (corpo) => {
    expect(validarRequisicao(corpo).ok).toBe(false);
  });

  test("recusa campos que não estão na lista", () => {
    const r = validarRequisicao({ leitorId: 1, exemplarId: "E02", multa: 0 });
    expect(r).toEqual({ ok: false, erros: ["campo desconhecido: multa"] });
  });

  test.each([0, -1, 1.5, "1"])("recusa o leitorId %p", (leitorId) => {
    expect(validarRequisicao({ leitorId, exemplarId: "E02" }).ok).toBe(false);
  });
});

test("o texto do utilizador sai escapado", () => {
  expect(comentarioEmHtml("<i>Eva</i>", "a & b")).toBe(
    "<p><b>&lt;i&gt;Eva&lt;/i&gt;</b>: a &amp; b</p>",
  );
});
