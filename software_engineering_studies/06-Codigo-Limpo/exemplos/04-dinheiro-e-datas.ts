// Módulo 06 · Exemplo 04: dinheiro em cêntimos e datas sem surpresas de fuso
// Executar: bun run 06-Codigo-Limpo/exemplos/04-dinheiro-e-datas.ts
import { diasDeAtraso, formatarCent } from "./01-depois.ts";

console.log("Dinheiro");
console.log("  0.1 + 0.2 =", 0.1 + 0.2);
console.log("  três multas de 1.4 euros =", 1.4 * 3);
console.log("  três multas de 140 cêntimos =", formatarCent(140 * 3));

// Simula um servidor configurado para o fuso de São Paulo (UTC-3).
process.env.TZ = "America/Sao_Paulo";
const soData = new Date("2026-12-15");
const comHora = new Date("2026-12-15T00:00");

console.log("Datas, com o fuso", process.env.TZ);
console.log(`  "2026-12-15" lido como ${soData.toISOString()}`);
console.log(`    dia no calendário local: ${soData.getDate()}`);
console.log(`  "2026-12-15T00:00" lido como ${comHora.toISOString()}`);
console.log(`    dia no calendário local: ${comHora.getDate()}`);
console.log(
  "  dias de atraso do P04:",
  diasDeAtraso("2026-12-08", "2026-12-15"),
);
