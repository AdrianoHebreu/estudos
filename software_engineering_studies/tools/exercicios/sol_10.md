### Exercício 41

As seis mensagens e a subida que cada uma pede:

| Alteração | Mensagem | Subida |
|---|---|---|
| Multa infantil | `fix(multas): cobrar 10 cêntimos por dia aos leitores infantis` | PATCH |
| Pesquisa por autor | `feat(catalogo): pesquisar livros por autor` | MINOR |
| README | `docs: explicar no README como correr os testes` | nenhuma |
| Retirar `tratar` | `refactor(emprestimos)!: substituir tratar por devolver e renovar` | MAJOR |
| Testes de propriedades | `test(multas): acrescentar testes de propriedades` | nenhuma |
| Índice por leitor | `perf(emprestimos): indexar os empréstimos por leitor` | nenhuma |

A quarta é uma `refactor` e mesmo assim pede uma MAJOR: o que conta é a quebra, marcada com `!` e explicada no rodapé `BREAKING CHANGE:`. Da 2.3.1 sai a 3.0.0; sem a quarta, a maior subida é a do `feat`, e sai a 2.4.0. Os testes, em `exercicio-41.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { lerCommit, proximaVersao, subidaDoCommit } from "./01-commits.ts";

    const mensagens = [
      "fix(multas): cobrar 10 cêntimos por dia aos leitores infantis",
      "feat(catalogo): pesquisar livros por autor",
      "docs: explicar no README como correr os testes",
      [
        "refactor(emprestimos)!: substituir tratar por devolver e renovar",
        "",
        "A função tratar(b, id, dia, renovar) foi retirada.",
        "",
        "BREAKING CHANGE: quem chamava tratar passa a chamar devolver ou renovar.",
      ].join("\n"),
      "test(multas): acrescentar testes de propriedades",
      "perf(emprestimos): indexar os empréstimos por leitor",
    ];

    describe("as seis mensagens do exercício 41", () => {
      test.each(mensagens)("%p segue a especificação", (mensagem) => {
        expect(lerCommit(mensagem)).not.toBeNull();
      });

      test("cada uma pede a subida esperada", () => {
        const subidas = mensagens.map((m) => {
          const commit = lerCommit(m);
          return commit ? subidaDoCommit(commit) : "inválida";
        });
        expect(subidas).toEqual([
          "patch",
          "minor",
          "nenhuma",
          "major",
          "nenhuma",
          "nenhuma",
        ]);
      });

      test("a partir da 2.3.1, a versão seguinte é a 3.0.0", () => {
        expect(proximaVersao("2.3.1", mensagens)).toBe("3.0.0");
      });

      test("sem a quebra, seria a 2.4.0", () => {
        const semQuebra = mensagens.filter((_, i) => i !== 3);
        expect(proximaVersao("2.3.1", semQuebra)).toBe("2.4.0");
      });
    });

Executa com bun test ./10-Versoes-e-Colaboracao/exemplos/exercicio-41.test.ts:

    bun test v1.5.0 (9749a871a)

    10-Versoes-e-Colaboracao\exemplos\exercicio-41.test.ts:
    (pass) as seis mensagens do exercício 41 > "fix(multas): cobrar 10 cêntimos por dia aos leitores infantis" segue a especificação [0.31ms]
    (pass) as seis mensagens do exercício 41 > "feat(catalogo): pesquisar livros por autor" segue a especificação [0.02ms]
    (pass) as seis mensagens do exercício 41 > "docs: explicar no README como correr os testes" segue a especificação
    (pass) as seis mensagens do exercício 41 > "refactor(emprestimos)!: substituir tratar por devolver e renovar\n\nA função tratar(b, id, dia, renovar) foi retirada.\n\nBREAKING CHANGE: quem chamava tratar passa a chamar devolver ou renovar." segue a especificação
    (pass) as seis mensagens do exercício 41 > "test(multas): acrescentar testes de propriedades" segue a especificação
    (pass) as seis mensagens do exercício 41 > "perf(emprestimos): indexar os empréstimos por leitor" segue a especificação
    (pass) as seis mensagens do exercício 41 > cada uma pede a subida esperada [0.13ms]
    (pass) as seis mensagens do exercício 41 > a partir da 2.3.1, a versão seguinte é a 3.0.0 [0.17ms]
    (pass) as seis mensagens do exercício 41 > sem a quebra, seria a 2.4.0 [0.07ms]

     9 pass
     0 fail
     9 expect() calls
    Ran 9 tests across 1 file. [20.00ms]

**Critérios:** cada mensagem tem um tipo em minúsculas, dois pontos e espaço, e uma descrição curta no imperativo; o âmbito diz que parte da Biblioteca muda; a quebra está marcada com `!` e explicada no rodapé; as versões calculadas são 3.0.0 e 2.4.0.

### Exercício 42

O script lê a mensagem, tira as linhas de comentário que o Git lá põe e usa o `lerCommit` do exemplo 01. Em `ganchos/validar-mensagem.ts`:

    // Usado pelo gancho commit-msg: recusa mensagens fora da especificação.
    import { lerCommit } from "./01-commits.ts";

    const caminho = Bun.argv[2] ?? "";
    const texto = await Bun.file(caminho).text();
    const mensagem = texto
      .split("\n")
      .filter((linha) => !linha.startsWith("#"))
      .join("\n")
      .trim();

    if (lerCommit(mensagem) === null) {
      const primeira = mensagem.split("\n")[0];
      console.error(`mensagem recusada: «${primeira}»`);
      console.error(
        "usa tipo(âmbito): descrição, por exemplo docs: corrigir o README",
      );
      process.exit(1);
    }

O gancho, em `ganchos/commit-msg`, é só a chamada (no Linux e no macOS, torna-o executável com `chmod +x ganchos/commit-msg`):

    #!/bin/sh
    # Recebe o caminho do ficheiro com a mensagem; um erro cancela o commit.
    bun ganchos/validar-mensagem.ts "$1"

A sessão, depois do `git init -q -b main`, das duas linhas de `git config` com o nome e o email da Ana Silva e do `git config core.hooksPath ganchos`. Primeiro, o gancho a trabalhar:

    $ git add README.md ganchos
    $ git commit -m "arrumei o README"
    mensagem recusada: «arrumei o README»
    usa tipo(âmbito): descrição, por exemplo docs: corrigir o README
    $ git commit -m "docs: criar o README e o gancho commit-msg"
    [main (root-commit) e4502fb] docs: criar o README e o gancho commit-msg
     4 files changed, 109 insertions(+)
     create mode 100644 README.md
     create mode 100644 ganchos/01-commits.ts
     create mode 100644 ganchos/commit-msg
     create mode 100644 ganchos/validar-mensagem.ts

Depois, os dois ramos e o rebase (cortei a linha de progresso do rebase):

    $ git switch -c docs-testes
    Switched to a new branch 'docs-testes'
    $ git commit -am "docs: indicar a pasta dos testes"
    [docs-testes c276203] docs: indicar a pasta dos testes
     1 file changed, 1 insertion(+), 1 deletion(-)
    $ git switch main
    Switched to branch 'main'
    $ git commit -am "docs: pedir a cobertura nos testes"
    [main 3ce952c] docs: pedir a cobertura nos testes
     1 file changed, 1 insertion(+), 1 deletion(-)
    $ git switch docs-testes
    Switched to branch 'docs-testes'
    $ git rebase main
    Auto-merging README.md
    CONFLICT (content): Merge conflict in README.md
    error: could not apply c276203... docs: indicar a pasta dos testes
    hint: Resolve all conflicts manually, mark them as resolved with
    hint: "git add/rm <conflicted_files>", then run "git rebase --continue".
    hint: You can instead skip this commit: run "git rebase --skip".
    hint: To abort and get back to the state before "git rebase", run "git rebase --abort".
    Could not apply c276203... docs: indicar a pasta dos testes
    $ git status --short
    UU README.md
    $ git add README.md
    $ git rebase --continue
    [detached HEAD c490c18] docs: indicar a pasta dos testes
     1 file changed, 1 insertion(+), 1 deletion(-)
    Successfully rebased and updated refs/heads/docs-testes.
    $ git switch main
    Switched to branch 'main'
    $ git merge --ff-only docs-testes
    Updating 3ce952c..c490c18
    Fast-forward
     README.md | 2 +-
     1 file changed, 1 insertion(+), 1 deletion(-)
    $ git log --oneline --graph
    * c490c18 docs: indicar a pasta dos testes
    * 3ce952c docs: pedir a cobertura nos testes
    * e4502fb docs: criar o README e o gancho commit-msg

No momento do conflito, o README tinha as duas versões da linha:

    # Biblioteca

    <<<<<<< HEAD
    Testes: bun test --coverage
    =======
    Testes: bun test 10-Versoes-e-Colaboracao/exemplos
    >>>>>>> c276203 (docs: indicar a pasta dos testes)

A resolução junta as duas intenções numa só linha, `Testes: bun test --coverage 10-Versoes-e-Colaboracao/exemplos`, antes do `git add` e do `git rebase --continue`. Como o ramo foi refeito por cima do `main`, a fusão final é um avanço e a história fica linear. Repara que o commit do ramo mudou de identificador no rebase (`c276203` passou a `c490c18`).

**Critérios:** o autor está configurado no repositório, não em `--global`; o gancho recusa a mensagem má e aceita a boa; o conflito foi resolvido com as duas intenções e sem marcas no ficheiro; o rebase terminou com `--continue` e a fusão com `--ff-only`; o gancho está numa pasta do projeto, para a equipa o partilhar.

### Exercício 43

A secção de cada commit decide-se numa função pequena, e a ordem das secções vem de uma lista fixa, não da ordem dos commits. A versão calcula-se com o `proximaVersao`, que também é quem recusa mensagens fora da especificação. Em `exercicio-43.ts` (com uma cópia do `01-commits.ts` na mesma pasta):

    // Exercício 43: gerar a secção do changelog a partir dos commits
    import { lerCommit, proximaVersao, type Commit } from "./01-commits.ts";

    type Seccao = "Added" | "Changed" | "Fixed";

    // A ordem do Keep a Changelog, só com as secções que usamos.
    const ORDEM: readonly Seccao[] = ["Added", "Changed", "Fixed"];

    function seccaoDe(commit: Commit): Seccao | null {
      if (commit.quebra || commit.tipo === "perf") return "Changed";
      if (commit.tipo === "feat") return "Added";
      if (commit.tipo === "fix") return "Fixed";
      return null; // docs, test, refactor, chore...: não interessam a quem usa
    }

    function linha(commit: Commit): string {
      const ambito = commit.ambito ? `${commit.ambito}: ` : "";
      const quebra = commit.quebra ? " (BREAKING CHANGE)" : "";
      return `- ${ambito}${commit.descricao}${quebra}`;
    }

    export function seccaoDoChangelog(
      versaoAnterior: string,
      data: string,
      mensagens: string[],
    ): string {
      const versao = proximaVersao(versaoAnterior, mensagens);
      const porSeccao = new Map<Seccao, string[]>();
      for (const mensagem of mensagens) {
        const commit = lerCommit(mensagem);
        const seccao = commit && seccaoDe(commit);
        if (!commit || !seccao) continue;
        porSeccao.set(seccao, [...(porSeccao.get(seccao) ?? []), linha(commit)]);
      }
      const partes = [`## [${versao}] - ${data}`];
      for (const seccao of ORDEM) {
        const linhas = porSeccao.get(seccao);
        if (linhas) partes.push(`### ${seccao}\n\n${linhas.join("\n")}`);
      }
      return partes.join("\n\n");
    }

    if (import.meta.main) {
      console.log(
        seccaoDoChangelog("2.3.1", "2026-12-15", [
          "fix(multas): cobrar 10 cêntimos por dia aos leitores infantis",
          "feat(catalogo): pesquisar livros por autor",
          "docs: explicar no README como correr os testes",
          "refactor(emprestimos)!: substituir tratar por devolver e renovar",
          "test(multas): acrescentar testes de propriedades",
          "perf(emprestimos): indexar os empréstimos por leitor",
        ]),
      );
    }

