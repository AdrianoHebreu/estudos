// Módulo 13 · Exemplo 07: SLI, SLO e orçamento de erro
// Executar: bun run 13-Seguranca-Fiabilidade-e-Operacao/exemplos/07-slo.ts
// Testes: bun test 13-Seguranca-Fiabilidade-e-Operacao/exemplos/07-slo.test.ts
export interface Janela {
  total: number; // pedidos válidos na janela (por exemplo, 28 dias)
  bons: number; // os que cumpriram o critério do SLI
}

export interface Avaliacao {
  sli: number; // a parte dos pedidos bons
  orcamento: number; // quantos pedidos maus o SLO permite
  gastos: number;
  restante: number; // em parte do orçamento: 1 = intacto, 0 = esgotado
}

export function avaliar(janela: Janela, objetivo: number): Avaliacao {
  const orcamento = Math.round(janela.total * (1 - objetivo));
  const gastos = janela.total - janela.bons;
  return {
    sli: janela.bons / janela.total,
    orcamento,
    gastos,
    restante: orcamento === 0 ? 0 : (orcamento - gastos) / orcamento,
  };
}

if (import.meta.main) {
  const pct = (x: number, casas = 2) =>
    `${(x * 100).toFixed(casas).replace(".", ",")} %`;
  // 28 dias de pedidos à API da Biblioteca.
  const slos = [
    {
      nome: "Disponibilidade (sem erro 5xx)",
      janela: { total: 84000, bons: 83790 },
      objetivo: 0.995,
    },
    {
      nome: "Latência (até 300 ms)",
      janela: { total: 84000, bons: 83020 },
      objetivo: 0.99,
    },
  ];
  for (const { nome, janela, objetivo } of slos) {
    const a = avaliar(janela, objetivo);
    console.log(`${nome}: SLI ${pct(a.sli)}, SLO ${pct(objetivo, 1)}`);
    const resta = pct(a.restante, 0);
    console.log(
      `  orçamento ${a.orcamento}, gastos ${a.gastos}, resta ${resta}`,
    );
    if (a.restante <= 0) {
      console.log("  orçamento esgotado: congelar lançamentos");
    }
  }
}
