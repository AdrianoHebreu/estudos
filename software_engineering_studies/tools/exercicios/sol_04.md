### Exercício 17

| Excerto | Princípio violado | Correção |
|---|---|---|
| a) | DRY: o mesmo conhecimento (20 cêntimos por dia, teto de 500) em dois sítios | Uma função `calcularMulta` que lê `REGRAS`, chamada pelos dois |
| b) | Responsabilidade única e coesão: quatro razões para mudar (regra, email, PDF, base de dados) | O leitor fica com os dados e as regras; avisos, PDF e persistência vão para módulos próprios |
| c) | Lei de Deméter: o código percorre quatro objetos | Pedir a quem sabe, por exemplo `avisos.codigoPostalDoLeitor(reserva.leitorId)`, ou passar só o dado necessário |
| d) | Inversão de dependências: o serviço cria a sua dependência concreta | Uma interface `RepositorioDeReservas` recebida no construtor; o SQLite escolhe-se na raiz de composição |
| e) | Segregação de interfaces e YAGNI: o cliente depende de três métodos que não usa, feitos para um futuro imaginado | Uma interface `ExportadorCsv` com um só método; os outros formatos só quando houver quem os use |

**Critérios:** os cinco princípios identificados; cada correção diz o que muda de sítio e não apenas o nome do princípio.

### Exercício 18

O relógio passa a ser um parâmetro (podia ser também um campo de uma classe, recebido no construtor). As contas fazem-se em dias UTC, e a regra deixa de depender do dia em que corre. O ficheiro `aviso.ts`:

    import type { Emprestimo } from "../../00-Introducao/exemplos/biblioteca.ts";

    export interface Relogio {
      hoje(): string;
    }

    const MS_POR_DIA = 86_400_000;
    const dia = (data: string) => Date.parse(`${data}T00:00:00Z`) / MS_POR_DIA;

    export function avisoDePrazo(e: Emprestimo, relogio: Relogio): string | null {
      if (e.dataDevolucao !== null) return null;
      const faltam = dia(e.dataLimite) - dia(relogio.hoje());
      if (faltam < 0) return `O empréstimo ${e.id} está em atraso`;
      if (faltam === 2) return `O empréstimo ${e.id} termina dentro de 2 dias`;
      return null;
    }

    // O relógio verdadeiro só se cria aqui, na raiz de composição.
    if (import.meta.main) {
      const relogioDoSistema: Relogio = {
        hoje: () => new Date().toISOString().slice(0, 10),
      };
      console.log(`Hoje é ${relogioDoSistema.hoje()}`);
    }

O `aviso.test.ts`:

    import { expect, test } from "bun:test";
    import { carregarBiblioteca } from "../../00-Introducao/exemplos/biblioteca.ts";
    import { avisoDePrazo, type Relogio } from "./aviso.ts";

    const em = (dia: string): Relogio => ({ hoje: () => dia });
    const emprestimo = (id: string) => {
      const e = carregarBiblioteca().emprestimos.find((x) => x.id === id);
      if (e === undefined) throw new Error(`não existe ${id}`);
      return e;
    };

    test("dois dias antes da data-limite há aviso", () => {
      expect(avisoDePrazo(emprestimo("P09"), em("2026-12-22"))).toBe(
        "O empréstimo P09 termina dentro de 2 dias",
      );
    });

    test("noutros dias dentro do prazo não há aviso", () => {
      expect(avisoDePrazo(emprestimo("P09"), em("2026-12-15"))).toBeNull();
      expect(avisoDePrazo(emprestimo("P09"), em("2026-12-24"))).toBeNull();
    });

    test("depois da data-limite o aviso é de atraso", () => {
      expect(avisoDePrazo(emprestimo("P04"), em("2026-12-15"))).toBe(
        "O empréstimo P04 está em atraso",
      );
    });

    test("um empréstimo devolvido não tem aviso", () => {
      expect(avisoDePrazo(emprestimo("P08"), em("2026-12-15"))).toBeNull();
    });

