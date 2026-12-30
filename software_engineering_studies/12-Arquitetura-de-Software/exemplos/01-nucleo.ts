// Módulo 12 · Exemplo 01: o núcleo hexagonal (domínio, portas e casos de uso)
// Testes: bun test 12-Arquitetura-de-Software/exemplos/01-nucleo.test.ts
// O núcleo só importa tipos: não sabe nada de HTTP, bases de dados ou runtime.
import type {
  Exemplar,
  Livro,
} from "../../00-Introducao/exemplos/biblioteca.ts";

// Porta de saída: o que o núcleo precisa que alguém lhe dê.
export interface RepositorioDoCatalogo {
  livros(): readonly Livro[];
  livro(id: string): Livro | undefined;
  exemplaresDoLivro(livroId: string): readonly Exemplar[];
  exemplar(id: string): Exemplar | undefined;
  guardar(exemplar: Exemplar): void;
}

export interface Disponibilidade {
  livroId: string;
  titulo: string;
  disponiveis: number;
  total: number;
}

export type Falha = "nao_encontrado" | "indisponivel";
export type Resultado<T> =
  { ok: true; valor: T } | { ok: false; falha: Falha; mensagem: string };

// Porta de entrada: os casos de uso que o mundo exterior pode pedir.
export interface CasosDeUsoDoCatalogo {
  disponibilidade(): Disponibilidade[];
  disponibilidadeDe(livroId: string): Resultado<Disponibilidade>;
  emprestar(exemplarId: string): Resultado<Exemplar>;
}

export class ServicoDoCatalogo implements CasosDeUsoDoCatalogo {
  constructor(private readonly repositorio: RepositorioDoCatalogo) {}

  disponibilidade(): Disponibilidade[] {
    return this.repositorio.livros().map((l) => this.contar(l));
  }

  disponibilidadeDe(livroId: string): Resultado<Disponibilidade> {
    const livro = this.repositorio.livro(livroId);
    if (livro === undefined) {
      const mensagem = `Não existe o livro ${livroId}`;
      return { ok: false, falha: "nao_encontrado", mensagem };
    }
    return { ok: true, valor: this.contar(livro) };
  }

  emprestar(exemplarId: string): Resultado<Exemplar> {
    const exemplar = this.repositorio.exemplar(exemplarId);
    if (exemplar === undefined) {
      const mensagem = `Não existe o exemplar ${exemplarId}`;
      return { ok: false, falha: "nao_encontrado", mensagem };
    }
    if (exemplar.estado !== "disponivel") {
      const mensagem = `O exemplar ${exemplarId} está ${exemplar.estado}`;
      return { ok: false, falha: "indisponivel", mensagem };
    }
    const emprestado: Exemplar = { ...exemplar, estado: "emprestado" };
    this.repositorio.guardar(emprestado);
    return { ok: true, valor: emprestado };
  }

  private contar(livro: Livro): Disponibilidade {
    const exemplares = this.repositorio.exemplaresDoLivro(livro.id);
    const disponiveis = exemplares.filter((e) => e.estado === "disponivel");
    return {
      livroId: livro.id,
      titulo: livro.titulo,
      disponiveis: disponiveis.length,
      total: exemplares.length,
    };
  }
}
