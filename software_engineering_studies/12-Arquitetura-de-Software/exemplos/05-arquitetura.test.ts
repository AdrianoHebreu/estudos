// Módulo 12 · Exemplo 05: um teste de arquitetura (função de aptidão)
// Executar: bun test 12-Arquitetura-de-Software/exemplos/05-arquitetura.test.ts
import { expect, test } from "bun:test";

const transpilador = new Bun.Transpiler({ loader: "ts" });

async function codigoDe(ficheiro: string): Promise<string> {
  return Bun.file(new URL(ficheiro, import.meta.url)).text();
}

// Os imports que ficam depois de apagar os tipos: as dependências reais.
async function importsDe(ficheiro: string): Promise<string[]> {
  const codigo = await codigoDe(ficheiro);
  return transpilador.scanImports(codigo).map((i) => i.path);
}

test("o núcleo não depende de nada em tempo de execução", async () => {
  expect(await importsDe("./01-nucleo.ts")).toEqual([]);
});

test("o núcleo não conhece HTTP nem o Bun", async () => {
  const codigo = await codigoDe("./01-nucleo.ts");
  expect(codigo).not.toMatch(/\bBun\.|\bRequest\b|\bResponse\b|\bfetch\(/);
});

test("só a raiz de composição junta o núcleo e os adaptadores", async () => {
  expect(await importsDe("./03-arranque.ts")).toEqual([
    "./01-nucleo.ts",
    "./02-adaptadores.ts",
  ]);
});
