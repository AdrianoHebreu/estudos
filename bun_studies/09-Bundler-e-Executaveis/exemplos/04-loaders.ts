import { extname } from "node:path";
// Loaders: o que o Bun faz a cada tipo de ficheiro que importas. Para cada ficheiro de ativos/ compila-se
// um import mínimo (ficheiro virtual, opção files) e mostra-se o código gerado e os ficheiros extra.
const ficheiros = ["produtos.json", "loja.toml", "loja.yaml", "aviso.txt", "estilo.css", "logo.svg", "produtos.csv"];

console.log("ficheiro".padEnd(15), "código gerado para o import".padEnd(58), "ficheiros extra");
for (const nome of ficheiros) {
  const r = await Bun.build({
    entrypoints: ["./entrada.ts"],
    files: { "./entrada.ts": `import x from "./ativos/${nome}"; console.log(x);` },
    throw: false,
  });
  if (!r.success) {
    console.log(nome.padEnd(15), "FALHOU:", r.logs.map((l) => l.message).join("; "));
    continue;
  }
  const codigo = await r.outputs[0].text();
  const linha = codigo.split("\n").find((l) => l.startsWith("var ")) ?? "(sem var)";
  const extra = r.outputs.filter((o) => o.kind !== "entry-point").map((o) => o.kind + " " + extname(o.path));
  console.log(nome.padEnd(15), linha.slice(0, 56).padEnd(58), extra.join(", ") || "-");
}

// A opção loader muda o tratamento por extensão. A mensagem de um nome inválido lista os nomes aceites:
try {
  await Bun.build({ entrypoints: ["./app/cli.ts"], loader: { ".csv": "inexistente" as never } });
} catch (e) {
  console.log("\nloader inválido:", (e as Error).message);
}

// Loaders novos na 1.5.0, aplicados ao aviso.txt: bytes, base64, data: URL, cópia e ficheiro vazio
for (const loader of ["binary", "base64", "dataurl", "copy", "empty"]) {
  const r = await Bun.build({
    entrypoints: ["./entrada.ts"],
    files: { "./entrada.ts": 'import x from "./ativos/aviso.txt"; console.log(x);' },
    loader: { ".txt": loader as never },
  });
  const codigo = await r.outputs[0].text();
  const linha = codigo.split("\n").find((l) => /^(var \w+_default|import) /.test(l)) ?? "";
  const extra = r.outputs.filter((o) => o.kind !== "entry-point").map((o) => o.kind + " " + extname(o.path));
  console.log(loader.padEnd(8), linha.slice(0, 70).padEnd(72), extra.join(", ") || "-");
}

// Os loaders servem também para tratar uma extensão como outra
const r = await Bun.build({
  entrypoints: ["./entrada.ts"],
  files: { "./entrada.ts": 'import x from "./ativos/produtos.csv"; console.log(x);' },
  loader: { ".csv": "text" },
});
console.log("csv como text   :", (await r.outputs[0].text()).split("\n").find((l) => l.startsWith("var "))!.slice(0, 70));
