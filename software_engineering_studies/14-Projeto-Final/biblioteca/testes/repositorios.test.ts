// Módulo 14 · Projeto Biblioteca: o mesmo contrato para os dois repositórios
// Testes: bun test 14-Projeto-Final/biblioteca/testes/repositorios.test.ts
import { describe, expect, test } from "bun:test";
import type { Repositorio } from "../src/portas.ts";
import { RepositorioEmMemoria } from "../src/repositorio-memoria.ts";
import { RepositorioSqlite } from "../src/repositorio-sqlite.ts";

const implementacoes: [string, () => Repositorio][] = [
  ["em memória", () => new RepositorioEmMemoria()],
  ["SQLite", () => new RepositorioSqlite()],
];

describe.each(implementacoes)("repositório %s", (_nome, criar) => {
  test("lê os dados iniciais", () => {
    const repo = criar();
    expect(repo.livros()).toHaveLength(10);
    expect(repo.leitor(4)?.email).toBeNull();
    expect(repo.exemplares("L01").map((e) => e.id)).toEqual(["E01", "E02"]);
    expect(repo.emprestimos(2).map((e) => e.id)).toEqual(["P02", "P07"]);
    expect(repo.pagamentos(2)[0]?.valorCent).toBe(140);
  });

  test("o que não existe é undefined", () => {
    const repo = criar();
    expect([repo.leitor(99), repo.emprestimo("P99")]).toEqual([
      undefined,
      undefined,
    ]);
  });

  test("as reservas vêm por ordem de data", () => {
    const repo = criar();
    expect(repo.reservas("L03").map((r) => r.id)).toEqual(["R01", "R03"]);
    expect(repo.reservas()).toHaveLength(3);
  });

  test("devolve cópias: mudar um objeto lido não muda o repositório", () => {
    const repo = criar();
    const e = repo.exemplar("E02");
    if (e) e.estado = "emprestado";
    expect(repo.exemplar("E02")?.estado).toBe("disponivel");
  });

  test("guardar cria e substitui", () => {
    const repo = criar();
    const p = repo.emprestimo("P09");
    if (!p) throw new Error("falta P09");
    repo.guardarEmprestimo({ ...p, renovacoes: 1 });
    repo.guardarEmprestimo({ ...p, id: "P11" });
    expect(repo.emprestimo("P09")?.renovacoes).toBe(1);
    expect(repo.emprestimos()).toHaveLength(11);
  });

  test("os ids novos nunca se repetem, mesmo depois de apagar", () => {
    const repo = criar();
    expect(repo.proximoId("R")).toBe("R04");
    repo.apagarReserva("R03");
    expect(repo.proximoId("R")).toBe("R05");
    expect(repo.proximoId("P")).toBe("P11");
  });

  test("uma exceção na transação desfaz todas as escritas", () => {
    const repo = criar();
    expect(() =>
      repo.emTransacao(() => {
        repo.apagarReserva("R01");
        throw new Error("falhou a meio");
      }),
    ).toThrow("falhou a meio");
    expect(repo.reservas("L03").map((r) => r.id)).toEqual(["R01", "R03"]);
  });
});
