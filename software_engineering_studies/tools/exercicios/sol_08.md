### Exercício 33

Uma lista de testes possível: um adulto sem empréstimos; um adulto com 5; um adulto com 4; um leitor infantil com 3; os estudantes com 7 e 8. O primeiro teste, sozinho em `exercicio-33.test.ts`, falha porque o ficheiro da função ainda não existe (cortei o caminho completo da pasta):

    # Unhandled error between tests
    -------------------------------
    error: Cannot find module './exercicio-33.ts' from '...\exercicio-33.test.ts'

O verde mais simples é `return false`, com os dois parâmetros prefixados por `_` para o linter não se queixar. O segundo teste, o do adulto com 5, dá vermelho (cortei as linhas do código e a do caminho):

    error: expect(received).toBe(expected)

    Expected: true
    Received: false

    (fail) atingiuOLimite > um adulto com 5 empréstimos ativos atingiu o limite [15.44ms]

     1 pass
     1 fail

O verde seguinte é `return ativos >= 5;`, e o teste do adulto com 4 passa à primeira. O do leitor infantil com 3 obriga a usar o tipo, porque o 5 fixo já não chega (mesmos cortes):

    error: expect(received).toBe(expected)

    Expected: true
    Received: false

    (fail) atingiuOLimite > um leitor infantil atinge o limite aos 3 [15.60ms]

     3 pass
     1 fail

Com a tabela de limites, os quatro passam, e o passo de refatorizar acrescenta o `test.each` com os casos que faltavam. A versão final:

    // Exercício 33: o limite de empréstimos ativos, escrito com TDD
    export type TipoDeLeitor = "adulto" | "estudante" | "infantil";

    const LIMITE_DE_EMPRESTIMOS: Readonly<Record<TipoDeLeitor, number>> = {
      adulto: 5,
      estudante: 8,
      infantil: 3,
    };

    export function atingiuOLimite(tipo: TipoDeLeitor, ativos: number): boolean {
      return ativos >= LIMITE_DE_EMPRESTIMOS[tipo];
    }

