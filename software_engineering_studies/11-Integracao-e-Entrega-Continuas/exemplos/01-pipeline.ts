// Módulo 11 · Exemplo 01: o pipeline de integração contínua, local
// Executar: bun run 11-Integracao-e-Entrega-Continuas/exemplos/01-pipeline.ts
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

interface Etapa {
  nome: string;
  comando: string[];
}

const pasta = Bun.argv[2] ?? "11-Integracao-e-Entrega-Continuas/exemplos";
const bun = process.execPath;

// Os ficheiros a empacotar na etapa «construir»: tudo o que não é teste.
const entradas = [...new Bun.Glob("*.ts").scanSync(pasta)]
  .filter((f) => !f.endsWith(".test.ts"))
  .map((f) => join(pasta, f));

// O artefacto vai para uma pasta temporária, apagada no fim.
const saida = mkdtempSync(join(tmpdir(), "pipeline-"));

const etapas: Etapa[] = [
  { nome: "verificar tipos", comando: [bun, "check", pasta] },
  { nome: "lint", comando: [bun, "lint", pasta] },
  { nome: "formato", comando: [bun, "fmt", "--check", pasta] },
  { nome: "testes", comando: [bun, "test", pasta] },
  {
    nome: "construir",
    comando: [bun, "build", ...entradas, "--target=bun", `--outdir=${saida}`],
  },
];

async function executar(etapa: Etapa): Promise<boolean> {
  const inicio = performance.now();
  const processo = Bun.spawn(etapa.comando, { stdout: "pipe", stderr: "pipe" });
  const [texto, erros, codigo] = await Promise.all([
    new Response(processo.stdout).text(),
    new Response(processo.stderr).text(),
    processo.exited,
  ]);
  const ms = Math.round(performance.now() - inicio);
  console.log(`${codigo === 0 ? "✓" : "✗"} ${etapa.nome} (${ms} ms)`);
  if (codigo !== 0) {
    console.log((texto + erros).trim());
  }
  return codigo === 0;
}

const inicio = performance.now();
let falhou: string | null = null;
for (const etapa of etapas) {
  if (!(await executar(etapa))) {
    falhou = etapa.nome;
    break; // falhar depressa: as etapas seguintes já não correm
  }
}
rmSync(saida, { recursive: true, force: true });

const total = Math.round(performance.now() - inicio);
if (falhou === null) {
  console.log(`Pipeline verde: ${etapas.length} etapas em ${total} ms`);
} else {
  console.log(`Pipeline vermelho: falhou em «${falhou}»`);
  process.exitCode = 1;
}
