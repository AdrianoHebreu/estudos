// Promise.allKeyed e Promise.allSettledKeyed (proposta Stage 3, Bun 1.5.0) e structuredClone
const produto = async (id: number) => (await Bun.sleep(20), { id, nome: "Atlas Mundial", preco: 29.99 });
const stock = async (id: number) => (await Bun.sleep(30), id === 3 ? 10 : 0);
const hashDe = async (texto: string) => new Bun.CryptoHasher("sha256").update(texto).digest("hex").slice(0, 16);

// 1. Promise.all devolve um array: a ordem das variáveis tem de bater com a das promessas
const [p1, s1] = await Promise.all([produto(3), stock(3)]);
console.log("Promise.all     :", p1.nome, s1);

// 2. Promise.allKeyed recebe um objeto e devolve os resultados pelo nome
const t = performance.now();
const { info, unidades, etag } = await Promise.allKeyed({ info: produto(3), unidades: stock(3), etag: hashDe("produto 3") });
console.log("Promise.allKeyed:", info.nome, unidades, etag, `(${(performance.now() - t).toFixed(0)} ms: em paralelo)`);

// 3. Uma rejeição rejeita tudo, como no Promise.all; allSettledKeyed devolve o estado de cada uma
try {
    await Promise.allKeyed({ ok: produto(3), falha: Promise.reject(new Error("stock indisponível")) });
} catch (e: any) {
    console.log("allKeyed rejeita:", e.message);
}
const estados = await Promise.allSettledKeyed({ ok: produto(3), falha: Promise.reject(new Error("stock indisponível")) });
console.log("allSettledKeyed :", estados.ok.status, "|", estados.falha.status, (estados.falha as PromiseRejectedResult).reason.message);

// 4. structuredClone: cópia profunda (Date, Map, ciclos); na 1.5.0 é muito mais rápido
const encomenda: any = { id: 13, data: new Date("2025-06-15T00:00:00Z"), linhas: new Map([[5, 2], [10, 3]]) };
encomenda.eu = encomenda;
const copia = structuredClone(encomenda);
console.log("structuredClone :", copia !== encomenda, copia.data instanceof Date, copia.linhas.get(10), copia.eu === copia);
const t0 = performance.now();
for (let i = 0; i < 100_000; i++) structuredClone({ id: i, nome: "Caneca", tags: ["casa", "cozinha"], dim: { a: 10, l: 8 } });
console.log("100000 clones de um objeto aninhado:", (performance.now() - t0).toFixed(0), "ms");
