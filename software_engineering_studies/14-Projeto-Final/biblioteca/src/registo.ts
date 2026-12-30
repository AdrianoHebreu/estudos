// Módulo 14 · Projeto Biblioteca: registos estruturados em JSON (adaptador)
// Usado por: 14-Projeto-Final/biblioteca/src/principal.ts
import type { Campos, Registo } from "./portas.ts";

// Uma linha JSON por acontecimento, com a hora vinda de um relógio injetado.
export function criarRegisto(
  escrever: (linha: string) => void,
  agora: () => Date,
): Registo {
  const registar = (nivel: string, msg: string, campos: Campos = {}) =>
    escrever(
      JSON.stringify({ ts: agora().toISOString(), nivel, msg, ...campos }),
    );
  return {
    info: (msg, campos) => registar("info", msg, campos),
    aviso: (msg, campos) => registar("aviso", msg, campos),
  };
}
