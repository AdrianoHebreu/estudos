### Exercício 57

O caso de uso fica no serviço, que já sabe calcular o atraso e a multa com as funções do domínio. Em `src/servico.ts` acrescenta diasDeAtraso ao import de `./dominio.ts`, o tipo da resposta e o método:

    export interface EmprestimoAtivo {
      id: string;
      exemplarId: string;
      titulo: string;
      dataLimite: string;
      diasDeAtraso: number;
      multaCent: number;
    }

    emprestimosAtivos(leitorId: number): Resultado<EmprestimoAtivo[]> {
      const leitor = this.repo.leitor(leitorId);
      if (!leitor) return naoExiste(`o leitor ${leitorId}`);
      const hoje = this.hoje();
      const ativos = this.repo.emprestimos(leitorId).filter(ativo);
      return sucesso(
        ativos.map((e) => {
          const livroId = this.repo.exemplar(e.exemplarId)?.livroId ?? "";
          return {
            id: e.id,
            exemplarId: e.exemplarId,
            titulo: this.repo.livro(livroId)?.titulo ?? "?",
            dataLimite: e.dataLimite,
            diasDeAtraso: diasDeAtraso(e.dataLimite, hoje),
            multaCent: multaCent(e, leitor.tipo, hoje),
          };
        }),
      );
    }

Em `src/http.ts`, a rota nova, ao lado da das multas:

    "/leitores/:id/emprestimos": {
      GET: (pedido) => {
        const id = Number(pedido.params.id);
        if (!ehId(id)) return responder(pedido, invalido("Leitor inválido"));
        return responder(pedido, servico.emprestimosAtivos(id));
      },
    },

Os testes (`testes/emprestimos-do-leitor.test.ts`):

    // Módulo 14 · Exercício 57: os empréstimos ativos de um leitor
    // Testes: bun test 14-Projeto-Final/biblioteca/testes/emprestimos-do-leitor.test.ts
    import { afterAll, expect, test } from "bun:test";
    import { iniciarServidor } from "../src/http.ts";
    import { RepositorioEmMemoria } from "../src/repositorio-memoria.ts";
    import { ServicoDaBiblioteca } from "../src/servico.ts";

    const silencioso = { info: () => {}, aviso: () => {} };
    const servico = new ServicoDaBiblioteca(
      new RepositorioEmMemoria(),
      () => "2026-12-15",
      silencioso,
    );
    const servidor = iniciarServidor(servico, silencioso);
    afterAll(() => {
      servidor.stop();
    });

    const pedir = (caminho: string) => fetch(new URL(caminho, servidor.url));

    test("a Eva tem um empréstimo ativo com 7 dias de atraso", async () => {
      const resposta = await pedir("/leitores/5/emprestimos");
      expect(resposta.status).toBe(200);
      expect(await resposta.json()).toEqual([
        {
          id: "P04",
          exemplarId: "E01",
          titulo: "Os Lusíadas",
          dataLimite: "2026-12-08",
          diasDeAtraso: 7,
          multaCent: 140,
        },
      ]);
    });

    test("os devolvidos não aparecem", async () => {
      const resposta = await pedir("/leitores/2/emprestimos");
      const lista = (await resposta.json()) as { id: string }[];
      expect(lista.map((e) => e.id)).toEqual(["P07"]); // o P02 já foi devolvido
    });

    test("um leitor sem empréstimos ativos recebe uma lista vazia", async () => {
      expect(await (await pedir("/leitores/7/emprestimos")).json()).toEqual([]);
    });

    test.each([
      ["/leitores/99/emprestimos", 404],
      ["/leitores/zero/emprestimos", 400],
    ])("%s dá %i", async (caminho, estado) => {
      expect((await pedir(caminho)).status).toBe(estado);
    });

