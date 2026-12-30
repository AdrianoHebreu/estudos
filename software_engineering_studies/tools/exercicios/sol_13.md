### Exercício 53

O SQL passa a ser fixo e o texto vai como parâmetro. O padrão do LIKE monta-se em TypeScript, já com o texto escapado: cada `%`, `_` ou `\` ganha uma barra antes, e a cláusula ESCAPE diz ao SQLite que a barra é o carácter de escape. Guarda o ficheiro em `13-Seguranca-Fiabilidade-e-Operacao/exercicios/pesquisa.ts`:

    // Exercício 53: pesquisar livros por título sem injeção de SQL
    import { Database } from "bun:sqlite";
    import { carregarBiblioteca } from "../../00-Introducao/exemplos/biblioteca.ts";

    const bd = new Database(":memory:");
    bd.run("CREATE TABLE livros (id TEXT PRIMARY KEY, titulo TEXT)");
    const inserir = bd.prepare("INSERT INTO livros VALUES (?, ?)");
    for (const l of carregarBiblioteca().livros) inserir.run(l.id, l.titulo);

    // O % e o _ são curingas no LIKE: escapam-se para valerem como texto.
    function escaparLike(texto: string): string {
      return texto.replace(/[\\%_]/g, (c) => `\\${c}`);
    }

    const SQL = "SELECT id FROM livros WHERE titulo LIKE ? ESCAPE '\\' ORDER BY id";

    function procurarPorTitulo(texto: string, escapar = true): string[] {
      const padrao = `%${escapar ? escaparLike(texto) : texto}%`;
      const linhas = bd.query<{ id: string }, [string]>(SQL).all(padrao);
      return linhas.map((l) => l.id);
    }

    for (const texto of ["os", "Maias", "' OR 1=1 --", "%", "_"]) {
      console.log(`«${texto}» → [${procurarPorTitulo(texto).join(", ")}]`);
    }
    console.log(`«%» sem escapar → ${procurarPorTitulo("%", false).length} livros`);
    bd.close();

Saída de bun run 13-Seguranca-Fiabilidade-e-Operacao/exercicios/pesquisa.ts:

    «os» → [L01, L02, L05]
    «Maias» → [L02]
    «' OR 1=1 --» → []
    «%» → []
    «_» → []
    «%» sem escapar → 10 livros

A tentativa de injeção é procurada como texto e não encontra nada. Sem o escape, o «%» do utilizador junta-se aos do padrão e a pesquisa devolve os dez livros: não é uma injeção de SQL, mas é uma pesquisa que não faz o que o utilizador pediu (e, numa tabela grande, uma consulta cara).

**Critérios:** nenhum texto do utilizador é concatenado ao SQL; o parâmetro tem o tipo certo no query; `%` e `_` são escapados e a cláusula ESCAPE está presente; a saída mostra os cinco casos; a base de dados é `:memory:` e fecha-se no fim.

### Exercício 54

A função segue o modelo do exemplo 02: primeiro recolhe todos os erros e só depois decide. O guarda de tipo ehInteiroPositivo evita conversões, e o limite vem de quem chama:

    // Exercício 54: validar um pedido de pagamento de multas
    export interface PedidoDePagamento {
      leitorId: number;
      valorCent: number;
    }

    export type Validacao =
      { ok: true; valor: PedidoDePagamento } | { ok: false; erros: string[] };

    const CAMPOS = new Set(["leitorId", "valorCent"]);
    const ehInteiroPositivo = (x: unknown): x is number =>
      Number.isSafeInteger(x) && (x as number) > 0;

    // O valor em dívida vem do servidor, nunca do pedido.
    export function validarPagamento(
      corpo: unknown,
      porPagarCent: number,
    ): Validacao {
      if (typeof corpo !== "object" || corpo === null || Array.isArray(corpo)) {
        return { ok: false, erros: ["o corpo tem de ser um objeto JSON"] };
      }
      const dados = corpo as Record<string, unknown>;
      const erros = Object.keys(dados)
        .filter((c) => !CAMPOS.has(c))
        .map((c) => `campo desconhecido: ${c}`);
      const { leitorId, valorCent } = dados;
      if (!ehInteiroPositivo(leitorId)) erros.push("leitorId inválido");
      if (!ehInteiroPositivo(valorCent)) {
        erros.push("valorCent tem de ser um inteiro positivo, em cêntimos");
      } else if (valorCent > porPagarCent) {
        erros.push(`valorCent passa o que está por pagar (${porPagarCent})`);
      }
      if (erros.length > 0 || !ehInteiroPositivo(leitorId)) {
        return { ok: false, erros };
      }
      return { ok: true, valor: { leitorId, valorCent: valorCent as number } };
    }

Os testes (`pagamento.test.ts`):

    import { describe, expect, test } from "bun:test";
    import { validarPagamento } from "./pagamento.ts";

    describe("validarPagamento", () => {
      test("aceita pagar parte do que está em dívida", () => {
        expect(validarPagamento({ leitorId: 7, valorCent: 200 }, 500)).toEqual({
          ok: true,
          valor: { leitorId: 7, valorCent: 200 },
        });
      });

      test("aceita pagar tudo", () => {
        expect(validarPagamento({ leitorId: 3, valorCent: 60 }, 60).ok).toBe(true);
      });

      test("recusa pagar mais do que se deve", () => {
        expect(validarPagamento({ leitorId: 3, valorCent: 61 }, 60)).toEqual({
          ok: false,
          erros: ["valorCent passa o que está por pagar (60)"],
        });
      });

      test.each([[0], [-60], [0.6], ["60"]])("recusa o valor %p", (valorCent) => {
        expect(validarPagamento({ leitorId: 3, valorCent }, 60).ok).toBe(false);
      });

      test("recusa campos a mais, como um desconto vindo do cliente", () => {
        const r = validarPagamento(
          { leitorId: 3, valorCent: 60, desconto: 60 },
          60,
        );
        expect(r).toEqual({ ok: false, erros: ["campo desconhecido: desconto"] });
      });
    });

Saída de bun test pagamento.test.ts:

    bun test v1.5.0 (9749a871a)

    pagamento.test.ts:
    (pass) validarPagamento > aceita pagar parte do que está em dívida [0.31ms]
    (pass) validarPagamento > aceita pagar tudo [0.03ms]
    (pass) validarPagamento > recusa pagar mais do que se deve [0.04ms]
    (pass) validarPagamento > recusa o valor 0 [0.02ms]
    (pass) validarPagamento > recusa o valor -60
    (pass) validarPagamento > recusa o valor 0.6
    (pass) validarPagamento > recusa o valor "60"
    (pass) validarPagamento > recusa campos a mais, como um desconto vindo do cliente [0.04ms]

     8 pass
     0 fail
     8 expect() calls
    Ran 8 tests across 1 file. [16.00ms]

**Critérios:** os campos desconhecidos são recusados pelo nome; 0, valores negativos, decimais e textos são recusados; pagar exatamente o que se deve é aceite e pagar mais é recusado; o valor em dívida não vem do corpo do pedido; o test.each tem cada caso dentro de um array; todos os testes passam.

### Exercício 55

A limpeza é uma função pura, separada da escrita, o que a torna fácil de testar. O registo aplica-a a todos os campos antes de os juntar à linha:

    // Exercício 55: um registo estruturado que esconde dados sensíveis
    type Valor = string | number | boolean;
    type Campos = Record<string, Valor>;

    const SENSIVEIS = new Set(["password", "token", "email", "authorization"]);
    const EMAIL = /[\w.+-]+@[\w-]+(\.[\w-]+)+/g;

    function limparValor(chave: string, valor: Valor): Valor {
      if (SENSIVEIS.has(chave.toLowerCase())) return "[oculto]";
      if (typeof valor === "string") return valor.replace(EMAIL, "[email]");
      return valor;
    }

    // Esconde os campos sensíveis e qualquer email que apareça num texto.
    export function limpar(campos: Campos): Campos {
      const pares = Object.entries(campos).map(([c, v]) => [c, limparValor(c, v)]);
      return Object.fromEntries(pares);
    }

    export function criarRegisto(
      escrever: (linha: string) => void,
      agora: () => Date,
    ) {
      return (nivel: string, msg: string, campos: Campos = {}) =>
        escrever(
          JSON.stringify({
            ts: agora().toISOString(),
            nivel,
            msg,
            ...limpar(campos),
          }),
        );
    }

    if (import.meta.main) {
      const registar = criarRegisto(
        console.log,
        () => new Date("2026-12-15T10:00:00Z"),
      );
      registar("aviso", "início de sessão falhado", {
        email: "eva.rodrigues@exemplo.pt",
        password: "segredo123",
        tentativas: 3,
      });
      registar("info", "aviso enviado", {
        detalhe: "para carla.mendes@exemplo.pt",
      });
    }

Saída de bun run registo-seguro.ts:

    {"ts":"2026-12-15T10:00:00.000Z","nivel":"aviso","msg":"início de sessão falhado","email":"[oculto]","password":"[oculto]","tentativas":3}
    {"ts":"2026-12-15T10:00:00.000Z","nivel":"info","msg":"aviso enviado","detalhe":"para [email]"}

Os testes (`registo-seguro.test.ts`):

    import { expect, test } from "bun:test";
    import { criarRegisto, limpar } from "./registo-seguro.ts";

    test("esconde os campos sensíveis, sem olhar a maiúsculas", () => {
      expect(limpar({ Password: "x", token: "abc", leitorId: 5 })).toEqual({
        Password: "[oculto]",
        token: "[oculto]",
        leitorId: 5,
      });
    });

    test("esconde emails dentro de textos", () => {
      expect(limpar({ detalhe: "de ana.ferreira@exemplo.pt e b@c.pt" })).toEqual({
        detalhe: "de [email] e [email]",
      });
    });

    test("a linha escrita não contém a password", () => {
      const linhas: string[] = [];
      const registar = criarRegisto(
        (l) => linhas.push(l),
        () => new Date(0),
      );
      registar("aviso", "falhou", { password: "segredo123" });
      expect(linhas[0]).not.toContain("segredo123");
      expect(JSON.parse(linhas[0] ?? "{}")).toMatchObject({ password: "[oculto]" });
    });

Saída de bun test registo-seguro.test.ts:

    bun test v1.5.0 (9749a871a)

    registo-seguro.test.ts:
    (pass) esconde os campos sensíveis, sem olhar a maiúsculas [0.34ms]
    (pass) esconde emails dentro de textos [0.12ms]
    (pass) a linha escrita não contém a password [0.19ms]

     3 pass
     0 fail
     4 expect() calls
    Ran 3 tests across 1 file. [20.00ms]

Esconder o email não impede a investigação de um incidente: o leitorId continua no registo e chega para o encontrar na base de dados, onde o acesso é controlado.

**Critérios:** os campos sensíveis ficam ocultos sem olhar a maiúsculas; os emails dentro de textos são substituídos; o relógio é injetado; os campos não sensíveis passam intactos; há um teste que prova que a password não aparece na linha escrita.

### Exercício 56

O estado meio-aberto não precisa de ser guardado: calcula-se a partir do momento em que o disjuntor abriu e do relógio. Uma falha na experiência volta a abrir e reinicia a contagem do tempo:

    // Exercício 56: um disjuntor (circuit breaker) com relógio injetado
    export type Estado = "fechado" | "aberto" | "meio-aberto";

    export class DisjuntorAberto extends Error {
      constructor() {
        super("disjuntor aberto: o serviço não foi chamado");
      }
    }

    export interface OpcoesDoDisjuntor {
      limiteDeFalhas: number; // falhas seguidas que abrem o disjuntor
      esperaMs: number; // tempo aberto antes de deixar passar uma experiência
      agora: () => number; // milissegundos; nos testes, um relógio falso
    }

    export class Disjuntor {
      private aberto = false;
      private falhasSeguidas = 0;
      private abertoEm = 0;

      constructor(private readonly o: OpcoesDoDisjuntor) {}

      get estado(): Estado {
        if (!this.aberto) return "fechado";
        const passou = this.o.agora() - this.abertoEm >= this.o.esperaMs;
        return passou ? "meio-aberto" : "aberto";
      }

      async chamar<T>(operacao: () => Promise<T>): Promise<T> {
        if (this.estado === "aberto") throw new DisjuntorAberto();
        try {
          const resultado = await operacao();
          this.aberto = false; // um sucesso fecha e repõe a contagem
          this.falhasSeguidas = 0;
          return resultado;
        } catch (erro) {
          this.falhasSeguidas += 1;
          const experiencia = this.estado === "meio-aberto";
          if (experiencia || this.falhasSeguidas >= this.o.limiteDeFalhas) {
            this.aberto = true;
            this.abertoEm = this.o.agora();
          }
          throw erro;
        }
      }
    }

Os testes (`disjuntor.test.ts`) usam um relógio falso, que avança quando se muda a variável agora:

    import { beforeEach, describe, expect, test } from "bun:test";
    import { Disjuntor, DisjuntorAberto } from "./disjuntor.ts";

    let agora = 0;
    let chamadas = 0;
    let disjuntor: Disjuntor;
    const falha = async () => {
      chamadas += 1;
      throw new Error("503");
    };
    const sucesso = async () => {
      chamadas += 1;
      return "ok";
    };

    async function falharVezes(n: number): Promise<void> {
      for (let i = 0; i < n; i++) {
        await disjuntor.chamar(falha).catch(() => undefined);
      }
    }

    beforeEach(() => {
      agora = 0;
      chamadas = 0;
      disjuntor = new Disjuntor({
        limiteDeFalhas: 3,
        esperaMs: 30_000,
        agora: () => agora,
      });
    });

    describe("Disjuntor", () => {
      test("abre ao fim de três falhas seguidas", async () => {
        await falharVezes(2);
        expect(disjuntor.estado).toBe("fechado");
        await falharVezes(1);
        expect(disjuntor.estado).toBe("aberto");
      });

      test("aberto, recusa logo sem chamar o serviço", async () => {
        await falharVezes(3);
        await expect(disjuntor.chamar(sucesso)).rejects.toBeInstanceOf(
          DisjuntorAberto,
        );
        expect(chamadas).toBe(3);
      });

      test("depois da espera deixa passar uma experiência que fecha", async () => {
        await falharVezes(3);
        agora = 30_000;
        expect(disjuntor.estado).toBe("meio-aberto");
        expect(await disjuntor.chamar(sucesso)).toBe("ok");
        expect(disjuntor.estado).toBe("fechado");
      });

      test("uma falha na experiência volta a abrir por mais 30 s", async () => {
        await falharVezes(3);
        agora = 30_000;
        await falharVezes(1);
        expect(disjuntor.estado).toBe("aberto");
        agora = 59_999;
        expect(disjuntor.estado).toBe("aberto");
      });

      test("um sucesso pelo meio repõe a contagem", async () => {
        await falharVezes(2);
        await disjuntor.chamar(sucesso);
        await falharVezes(2);
        expect(disjuntor.estado).toBe("fechado");
      });
    });

Saída de bun test disjuntor.test.ts:

    bun test v1.5.0 (9749a871a)

    disjuntor.test.ts:
    (pass) Disjuntor > abre ao fim de três falhas seguidas [0.40ms]
    (pass) Disjuntor > aberto, recusa logo sem chamar o serviço [0.10ms]
    (pass) Disjuntor > depois da espera deixa passar uma experiência que fecha [0.07ms]
    (pass) Disjuntor > uma falha na experiência volta a abrir por mais 30 s [0.70ms]
    (pass) Disjuntor > um sucesso pelo meio repõe a contagem [0.10ms]

     5 pass
     0 fail
     10 expect() calls
    Ran 5 tests across 1 file. [17.00ms]

O segundo teste confirma o que interessa ao catálogo externo: com o disjuntor aberto, o contador de chamadas fica em 3 e o serviço em baixo deixa de receber pedidos. Na Biblioteca, o disjuntor envolve a chamada com novas tentativas do exemplo 04, e, quando está aberto, a página do livro mostra os dados locais sem a capa vinda do catálogo.

**Critérios:** os três estados estão implementados; com o disjuntor aberto, o serviço não é chamado; o relógio é injetado e nenhum teste espera tempo real; uma falha na experiência volta a abrir; um sucesso repõe a contagem; as asserções assíncronas usam await; todos os testes passam.
