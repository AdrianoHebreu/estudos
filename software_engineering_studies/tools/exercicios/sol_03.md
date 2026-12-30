### Exercício 13

O texto confunde livro com exemplar (L03 é um livro, E05 é um exemplar) e chama «requisitar outra vez» à renovação. Uma versão com a linguagem ubíqua:

    A Carla reservou o livro A Cidade e as Serras (L03), porque o único
    exemplar, o E05, está emprestado ao Filipe. O Filipe só poderia renovar
    o empréstimo (nova data-limite: 29 de dezembro) se não houvesse reservas
    para o livro; como há, não pode. Quando o E05 for devolvido, fica
    reservado 3 dias para a Carla, a primeira da fila.

| Conceito | Classificação | Porquê |
|---|---|---|
| Leitor | Entidade | Tem identidade (o número de leitor) que se mantém se mudar de email |
| Exemplar | Entidade | O E05 é aquela cópia física, mesmo que mude de estado |
| Empréstimo | Entidade | O P06 tem identidade e um ciclo de vida (ativo, devolvido) |
| Valor de uma multa | Objeto de valor | 140 cêntimos são iguais a quaisquer outros 140 cêntimos |
| Intervalo de datas | Objeto de valor | Define-se só pelas duas datas e não muda: um intervalo novo substitui-o |
| Endereço de email | Objeto de valor | Dois emails com o mesmo texto são o mesmo email |

**Critérios:** livro e exemplar no sítio certo; «renovar» em vez de «requisitar outra vez»; a regra das reservas aplicada; as três entidades e os três objetos de valor bem classificados.

### Exercício 14

    stateDiagram-v2
        [*] --> na_fila: reservar
        na_fila --> a_aguardar: exemplarDevolvido
        na_fila --> cancelada: cancelar
        a_aguardar --> levantada: levantar
        a_aguardar --> expirada: prazoPassou
        a_aguardar --> cancelada: cancelar
        levantada --> [*]
        expirada --> [*]
        cancelada --> [*]

| Estado | Evento | Novo estado |
|---|---|---|
| na_fila | exemplarDevolvido (e é o primeiro da fila) | a_aguardar, guardado 3 dias |
| na_fila | cancelar | cancelada |
| a_aguardar | levantar (dentro do prazo) | levantada |
| a_aguardar | prazoPassou | expirada (o exemplar passa ao seguinte) |
| a_aguardar | cancelar | cancelada (o exemplar passa ao seguinte) |

Ficam proibidas, entre outras: na_fila para levantada (não há exemplar para levantar), qualquer saída de levantada, expirada ou cancelada (são estados finais; quem quiser outra vez o livro faz uma reserva nova) e a_aguardar para na_fila (o leitor perderia o lugar sem regra que o diga).

**Critérios:** estado inicial e três estados finais; as cinco transições com o evento escrito; a condição «é o primeiro da fila» e o prazo de 3 dias indicados; pelo menos duas transições proibidas justificadas.

### Exercício 15

Um tipo de marca sobre `number` transforma os cêntimos num objeto de valor: só o construtor cria um `Cent`, e por isso só ele precisa de validar. O ficheiro `cent.ts`:

    // Dinheiro como objeto de valor: cêntimos inteiros com marca própria.
    declare const marca: unique symbol;
    export type Cent = number & { readonly [marca]: "Cent" };

    export function cent(n: number): Cent {
      if (!Number.isInteger(n) || n < 0) {
        throw new Error(`valor em cêntimos inválido: ${n}`);
      }
      return n as Cent;
    }

    export const somar = (a: Cent, b: Cent): Cent => cent(a + b);

    export function formatar(c: Cent): string {
      const euros = Math.floor(c / 100);
      const resto = String(c % 100).padStart(2, "0");
      return `${euros},${resto} €`;
    }

    if (import.meta.main) {
      const multa = somar(cent(140), cent(60));
      console.log(formatar(multa));
      console.log(formatar(cent(5)));
    }

O `cent.test.ts`:

    import { expect, test } from "bun:test";
    import { cent, formatar, somar } from "./cent.ts";

    test("formata cêntimos com vírgula e o símbolo do euro", () => {
      expect(formatar(cent(140))).toBe("1,40 €");
      expect(formatar(cent(5))).toBe("0,05 €");
      expect(formatar(cent(500))).toBe("5,00 €");
    });

    test("somar dois valores dá outro valor", () => {
      expect(somar(cent(140), cent(60))).toBe(cent(200));
    });

    test("recusa valores negativos ou com fração", () => {
      expect(() => cent(-1)).toThrow("inválido");
      expect(() => cent(1.4)).toThrow("inválido");
    });

Com bun run cent.ts:

    2,00 €
    0,05 €