Saída de bun test 14-Projeto-Final/biblioteca/testes/emprestimos-do-leitor.test.ts:

    bun test v1.5.0 (9749a871a)

    14-Projeto-Final\biblioteca\testes\emprestimos-do-leitor.test.ts:
    (pass) a Eva tem um empréstimo ativo com 7 dias de atraso [1.89ms]
    (pass) os devolvidos não aparecem [0.33ms]
    (pass) um leitor sem empréstimos ativos recebe uma lista vazia [0.17ms]
    (pass) /leitores/99/emprestimos dá 404 [0.22ms]
    (pass) /leitores/zero/emprestimos dá 400 [0.12ms]

     5 pass
     0 fail
     6 expect() calls
    Ran 5 tests across 1 file. [30.00ms]

**Critérios:** a lógica está no serviço e o adaptador só valida e traduz; os devolvidos ficam de fora; os dias de atraso e a multa usam as funções do domínio e o relógio injetado; 404 e 400 testados; o servidor arranca com `port: 0` e para no fim dos testes; os testes antigos continuam a passar.

### Exercício 58

A porta muda primeiro. Em `src/portas.ts`, o prefixo novo e, na interface Repositorio, o método novo:

    export type PrefixoDeId = "P" | "R" | "G";
    guardarPagamento(p: Pagamento): void;

Os dois repositórios ganham o contador G (a partir do G01 dos dados) e o método. No repositório em memória (importa também o tipo Pagamento), no construtor e como método:

    G: maiorNumero(dados.pagamentos),

    guardarPagamento(p: Pagamento) {
      substituir(this.dados.pagamentos, p);
    }

No repositório SQLite, também no construtor e como método:

    inserir.run({ prefixo: "G", ultimo: maior(dados.pagamentos) });

    guardarPagamento(p: Pagamento) {
      this.gravar("pagamentos", p);
    }

O caso de uso, em `src/servico.ts` (importa euros do domínio e o tipo Pagamento):

    pagar(
      leitorId: number,
      valorCent: number,
    ): Resultado<Pagamento & { porPagarCent: number }> {
      const leitor = this.repo.leitor(leitorId);
      if (!leitor) return naoExiste(`o leitor ${leitorId}`);
      if (!Number.isSafeInteger(valorCent) || valorCent <= 0) {
        return falha("invalido", "O valor tem de ser um inteiro positivo");
      }
      // O valor em dívida calcula-o o servidor; nunca vem do pedido.
      const { porPagarCent } = this.situacao(leitor);
      if (valorCent > porPagarCent) {
        return falha("recusado", `Só há ${euros(porPagarCent)} por pagar`);
      }
      const pagamento: Pagamento = {
        id: this.repo.proximoId("G"),
        leitorId,
        valorCent,
        data: this.hoje(),
      };
      this.repo.guardarPagamento(pagamento);
      return sucesso({ ...pagamento, porPagarCent: porPagarCent - valorCent });
    }

E a rota, em `src/http.ts`:

    "/leitores/:id/pagamentos": {
      POST: async (pedido) => {
        const id = Number(pedido.params.id);
        const { valorCent } = await lerCorpo(pedido);
        if (!ehId(id) || !ehId(valorCent)) {
          const texto = "Indica valorCent, em cêntimos inteiros";
          return responder(pedido, invalido(texto));
        }
        return responder(pedido, servico.pagar(id, valorCent), 201);
      },
    },

