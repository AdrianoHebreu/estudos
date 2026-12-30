// Módulo 07 · Exemplo 02: dummy, stub, spy, mock e fake com o bun:test
// Executar: bun test 07-Testes-Automaticos/exemplos
import { beforeEach, describe, expect, mock, spyOn, test } from "bun:test";
import {
  carregarBiblioteca,
  type Emprestimo,
} from "../../00-Introducao/exemplos/biblioteca.ts";
import {
  avisarAtrasados,
  type Catalogo,
  type Registo,
  type RepositorioDeEmprestimos,
} from "./02-avisos.ts";

// Fake: funciona de verdade, mas guarda tudo em memória.
class RepositorioEmMemoria implements RepositorioDeEmprestimos {
  #emprestimos: Emprestimo[] = [];

  guardar(emprestimo: Emprestimo): void {
    this.#emprestimos.push(emprestimo);
  }

  ativos(): Emprestimo[] {
    return this.#emprestimos.filter((e) => e.dataDevolucao === null);
  }
}

// Stub: devolve sempre a mesma resposta, preparada pelo teste.
const catalogo: Catalogo = { tituloDoExemplar: () => "Os Lusíadas" };

// Dummy: só preenche um parâmetro que o teste não usa.
const registoQueNaoInteressa: Registo = { aviso: () => {} };

const { leitores, emprestimos } = carregarBiblioteca();
let repositorio: RepositorioEmMemoria;

beforeEach(() => {
  repositorio = new RepositorioEmMemoria();
  for (const emprestimo of emprestimos) repositorio.guardar(emprestimo);
});

describe("avisarAtrasados", () => {
  test("em 2026-12-15 avisa só a Eva, do P04", () => {
    // Preparar: o correio é uma função mock, que regista as chamadas.
    const correio = { enviar: mock((_para: string, _assunto: string) => {}) };
    const deps = {
      repositorio,
      catalogo,
      correio,
      registo: registoQueNaoInteressa,
      leitores,
    };

    // Agir
    const enviados = avisarAtrasados(deps, "2026-12-15");

    // Verificar
    expect(enviados).toBe(1);
    expect(correio.enviar).toHaveBeenCalledTimes(1);
    expect(correio.enviar).toHaveBeenCalledWith(
      "eva.rodrigues@exemplo.pt",
      "Atraso: Os Lusíadas",
    );
  });

  test("no dia seguinte entra também o P06, do Filipe", () => {
    const correio = { enviar: mock((_para: string, _assunto: string) => {}) };
    const deps = {
      repositorio,
      catalogo,
      correio,
      registo: registoQueNaoInteressa,
      leitores,
    };

    avisarAtrasados(deps, "2026-12-16");

    const destinatarios = correio.enviar.mock.calls.map(([para]) => para);
    expect(destinatarios).toEqual([
      "eva.rodrigues@exemplo.pt",
      "filipe.sousa@exemplo.pt",
    ]);
  });

  test("sem email, regista um aviso em vez de enviar", () => {
    repositorio.guardar({
      id: "P11",
      exemplarId: "E15",
      leitorId: 4,
      dataEmprestimo: "2026-11-20",
      dataLimite: "2026-12-04",
      dataDevolucao: null,
      renovacoes: 0,
    });
    // Spy: espia um objeto verdadeiro e lembra-se de como foi chamado.
    const registo: Registo = { aviso: () => {} };
    const espiao = spyOn(registo, "aviso");
    const correio = { enviar: () => {} };

    avisarAtrasados(
      { repositorio, catalogo, correio, registo, leitores },
      "2026-12-15",
    );

    expect(espiao).toHaveBeenCalledWith("sem email para avisar do P11");
  });
});