Os testes, em `exercicio-33.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { atingiuOLimite } from "./exercicio-33.ts";

    describe("atingiuOLimite", () => {
      test("um adulto sem empréstimos não atingiu o limite", () => {
        expect(atingiuOLimite("adulto", 0)).toBe(false);
      });

      test("um adulto com 5 empréstimos ativos atingiu o limite", () => {
        expect(atingiuOLimite("adulto", 5)).toBe(true);
      });

      test("um adulto com 4 ainda pode levar mais um", () => {
        expect(atingiuOLimite("adulto", 4)).toBe(false);
      });

      test("um leitor infantil atinge o limite aos 3", () => {
        expect(atingiuOLimite("infantil", 3)).toBe(true);
      });

      test.each([
        ["estudante", 7, false],
        ["estudante", 8, true],
        ["infantil", 2, false],
      ] as const)("%s com %p ativos: atingiu = %p", (tipo, ativos, esperado) => {
        expect(atingiuOLimite(tipo, ativos)).toBe(esperado);
      });
    });

Executa com bun test exercicio-33.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-33.test.ts:
    (pass) atingiuOLimite > um adulto sem empréstimos não atingiu o limite [0.05ms]
    (pass) atingiuOLimite > um adulto com 5 empréstimos ativos atingiu o limite [0.01ms]
    (pass) atingiuOLimite > um adulto com 4 ainda pode levar mais um
    (pass) atingiuOLimite > um leitor infantil atinge o limite aos 3
    (pass) atingiuOLimite > estudante com 7 ativos: atingiu = false [0.01ms]
    (pass) atingiuOLimite > estudante com 8 ativos: atingiu = true
    (pass) atingiuOLimite > infantil com 2 ativos: atingiu = false

     7 pass
     0 fail
     7 expect() calls
    Ran 7 tests across 1 file. [19.00ms]

**Critérios:** cada teste foi visto a falhar antes de passar (ou passou à primeira e ficou, por prender um limite); o primeiro verde é a resposta fingida; o tipo só entra no código quando um teste o exige; os limites ficam numa tabela tipada por `TipoDeLeitor`, sem `if` por tipo.

### Exercício 34

A restrição `UNIQUE (livro_id, leitor_id)` põe a regra na base de dados, que a aplica mesmo a quem escreva nela por outro caminho. O `ORDER BY data, id` dá uma ordem total: sem o desempate pelo id, a ordem de duas reservas no mesmo dia ficaria ao critério do SQLite. Os nomes das colunas ficam em snake_case na base de dados e em camelCase no TypeScript, e a conversão faz-se num só sítio.

    // Exercício 34: a fila de reservas guardada em bun:sqlite
    import type { Database } from "bun:sqlite";

    export interface Reserva {
      id: string;
      livroId: string;
      leitorId: number;
      data: string;
    }

    export function criarTabela(db: Database): void {
      db.run(`
        CREATE TABLE reservas (
          id TEXT PRIMARY KEY,
          livro_id TEXT NOT NULL,
          leitor_id INTEGER NOT NULL,
          data TEXT NOT NULL,
          UNIQUE (livro_id, leitor_id)
        )`);
    }

    export function reservar(db: Database, r: Reserva): void {
      db.query("INSERT INTO reservas VALUES (?, ?, ?, ?)").run(
        r.id,
        r.livroId,
        r.leitorId,
        r.data,
      );
    }

    // Por data e, no mesmo dia, por id: a ordem nunca depende do acaso.
    export function filaDeReservas(db: Database, livroId: string): Reserva[] {
      return db
        .query<
          { id: string; livro_id: string; leitor_id: number; data: string },
          [string]
        >(
          `SELECT id, livro_id, leitor_id, data FROM reservas
           WHERE livro_id = ? ORDER BY data, id`,
        )
        .all(livroId)
        .map((l) => ({
          id: l.id,
          livroId: l.livro_id,
          leitorId: l.leitor_id,
          data: l.data,
        }));
    }

Os testes, em `exercicio-34.test.ts`:

    import { Database } from "bun:sqlite";
    import { afterEach, beforeEach, describe, expect, test } from "bun:test";
    import { criarTabela, filaDeReservas, reservar } from "./exercicio-34.ts";

    let db: Database;

    beforeEach(() => {
      db = new Database(":memory:");
      criarTabela(db);
      // As reservas do curso, guardadas fora de ordem de propósito.
      reservar(db, { id: "R03", livroId: "L03", leitorId: 1, data: "2026-12-11" });
      reservar(db, { id: "R02", livroId: "L05", leitorId: 5, data: "2026-12-10" });
      reservar(db, { id: "R01", livroId: "L03", leitorId: 3, data: "2026-12-03" });
    });

    afterEach(() => {
      db.close();
    });

    describe("filaDeReservas", () => {
      test("a fila do L03 começa pela Carla, que reservou primeiro", () => {
        expect(filaDeReservas(db, "L03").map((r) => r.leitorId)).toEqual([3, 1]);
      });

      test("devolve as reservas completas, com os nomes do domínio", () => {
        expect(filaDeReservas(db, "L05")).toEqual([
          { id: "R02", livroId: "L05", leitorId: 5, data: "2026-12-10" },
        ]);
      });

      test("um livro sem reservas tem a fila vazia", () => {
        expect(filaDeReservas(db, "L01")).toEqual([]);
      });

      test("no mesmo dia desempata pelo id", () => {
        reservar(db, {
          id: "R05",
          livroId: "L09",
          leitorId: 2,
          data: "2026-12-14",
        });
        reservar(db, {
          id: "R04",
          livroId: "L09",
          leitorId: 6,
          data: "2026-12-14",
        });
        expect(filaDeReservas(db, "L09").map((r) => r.id)).toEqual(["R04", "R05"]);
      });

      test("a base de dados recusa a mesma pessoa duas vezes na fila", () => {
        const repetida = {
          id: "R09",
          livroId: "L03",
          leitorId: 3,
          data: "2026-12-15",
        };
        expect(() => reservar(db, repetida)).toThrow("UNIQUE constraint failed");
      });
    });

Executa com bun test exercicio-34.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-34.test.ts:
    (pass) filaDeReservas > a fila do L03 começa pela Carla, que reservou primeiro [1.95ms]
    (pass) filaDeReservas > devolve as reservas completas, com os nomes do domínio [0.47ms]
    (pass) filaDeReservas > um livro sem reservas tem a fila vazia [0.31ms]
    (pass) filaDeReservas > no mesmo dia desempata pelo id [0.66ms]
    (pass) filaDeReservas > a base de dados recusa a mesma pessoa duas vezes na fila [0.37ms]

     5 pass
     0 fail
     5 expect() calls
    Ran 5 tests across 1 file. [32.00ms]

**Critérios:** a base de dados é `":memory:"` e nova em cada teste, e fecha-se no `afterEach`; as reservas entram fora de ordem e saem por data; o desempate pelo id está testado; a recusa da reserva repetida vem da base de dados, verificada com a mensagem `UNIQUE constraint failed`.

### Exercício 35

As contas fazem-se em dias UTC, como no módulo 07: a data passa a um número de dias desde 1970, soma-se e volta a texto. O gerador fica num ficheiro à parte, para os dois ficheiros de teste o partilharem.

    // Exercício 35: somar dias a uma data ISO, em dias UTC
    const MS_POR_DIA = 24 * 60 * 60 * 1000;

    function diaUTC(data: string): number {
      return Date.parse(`${data}T00:00:00Z`) / MS_POR_DIA;
    }

    export function somarDias(data: string, dias: number): string {
      return new Date((diaUTC(data) + dias) * MS_POR_DIA)
        .toISOString()
        .slice(0, 10);
    }

    export function diasEntre(inicio: string, fim: string): number {
      return diaUTC(fim) - diaUTC(inicio);
    }

    // A versão ingénua, em hora local, só para comparar nos testes.
    export function somarDiasIngenuo(data: string, dias: number): string {
      const instante = new Date(`${data}T00:00`);
      instante.setDate(instante.getDate() + dias);
      return instante.toISOString().slice(0, 10);
    }

O gerador, em `gerador.ts`:

    // Gerador pseudoaleatório mulberry32: a mesma semente dá os mesmos números.
    export function criarGerador(semente: number): (max: number) => number {
      let estado = semente >>> 0;
      return (max) => {
        estado = (estado + 0x6d2b79f5) >>> 0;
        let t = estado;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return Math.floor((((t ^ (t >>> 14)) >>> 0) / 4294967296) * max);
      };
    }

As propriedades, em `exercicio-35.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { diasEntre, somarDias } from "./exercicio-35.ts";
    import { criarGerador } from "./gerador.ts";

    const SEMENTE = 35;
    const inteiro = criarGerador(SEMENTE);
    const inicio = Date.parse("2026-01-01T00:00:00Z");

    // 500 casos: um dia entre 2026 e 2030 e dois saltos entre -400 e 400 dias.
    const casos = Array.from({ length: 500 }, () => ({
      data: new Date(inicio + inteiro(1826) * 86_400_000)
        .toISOString()
        .slice(0, 10),
      a: inteiro(801) - 400,
      b: inteiro(801) - 400,
    }));

    describe(`somarDias, com a semente ${SEMENTE}`, () => {
      test("dá sempre uma data ISO real", () => {
        const contraexemplo = casos.find(({ data, a }) => {
          const r = somarDias(data, a);
          return !/^\d{4}-\d{2}-\d{2}$/.test(r) || Number.isNaN(Date.parse(r));
        });
        expect(contraexemplo).toBeUndefined();
      });

      test("somar 0 dias não muda a data", () => {
        expect(
          casos.find(({ data }) => somarDias(data, 0) !== data),
        ).toBeUndefined();
      });

      test("diasEntre desfaz somarDias", () => {
        const contraexemplo = casos.find(
          ({ data, a }) => diasEntre(data, somarDias(data, a)) !== a,
        );
        expect(contraexemplo).toBeUndefined();
      });

      test("somar a e depois b é o mesmo que somar a + b", () => {
        const contraexemplo = casos.find(
          ({ data, a, b }) =>
            somarDias(somarDias(data, a), b) !== somarDias(data, a + b),
        );
        expect(contraexemplo).toBeUndefined();
      });
    });

