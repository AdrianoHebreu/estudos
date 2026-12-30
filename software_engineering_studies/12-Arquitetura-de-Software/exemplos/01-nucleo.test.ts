// Módulo 12 · Exemplo 01: o núcleo testado sem HTTP nem base de dados
// Executar: bun test 12-Arquitetura-de-Software/exemplos/01-nucleo.test.ts
import { beforeEach, describe, expect, test } from "bun:test";
import type {
  Exemplar,
  Livro,
} from "../../00-Introducao/exemplos/biblioteca.ts";
import { type RepositorioDoCatalogo, ServicoDoCatalogo } from "./01-nucleo.ts";

// Um repositório falso, feito à medida do teste: a porta permite-o.
class RepositorioDeTeste implements RepositorioDoCatalogo {
  livrosGuardados: Livro[] = [
    { id: "L02", titulo: "Os Maias", autor: "Eça", ano: 1888, genero: "x" },
  ];
  exemplares: Exemplar[] = [
    { id: "E03", livroId: "L02", estado: "disponivel" },
    { id: "E04", livroId: "L02", estado: "em_reparacao" },
  ];
  livros = () => this.livrosGuardados;
  livro = (id: string) => this.livrosGuardados.find((l) => l.id === id);
  exemplaresDoLivro = (livroId: string) =>
    this.exemplares.filter((e) => e.livroId === livroId);
  exemplar = (id: string) => this.exemplares.find((e) => e.id === id);
  guardar = (e: Exemplar) => {
    this.exemplares = this.exemplares.map((x) => (x.id === e.id ? e : x));
  };
}

let repositorio: RepositorioDeTeste;
let servico: ServicoDoCatalogo;

beforeEach(() => {
  repositorio = new RepositorioDeTeste();
  servico = new ServicoDoCatalogo(repositorio);
});

describe("ServicoDoCatalogo", () => {
  test("conta só os exemplares disponíveis", () => {
    expect(servico.disponibilidadeDe("L02")).toEqual({
      ok: true,
      valor: { livroId: "L02", titulo: "Os Maias", disponiveis: 1, total: 2 },
    });
  });

  test("emprestar muda o estado e guarda o exemplar", () => {
    expect(servico.emprestar("E03").ok).toBe(true);
    expect(repositorio.exemplar("E03")?.estado).toBe("emprestado");
  });

  test("não empresta um exemplar em reparação", () => {
    expect(servico.emprestar("E04")).toEqual({
      ok: false,
      falha: "indisponivel",
      mensagem: "O exemplar E04 está em_reparacao",
    });
  });

  test("um livro que não existe dá nao_encontrado", () => {
    const r = servico.disponibilidadeDe("L99");
    expect(r.ok ? null : r.falha).toBe("nao_encontrado");
  });
});
