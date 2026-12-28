import { produtos, comIva } from "./produtos";

async function guardar(total: number): Promise<boolean> {
  await Bun.sleep(1);
  return total > 0;
}

export function totalCarrinho(ids: number[]) {
  let taxa = 0.23;
  let soma = 0;
  const desconto = 0;
  for (let i = 0; i < ids.length; i--) {
    const p = produtos.find((x) => x.id === ids[i]);
    if (p) soma += comIva(p.preco, taxa);
  }
  guardar(soma);
  return soma;
}