Executa com bun run exercicio-43.ts:

    ## [3.0.0] - 2026-12-15

    ### Added

    - catalogo: pesquisar livros por autor

    ### Changed

    - emprestimos: substituir tratar por devolver e renovar (BREAKING CHANGE)
    - emprestimos: indexar os empréstimos por leitor

    ### Fixed

    - multas: cobrar 10 cêntimos por dia aos leitores infantis

Os testes, em `exercicio-43.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { seccaoDoChangelog } from "./exercicio-43.ts";

    describe("seccaoDoChangelog", () => {
      test("só correções: sobe a PATCH e só há Fixed", () => {
        const texto = seccaoDoChangelog("1.4.2", "2026-12-15", [
          "fix(multas): limitar a multa a 5 euros",
        ]);
        expect(texto.split("\n")).toEqual([
          "## [1.4.3] - 2026-12-15",
          "",
          "### Fixed",
          "",
          "- multas: limitar a multa a 5 euros",
        ]);
      });

      test("as secções saem pela ordem Added, Changed, Fixed", () => {
        const texto = seccaoDoChangelog("1.4.2", "2026-12-15", [
          "fix: a",
          "perf: b",
          "feat: c",
        ]);
        const titulos = texto.split("\n").filter((l) => l.startsWith("### "));
        expect(titulos).toEqual(["### Added", "### Changed", "### Fixed"]);
      });

      test("uma quebra vai para Changed, marcada, e sobe a MAJOR", () => {
        const texto = seccaoDoChangelog("1.4.2", "2026-12-15", [
          "feat(api)!: devolver as multas em cêntimos",
        ]);
        expect(texto).toContain("## [2.0.0]");
        expect(texto).toContain(
          "### Changed\n\n- api: devolver as multas em cêntimos (BREAKING CHANGE)",
        );
      });

      test("commits só internos não criam secções", () => {
        const texto = seccaoDoChangelog("1.4.2", "2026-12-15", [
          "docs: a",
          "test: b",
        ]);
        expect(texto).toBe("## [1.4.2] - 2026-12-15");
      });

      test("uma mensagem fora da especificação é um erro", () => {
        expect(() => seccaoDoChangelog("1.4.2", "2026-12-15", ["arrumei"])).toThrow(
          "mensagem inválida: arrumei",
        );
      });
    });

Executa com bun test exercicio-43.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-43.test.ts:
    (pass) seccaoDoChangelog > só correções: sobe a PATCH e só há Fixed [0.61ms]
    (pass) seccaoDoChangelog > as secções saem pela ordem Added, Changed, Fixed [0.10ms]
    (pass) seccaoDoChangelog > uma quebra vai para Changed, marcada, e sobe a MAJOR [0.04ms]
    (pass) seccaoDoChangelog > commits só internos não criam secções [0.02ms]
    (pass) seccaoDoChangelog > uma mensagem fora da especificação é um erro [0.07ms]

     5 pass
     0 fail
     6 expect() calls
    Ran 5 tests across 1 file. [18.00ms]

**Critérios:** as secções saem sempre pela ordem Added, Changed, Fixed; uma quebra vai para Changed, marcada, qualquer que seja o tipo; os commits internos não aparecem; a versão do título bate certo com as regras do SemVer; uma mensagem inválida dá erro, em vez de desaparecer em silêncio.

### Exercício 44

Cada aviso compara-se duas vezes com o `Bun.semver.satisfies`: a versão bloqueada está no intervalo vulnerável? E a versão corrigida cabe no intervalo declarado? Se cabe, um `bun audit fix` resolve sem tocar no `package.json`; se não cabe, como numa versão fixa, alguém tem de decidir mudar a declaração.

    // Exercício 44: rever as dependências com o ficheiro de bloqueio e os avisos
    export type Gravidade = "low" | "moderate" | "high" | "critical";

    export interface Aviso {
      id: string;
      pacote: string;
      vulneraveis: string;
      corrigidaEm: string;
      gravidade: Gravidade;
    }

    const NIVEL: Readonly<Record<Gravidade, number>> = {
      low: 0,
      moderate: 1,
      high: 2,
      critical: 3,
    };

    function revisaoDoAviso(declarado: string, bloqueada: string, a: Aviso) {
      const dentro = Bun.semver.satisfies(a.corrigidaEm, declarado);
      const correcao = dentro
        ? `dentro do intervalo ${declarado}`
        : `fora do intervalo ${declarado}: muda o package.json`;
      return (
        `${a.pacote} ${bloqueada}: ${a.gravidade} ${a.id}, ` +
        `corrigida em ${a.corrigidaEm}, ${correcao}`
      );
    }

    export function rever(
      declaradas: Readonly<Record<string, string>>,
      bloqueadas: Readonly<Record<string, string>>,
      avisos: readonly Aviso[],
      nivelMinimo: Gravidade = "low",
    ): string[] {
      const linhas: string[] = [];
      for (const pacote of Object.keys(declaradas).toSorted()) {
        const declarado = declaradas[pacote] ?? "*";
        const bloqueada = bloqueadas[pacote];
        if (bloqueada === undefined) {
          linhas.push(`${pacote}: falta no bun.lock`);
          continue;
        }
        if (!Bun.semver.satisfies(bloqueada, declarado)) {
          linhas.push(`${pacote}: ${bloqueada} não cumpre ${declarado}`);
        }
        const doPacote = avisos.filter(
          (a) =>
            a.pacote === pacote &&
            NIVEL[a.gravidade] >= NIVEL[nivelMinimo] &&
            Bun.semver.satisfies(bloqueada, a.vulneraveis),
        );
        for (const a of doPacote) {
          linhas.push(revisaoDoAviso(declarado, bloqueada, a));
        }
      }
      return linhas;
    }

    // Avisos copiados de uma execução do bun audit (dezembro de 2026).
    export const AVISOS: Aviso[] = [
      {
        id: "GHSA-xvch-5gv4-984h",
        pacote: "minimist",
        vulneraveis: ">=1.0.0 <1.2.6",
        corrigidaEm: "1.2.6",
        gravidade: "critical",
      },
      {
        id: "GHSA-c2qf-rxjj-qqgw",
        pacote: "semver",
        vulneraveis: ">=7.0.0 <7.5.2",
        corrigidaEm: "7.5.2",
        gravidade: "high",
      },
      {
        id: "GHSA-rfgr-cjwv-66j6",
        pacote: "semver",
        vulneraveis: ">=7.0.0 <7.8.6",
        corrigidaEm: "7.8.6",
        gravidade: "moderate",
      },
    ];

    if (import.meta.main) {
      const declaradas = {
        "date-fns": "^4.1.0",
        "left-pad": "^1.3.0",
        minimist: "1.2.5",
        semver: "^7.5.0",
      };
      const bloqueadas = {
        "left-pad": "1.3.0",
        minimist: "1.2.5",
        semver: "7.5.1",
      };
      for (const linha of rever(declaradas, bloqueadas, AVISOS)) console.log(linha);
      console.log("\nSó high e critical:");
      for (const linha of rever(declaradas, bloqueadas, AVISOS, "high")) {
        console.log(linha);
      }
    }

Executa com bun run exercicio-44.ts:

    date-fns: falta no bun.lock
    minimist 1.2.5: critical GHSA-xvch-5gv4-984h, corrigida em 1.2.6, fora do intervalo 1.2.5: muda o package.json
    semver 7.5.1: high GHSA-c2qf-rxjj-qqgw, corrigida em 7.5.2, dentro do intervalo ^7.5.0
    semver 7.5.1: moderate GHSA-rfgr-cjwv-66j6, corrigida em 7.8.6, dentro do intervalo ^7.5.0

    Só high e critical:
    date-fns: falta no bun.lock
    minimist 1.2.5: critical GHSA-xvch-5gv4-984h, corrigida em 1.2.6, fora do intervalo 1.2.5: muda o package.json
    semver 7.5.1: high GHSA-c2qf-rxjj-qqgw, corrigida em 7.5.2, dentro do intervalo ^7.5.0

O resultado do minimist bate com o que o `bun audit fix --dry-run` da aula mostrou para uma versão fixa (`package.json: 1.2.5 -> 1.2.6`). Os testes, em `exercicio-44.test.ts`:

    import { describe, expect, test } from "bun:test";
    import { AVISOS, rever } from "./exercicio-44.ts";

    describe("rever", () => {
      test("sem avisos nem diferenças, não há nada a dizer", () => {
        expect(
          rever({ "left-pad": "^1.3.0" }, { "left-pad": "1.3.0" }, AVISOS),
        ).toEqual([]);
      });

      test("um pacote declarado que falta no bun.lock", () => {
        expect(rever({ "date-fns": "^4.1.0" }, {}, AVISOS)).toEqual([
          "date-fns: falta no bun.lock",
        ]);
      });

      test("um bun.lock que já não cumpre o package.json", () => {
        expect(rever({ semver: "^7.9.0" }, { semver: "7.8.6" }, AVISOS)).toEqual([
          "semver: 7.8.6 não cumpre ^7.9.0",
        ]);
      });

      test("a correção cabe no intervalo ^1.2.0", () => {
        const [linha] = rever(
          { minimist: "^1.2.0" },
          { minimist: "1.2.5" },
          AVISOS,
        );
        expect(linha).toEndWith("dentro do intervalo ^1.2.0");
      });

      test("a correção não cabe numa versão fixa", () => {
        const [linha] = rever({ minimist: "1.2.5" }, { minimist: "1.2.5" }, AVISOS);
        expect(linha).toEndWith("fora do intervalo 1.2.5: muda o package.json");
      });

      test("o nível mínimo deixa de fora os avisos menos graves", () => {
        const declaradas = { semver: "^7.5.0" };
        const bloqueadas = { semver: "7.5.1" };
        expect(rever(declaradas, bloqueadas, AVISOS)).toHaveLength(2);
        expect(rever(declaradas, bloqueadas, AVISOS, "high")).toHaveLength(1);
      });

      test("a versão 7.8.6 já não tem avisos", () => {
        expect(rever({ semver: "^7.5.0" }, { semver: "7.8.6" }, AVISOS)).toEqual(
          [],
        );
      });
    });

Executa com bun test exercicio-44.test.ts:

    bun test v1.5.0 (9749a871a)

    exercicio-44.test.ts:
    (pass) rever > sem avisos nem diferenças, não há nada a dizer [0.40ms]
    (pass) rever > um pacote declarado que falta no bun.lock [0.06ms]
    (pass) rever > um bun.lock que já não cumpre o package.json [0.05ms]
    (pass) rever > a correção cabe no intervalo ^1.2.0 [0.12ms]
    (pass) rever > a correção não cabe numa versão fixa [0.03ms]
    (pass) rever > o nível mínimo deixa de fora os avisos menos graves [0.07ms]
    (pass) rever > a versão 7.8.6 já não tem avisos [0.02ms]

     7 pass
     0 fail
     8 expect() calls
    Ran 7 tests across 1 file. [23.00ms]

**Critérios:** os pacotes saem por ordem alfabética; um pacote em falta no bun.lock não rebenta a função; uma versão bloqueada fora do intervalo é assinalada; a distinção entre correção dentro e fora do intervalo está testada; o nível mínimo filtra pela gravidade, não pelo nome.
