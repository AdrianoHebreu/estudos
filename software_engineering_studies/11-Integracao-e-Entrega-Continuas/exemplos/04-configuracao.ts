// Módulo 11 · Exemplo 04: configuração no ambiente, validada no arranque
// Executar: bun run 11-Integracao-e-Entrega-Continuas/exemplos/04-configuracao.ts
// Testes: bun test 11-Integracao-e-Entrega-Continuas/exemplos/04-configuracao.test.ts
const NIVEIS = ["debug", "info", "aviso", "erro"] as const;
type NivelDeRegisto = (typeof NIVEIS)[number];

export interface Configuracao {
  ambiente: string;
  porta: number;
  nivelDeRegisto: NivelDeRegisto;
  urlDaBaseDeDados: string;
  flags: string[];
}

export type Resultado =
  { ok: true; valor: Configuracao } | { ok: false; erros: string[] };

type Ambiente = Record<string, string | undefined>;

// Lê tudo do ambiente (fator III do Twelve-Factor App) e junta todos os erros.
export function lerConfiguracao(env: Ambiente): Resultado {
  const erros: string[] = [];

  const porta = Number(env.BIBLIOTECA_PORTA ?? "3000");
  if (!Number.isInteger(porta) || porta < 0 || porta > 65535) {
    erros.push(`BIBLIOTECA_PORTA inválida: «${env.BIBLIOTECA_PORTA}»`);
  }

  const nivel = env.BIBLIOTECA_NIVEL ?? "info";
  const nivelDeRegisto = NIVEIS.find((n) => n === nivel);
  if (nivelDeRegisto === undefined) {
    erros.push(`BIBLIOTECA_NIVEL tem de ser ${NIVEIS.join(", ")}`);
  }

  const urlDaBaseDeDados = env.BIBLIOTECA_BD ?? "";
  if (urlDaBaseDeDados === "") erros.push("falta BIBLIOTECA_BD");

  if (erros.length > 0 || nivelDeRegisto === undefined) {
    return { ok: false, erros };
  }
  const flags = (env.BIBLIOTECA_FLAGS ?? "").split(",").filter((f) => f !== "");
  const ambiente = env.BIBLIOTECA_AMBIENTE ?? "desenvolvimento";
  return {
    ok: true,
    valor: { ambiente, porta, nivelDeRegisto, urlDaBaseDeDados, flags },
  };
}

function arrancar(env: Ambiente): void {
  const r = lerConfiguracao(env);
  if (r.ok) {
    const c = r.valor;
    console.log(
      `Arranque em ${c.ambiente}: porta ${c.porta}, nível ${c.nivelDeRegisto}`,
    );
    console.log(`Flags ativas: ${c.flags.join(", ")}`);
  } else {
    console.log("Arranque recusado:");
    for (const erro of r.erros) console.log(`- ${erro}`);
  }
}

if (import.meta.main) {
  arrancar({
    BIBLIOTECA_AMBIENTE: "producao",
    BIBLIOTECA_PORTA: "8080",
    BIBLIOTECA_BD: "sqlite:///dados/biblioteca.sqlite",
    BIBLIOTECA_FLAGS: "renovacao-online",
  });
  arrancar({ BIBLIOTECA_PORTA: "oitenta", BIBLIOTECA_NIVEL: "tudo" });
}
