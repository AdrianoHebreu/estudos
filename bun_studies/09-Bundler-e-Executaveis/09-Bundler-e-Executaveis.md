# 09 Bundler e executáveis

Neste módulo usas o bundler que vem dentro do Bun: o comando bun build e a API Bun.build empacotam TypeScript, JSON, CSS e HTML sem webpack, esbuild nem rollup, e a opção --compile junta tudo num executável único. No fim empacotas a API da loja do módulo 03, com a página /docs do Swagger UI, num só ficheiro .exe e provas que funciona com um pedido real.

Tudo foi executado com o Bun 1.5.0 no Windows 11 (Git Bash), nas portas 35090 a 35099 de 127.0.0.1. Os exemplos estão em exemplos/ (01 a 11, mais as pastas app, ativos, exe, web, macros, plugins, 07-plugin-runtime e loja-exe). Todos os produtos de build foram escritos fora da pasta do curso, em pastas temporárias. Não repito o Bun.serve: está no módulo 03. O compilador antecipado (bun compile, ou bun build --compile --aot) e as verificações bun check e bun lint são o tema do módulo 16: aqui fica só a diferença para o --compile clássico.

## O que substitui

| Ferramenta habitual | O que o Bun já traz |
|---|---|
| webpack, esbuild, rollup, parcel, vite (bundler) | bun build e Bun.build |
| ts-loader, babel (transpilar TypeScript e JSX) | transpilador nativo, sem configuração |
| raw-loader, file-loader, url-loader | loaders text e file, ou import attributes |
| plugins do webpack ou do esbuild | Bun.plugin e a opção plugins do Bun.build (onResolve e onLoad) |
| babel-plugin-preval, ts-macros | macros: import com type macro |
| pkg, nexe, caxa (executável único) | bun build --compile |
| html-webpack-plugin, servidor de desenvolvimento | import de ficheiros .html no Bun.serve |
| cross-env, dotenv-webpack, DefinePlugin | opções define e env do bundler |
| tsc --declaration, tsup (pacote de biblioteca) | bun build --dts e bun build --library |
| import.meta.glob do Vite | import.meta.glob nativo (bun run, bun test e bun build) |

## O primeiro pacote: bun build

O bun build lê um ponto de entrada, segue os imports e escreve um ficheiro só. Para um programa de dois módulos (app/cli.ts importa app/preco.ts):

    bun build app/cli.ts --outfile=pacote.js
    Bundled 2 modules in 12ms
      pacote.js  0.52 KB  (entry point)

O resultado traz os dois módulos, sem os imports, e a exportação NUNCA_USADA do preco.ts não chegou lá (tree shaking). Sem --outfile nem --outdir o código vai para o ecrã. Opções que executei:

| Opção | O que fez no exemplo |
|---|---|
| --minify | 519 para 334 bytes; também há --minify-whitespace, --minify-syntax e --minify-identifiers |
| --target=browser, bun ou node | só o bun acrescenta a primeira linha de pragma: // @bun |
| --format=esm, cjs ou iife | o iife embrulha tudo numa função autoexecutável (566 bytes) |
| --define 'VERSAO="1.2.3"' | troca o identificador por um valor (funciona, mas não aparece no bun build --help) |
| --sourcemap=linked, inline ou external | linked e external escrevem um .map ao lado; inline mete-o no .js (2,55 KB contra 0,60 KB) |
| --external pacote | o import fica no resultado em vez de ser empacotado |
| --splitting com --outdir | partilha código entre pontos de entrada e import() dinâmicos |
| --metafile=meta.json | JSON com módulos e bytes de entrada e de saída |
| --development | pacote de desenvolvimento (ver a secção seguinte) |
| --keep-names e --drop-labels=DEV | com minify, calcularTotal.name continuou "calcularTotal"; as linhas com o rótulo DEV: desapareceram |
| "paginas/*.ts" como entrada | um ponto de entrada por ficheiro do padrão (inicio.js e sobre.js) |

**ATENÇÃO:** um import que não existe pára a build com error: Could not resolve: "pacote-inexistente". Maybe you need to "bun install"?, e a build termina com erro. Com --external a build passa e o import fica por resolver para a altura de correr o resultado.

### Produção por omissão

Desde a 1.5.0 o bun build gera para produção seja qual for o NODE_ENV (também com --watch, dizem as notas). Com um modo.ts que imprime process.env.NODE_ENV e tem um if (process.env.NODE_ENV !== "production"):

    bun build modo.ts                  console.log("NODE_ENV =", "production"); e o if passou a if (false)
    bun build modo.ts --development    console.log("NODE_ENV =", "development"); e o if passou a if (true)
    bun build modo.ts --env=inline     API_URL colada a partir do .env.production (também com NODE_ENV=test)

