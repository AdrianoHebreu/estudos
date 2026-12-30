// Módulo 00 · Exemplo 02: a primeira regra de negócio, os dias de atraso
// Executar os testes: bun test 00-Introducao/exemplos
const MS_POR_DIA = 24 * 60 * 60 * 1000;

// Converte "2026-12-15" num número de dias, sem horas nem fusos horários.
function diaUTC(data: string): number {
  return Date.parse(`${data}T00:00:00Z`) / MS_POR_DIA;
}

export function diasDeAtraso(dataLimite: string, dataFim: string): number {
  return Math.max(0, diaUTC(dataFim) - diaUTC(dataLimite));
}
