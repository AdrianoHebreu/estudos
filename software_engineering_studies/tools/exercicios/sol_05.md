### Exercício 21

| Problema | Padrão | Porquê |
|---|---|---|
| 1. Leitor de códigos de barras | Adapter | A interface do aparelho é diferente da que o balcão espera; o adaptador traduz `code` para `ExemplarId` e fica como o único sítio que conhece o formato do aparelho |
| 2. Reações ao pagamento de uma multa | Observer | Várias reações independentes a um evento, e mais a caminho; o pagamento publica e não conhece quem reage |
| 3. Renovação diferente na época de exames | Strategy | O algoritmo varia e escolhe-se em execução; uma política de renovação por período, com a mesma interface |
| 4. Medir o tempo das pesquisas | Decorator | Acrescenta comportamento à volta de `procurar` sem mudar o catálogo, como o registo do exemplo 04 |
| 5. Testes sem base de dados | Repository | O serviço depende de uma coleção abstrata; os testes usam a implementação em memória |
| 6. Uma só forma de calcular o prazo | Nenhum | Não há variação: uma função simples chega (YAGNI); a Strategy só quando aparecer a segunda forma |
| 7. Email, SMS ou papel conforme o leitor | Factory | Um só sítio escolhe e cria o notificador certo a partir dos dados do leitor, como `criarNotificador` |

**Critérios:** os sete casos com o padrão certo; a resposta 6 é «nenhum», com a razão; cada justificação fala do problema (o que varia, quem não deve conhecer quem) e não só do nome.

### Exercício 22

A estratégia nova é mais uma classe que implementa `PoliticaDeMulta`; nem a interface, nem `multaDoEmprestimo`, nem as outras políticas mudam (é o princípio aberto e fechado do módulo 04). Os valores entram pelo construtor, por isso a mesma classe serve para outras tolerâncias. A pasta da solução fica dois níveis abaixo da pasta do curso, para importar o exemplo com `../../05-Padroes-de-Design/exemplos/01-strategy.ts`. O ficheiro `senior.ts`:

    import {
      multaDoEmprestimo,
      type PoliticaDeMulta,
      POLITICAS,
    } from "../../05-Padroes-de-Design/exemplos/01-strategy.ts";

    // Uma estratégia nova: alguns dias de tolerância, depois um valor por dia.
    export class MultaComTolerancia implements PoliticaDeMulta {
      constructor(
        readonly nome: string,
        private readonly diasDeTolerancia: number,
        private readonly centPorDia: number,
        private readonly maximoCent: number,
      ) {}

      calcular(diasDeAtraso: number): number {
        const diasPagos = Math.max(0, diasDeAtraso - this.diasDeTolerancia);
        return Math.min(diasPagos * this.centPorDia, this.maximoCent);
      }
    }

    export const senior = new MultaComTolerancia("sénior", 3, 10, 300);

    if (import.meta.main) {
      for (const dias of [2, 3, 7, 47]) {
        const s = multaDoEmprestimo(senior, "2026-12-01", diaDepois(dias));
        const a = POLITICAS.adulto.calcular(dias);
        console.log(`${dias} dias: sénior ${s}, adulto ${a}`);
      }
    }

    function diaDepois(dias: number): string {
      const ms = Date.parse("2026-12-01T00:00:00Z") + dias * 86_400_000;
      return new Date(ms).toISOString().slice(0, 10);
    }

O `senior.test.ts`:

    import { expect, test } from "bun:test";
    import {
      multaDoEmprestimo,
      type PoliticaDeMulta,
    } from "../../05-Padroes-de-Design/exemplos/01-strategy.ts";
    import { MultaComTolerancia, senior } from "./senior.ts";

    test.each([
      [0, 0],
      [3, 0],
      [4, 10],
      [7, 40],
      [47, 300],
    ])("sénior com %d dias de atraso paga %d cêntimos", (dias, cent) => {
      expect(senior.calcular(dias)).toBe(cent);
    });

    test("o contexto usa a política nova sem mudar", () => {
      const politica: PoliticaDeMulta = senior;
      expect(multaDoEmprestimo(politica, "2026-12-01", "2026-12-08")).toBe(40);
    });

    test("a tolerância e os valores são parâmetros", () => {
      const semTolerancia = new MultaComTolerancia("teste", 0, 20, 500);
      expect(semTolerancia.calcular(3)).toBe(60);
    });

