// Módulo 10 · Exemplo 01: testes do leitor de mensagens de commit
// Executar: bun test 10-Versoes-e-Colaboracao/exemplos
import { describe, expect, test } from "bun:test";
import { lerCommit, proximaVersao } from "./01-commits.ts";

describe("lerCommit", () => {
  test("lê o tipo, o âmbito e a descrição", () => {
    expect(lerCommit("fix(multas): limitar a multa a 5 euros")).toEqual({
      tipo: "fix",
      ambito: "multas",
      quebra: false,
      descricao: "limitar a multa a 5 euros",
    });
  });

  test("um rodapé BREAKING CHANGE marca a quebra, mesmo sem !", () => {
    const mensagem = [
      "refactor: separar devolver e renovar",
      "",
      "BREAKING CHANGE: a função tratar deixou de existir",
    ].join("\n");
    expect(lerCommit(mensagem)?.quebra).toBe(true);
  });

  test.each([
    "Corrigi a multa",
    "feat:sem espaço",
    "Feat: tipo com maiúscula",
    "feat(): âmbito vazio",
    "feat: ",
  ])("recusa %p", (mensagem) => {
    expect(lerCommit(mensagem)).toBeNull();
  });
});

describe("proximaVersao", () => {
  test.each([
    ["1.4.2", ["fix: a"], "1.4.3"],
    ["1.4.2", ["fix: a", "feat: b"], "1.5.0"],
    ["1.4.2", ["feat: b", "fix!: c"], "2.0.0"],
    ["1.4.2", ["docs: d", "test: e"], "1.4.2"],
  ])("%s com %p dá %s", (versao, mensagens, esperada) => {
    expect(proximaVersao(versao, mensagens)).toBe(esperada);
  });

  test("uma mensagem inválida interrompe o cálculo", () => {
    expect(() => proximaVersao("1.4.2", ["feat: a", "arrumei"])).toThrow(
      "mensagem inválida: arrumei",
    );
  });
});
