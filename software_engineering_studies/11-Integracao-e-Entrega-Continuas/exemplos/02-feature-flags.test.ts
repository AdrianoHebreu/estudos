// Módulo 11 · Exemplo 02: testes das feature flags
// Executar: bun test 11-Integracao-e-Entrega-Continuas/exemplos/02-feature-flags.test.ts
import { describe, expect, test } from "bun:test";
import { balde, estaAtiva, type Flag } from "./02-feature-flags.ts";

const base: Flag = {
  nome: "renovacao-online",
  ligada: true,
  percentagem: 0,
  leitores: [],
};
const ids = [1, 2, 3, 4, 5, 6, 7, 8];

describe("estaAtiva", () => {
  test("uma flag desligada não está ativa para ninguém", () => {
    const flag = { ...base, ligada: false, percentagem: 100, leitores: [1] };
    expect(ids.filter((id) => estaAtiva(flag, id))).toEqual([]);
  });

  test("os leitores da lista veem a flag mesmo a 0%", () => {
    const flag = { ...base, leitores: [3] };
    expect(ids.filter((id) => estaAtiva(flag, id))).toEqual([3]);
  });

  test("a 100% todos os leitores a veem", () => {
    const flag = { ...base, percentagem: 100 };
    expect(ids.every((id) => estaAtiva(flag, id))).toBe(true);
  });

  test("subir a percentagem não tira a flag a quem já a tinha", () => {
    const a25 = ids.filter((id) => estaAtiva({ ...base, percentagem: 25 }, id));
    const a50 = ids.filter((id) => estaAtiva({ ...base, percentagem: 50 }, id));
    expect(a50).toEqual(expect.arrayContaining(a25));
  });
});

describe("balde", () => {
  test("é determinista e fica entre 0 e 99", () => {
    for (const id of ids) {
      const b = balde("renovacao-online", id);
      expect(b).toBe(balde("renovacao-online", id));
      expect(b).toBeGreaterThanOrEqual(0);
      expect(b).toBeLessThan(100);
    }
  });
});