Com bun test aviso.test.ts:

    bun test v1.5.0 (9749a871a)

    aviso.test.ts:
    (pass) dois dias antes da data-limite há aviso [0.48ms]
    (pass) noutros dias dentro do prazo não há aviso [0.08ms]
    (pass) depois da data-limite o aviso é de atraso [0.03ms]
    (pass) um empréstimo devolvido não tem aviso [0.86ms]

     4 pass
     0 fail
     5 expect() calls
    Ran 4 tests across 1 file. [24.00ms]

**Critérios:** nenhuma chamada a `new Date()` dentro da regra (só na raiz de composição); a interface `Relogio` tem um só método; os testes escolhem o dia e passam todos; o empréstimo devolvido não tem aviso.

### Exercício 19

As duas regras puras não leem nada de fora e testam-se com valores simples; a coordenação usa-as e não decide nada sozinha. Como `devolver` devolve um resultado em vez de escrever no ecrã, o balcão, o site e os testes usam-na da mesma maneira. O ficheiro `devolucao.ts`:

    import { diasDeAtraso } from "../../00-Introducao/exemplos/02-atraso.ts";
    import {
      type Biblioteca,
      carregarBiblioteca,
      type EstadoDoExemplar,
      REGRAS,
      type TipoDeLeitor,
    } from "../../00-Introducao/exemplos/biblioteca.ts";

    // Regra pura: a multa de um empréstimo.
    export function calcularMulta(
      tipo: TipoDeLeitor,
      dataLimite: string,
      dataDevolucao: string,
    ): number {
      const dias = diasDeAtraso(dataLimite, dataDevolucao);
      return Math.min(dias * REGRAS.multaPorDiaCent[tipo], REGRAS.multaMaximaCent);
    }

    // Regra pura: para onde vai o exemplar devolvido.
    export const estadoDepoisDaDevolucao = (
      haReservas: boolean,
    ): EstadoDoExemplar => (haReservas ? "reservado" : "disponivel");

    export interface Devolucao {
      emprestimoId: string;
      multaCent: number;
      estadoDoExemplar: EstadoDoExemplar;
    }

    // Coordenação: lê os dados, aplica as regras e regista a devolução.
    // Não escreve no ecrã: quem a chama decide como mostrar o resultado.
    export function devolver(
      b: Biblioteca,
      emprestimoId: string,
      hoje: string,
    ): Devolucao {
      const e = b.emprestimos.find((x) => x.id === emprestimoId);
      if (e === undefined || e.dataDevolucao !== null) {
        throw new Error(`${emprestimoId} não está ativo`);
      }
      const leitor = b.leitores.find((l) => l.id === e.leitorId);
      const exemplar = b.exemplares.find((x) => x.id === e.exemplarId);
      if (leitor === undefined || exemplar === undefined) {
        throw new Error(`${emprestimoId} tem dados incompletos`);
      }
      const haReservas = b.reservas.some((r) => r.livroId === exemplar.livroId);
      e.dataDevolucao = hoje;
      exemplar.estado = estadoDepoisDaDevolucao(haReservas);
      return {
        emprestimoId,
        multaCent: calcularMulta(leitor.tipo, e.dataLimite, hoje),
        estadoDoExemplar: exemplar.estado,
      };
    }

    if (import.meta.main) {
      const b = carregarBiblioteca();
      for (const [id, dia] of [
        ["P04", "2026-12-15"],
        ["P06", "2026-12-15"],
        ["P10", "2026-12-20"],
      ] as const) {
        const d = devolver(b, id, dia);
        console.log(`${id}: multa ${d.multaCent}, exemplar ${d.estadoDoExemplar}`);
      }
    }

