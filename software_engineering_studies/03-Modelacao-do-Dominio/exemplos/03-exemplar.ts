// Módulo 03 · Exemplo 03: a máquina de estados do exemplar
// Executar: bun run 03-Modelacao-do-Dominio/exemplos/03-exemplar.ts
import type { EstadoDoExemplar } from "../../00-Introducao/exemplos/biblioteca.ts";

export type Evento =
  | "requisitar"
  | "devolver"
  | "devolverComReserva"
  | "levantarReserva"
  | "expirarReserva"
  | "enviarParaReparacao"
  | "voltarDaReparacao";

// A tabela é o modelo: o que não está aqui não é permitido.
export const TRANSICOES: Record<
  EstadoDoExemplar,
  Partial<Record<Evento, EstadoDoExemplar>>
> = {
  disponivel: { requisitar: "emprestado", enviarParaReparacao: "em_reparacao" },
  emprestado: { devolver: "disponivel", devolverComReserva: "reservado" },
  reservado: { levantarReserva: "emprestado", expirarReserva: "disponivel" },
  em_reparacao: { voltarDaReparacao: "disponivel" },
};

export type Transicao =
  { ok: true; estado: EstadoDoExemplar } | { ok: false; erro: string };

export function transitar(estado: EstadoDoExemplar, evento: Evento): Transicao {
  const destino = TRANSICOES[estado][evento];
  if (destino === undefined) {
    return { ok: false, erro: `${evento} não é permitido no estado ${estado}` };
  }
  return { ok: true, estado: destino };
}

// O diagrama sai da tabela, por isso nunca fica desatualizado.
export function paraMermaid(): string {
  const linhas = ["stateDiagram-v2", "    [*] --> disponivel"];
  for (const [origem, saidas] of Object.entries(TRANSICOES)) {
    for (const [evento, destino] of Object.entries(saidas)) {
      linhas.push(`    ${origem} --> ${destino}: ${evento}`);
    }
  }
  return linhas.join("\n");
}

if (import.meta.main) {
  let estado: EstadoDoExemplar = "emprestado";
  const eventos: Evento[] = ["devolverComReserva", "levantarReserva"];
  for (const evento of eventos) {
    const t = transitar(estado, evento);
    if (t.ok) {
      console.log(`E05: ${estado} --${evento}--> ${t.estado}`);
      estado = t.estado;
    }
  }
  const recusa = transitar("em_reparacao", "requisitar");
  if (!recusa.ok) console.log(`E07: ${recusa.erro}`);
  console.log(paraMermaid());
}
