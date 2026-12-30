### Exercício 25

O sinal trata-se à parte: formata o valor absoluto e põe o `-` à frente. A verificação com `Number.isSafeInteger` recusa ao mesmo tempo os decimais, o `NaN` e o infinito. Aqui uma exceção é a resposta certa, porque um valor assim só chega por erro de quem chama a função, não por uma situação normal do negócio.

    // Exercício 25: formatar cêntimos em euros, com os casos difíceis
    export function formatarCent(cent: number): string {
      if (!Number.isSafeInteger(cent)) {
        throw new RangeError(`esperava cêntimos inteiros e recebi ${cent}`);
      }
      const sinal = cent < 0 ? "-" : "";
      const absoluto = Math.abs(cent);
      const euros = Math.floor(absoluto / 100);
      const resto = String(absoluto % 100).padStart(2, "0");
      return `${sinal}${euros},${resto} €`;
    }

Os testes, em `exercicio-25.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { formatarCent } from "./exercicio-25.ts";

    describe("formatarCent", () => {
      test.each([
        [140, "1,40 €"],
        [5, "0,05 €"],
        [0, "0,00 €"],
        [500, "5,00 €"],
        [-50, "-0,50 €"],
        [-1405, "-14,05 €"],
        [123456, "1234,56 €"],
      ])("%p cêntimos escrevem-se %p", (cent, texto) => {
        expect(formatarCent(cent)).toBe(texto);
      });

      test.each([1.4, Number.NaN, Number.POSITIVE_INFINITY])(
        "recusa %p, que não é um número inteiro de cêntimos",
        (valor) => {
          expect(() => formatarCent(valor)).toThrow(RangeError);
        },
      );
    });

Executa com bun test exercicio-25.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-25.test.ts:
    (pass) formatarCent > 140 cêntimos escrevem-se "1,40 €" [0.54ms]
    (pass) formatarCent > 5 cêntimos escrevem-se "0,05 €" [0.04ms]
    (pass) formatarCent > 0 cêntimos escrevem-se "0,00 €"
    (pass) formatarCent > 500 cêntimos escrevem-se "5,00 €"
    (pass) formatarCent > -50 cêntimos escrevem-se "-0,50 €"
    (pass) formatarCent > -1405 cêntimos escrevem-se "-14,05 €"
    (pass) formatarCent > 123456 cêntimos escrevem-se "1234,56 €"
    (pass) formatarCent > recusa 1.4, que não é um número inteiro de cêntimos [0.52ms]
    (pass) formatarCent > recusa NaN, que não é um número inteiro de cêntimos [0.04ms]
    (pass) formatarCent > recusa Infinity, que não é um número inteiro de cêntimos [0.01ms]

     10 pass
     0 fail
     10 expect() calls
    Ran 10 tests across 1 file. [86.00ms]

**Critérios:** os sete valores dão o texto esperado; os negativos têm o sinal antes dos euros (e não `0,-50 €`); 1.4, `NaN` e `Infinity` lançam `RangeError`; os testes usam `test.each` e passam no bun check e no bun lint.

### Exercício 26

A regra tem duas partes (o limite por tipo de leitor e o bloqueio por multas), por isso ficam duas funções pequenas com nome, e a função pública lê-se como a frase da regra. Os números passam a constantes, e o tipo `TipoDeLeitor` impede que alguém escreva `"Adulto"` ou `"aluno"`.

    // Exercício 26: a mesma regra, com nomes, constantes e um só nível
    export type TipoDeLeitor = "adulto" | "estudante" | "infantil";

    const LIMITE_DE_EMPRESTIMOS: Readonly<Record<TipoDeLeitor, number>> = {
      adulto: 5,
      estudante: 8,
      infantil: 3,
    };
    const BLOQUEIO_POR_MULTAS_CENT = 200;

    function atingiuOLimite(tipo: TipoDeLeitor, ativos: number): boolean {
      return ativos >= LIMITE_DE_EMPRESTIMOS[tipo];
    }

    function temMultasABloquear(multasPorPagarCent: number): boolean {
      return multasPorPagarCent >= BLOQUEIO_POR_MULTAS_CENT;
    }

    export function podeRequisitar(
      tipo: TipoDeLeitor,
      ativos: number,
      multasPorPagarCent: number,
    ): boolean {
      return (
        !atingiuOLimite(tipo, ativos) && !temMultasABloquear(multasPorPagarCent)
      );
    }

O teste compara as duas versões em 3 × 10 × 4 = 120 combinações. É uma forma simples do que o módulo 09 chama teste de caracterização: antes de mudar código antigo, prende-se o que ele faz hoje.

    import { expect, test } from "bun:test";
    import { f } from "./exercicio-26-antigo.ts";
    import { podeRequisitar, type TipoDeLeitor } from "./exercicio-26.ts";

    const tipos: TipoDeLeitor[] = ["adulto", "estudante", "infantil"];
    const casos = tipos.flatMap((tipo) =>
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((ativos) =>
        [0, 199, 200, 500].map((multas) => ({ tipo, ativos, multas })),
      ),
    );

    test(`a versão nova responde como a antiga nos ${casos.length} casos`, () => {
      for (const { tipo, ativos, multas } of casos) {
        expect(podeRequisitar(tipo, ativos, multas)).toBe(
          f({ t: tipo }, ativos, multas),
        );
      }
    });

    test("exemplos que se leem como a regra", () => {
      expect(podeRequisitar("infantil", 2, 0)).toBe(true);
      expect(podeRequisitar("infantil", 3, 0)).toBe(false);
      expect(podeRequisitar("estudante", 7, 199)).toBe(true);
      expect(podeRequisitar("adulto", 0, 200)).toBe(false);
    });

Executa com bun test exercicio-26.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-26.test.ts:
    (pass) a versão nova responde como a antiga nos 120 casos [24.56ms]
    (pass) exemplos que se leem como a regra [0.21ms]

     2 pass
     0 fail
     124 expect() calls
    Ran 2 tests across 1 file. [141.00ms]

**Critérios:** nenhum número mágico na versão nova; nomes que dizem o tipo, a quantidade e a unidade (`multasPorPagarCent`); `===` em vez de `==`; o teste de comparação cobre as 120 combinações e passa sem alterações na versão antiga.

### Exercício 27

A função segue o padrão do exemplo 03 do módulo 06: guarda cada condição numa constante, devolve o valor com o tipo certo quando todas são verdadeiras e, se não, junta as mensagens. Os campos a mais descobrem-se comparando `Object.keys(entrada)` com a lista dos campos conhecidos.

    // Exercício 27: validar um pedido de renovação na fronteira
    export type Resultado<T, E> = { ok: true; valor: T } | { ok: false; erro: E };

    export interface PedidoDeRenovacao {
      readonly emprestimoId: string;
      readonly hoje: string;
    }

    const CAMPOS = ["emprestimoId", "hoje"];
    const ID_DE_EMPRESTIMO = /^P\d{2}$/;
    const DATA_ISO = /^\d{4}-\d{2}-\d{2}$/;

    function eDataReal(texto: string): boolean {
      const ms = Date.parse(`${texto}T00:00:00Z`);
      return !Number.isNaN(ms) && new Date(ms).toISOString().startsWith(texto);
    }

    export function lerPedidoDeRenovacao(
      entrada: unknown,
    ): Resultado<PedidoDeRenovacao, string[]> {
      if (typeof entrada !== "object" || entrada === null) {
        return { ok: false, erro: ["o pedido tem de ser um objeto"] };
      }
      const { emprestimoId, hoje } = entrada as Record<string, unknown>;
      const aMais = Object.keys(entrada).filter((c) => !CAMPOS.includes(c));
      const idOk =
        typeof emprestimoId === "string" && ID_DE_EMPRESTIMO.test(emprestimoId);
      const hojeOk =
        typeof hoje === "string" && DATA_ISO.test(hoje) && eDataReal(hoje);
      if (idOk && hojeOk && aMais.length === 0) {
        return { ok: true, valor: { emprestimoId, hoje } };
      }
      const erros: string[] = [];
      if (!idOk) erros.push("emprestimoId tem de ter a forma P01");
      if (!hojeOk) erros.push("hoje tem de ser um dia real no formato AAAA-MM-DD");
      for (const campo of aMais) erros.push(`campo desconhecido: ${campo}`);
      return { ok: false, erro: erros };
    }

Os testes, em `exercicio-27.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { lerPedidoDeRenovacao } from "./exercicio-27.ts";

    describe("lerPedidoDeRenovacao", () => {
      test("aceita um pedido válido", () => {
        const pedido = { emprestimoId: "P09", hoje: "2026-12-15" };
        expect(lerPedidoDeRenovacao(pedido)).toEqual({ ok: true, valor: pedido });
      });

      test("junta os erros de todos os campos", () => {
        expect(
          lerPedidoDeRenovacao({ emprestimoId: 9, hoje: "15/12/2026" }),
        ).toEqual({
          ok: false,
          erro: [
            "emprestimoId tem de ter a forma P01",
            "hoje tem de ser um dia real no formato AAAA-MM-DD",
          ],
        });
      });

      test("recusa um dia que não existe", () => {
        const r = lerPedidoDeRenovacao({ emprestimoId: "P09", hoje: "2026-11-31" });
        expect(r.ok).toBe(false);
      });

      test("recusa campos que não conhece", () => {
        const r = lerPedidoDeRenovacao({
          emprestimoId: "P09",
          hoje: "2026-12-15",
          dataLimite: "2027-12-31",
        });
        expect(r).toEqual({ ok: false, erro: ["campo desconhecido: dataLimite"] });
      });

      test("recusa o que não é um objeto com campos", () => {
        expect(lerPedidoDeRenovacao(null).ok).toBe(false);
        expect(lerPedidoDeRenovacao("P09").ok).toBe(false);
        expect(lerPedidoDeRenovacao([]).ok).toBe(false);
      });
    });

