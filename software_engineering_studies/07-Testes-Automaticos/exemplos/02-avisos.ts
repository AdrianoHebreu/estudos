// Módulo 07 · Exemplo 02: um serviço com dependências, para testar com dobles
// Executar os testes: bun test 07-Testes-Automaticos/exemplos
import type {
  Emprestimo,
  Leitor,
} from "../../00-Introducao/exemplos/biblioteca.ts";

export interface RepositorioDeEmprestimos {
  ativos(): Emprestimo[];
}

export interface Catalogo {
  tituloDoExemplar(exemplarId: string): string;
}

export interface Correio {
  enviar(para: string, assunto: string): void;
}

export interface Registo {
  aviso(mensagem: string): void;
}

export interface Dependencias {
  repositorio: RepositorioDeEmprestimos;
  catalogo: Catalogo;
  correio: Correio;
  registo: Registo;
  leitores: Leitor[];
}

// Avisa por email quem tem empréstimos em atraso; devolve quantos enviou.
export function avisarAtrasados(deps: Dependencias, hoje: string): number {
  let enviados = 0;
  for (const emprestimo of deps.repositorio.ativos()) {
    if (emprestimo.dataLimite >= hoje) continue;
    const leitor = deps.leitores.find((l) => l.id === emprestimo.leitorId);
    if (leitor === undefined || leitor.email === null) {
      deps.registo.aviso(`sem email para avisar do ${emprestimo.id}`);
      continue;
    }
    const titulo = deps.catalogo.tituloDoExemplar(emprestimo.exemplarId);
    deps.correio.enviar(leitor.email, `Atraso: ${titulo}`);
    enviados += 1;
  }
  return enviados;
}
