// Módulo 10 · Exemplo 01: ler mensagens Conventional Commits e subir a versão
// Executar: bun run 10-Versoes-e-Colaboracao/exemplos/01-commits.ts

export type Subida = "major" | "minor" | "patch" | "nenhuma";

export interface Commit {
  tipo: string;
  ambito: string | null;
  quebra: boolean;
  descricao: string;
}

// tipo, (âmbito) opcional, ! opcional, dois pontos, espaço e a descrição.
const CABECALHO = new RegExp(
  "^(?<tipo>[a-z]+)(?:\\((?<ambito>[a-z0-9-]+)\\))?(?<quebra>!)?" +
    ": (?<descricao>\\S.*)$",
);
const RODAPE_DE_QUEBRA = /^BREAKING[ -]CHANGE: /;

export function lerCommit(mensagem: string): Commit | null {
  const [cabecalho = "", ...resto] = mensagem.split("\n");
  const partes = CABECALHO.exec(cabecalho)?.groups;
  if (!partes?.tipo || !partes.descricao) return null;
  return {
    tipo: partes.tipo,
    ambito: partes.ambito ?? null,
    quebra:
      partes.quebra === "!" || resto.some((l) => RODAPE_DE_QUEBRA.test(l)),
    descricao: partes.descricao,
  };
}

export function subidaDoCommit(commit: Commit): Subida {
  if (commit.quebra) return "major";
  if (commit.tipo === "feat") return "minor";
  if (commit.tipo === "fix") return "patch";
  return "nenhuma";
}

const ORDEM: readonly Subida[] = ["nenhuma", "patch", "minor", "major"];

// A maior subida pedida pelos commits desde a última versão.
export function proximaVersao(versao: string, mensagens: string[]): string {
  const [major = 0, minor = 0, patch = 0] = versao.split(".").map(Number);
  const subidas = mensagens.map((m) => {
    const commit = lerCommit(m);
    if (commit === null) throw new Error(`mensagem inválida: ${m}`);
    return ORDEM.indexOf(subidaDoCommit(commit));
  });
  switch (ORDEM[Math.max(0, ...subidas)]) {
    case "major":
      return `${major + 1}.0.0`;
    case "minor":
      return `${major}.${minor + 1}.0`;
    case "patch":
      return `${major}.${minor}.${patch + 1}`;
    default:
      return versao;
  }
}

if (import.meta.main) {
  const mensagens = [
    "feat(multas): multa reduzida para leitores infantis",
    "fix(multas): limitar a multa a 5 euros",
    "docs: acrescentar README",
    "feat(api)!: devolver as multas em cêntimos",
    "Corrigi a multa",
    "feat:sem espaço",
  ];
  for (const m of mensagens) {
    const commit = lerCommit(m);
    const resumo = commit ? subidaDoCommit(commit) : "inválida";
    console.log(`${resumo.padEnd(8)} ${m}`);
  }
  const versoes = [
    ["com os 3 primeiros", mensagens.slice(0, 3)],
    ["com os 4 primeiros", mensagens.slice(0, 4)],
    ["só com docs", ["docs: corrigir gralha"]],
  ] as const;
  for (const [nome, lista] of versoes) {
    console.log(`1.4.2 ${nome}: ${proximaVersao("1.4.2", [...lista])}`);
  }
}
