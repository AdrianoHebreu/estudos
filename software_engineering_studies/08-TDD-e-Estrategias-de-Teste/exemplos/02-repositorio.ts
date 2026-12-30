// Módulo 08 · Exemplo 02: o mesmo repositório em memória e em bun:sqlite
// Executar os testes: bun test 08-TDD-e-Estrategias-de-Teste/exemplos
import type { Database } from "bun:sqlite";
import type { Emprestimo } from "../../00-Introducao/exemplos/biblioteca.ts";

export interface RepositorioDeEmprestimos {
  guardar(emprestimo: Emprestimo): void;
  porId(id: string): Emprestimo | undefined;
  emAtraso(hoje: string): string[];
}

export class RepositorioEmMemoria implements RepositorioDeEmprestimos {
  #porId = new Map<string, Emprestimo>();

  guardar(emprestimo: Emprestimo): void {
    this.#porId.set(emprestimo.id, { ...emprestimo });
  }

  porId(id: string): Emprestimo | undefined {
    const emprestimo = this.#porId.get(id);
    return emprestimo === undefined ? undefined : { ...emprestimo };
  }

  emAtraso(hoje: string): string[] {
    return [...this.#porId.values()]
      .filter((e) => e.dataDevolucao === null && e.dataLimite < hoje)
      .map((e) => e.id)
      .toSorted();
  }
}

interface Linha {
  id: string;
  exemplar_id: string;
  leitor_id: number;
  data_emprestimo: string;
  data_limite: string;
  data_devolucao: string | null;
  renovacoes: number;
}

const TABELA = `
  CREATE TABLE IF NOT EXISTS emprestimos (
    id TEXT PRIMARY KEY,
    exemplar_id TEXT NOT NULL,
    leitor_id INTEGER NOT NULL,
    data_emprestimo TEXT NOT NULL,
    data_limite TEXT NOT NULL,
    data_devolucao TEXT,
    renovacoes INTEGER NOT NULL CHECK (renovacoes BETWEEN 0 AND 1)
  )`;

const GUARDAR = `
  INSERT INTO emprestimos VALUES (?, ?, ?, ?, ?, ?, ?)
  ON CONFLICT (id) DO UPDATE SET
    data_limite = excluded.data_limite,
    data_devolucao = excluded.data_devolucao,
    renovacoes = excluded.renovacoes`;

export class RepositorioSqlite implements RepositorioDeEmprestimos {
  #db: Database;

  constructor(db: Database) {
    this.#db = db;
    db.run(TABELA);
  }

  guardar(e: Emprestimo): void {
    this.#db
      .query(GUARDAR)
      .run(
        e.id,
        e.exemplarId,
        e.leitorId,
        e.dataEmprestimo,
        e.dataLimite,
        e.dataDevolucao,
        e.renovacoes,
      );
  }

  porId(id: string): Emprestimo | undefined {
    const linha = this.#db
      .query<Linha, [string]>("SELECT * FROM emprestimos WHERE id = ?")
      .get(id);
    if (linha === null) return undefined;
    return {
      id: linha.id,
      exemplarId: linha.exemplar_id,
      leitorId: linha.leitor_id,
      dataEmprestimo: linha.data_emprestimo,
      dataLimite: linha.data_limite,
      dataDevolucao: linha.data_devolucao,
      renovacoes: linha.renovacoes,
    };
  }

  emAtraso(hoje: string): string[] {
    return this.#db
      .query<{ id: string }, [string]>(
        `SELECT id FROM emprestimos
         WHERE data_devolucao IS NULL AND data_limite < ? ORDER BY id`,
      )
      .all(hoje)
      .map((linha) => linha.id);
  }
}
