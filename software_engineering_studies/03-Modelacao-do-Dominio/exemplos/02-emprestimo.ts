// Módulo 03 · Exemplo 02: o estado de um empréstimo como união discriminada
// Executar: bun run 03-Modelacao-do-Dominio/exemplos/02-emprestimo.ts
import { diasDeAtraso } from "../../00-Introducao/exemplos/02-atraso.ts";
import {
  carregarBiblioteca,
  type Emprestimo as EmprestimoDados,
} from "../../00-Introducao/exemplos/biblioteca.ts";

interface Comum {
  id: string;
  leitorId: number;
  dataEmprestimo: string;
}

// Cada estado tem só os campos que fazem sentido nesse estado.
export interface EmprestimoAtivo extends Comum {
  estado: "ativo";
  dataLimite: string;
  renovacoes: 0 | 1;
}

export interface EmprestimoDevolvido extends Comum {
  estado: "devolvido";
  dataLimite: string;
  dataDevolucao: string;
}

export type Emprestimo = EmprestimoAtivo | EmprestimoDevolvido;

// Converte os dados soltos do módulo 00 no modelo, recusando o que é ilegal.
export function paraModelo(d: EmprestimoDados): Emprestimo {
  const comum = {
    id: d.id,
    leitorId: d.leitorId,
    dataEmprestimo: d.dataEmprestimo,
  };
  if (d.dataDevolucao !== null) {
    if (d.dataDevolucao < d.dataEmprestimo) {
      throw new Error(`${d.id}: devolvido antes de ser emprestado`);
    }
    return {
      ...comum,
      estado: "devolvido",
      dataLimite: d.dataLimite,
      dataDevolucao: d.dataDevolucao,
    };
  }
  if (d.renovacoes !== 0 && d.renovacoes !== 1) {
    throw new Error(`${d.id}: não pode ter ${d.renovacoes} renovações`);
  }
  return {
    ...comum,
    estado: "ativo",
    dataLimite: d.dataLimite,
    renovacoes: d.renovacoes,
  };
}

function impossivel(x: never): never {
  throw new Error(`estado inesperado: ${JSON.stringify(x)}`);
}

export function situacao(e: Emprestimo, hoje: string): string {
  switch (e.estado) {
    case "ativo": {
      const atraso = diasDeAtraso(e.dataLimite, hoje);
      return atraso > 0
        ? `ativo, ${atraso} dias de atraso`
        : `ativo, até ${e.dataLimite}`;
    }
    case "devolvido":
      return `devolvido a ${e.dataDevolucao}`;
    default:
      return impossivel(e);
  }
}

if (import.meta.main) {
  const b = carregarBiblioteca();
  for (const d of b.emprestimos) {
    const e = paraModelo(d);
    console.log(`${e.id} ${situacao(e, b.dataDeReferencia)}`);
  }
  const estragado = { ...b.emprestimos[3]!, renovacoes: 7 };
  try {
    paraModelo(estragado);
  } catch (erro) {
    console.log(`Recusado: ${(erro as Error).message}`);
  }
}