Executa com bun test exercicio-27.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-27.test.ts:
    (pass) lerPedidoDeRenovacao > aceita um pedido válido [0.63ms]
    (pass) lerPedidoDeRenovacao > junta os erros de todos os campos [0.08ms]
    (pass) lerPedidoDeRenovacao > recusa um dia que não existe [0.05ms]
    (pass) lerPedidoDeRenovacao > recusa campos que não conhece [0.05ms]
    (pass) lerPedidoDeRenovacao > recusa o que não é um objeto com campos [0.04ms]

     5 pass
     0 fail
     7 expect() calls
    Ran 5 tests across 1 file. [27.00ms]

**Critérios:** recebe `unknown` e não usa `any`; devolve todos os erros de uma vez; 2026-11-31 é recusado apesar do formato certo; um campo desconhecido é recusado com o nome dele na mensagem; `null`, um texto e uma lista são recusados sem exceções.

**ATENÇÃO:** não passes uma lista vazia a `test.each` como se fosse um caso (por exemplo `test.each([null, "P09", []])`). O `test.each` trata cada lista como a lista de argumentos do teste, e uma lista vazia deixa o teste sem argumentos: o bun test passa então, no lugar do parâmetro, a função `done` dos testes com callback e, como ninguém a chama, o teste fica à espera até ao tempo limite e falha. Embrulha cada caso numa lista (`[[null], ["P09"], [[]]]`) ou escreve um teste normal.