Os testes (`testes/pagamentos.test.ts`):

    // Módulo 14 · Exercício 58: pagar multas
    // Testes: bun test 14-Projeto-Final/biblioteca/testes/pagamentos.test.ts
    import { describe, expect, test } from "bun:test";
    import type { Resultado } from "../src/dominio.ts";
    import { iniciarServidor } from "../src/http.ts";
    import type { Repositorio } from "../src/portas.ts";
    import { RepositorioEmMemoria } from "../src/repositorio-memoria.ts";
    import { RepositorioSqlite } from "../src/repositorio-sqlite.ts";
    import { ServicoDaBiblioteca } from "../src/servico.ts";

    const silencioso = { info: () => {}, aviso: () => {} };
    const mensagem = <T>(r: Resultado<T>) => (r.ok ? "" : r.falha.mensagem);
    const implementacoes: [string, () => Repositorio][] = [
      ["em memória", () => new RepositorioEmMemoria()],
      ["SQLite", () => new RepositorioSqlite()],
    ];

    describe.each(implementacoes)("pagar, com o repositório %s", (_n, criar) => {
      const novoServico = () =>
        new ServicoDaBiblioteca(criar(), () => "2026-12-15", silencioso);

      test("a Gabriela paga 3,00 € e só desbloqueia com mais 1 cêntimo", () => {
        const servico = novoServico();
        const primeiro = servico.pagar(7, 300);
        expect(
          primeiro.ok && [primeiro.valor.id, primeiro.valor.porPagarCent],
        ).toEqual(["G02", 200]);
        expect(servico.requisitar(7, "E02").ok).toBe(false);
        expect(servico.pagar(7, 1).ok).toBe(true);
        expect(servico.requisitar(7, "E02").ok).toBe(true);
      });

      test("não aceita pagar mais do que se deve", () => {
        expect(mensagem(novoServico().pagar(3, 61))).toBe("Só há 0,60 € por pagar");
      });

      test("quem já pagou tudo não tem nada para pagar", () => {
        expect(novoServico().pagar(2, 1).ok).toBe(false);
      });
    });

    test("pela API, o valor tem de ser um inteiro em cêntimos", async () => {
      const servico = new ServicoDaBiblioteca(
        new RepositorioEmMemoria(),
        () => "2026-12-15",
        silencioso,
      );
      const servidor = iniciarServidor(servico, silencioso);
      const pagar = (corpo: object) =>
        fetch(new URL("/leitores/3/pagamentos", servidor.url), {
          method: "POST",
          body: JSON.stringify(corpo),
        });
      const estados = [];
      for (const corpo of [
        { valorCent: "60" },
        { valorCent: 0.6 },
        { valorCent: 60 },
      ]) {
        estados.push((await pagar(corpo)).status);
      }
      servidor.stop();
      expect(estados).toEqual([400, 400, 201]);
    });

Saída de bun test 14-Projeto-Final/biblioteca/testes/pagamentos.test.ts:

    bun test v1.5.0 (9749a871a)

    14-Projeto-Final\biblioteca\testes\pagamentos.test.ts:
    (pass) pagar, com o repositório em memória > a Gabriela paga 3,00 € e só desbloqueia com mais 1 cêntimo [2.72ms]
    (pass) pagar, com o repositório em memória > não aceita pagar mais do que se deve [0.09ms]
    (pass) pagar, com o repositório em memória > quem já pagou tudo não tem nada para pagar [0.25ms]
    (pass) pagar, com o repositório SQLite > a Gabriela paga 3,00 € e só desbloqueia com mais 1 cêntimo [3.40ms]
    (pass) pagar, com o repositório SQLite > não aceita pagar mais do que se deve [0.91ms]
    (pass) pagar, com o repositório SQLite > quem já pagou tudo não tem nada para pagar [0.85ms]
    (pass) pela API, o valor tem de ser um inteiro em cêntimos [8.07ms]

     7 pass
     0 fail
     13 expect() calls
    Ran 7 tests across 1 file. [51.00ms]

O primeiro teste mostra porque o limite do bloqueio está escrito como «200 ou mais»: com 2,00 € por pagar, a Gabriela continua sem poder requisitar.

**Critérios:** o valor em dívida é calculado pelo servidor; valores que não são inteiros positivos dão 400; pagar mais do que se deve é recusado; os ids dos pagamentos vêm do contador; os testes correm com os dois repositórios; os testes antigos continuam a passar.

### Exercício 59

