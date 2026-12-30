### Exercício 29

Uma linha da tabela por caso, com os valores no nome, e um teste à parte para a regra que interessa contar em palavras. As datas ISO comparam-se como texto porque têm sempre o mesmo comprimento e vão do ano para o dia.

    import { describe, expect, test } from "bun:test";
    import { estadoDoPrazo } from "./exercicio-29.ts";

    describe("estadoDoPrazo", () => {
      test.each([
        ["2026-12-24", "2026-12-15", "no prazo"],
        ["2026-12-15", "2026-12-15", "último dia"],
        ["2026-12-08", "2026-12-15", "em atraso"],
        ["2027-01-07", "2026-12-31", "no prazo"],
        ["2026-12-31", "2027-01-01", "em atraso"],
        ["2026-11-30", "2026-12-01", "em atraso"],
      ] as const)("data-limite %s, hoje %s: %s", (dataLimite, hoje, esperado) => {
        expect(estadoDoPrazo(dataLimite, hoje)).toBe(esperado);
      });

      test("o P06 da Biblioteca acaba hoje e ainda não está em atraso", () => {
        // Preparar
        const p06 = { dataLimite: "2026-12-15" };
        const hoje = "2026-12-15";

        // Agir
        const estado = estadoDoPrazo(p06.dataLimite, hoje);

        // Verificar
        expect(estado).toBe("último dia");
      });
    });

Executa com bun test exercicio-29.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-29.test.ts:
    (pass) estadoDoPrazo > data-limite 2026-12-24, hoje 2026-12-15: no prazo [0.06ms]
    (pass) estadoDoPrazo > data-limite 2026-12-15, hoje 2026-12-15: último dia
    (pass) estadoDoPrazo > data-limite 2026-12-08, hoje 2026-12-15: em atraso
    (pass) estadoDoPrazo > data-limite 2027-01-07, hoje 2026-12-31: no prazo
    (pass) estadoDoPrazo > data-limite 2026-12-31, hoje 2027-01-01: em atraso
    (pass) estadoDoPrazo > data-limite 2026-11-30, hoje 2026-12-01: em atraso
    (pass) estadoDoPrazo > o P06 da Biblioteca acaba hoje e ainda não está em atraso [0.03ms]

     7 pass
     0 fail
     7 expect() calls
    Ran 7 tests across 1 file. [17.00ms]

**Critérios:** os três estados aparecem; há pelo menos um caso a atravessar o mês e outro a atravessar o ano; os nomes gerados mostram os valores; o teste de regra tem as três partes separadas.

### Exercício 30

A fila ordena-se com `toSorted`, que devolve uma lista nova e não muda a que o stub devolveu. Os dois stubs são funções simples; as duas funções com efeitos são `mock()`, para o teste poder ver as chamadas. O `satisfies Dependencias` confirma que o objeto tem a forma certa sem perder os tipos dos mocks.

    // Exercício 30: avisar o primeiro da fila quando um livro reservado volta
    export interface Reserva {
      id: string;
      livroId: string;
      leitorId: number;
      data: string;
    }

    export interface Leitor {
      id: number;
      nome: string;
      email: string | null;
    }

    export interface Dependencias {
      reservasDoLivro(livroId: string): Reserva[];
      leitor(id: number): Leitor | undefined;
      enviar(para: string, assunto: string): void;
      aviso(mensagem: string): void;
    }

    // Devolve o id da reserva avisada, ou null se não há reservas.
    export function avisarReservaDisponivel(
      livroId: string,
      deps: Dependencias,
    ): string | null {
      const fila = deps
        .reservasDoLivro(livroId)
        .toSorted((a, b) => a.data.localeCompare(b.data));
      const primeira = fila[0];
      if (primeira === undefined) return null;
      const leitor = deps.leitor(primeira.leitorId);
      if (leitor === undefined || leitor.email === null) {
        deps.aviso(`reserva ${primeira.id}: leitor sem email, avisar no balcão`);
      } else {
        deps.enviar(leitor.email, `O livro ${livroId} está à sua espera`);
      }
      return primeira.id;
    }

