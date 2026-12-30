// Módulo 14 · Projeto Biblioteca: as portas que o núcleo pede ao exterior
// Implementadas pelos adaptadores: os dois repositórios e o registo
import type {
  Emprestimo,
  Exemplar,
  Leitor,
  Livro,
  Pagamento,
  Reserva,
} from "../../../00-Introducao/exemplos/biblioteca.ts";

export type PrefixoDeId = "P" | "R";

// Todas as leituras devolvem cópias: mudar um objeto lido não muda nada
// até alguém o guardar.
export interface Repositorio {
  leitor(id: number): Leitor | undefined;
  livros(): Livro[];
  livro(id: string): Livro | undefined;
  exemplares(livroId: string): Exemplar[];
  exemplar(id: string): Exemplar | undefined;
  emprestimos(leitorId?: number): Emprestimo[];
  emprestimo(id: string): Emprestimo | undefined;
  reservas(livroId?: string): Reserva[]; // por ordem de data
  pagamentos(leitorId: number): Pagamento[];
  guardarExemplar(e: Exemplar): void;
  guardarEmprestimo(e: Emprestimo): void; // cria ou substitui
  guardarReserva(r: Reserva): void;
  apagarReserva(id: string): void;
  // P11, P12... para empréstimos; R04... para reservas. Nunca repete.
  proximoId(prefixo: PrefixoDeId): string;
  // Ou todas as escritas de f ficam feitas, ou nenhuma.
  emTransacao<T>(f: () => T): T;
}

// A data de hoje, em texto ISO; nos testes, um dia escolhido.
export type Relogio = () => string;

export type Campos = Record<string, string | number | boolean | null>;
export interface Registo {
  info(msg: string, campos?: Campos): void;
  aviso(msg: string, campos?: Campos): void;
}
