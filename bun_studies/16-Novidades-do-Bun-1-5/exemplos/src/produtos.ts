export interface Produto {
  id: number;
  nome: string;
  categoriaId: number;
  preco: number;
  stock: number;
}

export const produtos: Produto[] = [
  { id: 1, nome: "Romance Policial", categoriaId: 1, preco: 12.9, stock: 40 },
  { id: 2, nome: "Livro de Receitas", categoriaId: 1, preco: 18.5, stock: 25 },
  { id: 3, nome: "Atlas Mundial", categoriaId: 1, preco: 29.99, stock: 10 },
  { id: 4, nome: "Auscultadores Bluetooth", categoriaId: 2, preco: 49.9, stock: 30 },
  { id: 5, nome: "Carregador USB-C", categoriaId: 2, preco: 14.9, stock: 100 },
  { id: 6, nome: "Teclado Mecânico", categoriaId: 2, preco: 79.0, stock: 0 },
  { id: 7, nome: "Candeeiro de Mesa", categoriaId: 3, preco: 22.0, stock: 15 },
  { id: 8, nome: "Conjunto de Panelas", categoriaId: 3, preco: 89.9, stock: 8 },
  { id: 9, nome: "Manta de Sofá", categoriaId: 3, preco: 34.5, stock: 20 },
  { id: 10, nome: "Caneca de Cerâmica", categoriaId: 3, preco: 6.5, stock: 200 },
];

export function valorEmStock(lista: Produto[]): number {
  let total = 0;
  for (const p of lista) total += p.preco * p.stock;
  return Math.round(total * 100) / 100;
}

export function comIva(preco: number, taxa = 0.23): number {
  return Math.round(preco * (1 + taxa) * 100) / 100;
}
