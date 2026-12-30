// Módulo 14 · Projeto Biblioteca: testes de ponta a ponta pela API HTTP
// Testes: bun test 14-Projeto-Final/biblioteca/testes/http.test.ts
import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { iniciarServidor } from "../src/http.ts";
import { RepositorioSqlite } from "../src/repositorio-sqlite.ts";
import { type LivroNoCatalogo, ServicoDaBiblioteca } from "../src/servico.ts";

const silencioso = { info: () => {}, aviso: () => {} };
const servico = new ServicoDaBiblioteca(
  new RepositorioSqlite(),
  () => "2026-12-15",
  silencioso,
);
let servidor: ReturnType<typeof iniciarServidor>;

beforeAll(() => {
  servidor = iniciarServidor(servico, silencioso); // port: 0
});
afterAll(() => {
  servidor.stop();
});

async function pedir<T>(metodo: string, caminho: string, corpo?: unknown) {
  const resposta = await fetch(new URL(caminho, servidor.url), {
    method: metodo,
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
  });
  return { estado: resposta.status, json: (await resposta.json()) as T };
}

describe("API da Biblioteca", () => {
  test("GET /livros mostra a disponibilidade", async () => {
    const { estado, json } = await pedir<LivroNoCatalogo[]>("GET", "/livros");
    expect(estado).toBe(200);
    expect(json[2]).toEqual({
      id: "L03",
      titulo: "A Cidade e as Serras",
      disponiveis: 0,
      total: 1,
      reservas: 2,
    });
  });

  test("requisitar e devolver pela API", async () => {
    const corpo = { leitorId: 1, exemplarId: "E13" };
    const criado = await pedir<{ id: string }>("POST", "/emprestimos", corpo);
    expect(criado.estado).toBe(201);
    const caminho = `/emprestimos/${criado.json.id}/devolucao`;
    const devolvido = await pedir<{ estado: string }>("POST", caminho);
    expect([devolvido.estado, devolvido.json.estado]).toEqual([
      200,
      "disponivel",
    ]);
  });

  test.each([
    ["POST", "/emprestimos", { leitorId: 3 }, 400],
    ["POST", "/emprestimos", "não é um objeto", 400],
    ["POST", "/emprestimos", { leitorId: 7, exemplarId: "E02" }, 409],
    ["POST", "/emprestimos/P99/renovacao", undefined, 404],
    ["POST", "/reservas", { leitorId: 2, livroId: "L99" }, 404],
    ["GET", "/leitores/abc/multas", undefined, 400],
    ["DELETE", "/livros", undefined, 404],
  ])("%s %s com %j dá %i", async (metodo, caminho, corpo, esperado) => {
    const { estado, json } = await pedir<{ erro: unknown }>(
      metodo,
      caminho,
      corpo,
    );
    expect(estado).toBe(esperado);
    expect(typeof json.erro).toBe("string");
  });
});
