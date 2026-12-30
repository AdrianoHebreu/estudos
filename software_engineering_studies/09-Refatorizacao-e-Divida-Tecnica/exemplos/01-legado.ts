// Módulo 09 · Exemplo 01: código herdado, sem testes
// Executar: bun run 09-Refatorizacao-e-Divida-Tecnica/exemplos/01-legado.ts
import {
  carregarBiblioteca,
  type Biblioteca,
} from "../../00-Introducao/exemplos/biblioteca.ts";

// trata devolucao ou renovacao (r = true)
export function tratar(b: Biblioteca, id: string, dt: string, r: boolean) {
  let e = null;
  for (const x of b.emprestimos) {
    if (x.id == id) e = x;
  }
  if (e == null) return "ERRO";
  if (e.dataDevolucao != null) return "ERRO";
  let t = "adulto";
  for (const x of b.leitores) {
    if (x.id == e.leitorId) t = x.tipo;
  }
  const d = (Date.parse(dt) - Date.parse(e.dataLimite)) / 86400000;
  if (r) {
    if (e.renovacoes >= 1) return "RECUSADO";
    if (d > 0) return "RECUSADO";
    const n = new Date(Date.parse(e.dataLimite) + 14 * 86400000);
    e.dataLimite = n.toISOString().slice(0, 10);
    e.renovacoes = e.renovacoes + 1;
    return "RENOVADO ATE " + e.dataLimite;
  } else {
    e.dataDevolucao = dt;
    let m = 0;
    if (d > 0) {
      if (t == "infantil") {
        m = d * 10;
      } else {
        m = d * 20;
      }
      if (m > 500) m = 500;
    }
    if (m > 0) return "DEVOLVIDO COM MULTA " + (m / 100).toFixed(2);
    return "DEVOLVIDO";
  }
}

// Cada pedido corre sobre uma cópia nova dos dados do curso.
const pedidos: [string, string, boolean][] = [
  ["P04", "2026-12-15", false],
  ["P06", "2026-12-15", false],
  ["P10", "2026-12-20", false],
  ["P10", "2027-02-20", false],
  ["P02", "2026-12-15", false],
  ["P99", "2026-12-15", false],
  ["P09", "2026-12-15", true],
  ["P07", "2026-12-15", true],
  ["P04", "2026-12-15", true],
  ["P10", "2026-12-17", true],
];

if (import.meta.main) {
  for (const [id, dia, renovar] of pedidos) {
    const resultado = tratar(carregarBiblioteca(), id, dia, renovar);
    console.log(
      `${id} ${dia} ${renovar ? "renovar" : "devolver"}: ${resultado}`,
    );
  }
}
