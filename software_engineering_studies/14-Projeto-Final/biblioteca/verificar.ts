// Módulo 14 · Projeto Biblioteca: a verificação local antes de entregar
// Executar: bun run 14-Projeto-Final/biblioteca/verificar.ts
const PASTA = "14-Projeto-Final/biblioteca";
const bun = process.execPath;

// As mesmas etapas do pipeline de integração contínua (módulo 11).
const etapas: [string, string[]][] = [
  ["tipos", ["check", PASTA]],
  ["lint", ["lint", PASTA]],
  ["formato", ["fmt", "--check", PASTA]],
  ["testes", ["test", PASTA]],
  ["demonstração com SQLite", ["run", `${PASTA}/src/principal.ts`, "--sqlite"]],
];

let verde = true;
for (const [nome, argumentos] of etapas) {
  const inicio = performance.now();
  const r = Bun.spawnSync([bun, ...argumentos], {
    stdout: "pipe",
    stderr: "pipe",
  });
  const saida = `${r.stdout.toString()}${r.stderr.toString()}`;
  const ms = Math.round(performance.now() - inicio);
  // Dos testes, interessa a contagem: «59 pass» e «0 fail».
  const contagem = [...saida.matchAll(/^ (\d+) (pass|fail)$/gm)]
    .map((m) => `${m[1]} ${m[2]}`)
    .join(", ");
  const detalhe = contagem ? `: ${contagem}` : "";
  console.log(`${r.exitCode === 0 ? "✓" : "✗"} ${nome}${detalhe} (${ms} ms)`);
  if (r.exitCode !== 0) {
    console.log(saida.trim());
    verde = false;
    break;
  }
}
console.log(verde ? "Pronto para revisão." : "Corrige antes de pedir revisão.");
if (!verde) process.exitCode = 1;
