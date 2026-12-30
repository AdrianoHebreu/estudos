### Exercício 49

Uma resposta-modelo:

    ADR 002: Avisos aos leitores por eventos
    Estado: aceite (2026-12-15)
    Contexto: quando um exemplar fica guardado para uma reserva, o leitor tem
      de ser avisado. O servidor de email da câmara falha algumas vezes por
      semana, há leitores sem email e no próximo ano a câmara quer avisos por
      SMS. A devolução é o caso de uso mais usado no balcão e não pode
      falhar por causa do email.
    Decisão: a devolução publica o evento ExemplarGuardado e termina. Um
      módulo de avisos subscreve o evento, escolhe o canal de cada leitor e
      tenta de novo quando o envio falha. Os leitores sem contacto ficam numa
      lista para o balcão avisar.
    Consequências: uma falha do email já não impede devoluções; o SMS é um
      ouvinte novo, sem mexer na devolução. Em contrapartida, o aviso chega
      com algum atraso, o fluxo deixa de estar numa só função e é preciso
      registar os eventos para seguir um aviso que não chegou (módulo 13).

**Critérios:** as cinco partes do formato de Nygard; o contexto descreve forças reais e em tensão (falhas do email, leitores sem email, SMS no futuro), sem tomar partido; a decisão está na voz ativa e escolhe uma opção; as consequências incluem pelo menos um custo da decisão; cabe em 20 linhas.

### Exercício 50

Uma resposta-modelo:

| Característica | Situação | Resposta esperada | Medida | Decisão que ajuda |
|---|---|---|---|---|
| Eficiência de desempenho | 50 pedidos de disponibilidade por segundo às 18h | Responde sem fila | 95% em menos de 200 ms | Monólito sem chamadas de rede internas |
| Fiabilidade | O servidor de email falha durante uma hora | As devoluções continuam e os avisos saem depois | 0 devoluções perdidas; avisos enviados até 1 h depois | Avisos por eventos (ADR 002) |
| Segurança (security) | Um leitor pede as multas de outro leitor | Pedido recusado e registado | 100% dos pedidos alheios com 403 | Verificação de acesso no adaptador HTTP |
| Manutenibilidade | O regulamento muda a multa infantil | Só muda a regra e os seus testes | 1 módulo alterado, menos de 1 dia | Núcleo hexagonal com regras isoladas |
| Flexibilidade | A câmara troca o SQLite por outro servidor de base de dados | Só muda um adaptador | 0 linhas alteradas no núcleo | Porta `RepositorioDoCatalogo` |

Conflitos: segurança contra desempenho, porque cada verificação de acesso e cada registo de auditoria acrescenta tempo a cada pedido; flexibilidade contra manutenibilidade a curto prazo, porque cada porta e cada adaptador é mais código e mais um sítio para mudar quando o domínio muda.

**Critérios:** cada cenário tem um número que se pode medir; a resposta diz o que o sistema faz, não como é construído; a decisão de arquitetura está ligada ao cenário certo; os conflitos são concretos e explicados.

### Exercício 51

O adaptador implementa a mesma porta, por isso o núcleo não muda uma linha. As consultas usam parâmetros `?` e o `get` do bun:sqlite devolve null quando não encontra nada, que se converte em undefined para cumprir o contrato da porta.

    // Exercício 51: um segundo adaptador de saída, com bun:sqlite
    import { Database } from "bun:sqlite";
    import {
      carregarBiblioteca,
      type Exemplar,
      type Livro,
    } from "../../00-Introducao/exemplos/biblioteca.ts";
    import type { RepositorioDoCatalogo } from "./01-nucleo.ts";

    export class RepositorioSqlite implements RepositorioDoCatalogo {
      private readonly bd = new Database(":memory:");

      constructor() {
        this.bd.run(`CREATE TABLE livros (
          id TEXT PRIMARY KEY, titulo TEXT, autor TEXT, ano INTEGER, genero TEXT)`);
        this.bd.run(`CREATE TABLE exemplares (
          id TEXT PRIMARY KEY, livroId TEXT REFERENCES livros (id), estado TEXT)`);
        const dados = carregarBiblioteca();
        const livro = this.bd.prepare("INSERT INTO livros VALUES (?, ?, ?, ?, ?)");
        const exemplar = this.bd.prepare("INSERT INTO exemplares VALUES (?, ?, ?)");
        this.bd.transaction(() => {
          for (const l of dados.livros) {
            livro.run(l.id, l.titulo, l.autor, l.ano, l.genero);
          }
          for (const e of dados.exemplares) exemplar.run(e.id, e.livroId, e.estado);
        })();
      }

      livros(): readonly Livro[] {
        return this.bd.query<Livro, []>("SELECT * FROM livros ORDER BY id").all();
      }

      livro(id: string): Livro | undefined {
        const sql = "SELECT * FROM livros WHERE id = ?";
        return this.bd.query<Livro, [string]>(sql).get(id) ?? undefined;
      }

      exemplaresDoLivro(livroId: string): readonly Exemplar[] {
        const sql = "SELECT * FROM exemplares WHERE livroId = ? ORDER BY id";
        return this.bd.query<Exemplar, [string]>(sql).all(livroId);
      }

      exemplar(id: string): Exemplar | undefined {
        const sql = "SELECT * FROM exemplares WHERE id = ?";
        return this.bd.query<Exemplar, [string]>(sql).get(id) ?? undefined;
      }

      guardar(e: Exemplar): void {
        const sql = "UPDATE exemplares SET livroId = ?, estado = ? WHERE id = ?";
        this.bd.query(sql).run(e.livroId, e.estado, e.id);
      }
    }