Executa com bun test exercicio-35.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-35.test.ts:
    (pass) somarDias, com a semente 35 > dá sempre uma data ISO real [0.87ms]
    (pass) somarDias, com a semente 35 > somar 0 dias não muda a data [0.25ms]
    (pass) somarDias, com a semente 35 > diasEntre desfaz somarDias [0.65ms]
    (pass) somarDias, com a semente 35 > somar a e depois b é o mesmo que somar a + b [0.70ms]

     4 pass
     0 fail
     4 expect() calls
    Ran 4 tests across 1 file. [23.00ms]

O teste da versão ingénua, em `exercicio-35-ingenuo.test.ts`, muda o fuso horário dentro do próprio ficheiro, como no módulo 06:

    import { expect, test } from "bun:test";
    import { somarDiasIngenuo } from "./exercicio-35.ts";
    import { criarGerador } from "./gerador.ts";

    process.env.TZ = "Europe/Lisbon";
    const inteiro = criarGerador(35);
    const inicio = Date.parse("2026-01-01T00:00:00Z");
    const datas = Array.from({ length: 500 }, () =>
      new Date(inicio + inteiro(1826) * 86_400_000).toISOString().slice(0, 10),
    );

    test("a versão ingénua também não muda a data quando soma 0 dias", () => {
      const contraexemplo = datas.find(
        (data) => somarDiasIngenuo(data, 0) !== data,
      );
      expect(contraexemplo).toBeUndefined();
    });

