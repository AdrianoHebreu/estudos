// Módulo 00 · Tipos, regras e dados da Biblioteca (partilhado pelos outros módulos)
// Usar: import { carregarBiblioteca, REGRAS } from "../../00-Introducao/exemplos/biblioteca.ts";
import dados from "../dados/biblioteca.json";

export type TipoDeLeitor = "adulto" | "estudante" | "infantil";
export type EstadoDoExemplar =
  "disponivel" | "emprestado" | "reservado" | "em_reparacao";

export interface Leitor {
  id: number;
  nome: string;
  tipo: TipoDeLeitor;
  email: string | null;
}

export interface Livro {
  id: string;
  titulo: string;
  autor: string;
  ano: number;
  genero: string;
}

export interface Exemplar {
  id: string;
  livroId: string;
  estado: EstadoDoExemplar;
}

export interface Emprestimo {
  id: string;
  exemplarId: string;
  leitorId: number;
  dataEmprestimo: string;
  dataLimite: string;
  dataDevolucao: string | null;
  renovacoes: number;
}

export interface Reserva {
  id: string;
  livroId: string;
  leitorId: number;
  data: string;
}

export interface Pagamento {
  id: string;
  leitorId: number;
  valorCent: number;
  data: string;
}

export interface Biblioteca {
  dataDeReferencia: string;
  leitores: Leitor[];
  livros: Livro[];
  exemplares: Exemplar[];
  emprestimos: Emprestimo[];
  reservas: Reserva[];
  pagamentos: Pagamento[];
}

// As regras de negócio do curso (módulo 00, secção «As regras da Biblioteca»).
export const REGRAS = {
  prazoDias: 14,
  limiteDeEmprestimos: { adulto: 5, estudante: 8, infantil: 3 },
  maxRenovacoes: 1,
  multaPorDiaCent: { adulto: 20, estudante: 20, infantil: 10 },
  multaMaximaCent: 500,
  bloqueioMultasCent: 200,
  diasDeReservaGuardada: 3,
} as const;

export function carregarBiblioteca(): Biblioteca {
  // structuredClone: cada chamada devolve uma cópia, para os exemplos não se afetarem.
  return structuredClone(dados) as Biblioteca;
}
