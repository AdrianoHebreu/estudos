# 16 Bun 1.5: novas ferramentas e o que mudou

O Bun 1.5.0 saiu a 18 de dezembro de 2026 e junta tudo o que foi lançado desde a 1.4.0. Este módulo tem duas partes. Na primeira aprendes, com a loja, as ferramentas que passaram a vir no executável: o verificador de tipos (bun check), o linter (bun lint), o formatador (bun fmt), o compilador para código máquina (bun compile) e a compatibilidade do bun test com testes escritos para o Vitest. Na segunda tens a lista do que mudou, para quem estudou o curso com a 1.4.0 ou tem código escrito para ela.

Os módulos 00 a 12 já estão revistos para a 1.5.0: aqui só fica a remissão para cada um. Tudo o que vês foi executado com o Bun 1.5.0 (revisão 9749a871a) no Windows 11, em Git Bash.

## O que substitui

| Ferramenta habitual | No Bun 1.5 | Secção |
|---|---|---|
| tsc --noEmit (pacote typescript) | bun check | bun check |
| eslint, oxlint | bun lint | bun lint |
| prettier, oxfmt | bun fmt | bun fmt |
| lint-staged e husky | bun lint --staged e bun fmt --staged num gancho do Git | Ganchos do Git e integração contínua |
| pkg, ou reescrever em Go ou Rust para arrancar depressa | bun compile | bun compile |
| vitest (executor de testes) | bun test, com import de "vitest" | Testes escritos para o Vitest |

## Preparar a pasta de exemplos

Copia a pasta exemplos/ deste módulo para uma pasta temporária fora do curso e instala as dependências uma vez:

    cp -r 16-Novidades-do-Bun-1-5/exemplos ~/loja15
    cd ~/loja15
    cp env.exemplo .env
    bun install

O bun install só traz o @types/bun, o pacote com as declarações de tipos do Bun (console, fetch, Bun, bun:test). É o mesmo que o bun init instala. Não tem código que corra, mas o bun check precisa dele para saber o que é o objeto Bun. O tsconfig.json é o que o bun init cria, com uma linha a mais para os tipos do Vitest.

| Ficheiro | Para que serve |
|---|---|
| src/produtos.ts | os 10 produtos da loja, valorEmStock e comIva |
| src/relatorio.ts | um pequeno programa de linha de comandos: lista os produtos acima de um preço mínimo |
| src/erros.ts | três erros de tipos de propósito |
| src/carrinho.ts | problemas que o linter encontra |
| src/stock.ts | código mal formatado de propósito |
| src/carrinho.test.ts | um teste com um await em falta |
| src/precos.ts e src/precos.test.ts | um teste escrito para o Vitest |
| src/config.ts e src/env.ts | leem ficheiros e o .env, para veres o que muda num executável |
| env.exemplo | o .env de exemplo (LOJA_MOEDA=USD); o repositório não guarda ficheiros .env, por isso copias este |

**NOTA:** a saída destas ferramentas muda conforme o sítio onde correm. Num terminal vês o código à volta de cada erro. Com a saída encaminhada para um ficheiro ou outro programa, o bun check escreve uma linha por erro, como o tsc. Se estiver definida uma das variáveis AGENT=1, CLAUDECODE=1 ou REPL_ID=1 (usadas por agentes de IA), escreve blocos com etiquetas parecidas com XML. Se vires esse formato, é por isso.

## bun check: verificar tipos sem instalar o TypeScript

Desde o módulo 00 sabes que o bun run apaga os tipos sem os verificar. Isso continua igual na 1.5. A novidade é o bun check, um verificador de tipos dentro do Bun. Segundo a documentação, é uma versão do typescript-go (o compilador do TypeScript 7) e procura dar exatamente os mesmos erros que o tsc do TypeScript 7.1. Lê o tsconfig.json, usa todos os núcleos do processador e traz as declarações da biblioteca padrão (Array, Promise, DOM), por isso não precisas do pacote typescript. O comando bun -p process.versions.typescript diz a versão que segue: aqui deu 7.1.2.

Primeiro corre o ficheiro com erros como antes:

    $ bun src/erros.ts
    Romance Policial 15.87 200

