// Módulo 11 · Exemplo 04: testes da configuração
// Executar: bun test 11-Integracao-e-Entrega-Continuas/exemplos/04-configuracao.test.ts
import { describe, expect, test } from "bun:test";
import { lerConfiguracao } from "./04-configuracao.ts";

describe("lerConfiguracao", () => {
  test("usa valores por omissão quando só existe a base de dados", () => {
    expect(lerConfiguracao({ BIBLIOTECA_BD: "sqlite://:memory:" })).toEqual({
      ok: true,
      valor: {
        ambiente: "desenvolvimento",
        porta: 3000,
        nivelDeRegisto: "info",
        urlDaBaseDeDados: "sqlite://:memory:",
        flags: [],
      },
    });
  });

  test("separa as flags por vírgulas", () => {
    const r = lerConfiguracao({ BIBLIOTECA_BD: "x", BIBLIOTECA_FLAGS: "a,b" });
    expect(r.ok && r.valor.flags).toEqual(["a", "b"]);
  });

  test("junta todos os erros numa só resposta", () => {
    const r = lerConfiguracao({
      BIBLIOTECA_PORTA: "-1",
      BIBLIOTECA_NIVEL: "x",
    });
    expect(r).toEqual({
      ok: false,
      erros: [
        "BIBLIOTECA_PORTA inválida: «-1»",
        "BIBLIOTECA_NIVEL tem de ser debug, info, aviso, erro",
        "falta BIBLIOTECA_BD",
      ],
    });
  });
});