Com bun run senior.ts:

    2 dias: sénior 0, adulto 40
    3 dias: sénior 0, adulto 60
    7 dias: sénior 40, adulto 140
    47 dias: sénior 300, adulto 500

Com bun test senior.test.ts:

    bun test v1.5.0 (9749a871a)

    senior.test.ts:
    (pass) sénior com 0 dias de atraso paga 0 cêntimos [0.10ms]
    (pass) sénior com 3 dias de atraso paga 0 cêntimos
    (pass) sénior com 4 dias de atraso paga 10 cêntimos
    (pass) sénior com 7 dias de atraso paga 40 cêntimos
    (pass) sénior com 47 dias de atraso paga 300 cêntimos
    (pass) o contexto usa a política nova sem mudar [0.07ms]
    (pass) a tolerância e os valores são parâmetros [0.02ms]

     7 pass
     0 fail
     7 expect() calls
    Ran 7 tests across 1 file. [22.00ms]

**Critérios:** a interface `PoliticaDeMulta` do exemplo não muda; 3 dias pagam 0 e 4 dias pagam 10; o teto de 300 cêntimos é respeitado; os testes passam.

### Exercício 23

O adaptador é o único sítio que conhece o CSV: o separador, a barra entre autores, o cabeçalho e as linhas com erros. Para o resto da Biblioteca, é só mais uma `FonteDeLivros`. As linhas inválidas não interrompem a importação, ficam registadas com o número da linha (contando o cabeçalho como linha 1), para alguém as corrigir. O ficheiro `csv.ts`:

    import type { Livro } from "../../00-Introducao/exemplos/biblioteca.ts";
    import type { FonteDeLivros } from "../../05-Padroes-de-Design/exemplos/03-adapter.ts";

    export interface LinhaRejeitada {
      linha: number;
      motivo: string;
    }

    // Adapter: o texto CSV do fornecedor passa a ser uma FonteDeLivros.
    export class CatalogoCsvAdapter implements FonteDeLivros {
      readonly #livros: Livro[] = [];
      readonly rejeitadas: LinhaRejeitada[] = [];

      constructor(texto: string) {
        const linhas = texto.trim().split(/\r?\n/).slice(1); // sem o cabeçalho
        linhas.forEach((conteudo, i) => {
          const resultado = paraLivro(conteudo);
          if (typeof resultado === "string") {
            this.rejeitadas.push({ linha: i + 2, motivo: resultado });
          } else {
            this.#livros.push(resultado);
          }
        });
      }

      procurar(termo: string): readonly Livro[] {
        const t = termo.toLowerCase();
        return this.#livros.filter(
          (l) =>
            l.titulo.toLowerCase().includes(t) || l.autor.toLowerCase().includes(t),
        );
      }
    }

    function paraLivro(conteudo: string): Livro | string {
      const campos = conteudo.split(";").map((c) => c.trim());
      if (campos.length !== 4) return `esperava 4 campos, há ${campos.length}`;
      const [isbn = "", titulo = "", autores = "", ano = ""] = campos;
      if (!/^\d{13}$/.test(isbn)) return `ISBN inválido: ${isbn}`;
      if (!/^\d{4}$/.test(ano)) return `ano inválido: ${ano}`;
      return {
        id: `ISBN-${isbn}`,
        titulo,
        autor: autores.split("/").join(" e "),
        ano: Number(ano),
        genero: "outro",
      };
    }

    export const EXEMPLO = `isbn;titulo;autores;ano
    9780000000001;Os Lusíadas;Luís de Camões;1572
    9780000000002;Contos Exemplares;Sophia de Mello Breyner Andresen;1962
    9780000000003;Guia de Lisboa;Ana Lopes/Rui Neves;2019
    978972;Livro sem ISBN;Alguém;2001
    9780000000004;Sem ano;Alguém
    `;

    if (import.meta.main) {
      const catalogo = new CatalogoCsvAdapter(EXEMPLO);
      for (const l of catalogo.procurar("")) {
        console.log(`${l.id} ${l.titulo}, ${l.autor} (${l.ano})`);
      }
      for (const r of catalogo.rejeitadas) {
        console.log(`Linha ${r.linha} rejeitada: ${r.motivo}`);
      }
    }

