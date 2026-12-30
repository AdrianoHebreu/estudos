// Módulo 05 · Exemplo 05: Repository, uma coleção de empréstimos
// Executar: bun run 05-Padroes-de-Design/exemplos/05-repository.ts
import {
  carregarBiblioteca,
  type Emprestimo,
} from "../../00-Introducao/exemplos/biblioteca.ts";

// O domínio vê uma coleção; não sabe se está em memória ou numa base de dados.
export interface RepositorioDeEmprestimos {
  porId(id: string): Emprestimo | undefined;
  ativosDoLeitor(leitorId: number): readonly Emprestimo[];
  guardar(e: Emprestimo): void;
}

// Devolver e guardar cópias: mudar um objeto lido não muda o repositório.
const copia = (e: Emprestimo): Emprestimo => ({ ...e });

export class RepositorioEmLista implements RepositorioDeEmprestimos {
  #lista: Emprestimo[] = [];
  porId(id: string) {
    const e = this.#lista.find((x) => x.id === id);
    return e && copia(e);
  }
  ativosDoLeitor(leitorId: number) {
    return this.#lista
      .filter((e) => e.leitorId === leitorId && e.dataDevolucao === null)
      .map(copia);
  }
  guardar(e: Emprestimo) {
    this.#lista = [...this.#lista.filter((x) => x.id !== e.id), copia(e)];
  }
}

export class RepositorioEmMapa implements RepositorioDeEmprestimos {
  readonly #mapa = new Map<string, Emprestimo>();
  porId(id: string) {
    const e = this.#mapa.get(id);
    return e && copia(e);
  }
  ativosDoLeitor(leitorId: number) {
    return [...this.#mapa.values()]
      .filter((e) => e.leitorId === leitorId && e.dataDevolucao === null)
      .map(copia);
  }
  guardar(e: Emprestimo) {
    this.#mapa.set(e.id, copia(e));
  }
}

if (import.meta.main) {
  const repo: RepositorioDeEmprestimos = new RepositorioEmMapa();
  for (const e of carregarBiblioteca().emprestimos) repo.guardar(e);

  const p07 = repo.porId("P07");
  console.log(`P07: data-limite ${p07?.dataLimite}`);
  if (p07) p07.dataLimite = "2027-01-02";
  console.log(`Sem guardar: ${repo.porId("P07")?.dataLimite}`);
  if (p07) repo.guardar(p07);
  console.log(`Depois de guardar: ${repo.porId("P07")?.dataLimite}`);
  const ativos = repo.ativosDoLeitor(2).map((e) => e.id);
  console.log(`Ativos do Bruno: ${ativos.join(", ")}`);
}
