import { test, expect, vi } from "vitest";
import { precoFinal } from "./precos";
import { comIva } from "./produtos";

// elevado para antes dos imports: precos.ts já recebe o módulo falso
const falso = vi.hoisted(() => vi.fn((preco: number) => preco * 2));

vi.mock("./produtos", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./produtos")>()),
  comIva: falso,
}));

test("usa o comIva falso", () => {
  expect(precoFinal(10)).toBe(13);
  expect(comIva).toHaveBeenCalledExactlyOnceWith(6.5);
});

test("os mocks são limpos antes de cada teste", () => {
  expect(falso).not.toHaveBeenCalled();
  expect(() => precoFinal(99)).toThrow("inexistente");
});