Os testes, em `exercicio-30.test.ts`:

    import { describe, expect, mock, test } from "bun:test";
    import {
      avisarReservaDisponivel,
      type Dependencias,
      type Leitor,
      type Reserva,
    } from "./exercicio-30.ts";

    const leitores: Leitor[] = [
      { id: 1, nome: "Ana Ferreira", email: "ana.ferreira@exemplo.pt" },
      { id: 3, nome: "Carla Mendes", email: "carla.mendes@exemplo.pt" },
      { id: 4, nome: "Diogo Martins", email: null },
    ];

    // A fila do L03 chega fora de ordem, de propósito.
    const reservasL03: Reserva[] = [
      { id: "R03", livroId: "L03", leitorId: 1, data: "2026-12-11" },
      { id: "R01", livroId: "L03", leitorId: 3, data: "2026-12-03" },
    ];

    function criarDependencias(reservas: Reserva[]) {
      return {
        reservasDoLivro: () => reservas, // stub
        leitor: (id: number) => leitores.find((l) => l.id === id), // stub
        enviar: mock((_para: string, _assunto: string) => {}), // mock
        aviso: mock((_mensagem: string) => {}), // spy do registo
      } satisfies Dependencias;
    }

    describe("avisarReservaDisponivel", () => {
      test("avisa a Carla, a primeira da fila por data", () => {
        const deps = criarDependencias(reservasL03);

        const avisada = avisarReservaDisponivel("L03", deps);

        expect(avisada).toBe("R01");
        expect(deps.enviar).toHaveBeenCalledTimes(1);
        expect(deps.enviar).toHaveBeenCalledWith(
          "carla.mendes@exemplo.pt",
          "O livro L03 está à sua espera",
        );
      });

      test("sem reservas não envia nada", () => {
        const deps = criarDependencias([]);

        expect(avisarReservaDisponivel("L01", deps)).toBeNull();
        expect(deps.enviar).not.toHaveBeenCalled();
        expect(deps.aviso).not.toHaveBeenCalled();
      });

      test("se o primeiro não tem email, pede o aviso no balcão", () => {
        const deps = criarDependencias([
          { id: "R09", livroId: "L10", leitorId: 4, data: "2026-12-14" },
        ]);

        avisarReservaDisponivel("L10", deps);

        expect(deps.enviar).not.toHaveBeenCalled();
        expect(deps.aviso.mock.calls).toEqual([
          ["reserva R09: leitor sem email, avisar no balcão"],
        ]);
      });
    });

Executa com bun test exercicio-30.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-30.test.ts:
    (pass) avisarReservaDisponivel > avisa a Carla, a primeira da fila por data [1.36ms]
    (pass) avisarReservaDisponivel > sem reservas não envia nada [0.08ms]
    (pass) avisarReservaDisponivel > se o primeiro não tem email, pede o aviso no balcão [0.10ms]

     3 pass
     0 fail
     8 expect() calls
    Ran 3 tests across 1 file. [20.00ms]

**Critérios:** é a Carla (R01, a reserva mais antiga) que recebe o email, mesmo com a fila fora de ordem; sem reservas, nenhum dos dois mocks é chamado (`not.toHaveBeenCalled`); o leitor sem email dá uma linha no registo e nenhum email; cada teste cria os seus duplos, sem estado partilhado.

### Exercício 31

A versão antiga só se testa mexendo no relógio do sistema, e o terceiro teste mostra o defeito: às 00:30 de 15 de julho em Lisboa ainda é dia 14 em UTC, e o P20, que acaba nesse dia, não aparece. A versão nova recebe o relógio e conta o dia em Lisboa com `Intl.DateTimeFormat`; a localização `en-CA` escreve as datas como AAAA-MM-DD.

    // Exercício 31: o mesmo cálculo, com o relógio injetado e o dia de Lisboa
    import type { Emprestimo } from "./exercicio-31-antigo.ts";

    export type Relogio = () => Date;

    // en-CA escreve as datas como AAAA-MM-DD.
    const DIA_EM_LISBOA = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Lisbon",
    });

    export function diaEmLisboa(instante: Date): string {
      return DIA_EM_LISBOA.format(instante);
    }

    export function vencemNoDia(
      emprestimos: Emprestimo[],
      relogio: Relogio,
    ): string[] {
      const hoje = diaEmLisboa(relogio());
      return emprestimos
        .filter((e) => e.dataDevolucao === null && e.dataLimite === hoje)
        .map((e) => e.id);
    }

