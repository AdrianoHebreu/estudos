// import.meta.glob (como no Vite) e import source de WebAssembly, ambos novos na 1.5.0.
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

// 1) glob preguiçoso: um objeto caminho -> função que faz o import() só quando a chamas
const preguicosos = import.meta.glob("./ativos/*.{json,toml,yaml}");
console.log("glob preguiçoso:", Object.keys(preguicosos));
const toml = (await preguicosos["./ativos/loja.toml"]()) as { default: { nome: string } };
console.log("  loja.toml carregado a pedido:", toml.default.nome);

// 2) glob imediato (eager) e só a exportação default
const dados = import.meta.glob("./ativos/*.json", { eager: true, import: "default" });
console.log("glob eager:", Object.entries(dados).map(([k, v]) => `${k} (${(v as unknown[]).length} registos)`));

// 3) import source: o .wasm chega já compilado (WebAssembly.Module). O curso não guarda binários,
//    por isso o exemplo escreve um soma.wasm de 42 bytes numa pasta temporária e usa import.source().
//    Com um ficheiro teu escreverias: import source somaModulo from "./soma.wasm";
const bytes = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 7, 1, 96, 2, 127, 127, 1, 127, 3, 2, 1, 0,
  7, 8, 1, 4, 115, 111, 109, 97, 0, 0, 10, 9, 1, 7, 0, 32, 0, 32, 1, 106, 11]);
const dir = await mkdtemp(join(tmpdir(), "bn09-"));
try {
  await Bun.write(join(dir, "soma.wasm"), bytes);
  const modulo = await import.source(join(dir, "soma.wasm"));
  console.log("import.source:", modulo instanceof WebAssembly.Module, WebAssembly.Module.exports(modulo).map((e) => e.name));
  const { exports } = await WebAssembly.instantiate(modulo);
  console.log("  soma(20, 22) =", (exports.soma as (a: number, b: number) => number)(20, 22));
} finally {
  await rm(dir, { recursive: true });
}
