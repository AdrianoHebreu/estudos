// Funções em JavaScript chamadas pelo SQL, agregados e hooks de alterações (bun:sqlite, Bun 1.4.4 ou mais recente)
import { Database } from "bun:sqlite";
import { join } from "node:path";

const j = (x: unknown) => JSON.stringify(x);
const db = new Database(":memory:");
db.exec(await Bun.file(join(import.meta.dir, "../../00-Introducao/dados/loja.sql")).text());

// 1. db.function: uma função escalar. O número de argumentos SQL é o de parâmetros da função (fn.length)
db.function("com_iva", { deterministic: true }, (preco: number) => Math.round(preco * 123) / 100);
console.log("com_iva:", j(db.query("SELECT nome, preco, com_iva(preco) AS final FROM produtos WHERE id IN (1, 6) ORDER BY id").all()));

// Um erro lançado dentro da função termina a consulta e chega a quem a correu
db.function("falha", () => {
    throw new RangeError("hoje não");
});
try {
    db.query("SELECT falha()").get();
} catch (e: any) {
    console.log("erro da função:", e.name, "-", e.message);
}

// 2. db.aggregate: start é o acumulador de cada grupo, step devolve o novo acumulador
db.aggregate("lista_nomes", {
    start: () => [],                      // uma função, para que os grupos não partilhem o mesmo array
    step: (nomes: string[], nome: string) => {
        nomes.push(nome);
    },                                    // devolver undefined mantém o acumulador
    result: (nomes: string[]) => nomes.join(" / "),
});
console.log("por categoria:", j(db.query("SELECT categoria_id, lista_nomes(nome) AS nomes FROM produtos GROUP BY categoria_id ORDER BY categoria_id").all()));

// 3. Hooks: chamados por cada linha inserida, alterada ou apagada (antes do COMMIT)
const registo: string[] = [];
db.onInsert = (_db, tabela, rowid) => registo.push(`insert ${tabela} ${rowid}`);
db.onUpdate = (_db, tabela, rowid) => registo.push(`update ${tabela} ${rowid}`);
db.onDelete = (_db, tabela, rowid) => registo.push(`delete ${tabela} ${rowid}`);
db.run("INSERT INTO categorias (id, nome) VALUES (4, 'Jardim'), (5, 'Desporto')");
db.run("UPDATE produtos SET stock = stock + 1 WHERE categoria_id = 1");
db.run("DELETE FROM categorias WHERE id = 5");
db.onInsert = db.onUpdate = db.onDelete = null;   // null remove o hook
console.log("hooks:", j(registo));

// 4. db.run com vários comandos lança no primeiro que falha: os anteriores ficam, os seguintes não correm
try {
    db.run("INSERT INTO categorias (id, nome) VALUES (6, 'Moda'); INSERT INTO categorias (id, nome) VALUES (1, 'Repetida'); INSERT INTO categorias (id, nome) VALUES (7, 'Música')");
} catch (e: any) {
    console.log("vários comandos:", e.code, "-", e.message);
}
console.log("categorias >= 6:", j(db.query("SELECT id, nome FROM categorias WHERE id >= 6 ORDER BY id").all()));

db.close();
