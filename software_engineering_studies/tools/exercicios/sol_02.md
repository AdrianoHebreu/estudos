### Exercício 9

Os funcionais dizem o que o sistema faz; os não funcionais, quão bem. Um não funcional só está bem escrito quando se sabe como o testar.

| Nº | Tipo | Versão mensurável (para os não funcionais) |
|---|---|---|
| 1 | Funcional | Já é verificável como está |
| 2 | Não funcional (desempenho) | 95% das pesquisas no catálogo respondem em menos de 300 ms com 50 utilizadores ao mesmo tempo, medido com um teste de carga |
| 3 | Funcional | Já é verificável como está |
| 4 | Não funcional (disponibilidade) | Disponível 99,5% do tempo em cada mês, fora das janelas de manutenção anunciadas com 48 horas de antecedência |
| 5 | Não funcional (segurança e privacidade) | Os emails dos leitores só são visíveis para bibliotecários autenticados; as passwords guardam-se com argon2id; cada acesso a dados pessoais fica registado |
| 6 | Funcional | Já é verificável como está |
| 7 | Não funcional (usabilidade) | Um bibliotecário novo regista uma devolução sem ajuda em menos de 30 segundos, em 9 de cada 10 tentativas, num teste com cinco bibliotecários |

**Critérios:** os três funcionais (1, 3 e 6) e os quatro não funcionais bem identificados; cada versão mensurável tem um número, a condição em que se mede e uma forma de verificar.

### Exercício 10

Uma resposta-modelo (há outras certas):

    H09 · Reservar um livro
    Como leitor,
    quero reservar um livro que está todo emprestado,
    para o levantar assim que um exemplar for devolvido.

A lista INVEST: independente (usa os empréstimos que já existem), negociável (o texto do aviso ainda se combina), valiosa (o leitor não tem de ir perguntar ao balcão), estimável, pequena (cabe num sprint se os avisos ficarem noutra história) e testável (pelos cenários).

    Funcionalidade: Reservar um livro

      Cenário: reserva de um livro sem exemplares disponíveis
        Dado que o único exemplar de A Cidade e as Serras está emprestado
        E que a Carla e a Ana já o reservaram
        Quando o Filipe reserva A Cidade e as Serras a 2026-12-15
        Então o Filipe fica em terceiro lugar na fila

      Cenário: o leitor já tem uma reserva do mesmo livro
        Dado que a Eva reservou Bichos a 2026-12-10
        Quando a Eva reserva Bichos outra vez
        Então a reserva é recusada com «já tens uma reserva deste livro»

      Cenário: há um exemplar disponível
        Dado que o exemplar E03 de Os Maias está disponível
        Quando a Ana reserva Os Maias
        Então a reserva é recusada com «há um exemplar disponível para requisitar»

      Cenário: leitor bloqueado
        Dado que a Gabriela tem 5,00 € de multas por pagar
        Quando a Gabriela reserva A Cidade e as Serras
        Então a reserva é recusada com «tens multas por pagar»

      Cenário: devolução com fila de reservas
        Dado que a Carla é a primeira da fila de A Cidade e as Serras
        Quando o Filipe devolve o exemplar E05 a 2026-12-15
        Então o E05 fica reservado para a Carla até 2026-12-18
        E a Carla recebe um aviso

**Critérios:** a história tem papel, objetivo e benefício; a verificação INVEST é feita letra a letra; os cenários usam dados concretos e as palavras-chave em português; há pelo menos um caso de recusa e um caso-limite (a reserva repetida ou o prazo de 3 dias).

### Exercício 11

Primeiro escolhe-se o que torna a versão inútil se faltar, até 18 pontos; depois enche-se o resto da capacidade, deixando margem; o que não cabe fica escrito como Won't.

| Grupo | Pedidos | Pontos | Porquê |
|---|---|---|---|
| Must | A, G, I | 13 | A renovação é o objetivo da versão; a acessibilidade e o RGPD são obrigações que não se adiam |
| Should | B, E | 8 | Importantes, mas hoje há alternativa: o leitor vê a data no talão, e o tutor acompanha ao balcão |
| Could | H, F | 5 | Úteis, mas raros ou só para a direção |
| Won't (desta vez) | C, D | 29 | Não cabem: só a aplicação móvel ocupa mais de dois terços da capacidade |

Planeados: 26 de 30 pontos, com 4 de margem. Se o sprint correr mal, caem primeiro os Could e depois os Should, e os Must continuam a caber.

**Critérios:** os Must somam 18 pontos ou menos; o total planeado não passa de 30; o Won't está escrito; cada escolha tem uma justificação ligada ao valor ou a uma obrigação.

### Exercício 12

