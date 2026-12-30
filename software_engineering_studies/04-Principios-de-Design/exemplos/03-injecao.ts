// Módulo 04 · Exemplo 03: inversão e injeção de dependências
// Executar: bun run 04-Principios-de-Design/exemplos/03-injecao.ts
import { diasDeAtraso } from "../../00-Introducao/exemplos/02-atraso.ts";
import {
  carregarBiblioteca,
  type Emprestimo,
  type Leitor,
  REGRAS,
} from "../../00-Introducao/exemplos/biblioteca.ts";

// As abstrações pertencem a quem as usa (o serviço).
export interface Relogio {
  hoje(): string;
}

export interface RepositorioDeEmprestimos {
  ativosDoLeitor(leitorId: number): readonly Emprestimo[];
  guardar(e: Emprestimo): void;
  proximoId(): string;
}

export type Resultado =
  { ok: true; emprestimo: Emprestimo } | { ok: false; motivo: string };

function somarDias(data: string, dias: number): string {
  const d = new Date(`${data}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}

export class ServicoDeEmprestimos {
  // As dependências entram pelo construtor: o serviço não as cria.
  constructor(
    private readonly relogio: Relogio,
    private readonly repositorio: RepositorioDeEmprestimos,
  ) {}

  requisitar(leitor: Leitor, exemplarId: string): Resultado {
    const hoje = this.relogio.hoje();
    const ativos = this.repositorio.ativosDoLeitor(leitor.id);
    if (ativos.some((e) => diasDeAtraso(e.dataLimite, hoje) > 0)) {
      return { ok: false, motivo: "tem um empréstimo em atraso" };
    }
    if (ativos.length >= REGRAS.limiteDeEmprestimos[leitor.tipo]) {
      return { ok: false, motivo: "atingiu o limite de empréstimos" };
    }
    const emprestimo: Emprestimo = {
      id: this.repositorio.proximoId(),
      exemplarId,
      leitorId: leitor.id,
      dataEmprestimo: hoje,
      dataLimite: somarDias(hoje, REGRAS.prazoDias),
      dataDevolucao: null,
      renovacoes: 0,
    };
    this.repositorio.guardar(emprestimo);
    return { ok: true, emprestimo };
  }
}

// Uma implementação simples do repositório, em memória.
export class RepositorioEmMemoria implements RepositorioDeEmprestimos {
  private readonly lista: Emprestimo[];
  constructor(iniciais: readonly Emprestimo[]) {
    this.lista = [...iniciais];
  }
  ativosDoLeitor(leitorId: number) {
    return this.lista.filter(
      (e) => e.leitorId === leitorId && e.dataDevolucao === null,
    );
  }
  guardar(e: Emprestimo) {
    this.lista.push(e);
  }
  proximoId() {
    return `P${String(this.lista.length + 1).padStart(2, "0")}`;
  }
}

// Raiz de composição: o único sítio que escolhe as implementações.
if (import.meta.main) {
  const b = carregarBiblioteca();
  const relogio: Relogio = { hoje: () => b.dataDeReferencia };
  const servico = new ServicoDeEmprestimos(
    relogio,
    new RepositorioEmMemoria(b.emprestimos),
  );
  for (const [leitorId, exemplarId] of [
    [1, "E02"],
    [5, "E03"],
  ] as const) {
    const leitor = b.leitores.find((l) => l.id === leitorId);
    if (leitor === undefined) continue;
    const r = servico.requisitar(leitor, exemplarId);
    if (r.ok) {
      const { id, dataLimite } = r.emprestimo;
      console.log(`${id}: ${exemplarId} para ${leitor.nome} até ${dataLimite}`);
    } else {
      console.log(`${leitor.nome}: recusado, ${r.motivo}`);
    }
  }
}
