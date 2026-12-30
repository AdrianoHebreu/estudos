// Módulo 14 · Projeto Biblioteca: a raiz de composição e uma demonstração
// Executar: bun run 14-Projeto-Final/biblioteca/src/principal.ts [--sqlite]
import { iniciarServidor } from "./http.ts";
import { criarRegisto } from "./registo.ts";
import { RepositorioEmMemoria } from "./repositorio-memoria.ts";
import { RepositorioSqlite } from "./repositorio-sqlite.ts";
import { ServicoDaBiblioteca } from "./servico.ts";

// O único sítio que escolhe as peças. Em produção, o relógio seria
// () => new Date().toISOString().slice(0, 10); aqui é o dia dos dados.
const usarSqlite = Bun.argv.includes("--sqlite");
const repositorio = usarSqlite
  ? new RepositorioSqlite()
  : new RepositorioEmMemoria();
const linhas: string[] = [];
const registo = criarRegisto(
  (linha) => linhas.push(linha),
  () => new Date("2026-12-15T10:00:00Z"),
);
const servico = new ServicoDaBiblioteca(
  repositorio,
  () => "2026-12-15",
  registo,
);
const servidor = iniciarServidor(servico, registo);

async function pedir(metodo: string, caminho: string, corpo?: object) {
  const resposta = await fetch(new URL(caminho, servidor.url), {
    method: metodo,
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
  });
  const texto = corpo === undefined ? "" : ` ${JSON.stringify(corpo)}`;
  console.log(`${metodo} ${caminho}${texto} → ${resposta.status}`);
  return resposta.json();
}

console.log(`Repositório: ${usarSqlite ? "SQLite" : "em memória"}`);
const livros = (await pedir("GET", "/livros")) as Record<string, unknown>[];
for (const l of livros.slice(2, 5)) console.log(`  ${JSON.stringify(l)}`);
const mostrar = async (m: string, c: string, corpo?: object) =>
  console.log(`  ${JSON.stringify(await pedir(m, c, corpo))}`);
await mostrar("POST", "/emprestimos", { leitorId: 7, exemplarId: "E02" });
await mostrar("POST", "/emprestimos", { leitorId: 3, exemplarId: "E02" });
await mostrar("POST", "/emprestimos/P06/devolucao");
await mostrar("POST", "/emprestimos", { leitorId: 1, exemplarId: "E05" });
await mostrar("POST", "/emprestimos", { leitorId: 3, exemplarId: "E05" });
await mostrar("POST", "/emprestimos/P09/renovacao");
await mostrar("POST", "/emprestimos/P04/renovacao");
await mostrar("POST", "/reservas", { leitorId: 2, livroId: "L05" });
await mostrar("GET", "/leitores/5/multas");
await mostrar("POST", "/emprestimos", { leitorId: "3" });
servidor.stop();

console.log(`Registos: ${linhas.length} linhas, por exemplo:`);
for (const linha of linhas.filter((l) => !l.includes('"pedido"'))) {
  console.log(`  ${linha}`);
}
