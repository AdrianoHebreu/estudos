import { test, expect } from "bun:test";

const carrinho: number[] = [];

async function adicionar(id: number): Promise<boolean> {
  await Bun.sleep(5); // simula uma escrita lenta
  carrinho.push(id);
  return true;
}

// Errado de propósito: falta o await (e o async). Corrige e volta a correr.
test("adiciona ao carrinho", () => {
  expect(adicionar(10)).resolves.toBe(true);
  expect(carrinho).toHaveLength(1);
});
