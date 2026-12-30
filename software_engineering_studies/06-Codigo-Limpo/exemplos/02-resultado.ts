// Módulo 06 · Exemplo 02: erros como valores, com um tipo Resultado
// Executar: bun run 06-Codigo-Limpo/exemplos/02-resultado.ts
import {
  type Biblioteca,
  type Leitor,
  carregarBiblioteca,
  REGRAS,
} from "../../00-Introducao/exemplos/biblioteca.ts";
import { dividaCent, formatarCent } from "./01-depois.ts";

export type Resultado<T, E> = { ok: true; valor: T } | { ok: false; erro: E };

export type Recusa =
  | { motivo: "emprestimo_em_atraso"; emprestimoId: string }
  | { motivo: "multas_por_pagar"; dividaCent: number }
  | { motivo: "limite_atingido"; limite: number };

export interface Situacao {
  leitor: Leitor;
  ativos: number;
  dividaCent: number;
  emAtraso: string[];
}

export function podeRequisitar(s: Situacao): Resultado<Leitor, Recusa> {
  const [atrasado] = s.emAtraso;
  if (atrasado !== undefined) {
    return {
      ok: false,
      erro: { motivo: "emprestimo_em_atraso", emprestimoId: atrasado },
    };
  }
  if (s.dividaCent >= REGRAS.bloqueioMultasCent) {
    return {
      ok: false,
      erro: { motivo: "multas_por_pagar", dividaCent: s.dividaCent },
    };
  }
  const limite = REGRAS.limiteDeEmprestimos[s.leitor.tipo];
  if (s.ativos >= limite) {
    return { ok: false, erro: { motivo: "limite_atingido", limite } };
  }
  return { ok: true, valor: s.leitor };
}

export function explicar(recusa: Recusa): string {
  switch (recusa.motivo) {
    case "emprestimo_em_atraso":
      return `o empréstimo ${recusa.emprestimoId} está em atraso`;
    case "multas_por_pagar":
      return `tem ${formatarCent(recusa.dividaCent)} de multas por pagar`;
    case "limite_atingido":
      return `já tem ${recusa.limite} empréstimos ativos`;
    default: {
      // Um motivo novo esquecido neste switch faz o bun check falhar.
      const impossivel: never = recusa;
      return impossivel;
    }
  }
}

// O empréstimo em curso de quem está em atraso ainda não é multa por pagar.
function situacao(b: Biblioteca, leitor: Leitor, hoje: string): Situacao {
  const ativos = b.emprestimos.filter(
    (e) => e.leitorId === leitor.id && e.dataDevolucao === null,
  );
  const emAtraso = ativos.filter((e) => e.dataLimite < hoje).map((e) => e.id);
  const devolvidos = {
    ...b,
    emprestimos: b.emprestimos.filter((e) => e.dataDevolucao !== null),
  };
  return {
    leitor,
    ativos: ativos.length,
    dividaCent: dividaCent(devolvidos, leitor, hoje),
    emAtraso,
  };
}

if (import.meta.main) {
  const b = carregarBiblioteca();
  for (const id of [1, 3, 5, 7]) {
    const leitor = b.leitores.find((l) => l.id === id);
    if (leitor === undefined) continue;
    const resultado = podeRequisitar(situacao(b, leitor, b.dataDeReferencia));
    const texto = resultado.ok ? "pode requisitar" : explicar(resultado.erro);
    console.log(`${leitor.nome}: ${texto}`);
  }
}