O minify continua opcional (a opção --production liga-o e fixa o NODE_ENV). Na API é igual: Bun.build sem nada deu "production" e com development: true deu "development". Com --env, o Bun lê o .env.production; para outro ficheiro usa --env-file e, segundo as notas da versão, um --define ganha à variável que o --env colaria. **NOTA:** na 1.4.0 o bun build seguia o NODE_ENV do processo, e esquecê-lo dava um pacote de desenvolvimento (ver módulo 16).

Outras duas regras novas da 1.5.0, que confirmei: o bun build recusa escrever por cima de um ficheiro de entrada (error: Refusing to overwrite input file "copia.ts"; passa com --allow-overwrite), e no pacote um import * as config passou a ser só de leitura, como sem bundler: Object.assign(config, { debug: true }) lançou TypeError: Attempted to assign to readonly property. A opção --deprecated-namespace-object-setters repõe o comportamento antigo (a atribuição é ignorada em silêncio) e vai desaparecer.

### CSS para browsers recentes

O CSS passou a visar o Chrome 111, o Edge 111, o Firefox 114 e o Safari 16.4. Com um CSS que usa oklch(), margin-inline, um intervalo de media query e aninhamento:

    bun build moderno.css                                    oklch(60% .15 250), margin-inline e (width >= 600px) ficam como estão
    bun build moderno.css --css-target chrome80,firefox78,safari14
                                                             color: #2784d5, depois lab(...); margin-inline-start e -end; (min-width: 600px)