Os testes, em `exercicio-31.test.ts` (a versão antiga está em `exercicio-31-antigo.ts`, com o tipo `Emprestimo`):

    import { afterEach, describe, expect, setSystemTime, test } from "bun:test";
    import { type Emprestimo, vencemHoje } from "./exercicio-31-antigo.ts";
    import { diaEmLisboa, vencemNoDia } from "./exercicio-31.ts";

    const ativos: Emprestimo[] = [
      { id: "P06", dataLimite: "2026-12-15", dataDevolucao: null },
      { id: "P10", dataLimite: "2026-12-16", dataDevolucao: null },
      { id: "P05", dataLimite: "2026-12-15", dataDevolucao: "2026-12-12" },
      { id: "P20", dataLimite: "2026-07-15", dataDevolucao: null },
    ];

    describe("vencemHoje, a versão antiga, com setSystemTime", () => {
      afterEach(() => {
        setSystemTime();
      });

      test("em 2026-12-15 vence o P06; o P05 já foi devolvido", () => {
        setSystemTime(new Date("2026-12-15T09:00:00Z"));
        expect(vencemHoje(ativos)).toEqual(["P06"]);
      });

      test("em 2026-12-16 vence o P10", () => {
        setSystemTime(new Date("2026-12-16T09:00:00Z"));
        expect(vencemHoje(ativos)).toEqual(["P10"]);
      });

      test("às 00:30 de 15 de julho em Lisboa, em UTC ainda é dia 14", () => {
        setSystemTime(new Date("2026-07-15T00:30:00+01:00"));
        expect(vencemHoje(ativos)).toEqual([]);
      });
    });

    describe("vencemNoDia, com o relógio injetado", () => {
      test("o teste escolhe o instante sem mexer no relógio do sistema", () => {
        const relogio = () => new Date("2026-12-15T09:00:00Z");
        expect(vencemNoDia(ativos, relogio)).toEqual(["P06"]);
      });

      test("conta o dia do calendário de Lisboa, também no verão", () => {
        const relogio = () => new Date("2026-07-15T00:30:00+01:00");
        expect(vencemNoDia(ativos, relogio)).toEqual(["P20"]);
      });

      test("diaEmLisboa dá o dia no formato AAAA-MM-DD", () => {
        expect(diaEmLisboa(new Date("2026-12-31T23:30:00Z"))).toBe("2026-12-31");
      });
    });

Executa com bun test exercicio-31.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-31.test.ts:
    (pass) vencemHoje, a versão antiga, com setSystemTime > em 2026-12-15 vence o P06; o P05 já foi devolvido [0.40ms]
    (pass) vencemHoje, a versão antiga, com setSystemTime > em 2026-12-16 vence o P10 [0.05ms]
    (pass) vencemHoje, a versão antiga, com setSystemTime > às 00:30 de 15 de julho em Lisboa, em UTC ainda é dia 14 [0.02ms]
    (pass) vencemNoDia, com o relógio injetado > o teste escolhe o instante sem mexer no relógio do sistema [0.13ms]
    (pass) vencemNoDia, com o relógio injetado > conta o dia do calendário de Lisboa, também no verão [0.03ms]
    (pass) vencemNoDia, com o relógio injetado > diaEmLisboa dá o dia no formato AAAA-MM-DD [0.02ms]

     6 pass
     0 fail
     6 expect() calls
    Ran 6 tests across 1 file. [23.00ms]

**Critérios:** os testes da versão antiga repõem o relógio no `afterEach`; há um teste que mostra o dia errado no verão; a versão nova não chama `new Date()` e os testes dela não usam `setSystemTime`; o dia é o do calendário de Lisboa.

### Exercício 32

