// Módulo 13 · Exemplo 04: timeouts e novas tentativas com espera exponencial
// Executar: bun run 13-Seguranca-Fiabilidade-e-Operacao/exemplos/04-novas-tentativas.ts
// Testes: bun test 13-Seguranca-Fiabilidade-e-Operacao/exemplos/04-novas-tentativas.test.ts

// Só vale a pena repetir o que pode correr bem à segunda (rede, 503, timeout).
export class ErroTransitorio extends Error {}

export interface Opcoes {
  tentativas: number;
  baseMs: number;
  maxMs: number;
  esperar: (ms: number) => Promise<void>;
  aleatorio: () => number; // 0 a 1: o «jitter» espalha as novas tentativas
}

export function espera(tentativa: number, o: Opcoes): number {
  const teto = Math.min(o.maxMs, o.baseMs * 2 ** (tentativa - 1));
  return Math.round(o.aleatorio() * teto);
}

export async function comNovasTentativas<T>(
  operacao: (tentativa: number) => Promise<T>,
  o: Opcoes,
): Promise<T> {
  for (let tentativa = 1; ; tentativa++) {
    try {
      return await operacao(tentativa);
    } catch (erro) {
      const transitorio = erro instanceof ErroTransitorio;
      if (!transitorio || tentativa >= o.tentativas) throw erro;
      await o.esperar(espera(tentativa, o));
    }
  }
}

// Gerador com semente (mulberry32), para a saída ser sempre igual.
function comSemente(semente: number): () => number {
  let s = semente;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

if (import.meta.main) {
  // Um serviço de catálogo externo que falha duas vezes e depois responde.
  let pedidos = 0;
  const servidor = Bun.serve({
    port: 0,
    fetch: async (pedido) => {
      pedidos += 1;
      if (new URL(pedido.url).pathname === "/lento") await Bun.sleep(300);
      if (pedidos <= 2) return new Response("ocupado", { status: 503 });
      return Response.json({ isbn: "9789722025473", titulo: "Bichos" });
    },
  });

  const opcoes: Opcoes = {
    tentativas: 4,
    baseMs: 100,
    maxMs: 1000,
    esperar: async (ms) => {
      console.log(`  à espera ${ms} ms`);
      await Bun.sleep(ms);
    },
    aleatorio: comSemente(42),
  };

  async function pedir(caminho: string, tentativa: number): Promise<unknown> {
    const url = new URL(caminho, servidor.url);
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(100) });
      console.log(`  tentativa ${tentativa}: ${r.status}`);
      if (r.status >= 500) throw new ErroTransitorio(`estado ${r.status}`);
      return await r.json();
    } catch (erro) {
      if (erro instanceof DOMException && erro.name === "TimeoutError") {
        console.log(`  tentativa ${tentativa}: sem resposta em 100 ms`);
        throw new ErroTransitorio("timeout");
      }
      throw erro;
    }
  }

  console.log("Catálogo instável:");
  console.log(await comNovasTentativas((t) => pedir("/livro", t), opcoes));

  console.log("Catálogo lento:");
  try {
    await comNovasTentativas((t) => pedir("/lento", t), {
      ...opcoes,
      tentativas: 2,
    });
  } catch (erro) {
    console.log(`  desisti: ${(erro as Error).message}`);
  }
  servidor.stop(true);
}
