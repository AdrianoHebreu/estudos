// Módulo 04 · Exemplo 02: substituição de Liskov e interfaces pequenas
// Executar: bun run 04-Principios-de-Design/exemplos/02-substituicao.ts
import {
  carregarBiblioteca,
  type Emprestimo,
} from "../../00-Introducao/exemplos/biblioteca.ts";

// Antes: uma subclasse que não cumpre o contrato da classe-mãe.
class ExemplarAntes {
  constructor(readonly id: string) {}
  emprestar(leitorId: number): string {
    return `${this.id} emprestado ao leitor ${leitorId}`;
  }
}

class ExemplarDeConsultaAntes extends ExemplarAntes {
  override emprestar(): string {
    throw new Error(`${this.id} é só para consulta na sala de leitura`);
  }
}

function emprestarTodosAntes(lista: ExemplarAntes[], leitorId: number) {
  return lista.map((e) => e.emprestar(leitorId));
}

// Depois: só é emprestável o que promete sê-lo.
export interface Exemplar {
  readonly id: string;
}

export interface Emprestavel extends Exemplar {
  emprestar(leitorId: number): string;
}

export const emprestavel = (id: string): Emprestavel => ({
  id,
  emprestar: (leitorId) => `${id} emprestado ao leitor ${leitorId}`,
});

export function emprestarTodos(
  lista: readonly Emprestavel[],
  leitorId: number,
) {
  return lista.map((e) => e.emprestar(leitorId));
}

// Interface pequena: o relatório só precisa de ler empréstimos.
export interface FonteDeEmprestimos {
  emprestimos(): readonly Emprestimo[];
}

export function emprestimosDoMes(fonte: FonteDeEmprestimos, mes: string) {
  const doMes = (e: Emprestimo) => e.dataEmprestimo.startsWith(mes);
  return fonte.emprestimos().filter(doMes).length;
}

if (import.meta.main) {
  const lista = [new ExemplarAntes("E02"), new ExemplarDeConsultaAntes("E16")];
  try {
    console.log(emprestarTodosAntes(lista, 1));
  } catch (erro) {
    console.log(`Antes: ${(erro as Error).message}`);
  }
  console.log("Depois:", emprestarTodos([emprestavel("E02")], 1));

  const b = carregarBiblioteca();
  const fonte: FonteDeEmprestimos = { emprestimos: () => b.emprestimos };
  console.log(`Empréstimos de novembro: ${emprestimosDoMes(fonte, "2026-11")}`);
}
