// Bun.diff (Bun 1.5.0): comparar duas versões do catálogo da loja e criar, ler e aplicar um patch
import { diff } from "bun";
import { Database } from "bun:sqlite";
import { join } from "node:path";

// Versão 1: o catálogo tal como está no loja.sql, uma linha CSV por produto
const db = new Database(":memory:");
db.exec(await Bun.file(join(import.meta.dir, "../../00-Introducao/dados/loja.sql")).text());
const csv = () =>
    ["id;nome;preco;stock", ...db.query("SELECT id, nome, preco, stock FROM produtos ORDER BY id").values().map(l => l.join(";"))].join("\n") + "\n";
const v1 = csv();

// Versão 2: baixa o preço do Atlas, retira o Teclado (sem stock) e acrescenta um produto
db.run("UPDATE produtos SET preco = 24.99 WHERE id = 3");
db.run("DELETE FROM produtos WHERE id = 6");
db.run("INSERT INTO produtos (id, nome, categoria_id, preco, stock) VALUES (11, 'Rato sem Fios', 2, 19.9, 15)");
const v2 = csv();

// 1. lines: uma lista de blocos com added, removed e count
const blocos = diff.lines(v1, v2);
const resumo = blocos.filter(b => b.added || b.removed).map(b => `${b.added ? "+" : "-"} ${b.value.trimEnd().replaceAll("\n", " | ")}`);
console.log("alterações:\n" + resumo.join("\n"));
console.log("linhas iguais:", blocos.filter(b => !b.added && !b.removed).reduce((n, b) => n + b.count, 0));

// 2. createPatch: um diff unificado, como o do git diff
const patch = diff.createPatch(v1, v2, { oldFileName: "catalogo.csv", context: 1 });
console.log("\n" + patch);

// 3. parsePatch e applyPatch: ler o patch e aplicá-lo ao texto antigo
const [ficheiro] = diff.parsePatch(patch);
console.log("ficheiro:", ficheiro.newFileName, "| hunks:", ficheiro.hunks.length);
console.log("applyPatch dá a versão 2:", diff.applyPatch(v1, patch) === v2);
try {
    diff.applyPatch(v1.replace("Atlas Mundial", "Atlas Escolar"), patch);
} catch (e: any) {
    console.log("patch que já não se aplica:", e.code, "-", e.message);
}

// 4. words e arrays: a diferença dentro de uma linha e entre listas de ids
console.log("words:", JSON.stringify(diff.words("3;Atlas Mundial;29.99;10", "3;Atlas Mundial;24.99;10").filter(b => b.added || b.removed)));
const ids = (t: string) => t.trim().split("\n").slice(1).map(l => Number(l.split(";")[0]));
console.log("arrays:", JSON.stringify(diff.arrays(ids(v1), ids(v2)).filter(b => b.added || b.removed)));
db.close();
