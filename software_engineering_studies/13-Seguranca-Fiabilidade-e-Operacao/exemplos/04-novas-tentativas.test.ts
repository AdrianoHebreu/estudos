// Módulo 13 · Exemplo 04: testes das novas tentativas, sem esperar de verdade
// Executar: bun test 13-Seguranca-Fiabilidade-e-Operacao/exemplos/04-novas-tentativas.test.ts
import { describe, expect, test } from "bun:test";
import {
  comNovasTentativas,
  ErroTransitorio,
  espera,
  type Opcoes,
} from "./04-novas-tentativas.ts";

function opcoes(esperas: number[]): Opcoes {
  return {
    tentativas: 4,
    baseMs: 100,
    maxMs: 500,
    esperar: async (ms) => {
      esperas.push(ms);
    },
    aleatorio: () => 1, // sem jitter: a espera máxima de cada tentativa
  };
}

describe("comNovasTentativas", () => {
  test("repete os erros transitórios até conseguir", async () => {
    const esperas: number[] = [];
    const resultado = await comNovasTentativas(async (tentativa) => {
      if (tentativa < 3) throw new ErroTransitorio("503");
      return "ok";
    }, opcoes(esperas));
    expect(resultado).toBe("ok");
    expect(esperas).toEqual([100, 200]);
  });

  test("não repete um erro que não é transitório", async () => {
    let chamadas = 0;
    const falhar = async () => {
      chamadas += 1;
      throw new Error("pedido inválido");
    };
    await expect(comNovasTentativas(falhar, opcoes([]))).rejects.toThrow(
      "inválido",
    );
    expect(chamadas).toBe(1);
  });

  test("desiste ao fim do número máximo de tentativas", async () => {
    const esperas: number[] = [];
    const sempre = async () => {
      throw new ErroTransitorio("timeout");
    };
    await expect(comNovasTentativas(sempre, opcoes(esperas))).rejects.toThrow(
      "timeout",
    );
    expect(esperas).toEqual([100, 200, 400]);
  });
});

test("a espera cresce para o dobro e para no máximo", () => {
  const o = opcoes([]);
  expect([1, 2, 3, 4, 5].map((t) => espera(t, o))).toEqual([
    100, 200, 400, 500, 500,
  ]);
});