O `csv.test.ts`:

    import { describe, expect, test } from "bun:test";
    import type { FonteDeLivros } from "../../05-Padroes-de-Design/exemplos/03-adapter.ts";
    import { CatalogoCsvAdapter, EXEMPLO } from "./csv.ts";

    describe("CatalogoCsvAdapter", () => {
      const catalogo: FonteDeLivros = new CatalogoCsvAdapter(EXEMPLO);

      test("traduz uma linha para Livro", () => {
        expect(catalogo.procurar("Lusíadas")).toEqual([
          {
            id: "ISBN-9780000000001",
            titulo: "Os Lusíadas",
            autor: "Luís de Camões",
            ano: 1572,
            genero: "outro",
          },
        ]);
      });

      test("junta vários autores com «e»", () => {
        expect(catalogo.procurar("lisboa")[0]?.autor).toBe("Ana Lopes e Rui Neves");
      });

      test("procura também pelo autor", () => {
        expect(catalogo.procurar("sophia").map((l) => l.ano)).toEqual([1962]);
      });

      test("rejeita linhas inválidas e diz porquê", () => {
        expect(new CatalogoCsvAdapter(EXEMPLO).rejeitadas).toEqual([
          { linha: 5, motivo: "ISBN inválido: 978972" },
          { linha: 6, motivo: "esperava 4 campos, há 3" },
        ]);
      });

      test("aceita fins de linha do Windows", () => {
        const texto = "isbn;titulo;autores;ano\r\n9780000000001;A;B;2000\r\n";
        expect(new CatalogoCsvAdapter(texto).procurar("a")).toHaveLength(1);
      });
    });

Com bun run csv.ts:

    ISBN-9780000000001 Os Lusíadas, Luís de Camões (1572)
    ISBN-9780000000002 Contos Exemplares, Sophia de Mello Breyner Andresen (1962)
    ISBN-9780000000003 Guia de Lisboa, Ana Lopes e Rui Neves (2019)
    Linha 5 rejeitada: ISBN inválido: 978972
    Linha 6 rejeitada: esperava 4 campos, há 3

Com bun test csv.test.ts:

    bun test v1.5.0 (9749a871a)

    csv.test.ts:
    (pass) CatalogoCsvAdapter > traduz uma linha para Livro [0.11ms]
    (pass) CatalogoCsvAdapter > junta vários autores com «e» [0.03ms]
    (pass) CatalogoCsvAdapter > procura também pelo autor [0.03ms]
    (pass) CatalogoCsvAdapter > rejeita linhas inválidas e diz porquê [0.70ms]
    (pass) CatalogoCsvAdapter > aceita fins de linha do Windows [0.06ms]

     5 pass
     0 fail
     5 expect() calls
    Ran 5 tests across 1 file. [19.00ms]

**Critérios:** implementa `FonteDeLivros` sem a mudar; autores juntos com « e »; as linhas 5 e 6 rejeitadas com o motivo certo; os fins de linha do Windows funcionam; os testes passam.

### Exercício 24

O relógio injetado é o que torna a validade testável sem esperar um minuto: o `RelogioManual` avança o que o teste mandar. Cada entrada guarda o momento em que foi criada, e a comparação usa «menos de» `validadeMs`, por isso aos 60 000 ms a entrada já expirou. Como o decorador tem a mesma interface, empilha-se com o `ComRegisto` do exemplo 04 sem nenhuma alteração. O ficheiro `cache.ts`:

    import {
      carregarBiblioteca,
      type Livro,
    } from "../../00-Introducao/exemplos/biblioteca.ts";
    import {
      CatalogoLocal,
      type FonteDeLivros,
    } from "../../05-Padroes-de-Design/exemplos/03-adapter.ts";

    export interface Relogio {
      agoraMs(): number;
    }

    interface Entrada {
      resultado: readonly Livro[];
      guardadoEm: number;
    }

    // Decorator: a mesma interface, com cache que expira ao fim de validadeMs.
    export function comCacheComValidade(
      interior: FonteDeLivros,
      relogio: Relogio,
      validadeMs: number,
    ): FonteDeLivros {
      const cache = new Map<string, Entrada>();
      return {
        procurar(termo) {
          const chave = termo.trim().toLowerCase();
          const agora = relogio.agoraMs();
          const entrada = cache.get(chave);
          if (entrada !== undefined && agora - entrada.guardadoEm < validadeMs) {
            return entrada.resultado;
          }
          const resultado = interior.procurar(termo);
          cache.set(chave, { resultado, guardadoEm: agora });
          return resultado;
        },
      };
    }

    // Um relógio que só avança quando o teste manda.
    export class RelogioManual implements Relogio {
      #agora = 0;
      agoraMs(): number {
        return this.#agora;
      }
      avancar(ms: number): void {
        this.#agora += ms;
      }
    }

    if (import.meta.main) {
      const local = new CatalogoLocal(carregarBiblioteca().livros);
      let pesquisas = 0;
      const contado: FonteDeLivros = {
        procurar: (t) => {
          pesquisas++;
          return local.procurar(t);
        },
      };
      const relogio = new RelogioManual();
      const catalogo = comCacheComValidade(contado, relogio, 60_000);
      for (const [segundos, termo] of [
        [0, "Eça"],
        [30, "eça"],
        [61, "Eça"],
        [62, " EÇA "],
      ] as const) {
        relogio.avancar(segundos * 1000 - relogio.agoraMs());
        const n = catalogo.procurar(termo).length;
        console.log(
          `${segundos} s, "${termo}": ${n} livros, pesquisas ${pesquisas}`,
        );
      }
    }