### Exercício 28

As datas contam-se em dias UTC, como no módulo 00, e a soma dos 14 dias volta a dar texto ISO. A ordem dos `if` é a ordem dos motivos do enunciado, e cada um devolve logo a recusa. O empréstimo renovado é um objeto novo, feito com o operador de espalhamento.

    // Exercício 28: renovar um empréstimo com Resultado, sem mudar o original
    export type Resultado<T, E> = { ok: true; valor: T } | { ok: false; erro: E };

    export interface Emprestimo {
      readonly id: string;
      readonly livroId: string;
      readonly dataLimite: string;
      readonly dataDevolucao: string | null;
      readonly renovacoes: number;
    }

    export interface Reserva {
      readonly livroId: string;
      readonly leitorId: number;
    }

    export type RecusaDeRenovacao =
      | { motivo: "ja_devolvido" }
      | { motivo: "em_atraso"; dias: number }
      | { motivo: "limite_de_renovacoes"; maximo: number }
      | { motivo: "ha_reservas"; quantas: number };

    const MS_POR_DIA = 24 * 60 * 60 * 1000;
    const PRAZO_DIAS = 14;
    const MAX_RENOVACOES = 1;

    function diaUTC(data: string): number {
      return Date.parse(`${data}T00:00:00Z`) / MS_POR_DIA;
    }

    function somarDias(data: string, dias: number): string {
      const ms = (diaUTC(data) + dias) * MS_POR_DIA;
      return new Date(ms).toISOString().slice(0, 10);
    }

    export function renovar(
      emprestimo: Emprestimo,
      reservas: readonly Reserva[],
      hoje: string,
    ): Resultado<Emprestimo, RecusaDeRenovacao> {
      if (emprestimo.dataDevolucao !== null) {
        return { ok: false, erro: { motivo: "ja_devolvido" } };
      }
      const atraso = diaUTC(hoje) - diaUTC(emprestimo.dataLimite);
      if (atraso > 0) {
        return { ok: false, erro: { motivo: "em_atraso", dias: atraso } };
      }
      if (emprestimo.renovacoes >= MAX_RENOVACOES) {
        return {
          ok: false,
          erro: { motivo: "limite_de_renovacoes", maximo: MAX_RENOVACOES },
        };
      }
      const doLivro = reservas.filter((r) => r.livroId === emprestimo.livroId);
      if (doLivro.length > 0) {
        return {
          ok: false,
          erro: { motivo: "ha_reservas", quantas: doLivro.length },
        };
      }
      return {
        ok: true,
        valor: {
          ...emprestimo,
          dataLimite: somarDias(emprestimo.dataLimite, PRAZO_DIAS),
          renovacoes: emprestimo.renovacoes + 1,
        },
      };
    }

    export function explicar(recusa: RecusaDeRenovacao): string {
      switch (recusa.motivo) {
        case "ja_devolvido":
          return "o empréstimo já foi devolvido";
        case "em_atraso":
          return `está em atraso há ${recusa.dias} dias`;
        case "limite_de_renovacoes":
          return `já foi renovado ${recusa.maximo} vez, o máximo`;
        case "ha_reservas":
          return `há ${recusa.quantas} reserva(s) para este livro`;
        default: {
          const impossivel: never = recusa;
          return impossivel;
        }
      }
    }

