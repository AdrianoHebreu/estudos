# 14 Consulta rápida

Uma página para consultar no dia a dia. Tudo o que aparece foi executado no curso com o **Bun 1.5.0 no Windows 11** (o curso foi escrito com a 1.4.0 e revisto para a 1.5.0). As mudanças da 1.5 que mais apanham quem vem da 1.4 estão no fim. Para o detalhe, vê o módulo indicado.

## Executar (módulo 01)

| Tarefa | Comando ou nota |
|---|---|
| Executar um ficheiro | bun run ficheiro.ts (ou bun ficheiro.ts) |
| Reiniciar ao guardar | bun --watch ficheiro.ts |
| Recarregar sem reiniciar o processo | bun --hot ficheiro.ts |
| Variáveis de ambiente | .env, .env.local e .env.production são carregados sozinhos; --env-file substitui esse carregamento |
| Aceder às variáveis | Bun.env ou process.env |
| Pasta e ficheiro atuais | import.meta.dir e import.meta.file |
| Argumentos | Bun.argv |
| Verificar tipos antes de correr | bun --check ficheiro.ts (ou bun check para o projeto, módulo 16) |
| Importar vários ficheiros de uma vez | import.meta.glob("./pasta/*.ts") |

**ATENÇÃO:** o bun run executa TypeScript mas **não verifica tipos**: um erro de tipos não impede a execução (usa bun check). O bunfig.toml é lido da pasta atual, e não da pasta do ficheiro. Um top-level await que nunca pode terminar sai com o código 13.

## Ficheiros e sistema (módulo 02)

| Tarefa | API |
|---|---|
| Ler | await Bun.file(caminho).text(), .json(), .exists() |
| Escrever | await Bun.write(caminho, conteúdo) |
| Escrever aos poucos | Bun.file(caminho).writer() (não trunca um ficheiro existente: escreve primeiro um texto vazio) |
| Procurar ficheiros | new Bun.Glob("**/*.ts").scan() |
| Executar comandos | await Bun.$ com o comando num template, ou Bun.spawn |
| Descarregar para disco | await Bun.write(caminho, await fetch(url)) (grava em fluxo) |
| Arquivos tar e zip | new Bun.Archive(ficheiros, { format: "zip" }) e .extract(pasta) |
| Esperar | await Bun.sleep(ms) |

**ATENÇÃO:** no Bun.$ e nos scripts do package.json, A=1 cmd só define A para esse comando (usa export A=1 para os seguintes) e uma aspa por fechar é um erro. Termina processos só pelo PID que lançaste.

## Servidor HTTP (módulo 03)

| Tarefa | API |
|---|---|
| Servidor | Bun.serve({ port, routes, fetch }) |
| Rota com parâmetro | "/api/produtos/:id", com req.params já descodificado |
| Resposta JSON | Response.json(dados, { status }) |
| Ficheiro com Content-Type e Range | new Response(Bun.file(caminho)) |
| WebSocket | server.upgrade(req) e os handlers open, message e close; ws.pause() e ws.resume() |
| HTTP/2 | http2: true, com tls |
| Parar | server.stop() |

| Comportamento medido | Nota |
|---|---|
| Modo por omissão | Produção (sem página de erro): usa bun --hot para desenvolvimento |
| Método não definido numa rota | Cai no fetch de reserva (404): não há 405 automático |
| Bun.file inexistente numa resposta | 404 (na 1.4.0 era 500) |
| Barra final | Não casa com a rota |
| idleTimeout | Tratar como mínimo: as ligações foram cortadas ao fim de 2 a 4 vezes o valor |
| req.json() que lança sem handler de erro | Resposta 500 (Something went wrong! em produção) e o processo termina com código 1 |

## Documentar com OpenAPI e Swagger UI (módulo 03)

| Peça | Como |
|---|---|
| Documento | Objeto TypeScript servido em /openapi.json |
| Sem desatualizar | Uma só tabela de rotas gera as rotas do servidor e o OpenAPI |
| Interface | Página HTML em /docs que carrega o Swagger UI de uma CDN, com SRI |
| Validar pedidos | O Bun não traz validador de JSON Schema: o curso usa um mini validador escrito à mão |
| Offline | swagger-ui-dist do npm é uma dependência: só serve para comparar |

## Cliente e Web APIs (módulo 04)

| Tarefa | API |
|---|---|
| Pedido HTTP | await fetch(url, { method, headers, body }) |
| Tempo limite | AbortSignal.timeout(ms) |
| Cliente WebSocket | new WebSocket(url) |
| Transformar HTML em streaming | new HTMLRewriter().on(seletor, handler).transform(resposta) |
| Pedidos com TLS, proxy ou ligações próprias | new Bun.FetchSession({ tls, proxy, keepAlive }) |
| Eventos do servidor (SSE) | EventSource continua a não existir na 1.5.0: ler com fetch em streaming |