Com bun test cent.test.ts:

    bun test v1.5.0 (9749a871a)

    cent.test.ts:
    (pass) formata cêntimos com vírgula e o símbolo do euro [0.29ms]
    (pass) somar dois valores dá outro valor [0.05ms]
    (pass) recusa valores negativos ou com fração [0.18ms]

     3 pass
     0 fail
     6 expect() calls
    Ran 3 tests across 1 file. [20.00ms]

E o rascunho com `somar(cent(140), 60)`, verificado com bun check --no-follow-imports rascunho.ts:

    rascunho.ts(3,18): error TS2345: Argument of type 'number' is not assignable to parameter of type 'Cent'.
      Type 'number' is not assignable to type '{ readonly [marca]: "Cent"; }'.
    Found 1 error in 1 file, checked 1 file [26.10ms]

**Critérios:** o construtor recusa negativos e frações; `somar` não aceita um `number` simples (o bun check acusa-o); a formatação usa vírgula e dois algarismos de cêntimos; os testes passam.

### Exercício 16

A raiz do agregado é a única dona da lista: o campo privado `#reservas` impede alterações por fora, e `ativas` devolve cópias. Cada método garante as invariantes antes de mudar o estado. O ficheiro `fila.ts`:

    // A fila de reservas de um livro como agregado: todas as alterações passam
    // pela raiz (FilaDeReservas), que garante as invariantes.

    export type EstadoDaReserva =
      | { tipo: "na_fila" }
      | { tipo: "a_aguardar"; exemplarId: string; guardadoAte: string }
      | { tipo: "levantada"; data: string }
      | { tipo: "expirada"; data: string };

    export interface Reserva {
      readonly id: string;
      readonly leitorId: number;
      readonly data: string;
      estado: EstadoDaReserva;
    }

    const DIAS_GUARDADO = 3;

    function somarDias(data: string, dias: number): string {
      const d = new Date(`${data}T00:00:00Z`);
      d.setUTCDate(d.getUTCDate() + dias);
      return d.toISOString().slice(0, 10);
    }

    const ativa = (r: Reserva) =>
      r.estado.tipo === "na_fila" || r.estado.tipo === "a_aguardar";

    export class FilaDeReservas {
      readonly #reservas: Reserva[] = [];

      constructor(readonly livroId: string) {}

      // Invariante 1: um leitor tem no máximo uma reserva ativa deste livro.
      // Invariante 2: a fila está sempre ordenada pela data da reserva.
      reservar(id: string, leitorId: number, data: string): void {
        if (this.#reservas.some((r) => r.leitorId === leitorId && ativa(r))) {
          throw new Error(`o leitor ${leitorId} já tem uma reserva deste livro`);
        }
        this.#reservas.push({ id, leitorId, data, estado: { tipo: "na_fila" } });
        this.#reservas.sort((a, b) => a.data.localeCompare(b.data));
      }

      get ativas(): readonly Reserva[] {
        return this.#reservas
          .filter(ativa)
          .map((r) => ({ ...r, estado: { ...r.estado } }));
      }

      // Invariante 3: só o primeiro da fila fica com o exemplar guardado.
      exemplarDevolvido(exemplarId: string, hoje: string): Reserva | null {
        const primeiro = this.#reservas.find((r) => r.estado.tipo === "na_fila");
        if (primeiro === undefined) return null;
        const guardadoAte = somarDias(hoje, DIAS_GUARDADO);
        primeiro.estado = { tipo: "a_aguardar", exemplarId, guardadoAte };
        return { ...primeiro, estado: { ...primeiro.estado } };
      }

      levantar(leitorId: number, hoje: string): void {
        const r = this.#reservas.find(
          (x) => x.leitorId === leitorId && x.estado.tipo === "a_aguardar",
        );
        if (r?.estado.tipo !== "a_aguardar") {
          throw new Error(`o leitor ${leitorId} não tem um exemplar à espera`);
        }
        if (hoje > r.estado.guardadoAte) {
          throw new Error(`o prazo acabou a ${r.estado.guardadoAte}`);
        }
        r.estado = { tipo: "levantada", data: hoje };
      }

      // As reservas cujo prazo passou expiram e o exemplar passa ao seguinte.
      expirar(hoje: string): Reserva[] {
        const passados: Reserva[] = [];
        for (const r of this.#reservas) {
          if (r.estado.tipo === "a_aguardar" && hoje > r.estado.guardadoAte) {
            const { exemplarId } = r.estado;
            r.estado = { tipo: "expirada", data: hoje };
            const seguinte = this.exemplarDevolvido(exemplarId, hoje);
            if (seguinte !== null) passados.push(seguinte);
          }
        }
        return passados;
      }
    }

    if (import.meta.main) {
      const fila = new FilaDeReservas("L03");
      fila.reservar("R03", 1, "2026-12-11");
      fila.reservar("R01", 3, "2026-12-03");
      const mostrar = (r: Reserva) =>
        `${r.id} leitor ${r.leitorId}: ${JSON.stringify(r.estado)}`;
      console.log("Fila:", fila.ativas.map((r) => r.id).join(", "));
      const guardada = fila.exemplarDevolvido("E05", "2026-12-15");
      if (guardada !== null) console.log(mostrar(guardada));
      for (const r of fila.expirar("2026-12-19")) console.log(mostrar(r));
      console.log("Fila:", fila.ativas.map((r) => r.id).join(", "));
    }