Os testes, em `exercicio-28.test.ts`:

    import { describe, expect, test } from "bun:test";
    import {
      type Emprestimo,
      explicar,
      type Reserva,
      renovar,
    } from "./exercicio-28.ts";

    const HOJE = "2026-12-15";
    const reservas: Reserva[] = [
      { livroId: "L03", leitorId: 3 },
      { livroId: "L05", leitorId: 5 },
      { livroId: "L03", leitorId: 1 },
    ];

    // Os empréstimos ativos do curso, com o livro de cada exemplar.
    const p04: Emprestimo = {
      id: "P04",
      livroId: "L01",
      dataLimite: "2026-12-08",
      dataDevolucao: null,
      renovacoes: 1,
    };
    const p06 = {
      ...p04,
      id: "P06",
      livroId: "L03",
      dataLimite: HOJE,
      renovacoes: 0,
    };
    const p07 = { ...p06, id: "P07", livroId: "L05", dataLimite: "2026-12-19" };
    const p09 = { ...p06, id: "P09", livroId: "L08", dataLimite: "2026-12-24" };

    describe("renovar", () => {
      test("P09, sem reservas: mais 14 dias a contar da data-limite", () => {
        const r = renovar(Object.freeze(p09), reservas, HOJE);
        expect(r).toEqual({
          ok: true,
          valor: { ...p09, dataLimite: "2027-01-07", renovacoes: 1 },
        });
        expect(p09.dataLimite).toBe("2026-12-24");
      });

      test("P04 está em atraso: é o primeiro motivo a contar", () => {
        expect(renovar(p04, reservas, HOJE)).toEqual({
          ok: false,
          erro: { motivo: "em_atraso", dias: 7 },
        });
      });

      test("P06 acaba hoje, não está em atraso, mas o L03 tem 2 reservas", () => {
        expect(renovar(p06, reservas, HOJE)).toEqual({
          ok: false,
          erro: { motivo: "ha_reservas", quantas: 2 },
        });
      });

      test("P07 tem uma reserva da Eva para o L05", () => {
        const r = renovar(p07, reservas, HOJE);
        expect(r.ok ? "" : explicar(r.erro)).toBe(
          "há 1 reserva(s) para este livro",
        );
      });

      test("um empréstimo já renovado não volta a renovar", () => {
        const renovado = { ...p09, renovacoes: 1 };
        const r = renovar(renovado, [], HOJE);
        expect(r.ok ? "" : explicar(r.erro)).toBe(
          "já foi renovado 1 vez, o máximo",
        );
      });

      test("um empréstimo devolvido não se renova", () => {
        const devolvido = { ...p09, dataDevolucao: "2026-12-14" };
        expect(renovar(devolvido, [], HOJE).ok).toBe(false);
      });
    });

Executa com bun test exercicio-28.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-28.test.ts:
    (pass) renovar > P09, sem reservas: mais 14 dias a contar da data-limite [0.32ms]
    (pass) renovar > P04 está em atraso: é o primeiro motivo a contar [0.02ms]
    (pass) renovar > P06 acaba hoje, não está em atraso, mas o L03 tem 2 reservas [0.03ms]
    (pass) renovar > P07 tem uma reserva da Eva para o L05 [0.05ms]
    (pass) renovar > um empréstimo já renovado não volta a renovar [0.02ms]
    (pass) renovar > um empréstimo devolvido não se renova [0.01ms]

     6 pass
     0 fail
     7 expect() calls
    Ran 6 tests across 1 file. [22.00ms]

**Critérios:** a função não muda o empréstimo que recebe (o teste com `Object.freeze` passa); a nova data-limite do P09 é 2027-01-07; o P06, cuja data-limite é hoje, não está em atraso; os quatro motivos são uma união discriminada e o `switch` de `explicar` termina com a verificação `never`.
