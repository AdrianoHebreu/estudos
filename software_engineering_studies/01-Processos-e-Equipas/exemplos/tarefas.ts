// Módulo 01 · Dados: as tarefas do quadro da equipa da Biblioteca
// Usar: import { TAREFAS, SPRINTS } from "./tarefas.ts";

export interface Tarefa {
  id: string;
  titulo: string;
  pontos: number;
  sprint: number | null;
  criada: string;
  iniciada: string | null;
  concluida: string | null;
}

// Sprints de duas semanas (de segunda a sexta da semana seguinte).
export const SPRINTS = [
  { numero: 1, inicio: "2026-10-19", fim: "2026-10-30" },
  { numero: 2, inicio: "2026-11-02", fim: "2026-11-13" },
  { numero: 3, inicio: "2026-11-16", fim: "2026-11-27" },
  { numero: 4, inicio: "2026-11-30", fim: "2026-12-11" },
] as const;

// As datas são de 2026 e escrevem-se aqui só com o mês e o dia.
function t(
  id: string,
  titulo: string,
  pontos: number,
  sprint: number | null,
  criada: string,
  iniciada?: string,
  concluida?: string,
): Tarefa {
  const ano = (md?: string) => (md === undefined ? null : `2026-${md}`);
  return {
    id,
    titulo,
    pontos,
    sprint,
    criada: `2026-${criada}`,
    iniciada: ano(iniciada),
    concluida: ano(concluida),
  };
}

// prettier-ignore
export const TAREFAS: readonly Tarefa[] = [
  t("T01", "Listar o catálogo", 3, 1, "10-12", "10-19", "10-22"),
  t("T02", "Registar leitores", 5, 1, "10-12", "10-19", "10-27"),
  t("T03", "Requisitar um exemplar", 8, 1, "10-12", "10-21", "10-30"),
  t("T04", "Devolver um exemplar", 2, 1, "10-14", "10-26", "10-29"),
  t("T05", "Calcular a multa", 5, 2, "10-14", "11-02", "11-06"),
  t("T06", "Bloquear leitores", 3, 2, "10-14", "11-03", "11-10"),
  t("T07", "Renovar um empréstimo", 5, 2, "10-20", "11-05", "11-12"),
  t("T08", "Pesquisar por autor", 8, 2, "10-20", "11-04", "11-13"),
  t("T09", "Reservar um livro", 8, 3, "10-20", "11-16", "11-26"),
  t("T10", "Avisar por email", 5, 3, "11-02", "11-18", "11-25"),
  t("T11", "Pagar multas", 2, 3, "11-02", "11-23", "11-27"),
  t("T12", "Fila de reservas", 5, 4, "11-09", "11-30", "12-04"),
  t("T13", "Exemplares em reparação", 3, 4, "11-09", "12-01", "12-03"),
  t("T14", "Relatório mensal", 8, 4, "11-16", "12-01", "12-11"),
  t("T15", "Exportar os dados de um leitor", 3, 4, "11-16", "12-07", "12-10"),
  t("T16", "Renovar pelo site", 1, 4, "11-23", "12-09", "12-11"),
  t("T17", "Leitores infantis com tutor", 5, 5, "11-23", "12-14"),
  t("T18", "Estatísticas por género", 3, null, "12-01"),
  t("T19", "Ligação ao catálogo nacional", 13, null, "12-01"),
  t("T20", "Aplicação móvel", 21, null, "12-02"),
  t("T21", "Pagar multas por telemóvel", 8, null, "12-02"),
  t("T22", "Histórico do leitor", 5, null, "12-03"),
  t("T23", "Acessibilidade do site", 5, null, "12-03"),
];
