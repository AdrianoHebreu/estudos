// Módulo 13 · Exemplo 06: registos estruturados e métricas
// Executar: bun run 13-Seguranca-Fiabilidade-e-Operacao/exemplos/06-registos.ts
type Nivel = "debug" | "info" | "aviso" | "erro";
type Campos = Record<string, string | number | boolean>;

// Uma linha JSON por acontecimento: fácil de filtrar e de agregar.
export function criarRegisto(
  escrever: (linha: string) => void,
  agora: () => Date,
  contexto: Campos = {},
) {
  const registar = (nivel: Nivel, msg: string, campos: Campos = {}) =>
    escrever(
      JSON.stringify({
        ts: agora().toISOString(),
        nivel,
        msg,
        ...contexto,
        ...campos,
      }),
    );
  return {
    info: (msg: string, campos?: Campos) => registar("info", msg, campos),
    aviso: (msg: string, campos?: Campos) => registar("aviso", msg, campos),
    erro: (msg: string, campos?: Campos) => registar("erro", msg, campos),
    // Um registo filho junta campos a todas as linhas (o id do pedido).
    filho: (mais: Campos) =>
      criarRegisto(escrever, agora, { ...contexto, ...mais }),
  };
}

export function percentil(valores: number[], p: number): number {
  const v = [...valores].sort((a, b) => a - b);
  return v[Math.max(0, Math.ceil((p / 100) * v.length) - 1)] ?? 0;
}

if (import.meta.main) {
  const relogio = () => new Date("2026-12-15T10:00:00Z");
  const registo = criarRegisto(console.log, relogio, { servico: "biblioteca" });

  // Seis pedidos simulados: caminho, estado HTTP e duração em milissegundos.
  const pedidos: [string, number, number][] = [
    ["/livros", 200, 12],
    ["/livros/L03", 200, 9],
    ["/emprestimos", 201, 35],
    ["/emprestimos", 409, 18],
    ["/leitores/7/multas", 200, 22],
    ["/emprestimos/P04/renovacao", 500, 410],
  ];
  const porEstado = new Map<number, number>();
  for (const [i, [caminho, estado, ms]] of pedidos.entries()) {
    const doPedido = registo.filho({ pedidoId: `p${i + 1}` });
    const campos = { caminho, estado, ms };
    if (estado >= 500) doPedido.erro("pedido falhou", campos);
    else if (estado >= 400) doPedido.aviso("pedido recusado", campos);
    else doPedido.info("pedido", campos);
    porEstado.set(estado, (porEstado.get(estado) ?? 0) + 1);
  }
  const duracoes = pedidos.map(([, , ms]) => ms);
  const contagem = [...porEstado].map(([e, n]) => `${e}: ${n}`).join(", ");
  console.log(`Pedidos por estado: ${contagem}`);
  const [p50, p95] = [percentil(duracoes, 50), percentil(duracoes, 95)];
  console.log(`Latência: p50 ${p50} ms, p95 ${p95} ms`);
}