O `fila.test.ts`:

    import { beforeEach, describe, expect, test } from "bun:test";
    import { FilaDeReservas } from "./fila.ts";

    let fila: FilaDeReservas;

    beforeEach(() => {
      // As reservas de A Cidade e as Serras, entradas fora de ordem.
      fila = new FilaDeReservas("L03");
      fila.reservar("R03", 1, "2026-12-11");
      fila.reservar("R01", 3, "2026-12-03");
    });

    describe("fila de reservas de L03", () => {
      test("a fila fica ordenada pela data da reserva", () => {
        expect(fila.ativas.map((r) => r.id)).toEqual(["R01", "R03"]);
      });

      test("um leitor não tem duas reservas ativas do mesmo livro", () => {
        expect(() => fila.reservar("R09", 3, "2026-12-15")).toThrow(
          "já tem uma reserva",
        );
      });

      test("o exemplar devolvido fica guardado 3 dias para o primeiro", () => {
        const r = fila.exemplarDevolvido("E05", "2026-12-15");
        expect(r?.leitorId).toBe(3);
        expect(r?.estado).toEqual({
          tipo: "a_aguardar",
          exemplarId: "E05",
          guardadoAte: "2026-12-18",
        });
      });

      test("levantar dentro do prazo tira a reserva da fila", () => {
        fila.exemplarDevolvido("E05", "2026-12-15");
        fila.levantar(3, "2026-12-18");
        expect(fila.ativas.map((r) => r.id)).toEqual(["R03"]);
      });

      test("levantar depois do prazo é recusado", () => {
        fila.exemplarDevolvido("E05", "2026-12-15");
        expect(() => fila.levantar(3, "2026-12-19")).toThrow("o prazo acabou");
      });

      test("quando o prazo passa, o exemplar vai para o seguinte", () => {
        fila.exemplarDevolvido("E05", "2026-12-15");
        const passados = fila.expirar("2026-12-19");
        expect(passados.map((r) => [r.id, r.estado])).toEqual([
          [
            "R03",
            { tipo: "a_aguardar", exemplarId: "E05", guardadoAte: "2026-12-22" },
          ],
        ]);
        expect(fila.ativas.map((r) => r.id)).toEqual(["R03"]);
      });

      test("as cópias devolvidas não mudam o agregado", () => {
        const copia = fila.ativas[0];
        if (copia) copia.estado = { tipo: "expirada", data: "2026-12-15" };
        expect(fila.ativas[0]?.estado).toEqual({ tipo: "na_fila" });
      });
    });

Com bun run fila.ts:

    Fila: R01, R03
    R01 leitor 3: {"tipo":"a_aguardar","exemplarId":"E05","guardadoAte":"2026-12-18"}
    R03 leitor 1: {"tipo":"a_aguardar","exemplarId":"E05","guardadoAte":"2026-12-22"}
    Fila: R03

Com bun test fila.test.ts:

    bun test v1.5.0 (9749a871a)

    fila.test.ts:
    (pass) fila de reservas de L03 > a fila fica ordenada pela data da reserva [1.10ms]
    (pass) fila de reservas de L03 > um leitor não tem duas reservas ativas do mesmo livro [0.09ms]
    (pass) fila de reservas de L03 > o exemplar devolvido fica guardado 3 dias para o primeiro [0.15ms]
    (pass) fila de reservas de L03 > levantar dentro do prazo tira a reserva da fila [0.09ms]
    (pass) fila de reservas de L03 > levantar depois do prazo é recusado [0.03ms]
    (pass) fila de reservas de L03 > quando o prazo passa, o exemplar vai para o seguinte [0.08ms]
    (pass) fila de reservas de L03 > as cópias devolvidas não mudam o agregado [0.02ms]

     7 pass
     0 fail
     9 expect() calls
    Ran 7 tests across 1 file. [19.00ms]

**Critérios:** as três invariantes garantidas pela classe e testadas; o estado da reserva é uma união discriminada; a fila fica R01, R03 mesmo com as reservas entradas fora de ordem; as datas 2026-12-18 e 2026-12-22 estão certas; ninguém consegue mudar o agregado através das cópias; os testes passam.
