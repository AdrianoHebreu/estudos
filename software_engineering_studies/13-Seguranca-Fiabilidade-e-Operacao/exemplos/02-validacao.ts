// Módulo 13 · Exemplo 02: validar a entrada na fronteira e escapar a saída
// Executar: bun run 13-Seguranca-Fiabilidade-e-Operacao/exemplos/02-validacao.ts
// Testes: bun test 13-Seguranca-Fiabilidade-e-Operacao/exemplos/02-validacao.test.ts
export interface PedidoDeRequisicao {
  leitorId: number;
  exemplarId: string;
}

export type Validacao<T> =
  { ok: true; valor: T } | { ok: false; erros: string[] };

const CAMPOS = ["leitorId", "exemplarId"];

// Lista do que é permitido (allowlist), em vez de procurar o que é perigoso.
export function validarRequisicao(
  corpo: unknown,
): Validacao<PedidoDeRequisicao> {
  if (typeof corpo !== "object" || corpo === null || Array.isArray(corpo)) {
    return { ok: false, erros: ["o corpo tem de ser um objeto JSON"] };
  }
  const dados = corpo as Record<string, unknown>;
  const erros = Object.keys(dados)
    .filter((c) => !CAMPOS.includes(c))
    .map((c) => `campo desconhecido: ${c}`);
  const { leitorId, exemplarId } = dados;
  if (!Number.isSafeInteger(leitorId) || (leitorId as number) <= 0) {
    erros.push("leitorId tem de ser um inteiro positivo");
  }
  if (typeof exemplarId !== "string" || !/^E\d{2,4}$/.test(exemplarId)) {
    erros.push("exemplarId tem de ter a forma E01");
  }
  if (erros.length > 0) return { ok: false, erros };
  return {
    ok: true,
    valor: { leitorId: leitorId as number, exemplarId: exemplarId as string },
  };
}

// Na saída, o texto vindo de utilizadores é escapado para o contexto (HTML).
export function comentarioEmHtml(autor: string, texto: string): string {
  return `<p><b>${Bun.escapeHTML(autor)}</b>: ${Bun.escapeHTML(texto)}</p>`;
}

function mostrar(r: Validacao<PedidoDeRequisicao>): void {
  if (r.ok) {
    console.log(`Aceite: ${JSON.stringify(r.valor)}`);
  } else {
    console.log("Recusado:");
    for (const erro of r.erros) console.log(`- ${erro}`);
  }
}

if (import.meta.main) {
  mostrar(validarRequisicao({ leitorId: 3, exemplarId: "E13" }));
  mostrar(validarRequisicao({ leitorId: "3 OR 1=1", admin: true }));
  console.log(comentarioEmHtml("Bruno", "<script>roubar()</script> Ótimo!"));
}
