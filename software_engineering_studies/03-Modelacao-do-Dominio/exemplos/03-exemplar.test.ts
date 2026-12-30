// Módulo 03 · Exemplo 03: testes do modelo (máquina de estados e empréstimos)
// Executar: bun test 03-Modelacao-do-Dominio/exemplos
import { describe, expect, test } from "bun:test";
import {
  carregarBiblioteca,
  type EstadoDoExemplar,
} from "../../00-Introducao/exemplos/biblioteca.ts";
import { exemplarId, leitorId } from "./01-identificadores.ts";
import { paraModelo } from "./02-emprestimo.ts";
import { TRANSICOES, transitar, type Evento } from "./03-exemplar.ts";

describe("máquina de estados do exemplar", () => {
  test.each<[EstadoDoExemplar, Evento, EstadoDoExemplar]>([
    ["disponivel", "requisitar", "emprestado"],
    ["emprestado", "devolver", "disponivel"],
    ["emprestado", "devolverComReserva", "reservado"],
    ["reservado", "levantarReserva", "emprestado"],
    ["em_reparacao", "voltarDaReparacao", "disponivel"],
  ])("%s + %s = %s", (origem, evento, destino) => {
    expect(transitar(origem, evento)).toEqual({ ok: true, estado: destino });
  });

  test.each<[EstadoDoExemplar, Evento]>([
    ["em_reparacao", "requisitar"],
    ["reservado", "requisitar"],
    ["disponivel", "devolver"],
  ])("%s não aceita %s", (origem, evento) => {
    expect(transitar(origem, evento).ok).toBe(false);
  });

  test("todos os estados se alcançam a partir de disponível", () => {
    const vistos = new Set<string>(["disponivel"]);
    let novos = ["disponivel"];
    while (novos.length > 0) {
      novos = novos
        .flatMap((e) => Object.values(TRANSICOES[e as EstadoDoExemplar]))
        .filter((e) => !vistos.has(e));
      for (const e of novos) vistos.add(e);
    }
    expect([...vistos].sort()).toEqual(Object.keys(TRANSICOES).sort());
  });
});

describe("modelo do empréstimo e identificadores", () => {
  test("um empréstimo com data de devolução passa a devolvido", () => {
    const d = carregarBiblioteca().emprestimos[1]!;
    expect(paraModelo(d).estado).toBe("devolvido");
  });

  test("um empréstimo ativo com 2 renovações é recusado", () => {
    const d = { ...carregarBiblioteca().emprestimos[3]!, renovacoes: 2 };
    expect(() => paraModelo(d)).toThrow("não pode ter 2 renovações");
  });

  test("os construtores validam o formato", () => {
    expect(exemplarId("E07")).toBe(exemplarId("E07"));
    expect(() => exemplarId("L07")).toThrow("exemplar inválido");
    expect(() => leitorId(0)).toThrow("número de leitor inválido");
  });
});