O programa correu e até deu um resultado plausível: comIva("12.90") recebeu um texto, e a multiplicação converteu-o em número sem avisar. Agora verifica os tipos:

    $ bun check
    3 | const primeiro: Produto = produtos[0];
              ^
    error: TS2322: Type 'Produto | undefined' is not assignable to type 'Produto'.
      Type 'undefined' is not assignable to type 'Produto'.
        at src/erros.ts:3:7

    4 | const preco: number = comIva("12.90");
                                     ^
    error: TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
        at src/erros.ts:4:30

    6 | console.log(primeiro.nome, preco, caneca.stock);
                                          ^
    error: TS18048: 'caneca' is possibly 'undefined'.
        at src/erros.ts:6:35

    Found 3 errors in 1 file, checked 10 files [35.29ms]

O código de saída é 1 quando há erros e 0 quando não há (a mensagem passa a ser ✓ No type errors). Os três erros são clássicos:

| Erro | Porquê | Correção |
|---|---|---|
| TS2322 em produtos[0] | o tsconfig.json do bun init liga noUncheckedIndexedAccess: um índice de array pode não existir | verificar antes de usar, ou produtos[0]! se tens a certeza |
| TS2345 em comIva("12.90") | a função pede number e recebeu string | comIva(12.9) |
| TS18048 em caneca.stock | find devolve undefined quando não encontra | caneca?.stock, ou um if antes |

Comandos que executei:

| Comando | O que faz |
|---|---|
| bun check | verifica o projeto inteiro (os ficheiros do tsconfig.json) |
| bun check src/relatorio.ts --no-follow-imports | carrega o projeto, mas só mostra erros dos ficheiros que indicas (deu ✓ No type errors in 1 file) |
| bun check -i | verificação incremental: guarda os resultados e na vez seguinte só volta a verificar o que mudou |
| bun --check src/relatorio.ts 30 | verifica e, se não houver erros, corre o programa |
| bun test --check | verifica os testes e o que importam antes de os correr |
| bun build --check ./src/relatorio.ts --outdir out | verifica antes de escrever o pacote |
| bun --watch --check src/relatorio.ts | volta a verificar antes de cada reinício |

Com bun run --check src/erros.ts o programa não chegou a correr: o Bun mostrou os três erros e saiu com o código 1. Na verificação incremental, a segunda execução sem alterações levou 4 ms e respondeu 3 up to date since the last check. Os resultados ficam no ficheiro tsconfig.bun-check.tsbuildinfo, ao lado do tsconfig.json.

**ATENÇÃO:** acrescenta *.tsbuildinfo ao .gitignore, porque o ficheiro tem caminhos absolutos. O Bun confia nos resultados guardados: para verificar código que não é teu, usa bun check --force.

**ATENÇÃO:** se o package.json tiver um script chamado check, o bun check corre o teu script e não o verificador. O mesmo vale para lint, fmt e compile. Para chamar sempre a ferramenta embutida, usa bun check --no-script. Repara que o bun init cria o script com o nome typecheck, e não check: um Bun antigo sem verificador correria "check": "bun check" sem parar.

O --check segue os imports estáticos. Não cobre um Worker (new Worker("./worker.ts")), um import() com nome calculado nem os ficheiros carregados por preload. O bun check sem mais nada cobre-os, desde que o tsconfig.json os inclua.

Para trocar o tsc pelo bun check, a documentação dá esta correspondência:

| Em vez de | Corre |
|---|---|
| tsc --noEmit | bun check |
| tsc --noEmit -p packages/server | bun check -p packages/server |
| tsc --noEmit && bun src/index.ts | bun --check src/index.ts |
| tsc --noEmit && bun test | bun test --check |

**NOTA:** o bun check só verifica: não escreve JavaScript nem ficheiros .d.ts. Para gerar declarações tens agora o bun build --dts (módulo 09). O teu editor continua a usar o TypeScript que tiver, porque o bun check não tem servidor de linguagem.

## bun lint: encontrar erros prováveis

O bun lint é um linter com 1.048 regras. Sem configuração, liga as regras recomendadas do ESLint e do typescript-eslint, regras para ficheiros que importam de bun:test e, se o package.json tiver o react, as regras dos hooks. Os erros prováveis são errors (o código de saída passa a 1). O código por usar e as sugestões de estilo são warnings e não fazem falhar a execução.

