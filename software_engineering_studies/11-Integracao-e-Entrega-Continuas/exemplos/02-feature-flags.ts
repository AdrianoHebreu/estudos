// Módulo 11 · Exemplo 02: feature flags com ativação gradual
// Executar: bun run 11-Integracao-e-Entrega-Continuas/exemplos/02-feature-flags.ts
// Testes: bun test 11-Integracao-e-Entrega-Continuas/exemplos/02-feature-flags.test.ts
import { carregarBiblioteca } from "../../00-Introducao/exemplos/biblioteca.ts";

export interface Flag {
  readonly nome: string;
  readonly ligada: boolean; // desligar = recuar sem nova implantação
  readonly percentagem: number; // 0 a 100: a parte dos leitores que a vê
  readonly leitores: readonly number[]; // veem-na sempre (a equipa)
}

// FNV-1a de 32 bits: o mesmo texto dá sempre o mesmo número.
function hash(texto: string): number {
  let h = 0x811c9dc5;
  for (const c of new TextEncoder().encode(texto)) {
    h = Math.imul(h ^ c, 0x01000193) >>> 0;
  }
  return h;
}

// Cada leitor cai num balde de 0 a 99, diferente em cada flag.
export function balde(nomeDaFlag: string, leitorId: number): number {
  return hash(`${nomeDaFlag}:${leitorId}`) % 100;
}

export function estaAtiva(flag: Flag, leitorId: number): boolean {
  if (!flag.ligada) return false;
  if (flag.leitores.includes(leitorId)) return true;
  return balde(flag.nome, leitorId) < flag.percentagem;
}

if (import.meta.main) {
  const { leitores } = carregarBiblioteca();
  for (const percentagem of [0, 25, 50, 100]) {
    const flag: Flag = {
      nome: "renovacao-online",
      ligada: true,
      percentagem,
      leitores: [1],
    };
    const com = leitores.filter((l) => estaAtiva(flag, l.id)).map((l) => l.id);
    console.log(
      `${String(percentagem).padStart(3)}%: leitores ${com.join(", ")}`,
    );
  }
  const baldes = leitores.map(
    (l) => `${l.id}→${balde("renovacao-online", l.id)}`,
  );
  console.log(`Baldes: ${baldes.join(" ")}`);
}
