// Módulo 08 · Exemplo 05: medir antes de otimizar
// Executar: bun run 08-TDD-e-Estrategias-de-Teste/exemplos/05-desempenho.ts
interface Emprestimo {
  id: string;
  leitorId: number;
}

const N = 200_000;
const LEITORES = 10_000;
const emprestimos: Emprestimo[] = Array.from({ length: N }, (_, i) => ({
  id: `P${i}`,
  leitorId: i % LEITORES,
}));

function porFiltro(leitorId: number): Emprestimo[] {
  return emprestimos.filter((e) => e.leitorId === leitorId);
}

const inicioIndice = performance.now();
const indice = Map.groupBy(emprestimos, (e) => e.leitorId);
const msIndice = performance.now() - inicioIndice;

function porIndice(leitorId: number): Emprestimo[] {
  return indice.get(leitorId) ?? [];
}

// Mede a média de muitas repetições, depois de aquecer o código.
function medir(nome: string, pesquisa: (id: number) => Emprestimo[]): void {
  for (let i = 0; i < 50; i++) pesquisa(i);
  const repeticoes = 500;
  const inicio = Bun.nanoseconds();
  for (let i = 0; i < repeticoes; i++) pesquisa(i % LEITORES);
  const microssegundos = (Bun.nanoseconds() - inicio) / repeticoes / 1000;
  console.log(`${nome}: ${microssegundos.toFixed(1)} µs por pesquisa`);
}

console.log(`${N} empréstimos, ${LEITORES} leitores`);
console.log(`criar o índice: ${msIndice.toFixed(1)} ms, uma vez`);
medir("filter sobre a lista", porFiltro);
medir("Map indexado por leitor", porIndice);
console.log(
  `mesmo resultado: ${porFiltro(42).length === porIndice(42).length}`,
);
