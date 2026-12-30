// Módulo 14 · Projeto Biblioteca: critérios de aceitação dos casos de uso
// Testes: bun test 14-Projeto-Final/biblioteca/testes/servico.test.ts
import { beforeEach, describe, expect, test } from "bun:test";
import type { Resultado } from "../src/dominio.ts";
import { RepositorioEmMemoria } from "../src/repositorio-memoria.ts";
import { ServicoDaBiblioteca } from "../src/servico.ts";

let repo: RepositorioEmMemoria;
let servico: ServicoDaBiblioteca;
let registos: string[];

beforeEach(() => {
  repo = new RepositorioEmMemoria();
  registos = [];
  const registo = {
    info: (msg: string) => registos.push(msg),
    aviso: (msg: string) => registos.push(msg),
  };
  servico = new ServicoDaBiblioteca(repo, () => "2026-12-15", registo);
});

// Para os testes: devolve o valor ou falha com a mensagem do erro.
function valor<T>(r: Resultado<T>): T {
  if (!r.ok) throw new Error(r.falha.mensagem);
  return r.valor;
}
const mensagem = <T>(r: Resultado<T>) => (r.ok ? "" : r.falha.mensagem);

describe("Requisitar", () => {
  test("dado um leitor sem bloqueio, o prazo é de 14 dias", () => {
    const e = valor(servico.requisitar(3, "E02"));
    expect([e.id, e.dataLimite]).toEqual(["P11", "2026-12-29"]);
    expect(repo.exemplar("E02")?.estado).toBe("emprestado");
  });

  test("dadas multas de 5,00 € por pagar, recusa", () => {
    expect(mensagem(servico.requisitar(7, "E02"))).toBe(
      "Gabriela Lopes não pode requisitar: multas por pagar (5,00 €)",
    );
  });

  test("dado um empréstimo em atraso, recusa", () => {
    expect(mensagem(servico.requisitar(5, "E02"))).toContain("em atraso");
  });

  test("um leitor infantil fica no limite de 3 empréstimos", () => {
    for (const id of ["E03", "E04", "E10"]) valor(servico.requisitar(4, id));
    expect(mensagem(servico.requisitar(4, "E11"))).toBe(
      "Diogo Martins já tem 3 empréstimos",
    );
  });

  test("um exemplar em reparação não sai", () => {
    expect(mensagem(servico.requisitar(1, "E07"))).toBe(
      "O exemplar E07 está em reparação",
    );
  });

  test("um leitor que não existe dá nao_encontrado", () => {
    const r = servico.requisitar(99, "E02");
    expect(r.ok ? null : r.falha.tipo).toBe("nao_encontrado");
  });
});

describe("Devolver", () => {
  test("com reservas, o exemplar fica guardado para o primeiro", () => {
    const d = valor(servico.devolver("P06"));
    expect([d.estado, d.guardadoPara, d.multaCent]).toEqual([
      "reservado",
      3,
      0,
    ]);
    expect(registos).toContain("exemplar guardado");
  });

  test("só o primeiro da fila levanta o exemplar guardado", () => {
    valor(servico.devolver("P06"));
    expect(servico.requisitar(1, "E05").ok).toBe(false);
    valor(servico.requisitar(3, "E05"));
    expect(repo.reservas("L03").map((r) => r.id)).toEqual(["R03"]);
  });

  test("sem reservas, o exemplar fica disponível", () => {
    expect(valor(servico.devolver("P09")).estado).toBe("disponivel");
  });

  test("devolver com atraso calcula a multa", () => {
    expect(valor(servico.devolver("P04")).multaCent).toBe(140);
  });

  test("não se devolve duas vezes", () => {
    expect(mensagem(servico.devolver("P02"))).toBe(
      "O empréstimo P02 já foi devolvido",
    );
  });
});

describe("Renovar", () => {
  test("acrescenta 14 dias à data-limite atual", () => {
    const e = valor(servico.renovar("P09"));
    expect([e.dataLimite, e.renovacoes]).toEqual(["2027-01-07", 1]);
  });

  test("recusa quando há reservas para o livro", () => {
    expect(mensagem(servico.renovar("P06"))).toContain("há reservas");
  });
});

describe("Reservar", () => {
  test("entra no fim da fila", () => {
    const r = valor(servico.reservar(2, "L05"));
    expect([r.id, r.posicao]).toEqual(["R04", 2]);
  });

  test("não reserva duas vezes o mesmo livro", () => {
    expect(mensagem(servico.reservar(5, "L05"))).toBe(
      "Eva Rodrigues já tem uma reserva de Bichos",
    );
  });
});

describe("Consultar multas", () => {
  test.each([
    [2, 0, 0, null], // o Bruno já pagou os 140
    [3, 60, 0, null],
    [5, 0, 140, "empréstimo em atraso"],
    [7, 500, 0, "multas por pagar (5,00 €)"],
  ])(
    "leitor %i: %i por pagar, %i a correr",
    (id, porPagar, aCorrer, motivo) => {
      expect(valor(servico.consultarMultas(id))).toEqual({
        leitorId: id,
        porPagarCent: porPagar,
        aCorrerCent: aCorrer,
        bloqueio: motivo,
      });
    },
  );
});
