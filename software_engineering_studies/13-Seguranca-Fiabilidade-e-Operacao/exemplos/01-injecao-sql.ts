// Módulo 13 · Exemplo 01: injeção de SQL, a versão vulnerável e a segura
// Executar: bun run 13-Seguranca-Fiabilidade-e-Operacao/exemplos/01-injecao-sql.ts
import { Database } from "bun:sqlite";
import { carregarBiblioteca } from "../../00-Introducao/exemplos/biblioteca.ts";

interface Encontrado {
  id: number;
  nome: string;
}

const bd = new Database(":memory:");
bd.run("CREATE TABLE leitores (id INTEGER PRIMARY KEY, nome TEXT, email TEXT)");
const inserir = bd.prepare("INSERT INTO leitores VALUES (?, ?, ?)");
for (const l of carregarBiblioteca().leitores) {
  inserir.run(l.id, l.nome, l.email);
}

// VULNERÁVEL: o texto do utilizador passa a fazer parte do SQL.
function procurarVulneravel(email: string): Encontrado[] {
  const sql = `SELECT id, nome FROM leitores WHERE email = '${email}'`;
  console.log(`  SQL: ${sql}`);
  return bd.query<Encontrado, []>(sql).all();
}

// SEGURO: o SQL é fixo e o texto vai como parâmetro, nunca como código.
function procurar(email: string): Encontrado[] {
  const sql = "SELECT id, nome FROM leitores WHERE email = ?";
  return bd.query<Encontrado, [string]>(sql).all(email);
}

const mostrar = (r: Encontrado[]) =>
  `ids devolvidos: [${r.map((l) => l.id).join(", ")}]`;

const ataque = "x' OR '1'='1";
console.log("Vulnerável, com um email normal:");
console.log(`  ${mostrar(procurarVulneravel("eva.rodrigues@exemplo.pt"))}`);
console.log(`Vulnerável, com ${ataque}:`);
console.log(`  ${mostrar(procurarVulneravel(ataque))}`);
console.log(`Parametrizada, com ${ataque}:`);
console.log(`  ${mostrar(procurar(ataque))}`);
bd.close();