Nos dois casos o aninhamento .lista { & li } foi desdobrado em .lista li. Na API a opção chama-se cssTarget (deu o mesmo #2784d5). Para os HTML imports do Bun.serve, as notas da versão mandam pôr cssTarget na secção [serve.static] do bunfig.toml (não testei).

### Bibliotecas: --dts e --library

Para publicar uma biblioteca em TypeScript já não precisas do tsc ao lado. Com src/index.ts a reexportar uma função e uma interface de src/preco.ts:

    bun build ./src/index.ts --outdir dist --dts
      index.js      179 bytes  (entry point)
      index.d.ts    90 bytes   (declaration)
      preco.d.ts    133 bytes  (declaration)
      index.aot.ts  271 bytes  (aot source)

O --dts verifica os tipos primeiro (um const x: number = "texto" fez falhar a build com error: TS2322: Type 'string' is not assignable to type 'number'.), exige --outdir e escreve um .d.ts por cada ficheiro que o ponto de entrada alcança, com "./preco.js" onde escreveste "./preco". O index.aot.ts é o pacote com os tipos, para o bun compile (módulo 16). O bun build --library, sem mais argumentos, encontrou o src/index.ts, fez o mesmo e escreveu ainda um dist/package.json com main, types, exports e files preenchidos, pronto para publicar (módulo 10). **NOTA:** na 1.4.0 o bun build ignorava o --dts.

## A API Bun.build

A API faz o mesmo em código e devolve um objeto BuildOutput. Sem outdir, o resultado fica em memória (exemplo 01):

    const r = await Bun.build({ entrypoints: ["./app/cli.ts"], target: "bun", minify: true, sourcemap: "external" });
    console.log(r.success, r.outputs.length, r.logs.length);   // true 2 0
    for (const o of r.outputs) console.log(o.kind, o.path, o.size, o.type, o.hash, o.loader);

    entry-point ./cli.js       395 bytes text/javascript;charset=utf-8 hash eymwhe9c loader ts
    sourcemap   ./cli.js.map  1421 bytes application/json;charset=utf-8 hash 00000000 loader file

Cada saída é um BuildArtifact. Tem kind (entry-point, chunk, asset ou sourcemap), path, size, type, hash, loader e, no ponto de entrada, o sourcemap associado. Tem os métodos text, arrayBuffer, stream e slice, e serve de corpo a new Response. Na 1.5.0, porém, instanceof Blob continua a dar false: a documentação diz que é um Blob, eu só confirmei o comportamento. Com outdir (e naming) o Bun escreve os ficheiros e o path passa a absoluto. Um outdir relativo com dois pontos (../../rel/dist) também funcionou. **NOTA:** na 1.4.0 no Windows esse outdir falhava com ENOENT; os exemplos usam pastas temporárias de mkdtemp, com caminho absoluto.

O exemplo 03 passa pelas opções da API sobre o mesmo programa: target (browser e node 514 bytes, bun 533), format, minify por partes (329 bytes todo, 418 só whitespace, 438 só identifiers, 498 só syntax), define, banner e footer, external, naming (com [name], [hash] e [ext]) e metafile (a API devolve meta.metafile). No splitting, um nome de chunk sem [hash] (chunk-[name].[ext]) já funcionou na 1.5.0 (deu chunk-a.js e chunk-lazy.js); o exemplo mantém o [hash], que é o que queres para a cache do browser. Uma armadilha medida:

- Na opção env, "inline" cola TODAS as variáveis de ambiente no pacote (apareceu o SEGREDO) e "PUBLIC_" seguido de asterisco só cola as que começam por esse prefixo. O bundler lê o ambiente com que o processo arrancou: atribuir a process.env dentro do próprio script não chegou.

### Erros e logs

Por omissão, uma build falhada lança um AggregateError. Com throw: false recebes success false e os logs (exemplo 02):

    ./erros/falta.ts    ResolveMessage error | Could not resolve: "./nao-existe.ts" | falta.ts 1:17
    ./erros/sintaxe.ts  BuildMessage error | Unexpected ; | sintaxe.ts 1:11 | const a = ;

Cada log é um BuildMessage (ou ResolveMessage, nos imports que falham), com message, level e position (file, line, column, lineText). Para testar uma build sem ficheiros em disco, a opção files aceita um mapa de ficheiros virtuais: files: { "./entrada.ts": "import x from ..." } (usei-a nos exemplos 04 e 03).

## Loaders: o que o Bun faz a cada ficheiro

O loader depende da extensão. O exemplo 04 compila um import mínimo de cada tipo e mostra o código gerado (executado):

| Ficheiro | Resultado do import |
|---|---|
| produtos.json, loja.toml, loja.yaml | objeto JavaScript já resolvido, embutido no pacote |
| aviso.txt | texto (template string) embutido |
| um ficheiro .md (testado à parte) | texto convertido em HTML (um h1 por cada título), e não o Markdown |
| estilo.css | o JavaScript recebe um objeto vazio; o CSS sai num ficheiro asset à parte |
| logo.svg | caminho do ficheiro copiado, com hash no nome (loader file) |
| produtos.csv | extensão desconhecida: tratada como file, devolve o caminho |

Os nomes aceites na opção loader da 1.5.0 vêm na mensagem de erro de um nome inválido: js, jsx, ts, tsx, css, file, json, toml, wasm, napi, base64, dataurl, binary, empty, copy, text e html. O yaml e o md funcionaram pela extensão mas não estão nessa lista. O fim do exemplo 04 aplica os loaders novos ao aviso.txt:

| Loader | Resultado do import |
|---|---|
| binary | um Uint8Array com os bytes, embutido (var aviso_default = __toBinary("UHJlw6dv...")) |
| base64 | o texto em base64: "UHJlw6dvcyBjb20gSVZBIGluY2x1w61kby4K" |
| dataurl | um URL data: ("data:text/plain;charset=utf-8,Preços com IVA incluído.%0A") |
| copy | copia o ficheiro para a saída, com hash no nome, e mantém o import |
| empty | um objeto vazio, sem ficheiro (por exemplo, CSS num pacote de servidor) |

**NOTA:** na 1.4.0 o base64 e o dataurl devolviam uma string vazia e o binary não existia. A documentação acrescenta local-css e global-css (CSS modules), que não testei. Um import normal de um .wasm devolve o caminho, como o file; para o módulo compilado usa import source (secção seguinte). Não testei o loader napi, e o jsx precisou do react (o Bun foi buscá-lo sozinho), por isso não o usei.

**ATENÇÃO:** sem um tsconfig, um import de um .jsx ou .tsx faz o Bun resolver react/jsx-dev-runtime. No bundler deu Could not resolve; no runtime a 1.4.0 chegou a instalar o react na cache global (módulo 00). Nos exemplos não há JSX. Na 1.5.0, as opções de JSX que passas ao Bun (bunfig.toml, --jsx-* ou Bun.build) ganham ao tsconfig.json, segundo as notas da versão.

## Importar ficheiros como texto, caminho ou objeto

Os import attributes (with { type }) dizem ao Bun como ler o ficheiro (exemplo 05, que corre com bun run e tal e qual dentro de um executável):

    import aviso from "./ativos/aviso.txt" with { type: "text" };
    import logo from "./ativos/logo.svg" with { type: "file" };
    import config from "./ativos/loja.toml" with { type: "toml" };
    import produtos from "./ativos/produtos.json" with { type: "json" };
    import csvBytes from "./ativos/produtos.csv" with { type: "bytes" };

    text : "Preços com IVA incluído." (mais uma mudança de linha no fim)
    file : string logo.svg
           tamanho 112 | tipo image/svg+xml | começa por: <svg
           Response: image/svg+xml 112 bytes
    bytes: Uint8Array 82 bytes de produtos.csv

O type file devolve um caminho, não os bytes: para o conteúdo usas Bun.file(caminho), que também serve de corpo a uma Response. O type bytes, novo na 1.5.0, devolve logo um Uint8Array (com bun run e dentro do executável deu o mesmo). O runtime aceitou ainda type html (um HTMLBundle) e type sqlite (um Database), mas só vi a forma do objeto.

**ATENÇÃO:** não importes o mesmo ficheiro com dois type diferentes. No bun run da 1.5.0, o aviso.txt importado primeiro com type bytes e depois com type text deu duas vezes o Uint8Array (o segundo import recebeu o módulo do primeiro); no pacote do bun build vieram dois módulos certos, um Uint8Array e uma string.

### import.meta.glob e import source

O exemplo 11 junta duas novidades da 1.5.0, que funcionaram com bun run e no pacote do bun build:

    const preguicosos = import.meta.glob("./ativos/*.{json,toml,yaml}");     // caminho -> () => import(...)
    const dados = import.meta.glob("./ativos/*.json", { eager: true, import: "default" });
    const modulo = await import.source(join(dir, "soma.wasm"));              // um WebAssembly.Module

    glob preguiçoso: [ "./ativos/loja.toml", "./ativos/loja.yaml", "./ativos/produtos.json" ]
      loja.toml carregado a pedido: Loja do Curso
    glob eager: [ "./ativos/produtos.json (2 registos)" ]
    import.source: true [ "soma" ]
      soma(20, 22) = 42

O import.meta.glob é o do Vite: sem eager devolve funções que só importam quando as chamas; com eager importa tudo já, e import escolhe a exportação. O import source dá o módulo WebAssembly já compilado, sem leres e compilares o ficheiro à mão. Com um .wasm teu escreves import source somaModulo from "./soma.wasm"; o exemplo usa a forma dinâmica, import.source(), porque escreve o .wasm numa pasta temporária (o curso não guarda binários). Com a forma estática, que testei à parte, o bun build copiou o .wasm como asset (soma-2dgqk8kr.wasm, 42 bytes) ao lado do JavaScript e o pacote correu igual.

## Plugins

Um plugin intercepta a resolução (onResolve) e o carregamento (onLoad) de módulos. O mesmo objeto BunPlugin serve o bundler (opção plugins do Bun.build) e o runtime (Bun.plugin), mas são dois momentos diferentes:

| | Plugin de build | Plugin de runtime |
|---|---|---|
| Regista-se em | Bun.build({ plugins }) | Bun.plugin(), antes do import |
| Corre | durante a build | quando o Bun carrega o módulo |
| Hooks que usei | onStart, onResolve, onLoad, onEnd | onLoad, onResolve e build.module |
| Loaders aceites no resultado | os da lista do bundler (js, text...) | js, jsx, object, ts, tsx, json, jsonc, json5, toml, yaml, xml, text, md e css |

O exemplo 06 carrega um produtos.csv como módulo e cria um módulo virtual (loja:build, sem ficheiro nenhum). A ordem dos eventos foi onStart, onLoad produtos.csv, onEnd (success=true):

    build.onLoad({ filter: /[.]csv$/ }, async ({ path }) => {
      /* lê o CSV e devolve registos */
      return { contents: "export default " + JSON.stringify(registos), loader: "js" };
    });
    build.onResolve({ filter: /^loja:/ }, ({ path }) => ({ path, namespace: "loja-virtual" }));
    build.onLoad({ filter: /.*/, namespace: "loja-virtual" }, () => ({ contents: "export const versao = '1.0.0'", loader: "js" }));

O resultado correu e imprimiu a tabela dos 3 produtos com o total 22.60. No runtime (pasta 07-plugin-runtime), o plugin regista-se num ficheiro de preload, que o bunfig.toml indica com preload = ["./plugin.ts"] (ou a opção --preload). O build.module cria um módulo sem ficheiro e o loader object devolve o objeto de exports. Sem o preload, o mesmo main.ts falhou com Cannot find package 'loja:config'. E o bun build ignora o preload: o bundler não conheceu o loja:config e deu Could not resolve.

**ATENÇÃO:** um onLoad com filtro largo, como /[.]sql$/, apanha TODOS os ficheiros dessa extensão, incluindo os que importas com type text. No exercício 34 o plugin estragou o import do loja.sql dessa forma. Na 1.5.0, devolver undefined para os ficheiros que não são teus deixa o Bun seguir o caminho normal, no bundler e no runtime (o import com type text voltou a dar o texto). **NOTA:** na 1.4.0 o runtime recusava o undefined e o loader text; aí a saída era devolver um módulo JavaScript com o texto.

**ATENÇÃO:** na 1.5.0 o namespace de um onResolve compara-se com o namespace do módulo que contém o import, como no esbuild. Testei um módulo virtual (namespace virt) que importava "@app/dois": um onResolve com namespace: "file" já não o viu e a build falhou com Could not resolve; um onResolve sem namespace vê os imports de todos os módulos. Se tens plugins com módulos virtuais, tira o namespace: "file" dos callbacks que devem ver tudo (ver módulo 16). O exemplo 06 não usa namespace no onResolve e não mudou.

As notas da 1.5.0 descrevem ainda build.resolve() (chamar o resolver do Bun dentro de um plugin), pluginData (passar dados do onResolve para o onLoad), resolveDir num módulo virtual, onDispose() e erros devolvidos pelo plugin, que fazem a build falhar. Os plugins nativos (onBeforeParse, em C ABI) e a opção de plugins para HTML imports no bunfig.toml também estão lá. Não os executei.

## Macros

Uma macro é uma função que corre durante a transpilação: o Bun escreve o valor devolvido no código e a função desaparece do pacote. Importa-se com type macro (exemplo 08, com macros/relogio.ts):

    import { compiladoEm, multiplicar, tabelasDaLoja } from "./macros/relogio.ts" with { type: "macro" };
    console.log("compilado em", compiladoEm());
    console.log("tabelas:", tabelasDaLoja());
    console.log("6 x 7 =", await multiplicar(6, 7));

    // bun build 08-macro.ts
    console.log("compilado em", "2026-12-28T12:44:12.088Z");
    console.log("tabelas:", ["categorias", "clientes", "produtos", "encomendas", "linhas_encomenda"]);
    console.log("6 x 7 =", await 42);

A macro leu o loja.sql com node:fs e só o resultado ficou no código. Funcionam tanto com bun run e bun build como dentro de ficheiros para o browser. Regras que testei: os argumentos têm de ser valores conhecidos na build (com uma variável deu "The macro failed: Cannot convert identifier to JS. Try a statically-known value"); o retorno tem de ser simples (uma função devolvida deu "A macro cannot return a Function ... return a simpler value, such as a string, number, array or plain object") e a macro pode ser assíncrona; a flag --no-macros desliga-as (error: Macros are disabled). A documentação acrescenta que o código em node_modules não pode invocar macros (não testei).

**ATENÇÃO:** na 1.5.0 as macros correm numa thread própria. Um script de build fez process.env.LOJA_MODO = "alterado-no-script" e globalThis.MARCA = "..." antes do Bun.build, e a macro viu undefined nos dois; uma variável definida no arranque do processo (LOJA_MODO=do-arranque bun b.ts) chegou à macro. Passa à macro o que ela precisa como argumento. As notas da versão acrescentam que o ficheiro da macro é carregado uma vez por processo (o estado é partilhado entre builds) e que uma macro que devolve um Error faz falhar a build.

## bun build --compile: um executável único

Com --compile o Bun copia o seu próprio executável e anexa-lhe o programa. Resultados reais no Windows x64:

    bun build --compile app/cli.ts --outfile=cli.exe
    bun.exe do anfitrião: 162563160 bytes
    cli.exe (olá mundo da loja): 162553856 bytes
    com --trim: 94097920 bytes (o Bun anunciou «67.7 MB trimmed»)
    com --aot:  75558400 bytes (75.6 MB, compilado antes do tempo)

O executável pesa praticamente o mesmo que o próprio bun.exe (o do olá mundo até 9 KB a menos): cerca de 155 MiB (162,6 MB), e comprimido com gzip o da loja fica em 81,63 MB. O teu programa acrescenta só quilobytes (ver o caso da loja). O .exe corre sem o Bun no PATH: arranquei a CLI do exercício 35 com um ambiente vazio e respondeu. Embute o tempo de execução, as APIs nativas e os módulos node:. **NOTA:** na 1.4.0 o mesmo olá mundo tinha 88,8 MB; o bun.exe cresceu e o executável cresce com ele (ver módulo 16).

O --trim, que na 1.4.0 era aceite sem efeito, tira do executável a linha de comandos do Bun (no bun build --compile só isso, segundo as notas) e o executável continuou a funcionar. O --aot (forma longa de bun compile) compila o programa para código máquina e verifica os tipos antes («check 17 lines»): é outro modo, com outras regras (por exemplo, não lê o .env), tratado no módulo 16. Neste módulo fica o --compile clássico, que corre o teu código no JIT do Bun.

### O que o executável vê

O exe/relatorio.ts imprime o que o programa vê quando compilado, em comparação com bun run (executado):

    sem compilar: execPath = bun.exe | Bun.main = o caminho real do ficheiro
    compilado   : execPath = relatorio.exe | Bun.main = B:/~BUN/root/relatorio.exe | main? true
                  argv = [ "um", "dois três", "--flag" ] (sem o nome do script)
                  env  = 0.23 (LOJA_IVA=0.23 definida no arranque)
                  Bun.embeddedFiles: 1  (logo-zwwts1qr.svg, 112 bytes)

- Os ficheiros embutidos vivem num disco virtual: na 1.5.0 no Windows aparece como B:/~BUN/root; a documentação fala em /$bunfs/ (no Linux e no macOS). Não escrevas esses caminhos no código: importa o ficheiro com type file e lê-o com Bun.file.
- Imports de JSON, texto e file ficam embutidos. Com type file, o ficheiro entra na lista de Bun.embeddedFiles.
- Os argumentos do executável chegam intactos: --version, --help e --hot não são apanhados pelo Bun. A exceção é a variável BUN_BE_BUN=1: o executável deixa de correr o teu programa e passa a ser o próprio Bun (com BUN_BE_BUN=1, --version respondeu 1.5.0).
- O executável do --compile clássico continua a ler o ficheiro .env da pasta onde corre: com LOJA_IVA=0.99 no .env, o programa viu 0.99. A opção --no-compile-autoload-dotenv desliga-o (viu «LOJA_IVA não definida»). O mesmo programa compilado com --aot não leu o .env, como dizem as notas e o bun build --help («default: true, or false with --aot»); o bunfig.toml também deixa de ser lido com --aot ou --trim. Há opções iguais para o bunfig.toml, o tsconfig.json e o package.json (--compile-autoload-...).
- --disallow-code-generation-from-strings=strict, que a 1.4.0 ignorava, fecha o eval e o new Function: no exe, os dois deram EvalError: Code generation from strings disallowed for this context.
- --compile-exec-argv="--smol" embute argumentos de runtime: process.execArgv ficou [ "--smol" ].
- Para embutir uma pasta inteira, --asset exe/publico: o exe/lerativos.ts leu publico/index.html e publico/estilo.css por import.meta.dir e Bun.embeddedFiles listou os dois. Sem a opção --asset, os mesmos caminhos não existiam. Na API a opção chama-se compile.assets (funcionou).
- Metadados do Windows: --windows-title, --windows-publisher, --windows-version, --windows-description (e icon, hide-console, copyright). Confirmei com PowerShell que o ProductName, o CompanyName, a FileVersion e a FileDescription ficaram escritos no .exe.

### Compilar com a API, minify, sourcemap e bytecode

    const r = await Bun.build({ entrypoints: ["./exe/relatorio.ts"], compile: { outfile: exe }, minify: true, sourcemap: "linked" });

O exemplo 09 compila assim, corre o exe com um argumento e uma variável de ambiente só dele e apaga tudo (2,3 s de build, quase todos a copiar os 155 MiB). Medi o efeito das opções no mesmo programa (a diferença é quilobytes, o executável tem sempre cerca de 162,6 MB, salvo com --trim):

| Variante da loja (compile) | Tamanho em bytes | Diferença para o bun.exe |
|---|---|---|
| simples | 162584576 | 20,9 KiB a mais |
| minify | 162579968 | 16,4 KiB a mais |
| minify e sourcemap linked | 162592256 | 28,4 KiB a mais |
| minify e bytecode | 162641408 | 76,4 KiB a mais |
| minify e trim (medido à parte, pela CLI) | 94124032 | cerca de 65 MiB a menos |

Na 1.5.0 o --bytecode aceitou a loja, que usa await no topo do módulo, mesmo sem --format=esm (o build.ts continua a passar format: "esm", que não faz mal). **NOTA:** na 1.4.0 a build com --bytecode falhava com "await" can only be used inside an "async" function sem o --format=esm.

Medi o arranque até à primeira linha do servidor (mediana de 5 execuções depois da primeira, em duas rondas): minify 876 e 912 ms, bytecode 977 e 807 ms, minify com trim 520 e 527 ms, contra 758 e 716 ms com bun run main.ts. Nesta máquina, partilhada e lenta nesse dia (um bun --version levava 550 a 700 ms), o executável completo arrancou mais devagar do que o bun run, o bytecode não trouxe ganho mensurável e o --trim foi o mais rápido. Para programas grandes, as notas da 1.4.3 descrevem o --bytecode-order: corres o exe uma vez com BUN_BYTECODE_ORDER_OUT=app.order e voltas a compilar com --bytecode --bytecode-order=app.order. Confirmei que o fluxo funciona (o ficheiro de ordem saiu com 478 bytes e o novo exe correu), mas não medi ganho num programa tão pequeno.

Na 1.5.0, um executável compilado pela API (Bun.build com compile) já deu import.meta.main true, como pela CLI; o Bun.main continua sem a extensão (B:/~BUN/root/relatorio). **NOTA:** na 1.4.0 o import.meta.main dava false neste caso. Com compile: true, o outfile continuou a ser ignorado e o executável foi escrito na pasta atual: usa compile: { outfile } ou outdir.

### Outras plataformas

O --target aceita bun-windows-x64, bun-windows-arm64, bun-linux-x64, bun-linux-arm64, bun-linux-x64-musl, bun-linux-arm64-musl, bun-darwin-x64 e bun-darwin-arm64 (lista da documentação). Na 1.4.0 executei um: com --target=bun-windows-arm64 o Bun compilou um .exe de 78566912 bytes, e o cabeçalho PE dizia machine 0xaa64 (ARM64), contra 0x8664 (x64) do exe do anfitrião. Não o repeti na 1.5.0: compilar para fora da plataforma do anfitrião obriga o Bun a descarregar o executável de destino (dezenas de MB para a cache do Bun), por isso precisas de rede. As notas da 1.4.3 dizem que o --bytecode passou a funcionar também nesse caso. O bun compile (AOT) só compila para a plataforma onde estás (ver módulo 16).

## HTML imports: página e servidor no mesmo processo

Importar um .html no Bun.serve faz o Bun empacotar os scripts, o CSS e as imagens que ele referencia. A introdução está no módulo 03; aqui medi os modos (exemplo 10, com a pasta web: HTML, TypeScript do cliente, dois ficheiros CSS e um SVG):

    desenvolvimento   JS 63465 bytes (/_bun/client/...)   CSS 47 bytes   sem cache-control, com código de HMR
    dev sem hmr       JS   428 bytes (/chunk-....js)      CSS 121 bytes  sem minify
    produção          JS   224 bytes (/chunk-....js)      CSS  59 bytes  cache-control: public, max-age=31536000, immutable
    sem a opção       JS   224 bytes (/chunk-....js)      CSS  59 bytes  igual à produção

O modo é a opção development do Bun.serve: true liga o recarregamento a quente (hmr: o JS leva o cliente de HMR do Bun, cerca de 63 KB), um objeto { hmr: false, console: false } serve o pacote sem HMR e false dá o pacote minificado com cache imutável. Sem a opção, a 1.5.0 escolhe produção, a menos que corras com --hot ou --watch: o mesmo exemplo com bun --hot deu, na última linha, o JS de 63465 bytes com HMR. NODE_ENV=development não liga o modo de desenvolvimento; NODE_ENV=production desliga-o, mesmo com --hot (segundo as notas). **NOTA:** na 1.4.0, sem a opção, o Bun.serve arrancava em desenvolvimento; quem quer o modo antigo no dia a dia corre bun --hot servidor.ts (ver módulo 16). O que não testei: o hot reload no browser, porque não abri nenhum.

Também funcionam o bun web/index.html --port=35098 (um servidor de desenvolvimento sem escreveres código; na 1.5.0 no Windows continuou a responder só em localhost e [::1], e não em 127.0.0.1) e o bun build web/index.html --outdir=dist --minify, que escreveu index.html, um JS, um CSS e o SVG com hash no nome, e fundiu o CSS da página com o CSS importado pelo TypeScript num só ficheiro. O cliente (web/cliente.ts) é TypeScript puro que corre no browser: o Bun transpila-o e importa o CSS sem nenhuma biblioteca.

**DICA:** o HTML import dentro de um executável fica embutido, empacotado na altura da build: o exe/servidor-web.ts compilado com --minify serviu a página, o JS (226 bytes), o CSS (59 bytes) e o SVG (112 bytes), todos com 200. Sem --minify o JS e o CSS saíram sem minificar (340 e 121 bytes): num executável, quem decide é a build, não o modo do Bun.serve. O mesmo vale para o CSS: o cssTarget do bunfig.toml não se aplica a um servidor empacotado antes do tempo, por isso passa --css-target à build (notas da 1.5.0).

## Caso na loja: a API num único executável

O loja-exe/main.ts reaproveita, sem copiar, as rotas e o OpenAPI do módulo 03. O servidor.ts original lia o loja.sql e o docs.html do disco, por isso o ponto de entrada novo embute os dois com import attributes:

    import sql from "../../../00-Introducao/dados/loja.sql" with { type: "text" };
    import docs from "../../../03-Servidor-HTTP/exemplos/loja-api/docs.html" with { type: "file" };
    import { gerarOpenApi } from "../../../03-Servidor-HTTP/exemplos/loja-api/openapi.ts";
    import { rotasDoBun } from "../../../03-Servidor-HTTP/exemplos/loja-api/servidor.ts";
    /* abre a base em memória com o sql, e no Bun.serve: */
    routes: { ...rotasDoBun(db), "/openapi.json": () => Response.json(documento),
              "/docs": () => new Response(Bun.file(docs), { headers: { "content-type": "text/html; charset=utf-8" } }) }

    bun build --compile --minify loja-exe/main.ts --outfile=loja.exe
    8 modules, loja.exe: 162579968 bytes (16,4 KiB acima do bun.exe)
    bun build --target=bun --minify loja-exe/main.ts --outdir=...
    main.js 17,68 KB + docs.html 0,93 KB (o JavaScript sem o executável)

O main.ts passa development: false ao Bun.serve. Na 1.5.0 já é o que acontece sem a opção, mas deixá-la escrita torna a intenção clara, e o executável nunca corre com --hot. Para provar que funciona, o loja-exe/testar-exe.ts arranca o exe com Bun.spawn (guarda o PID de verdade, o do Windows), espera pela primeira linha, faz pedidos reais e termina só esse processo com filho.kill():

    arrancou loja-minify.exe com pid 24512
    pronto em 1018 ms: loja em http://127.0.0.1:4394 (docs em /docs) pid 24512
    /openapi.json 200 application/json;charset=utf-8 | openapi 3.0.3 | 5 caminhos
    /docs 200 text/html; charset=utf-8 | 924 carateres | swagger-ui-dist@5.35.1: true | url "/openapi.json": true
    /api/produtos/4 200 {"id":4,"nome":"Auscultadores Bluetooth","categoria_id":2,"preco":49.9,"stock":30}
    POST /api/encomendas 201 {"id":13,"cliente_id":1,"data_encomenda":"2026-12-28","estado":"pendente", ... "total":99.8}
    POST inválido 422 {"erro":"corpo inválido","detalhes":["$.cliente_id: mínimo 1","$.linhas: pelo menos 1 item(s)"]}
    terminado o pid 24512 (sinal: SIGTERM código: null)

Nesta execução passei a porta 4394 como segundo argumento (bun loja-exe/testar-exe.ts SAIDA/loja-minify.exe 4394); por omissão o script usa a 35094. O executável com --trim respondeu da mesma forma. Depois, o netstat não mostrou nenhuma porta de teste em escuta. O documento e a validação são os do módulo 03: o exe devolve o mesmo /openapi.json (5 caminhos) e o mesmo erro 422 do mini validador. Por baixo, a base é a do módulo 05 (SQLite em memória): cada arranque recomeça com os dados do loja.sql e a encomenda 13 desaparece quando o processo termina.

**ATENÇÃO:** o /docs continua a precisar de rede no browser de quem o abre, porque o HTML carrega o Swagger UI da CDN (swagger-ui-dist 5.35.1, com SRI). O executável só embute a página que o carrega. Embutir o próprio swagger-ui-dist exigiria o pacote npm (fora das regras do curso) e ficaria dezenas de ficheiros maior. Não abri um browser: não verifiquei que o Swagger UI desenha a página, só o HTML devolvido, o JSON e os hashes. O HTML import do docs.html também funciona (o Bun deixou os links da CDN com o integrity intacto), mas acrescentou um script de módulo vazio, por isso não ganhei nada com ele.

O loja-exe/build.ts compila as quatro variantes da tabela anterior e mede-as; recebe a pasta de saída como argumento, para nunca escreveres nada junto ao curso.

## Exercícios

**PRATICAR:** faz os exercícios 33 a 36 do módulo 13 (três variantes de um pacote para o browser, um plugin para ficheiros .sql, uma CLI da loja compilada e uma montra com servidor, página e macros num só executável). As soluções estão no módulo 15.

## Fontes oficiais

- [Bun: bundler](https://bun.sh/docs/bundler)
- [Bun: executáveis (single-file executable)](https://bun.com/docs/compiler/executables)
- [Bun: loaders](https://bun.sh/docs/bundler/loaders)
- [Bun: CSS no bundler](https://bun.com/docs/bundler/css)
- [Bun: compilador (bun compile)](https://bun.com/docs/compiler)
- [Bun 1.5: notas da versão](https://bun.com/blog/bun-v1.5)
- [Bun: plugins do bundler](https://bun.sh/docs/bundler/plugins)
- [Bun: plugins de runtime](https://bun.sh/docs/runtime/plugins)
- [Bun: macros](https://bun.sh/docs/bundler/macros)
- [Bun: HTML imports e sites estáticos](https://bun.sh/docs/bundler/html-static)
- [Bun: full-stack dev server](https://bun.sh/docs/bundler/fullstack)
- [Bun: bunfig.toml](https://bun.sh/docs/runtime/bunfig)
- [Swagger UI: instalação](https://swagger.io/docs/open-source-tools/swagger-ui/usage/installation/)
- [Especificação OpenAPI 3.0.3](https://spec.openapis.org/oas/v3.0.3)
