// Módulo 08 · Exemplo 02: o mesmo contrato para as duas implementações
// Executar: bun test 08-TDD-e-Estrategias-de-Teste/exemplos
import { Database } from "bun:sqlite";
import { beforeEach, describe, expect, test } from "bun:test";
import { carregarBiblioteca } from "../../00-Introducao/exemplos/biblioteca.ts";
import {
  type RepositorioDeEmprestimos,
  RepositorioEmMemoria,
  RepositorioSqlite,
} from "./02-repositorio.ts";

const { emprestimos } = carregarBiblioteca();
const p04 = emprestimos.find((e) => e.id === "P04");
if (p04 === undefined) throw new Error("os dados do curso não têm o P04");

const implementacoes = [
  ["em memória", () => new RepositorioEmMemoria()],
  ["bun:sqlite", () => new RepositorioSqlite(new Database(":memory:"))],
] as const;

describe.each(implementacoes)("repositório %s", (_nome, criar) => {
  let repo: RepositorioDeEmprestimos;

  beforeEach(() => {
    repo = criar();
    for (const emprestimo of emprestimos) repo.guardar(emprestimo);
  });

  test("devolve o que guardou, campo a campo", () => {
    expect(repo.porId("P04")).toEqual(p04);
  });

  test("um id que não existe dá undefined", () => {
    expect(repo.porId("P99")).toBeUndefined();
  });

  test("em 2026-12-15 só o P04 está em atraso", () => {
    expect(repo.emAtraso("2026-12-15")).toEqual(["P04"]);
  });

  test("em 2026-12-17 estão em atraso o P04, o P06 e o P10", () => {
    expect(repo.emAtraso("2026-12-17")).toEqual(["P04", "P06", "P10"]);
  });

  test("guardar de novo atualiza: o P04 devolvido sai dos atrasos", () => {
    repo.guardar({ ...p04, dataDevolucao: "2026-12-15" });
    expect(repo.emAtraso("2026-12-15")).toEqual([]);
  });
});

describe("só o repositório bun:sqlite", () => {
  test("a base de dados recusa uma segunda renovação", () => {
    const repo = new RepositorioSqlite(new Database(":memory:"));
    expect(() => repo.guardar({ ...p04, renovacoes: 2 })).toThrow(
      "CHECK constraint failed",
    );
  });
});
