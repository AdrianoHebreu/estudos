import { produtos, valorEmStock, comIva } from "./produtos";

const minimo = Number(Bun.argv[2] ?? 0);
const escolhidos = produtos.filter((p) => p.preco >= minimo);

for (const p of escolhidos) {
  console.log(`${String(p.id).padStart(2)}  ${p.nome.padEnd(24)} ${comIva(p.preco).toFixed(2)} €`);
}
console.log(`Valor em stock: ${valorEmStock(escolhidos).toFixed(2)} €`);
