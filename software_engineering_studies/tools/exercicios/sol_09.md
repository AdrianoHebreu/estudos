### Exercício 37

Os cheiros e as refatorizações que os tratam:

| Cheiro | Onde | Refatorização |
|---|---|---|
| Nomes de uma letra | `d`, `v`, `t`, `h`, `dl` | Renomear variável |
| Números mágicos | 86400000, 20, 10, 500 e 3 | Substituir por constante com nome |
| Lista longa de parâmetros | quatro strings seguidas, fáceis de trocar | Introduzir objeto parâmetro |
| Obsessão por primitivos | o tipo de leitor é uma `string` qualquer | Substituir primitivo por tipo |
| Código duplicado | a saudação escrita duas vezes | Extrair função |
| Regra escondida | a multa calculada no meio do texto | Extrair função |
| Valor especial | `""` quer dizer «sem aviso» | Fica registado como dívida (mudá-lo muda o comportamento) |

Os textos de caracterização saem de uma execução da função antiga (o ficheiro tem um bloco `import.meta.main` com os cinco casos). O aviso do Filipe, «acaba dentro de 0 dias», é estranho, mas é o que o código faz: o teste guarda-o e o comentário manda-o para a lista da dívida. A versão nova:

    // Exercício 37: o aviso de prazo, refatorizado sem mudar o texto
    export type TipoDeLeitor = "adulto" | "estudante" | "infantil";

    const MS_POR_DIA = 24 * 60 * 60 * 1000;
    const MULTA_POR_DIA_CENT: Readonly<Record<TipoDeLeitor, number>> = {
      adulto: 20,
      estudante: 20,
      infantil: 10,
    };
    const MULTA_MAXIMA_CENT = 500;
    const DIAS_DE_AVISO_ANTES = 3;

    export interface PedidoDeAviso {
      nome: string;
      dataLimite: string;
      hoje: string;
      tipo: TipoDeLeitor;
    }

    function diasDeAtraso(dataLimite: string, hoje: string): number {
      return (Date.parse(hoje) - Date.parse(dataLimite)) / MS_POR_DIA;
    }

    function multaCent(tipo: TipoDeLeitor, dias: number): number {
      return Math.min(dias * MULTA_POR_DIA_CENT[tipo], MULTA_MAXIMA_CENT);
    }

    function saudacao(nome: string): string {
      return `Caro(a) ${nome}, o empréstimo`;
    }

    // Devolve "" quando não há aviso, como o código antigo.
    export function textoDoAviso(pedido: PedidoDeAviso): string {
      const { nome, dataLimite, hoje, tipo } = pedido;
      const atraso = diasDeAtraso(dataLimite, hoje);
      if (atraso > 0) {
        const multa = (multaCent(tipo, atraso) / 100).toFixed(2);
        const texto = `está atrasado ${atraso} dias. Multa: ${multa} euros.`;
        return `${saudacao(nome)} ${texto}`;
      }
      if (-atraso < DIAS_DE_AVISO_ANTES) {
        return `${saudacao(nome)} acaba dentro de ${-atraso} dias.`;
      }
      return "";
    }

Os testes, em `exercicio-37.test.ts`, correm contra as duas versões:

    import { describe, expect, test } from "bun:test";
    import { aviso } from "./exercicio-37-antigo.ts";
    import { textoDoAviso, type TipoDeLeitor } from "./exercicio-37.ts";

    // Textos copiados de uma execução de exercicio-37-antigo.ts.
    const casos: [string, string, string, TipoDeLeitor, string][] = [
      [
        "Eva",
        "2026-12-08",
        "2026-12-15",
        "estudante",
        "Caro(a) Eva, o empréstimo está atrasado 7 dias. Multa: 1.40 euros.",
      ],
      [
        "Henrique",
        "2026-12-16",
        "2027-03-01",
        "infantil",
        "Caro(a) Henrique, o empréstimo está atrasado 75 dias. Multa: 5.00 euros.",
      ],
      [
        "Ana",
        "2026-12-24",
        "2026-12-22",
        "adulto",
        "Caro(a) Ana, o empréstimo acaba dentro de 2 dias.",
      ],
      // Estranho, mas é o que o código faz hoje: fica na lista da dívida.
      [
        "Filipe",
        "2026-12-15",
        "2026-12-15",
        "adulto",
        "Caro(a) Filipe, o empréstimo acaba dentro de 0 dias.",
      ],
      ["Bruno", "2026-12-19", "2026-12-15", "estudante", ""],
    ];

    const versoes = [
      [
        "antiga",
        (n: string, dl: string, h: string, t: TipoDeLeitor) => aviso(n, dl, h, t),
      ],
      [
        "nova",
        (nome: string, dataLimite: string, hoje: string, tipo: TipoDeLeitor) =>
          textoDoAviso({ nome, dataLimite, hoje, tipo }),
      ],
    ] as const;

    describe.each(versoes)("aviso, versão %s", (_versao, avisar) => {
      test.each(casos)("%s, limite %s, hoje %s", (nome, dl, h, tipo, esperado) => {
        expect(avisar(nome, dl, h, tipo)).toBe(esperado);
      });
    });