O serviço não sabe onde os dados estão guardados: só conhece a interface. O fake implementa-a com dois `Map` e um contador, e o `beforeEach` cria um novo antes de cada teste, por isso a ordem dos testes não importa.

    // Exercício 32: um serviço de empréstimos que depende de um repositório
    export type Resultado<T> = { ok: true; valor: T } | { ok: false; erro: string };

    export interface Exemplar {
      id: string;
      estado: "disponivel" | "emprestado" | "reservado" | "em_reparacao";
    }

    export interface Emprestimo {
      id: string;
      exemplarId: string;
      leitorId: number;
      dataLimite: string;
      dataDevolucao: string | null;
    }

    export interface Repositorio {
      exemplar(id: string): Exemplar | undefined;
      emprestimo(id: string): Emprestimo | undefined;
      ativosDoLeitor(leitorId: number): Emprestimo[];
      guardar(registo: { exemplar?: Exemplar; emprestimo?: Emprestimo }): void;
      novoId(): string;
    }

    const MS_POR_DIA = 24 * 60 * 60 * 1000;
    const dia = (data: string) => Date.parse(`${data}T00:00:00Z`) / MS_POR_DIA;
    const somarDias = (data: string, dias: number) =>
      new Date((dia(data) + dias) * MS_POR_DIA).toISOString().slice(0, 10);

    export function requisitar(
      repo: Repositorio,
      pedido: { leitorId: number; exemplarId: string; limite: number },
      hoje: string,
    ): Resultado<Emprestimo> {
      const exemplar = repo.exemplar(pedido.exemplarId);
      if (exemplar === undefined)
        return { ok: false, erro: "exemplar inexistente" };
      if (exemplar.estado !== "disponivel") {
        return { ok: false, erro: `exemplar ${exemplar.estado}` };
      }
      if (repo.ativosDoLeitor(pedido.leitorId).length >= pedido.limite) {
        return { ok: false, erro: "limite de empréstimos atingido" };
      }
      const emprestimo: Emprestimo = {
        id: repo.novoId(),
        exemplarId: exemplar.id,
        leitorId: pedido.leitorId,
        dataLimite: somarDias(hoje, 14),
        dataDevolucao: null,
      };
      repo.guardar({ exemplar: { ...exemplar, estado: "emprestado" }, emprestimo });
      return { ok: true, valor: emprestimo };
    }

    export function devolver(
      repo: Repositorio,
      emprestimoId: string,
      hoje: string,
    ): Resultado<{ multaCent: number }> {
      const emprestimo = repo.emprestimo(emprestimoId);
      if (emprestimo === undefined || emprestimo.dataDevolucao !== null) {
        return { ok: false, erro: "não há empréstimo ativo com esse id" };
      }
      const atraso = Math.max(0, dia(hoje) - dia(emprestimo.dataLimite));
      repo.guardar({
        exemplar: { id: emprestimo.exemplarId, estado: "disponivel" },
        emprestimo: { ...emprestimo, dataDevolucao: hoje },
      });
      return { ok: true, valor: { multaCent: Math.min(atraso * 20, 500) } };
    }

