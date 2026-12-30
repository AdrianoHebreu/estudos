// Módulo 13 · Exemplo 07: testes do orçamento de erro
// Executar: bun test 13-Seguranca-Fiabilidade-e-Operacao/exemplos/07-slo.test.ts
import { expect, test } from "bun:test";
import { avaliar } from "./07-slo.ts";

test("o exemplo do SRE Workbook: 1 000 000 de pedidos a 99,9% dão 1000", () => {
  const a = avaliar({ total: 1_000_000, bons: 1_000_000 }, 0.999);
  expect(a.orcamento).toBe(1000);
  expect(a.restante).toBe(1);
});

test("metade dos erros permitidos deixa metade do orçamento", () => {
  const a = avaliar({ total: 10_000, bons: 9_975 }, 0.995);
  expect([a.orcamento, a.gastos, a.restante]).toEqual([50, 25, 0.5]);
});

test("mais erros do que o permitido dá um orçamento negativo", () => {
  expect(avaliar({ total: 1000, bons: 980 }, 0.99).restante).toBe(-1);
});