**ATENÇÃO:** o código de erro de uma ligação recusada é ECONNREFUSED (na 1.4.0 era ConnectionRefused). Um close() do WebSocket sem código dá 1005.

## Bases de dados (módulo 05)

| Tarefa | API |
|---|---|
| SQLite embutido | import { Database } from "bun:sqlite" |
| Consulta | db.query(sql).all(parametros) |
| Transação | db.transaction(função) |
| Funções JavaScript no SQL | db.function(nome, fn) e db.aggregate (bun:sqlite) |
| Uma API para SQLite, PostgreSQL e MySQL | Bun.sql com tagged templates: await sql com a consulta e os valores interpolados |

**ATENÇÃO:** o bun:sqlite abre com PRAGMA foreign_keys desligado. No MySQL 8.4 por TCP é preciso allowPublicKeyRetrieval: true. Na 1.5.0 o affectedRows é sempre um número. O bun:sqlite foi 10 a 12 vezes mais rápido do que o Bun.sql sobre SQLite (15 a 18 ms contra 171 a 208 ms em 20000 leituras).

## Redis e S3 (módulo 06)

| Tarefa | API |
|---|---|
| Redis (e Valkey) | Bun.redis ou new RedisClient(url) |
| Ler e escrever | await redis.get(chave) e await redis.set(chave, valor) |
| Ler bytes | await redis.get(chave, { buffer: true }) |
| Cliente S3 | new S3Client({ endpoint, bucket, ... }) |
| Ficheiro no S3 | s3.file(chave): text(), write(), delete() |
| URL pré-assinado | s3.file(chave).presign({ expiresIn }) |

**ATENÇÃO:** o Bun não cria buckets: usa a ferramenta do servidor. Na 1.5 as chaves do S3 mantêm a barra final (dir/ e dir são objetos diferentes). Antes de fechar um cliente Redis em modo subscritor, faz unsubscribe. Uma porta fechada demora cerca de 31 s a falhar com a configuração por omissão.

## Segurança e utilitários (módulo 07)

| Necessidade | Nativo |
|---|---|
| Hash de palavra-passe | Bun.password.hash e Bun.password.verify (argon2id ou bcrypt) |
| Hashes | new Bun.CryptoHasher("sha256"), Bun.hash |
| Criptografia | crypto.subtle (HMAC, AES-GCM, ECDSA, Ed25519, PBKDF2) |
| Identificadores | crypto.randomUUID(), Bun.randomUUIDv7() |
| CSRF | Bun.CSRF |
| Credenciais do sistema | Bun.secrets (Credential Manager no Windows) |
| Compressão | Bun.gzipSync, Bun.deflateSync, zstd |
| Versões | Bun.semver |
| Comparar textos e aplicar patches | Bun.diff (lines, words, createPatch, applyPatch) |
| Esperar várias promessas por nome | await Promise.allKeyed({ a: p1, b: p2 }) |

**ATENÇÃO:** não há JWT no Bun. O Bun.markdown.html não sanitiza (deixa passar scripts). O bcrypt acima de 72 bytes faz um SHA-512 prévio. Na 1.5 a saída comprimida tem bytes diferentes da 1.4, por isso os hashes de ficheiros comprimidos mudam.

## Testes (módulo 08)

| Tarefa | Comando ou API |
|---|---|
| Correr os testes | bun test |
| Filtrar por nome | bun test -t "texto" |
| Cobertura | bun test --coverage |
| Mocks | mock(), spyOn, mock.module; jest.mock e vi.mock (elevados antes dos imports) |
| Testes escritos para o Vitest | import de "vitest" (módulo 16) |
| Verificar tipos antes | bun test --check |
| Snapshots | toMatchSnapshot e bun test -u |
| Relatórios | --reporter=junit (ou dots) |

**ATENÇÃO:** na 1.5 o .resolves, o .rejects e o toThrow de uma função assíncrona precisam de await (o bun lint encontra os que faltam). Os mocks e os temporizadores falsos já não passam para o ficheiro seguinte. Com CI=true o Bun recusa test.only.

## Bundler e executáveis (módulo 09)

| Tarefa | Comando |
|---|---|
| Empacotar | bun build entrada.ts --outdir dist (produção por omissão; --development para o contrário) |
| Biblioteca com tipos | bun build --library --dts |
| API | await Bun.build({ entrypoints, outdir }) |
| Executável único | bun build --compile entrada.ts --outfile loja |
| Executável em código máquina | bun compile entrada.ts (módulo 16) |
| Outra plataforma | bun build --compile --target=bun-windows-arm64 ... (descarrega o runtime para a cache do Bun) |
| Página HTML com scripts e CSS | Bun.serve a servir um HTML importado |
| Embutir ficheiros | import com type file, e Bun.embeddedFiles |