Os testes, em `exercicio-32.test.ts`:

    import { beforeEach, describe, expect, test } from "bun:test";
    import {
      devolver,
      type Emprestimo,
      type Exemplar,
      type Repositorio,
      requisitar,
    } from "./exercicio-32.ts";

    // Fake: guarda tudo em dois Map, como faria uma base de dados.
    class RepositorioEmMemoria implements Repositorio {
      readonly exemplares = new Map<string, Exemplar>();
      readonly emprestimos = new Map<string, Emprestimo>();
      #contador = 10;

      exemplar(id: string) {
        return this.exemplares.get(id);
      }
      emprestimo(id: string) {
        return this.emprestimos.get(id);
      }
      ativosDoLeitor(leitorId: number) {
        return [...this.emprestimos.values()].filter(
          (e) => e.leitorId === leitorId && e.dataDevolucao === null,
        );
      }
      guardar(registo: { exemplar?: Exemplar; emprestimo?: Emprestimo }) {
        if (registo.exemplar) {
          this.exemplares.set(registo.exemplar.id, registo.exemplar);
        }
        if (registo.emprestimo) {
          this.emprestimos.set(registo.emprestimo.id, registo.emprestimo);
        }
      }
      novoId() {
        this.#contador += 1;
        return `P${this.#contador}`;
      }
    }

    const HOJE = "2026-12-15";
    let repo: RepositorioEmMemoria;

    beforeEach(() => {
      repo = new RepositorioEmMemoria();
      repo.guardar({ exemplar: { id: "E02", estado: "disponivel" } });
      repo.guardar({ exemplar: { id: "E03", estado: "disponivel" } });
      repo.guardar({ exemplar: { id: "E07", estado: "em_reparacao" } });
    });

    describe("requisitar", () => {
      test("cria o empréstimo com 14 dias e marca o exemplar", () => {
        const r = requisitar(
          repo,
          { leitorId: 1, exemplarId: "E02", limite: 5 },
          HOJE,
        );

        expect(r).toEqual({
          ok: true,
          valor: {
            id: "P11",
            exemplarId: "E02",
            leitorId: 1,
            dataLimite: "2026-12-29",
            dataDevolucao: null,
          },
        });
        expect(repo.exemplar("E02")?.estado).toBe("emprestado");
      });

      test("recusa um exemplar em reparação", () => {
        const r = requisitar(
          repo,
          { leitorId: 1, exemplarId: "E07", limite: 5 },
          HOJE,
        );
        expect(r).toEqual({ ok: false, erro: "exemplar em_reparacao" });
      });

      test("recusa um exemplar que não existe", () => {
        const r = requisitar(
          repo,
          { leitorId: 1, exemplarId: "E99", limite: 5 },
          HOJE,
        );
        expect(r.ok).toBe(false);
      });

      test("recusa quando o leitor já está no limite", () => {
        requisitar(repo, { leitorId: 4, exemplarId: "E02", limite: 1 }, HOJE);
        const r = requisitar(
          repo,
          { leitorId: 4, exemplarId: "E03", limite: 1 },
          HOJE,
        );
        expect(r).toEqual({ ok: false, erro: "limite de empréstimos atingido" });
      });
    });

    describe("devolver", () => {
      test("no prazo: sem multa e o exemplar volta a estar disponível", () => {
        requisitar(repo, { leitorId: 1, exemplarId: "E02", limite: 5 }, HOJE);

        expect(devolver(repo, "P11", "2026-12-29")).toEqual({
          ok: true,
          valor: { multaCent: 0 },
        });
        expect(repo.exemplar("E02")?.estado).toBe("disponivel");
      });

      test("com 7 dias de atraso: 140 cêntimos", () => {
        requisitar(repo, { leitorId: 1, exemplarId: "E02", limite: 5 }, HOJE);
        const r = devolver(repo, "P11", "2027-01-05");
        expect(r).toEqual({ ok: true, valor: { multaCent: 140 } });
      });

      // A cobertura já estava a 100% sem este teste: o Math.min corria sempre.
      test("com 47 dias de atraso, a multa fica nos 500 cêntimos", () => {
        requisitar(repo, { leitorId: 1, exemplarId: "E02", limite: 5 }, HOJE);
        const r = devolver(repo, "P11", "2027-02-14");
        expect(r).toEqual({ ok: true, valor: { multaCent: 500 } });
      });

      test("não se devolve duas vezes", () => {
        requisitar(repo, { leitorId: 1, exemplarId: "E02", limite: 5 }, HOJE);
        devolver(repo, "P11", "2026-12-20");
        expect(devolver(repo, "P11", "2026-12-21").ok).toBe(false);
      });
    });

Executa com bun test --coverage exercicio-32.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-32.test.ts:
    (pass) requisitar > cria o empréstimo com 14 dias e marca o exemplar [0.71ms]
    (pass) requisitar > recusa um exemplar em reparação [0.04ms]
    (pass) requisitar > recusa um exemplar que não existe [0.02ms]
    (pass) requisitar > recusa quando o leitor já está no limite [0.08ms]
    (pass) devolver > no prazo: sem multa e o exemplar volta a estar disponível [0.16ms]
    (pass) devolver > com 7 dias de atraso: 140 cêntimos [0.05ms]
    (pass) devolver > com 47 dias de atraso, a multa fica nos 500 cêntimos [0.03ms]
    (pass) devolver > não se devolve duas vezes [0.91ms]
    -----------------|---------|---------|-------------------
    File             | % Funcs | % Lines | Uncovered Line #s
    -----------------|---------|---------|-------------------
    All files        |  100.00 |  100.00 |
     exercicio-32.ts |  100.00 |  100.00 |
    -----------------|---------|---------|-------------------

     8 pass
     0 fail
     10 expect() calls
    Ran 8 tests across 1 file. [24.00ms]

Sem o teste dos 47 dias, a tabela já mostrava 100% de linhas e funções: a linha com `Math.min(atraso * 20, 500)` corria em todas as devoluções, mas nenhum teste chegava ao limite de 500 cêntimos. Se alguém trocasse o 500 por 5000, todos os testes continuavam a passar. Cobertura a 100% quer dizer que todas as linhas correram, não que todas as regras foram verificadas.

**Critérios:** o fake implementa a interface `Repositorio` e é criado de novo em cada teste; as três recusas de `requisitar` e a de `devolver` estão testadas; a multa de 140 cêntimos para 7 dias está certa; a resposta à pergunta aponta o limite de 500 cêntimos e o teste novo verifica-o.