Executa com bun test exercicio-37.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-37.test.ts:
    (pass) aviso, versão antiga > Eva, limite 2026-12-08, hoje 2026-12-15 [0.17ms]
    (pass) aviso, versão antiga > Henrique, limite 2026-12-16, hoje 2027-03-01 [0.01ms]
    (pass) aviso, versão antiga > Ana, limite 2026-12-24, hoje 2026-12-22
    (pass) aviso, versão antiga > Filipe, limite 2026-12-15, hoje 2026-12-15
    (pass) aviso, versão antiga > Bruno, limite 2026-12-19, hoje 2026-12-15
    (pass) aviso, versão nova > Eva, limite 2026-12-08, hoje 2026-12-15 [0.16ms]
    (pass) aviso, versão nova > Henrique, limite 2026-12-16, hoje 2027-03-01
    (pass) aviso, versão nova > Ana, limite 2026-12-24, hoje 2026-12-22
    (pass) aviso, versão nova > Filipe, limite 2026-12-15, hoje 2026-12-15
    (pass) aviso, versão nova > Bruno, limite 2026-12-19, hoje 2026-12-15

     10 pass
     0 fail
     10 expect() calls
    Ran 10 tests across 1 file. [18.00ms]

E as medidas, com bun lint --rule 'complexity: [warn, {max: 3}]' --rule 'max-params: warn' exercicio-37-antigo.ts exercicio-37.ts (cortei as linhas do código):

    warn: Function 'aviso' has too many parameters (4). Maximum allowed is 3.  @typescript-eslint/max-params
       at exercicio-37-antigo.ts:1:8

    warn: Function 'aviso' has a complexity of 5. Maximum allowed is 3.  complexity
       at exercicio-37-antigo.ts:1:8

    2 problems (0 errors, 2 warnings)
    Linted 2 files [8.12ms]

A versão nova não aparece: `textoDoAviso` tem complexidade 3 e um só parâmetro.

**Critérios:** a tabela tem pelo menos cinco cheiros com nomes de refatorizações do catálogo; os testes de caracterização foram escritos antes da versão nova e correm contra as duas; o texto de cada aviso fica igual, letra a letra, incluindo o «0 dias»; não sobra nenhum número mágico.

### Exercício 38

A versão nova é a mesma função com duas costuras: os dados e o dia passam a parâmetros da função pura `relatorio`, e o relógio entra na antiga como parâmetro opcional. No teu projeto editavas o próprio ficheiro; aqui ficam os dois lado a lado, para os testes de caracterização correrem contra ambos.

    // Exercício 38: abrir pontos de costura no relatório de atrasos
    import type { Emprestimo } from "./exercicio-38-antigo.ts";

    const emprestimos: Emprestimo[] = [
      { id: "P04", leitorId: 5, dataLimite: "2026-12-08", dataDevolucao: null },
      {
        id: "P05",
        leitorId: 3,
        dataLimite: "2026-12-09",
        dataDevolucao: "2026-12-12",
      },
      { id: "P06", leitorId: 6, dataLimite: "2026-12-15", dataDevolucao: null },
      { id: "P07", leitorId: 2, dataLimite: "2026-12-19", dataDevolucao: null },
      { id: "P10", leitorId: 8, dataLimite: "2026-12-16", dataDevolucao: null },
    ];

    export type Relogio = () => Date;

    // A função nova: os dados e o dia entram como parâmetros.
    export function relatorio(lista: readonly Emprestimo[], hoje: string): string {
      const linhas = lista
        .filter((e) => e.dataDevolucao === null && e.dataLimite < hoje)
        .map((e) => `${e.id} (leitor ${e.leitorId})\n`);
      return linhas.length === 0 ? "Sem atrasos." : linhas.join("");
    }

    // A assinatura antiga continua a funcionar para quem a chama, e o relógio
    // pode ser trocado nos testes (o valor por omissão é o do sistema).
    export function relatorioDeAtrasos(
      relogio: Relogio = () => new Date(),
    ): string {
      return relatorio(emprestimos, relogio().toISOString().slice(0, 10));
    }