O bun test exercicio-35-ingenuo.test.ts falha (cortei as linhas do código e a do caminho):

    error: expect(received).toBeUndefined()

    Received: "2028-07-11"

    (fail) a versão ingénua também não muda a data quando soma 0 dias [2.63ms]

     0 pass
     1 fail

O contraexemplo é uma data de verão. Em julho, Lisboa está uma hora à frente de UTC, e a meia-noite local de 11 de julho é às 23:00 UTC de 10 de julho: o `toISOString()`, que escreve em UTC, dá o dia anterior. Em janeiro a hora de Lisboa coincide com UTC e o defeito não aparece, por isso um exemplo escrito à mão em dezembro nunca o mostraria. A propriedade mais simples da lista, somar 0 dias, foi a que o encontrou.

**Critérios:** a semente é fixa e aparece no nome do `describe`; os casos cobrem saltos negativos e anos bissextos (2028); cada propriedade procura o primeiro contraexemplo com `find`; a explicação do contraexemplo fala do fuso horário e da hora de verão.

### Exercício 36

Cada mutante é uma função com a mesma assinatura da multa, e o avaliador procura, para cada um, o primeiro caso da suite cujo resultado mude. A suite fraca só tem adultos e estudantes com poucos dias, e por isso não vê a taxa infantil, o teto de 500 nem as devoluções antecipadas.

    // Exercício 36: um avaliador de mutantes para a multa
    export type Tipo = "adulto" | "estudante" | "infantil";
    export type Multa = (tipo: Tipo, diasDeAtraso: number) => number;
    export type Caso = [nome: string, tipo: Tipo, dias: number, esperado: number];

    const taxa = (tipo: Tipo) => (tipo === "infantil" ? 10 : 20);

    export const multaCent: Multa = (tipo, dias) =>
      Math.min(Math.max(0, dias) * taxa(tipo), 500);

    export const mutantes: [string, Multa][] = [
      ["min passa a max", (t, d) => Math.max(Math.max(0, d) * taxa(t), 500)],
      [
        "=== passa a !==",
        (t, d) => Math.min(Math.max(0, d) * (t !== "infantil" ? 10 : 20), 500),
      ],
      ["infantil paga 20", (_t, d) => Math.min(Math.max(0, d) * 20, 500)],
      ["500 passa a 5000", (t, d) => Math.min(Math.max(0, d) * taxa(t), 5000)],
      ["sem Math.max(0, ...)", (t, d) => Math.min(d * taxa(t), 500)],
    ];

    export const suiteFraca: Caso[] = [
      ["adulto, 3 dias", "adulto", 3, 60],
      ["estudante, 7 dias", "estudante", 7, 140],
    ];

    export const suiteForte: Caso[] = [
      ...suiteFraca,
      ["infantil, 4 dias", "infantil", 4, 40],
      ["adulto, 47 dias: fica nos 500", "adulto", 47, 500],
      ["devolvido 2 dias antes", "adulto", -2, 0],
    ];

    // Para cada mutante, o nome do primeiro caso que o mata, ou null.
    export function avaliar(suite: Caso[]): [string, string | null][] {
      return mutantes.map(([nome, mutante]) => {
        const assassino = suite.find(
          ([, tipo, dias, esperado]) => mutante(tipo, dias) !== esperado,
        );
        return [nome, assassino ? assassino[0] : null];
      });
    }

    function mostrar(titulo: string, suite: Caso[]): void {
      const resultados = avaliar(suite);
      const mortos = resultados.filter(([, assassino]) => assassino !== null);
      console.log(`${titulo}: ${mortos.length} de ${resultados.length} mortos`);
      for (const [nome, assassino] of resultados) {
        console.log(`  ${nome.padEnd(22)} ${assassino ?? "SOBREVIVEU"}`);
      }
    }

    if (import.meta.main) {
      mostrar("Suite fraca", suiteFraca);
      mostrar("Suite forte", suiteForte);
    }

