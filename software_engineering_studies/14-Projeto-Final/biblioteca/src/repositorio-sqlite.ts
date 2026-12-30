// Módulo 14 · Projeto Biblioteca: o repositório em bun:sqlite (adaptador)
// Testes: bun test 14-Projeto-Final/biblioteca/testes/repositorios.test.ts
import { Database } from "bun:sqlite";
import {
  type Biblioteca,
  carregarBiblioteca,
  type Emprestimo,
  type Exemplar,
  type Leitor,
  type Livro,
  type Pagamento,
  type Reserva,
} from "../../../00-Introducao/exemplos/biblioteca.ts";
import type { PrefixoDeId, Repositorio } from "./portas.ts";

const ESQUEMA = `
  CREATE TABLE leitores (id INTEGER PRIMARY KEY, nome TEXT, tipo TEXT,
    email TEXT);
  CREATE TABLE livros (id TEXT PRIMARY KEY, titulo TEXT, autor TEXT,
    ano INTEGER, genero TEXT);
  CREATE TABLE exemplares (id TEXT PRIMARY KEY, livroId TEXT, estado TEXT);
  CREATE TABLE emprestimos (id TEXT PRIMARY KEY, exemplarId TEXT,
    leitorId INTEGER, dataEmprestimo TEXT, dataLimite TEXT,
    dataDevolucao TEXT, renovacoes INTEGER);
  CREATE TABLE reservas (id TEXT PRIMARY KEY, livroId TEXT,
    leitorId INTEGER, data TEXT);
  CREATE TABLE pagamentos (id TEXT PRIMARY KEY, leitorId INTEGER,
    valorCent INTEGER, data TEXT);
  CREATE TABLE contadores (prefixo TEXT PRIMARY KEY, ultimo INTEGER);
`;

type Tabela = Exclude<keyof Biblioteca, "dataDeReferencia">;
type Filtro = Record<string, string | number | null>;

// As colunas de cada tabela, fixas no código.
const COLUNAS: Record<Tabela, string[]> = {
  leitores: ["id", "nome", "tipo", "email"],
  livros: ["id", "titulo", "autor", "ano", "genero"],
  exemplares: ["id", "livroId", "estado"],
  emprestimos: ["id", "exemplarId", "leitorId", "dataEmprestimo"].concat([
    "dataLimite",
    "dataDevolucao",
    "renovacoes",
  ]),
  reservas: ["id", "livroId", "leitorId", "data"],
  pagamentos: ["id", "leitorId", "valorCent", "data"],
};

export class RepositorioSqlite implements Repositorio {
  // strict: um parâmetro sem valor (um nome mal escrito) dá erro, não NULL.
  private readonly bd = new Database(":memory:", { strict: true });

  constructor(dados: Biblioteca = carregarBiblioteca()) {
    this.bd.run(ESQUEMA);
    this.emTransacao(() => {
      for (const l of dados.leitores) this.gravar("leitores", l);
      for (const l of dados.livros) this.gravar("livros", l);
      for (const e of dados.exemplares) this.gravar("exemplares", e);
      for (const e of dados.emprestimos) this.gravar("emprestimos", e);
      for (const r of dados.reservas) this.gravar("reservas", r);
      for (const p of dados.pagamentos) this.gravar("pagamentos", p);
      const maior = (lista: { id: string }[]) =>
        Math.max(0, ...lista.map((x) => Number(x.id.slice(1))));
      const contador = "INSERT INTO contadores VALUES ($prefixo, $ultimo)";
      const inserir = this.bd.query(contador);
      inserir.run({ prefixo: "P", ultimo: maior(dados.emprestimos) });
      inserir.run({ prefixo: "R", ultimo: maior(dados.reservas) });
    });
  }

  // O SQL só junta nomes fixos do código; os valores vão como parâmetros.
  private gravar(tabela: Tabela, linha: object): void {
    const colunas = COLUNAS[tabela];
    const nomes = colunas.join(", ");
    const marcas = colunas.map((c) => `$${c}`).join(", ");
    const sql = `INSERT OR REPLACE INTO ${tabela} (${nomes})
      VALUES (${marcas})`;
    const dados = linha as Filtro;
    const valores = Object.fromEntries(
      colunas.map((c) => [c, dados[c] ?? null]),
    );
    this.bd.query<unknown, [Filtro]>(sql).run(valores);
  }

  private um<T>(sql: string, valor: string | number): T | undefined {
    return this.bd.query<T, [string | number]>(sql).get(valor) ?? undefined;
  }

  leitor(id: number) {
    return this.um<Leitor>("SELECT * FROM leitores WHERE id = ?", id);
  }
  livros() {
    return this.bd.query<Livro, []>("SELECT * FROM livros ORDER BY id").all();
  }
  livro(id: string) {
    return this.um<Livro>("SELECT * FROM livros WHERE id = ?", id);
  }
  exemplares(livroId: string) {
    const sql = "SELECT * FROM exemplares WHERE livroId = ? ORDER BY id";
    return this.bd.query<Exemplar, [string]>(sql).all(livroId);
  }
  exemplar(id: string) {
    return this.um<Exemplar>("SELECT * FROM exemplares WHERE id = ?", id);
  }
  emprestimos(leitorId?: number) {
    const sql = `SELECT * FROM emprestimos WHERE $leitorId IS NULL
      OR leitorId = $leitorId ORDER BY id`;
    const consulta = this.bd.query<Emprestimo, [Filtro]>(sql);
    return consulta.all({ leitorId: leitorId ?? null });
  }
  emprestimo(id: string) {
    return this.um<Emprestimo>("SELECT * FROM emprestimos WHERE id = ?", id);
  }
  reservas(livroId?: string) {
    const sql = `SELECT * FROM reservas WHERE $livroId IS NULL
      OR livroId = $livroId ORDER BY data, id`;
    const consulta = this.bd.query<Reserva, [Filtro]>(sql);
    return consulta.all({ livroId: livroId ?? null });
  }
  pagamentos(leitorId: number) {
    const sql = "SELECT * FROM pagamentos WHERE leitorId = ? ORDER BY id";
    return this.bd.query<Pagamento, [number]>(sql).all(leitorId);
  }
  guardarExemplar(e: Exemplar) {
    this.gravar("exemplares", e);
  }
  guardarEmprestimo(e: Emprestimo) {
    this.gravar("emprestimos", e);
  }
  guardarReserva(r: Reserva) {
    this.gravar("reservas", r);
  }
  apagarReserva(id: string) {
    this.bd.query("DELETE FROM reservas WHERE id = ?").run(id);
  }
  proximoId(prefixo: PrefixoDeId) {
    const sql = `UPDATE contadores SET ultimo = ultimo + 1
      WHERE prefixo = ? RETURNING ultimo`;
    const linha = this.um<{ ultimo: number }>(sql, prefixo);
    if (!linha) throw new Error(`Não há contador para ${prefixo}`);
    return `${prefixo}${String(linha.ultimo).padStart(2, "0")}`;
  }
  emTransacao<T>(f: () => T): T {
    return this.bd.transaction(f)();
  }
}
