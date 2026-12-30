### Exercício 45

Uma função pequena cria cada implantação, para a lista caber em poucas linhas, e a mediana resiste melhor do que a média a uma implantação fora do normal (a I11 levou um commit de três dias antes).

    // Exercício 45: as métricas DORA de uma semana de implantações
    interface Implantacao {
      em: string;
      primeiroCommit: string;
      recuperadaEm: string | null; // só nas que falharam
      naoPlaneada: boolean;
    }

    function imp(
      em: string,
      primeiroCommit: string,
      recuperadaEm: string | null = null,
      naoPlaneada = false,
    ): Implantacao {
      return { em, primeiroCommit, recuperadaEm, naoPlaneada };
    }

    const semana = [
      imp("2026-12-14T09:00Z", "2026-12-11T16:00Z"), // I11
      imp("2026-12-14T15:00Z", "2026-12-14T10:00Z", "2026-12-14T15:45Z"), // I12
      imp("2026-12-14T16:10Z", "2026-12-14T15:50Z", null, true), // I13
      imp("2026-12-16T11:00Z", "2026-12-16T03:00Z"), // I14
      imp("2026-12-17T10:00Z", "2026-12-16T18:00Z", "2026-12-17T10:15Z"), // I15
      imp("2026-12-18T14:00Z", "2026-12-18T12:00Z"), // I16
    ];

    const minutos = (de: string, ate: string) =>
      (Date.parse(ate) - Date.parse(de)) / 60_000;

    function mediana(valores: number[]): number {
      const v = [...valores].sort((a, b) => a - b);
      const meio = Math.floor(v.length / 2);
      if (v.length % 2 === 1) return v[meio] ?? 0;
      return ((v[meio - 1] ?? 0) + (v[meio] ?? 0)) / 2;
    }

    const falhadas = semana.filter((i) => i.recuperadaEm !== null);
    const leadTime = mediana(semana.map((i) => minutos(i.primeiroCommit, i.em)));
    const recuperacao = mediana(
      falhadas.map((i) => minutos(i.em, i.recuperadaEm ?? i.em)),
    );
    const naoPlaneadas = semana.filter((i) => i.naoPlaneada).length;
    const pct = (n: number) => `${Math.round((n / semana.length) * 100)} %`;
    const horas = String(leadTime / 60).replace(".", ",");

    console.log(`Frequência de implantação: ${semana.length} por semana`);
    console.log(`Lead time de alteração (mediana): ${horas} h`);
    console.log(`Recuperação de implantação falhada: ${recuperacao} min`);
    console.log(`Taxa de falhas das alterações: ${pct(falhadas.length)}`);
    console.log(`Taxa de retrabalho: ${pct(naoPlaneadas)}`);

Saída de bun run dora.ts:

    Frequência de implantação: 6 por semana
    Lead time de alteração (mediana): 6,5 h
    Recuperação de implantação falhada: 30 min
    Taxa de falhas das alterações: 33 %
    Taxa de retrabalho: 17 %

**Critérios:** as cinco métricas com os valores certos; a mediana calculada com a lista ordenada (com seis valores, a média dos dois do meio: 5 h e 8 h); as datas tratadas como UTC; a taxa de falhas conta as implantações que falharam (I12 e I15), não a correção I13.

### Exercício 46

A data de remoção transforma a flag numa dívida com prazo: depois dele, a funcionalidade desliga-se e `flagsExpiradas` dá ao pipeline uma lista para avisar a equipa. As datas ISO comparam-se como texto.

    // Exercício 46: flags por tipo de leitor e com data de remoção
    type TipoDeLeitor = "adulto" | "estudante" | "infantil";

    export interface Flag {
      readonly nome: string;
      readonly ligada: boolean;
      readonly percentagem: number;
      readonly leitores: readonly number[];
      readonly tipos: readonly TipoDeLeitor[]; // vazio: todos os tipos
      readonly removerAte: string; // depois deste dia, a flag conta como desligada
    }

    export interface LeitorDaFlag {
      id: number;
      tipo: TipoDeLeitor;
    }

    function hash(texto: string): number {
      let h = 0x811c9dc5;
      for (const c of new TextEncoder().encode(texto)) {
        h = Math.imul(h ^ c, 0x01000193) >>> 0;
      }
      return h;
    }

    export function balde(nomeDaFlag: string, leitorId: number): number {
      return hash(`${nomeDaFlag}:${leitorId}`) % 100;
    }

    // As datas ISO comparam-se como texto: "2026-12-20" > "2026-12-15".
    export function expirou(flag: Flag, hoje: string): boolean {
      return hoje > flag.removerAte;
    }

    export function estaAtiva(
      flag: Flag,
      leitor: LeitorDaFlag,
      hoje: string,
    ): boolean {
      if (!flag.ligada || expirou(flag, hoje)) return false;
      if (flag.tipos.length > 0 && !flag.tipos.includes(leitor.tipo)) return false;
      if (flag.leitores.includes(leitor.id)) return true;
      return balde(flag.nome, leitor.id) < flag.percentagem;
    }

    // Para o pipeline avisar: as flags que já deviam ter sido apagadas.
    export function flagsExpiradas(flags: readonly Flag[], hoje: string): string[] {
      return flags.filter((f) => expirou(f, hoje)).map((f) => f.nome);
    }