A normalização é uma regra pura, por isso vai para `src/dominio.ts`. A forma NFD separa cada letra do seu acento, e a expressão regular com a flag u apaga as marcas:

    // Para pesquisar: «Eça» e «eca» ficam iguais (sem acentos nem maiúsculas).
    export function normalizar(texto: string): string {
      return texto
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "")
        .toLowerCase();
    }

Em `src/servico.ts` (importa normalizar), o início de listarLivros passa a filtrar; o resto do método fica igual:

    listarLivros(pesquisa = ""): LivroNoCatalogo[] {
      const procurado = normalizar(pesquisa.trim());
      const encontrados = this.repo
        .livros()
        .filter((l) => normalizar(`${l.titulo} ${l.autor}`).includes(procurado));
      return encontrados.map((livro) => {

Em `src/http.ts`, a rota GET /livros lê o parâmetro q do URL, que chega já descodificado:

    GET: (pedido) => {
      const q = new URL(pedido.url).searchParams.get("q") ?? "";
      if (q.length > 50) {
        const texto = "Pesquisa com mais de 50 caracteres";
        return responder(pedido, invalido(texto));
      }
      return responder(pedido, sucesso(servico.listarLivros(q)));
    },

Os testes (`testes/pesquisa.test.ts`):

    // Módulo 14 · Exercício 59: pesquisar livros por título ou autor
    // Testes: bun test 14-Projeto-Final/biblioteca/testes/pesquisa.test.ts
    import { afterAll, describe, expect, test } from "bun:test";
    import { normalizar } from "../src/dominio.ts";
    import { iniciarServidor } from "../src/http.ts";
    import { RepositorioSqlite } from "../src/repositorio-sqlite.ts";
    import { ServicoDaBiblioteca } from "../src/servico.ts";

    const silencioso = { info: () => {}, aviso: () => {} };
    const servico = new ServicoDaBiblioteca(
      new RepositorioSqlite(),
      () => "2026-12-15",
      silencioso,
    );
    const ids = (texto: string) => servico.listarLivros(texto).map((l) => l.id);

    test("normalizar tira os acentos e as maiúsculas", () => {
      expect(normalizar("Aparição de Eça")).toBe("aparicao de eca");
    });

    describe("listarLivros com pesquisa", () => {
      test.each([
        ["eca", ["L02", "L03"]], // Eça de Queirós, pelo autor
        ["SARAMAGO", ["L08", "L09"]],
        ["aparicao", ["L07"]], // pelo título, sem o acento
        ["  mensagem ", ["L04"]],
        ["xyz", []],
      ])("«%s» encontra %j", (texto, esperado) => {
        expect(ids(texto)).toEqual(esperado);
      });

      test("sem pesquisa, lista os dez livros", () => {
        expect(ids("")).toHaveLength(10);
      });
    });

    describe("GET /livros?q=", () => {
      const servidor = iniciarServidor(servico, silencioso);
      afterAll(() => {
        servidor.stop();
      });
      const pedir = (q: string) =>
        fetch(new URL(`/livros?q=${encodeURIComponent(q)}`, servidor.url));

      test("a pesquisa chega ao serviço já descodificada", async () => {
        const livros = (await (await pedir("Eça")).json()) as { id: string }[];
        expect(livros.map((l) => l.id)).toEqual(["L02", "L03"]);
      });

      test("um % é só um carácter, não um curinga", async () => {
        expect(await (await pedir("%")).json()).toEqual([]);
      });

      test("uma pesquisa com mais de 50 caracteres é recusada", async () => {
        expect((await pedir("a".repeat(51))).status).toBe(400);
      });
    });

Saída de bun test 14-Projeto-Final/biblioteca/testes/pesquisa.test.ts:

    bun test v1.5.0 (9749a871a)

    14-Projeto-Final\biblioteca\testes\pesquisa.test.ts:
    (pass) normalizar tira os acentos e as maiúsculas [2.01ms]
    (pass) listarLivros com pesquisa > «eca» encontra ["L02","L03"] [0.58ms]
    (pass) listarLivros com pesquisa > «SARAMAGO» encontra ["L08","L09"] [0.07ms]
    (pass) listarLivros com pesquisa > «aparicao» encontra ["L07"] [0.05ms]
    (pass) listarLivros com pesquisa > «  mensagem » encontra ["L04"] [0.08ms]
    (pass) listarLivros com pesquisa > «xyz» encontra [] [0.04ms]
    (pass) listarLivros com pesquisa > sem pesquisa, lista os dez livros [0.16ms]
    (pass) GET /livros?q= > a pesquisa chega ao serviço já descodificada [1.61ms]
    (pass) GET /livros?q= > um % é só um carácter, não um curinga [0.25ms]
    (pass) GET /livros?q= > uma pesquisa com mais de 50 caracteres é recusada [0.22ms]

     10 pass
     0 fail
     10 expect() calls
    Ran 10 tests across 1 file. [33.00ms]

Como a pesquisa é feita em TypeScript, sobre os livros que o repositório devolve, funciona igual com os dois repositórios e o `%` não tem significado especial. Num catálogo com milhares de livros, a pesquisa passaria para a porta (com LIKE e ESCAPE, como no exercício 53), e o teste de contrato mostraria logo que o LIKE do SQLite não ignora os acentos.

**Critérios:** normalizar é pura e testada; a pesquisa ignora maiúsculas, acentos e espaços nas pontas e procura no título e no autor; sem pesquisa, a lista é a de sempre; a rota recusa textos longos com 400; o teste da rota usa um texto codificado no URL.

### Exercício 60

A porta nova, em `src/portas.ts`:

    // Envia um aviso a um leitor. Pode falhar: o servidor de email cai.
    export interface Notificador {
      enviar(para: string, assunto: string, texto: string): void;
    }

Em `src/servico.ts`, o construtor recebe o notificador (`private readonly notificador: Notificador`, com o tipo importado de `./portas.ts`), a devolução chama `this.avisar(primeira);` logo a seguir ao registo «exemplar guardado», e o aviso é um método privado:

    // Chamado depois de a devolução estar guardada: uma falha aqui não a desfaz.
    private avisar(reserva: Reserva): void {
      const leitor = this.repo.leitor(reserva.leitorId);
      const campos = { reservaId: reserva.id, leitorId: reserva.leitorId };
      if (!leitor?.email) {
        this.registo.aviso("leitor sem email: avisar no balcão", campos);
        return;
      }
      const titulo = this.repo.livro(reserva.livroId)?.titulo ?? reserva.livroId;
      const ate = somarDias(this.hoje(), REGRAS.diasDeReservaGuardada);
      try {
        this.notificador.enviar(
          leitor.email,
          `Reserva disponível: ${titulo}`,
          `Guardado no balcão até ${ate}.`,
        );
        this.registo.info("aviso enviado", campos);
      } catch {
        this.registo.aviso("aviso por enviar", campos);
      }
    }

O try e catch é o ponto do exercício: a devolução já está guardada quando o aviso sai, e uma falha do email só deixa um aviso no registo, nunca desfaz a devolução nem dá erro ao balcão. O adaptador para a raiz de composição (`src/notificador.ts`):

    // Módulo 14 · Exercício 60: um notificador que escreve na consola (adaptador)
    // Usado por: 14-Projeto-Final/biblioteca/src/principal.ts
    import type { Notificador } from "./portas.ts";

    // Em produção, seria um adaptador para o servidor de email da câmara.
    export class NotificadorNaConsola implements Notificador {
      enviar(para: string, assunto: string, texto: string): void {
        console.log(`  [email para ${para}] ${assunto}. ${texto}`);
      }
    }

Quem já constrói o serviço passa o quarto argumento: `new NotificadorNaConsola()` em `principal.ts` e `{ enviar: () => {} }` em `testes/servico.test.ts` e `testes/http.test.ts`. Os testes novos (`testes/avisos.test.ts`):

    // Módulo 14 · Exercício 60: avisar o leitor quando a reserva fica guardada
    // Testes: bun test 14-Projeto-Final/biblioteca/testes/avisos.test.ts
    import { beforeEach, expect, test } from "bun:test";
    import type { Notificador } from "../src/portas.ts";
    import { RepositorioEmMemoria } from "../src/repositorio-memoria.ts";
    import { ServicoDaBiblioteca } from "../src/servico.ts";

    let enviados: string[];
    let registos: string[];
    let emailEmBaixo: boolean;

    // Um notificador falso: guarda as mensagens ou falha, conforme o teste.
    const notificador: Notificador = {
      enviar: (para, assunto, texto) => {
        if (emailEmBaixo) throw new Error("servidor de email indisponível");
        enviados.push(`${para} · ${assunto} · ${texto}`);
      },
    };
    const registo = {
      info: (msg: string) => registos.push(msg),
      aviso: (msg: string) => registos.push(msg),
    };
    const novoServico = () =>
      new ServicoDaBiblioteca(
        new RepositorioEmMemoria(),
        () => "2026-12-15",
        registo,
        notificador,
      );

    beforeEach(() => {
      enviados = [];
      registos = [];
      emailEmBaixo = false;
    });

    test("avisa por email o primeiro da fila", () => {
      novoServico().devolver("P06");
      expect(enviados).toEqual([
        "carla.mendes@exemplo.pt · Reserva disponível: A Cidade e as Serras" +
          " · Guardado no balcão até 2026-12-18.",
      ]);
      expect(registos).toContain("aviso enviado");
    });

    test("um leitor sem email fica para o balcão avisar", () => {
      const servico = novoServico();
      servico.reservar(4, "L08"); // o Diogo não tem email
      servico.devolver("P09");
      expect(enviados).toEqual([]);
      expect(registos).toContain("leitor sem email: avisar no balcão");
    });

    test("se o email falhar, a devolução fica feita na mesma", () => {
      emailEmBaixo = true;
      const r = novoServico().devolver("P06");
      expect(r.ok && r.valor.estado).toBe("reservado");
      expect(registos).toContain("aviso por enviar");
    });

    test("sem reservas, não há aviso", () => {
      novoServico().devolver("P09");
      expect([enviados, registos]).toEqual([[], []]);
    });

Saída de bun test 14-Projeto-Final/biblioteca/testes/avisos.test.ts:

    bun test v1.5.0 (9749a871a)

    14-Projeto-Final\biblioteca\testes\avisos.test.ts:
    (pass) avisa por email o primeiro da fila [2.19ms]
    (pass) um leitor sem email fica para o balcão avisar [1.17ms]
    (pass) se o email falhar, a devolução fica feita na mesma [0.21ms]
    (pass) sem reservas, não há aviso [0.09ms]

     4 pass
     0 fail
     7 expect() calls
    Ran 4 tests across 1 file. [24.00ms]

Na demonstração (bun run 14-Projeto-Final/biblioteca/src/principal.ts), o email aparece antes da linha do pedido, porque é escrito enquanto o servidor trata a devolução:

      [email para carla.mendes@exemplo.pt] Reserva disponível: A Cidade e as Serras. Guardado no balcão até 2026-12-18.
    POST /emprestimos/P06/devolucao → 200
      {"emprestimoId":"P06","exemplarId":"E05","multaCent":0,"estado":"reservado","guardadoPara":3}

**Critérios:** o serviço depende da porta e não de um adaptador; o leitor sem email e a falha do envio estão tratados e testados; a devolução nunca falha por causa do aviso; o adaptador da consola fica na raiz de composição; os testes antigos foram atualizados e continuam a passar.