Cada critério vira uma verificação na função, pela ordem em que o bibliotecário as faria, e um teste com o mesmo identificador. As multas calculam-se a partir dos empréstimos devolvidos, com o limite por empréstimo, e descontam-se os pagamentos. O ficheiro `requisitar.ts`:

    import { diasDeAtraso } from "../../00-Introducao/exemplos/02-atraso.ts";
    import {
      type Biblioteca,
      REGRAS,
    } from "../../00-Introducao/exemplos/biblioteca.ts";

    export type Decisao = { ok: true } | { ok: false; motivo: string };

    // Multas por pagar: as dos empréstimos devolvidos, menos os pagamentos.
    export function multasPorPagarCent(b: Biblioteca, leitorId: number): number {
      const leitor = b.leitores.find((l) => l.id === leitorId);
      if (leitor === undefined) return 0;
      let total = 0;
      for (const e of b.emprestimos) {
        if (e.leitorId !== leitorId || e.dataDevolucao === null) continue;
        const dias = diasDeAtraso(e.dataLimite, e.dataDevolucao);
        const multa = dias * REGRAS.multaPorDiaCent[leitor.tipo];
        total += Math.min(multa, REGRAS.multaMaximaCent);
      }
      const pago = b.pagamentos
        .filter((p) => p.leitorId === leitorId)
        .reduce((soma, p) => soma + p.valorCent, 0);
      return total - pago;
    }

    export function podeRequisitar(
      b: Biblioteca,
      leitorId: number,
      exemplarId: string,
      hoje: string,
    ): Decisao {
      const leitor = b.leitores.find((l) => l.id === leitorId);
      if (leitor === undefined) return { ok: false, motivo: "leitor inexistente" };
      const exemplar = b.exemplares.find((x) => x.id === exemplarId);
      if (exemplar?.estado !== "disponivel") {
        return { ok: false, motivo: "exemplar não disponível" };
      }
      const ativos = b.emprestimos.filter(
        (e) => e.leitorId === leitorId && e.dataDevolucao === null,
      );
      if (ativos.some((e) => diasDeAtraso(e.dataLimite, hoje) > 0)) {
        return { ok: false, motivo: "tem um empréstimo em atraso" };
      }
      if (multasPorPagarCent(b, leitorId) >= REGRAS.bloqueioMultasCent) {
        return { ok: false, motivo: "tem multas por pagar" };
      }
      if (ativos.length >= REGRAS.limiteDeEmprestimos[leitor.tipo]) {
        return { ok: false, motivo: "atingiu o limite de empréstimos" };
      }
      return { ok: true };
    }

E o `requisitar.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { carregarBiblioteca } from "../../00-Introducao/exemplos/biblioteca.ts";
    import { multasPorPagarCent, podeRequisitar } from "./requisitar.ts";

    const HOJE = "2026-12-15";

    describe("H03 · requisitar um exemplar", () => {
      test("CA1 · leitor sem impedimentos e exemplar disponível: aceite", () => {
        const b = carregarBiblioteca();
        expect(podeRequisitar(b, 1, "E02", HOJE)).toEqual({ ok: true });
      });

      test("CA2 · com um empréstimo em atraso: recusado", () => {
        const b = carregarBiblioteca();
        expect(podeRequisitar(b, 5, "E02", HOJE)).toEqual({
          ok: false,
          motivo: "tem um empréstimo em atraso",
        });
      });

      test("CA3 · com 2,00 € ou mais de multas por pagar: recusado", () => {
        const b = carregarBiblioteca();
        expect(multasPorPagarCent(b, 7)).toBe(500);
        expect(podeRequisitar(b, 7, "E02", HOJE)).toEqual({
          ok: false,
          motivo: "tem multas por pagar",
        });
      });

      test("CA4 · com multas abaixo de 2,00 €: aceite", () => {
        const b = carregarBiblioteca();
        expect(multasPorPagarCent(b, 3)).toBe(60);
        expect(podeRequisitar(b, 3, "E02", HOJE)).toEqual({ ok: true });
      });

      test("CA5 · exemplar em reparação: recusado", () => {
        const b = carregarBiblioteca();
        expect(podeRequisitar(b, 1, "E07", HOJE)).toEqual({
          ok: false,
          motivo: "exemplar não disponível",
        });
      });

      test("CA6 · leitor infantil com 3 empréstimos ativos: recusado", () => {
        const b = carregarBiblioteca();
        for (const exemplarId of ["E03", "E04", "E10"]) {
          b.emprestimos.push({
            id: `X-${exemplarId}`,
            exemplarId,
            leitorId: 4,
            dataEmprestimo: "2026-12-10",
            dataLimite: "2026-12-24",
            dataDevolucao: null,
            renovacoes: 0,
          });
        }
        expect(podeRequisitar(b, 4, "E14", HOJE)).toEqual({
          ok: false,
          motivo: "atingiu o limite de empréstimos",
        });
      });
    });

Com bun test requisitar.test.ts:

    bun test v1.5.0 (9749a871a)

    requisitar.test.ts:
    (pass) H03 · requisitar um exemplar > CA1 · leitor sem impedimentos e exemplar disponível: aceite [0.59ms]
    (pass) H03 · requisitar um exemplar > CA2 · com um empréstimo em atraso: recusado [0.05ms]
    (pass) H03 · requisitar um exemplar > CA3 · com 2,00 € ou mais de multas por pagar: recusado [0.04ms]
    (pass) H03 · requisitar um exemplar > CA4 · com multas abaixo de 2,00 €: aceite [0.69ms]
    (pass) H03 · requisitar um exemplar > CA5 · exemplar em reparação: recusado [0.06ms]
    (pass) H03 · requisitar um exemplar > CA6 · leitor infantil com 3 empréstimos ativos: recusado [0.15ms]

     6 pass
     0 fail
     8 expect() calls
    Ran 6 tests across 1 file. [33.00ms]

O CA6 acrescenta os empréstimos a uma cópia dos dados: cada chamada a `carregarBiblioteca()` devolve uma cópia nova, por isso os testes não se afetam uns aos outros.

**Critérios:** os seis critérios têm um teste cada, com o identificador no nome; a multa respeita o máximo de 500 cêntimos e desconta os pagamentos (a Gabriela tem 500, a Carla 60, o Bruno 0); o limite depende do tipo de leitor; a data de hoje entra como parâmetro; os testes passam.
