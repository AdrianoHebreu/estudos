// Módulo 06 · Exemplo 01: o relatório de dívidas, antes de limpar
// Executar: bun run 06-Codigo-Limpo/exemplos/01-antes.ts
import { carregarBiblioteca } from "../../00-Introducao/exemplos/biblioteca.ts";

const b = carregarBiblioteca();

// calcula
function calc(d: string) {
  const r: string[] = [];
  for (const l of b.leitores) {
    let t = 0;
    for (const e of b.emprestimos) {
      if (e.leitorId === l.id) {
        const f = e.dataDevolucao ?? d;
        const x = (Date.parse(f) - Date.parse(e.dataLimite)) / 86400000;
        if (x > 0) {
          let m = x * (l.tipo === "infantil" ? 10 : 20);
          if (m > 500) m = 500;
          t += m;
        }
      }
    }
    for (const p of b.pagamentos) if (p.leitorId === l.id) t -= p.valorCent;
    if (t > 0) r.push(`${l.nome}: ${(t / 100).toFixed(2).replace(".", ",")} €`);
  }
  return r;
}

console.log(calc(b.dataDeReferencia).join("\n"));