O `devolucao.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { carregarBiblioteca } from "../../00-Introducao/exemplos/biblioteca.ts";
    import {
      calcularMulta,
      devolver,
      estadoDepoisDaDevolucao,
    } from "./devolucao.ts";

    describe("regras puras", () => {
      test("adulto: 20 cêntimos por dia, no máximo 500", () => {
        expect(calcularMulta("adulto", "2026-12-09", "2026-12-12")).toBe(60);
        expect(calcularMulta("adulto", "2026-10-15", "2026-12-01")).toBe(500);
      });

      test("infantil: 10 cêntimos por dia", () => {
        expect(calcularMulta("infantil", "2026-12-16", "2026-12-20")).toBe(40);
      });

      test("com reservas o exemplar fica reservado", () => {
        expect(estadoDepoisDaDevolucao(true)).toBe("reservado");
        expect(estadoDepoisDaDevolucao(false)).toBe("disponivel");
      });
    });

    describe("devolver", () => {
      test("a Eva devolve o P04 com 7 dias de atraso", () => {
        expect(devolver(carregarBiblioteca(), "P04", "2026-12-15")).toEqual({
          emprestimoId: "P04",
          multaCent: 140,
          estadoDoExemplar: "disponivel",
        });
      });

      test("o Filipe devolve o P06 e o E05 fica para a fila de L03", () => {
        const b = carregarBiblioteca();
        expect(devolver(b, "P06", "2026-12-15").estadoDoExemplar).toBe("reservado");
        expect(b.exemplares.find((x) => x.id === "E05")?.estado).toBe("reservado");
      });

      test("não se devolve duas vezes", () => {
        expect(() => devolver(carregarBiblioteca(), "P01", "2026-12-15")).toThrow(
          "não está ativo",
        );
      });
    });

Com bun run devolucao.ts:

    P04: multa 140, exemplar disponivel
    P06: multa 0, exemplar reservado
    P10: multa 40, exemplar disponivel

Com bun test devolucao.test.ts:

    bun test v1.5.0 (9749a871a)

    devolucao.test.ts:
    (pass) regras puras > adulto: 20 cêntimos por dia, no máximo 500 [0.19ms]
    (pass) regras puras > infantil: 10 cêntimos por dia [0.02ms]
    (pass) regras puras > com reservas o exemplar fica reservado [0.03ms]
    (pass) devolver > a Eva devolve o P04 com 7 dias de atraso [0.33ms]
    (pass) devolver > o Filipe devolve o P06 e o E05 fica para a fila de L03 [0.07ms]
    (pass) devolver > não se devolve duas vezes [0.11ms]

     6 pass
     0 fail
     9 expect() calls
    Ran 6 tests across 1 file. [21.00ms]

**Critérios:** as regras puras não recebem a biblioteca; `devolver` não escreve no ecrã; as multas são 140, 0 e 40; o E05 fica reservado; os testes passam.

### Exercício 20

Cada ajuste faz uma só coisa e devolve uma política nova, por isso combinam-se livremente e a política base nunca muda. Uma exceção nova (por exemplo, multa a metade para leitores com mais de 65 anos) é mais um ajuste, sem tocar nos outros. O ficheiro `politicas.ts`:

    // Composição: cada leitor tem uma política, e as políticas combinam-se
    // com funções pequenas, em vez de uma subclasse por combinação.
    import {
      REGRAS,
      type TipoDeLeitor,
    } from "../../00-Introducao/exemplos/biblioteca.ts";

    export interface Politica {
      readonly descricao: string;
      readonly limiteDeEmprestimos: number;
      readonly multaPorDiaCent: number;
      readonly multaMaximaCent: number;
    }

    export function politicaBase(tipo: TipoDeLeitor): Politica {
      return {
        descricao: tipo,
        limiteDeEmprestimos: REGRAS.limiteDeEmprestimos[tipo],
        multaPorDiaCent: REGRAS.multaPorDiaCent[tipo],
        multaMaximaCent: REGRAS.multaMaximaCent,
      };
    }

    export type Ajuste = (p: Politica) => Politica;

    export const comIsencaoDeMultas: Ajuste = (p) => ({
      ...p,
      descricao: `${p.descricao}, isento de multas`,
      multaPorDiaCent: 0,
    });

    export const comLimiteAlargado =
      (extra: number): Ajuste =>
      (p) => ({
        ...p,
        descricao: `${p.descricao}, limite +${extra}`,
        limiteDeEmprestimos: p.limiteDeEmprestimos + extra,
      });

    export function compor(base: Politica, ...ajustes: Ajuste[]): Politica {
      return ajustes.reduce((p, ajuste) => ajuste(p), base);
    }

    export function multaCent(p: Politica, diasDeAtraso: number): number {
      return Math.min(diasDeAtraso * p.multaPorDiaCent, p.multaMaximaCent);
    }

    if (import.meta.main) {
      const exemplos = [
        compor(politicaBase("adulto")),
        compor(politicaBase("infantil"), comLimiteAlargado(2)),
        compor(politicaBase("estudante"), comIsencaoDeMultas),
        compor(politicaBase("estudante"), comIsencaoDeMultas, comLimiteAlargado(4)),
      ];
      for (const p of exemplos) {
        console.log(
          `${p.descricao}: limite ${p.limiteDeEmprestimos}, ` +
            `multa de 47 dias ${multaCent(p, 47)}`,
        );
      }
    }

O `politicas.test.ts`:

    import { describe, expect, test } from "bun:test";
    import {
      comIsencaoDeMultas,
      comLimiteAlargado,
      compor,
      multaCent,
      politicaBase,
    } from "./politicas.ts";

    describe("políticas de leitor", () => {
      test("as políticas base seguem as regras da Biblioteca", () => {
        expect(politicaBase("adulto").limiteDeEmprestimos).toBe(5);
        expect(politicaBase("estudante").limiteDeEmprestimos).toBe(8);
        expect(politicaBase("infantil").multaPorDiaCent).toBe(10);
      });

      test("a multa tem o teto de 500 cêntimos", () => {
        expect(multaCent(politicaBase("adulto"), 47)).toBe(500);
        expect(multaCent(politicaBase("infantil"), 47)).toBe(470);
      });

      test("a isenção anula a multa sem mudar o limite", () => {
        const p = compor(politicaBase("estudante"), comIsencaoDeMultas);
        expect(multaCent(p, 10)).toBe(0);
        expect(p.limiteDeEmprestimos).toBe(8);
      });

      test("os ajustes combinam-se, por qualquer ordem", () => {
        const a = compor(
          politicaBase("infantil"),
          comIsencaoDeMultas,
          comLimiteAlargado(2),
        );
        const b = compor(
          politicaBase("infantil"),
          comLimiteAlargado(2),
          comIsencaoDeMultas,
        );
        expect(a.limiteDeEmprestimos).toBe(5);
        expect(b.limiteDeEmprestimos).toBe(5);
        expect(multaCent(a, 3)).toBe(multaCent(b, 3));
      });

      test("compor não altera a política base", () => {
        const base = politicaBase("adulto");
        compor(base, comIsencaoDeMultas);
        expect(base.multaPorDiaCent).toBe(20);
      });
    });

Com bun run politicas.ts:

    adulto: limite 5, multa de 47 dias 500
    infantil, limite +2: limite 5, multa de 47 dias 470
    estudante, isento de multas: limite 8, multa de 47 dias 0
    estudante, isento de multas, limite +4: limite 12, multa de 47 dias 0

Com bun test politicas.test.ts:

    bun test v1.5.0 (9749a871a)

    politicas.test.ts:
    (pass) políticas de leitor > as políticas base seguem as regras da Biblioteca [0.08ms]
    (pass) políticas de leitor > a multa tem o teto de 500 cêntimos [0.12ms]
    (pass) políticas de leitor > a isenção anula a multa sem mudar o limite [0.22ms]
    (pass) políticas de leitor > os ajustes combinam-se, por qualquer ordem [0.10ms]
    (pass) políticas de leitor > compor não altera a política base [0.02ms]

     5 pass
     0 fail
     11 expect() calls
    Ran 5 tests across 1 file. [24.00ms]

**Critérios:** nenhuma subclasse; os ajustes são funções de `Politica` para `Politica` e não alteram a original; o teto de 500 cêntimos é respeitado (o adulto com 47 dias paga 500, o infantil 470); a ordem dos ajustes não muda o resultado; os testes passam.