Os testes, em `flags.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { estaAtiva, flagsExpiradas, type Flag } from "./flags.ts";

    const flag: Flag = {
      nome: "multas-por-sms",
      ligada: true,
      percentagem: 100,
      leitores: [],
      tipos: ["estudante"],
      removerAte: "2027-01-31",
    };
    const bruno = { id: 2, tipo: "estudante" } as const;
    const ana = { id: 1, tipo: "adulto" } as const;

    describe("estaAtiva com tipos e data de remoção", () => {
      test("ativa para um tipo da lista", () => {
        expect(estaAtiva(flag, bruno, "2026-12-15")).toBe(true);
      });

      test("inativa para um tipo fora da lista, mesmo a 100%", () => {
        expect(estaAtiva(flag, ana, "2026-12-15")).toBe(false);
      });

      test("a lista de tipos vazia aceita todos", () => {
        expect(estaAtiva({ ...flag, tipos: [] }, ana, "2026-12-15")).toBe(true);
      });

      test("no último dia ainda está ativa", () => {
        expect(estaAtiva(flag, bruno, "2027-01-31")).toBe(true);
      });

      test("depois da data de remoção fica desligada", () => {
        expect(estaAtiva(flag, bruno, "2027-02-01")).toBe(false);
      });
    });

    test("flagsExpiradas devolve só as que passaram o prazo", () => {
      const velha = { ...flag, nome: "catalogo-antigo", removerAte: "2026-11-30" };
      expect(flagsExpiradas([flag, velha], "2026-12-15")).toEqual([
        "catalogo-antigo",
      ]);
    });

Saída de bun test flags.test.ts:

    flags.test.ts:
    (pass) estaAtiva com tipos e data de remoção > ativa para um tipo da lista [0.41ms]
    (pass) estaAtiva com tipos e data de remoção > inativa para um tipo fora da lista, mesmo a 100% [0.02ms]
    (pass) estaAtiva com tipos e data de remoção > a lista de tipos vazia aceita todos [0.87ms]
    (pass) estaAtiva com tipos e data de remoção > no último dia ainda está ativa [0.05ms]
    (pass) estaAtiva com tipos e data de remoção > depois da data de remoção fica desligada [0.02ms]
    (pass) flagsExpiradas devolve só as que passaram o prazo [0.17ms]

     6 pass
     0 fail

**Critérios:** a data de hoje entra como parâmetro (nada de new Date dentro da função); o prazo é inclusivo (no dia `removerAte` a flag ainda funciona); o filtro de tipos vem antes da lista de leitores e da percentagem; os seis testes passam.

### Exercício 47

A decisão é uma função pura sobre duas amostras, por isso testa-se sem servidores. Os limites ficam numa constante com nome, para se poderem rever numa revisão de código.

    // Exercício 47: promover ou recuar um canary
    export interface Amostra {
      pedidos: number;
      erros: number;
      p95Ms: number; // percentil 95 do tempo de resposta
    }

    export type Decisao = "promover" | "recuar" | "esperar";

    export const LIMITES = {
      pedidosMinimos: 200, // abaixo disto a amostra é pequena demais
      margemDeErros: 0.01, // um ponto percentual acima da versão atual
      margemDeLatencia: 1.2, // até 20% mais lenta
    } as const;

    const taxa = (a: Amostra) => (a.pedidos === 0 ? 0 : a.erros / a.pedidos);

    export function decidirCanary(atual: Amostra, canary: Amostra): Decisao {
      if (canary.pedidos < LIMITES.pedidosMinimos) return "esperar";
      if (taxa(canary) > taxa(atual) + LIMITES.margemDeErros) return "recuar";
      if (canary.p95Ms > atual.p95Ms * LIMITES.margemDeLatencia) return "recuar";
      return "promover";
    }

Os testes, em `canary.test.ts`:

    import { expect, test } from "bun:test";
    import { decidirCanary, type Amostra } from "./canary.ts";

    const atual: Amostra = { pedidos: 9500, erros: 19, p95Ms: 120 }; // 0,2 %

    test.each([
      ["poucos pedidos", { pedidos: 150, erros: 0, p95Ms: 100 }, "esperar"],
      ["erros iguais", { pedidos: 500, erros: 1, p95Ms: 110 }, "promover"],
      [
        "erros a 1 %, dentro da margem",
        { pedidos: 500, erros: 5, p95Ms: 125 },
        "promover",
      ],
      [
        "erros a 1,4 %, fora da margem",
        { pedidos: 500, erros: 7, p95Ms: 110 },
        "recuar",
      ],
      ["25 % mais lento", { pedidos: 500, erros: 1, p95Ms: 150 }, "recuar"],
    ] as const)("%s", (_nome, canary, esperado) => {
      expect(decidirCanary(atual, canary)).toBe(esperado);
    });

Saída de bun test canary.test.ts:

    canary.test.ts:
    (pass) poucos pedidos [0.11ms]
    (pass) erros iguais [0.05ms]
    (pass) erros a 1 %, dentro da margem
    (pass) erros a 1,4 %, fora da margem
    (pass) 25 % mais lento

     5 pass
     0 fail

**Critérios:** a amostra pequena decide primeiro («esperar» antes de qualquer comparação); a margem de erros é somada à taxa da versão atual (pontos percentuais), não multiplicada; a latência compara o percentil 95, não a média; nenhum caso de teste fica exatamente no limite.

### Exercício 48

Cada fase é uma lista de etapas que correm ao mesmo tempo com Promise.all. O modo --continuar só muda a condição de paragem; a saída das etapas falhadas fica guardada e mostra-se toda no fim.

    // Exercício 48: pipeline com etapas em paralelo e modo --continuar
    interface Etapa {
      nome: string;
      comando: string[];
    }

    interface Resultado {
      nome: string;
      ok: boolean;
      ms: number;
      saida: string;
    }

    const args = Bun.argv.slice(2);
    const continuar = args.includes("--continuar");
    const pasta = args.find((a) => !a.startsWith("--")) ?? ".";
    const bun = process.execPath;

    // Cada fase é uma lista de etapas independentes, que correm em paralelo.
    const fases: Etapa[][] = [
      [{ nome: "verificar tipos", comando: [bun, "check", pasta] }],
      [
        { nome: "lint", comando: [bun, "lint", pasta] },
        { nome: "formato", comando: [bun, "fmt", "--check", pasta] },
      ],
      [{ nome: "testes", comando: [bun, "test", pasta] }],
    ];

    async function executar(etapa: Etapa): Promise<Resultado> {
      const inicio = performance.now();
      const p = Bun.spawn(etapa.comando, { stdout: "pipe", stderr: "pipe" });
      const [texto, erros, codigo] = await Promise.all([
        new Response(p.stdout).text(),
        new Response(p.stderr).text(),
        p.exited,
      ]);
      const ms = Math.round(performance.now() - inicio);
      return { nome: etapa.nome, ok: codigo === 0, ms, saida: texto + erros };
    }

    const inicio = performance.now();
    const resultados: Resultado[] = [];
    for (const fase of fases) {
      const desta = await Promise.all(fase.map(executar));
      resultados.push(...desta);
      for (const r of desta) {
        console.log(`${r.ok ? "✓" : "✗"} ${r.nome} (${r.ms} ms)`);
      }
      if (!continuar && desta.some((r) => !r.ok)) break;
    }

    const falhadas = resultados.filter((r) => !r.ok);
    for (const r of falhadas) {
      console.log(`--- ${r.nome} ---`);
      console.log(r.saida.trim());
    }
    const total = Math.round(performance.now() - inicio);
    const cor = falhadas.length === 0 ? "verde" : "vermelho";
    const resumo = `${resultados.length} etapas, ${falhadas.length} com falhas`;
    console.log(`Pipeline ${cor}: ${resumo}, ${total} ms`);
    process.exitCode = falhadas.length === 0 ? 0 : 1;

Saída de bun run pipeline.ts treino --continuar, com o ficheiro `treino/multa.ts` mal formatado e com um debugger:

    ✓ verificar tipos (637 ms)
    ✗ lint (1042 ms)
    ✗ formato (559 ms)
    ✓ testes (570 ms)
    --- lint ---
    1 | export function multaCent(dias: number, porDia: number): number {
    2 |   const total = dias * porDia;
    3 |   debugger;
          ^
    error: Unexpected 'debugger' statement.  no-debugger
        at treino/multa.ts:3:3

    1 problem (1 error, 0 warnings)
    Linted 2 files [11.33ms]
    --- formato ---
    treino/multa.ts
    1 file needs formatting. Run bun fmt to fix it.
    Pipeline vermelho: 4 etapas, 2 com falhas, 2263 ms

Sem --continuar, a mesma pasta para depois da segunda fase (3 etapas, 2 com falhas) e os testes não correm. Depois de corrigido o ficheiro:

    ✓ verificar tipos (625 ms)
    ✓ lint (1601 ms)
    ✓ formato (626 ms)
    ✓ testes (559 ms)
    Pipeline verde: 4 etapas, 0 com falhas, 2794 ms

**Critérios:** o lint e o formato correm em paralelo e as fases correm por ordem; sem --continuar, o pipeline para no fim da fase que falhou; o código de saída é 1 quando há falhas; o caminho do Bun vem de process.execPath, para funcionar em qualquer sistema.
