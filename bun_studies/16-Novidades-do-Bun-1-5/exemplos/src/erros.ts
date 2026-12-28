import { produtos, comIva, type Produto } from "./produtos";

const primeiro: Produto = produtos[0];
const preco: number = comIva("12.90");
const caneca = produtos.find((p) => p.nome === "Caneca de Cerâmica");
console.log(primeiro.nome, preco, caneca.stock);
