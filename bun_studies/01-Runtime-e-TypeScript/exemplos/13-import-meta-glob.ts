// import.meta.glob (Bun 1.5.0): importa todos os ficheiros que batem com um padrão, como no Vite.
// Por omissão devolve funções que fazem o import só quando as chamas (carregamento preguiçoso).
const preguicosos = import.meta.glob("./dados/*.json");
console.log("preguiçosos:", Object.keys(preguicosos));
const modulo = (await preguicosos["./dados/categorias.json"]()) as { default: unknown[] };
console.log("categorias.json:", modulo.default.length, "categorias");

// Com eager: true importa logo; import: "default" devolve só o export por omissão.
const configs = import.meta.glob(["./dados/*.toml", "./dados/*.yaml"], { eager: true, import: "default" });
for (const [caminho, valor] of Object.entries(configs)) {
    console.log(caminho, "->", (valor as { nome: string }).nome);
}
