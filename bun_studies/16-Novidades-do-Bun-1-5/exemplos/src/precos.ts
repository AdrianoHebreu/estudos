import { comIva, produtos } from "./produtos";

export function precoFinal(id: number): number {
  const p = produtos.find((x) => x.id === id);
  if (!p) throw new Error(`produto ${id} inexistente`);
  return comIva(p.preco);
}
