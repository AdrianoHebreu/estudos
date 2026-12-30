// Módulo 12 · Exemplo 02: o adaptador HTTP testado sem servidor nem rede
// Executar: bun test 12-Arquitetura-de-Software/exemplos/02-adaptadores.test.ts
import { describe, expect, test } from "bun:test";
import type { CasosDeUsoDoCatalogo } from "./01-nucleo.ts";
import { criarAdaptadorHttp } from "./02-adaptadores.ts";

// Um stub dos casos de uso: o teste só verifica a tradução para HTTP.
const casos: CasosDeUsoDoCatalogo = {
  disponibilidade: () => [],
  disponibilidadeDe: (id) =>
    id === "L01"
      ? {
          ok: true,
          valor: { livroId: id, titulo: "T", disponiveis: 1, total: 1 },
        }
      : { ok: false, falha: "nao_encontrado", mensagem: "não há" },
  emprestar: () => ({ ok: false, falha: "indisponivel", mensagem: "ocupado" }),
};
const tratar = criarAdaptadorHttp(casos);
const pedido = (metodo: string, caminho: string) =>
  tratar(new Request(`http://biblioteca${caminho}`, { method: metodo }));

describe("adaptador HTTP", () => {
  test("um resultado ok dá 200 com o valor em JSON", async () => {
    const resposta = pedido("GET", "/livros/L01");
    expect(resposta.status).toBe(200);
    expect(await resposta.json()).toMatchObject({ livroId: "L01" });
  });

  test("nao_encontrado dá 404", () => {
    expect(pedido("GET", "/livros/L99").status).toBe(404);
  });

  test("indisponivel dá 409 com a mensagem do núcleo", async () => {
    const resposta = pedido("POST", "/exemplares/E01/emprestimo");
    expect(resposta.status).toBe(409);
    expect(await resposta.json()).toEqual({ erro: "ocupado" });
  });

  test("uma rota desconhecida dá 404", () => {
    expect(pedido("PUT", "/livros").status).toBe(404);
  });
});
