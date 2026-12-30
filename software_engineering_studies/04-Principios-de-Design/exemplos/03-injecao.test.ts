// Módulo 04 · Exemplo 03: testes com um relógio e um repositório injetados
// Executar: bun test 04-Principios-de-Design/exemplos
import { describe, expect, test } from "bun:test";
import {
  carregarBiblioteca,
  type Leitor,
} from "../../00-Introducao/exemplos/biblioteca.ts";
import { motivosDeBloqueio, situacaoDoLeitor } from "./01-bloqueio.ts";
import { emprestimosDoMes } from "./02-substituicao.ts";
import {
  type Relogio,
  RepositorioEmMemoria,
  ServicoDeEmprestimos,
} from "./03-injecao.ts";

const b = carregarBiblioteca();
const leitor = (id: number): Leitor => {
  const l = b.leitores.find((x) => x.id === id);
  if (l === undefined) throw new Error(`leitor ${id} não existe`);
  return l;
};
const relogioEm = (dia: string): Relogio => ({ hoje: () => dia });
const servicoEm = (dia: string) =>
  new ServicoDeEmprestimos(
    relogioEm(dia),
    new RepositorioEmMemoria(b.emprestimos),
  );

describe("ServicoDeEmprestimos", () => {
  test("a data-limite conta a partir do dia do relógio", () => {
    const r = servicoEm("2026-12-15").requisitar(leitor(1), "E02");
    expect(r.ok && r.emprestimo.dataLimite).toBe("2026-12-29");
  });

  test("o mesmo leitor fica em atraso se o relógio avançar", () => {
    // P10 do Henrique tem data-limite 2026-12-16.
    expect(servicoEm("2026-12-16").requisitar(leitor(8), "E03").ok).toBe(true);
    expect(servicoEm("2026-12-17").requisitar(leitor(8), "E03")).toEqual({
      ok: false,
      motivo: "tem um empréstimo em atraso",
    });
  });

  test("o repositório guarda o empréstimo criado", () => {
    const repositorio = new RepositorioEmMemoria([]);
    const servico = new ServicoDeEmprestimos(
      relogioEm("2026-12-15"),
      repositorio,
    );
    servico.requisitar(leitor(4), "E14");
    expect(repositorio.ativosDoLeitor(4)).toHaveLength(1);
  });
});

describe("regras de bloqueio e interfaces pequenas", () => {
  test("a Gabriela está bloqueada pelas multas", () => {
    const s = situacaoDoLeitor(b, 7, "2026-12-15");
    expect(motivosDeBloqueio(s)).toEqual(["multas por pagar (500 cêntimos)"]);
  });

  test("uma regra nova entra sem mudar motivosDeBloqueio", () => {
    const sempre = () => "regra de teste";
    const s = situacaoDoLeitor(b, 1, "2026-12-15");
    expect(motivosDeBloqueio(s, [sempre])).toEqual(["regra de teste"]);
  });

  test("o relatório aceita qualquer fonte com emprestimos()", () => {
    const fonte = { emprestimos: () => b.emprestimos.slice(0, 3) };
    expect(emprestimosDoMes(fonte, "2026-10")).toBe(2);
  });
});
