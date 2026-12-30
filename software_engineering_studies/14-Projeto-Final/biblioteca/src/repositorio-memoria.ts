// Módulo 14 · Projeto Biblioteca: o repositório em memória (adaptador)
// Testes: bun test 14-Projeto-Final/biblioteca/testes/repositorios.test.ts
import {
  type Biblioteca,
  carregarBiblioteca,
  type Emprestimo,
  type Exemplar,
  type Reserva,
} from "../../../00-Introducao/exemplos/biblioteca.ts";
import type { PrefixoDeId, Repositorio } from "./portas.ts";

const copia = <T>(x: T | undefined): T | undefined =>
  x === undefined ? undefined : structuredClone(x);

function substituir<T extends { id: string }>(lista: T[], item: T): void {
  const i = lista.findIndex((x) => x.id === item.id);
  if (i === -1) lista.push(structuredClone(item));
  else lista[i] = structuredClone(item);
}

const maiorNumero = (lista: { id: string }[]) =>
  Math.max(0, ...lista.map((x) => Number(x.id.slice(1))));

export const porData = (a: Reserva, b: Reserva) =>
  a.data.localeCompare(b.data) || a.id.localeCompare(b.id);

export class RepositorioEmMemoria implements Repositorio {
  private dados: Biblioteca;
  private readonly contadores: Record<PrefixoDeId, number>;

  constructor(dados: Biblioteca = carregarBiblioteca()) {
    this.dados = structuredClone(dados);
    this.contadores = {
      P: maiorNumero(dados.emprestimos),
      R: maiorNumero(dados.reservas),
    };
  }

  leitor(id: number) {
    return copia(this.dados.leitores.find((l) => l.id === id));
  }
  livros() {
    return structuredClone(this.dados.livros);
  }
  livro(id: string) {
    return copia(this.dados.livros.find((l) => l.id === id));
  }
  exemplares(livroId: string) {
    return structuredClone(
      this.dados.exemplares.filter((e) => e.livroId === livroId),
    );
  }
  exemplar(id: string) {
    return copia(this.dados.exemplares.find((e) => e.id === id));
  }
  emprestimos(leitorId?: number) {
    const todos = this.dados.emprestimos;
    const lista =
      leitorId === undefined
        ? todos
        : todos.filter((e) => e.leitorId === leitorId);
    return structuredClone(lista);
  }
  emprestimo(id: string) {
    return copia(this.dados.emprestimos.find((e) => e.id === id));
  }
  reservas(livroId?: string) {
    const lista = this.dados.reservas.filter(
      (r) => livroId === undefined || r.livroId === livroId,
    );
    return structuredClone(lista).sort(porData);
  }
  pagamentos(leitorId: number) {
    const lista = this.dados.pagamentos.filter((p) => p.leitorId === leitorId);
    return structuredClone(lista);
  }
  guardarExemplar(e: Exemplar) {
    substituir(this.dados.exemplares, e);
  }
  guardarEmprestimo(e: Emprestimo) {
    substituir(this.dados.emprestimos, e);
  }
  guardarReserva(r: Reserva) {
    substituir(this.dados.reservas, r);
  }
  apagarReserva(id: string) {
    this.dados.reservas = this.dados.reservas.filter((r) => r.id !== id);
  }
  proximoId(prefixo: PrefixoDeId) {
    this.contadores[prefixo] += 1;
    return `${prefixo}${String(this.contadores[prefixo]).padStart(2, "0")}`;
  }
  emTransacao<T>(f: () => T): T {
    const antes = structuredClone(this.dados);
    try {
      return f();
    } catch (erro) {
      this.dados = antes; // desfaz tudo o que f escreveu
      throw erro;
    }
  }
}
