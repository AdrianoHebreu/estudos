### Exercício 1

Uma resposta-modelo:

| Situação | Resposta | Porquê |
|---|---|---|
| 1. Renomear fotografias | Basta programar | Usa-o uma pessoa, uma vez; se falhar, corre-se outra vez |
| 2. Biblioteca municipal | Engenharia | Dez anos de mudanças, uma equipa que muda e dados de pessoas |
| 3. Protótipo para amanhã | Basta programar | Vai ser deitado fora; o risco é baixo, desde que ninguém o ponha em produção |
| 4. Marcação de consultas | Engenharia | Muitos utilizadores, dados de saúde, disponibilidade e segurança |
| 5. Folha de cálculo pessoal | Basta programar | Uma pessoa, pouca escala, erros com pouco impacto |
| 6. Bomba de insulina | Engenharia, com o rigor mais alto | Um defeito pode matar; há normas e certificação |

**Critérios:** a justificação usa pelo menos uma das dimensões (tempo, pessoas, escala, risco) e reconhece que o protótipo deixa de ser «só programar» se acabar por ir para produção.

### Exercício 2

| Problema | Área do SWEBOK | Módulo |
|---|---|---|
| 1. Faz o que pediu, não o que precisava | Requisitos | 02 |
| 2. Uma alteração partiu três ecrãs | Testes (e Manutenção) | 07, 08 e 09 |
| 3. Que versão está em produção? | Gestão de configuração | 10 e 11 |
| 4. Passwords em texto simples | Segurança | 13 |
| 5. O servidor parou de noite | Operações | 13 |
| 6. Custa o dobro do previsto | Gestão da engenharia de software e Economia | 01 |

**Critérios:** as seis áreas certas; no problema 2 aceita-se Testes, Qualidade ou Manutenção, desde que se explique que faltaram testes automáticos.

### Exercício 3

A ideia é a mesma do exemplo 02: converter a data em milissegundos em UTC, somar os dias e voltar a texto com `toISOString`, que também está em UTC. O último teste compara a função com os dados reais e encontra o empréstimo renovado.

    const MS_POR_DIA = 24 * 60 * 60 * 1000;

    export function dataLimite(dataEmprestimo: string, dias = 14): string {
      const inicio = Date.parse(`${dataEmprestimo}T00:00:00Z`);
      return new Date(inicio + dias * MS_POR_DIA).toISOString().slice(0, 10);
    }

Os testes:

    import { describe, expect, test } from "bun:test";
    import { carregarBiblioteca } from "../../00-Introducao/exemplos/biblioteca.ts";
    import { dataLimite } from "./ex03.ts";

    describe("dataLimite", () => {
      test("soma 14 dias dentro do mesmo mês", () => {
        expect(dataLimite("2026-12-05")).toBe("2026-12-19");
      });

      test("passa para o mês seguinte", () => {
        expect(dataLimite("2026-10-20")).toBe("2026-11-03");
      });

      test("passa para o ano seguinte", () => {
        expect(dataLimite("2026-12-20")).toBe("2027-01-03");
      });

      test("conta o 29 de fevereiro dos anos bissextos", () => {
        expect(dataLimite("2028-02-20")).toBe("2028-03-05");
        expect(dataLimite("2027-02-20")).toBe("2027-03-06");
      });

      test("bate certo com os dados, exceto nos empréstimos renovados", () => {
        const { emprestimos } = carregarBiblioteca();
        const diferentes = emprestimos
          .filter((e) => dataLimite(e.dataEmprestimo) !== e.dataLimite)
          .map((e) => `${e.id} (${e.renovacoes} renovação)`);
        expect(diferentes).toEqual(["P04 (1 renovação)"]);
      });
    });

Com bun test treino/ex03:

    treino\ex03\ex03.test.ts:
    (pass) dataLimite > soma 14 dias dentro do mesmo mês [0.62ms]
    (pass) dataLimite > passa para o mês seguinte [0.11ms]
    (pass) dataLimite > passa para o ano seguinte [0.06ms]
    (pass) dataLimite > conta o 29 de fevereiro dos anos bissextos [0.07ms]
    (pass) dataLimite > bate certo com os dados, exceto nos empréstimos renovados [1.32ms]

     5 pass
     0 fail
     6 expect() calls

