// Módulo 12 · Exemplo 02: os adaptadores (repositório em memória e HTTP)
// Testes: bun test 12-Arquitetura-de-Software/exemplos/02-adaptadores.test.ts
import {
  carregarBiblioteca,
  type Exemplar,
  type Livro,
} from "../../00-Introducao/exemplos/biblioteca.ts";
import type {
  CasosDeUsoDoCatalogo,
  Falha,
  RepositorioDoCatalogo,
  Resultado,
} from "./01-nucleo.ts";

// Adaptador de saída: implementa a porta com dados em memória.
export class RepositorioEmMemoria implements RepositorioDoCatalogo {
  private readonly dados = carregarBiblioteca();

  livros(): readonly Livro[] {
    return this.dados.livros;
  }

  livro(id: string): Livro | undefined {
    return this.dados.livros.find((l) => l.id === id);
  }

  exemplaresDoLivro(livroId: string): readonly Exemplar[] {
    return this.dados.exemplares.filter((e) => e.livroId === livroId);
  }

  exemplar(id: string): Exemplar | undefined {
    return this.dados.exemplares.find((e) => e.id === id);
  }

  guardar(exemplar: Exemplar): void {
    const i = this.dados.exemplares.findIndex((e) => e.id === exemplar.id);
    this.dados.exemplares[i] = exemplar;
  }
}

const ESTADO_HTTP: Record<Falha, number> = {
  nao_encontrado: 404,
  indisponivel: 409,
};

function responder<T>(r: Resultado<T>): Response {
  if (r.ok) return Response.json(r.valor);
  return Response.json({ erro: r.mensagem }, { status: ESTADO_HTTP[r.falha] });
}

// Adaptador de entrada: traduz pedidos HTTP em casos de uso e vice-versa.
export function criarAdaptadorHttp(casos: CasosDeUsoDoCatalogo) {
  return (pedido: Request): Response => {
    const { pathname } = new URL(pedido.url);
    if (pedido.method === "GET" && pathname === "/livros") {
      return Response.json(casos.disponibilidade());
    }
    const livroId = /^\/livros\/([^/]+)$/.exec(pathname)?.[1];
    if (pedido.method === "GET" && livroId !== undefined) {
      return responder(casos.disponibilidadeDe(livroId));
    }
    const exemplarId = /^\/exemplares\/([^/]+)\/emprestimo$/.exec(
      pathname,
    )?.[1];
    if (pedido.method === "POST" && exemplarId !== undefined) {
      return responder(casos.emprestar(exemplarId));
    }
    return Response.json({ erro: "Rota desconhecida" }, { status: 404 });
  };
}