O ficheiro src/carrinho.ts tem três problemas, e o teste tem um quarto:

    $ bun lint src/carrinho.ts src/carrinho.test.ts
    12 | test("adiciona ao carrinho", () => {
    13 |   expect(adicionar(10)).resolves.toBe(true);
           ^
    error: Async assertions must be awaited.  bun:test/valid-expect
        at src/carrinho.test.ts:13:3

    note: Add await, or return the promise.

    9 |   let taxa = 0.23;
              ^
    warn: 'taxa' is never reassigned. Use 'const' instead.  prefer-const
       at src/carrinho.ts:9:7

    11 |   const desconto = 0;
                 ^
    warn: 'desconto' is assigned a value but never used.  @typescript-eslint/no-unused-vars
       at src/carrinho.ts:11:9

    12 |   for (let i = 0; i < ids.length; i--) {
           ^
    error: The update clause in this loop moves the variable in the wrong direction.  for-direction
        at src/carrinho.ts:12:3

    4 problems (2 errors, 2 warnings)
    1 can be fixed with --fix

O ciclo com i-- nunca terminaria bem: é um bug a sério, e por isso é um erro. A falta de await no teste é o caso que mais vai aparecer em código escrito para a 1.4 (vês porquê mais abaixo).

O bun lint --fix corrigiu o let taxa para const taxa e respondeu Fixed 1 problem in 1 file. O --fix só aplica correções que mantêm o comportamento e os comentários. As outras só se aplicam com --fix-suggestions ou --fix-dangerously.

Algumas regras precisam de conhecer os tipos. Correm com --type-aware, usando o mesmo verificador do bun check:

    $ bun lint --type-aware src/carrinho.ts
    error: Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be explicitly marked as ignored with the `void` operator.  @typescript-eslint/no-floating-promises

A linha apontada é guardar(soma): a função devolve uma promessa e ninguém espera por ela, por isso uma falha ao guardar passaria em silêncio.

As regras configuram-se no bunfig.toml. O bun lint --init cria a secção (respondeu Added [lint] to bunfig.toml) com exemplos comentados. Um exemplo:

    [lint]
    typeAware = true
    ignorePatterns = ["dist/", "**/*.gen.ts"]

    [lint.rules]
    "no-console" = "warn"
    "eqeqeq" = ["error", "smart"]
    "unicorn/*" = "off"

Segundo a documentação, um nome de regra mal escrito dá erro, com uma sugestão do nome certo. Para saber o que faz uma regra, usa bun lint --explain prefer-const, e para as listar todas, bun lint --rules. Os comentários eslint-disable-next-line continuam a funcionar.

**NOTA:** se o projeto já tiver um eslint.config.* ou um .oxlintrc.json, o bun lint lê-o e comporta-se como essa ferramenta. O bun lint --doctor diz que regras correm de forma nativa e que pacotes podes remover. Não testei estes dois casos, porque precisam de pacotes do npm.

## bun fmt: formatar o código

O bun fmt é um formatador compatível com o Prettier. Formata JavaScript, TypeScript, JSX, CSS, HTML, JSON, YAML, TOML, Markdown e outras linguagens, e respeita o .gitignore. Antes de reescrever, vê o que precisa de mudar:

    $ bun fmt --check
    dados/config.json
    src/config.ts
    src/produtos.ts
    src/relatorio.ts
    src/stock.ts
    5 files need formatting. Run bun fmt to fix them.

O código de saída é 1 quando há ficheiros por formatar, 0 quando está tudo bem e 2 quando algo corre mal (um erro de sintaxe, por exemplo). Por isso o --check é o comando para a integração contínua. O ficheiro src/stock.ts estava assim:

    import {produtos} from './produtos'
    export const semStock=produtos.filter(p=>p.stock===0).map(p=>({id:p.id,nome:p.nome}))

Depois de bun fmt src/stock.ts (respondeu Formatted 1 file):

    import { produtos } from "./produtos";
    export const semStock = produtos
      .filter((p) => p.stock === 0)
      .map((p) => ({ id: p.id, nome: p.nome }));

As opções ficam na secção [fmt] do bunfig.toml, com os mesmos nomes do Prettier (o bun fmt --init cria-a). Com semi = false e singleQuote = true, o mesmo ficheiro ficou com aspas simples e sem pontos e vírgulas:

    [fmt]
    semi = false
    singleQuote = true
    printWidth = 100

Um comentário // prettier-ignore deixa a instrução seguinte como está.

**ATENÇÃO:** o bun fmt sem --check reescreve os ficheiros. Num projeto que ainda não era formatado, faz commit antes e formata num commit à parte, para que as mudanças de formato não se misturem com as tuas.

## Ganchos do Git e integração contínua

O --staged trata só dos ficheiros que vais pôr no commit, por isso já não precisas do lint-staged. Este gancho de pre-commit (o ficheiro .git/hooks/pre-commit, com permissão de execução) é o que a documentação sugere:

    #!/bin/sh
    bun lint --staged --fix && bun fmt --staged

Testei-o num repositório temporário. O src/stock.ts mal formatado entrou no commit já formatado, porque o bun fmt --staged volta a pôr o ficheiro corrigido na área de preparação. O src/carrinho.ts foi recusado: o linter encontrou o erro do ciclo e o commit não foi feito.

Numa integração contínua, os passos ficam assim (o --max-warnings 0 faz falhar também com avisos):

    bun install
    bun check
    bun lint --max-warnings 0
    bun fmt --check
    bun test

Segundo a documentação, no GitHub Actions o bun lint mostra os problemas como anotações no pull request. Para outros sistemas há --format json, junit, sarif e outros.

## bun compile: compilar para código máquina

O módulo 09 mostrou o bun build --compile, que junta numa só cópia o runtime do Bun e o teu código (em bytecode), executado depois pelo motor com compilação em tempo de execução (JIT). O bun compile é outra coisa: um compilador antecipado (AOT, ahead of time) que transforma o programa em código máquina no momento da construção. O executável não tem JIT, não precisa de ler nem compilar o código ao arrancar e usa os tipos do TypeScript para gerar código mais rápido.

**ATENÇÃO:** a documentação marca o bun compile como experimental, e a ajuda do bun também (Compile TypeScript and JavaScript into a standalone executable (experimental)).

    $ bun compile src/relatorio.ts --outfile out/relatorio
       [73ms]  bundle  2 modules
       [48ms]   check  39 lines
      [1.25s] compile  out/relatorio.exe  76.5 MB

    $ ./out/relatorio 30
     4  Auscultadores Bluetooth  61.38 €
     6  Teclado Mecânico         97.17 €
     8  Conjunto de Panelas      110.58 €
     9  Manta de Sofá            42.44 €
    Valor em stock: 2906.20 €

Repara na linha check: o bun compile verifica sempre os tipos, porque precisa deles para gerar o código. Com src/erros.ts deu os mesmos três erros do bun check, não escreveu nenhum executável e saiu com o código 1.

| Diferença | bun build --compile | bun compile |
|---|---|---|
| O que vai no executável | o runtime e o teu código em bytecode | o teu programa em código máquina e o runtime sem JIT |
| Erros de tipos | ignorados | param a construção |
| Plataforma | qualquer uma, com --target | só aquela onde corres o comando |
| Ficheiro .env da pasta | lido (LOJA_MOEDA=USD apareceu) | não é lido (apareceu sem .env) sem --compile-autoload-dotenv |
| bunfig.toml | lido | não é lido sem --compile-autoload-bunfig |
| Ficheiros lidos com Bun.file ou node:fs | lidos do disco, ao lado do executável | não vão no executável: embute-os com --asset |
| Macros | funcionam | não funcionam (usa --no-aot) |

O exemplo src/config.ts lê dados/config.json com Bun.file. A construção avisou:

    warn: TS100098: This reads "dados/config.json", but the executable has no file at that path. Embed it with --asset dados/config.json

Copiado para outra pasta, o executável falhou com ENOENT: no such file or directory, open 'B:\~BUN\dados\config.json' (o B:\~BUN é a pasta virtual dos ficheiros embutidos no Windows). Com bun compile src/config.ts --asset dados/config.json --compile-autoload-dotenv o executável leu o ficheiro embutido e o .env da pasta onde correu.

Tamanhos do executável do relatório, medidos neste Windows:

| Construção | Tamanho |
|---|---|
| bun build --compile | 162,6 MB |
| bun build --compile --trim | 94,1 MB |
| bun compile | 76,5 MB |
| bun compile --trim | 66,8 MB |

O --trim retira as APIs do Bun e do Node que o programa nunca usa. As notas da 1.5 falam de um hello world com 19,4 MB em Linux x64. Aqui, no Windows, o --trim do bun compile só retirou 9,4 MB. Se o programa chamar algo que foi retirado, recebe o erro ERR_FEATURE_REMOVED.

Tempo médio de arranque do relatório (20 execuções de cada, repetidas em três rondas, neste Windows):

| Forma de correr | Tempo médio |
|---|---|
| bun src/relatorio.ts | 760 a 800 ms |
| bun build --compile | 820 a 940 ms |
| bun compile | cerca de 470 ms |
| bun compile --trim | 410 a 440 ms |

**NOTA:** estes tempos incluem o arranque do processo no Windows, com antivírus e outros programas abertos, por isso variam muito. Mede na tua máquina e com o teu programa. Segundo as notas da 1.5, a vantagem do AOT nota-se sobretudo no arranque. Depois de aquecido, o JIT pode ganhar em código sem tipos: um servidor Express compilado ficou 11% mais lento do que no JIT.

Quando ficar com o JIT (segundo a documentação):

- o código que mais trabalha é JavaScript sem tipos de um pacote do npm;
- constróis numa plataforma e instalas noutra (o bun compile só constrói para a plataforma onde corre);
- uma biblioteca gera código com new Function ou eval (esse código é interpretado);
- uma dependência substitui métodos de objetos embutidos (atribuir a Array.prototype.push lança TypeError);
- precisas de pontos de paragem no executável.

Para comparar as duas formas no mesmo programa, constrói com bun compile --no-aot (fica com o JIT) e com bun compile. Outras opções que a documentação descreve: --explain lista as linhas que compilaram para um caminho lento e como as corrigir (no relatório respondeu Nothing to fix), bun check --aot mostra os erros que a construção daria sem construir nada, bun run --aot faz as mesmas verificações e corre o código-fonte, e bun test --aot compila os testes e corre o código compilado.

## Testes escritos para o Vitest

Na 1.5, o bun test corre ficheiros escritos para o Vitest sem instalares o vitest: "vitest" passou a ser um módulo embutido que se comporta como o Vitest. O ficheiro src/precos.test.ts usa três coisas típicas do Vitest: o vi.mock elevado para antes dos imports, o vi.hoisted para criar o mock antes disso e o importOriginal para manter as outras exportações do módulo:

    import { test, expect, vi } from "vitest";
    import { precoFinal } from "./precos";
    import { comIva } from "./produtos";

    // elevado para antes dos imports: precos.ts já recebe o módulo falso
    const falso = vi.hoisted(() => vi.fn((preco: number) => preco * 2));

    vi.mock("./produtos", async (importOriginal) => ({
      ...(await importOriginal<typeof import("./produtos")>()),
      comIva: falso,
    }));

    test("usa o comIva falso", () => {
      expect(precoFinal(10)).toBe(13);
      expect(comIva).toHaveBeenCalledExactlyOnceWith(6.5);
    });

    test("os mocks são limpos antes de cada teste", () => {
      expect(falso).not.toHaveBeenCalled();
      expect(() => precoFinal(99)).toThrow("inexistente");
    });

    $ bun test src/precos.test.ts
    (pass) usa o comIva falso
    (pass) os mocks são limpos antes de cada teste
     2 pass
     0 fail

O precoFinal(10) deu 13 (6,50 vezes 2) porque o precos.ts recebeu o comIva falso, apesar de o import vir antes do vi.mock no ficheiro. O segundo teste mostra uma regra do Vitest: os mocks são limpos antes de cada teste. Com o mesmo ficheiro a importar de "bun:test", o vi.mock também foi elevado, mas o segundo teste falhou com Expected number of calls: 0 e Received number of calls: 1. É essa a diferença: cada módulo comporta-se como o executor de que tem o nome. Se os teus testes dependem do comportamento antigo do bun test, importa de "bun:test".

**DICA:** o TypeScript precisa dos tipos do módulo "vitest". Sem eles, o bun check deu TS2307: Cannot find module 'vitest'. Sem instalar o vitest, acrescenta "bun-types/vitest" à lista types do tsconfig.json, como no exemplo: "types": ["bun", "bun-types/vitest"].

O bun test não lê o vitest.config.ts. As opções passam para a secção [test] do bunfig.toml (environment, globals, preload, restoreMocks). Segundo a documentação, ainda não há modo de browser, bench, testes dentro do código-fonte nem as cadeias do Chai (expect(x).to.equal(y)), e os ambientes jsdom e happy-dom funcionam desde que instales esses pacotes (não testei, porque são pacotes do npm).

### As asserções assíncronas precisam de await

Esta é a mudança da 1.5 que mais testes antigos parte. O .resolves, o .rejects e o toThrow de uma função assíncrona devolvem agora uma promessa. Sem await, o código seguinte corre primeiro. O src/carrinho.test.ts tem esse erro de propósito:

    test("adiciona ao carrinho", () => {
      expect(adicionar(10)).resolves.toBe(true);
      expect(carrinho).toHaveLength(1);
    });

    $ bun test src/carrinho.test.ts
    error: expect(received).toHaveLength(expected)

    Expected length: 1
    Received length: 0
    (fail) adiciona ao carrinho

O toHaveLength correu antes de o adicionar terminar. Com async () => e await expect(adicionar(10)).resolves.toBe(true), o teste passou. Viste acima que o bun lint encontra estes casos (bun:test/valid-expect): corre-o antes de atualizar uma suite grande.

## Outras novidades num relance

| Novidade | Versão | Onde a vês |
|---|---|---|
| bun run continua a não verificar tipos, mas há bun run --check e o código de saída 13 para um top-level await que nunca termina | 1.4.3 e 1.5.0 | módulo 01 |
| Bun.write(caminho, response) grava em streaming; Bun.Glob com extglob; zip no Bun.Archive | 1.4.1 e 1.5.0 | módulo 02 |
| Bun.serve em modo de produção por omissão; HTTP/2; pause() e resume() no WebSocket | 1.4.1 e 1.5.0 | módulo 03 |
| Bun.FetchSession; erros do fetch com nomes errno (ECONNREFUSED) | 1.4.3 | módulo 04 |
| db.function e db.aggregate no bun:sqlite; Bun.SQL com cancel() e COPY | 1.4.4 e 1.5.0 | módulo 05 |
| Bun.redis com { buffer: true }; chaves do S3 com barra final | 1.5.0 | módulo 06 |
| Bun.diff; Promise.allKeyed; gzip 5 vezes mais rápido | 1.5.0 | módulo 07 |
| jest.mock e vi.mock elevados; --isolate=modules; --check nos testes | 1.4.1 e 1.5.0 | módulos 08 e 16 |
| bun build em produção por omissão; --dts; --library; --css-target; import.meta.glob | 1.5.0 | módulo 09 |
| bun pm fetch e --offline; bun publish --recursive; packageExtensions | 1.4.1 e 1.4.4 | módulo 10 |
| Windows sem libuv; import source para WebAssembly; Bun.ModuleGraph (experimental) | 1.4.3 e 1.5.0 | módulo 11 |

Segundo as notas da versão, há ainda ganhos que não exigem mudar código: um servidor parado gasta entre 71% e 91% menos CPU, a memória em repouso desceu, o structuredClone ficou até 18 vezes mais rápido e o Brotli até 30 vezes.

## Migrar da 1.4 para a 1.5: lista de verificação

As alterações incompatíveis, pela ordem em que é mais provável tropeçares nelas. A última coluna diz onde o curso trata cada uma.

| O que mudou | O que fazer | Módulo |
|---|---|---|
| O Bun.serve arranca em modo de produção, sem página de erro, exceto com --hot ou --watch | usa bun --hot no script de desenvolvimento | 03 |
| O development: false já não liga o reusePort | se arrancas vários processos na mesma porta, passa reusePort: true | 03 e 11 |
| O bun build gera a versão de produção, seja qual for o NODE_ENV | passa --development para uma construção de desenvolvimento | 09 |
| O .resolves, o .rejects e o toThrow assíncrono devolvem promessa | acrescenta await (o bun lint encontra-os) | 08 e 16 |
| O jest.mock e o vi.mock no topo são elevados antes dos imports | cria com vi.hoisted o que a fábrica usa; usa importOriginal para manter o resto | 08 e 16 |
| O import de "vitest" comporta-se como o Vitest | importa de "bun:test" se dependes do comportamento antigo | 16 |
| O CSS visa browsers mais recentes (Chrome 111, Safari 16.4) | usa --css-target se suportas browsers antigos | 09 |
| Um top-level await que nunca pode terminar sai com o código 13 | para manter o processo vivo, usa um temporizador | 01 |
| As opções de JSX do Bun ganham ao tsconfig.json | apaga a opção que o Bun ignorava | 09 |
| Um import * as num pacote é só de leitura | não atribuas a exportações pelo objeto do módulo | 09 |
| O onResolve dos plugins compara o namespace do importador | revê os plugins que criam módulos virtuais | 09 |
| Os executáveis do --compile ficaram maiores | usa --trim | 09 |
| Um Bun.file inexistente numa resposta dá 404 (antes 500) | revê os testes que esperavam 500 | 03 |
| O fetch envia o método tal como o escreves (um «Delete» ou um «LIST» já não vira GET) | revê os pedidos com métodos escritos de forma invulgar | 04 |
| O ca: [] não confia em nenhum certificado | omite a opção para usar os certificados por omissão | 04 |
| No Bun Shell, A=1 cmd só vale para esse comando, e aspas por fechar dão erro | usa export A=1 se os comandos seguintes precisam | 02 |
| As chaves do S3 mantêm a barra final | dir/ e dir passam a ser objetos diferentes | 06 |
| A saída comprimida tem bytes diferentes | refaz os hashes de ficheiros comprimidos | 07 |
| O texto do Intl mudou (CLDR 49) | atualiza os snapshots com datas formatadas | 08 |
| O bun build não sobrescreve um ficheiro de entrada | passa --allow-overwrite se for mesmo isso que queres | 09 |
| As macros correm na sua própria thread | passa-lhes por argumento o que precisam | 09 |
| Os addons nativos no Windows só podem chamar as funções libuv comuns | confirma os addons que usas (zeromq 6, deasync) | 11 |
| O child_process.fork num executável compilado corre o ficheiro indicado | usa fork(process.argv[1]) para relançar o programa | 11 |
| O valor de uma opção já não é confundido com um comando | escreve --cwd=pasta quando houver ambiguidade | 01 |

Se saltaste da 1.4.0 diretamente para a 1.5.0, também tens estas, que já vinham da 1.4.1 a 1.4.5:

| O que mudou | O que fazer | Módulo |
|---|---|---|
| O TLS mútuo exige requestCert: true | acrescenta a opção ao servidor | 03 |
| O fetch verifica o TLS contra o URL e não contra um cabeçalho Host | usa tls.servername | 04 |
| Os erros do fetch usam nomes errno (ECONNREFUSED em vez de ConnectionRefused) | revê o código que compara error.code | 04 |
| O close() do WebSocket sem código dá 1005 nos dois lados | passa o código explicitamente se dependes dele | 04 |
| O gestor de pacotes rejeita opções que não conhece; bun publish exige --tag para pré-lançamentos | corrige os scripts | 10 |
| O db.run("a; b; c") lança na primeira instrução que falha; o affectedRows do Bun.SQL é um número | revê o tratamento de erros | 05 |

**DICA:** para atualizar um projeto, corre por esta ordem: bun upgrade, bun check, bun lint (que apanha os await em falta), bun test e, por fim, experimenta o servidor com e sem --hot.

## Exercícios

**PRATICAR:** os exercícios 46 a 49 do módulo 13 aplicam este módulo à loja: verificar tipos e corrigir os erros (46), configurar o linter, o formatador e um gancho de pre-commit (47), compilar o relatório com bun compile e comparar com o bun build --compile (48) e migrar uma suite de testes da 1.4 para a 1.5 (49). As soluções estão no módulo 15.

## Fontes oficiais

- Notas da versão 1.5: https://bun.com/blog/bun-v1.5
- Verificação de tipos (bun check): https://bun.com/docs/runtime/check
- Linter (bun lint): https://bun.com/docs/lint
- Formatador (bun fmt): https://bun.com/docs/format
- Compilação antecipada (bun compile): https://bun.com/docs/compiler/aot
- Compatibilidade do bun compile: https://bun.com/docs/compiler/compatibility
- Executáveis mais pequenos (--trim): https://bun.com/docs/compiler/size
- Escrever testes, incluindo o import de vitest: https://bun.com/docs/test/writing-tests
