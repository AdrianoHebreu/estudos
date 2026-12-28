const cfg = JSON.parse(await Bun.file(new URL("../dados/config.json", import.meta.url)).text());
console.log("moeda:", process.env.LOJA_MOEDA ?? "(sem .env)", "iva:", cfg.iva);