Executa com bun run exercicio-36.ts:

    Suite fraca: 2 de 5 mortos
      min passa a max        adulto, 3 dias
      === passa a !==        adulto, 3 dias
      infantil paga 20       SOBREVIVEU
      500 passa a 5000       SOBREVIVEU
      sem Math.max(0, ...)   SOBREVIVEU
    Suite forte: 5 de 5 mortos
      min passa a max        adulto, 3 dias
      === passa a !==        adulto, 3 dias
      infantil paga 20       infantil, 4 dias
      500 passa a 5000       adulto, 47 dias: fica nos 500
      sem Math.max(0, ...)   devolvido 2 dias antes

Os testes, em `exercicio-36.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { avaliar, multaCent, suiteForte } from "./exercicio-36.ts";

    describe("a suite forte", () => {
      test.each(suiteForte)(
        "passa na multa verdadeira: %s",
        (_n, t, d, esperado) => {
          expect(multaCent(t, d)).toBe(esperado);
        },
      );

      test("mata todos os mutantes", () => {
        const sobreviventes = avaliar(suiteForte).filter(([, a]) => a === null);
        expect(sobreviventes).toEqual([]);
      });
    });

Executa com bun test exercicio-36.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-36.test.ts:
    (pass) a suite forte > passa na multa verdadeira: adulto, 3 dias [0.15ms]
    (pass) a suite forte > passa na multa verdadeira: estudante, 7 dias
    (pass) a suite forte > passa na multa verdadeira: infantil, 4 dias
    (pass) a suite forte > passa na multa verdadeira: adulto, 47 dias: fica nos 500
    (pass) a suite forte > passa na multa verdadeira: devolvido 2 dias antes
    (pass) a suite forte > mata todos os mutantes [0.42ms]

     6 pass
     0 fail
     6 expect() calls
    Ran 6 tests across 1 file. [19.00ms]

**Critérios:** há pelo menos cinco mutantes, cada um com uma só alteração; a suite forte passa primeiro na multa verdadeira (um caso errado mataria os mutantes pelas razões erradas); cada caso novo da suite forte mata um sobrevivente e tem um nome que diz o que prende; o teste falha se um mutante sobreviver.