O `cache.test.ts`:

    import { beforeEach, describe, expect, test } from "bun:test";
    import type { FonteDeLivros } from "../../05-Padroes-de-Design/exemplos/03-adapter.ts";
    import { ComRegisto } from "../../05-Padroes-de-Design/exemplos/04-decorator.ts";
    import { comCacheComValidade, RelogioManual } from "./cache.ts";

    describe("comCacheComValidade", () => {
      let pesquisas: string[];
      let relogio: RelogioManual;
      let catalogo: FonteDeLivros;

      beforeEach(() => {
        pesquisas = [];
        relogio = new RelogioManual();
        const falso: FonteDeLivros = {
          procurar: (t) => {
            pesquisas.push(t);
            return [];
          },
        };
        catalogo = comCacheComValidade(falso, relogio, 60_000);
      });

      test("dentro da validade não repete a pesquisa", () => {
        catalogo.procurar("Eça");
        relogio.avancar(59_999);
        catalogo.procurar("eça");
        expect(pesquisas).toEqual(["Eça"]);
      });

      test("ao fim da validade pesquisa outra vez", () => {
        catalogo.procurar("Eça");
        relogio.avancar(60_000);
        catalogo.procurar("Eça");
        expect(pesquisas).toEqual(["Eça", "Eça"]);
      });

      test("termos diferentes têm entradas diferentes", () => {
        catalogo.procurar("Eça");
        catalogo.procurar("Pessoa");
        catalogo.procurar(" PESSOA ");
        expect(pesquisas).toEqual(["Eça", "Pessoa"]);
      });

      test("empilha-se com o decorador de registo", () => {
        const linhas: string[] = [];
        const comRegisto = new ComRegisto(catalogo, (l) => linhas.push(l));
        comRegisto.procurar("Eça");
        comRegisto.procurar("Eça");
        expect(linhas).toHaveLength(2);
        expect(pesquisas).toHaveLength(1);
      });
    });

Com bun run cache.ts, que simula pesquisas aos 0, 30, 61 e 62 segundos:

    0 s, "Eça": 2 livros, pesquisas 1
    30 s, "eça": 2 livros, pesquisas 1
    61 s, "Eça": 2 livros, pesquisas 2
    62 s, " EÇA ": 2 livros, pesquisas 2

Com bun test cache.test.ts:

    bun test v1.5.0 (9749a871a)

    cache.test.ts:
    (pass) comCacheComValidade > dentro da validade não repete a pesquisa [0.24ms]
    (pass) comCacheComValidade > ao fim da validade pesquisa outra vez [0.03ms]
    (pass) comCacheComValidade > termos diferentes têm entradas diferentes [0.02ms]
    (pass) comCacheComValidade > empilha-se com o decorador de registo [0.07ms]

     4 pass
     0 fail
     5 expect() calls
    Ran 4 tests across 1 file. [21.00ms]

**Critérios:** a cache não lê o relógio do sistema; aos 59 999 ms não repete a pesquisa e aos 60 000 ms repete; maiúsculas e espaços nas pontas dão a mesma entrada; o empilhamento com o registo funciona; os testes passam sem esperas reais.
