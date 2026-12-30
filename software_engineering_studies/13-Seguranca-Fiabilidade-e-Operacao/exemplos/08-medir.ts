// Módulo 13 · Exemplo 08: medir antes de otimizar
// Executar: bun run 13-Seguranca-Fiabilidade-e-Operacao/exemplos/08-medir.ts
interface Emp {
  leitorId: number;
  multaCent: number;
}

// Dados sintéticos: 2000 leitores e 50 000 empréstimos.
const leitores = Array.from({ length: 2000 }, (_, i) => i + 1);
const emprestimos: Emp[] = Array.from({ length: 50_000 }, (_, i) => ({
  leitorId: (i % 2000) + 1,
  multaCent: (i * 7) % 60,
}));

// Versão simples: percorre todos os empréstimos para cada leitor.
function totaisSimples(): Map<number, number> {
  const totais = new Map<number, number>();
  for (const id of leitores) {
    const doLeitor = emprestimos.filter((e) => e.leitorId === id);
    const total = doLeitor.reduce((s, e) => s + e.multaCent, 0);
    totais.set(id, total);
  }
  return totais;
}

// Versão com uma só passagem pelos empréstimos.
function totaisNumaPassagem(): Map<number, number> {
  const totais = new Map<number, number>(leitores.map((id) => [id, 0]));
  for (const e of emprestimos) {
    totais.set(e.leitorId, (totais.get(e.leitorId) ?? 0) + e.multaCent);
  }
  return totais;
}

function medir(nome: string, f: () => Map<number, number>): number {
  f(); // aquecer: a primeira execução inclui a compilação JIT
  const inicio = Bun.nanoseconds();
  const resultado = f();
  const ms = (Bun.nanoseconds() - inicio) / 1e6;
  const texto = ms.toFixed(1).replace(".", ",");
  console.log(`${nome}: ${texto} ms (leitor 1: ${resultado.get(1)})`);
  return ms;
}

const lento = medir("Simples", totaisSimples);
const rapido = medir("Numa passagem", totaisNumaPassagem);
console.log(`Diferença: ${Math.round(lento / rapido)} vezes`);