O teste de contrato, em `06-repositorios.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { type RepositorioDoCatalogo, ServicoDoCatalogo } from "./01-nucleo.ts";
    import { RepositorioEmMemoria } from "./02-adaptadores.ts";
    import { RepositorioSqlite } from "./06-repositorio-sqlite.ts";

    const adaptadores: [string, () => RepositorioDoCatalogo][] = [
      ["em memória", () => new RepositorioEmMemoria()],
      ["SQLite", () => new RepositorioSqlite()],
    ];

    describe.each(adaptadores)("repositório %s", (_nome, criar) => {
      test("tem os 10 livros, por ordem de id", () => {
        const ids = criar()
          .livros()
          .map((l) => l.id);
        expect(ids).toHaveLength(10);
        expect(ids[0]).toBe("L01");
      });

      test("encontra os exemplares de um livro", () => {
        const exemplares = criar().exemplaresDoLivro("L04");
        expect(exemplares.map((e) => [e.id, e.estado])).toEqual([
          ["E06", "emprestado"],
          ["E07", "em_reparacao"],
        ]);
      });

      test("um id que não existe dá undefined", () => {
        const repositorio = criar();
        expect(repositorio.livro("L99")).toBeUndefined();
        expect(repositorio.exemplar("E99")).toBeUndefined();
      });

      test("guardar muda o estado do exemplar", () => {
        const repositorio = criar();
        repositorio.guardar({ id: "E02", livroId: "L01", estado: "emprestado" });
        expect(repositorio.exemplar("E02")?.estado).toBe("emprestado");
      });

      test("o serviço do núcleo funciona igual por cima", () => {
        const servico = new ServicoDoCatalogo(criar());
        expect(servico.emprestar("E02").ok).toBe(true);
        expect(servico.disponibilidadeDe("L01")).toMatchObject({
          ok: true,
          valor: { disponiveis: 0, total: 2 },
        });
      });
    });

Saída de bun test 06-repositorios.test.ts:

    (pass) repositório em memória > tem os 10 livros, por ordem de id [0.26ms]
    (pass) repositório em memória > encontra os exemplares de um livro [0.12ms]
    (pass) repositório em memória > um id que não existe dá undefined [0.08ms]
    (pass) repositório em memória > guardar muda o estado do exemplar [0.08ms]
    (pass) repositório em memória > o serviço do núcleo funciona igual por cima [0.15ms]
    (pass) repositório SQLite > tem os 10 livros, por ordem de id [1.45ms]
    (pass) repositório SQLite > encontra os exemplares de um livro [1.70ms]
    (pass) repositório SQLite > um id que não existe dá undefined [0.49ms]
    (pass) repositório SQLite > guardar muda o estado do exemplar [0.41ms]
    (pass) repositório SQLite > o serviço do núcleo funciona igual por cima [0.43ms]

     10 pass
     0 fail

Na raiz de composição, a troca é um import e uma linha:

    import { RepositorioSqlite } from "./06-repositorio-sqlite.ts";

    const servico = new ServicoDoCatalogo(new RepositorioSqlite());

A saída de bun run 03-arranque.ts é a mesma do exemplo do módulo, linha a linha. O teste de arquitetura do exemplo 05 fica vermelho, e ainda bem: a raiz de composição passou a importar um terceiro ficheiro e a regra tem de ser revista de propósito.

    error: expect(received).toEqual(expected)

      [
        "./01-nucleo.ts",
        "./02-adaptadores.ts",
    +   "./06-repositorio-sqlite.ts",
      ]

Depois de acrescentares "./06-repositorio-sqlite.ts" à lista esperada, a pasta inteira passa: 21 pass, 0 fail.

**Critérios:** o adaptador implementa a porta sem a mudar; consultas parametrizadas; null convertido em undefined; os mesmos testes correm contra os dois adaptadores; a troca na raiz de composição não mexe no núcleo nem no adaptador HTTP; percebes porque o teste de arquitetura falhou.

### Exercício 52

O evento sai pelo núcleo através de uma porta nova, por isso o núcleo continua sem saber quem ouve. Acrescentos ao `01-nucleo.ts`:

    // Segunda porta de saída: o núcleo anuncia factos, sem saber quem ouve.
    export type EventoDoCatalogo = {
      tipo: "ExemplarDevolvido";
      exemplarId: string;
      livroId: string;
    };

    export interface PublicadorDeEventos {
      publicar(evento: EventoDoCatalogo): void;
    }

    // Em CasosDeUsoDoCatalogo:
      devolver(exemplarId: string): Resultado<Exemplar>;

    // Em ServicoDoCatalogo, o construtor recebe as duas portas:
      constructor(
        private readonly repositorio: RepositorioDoCatalogo,
        private readonly eventos: PublicadorDeEventos,
      ) {}

      devolver(exemplarId: string): Resultado<Exemplar> {
        const exemplar = this.repositorio.exemplar(exemplarId);
        if (exemplar === undefined) {
          const mensagem = `Não existe o exemplar ${exemplarId}`;
          return { ok: false, falha: "nao_encontrado", mensagem };
        }
        if (exemplar.estado !== "emprestado") {
          const mensagem = `O exemplar ${exemplarId} não está emprestado`;
          return { ok: false, falha: "indisponivel", mensagem };
        }
        const devolvido: Exemplar = { ...exemplar, estado: "disponivel" };
        this.repositorio.guardar(devolvido);
        this.eventos.publicar({
          tipo: "ExemplarDevolvido",
          exemplarId,
          livroId: exemplar.livroId,
        });
        return { ok: true, valor: devolvido };
      }

Acrescentos ao `02-adaptadores.ts` (importa também os tipos `EventoDoCatalogo` e `PublicadorDeEventos`):

    // Adaptador de saída para os eventos: por agora, escreve-os no registo.
    export class PublicadorNaConsola implements PublicadorDeEventos {
      publicar(evento: EventoDoCatalogo): void {
        console.log(`  [evento] ${evento.tipo} ${evento.exemplarId}`);
      }
    }

    // Em criarAdaptadorHttp, antes da rota desconhecida:
        const devolucao = /^\/exemplares\/([^/]+)\/devolucao$/.exec(pathname)?.[1];
        if (pedido.method === "POST" && devolucao !== undefined) {
          return responder(casos.devolver(devolucao));
        }

Na raiz de composição, o serviço recebe `new PublicadorNaConsola()` como segundo argumento e os pedidos passam a ser estes:

    await pedir("POST", "/exemplares/E05/devolucao");
    await pedir("POST", "/exemplares/E05/devolucao");
    await pedir("GET", "/livros/L03");

Saída de bun run 03-arranque.ts (o evento aparece antes da linha do pedido porque é escrito enquanto o servidor trata o pedido):

      [evento] ExemplarDevolvido E05
    POST /exemplares/E05/devolucao → 200
      {"id":"E05","livroId":"L03","estado":"disponivel"}
    POST /exemplares/E05/devolucao → 409
      {"erro":"O exemplar E05 não está emprestado"}
    GET /livros/L03 → 200
      {"livroId":"L03","titulo":"A Cidade e as Serras","disponiveis":1,"total":1}

Nos testes do núcleo, o publicador falso é um objeto com uma função que guarda os eventos numa lista:

    let publicados: EventoDoCatalogo[];

    beforeEach(() => {
      repositorio = new RepositorioDeTeste();
      publicados = [];
      servico = new ServicoDoCatalogo(repositorio, {
        publicar: (e) => publicados.push(e),
      });
    });

    describe("devolver", () => {
      test("devolve, guarda e publica ExemplarDevolvido", () => {
        servico.emprestar("E03");
        expect(servico.devolver("E03").ok).toBe(true);
        expect(repositorio.exemplar("E03")?.estado).toBe("disponivel");
        expect(publicados).toEqual([
          { tipo: "ExemplarDevolvido", exemplarId: "E03", livroId: "L02" },
        ]);
      });

      test("não devolve um exemplar que não está emprestado", () => {
        expect(servico.devolver("E04")).toMatchObject({ falha: "indisponivel" });
        expect(publicados).toEqual([]);
      });
    });

No teste do adaptador, o stub ganha `devolver` e um teste novo:

      devolver: (id) => ({
        ok: true,
        valor: { id, livroId: "L01", estado: "disponivel" },
      }),

      test("POST /exemplares/:id/devolucao chama devolver", async () => {
        const resposta = pedido("POST", "/exemplares/E05/devolucao");
        expect(resposta.status).toBe(200);
        expect(await resposta.json()).toMatchObject({ estado: "disponivel" });
      });

Saída de bun test na pasta (cortei os tempos):

    (pass) devolver > devolve, guarda e publica ExemplarDevolvido
    (pass) devolver > não devolve um exemplar que não está emprestado
    ...
    (pass) adaptador HTTP > POST /exemplares/:id/devolucao chama devolver
    (pass) o núcleo não depende de nada em tempo de execução
    (pass) o núcleo não conhece HTTP nem o Bun
    (pass) só a raiz de composição junta o núcleo e os adaptadores

     14 pass
     0 fail

**Critérios:** o evento é publicado só depois de o exemplar ser guardado, e só quando a devolução é aceite; o núcleo conhece a porta `PublicadorDeEventos`, nunca o `PublicadorNaConsola`; a rota nova só traduz HTTP; o teste de arquitetura continua verde sem ser alterado.