**ATENÇÃO:** na 1.5.0 o executável do relatório ficou com cerca de 163 MB (94 MB com --trim e 76 MB com bun compile). O executável normal lê o .env da pasta onde corre; o do bun compile não. O CSS passa a visar browsers recentes: usa --css-target para os antigos.

## Pacotes e workspaces (módulo 10)

| Tarefa | Comando |
|---|---|
| Instalar | bun install (cria o bun.lock, em texto) |
| Reproduzir | bun install --frozen-lockfile |
| Adicionar ou remover | bun add pacote e bun remove pacote |
| Porquê este pacote | bun why pacote |
| Executar sem instalar | bunx pacote |
| Corrigir um pacote | bun patch |
| Cache própria | --cache-dir, para não tocar na cache global |
| Scripts de dependências | Não correm por omissão: só os de trustedDependencies |

**ATENÇÃO:** na 1.5 o gestor de pacotes recusa opções que não conhece e o bun publish exige --tag para uma pré-versão. O bun publish --dry-run lista os ficheiros mas termina com «missing authentication» (usa bun pm pack --dry-run). Num workspace novo, o linker isolated é o que vem por omissão, e um import «fantasma» falha.

## Concorrência e interoperabilidade (módulo 11)

| Tarefa | API |
|---|---|
| Paralelismo | new Worker(url), postMessage, terminate() |
| Memória partilhada | SharedArrayBuffer com Atomics |
| Processos | Bun.spawn com a opção ipc |
| C e bibliotecas do sistema | bun:ffi (dlopen); cc usa um TinyCC embutido |
| WebAssembly | WebAssembly.instantiate, ou import source m from "./f.wasm" |
| Transpilar | new Bun.Transpiler() |

**ATENÇÃO:** o cluster com HTTP só balanceia no Linux. Com um filho Node, o IPC exige serialization json. Com 25 linhas reais o cálculo sequencial ganha aos Workers; com 2 milhões de linhas o ganho foi de 3 a 4 vezes. Na 1.5 o Windows deixou de usar o libuv: alguns addons nativos deixam de funcionar.

## Qualidade e compilação (módulo 16)

| Tarefa | Comando |
|---|---|
| Verificar tipos | bun check (incremental com -i; só alguns ficheiros com --no-follow-imports) |
| Encontrar erros prováveis | bun lint (corrigir com --fix; regras que usam tipos com --type-aware) |
| Formatar | bun fmt (só verificar com --check) |
| Gancho de pre-commit | bun lint --staged --fix && bun fmt --staged |
| Compilar para código máquina | bun compile entrada.ts --outfile programa (experimental) |
| Executável mais pequeno | --trim |
| Embutir ficheiros e ler o .env | --asset caminho e --compile-autoload-dotenv |

**ATENÇÃO:** se o package.json tiver um script chamado check, lint, fmt ou compile, o bun corre o script e não a ferramenta (usa --no-script). O bun check precisa do @types/bun. O bun compile para nos erros de tipos e só constrói para a plataforma onde corre.

## Mudanças da 1.5 que mais apanham (módulo 16)

| Na 1.4.0 | Na 1.5.0 |
|---|---|
| Bun.serve em modo de desenvolvimento por omissão | Produção por omissão; --hot ou --watch para desenvolvimento |
| bun build seguia o NODE_ENV | Produção por omissão; --development para o contrário |
| expect(p).resolves sem await esperava | Devolve promessa: falta o await |
| jest.mock não existia e vi.mock não era elevado | Os dois existem e são elevados antes dos imports |
| bun check, bun lint, bun fmt e bun compile não existiam | Existem |
| erro ConnectionRefused no fetch | ECONNREFUSED |
| db.function não existia | db.function e db.aggregate no bun:sqlite |
| import.meta.glob não existia | Existe, em bun run, bun test e bun build |

## Regras ao experimentar

1. Dá a cada servidor a sua porta e termina **só** o processo que lançaste, pelo PID. O utilizador tem os seus próprios processos bun e node.
2. Não instales nada globalmente, e usa uma cache própria quando testas pacotes.
3. Nunca deixes node_modules, bun.lock, ficheiros SQLite nem executáveis na pasta do curso.
4. Confirma sempre na versão que tens instalada (bun --version): a documentação anda à frente.

## Exercícios

**PRATICAR:** usa esta página para resolver os exercícios do módulo 13 sem abrir a documentação.

## Fontes oficiais

- [Documentação do Bun](https://bun.com/docs)
- [Bun.serve](https://bun.com/docs/api/http)
- [bun:sqlite](https://bun.com/docs/api/sqlite)
- [bun test](https://bun.com/docs/test)
- [Verificação de tipos](https://bun.com/docs/runtime/check)
- [Notas da versão 1.5](https://bun.com/blog/bun-v1.5)
- [Bundler](https://bun.com/docs/bundler)
