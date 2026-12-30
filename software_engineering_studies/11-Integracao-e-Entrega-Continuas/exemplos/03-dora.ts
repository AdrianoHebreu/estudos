// Módulo 11 · Exemplo 03: as métricas DORA a partir das implantações
// Executar: bun run 11-Integracao-e-Entrega-Continuas/exemplos/03-dora.ts
export interface Implantacao {
  id: string;
  em: string; // quando chegou a produção (UTC)
  primeiroCommit: string; // o commit mais antigo que esta implantação levou
  falhou: boolean; // precisou de intervenção imediata (recuo ou correção)
  recuperadaEm: string | null; // quando o serviço voltou ao normal
  naoPlaneada: boolean; // feita por causa de um incidente em produção
}

const HORA = 60 * 60 * 1000;

function horasEntre(inicio: string, fim: string): number {
  return (Date.parse(fim) - Date.parse(inicio)) / HORA;
}

function mediana(valores: number[]): number {
  const v = [...valores].sort((a, b) => a - b);
  const meio = Math.floor(v.length / 2);
  if (v.length % 2 === 1) return v[meio] ?? 0;
  return ((v[meio - 1] ?? 0) + (v[meio] ?? 0)) / 2;
}

export function metricasDora(lista: Implantacao[], semanas: number) {
  const falhadas = lista.filter((i) => i.falhou);
  const recuperacoes = falhadas
    .filter((i) => i.recuperadaEm !== null)
    .map((i) => horasEntre(i.em, i.recuperadaEm ?? i.em) * 60);
  return {
    frequenciaPorSemana: lista.length / semanas,
    leadTimeHoras: mediana(
      lista.map((i) => horasEntre(i.primeiroCommit, i.em)),
    ),
    recuperacaoMinutos: mediana(recuperacoes),
    taxaDeFalhas: falhadas.length / lista.length,
    taxaDeRetrabalho: lista.filter((i) => i.naoPlaneada).length / lista.length,
  };
}

// Uma implantação; `recuperadaEm` só nas que falharam.
function imp(
  id: string,
  em: string,
  primeiroCommit: string,
  recuperadaEm: string | null = null,
  naoPlaneada = false,
): Implantacao {
  return {
    id,
    em,
    primeiroCommit,
    falhou: recuperadaEm !== null,
    recuperadaEm,
    naoPlaneada,
  };
}

// Duas semanas de implantações (de 30 de novembro a 13 de dezembro).
const quinzena: Implantacao[] = [
  imp("I01", "2026-11-30T10:00Z", "2026-11-29T15:00Z"),
  imp("I02", "2026-12-01T11:00Z", "2026-12-01T08:00Z"),
  imp("I03", "2026-12-02T16:00Z", "2026-12-01T16:00Z", "2026-12-02T16:30Z"),
  imp("I04", "2026-12-03T09:00Z", "2026-12-02T17:00Z"),
  imp("I05", "2026-12-04T15:00Z", "2026-12-04T10:00Z"),
  imp("I06", "2026-12-07T10:00Z", "2026-12-04T18:00Z"),
  imp("I07", "2026-12-08T14:00Z", "2026-12-08T09:00Z", "2026-12-08T15:30Z"),
  imp("I08", "2026-12-08T15:20Z", "2026-12-08T14:50Z", null, true),
  imp("I09", "2026-12-10T11:00Z", "2026-12-09T11:00Z"),
  imp("I10", "2026-12-11T17:00Z", "2026-12-11T12:00Z"),
];

if (import.meta.main) {
  const m = metricasDora(quinzena, 2);
  const pct = (x: number) => `${Math.round(x * 100)} %`;
  const h = m.leadTimeHoras.toFixed(1).replace(".", ",");
  const f = m.frequenciaPorSemana;
  console.log(`Frequência de implantação: ${f} por semana`);
  console.log(`Lead time de alteração (mediana): ${h} h`);
  console.log(
    `Recuperação de implantação falhada: ${m.recuperacaoMinutos} min`,
  );
  console.log(`Taxa de falhas das alterações: ${pct(m.taxaDeFalhas)}`);
  console.log(`Taxa de retrabalho: ${pct(m.taxaDeRetrabalho)}`);
}
