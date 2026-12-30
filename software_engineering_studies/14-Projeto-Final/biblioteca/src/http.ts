// Módulo 14 · Projeto Biblioteca: a API HTTP com Bun.serve (adaptador)
// Testes: bun test 14-Projeto-Final/biblioteca/testes/http.test.ts
import { falha, type Resultado, sucesso, type TipoDeFalha } from "./dominio.ts";
import type { Registo } from "./portas.ts";
import type { ServicoDaBiblioteca } from "./servico.ts";

const ESTADO_HTTP: Record<TipoDeFalha, number> = {
  invalido: 400,
  nao_encontrado: 404,
  recusado: 409,
};

// Validação na fronteira (módulo 13): só passa o que tem a forma certa.
const ehId = (x: unknown): x is number =>
  Number.isSafeInteger(x) && (x as number) > 0;
const ehCodigo = (x: unknown): x is string =>
  typeof x === "string" && /^[A-Z]\d{2,4}$/.test(x);

async function lerCorpo(pedido: Request): Promise<Record<string, unknown>> {
  try {
    const corpo: unknown = await pedido.json();
    return typeof corpo === "object" && corpo !== null
      ? (corpo as Record<string, unknown>)
      : {};
  } catch {
    return {}; // JSON malformado: a validação a seguir recusa-o
  }
}

export function iniciarServidor(
  servico: ServicoDaBiblioteca,
  registo: Registo,
  porta = 0,
) {
  let pedidos = 0;

  function responder<T>(pedido: Request, r: Resultado<T>, ok = 200) {
    const estado = r.ok ? ok : ESTADO_HTTP[r.falha.tipo];
    const campos = {
      pedidoId: `p${++pedidos}`,
      metodo: pedido.method,
      caminho: new URL(pedido.url).pathname,
      estado,
    };
    if (r.ok) registo.info("pedido", campos);
    else registo.aviso("pedido recusado", campos);
    const corpo = r.ok ? r.valor : { erro: r.falha.mensagem };
    return Response.json(corpo, { status: estado });
  }

  const invalido = (texto: string) => falha<never>("invalido", texto);

  return Bun.serve({
    port: porta,
    routes: {
      "/livros": {
        GET: (pedido) => responder(pedido, sucesso(servico.listarLivros())),
      },
      "/emprestimos": {
        POST: async (pedido) => {
          const { leitorId, exemplarId } = await lerCorpo(pedido);
          if (!ehId(leitorId) || !ehCodigo(exemplarId)) {
            const texto = "Indica leitorId (número) e exemplarId (como E02)";
            return responder(pedido, invalido(texto));
          }
          return responder(
            pedido,
            servico.requisitar(leitorId, exemplarId),
            201,
          );
        },
      },
      "/emprestimos/:id/devolucao": {
        POST: (pedido) => responder(pedido, servico.devolver(pedido.params.id)),
      },
      "/emprestimos/:id/renovacao": {
        POST: (pedido) => responder(pedido, servico.renovar(pedido.params.id)),
      },
      "/reservas": {
        POST: async (pedido) => {
          const { leitorId, livroId } = await lerCorpo(pedido);
          if (!ehId(leitorId) || !ehCodigo(livroId)) {
            const texto = "Indica leitorId (número) e livroId (como L03)";
            return responder(pedido, invalido(texto));
          }
          return responder(pedido, servico.reservar(leitorId, livroId), 201);
        },
      },
      "/leitores/:id/multas": {
        GET: (pedido) => {
          const id = Number(pedido.params.id);
          if (!ehId(id)) return responder(pedido, invalido("Leitor inválido"));
          return responder(pedido, servico.consultarMultas(id));
        },
      },
    },
    // Tudo o resto, incluindo um método errado numa rota que existe.
    fetch: (pedido) =>
      responder(pedido, falha("nao_encontrado", "Rota desconhecida")),
  });
}
