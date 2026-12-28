// Bun.Archive (Bun 1.5.0): criar e extrair arquivos tar, tar.gz e zip, sem bibliotecas.
import { mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const LOJA = import.meta.dir + "/../../00-Introducao/dados/loja.sql";
const pasta = await mkdtemp(join(tmpdir(), "bn02-"));

// As chaves são os caminhos dentro do arquivo; os valores podem ser texto, bytes ou Bun.file
const entradas = { "leia-me.txt": "Cópia da loja\n", "dados/loja.sql": Bun.file(LOJA) };

const zip = new Bun.Archive(entradas, { format: "zip" });
const tgz = new Bun.Archive(entradas, { compress: "gzip" });   // por omissão: tar sem compressão
console.log("loja.zip    ->", await Bun.write(join(pasta, "loja.zip"), zip), "bytes");
console.log("loja.tar.gz ->", await Bun.write(join(pasta, "loja.tar.gz"), tgz), "bytes");

// Ler sem extrair: files() devolve um Map de caminho para File
const lido = new Bun.Archive(Bun.file(join(pasta, "loja.zip")));   // o formato é detetado
for (const [caminho, ficheiro] of await lido.files()) console.log("  ", caminho, ficheiro.size, "bytes");

// Extrair para uma pasta: devolve o número de entradas
const n = await new Bun.Archive(Bun.file(join(pasta, "loja.tar.gz"))).extract(join(pasta, "extraido"));
console.log("extraídas:", n, "|", (await readdir(join(pasta, "extraido"), { recursive: true })).map((c) => c.replaceAll("\\", "/")));

await rm(pasta, { recursive: true, force: true });