**Critérios:** a função trabalha em UTC (com new Date("2026-12-05") e getDate em hora local, o resultado pode mudar com o fuso horário); os cinco casos passam; a comparação com os dados encontra só o P04.

### Exercício 4

A função junta três regras: o fim do atraso é a devolução ou, se ainda não houve, hoje; a taxa depende do tipo de leitor; o resultado nunca passa do máximo. Os números vêm todos de `REGRAS`, por isso uma mudança de regra faz-se num só sítio.

    import {
      carregarBiblioteca,
      REGRAS,
      type Emprestimo,
      type TipoDeLeitor,
    } from "../../00-Introducao/exemplos/biblioteca.ts";
    import { diasDeAtraso } from "../../00-Introducao/exemplos/02-atraso.ts";

    export function multaCent(
      emprestimo: Emprestimo,
      tipo: TipoDeLeitor,
      hoje: string,
    ): number {
      const fim = emprestimo.dataDevolucao ?? hoje;
      const dias = diasDeAtraso(emprestimo.dataLimite, fim);
      const multa = dias * REGRAS.multaPorDiaCent[tipo];
      return Math.min(multa, REGRAS.multaMaximaCent);
    }

    function euros(cent: number): string {
      return `${(cent / 100).toFixed(2).replace(".", ",")} €`;
    }

    if (import.meta.main) {
      const biblioteca = carregarBiblioteca();
      const hoje = biblioteca.dataDeReferencia;
      for (const emprestimo of biblioteca.emprestimos) {
        const leitor = biblioteca.leitores.find(
          (l) => l.id === emprestimo.leitorId,
        );
        if (!leitor) continue;
        const multa = multaCent(emprestimo, leitor.tipo, hoje);
        if (multa > 0) {
          const estado = emprestimo.dataDevolucao ? "devolvido" : "ativo";
          console.log(
            `${emprestimo.id} ${leitor.nome} (${estado}): ${euros(multa)}`,
          );
        }
      }
    }

Os testes, com uma função auxiliar que constrói o empréstimo:

    import { describe, expect, test } from "bun:test";
    import type { TipoDeLeitor } from "../../00-Introducao/exemplos/biblioteca.ts";
    import { multaCent } from "./ex04.ts";

    const HOJE = "2026-12-15";

    // Multa de um empréstimo de teste com a data-limite e a devolução dadas.
    function multa(limite: string, devolucao: string | null, tipo: TipoDeLeitor) {
      const emprestimo = {
        id: "T01",
        exemplarId: "E01",
        leitorId: 1,
        dataEmprestimo: "2026-11-01",
        dataLimite: limite,
        dataDevolucao: devolucao,
        renovacoes: 0,
      };
      return multaCent(emprestimo, tipo, HOJE);
    }

    describe("multaCent", () => {
      test("sem atraso não há multa", () => {
        expect(multa("2026-11-15", "2026-11-15", "adulto")).toBe(0);
      });

      test("20 cêntimos por dia para adultos e estudantes", () => {
        expect(multa("2026-11-03", "2026-11-10", "estudante")).toBe(140);
      });

      test("10 cêntimos por dia para leitores infantis", () => {
        expect(multa("2026-11-03", "2026-11-10", "infantil")).toBe(70);
      });

      test("nunca passa de 5,00 €", () => {
        expect(multa("2026-10-15", "2026-12-01", "adulto")).toBe(500);
      });

      test("um empréstimo ativo conta até hoje", () => {
        expect(multa("2026-12-08", null, "estudante")).toBe(140);
      });
    });

Com bun run treino/ex04/ex04.ts:

    P02 Bruno Costa (devolvido): 1,40 €
    P04 Eva Rodrigues (ativo): 1,40 €
    P05 Carla Mendes (devolvido): 0,60 €
    P08 Gabriela Lopes (devolvido): 5,00 €

E bun test treino/ex04 dá 5 pass, 0 fail.

**Critérios:** usa `REGRAS` e `diasDeAtraso` em vez de números soltos; trata o empréstimo ativo com `??` (ou equivalente); aplica o máximo de 500 cêntimos; mostra os valores em euros com vírgula; os cinco testes passam.