Os testes, em `exercicio-38.test.ts`:

    import { afterEach, describe, expect, setSystemTime, test } from "bun:test";
    import { relatorioDeAtrasos as antigo } from "./exercicio-38-antigo.ts";
    import { relatorio, relatorioDeAtrasos as novo } from "./exercicio-38.ts";

    // Caracterização: sem costura, só mudando o relógio do sistema.
    describe.each([
      ["antiga", antigo],
      ["nova", () => novo()],
    ] as const)("relatorioDeAtrasos, versão %s", (_versao, relatorioDeAtrasos) => {
      afterEach(() => {
        setSystemTime();
      });

      test.each([
        ["2026-12-01T10:00:00Z", "Sem atrasos."],
        ["2026-12-15T10:00:00Z", "P04 (leitor 5)\n"],
        [
          "2026-12-17T10:00:00Z",
          "P04 (leitor 5)\nP06 (leitor 6)\nP10 (leitor 8)\n",
        ],
      ])("em %s", (instante, esperado) => {
        setSystemTime(new Date(instante));
        expect(relatorioDeAtrasos()).toBe(esperado);
      });
    });

    // Com as costuras, os testes novos já não precisam de mexer no relógio.
    describe("relatorio, com os dados e o dia como parâmetros", () => {
      test("um empréstimo que acaba hoje ainda não aparece", () => {
        const lista = [
          { id: "P20", leitorId: 1, dataLimite: "2027-01-05", dataDevolucao: null },
        ];
        expect(relatorio(lista, "2027-01-05")).toBe("Sem atrasos.");
      });

      test("um empréstimo já devolvido nunca aparece", () => {
        const lista = [
          {
            id: "P21",
            leitorId: 2,
            dataLimite: "2027-01-01",
            dataDevolucao: "2027-01-03",
          },
        ];
        expect(relatorio(lista, "2027-02-01")).toBe("Sem atrasos.");
      });

      test("o relógio entra pela costura nova", () => {
        expect(novo(() => new Date("2026-12-16T10:00:00Z"))).toBe(
          "P04 (leitor 5)\nP06 (leitor 6)\n",
        );
      });
    });

Executa com bun test exercicio-38.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-38.test.ts:
    (pass) relatorioDeAtrasos, versão antiga > em 2026-12-01T10:00:00Z [0.17ms]
    (pass) relatorioDeAtrasos, versão antiga > em 2026-12-15T10:00:00Z [0.02ms]
    (pass) relatorioDeAtrasos, versão antiga > em 2026-12-17T10:00:00Z
    (pass) relatorioDeAtrasos, versão nova > em 2026-12-01T10:00:00Z [0.18ms]
    (pass) relatorioDeAtrasos, versão nova > em 2026-12-15T10:00:00Z [0.03ms]
    (pass) relatorioDeAtrasos, versão nova > em 2026-12-17T10:00:00Z [0.01ms]
    (pass) relatorio, com os dados e o dia como parâmetros > um empréstimo que acaba hoje ainda não aparece [0.02ms]
    (pass) relatorio, com os dados e o dia como parâmetros > um empréstimo já devolvido nunca aparece [0.02ms]
    (pass) relatorio, com os dados e o dia como parâmetros > o relógio entra pela costura nova [0.03ms]

     9 pass
     0 fail
     9 expect() calls
    Ran 9 tests across 1 file. [37.00ms]

**Critérios:** os testes de caracterização usam `setSystemTime` e repõem o relógio no `afterEach`; correm contra as duas versões com os mesmos dias; quem chama `relatorioDeAtrasos()` sem argumentos não muda nada; os testes novos não tocam no relógio do sistema.

