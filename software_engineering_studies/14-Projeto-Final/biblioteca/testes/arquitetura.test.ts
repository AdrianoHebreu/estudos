// Módulo 14 · Projeto Biblioteca: as regras da arquitetura como testes
// Testes: bun test 14-Projeto-Final/biblioteca/testes/arquitetura.test.ts
import { expect, test } from "bun:test";

const transpilador = new Bun.Transpiler({ loader: "ts" });
const ler = (nome: string) =>
  Bun.file(new URL(`../src/${nome}`, import.meta.url)).text();
const importsDe = async (nome: string) =>
  transpilador.scanImports(await ler(nome)).map((i) => i.path);
const PARTILHADO = "../../../00-Introducao/exemplos/biblioteca.ts";

test("o núcleo só importa o núcleo e o módulo partilhado", async () => {
  expect(await importsDe("dominio.ts")).toEqual([PARTILHADO]);
  expect((await importsDe("servico.ts")).sort()).toEqual(
    ["./dominio.ts", PARTILHADO].sort(),
  );
});

test("o núcleo não conhece HTTP, SQL nem o Bun", async () => {
  for (const nome of ["dominio.ts", "servico.ts", "portas.ts"]) {
    const codigo = await ler(nome);
    expect(codigo).not.toMatch(/\bBun\.|\bfetch\(|Request|Response|sqlite/);
  }
});