### Exercício 39

Com os testes escritos e o código ainda por mudar, o bun test ./09-Refatorizacao-e-Divida-Tecnica/exemplos/exercicio-39.test.ts falha nos dois testes de recusa (mostro o primeiro; cortei as linhas do código e a do caminho):

    error: expect(received).toBe(expected)

    Expected: "RECUSADO"
    Received: "RENOVADO ATE 2027-01-02"

    (fail) renovar, com a regra das reservas > recusa o P07, porque a Eva reservou o L05 [15.44ms]
    error: expect(received).toBe(expected)

A correção acrescenta uma função que encontra o livro do exemplar emprestado e procura reservas para ele, e uma linha no `renovar`. O comentário `// DÍVIDA:` sai, porque a dívida está paga. As partes que mudaram em `exercicio-39.ts`:

    // O livro é o do exemplar emprestado: as reservas são por livro.
    function livroTemReservas(b: Biblioteca, emprestimo: Emprestimo): boolean {
      const exemplar = b.exemplares.find((x) => x.id === emprestimo.exemplarId);
      return b.reservas.some((r) => r.livroId === exemplar?.livroId);
    }

    export function renovar(b: Biblioteca, id: string, dia: string): string {
      const emprestimo = emprestimoAtivo(b, id);
      if (!emprestimo) return "ERRO";
      const jaRenovou = emprestimo.renovacoes >= REGRAS.maxRenovacoes;
      if (jaRenovou || diasDeAtraso(emprestimo, dia) > 0) return "RECUSADO";
      if (livroTemReservas(b, emprestimo)) return "RECUSADO";

Os testes, em `exercicio-39.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { carregarBiblioteca } from "../../00-Introducao/exemplos/biblioteca.ts";
    import { renovar } from "./exercicio-39.ts";

    const porId = (b: ReturnType<typeof carregarBiblioteca>, id: string) =>
      b.emprestimos.find((e) => e.id === id);

    describe("renovar, com a regra das reservas", () => {
      test("recusa o P07, porque a Eva reservou o L05", () => {
        const b = carregarBiblioteca();
        expect(renovar(b, "P07", "2026-12-15")).toBe("RECUSADO");
        expect(porId(b, "P07")).toMatchObject({
          dataLimite: "2026-12-19",
          renovacoes: 0,
        });
      });

      test("recusa o P06, porque o L03 tem duas reservas", () => {
        expect(renovar(carregarBiblioteca(), "P06", "2026-12-14")).toBe("RECUSADO");
      });

      test("continua a renovar o P09, porque ninguém reservou o L08", () => {
        const resultado = renovar(carregarBiblioteca(), "P09", "2026-12-15");
        expect(resultado).toBe("RENOVADO ATE 2027-01-07");
      });

      test("renova o P07 quando a reserva do L05 deixa de existir", () => {
        const b = carregarBiblioteca();
        b.reservas = b.reservas.filter((r) => r.livroId !== "L05");
        expect(renovar(b, "P07", "2026-12-15")).toBe("RENOVADO ATE 2027-01-02");
      });
    });

Executa outra vez:

    bun test v1.5.0 (9749a871a)

    09-Refatorizacao-e-Divida-Tecnica\exemplos\exercicio-39.test.ts:
    (pass) renovar, com a regra das reservas > recusa o P07, porque a Eva reservou o L05 [0.50ms]
    (pass) renovar, com a regra das reservas > recusa o P06, porque o L03 tem duas reservas [0.06ms]
    (pass) renovar, com a regra das reservas > continua a renovar o P09, porque ninguém reservou o L08 [0.07ms]
    (pass) renovar, com a regra das reservas > renova o P07 quando a reserva do L05 deixa de existir [0.08ms]

     4 pass
     0 fail
     5 expect() calls
    Ran 4 tests across 1 file. [20.00ms]

Se correres os testes de caracterização do exemplo 03 contra esta versão (troquei o import de `./02-refatorizado.ts` por `./exercicio-39.ts` numa cópia do ficheiro), falha exatamente a linha que tinha o comentário «Contra a regra» (sem as linhas do código e do caminho):

    error: expect(received).toBe(expected)

    Expected: "RENOVADO ATE 2027-01-02"
    Received: "RECUSADO"

    (fail) tratar, versão refatorizado > P07 em 2026-12-15, renovar true: RENOVADO ATE 2027-01-02 [0.36ms]

     21 pass
     1 fail

É o que se quer: a única diferença de comportamento é a combinada. Os testes de caracterização cumpriram a sua função e, agora que o comportamento muda de propósito, a linha do P07 passa a esperar `RECUSADO` na versão nova (e fica como estava na herdada, se ela ainda existir). Uma alteração destas vai num commit à parte, com uma mensagem que diga que o comportamento mudou.

**Critérios:** os testes foram vistos a falhar antes da correção; a reserva procura-se pelo livro do exemplar, não pelo exemplar; um empréstimo recusado fica exatamente como estava; o teste do P09 prova que a correção não recusa tudo; a explicação distingue refatorizar (o 03 passa) de mudar o comportamento (o 03 muda, de propósito).

### Exercício 40

A marca no tipo faz com que uma `string` qualquer não passe por `DataISO` sem passar por `dataISO`, que verifica se a data existe. A janela deslizante experimenta primeiro o século 21 e recua para o 20 se a data cair no futuro: em 2026, «20» é 2020 e «27» é 1927, e em 2027 um «27» que já passou passa a ser 2027 sem ninguém mexer no código, o que uma janela fixa não faz. Tem um limite, que fica escrito na lista da dívida: parte do princípio de que nenhum leitor tem 100 anos ou mais (uma leitora nascida em maio de 1920 seria lida como 2020). A correção completa é o sistema antigo exportar os quatro dígitos.

    // Exercício 40: migrar datas de nascimento com o ano em dois dígitos
    export type DataISO = string & { readonly marca: "DataISO" };

    // A única porta de entrada para uma DataISO: só passa uma data real.
    export function dataISO(texto: string): DataISO | null {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(texto)) return null;
      const instante = new Date(`${texto}T00:00:00Z`);
      if (Number.isNaN(instante.getTime())) return null;
      // O Date aceita 2027-02-29 e passa-o a 1 de março: compara o texto.
      const real = instante.toISOString().slice(0, 10) === texto;
      return real ? (texto as DataISO) : null;
    }

    // Janela deslizante: o século mais recente que não dá uma data no futuro.
    export function converterNascimento(
      antiga: string,
      hoje: DataISO,
    ): DataISO | null {
      const partes = /^(\d{2})\/(\d{2})\/(\d{2})$/.exec(antiga);
      if (!partes) return null;
      const [, dia, mes, aa] = partes;
      for (const seculo of ["20", "19"]) {
        const data = dataISO(`${seculo}${aa}-${mes}-${dia}`);
        if (data !== null && data <= hoje) return data;
      }
      return null;
    }

    export interface LeitorMigrado {
      nome: string;
      nascimento: DataISO;
    }

    export interface Migracao {
      migrados: LeitorMigrado[];
      rejeitadas: string[];
    }

    // Cada linha do sistema antigo: "nome;DD/MM/AA".
    export function migrar(linhas: readonly string[], hoje: DataISO): Migracao {
      const resultado: Migracao = { migrados: [], rejeitadas: [] };
      for (const linha of linhas) {
        const [nome = "", antiga = ""] = linha.split(";");
        const nascimento = converterNascimento(antiga, hoje);
        if (nome.trim() === "" || nascimento === null) {
          resultado.rejeitadas.push(linha);
        } else {
          resultado.migrados.push({ nome: nome.trim(), nascimento });
        }
      }
      return resultado;
    }

    if (import.meta.main) {
      const hoje = dataISO("2026-12-15");
      if (hoje === null) throw new Error("data de hoje inválida");
      const { migrados, rejeitadas } = migrar(
        [
          "Diogo Martins;03/05/18",
          "Henrique Almeida;20/02/20",
          "Carla Mendes;11/09/79",
          "Leitor de Teste;29/02/27",
          "Avó Rosa;24/12/26",
          ";01/01/01",
        ],
        hoje,
      );
      for (const l of migrados) console.log(`${l.nome}: ${l.nascimento}`);
      console.log(`rejeitadas: ${JSON.stringify(rejeitadas)}`);
    }

Os testes, em `exercicio-40.test.ts`:

    import { describe, expect, test } from "bun:test";
    import {
      converterNascimento,
      dataISO,
      migrar,
      type DataISO,
    } from "./exercicio-40.ts";

    const HOJE = "2026-12-15" as DataISO;

    describe("converterNascimento, a 2026-12-15", () => {
      test.each([
        ["03/05/18", "2018-05-03"],
        ["20/02/20", "2020-02-20"],
        ["15/12/26", "2026-12-15"],
        ["16/12/26", "1926-12-16"],
        ["01/01/27", "1927-01-01"],
        ["11/09/79", "1979-09-11"],
        ["29/02/00", "2000-02-29"],
      ])("%s dá %s", (antiga, esperada) => {
        expect(converterNascimento(antiga, HOJE)).toBe(esperada as DataISO);
      });

      test.each([["31/04/90"], ["29/02/27"], ["1/2/03"], ["03-05-18"], [""]])(
        "%p é recusada",
        (antiga) => {
          expect(converterNascimento(antiga, HOJE)).toBeNull();
        },
      );
    });

    test("dataISO só aceita datas reais", () => {
      expect(dataISO("2028-02-29")).toBe("2028-02-29" as DataISO);
      expect(dataISO("2027-02-29")).toBeNull();
      expect(dataISO("2026-13-01")).toBeNull();
    });

    test("migrar separa as linhas boas das rejeitadas", () => {
      const { migrados, rejeitadas } = migrar(
        ["Diogo Martins;03/05/18", "Avó Rosa;24/12/26", ";01/01/01", "sem data"],
        HOJE,
      );
      expect(migrados).toEqual([
        { nome: "Diogo Martins", nascimento: "2018-05-03" as DataISO },
        { nome: "Avó Rosa", nascimento: "1926-12-24" as DataISO },
      ]);
      expect(rejeitadas).toEqual([";01/01/01", "sem data"]);
    });

A primeira versão desta solução não tinha a linha do `Number.isNaN`, e o teste do mês 13 encontrou o defeito: o `new Date` de uma data impossível dá uma data inválida, e o `toISOString()` rebenta em vez de devolver texto (sem as linhas do código e do caminho):

    RangeError: Invalid Date
    (fail) dataISO só aceita datas reais [0.47ms]

Com a linha acrescentada, executa com bun test exercicio-40.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-40.test.ts:
    (pass) converterNascimento, a 2026-12-15 > 03/05/18 dá 2018-05-03 [0.42ms]
    (pass) converterNascimento, a 2026-12-15 > 20/02/20 dá 2020-02-20 [0.02ms]
    (pass) converterNascimento, a 2026-12-15 > 15/12/26 dá 2026-12-15
    (pass) converterNascimento, a 2026-12-15 > 16/12/26 dá 1926-12-16
    (pass) converterNascimento, a 2026-12-15 > 01/01/27 dá 1927-01-01
    (pass) converterNascimento, a 2026-12-15 > 11/09/79 dá 1979-09-11
    (pass) converterNascimento, a 2026-12-15 > 29/02/00 dá 2000-02-29
    (pass) converterNascimento, a 2026-12-15 > "31/04/90" é recusada [0.04ms]
    (pass) converterNascimento, a 2026-12-15 > "29/02/27" é recusada
    (pass) converterNascimento, a 2026-12-15 > "1/2/03" é recusada
    (pass) converterNascimento, a 2026-12-15 > "03-05-18" é recusada
    (pass) converterNascimento, a 2026-12-15 > "" é recusada
    (pass) dataISO só aceita datas reais [0.02ms]
    (pass) migrar separa as linhas boas das rejeitadas [0.19ms]

     14 pass
     0 fail
     17 expect() calls
    Ran 14 tests across 1 file. [23.00ms]

E a migração das linhas de exemplo, com bun run exercicio-40.ts:

    Diogo Martins: 2018-05-03
    Henrique Almeida: 2020-02-20
    Carla Mendes: 1979-09-11
    Avó Rosa: 1926-12-24
    rejeitadas: ["Leitor de Teste;29/02/27",";01/01/01"]

**Critérios:** só `dataISO` cria valores do tipo `DataISO`; «20/02/20» dá 2020 e «16/12/26» dá 1926; o 29 de fevereiro só passa em anos bissextos; datas impossíveis e formatos errados são recusados sem exceções; as linhas rejeitadas ficam guardadas para alguém as ver, em vez de desaparecerem.
