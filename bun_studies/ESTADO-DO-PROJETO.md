# Estado do projeto — Mini-Curso de Bun

**Ler este ficheiro primeiro ao retomar o trabalho.**

## Resumo

- Pasta: `C:\temp\Sites\studies\bun_studies`.
- Modelo seguido: `cobol_estudies` e `sql_database_studies` (aula `.md` + `.docx` + `.pptx` por módulo; gerador copiado e adaptado em `tools/`).
- As aulas vivem em Markdown. Os `.docx` e `.pptx` são **gerados**: nunca editar à mão.
- Objetivo do curso (pedido do utilizador): mostrar **ao máximo todas as funcionalidades nativas do Bun, sem bibliotecas npm** (APIs `Bun.*`, módulos `bun:*`, APIs Web e módulos `node:*` embutidos).
- Pedido adicional do utilizador (2026-11-22): explorar a documentação da API com **OpenAPI e Swagger UI**. Tratado a fundo no módulo 03 (servidor HTTP), reutilizado nos módulos 05, 08 e 09 e entregue no projeto final (12). Ver a secção «Tema transversal» do `_rascunho/BRIEFING.md`.
- Versão usada: escrito com o Bun 1.4.0 e revisto para o Bun 1.5.0 (revisão 9749a871a) em 2026-12-28 (Windows 11, Git Bash). Público: developers que conhecem JavaScript/TypeScript e Node.
- Fio condutor: a API da «loja» (os mesmos dados dos cursos de SQL, MongoDB e COBOL), em `00-Introducao/dados/loja.sql`.

## Módulos

00 Introdução · 01 Runtime e TypeScript · 02 Ficheiros e sistema · 03 Servidor HTTP · 04 Cliente e Web APIs · 05 Bases de dados · 06 Redis e S3 · 07 Segurança e utilitários · 08 Testes nativos · 09 Bundler e executáveis · 10 Pacotes e workspaces · 11 Concorrência e interoperabilidade · 12 Projeto final · 13 Exercícios · 14 Cheat sheet · 15 Gabarito · 16 Novidades do Bun 1.5 (depois do gabarito, para não renumerar)

Numeração dos exercícios (módulo 13): 01 = 1–4, 02 = 5–8, 03 = 9–12, 04 = 13–16, 05 = 17–20, 06 = 21–24, 07 = 25–28, 08 = 29–32, 09 = 33–36, 10 = 37–40, 11 = 41–44, 45 = projeto final, 16 = 46–49.

## Como gerar

    export PYTHONIOENCODING=utf-8
    python tools/build_course_artifacts.py            # tudo
    python tools/build_course_artifacts.py --only 04,05

Depois: apagar `tools/__pycache__`. **Antes de gerar, apagar `_rascunho/`** (o gerador apanha `.md` nas pastas de primeiro nível). Antes de gerar, procurar caracteres de controlo nos `.md` (um `\b` vira backspace e parte a geração).

## Regras de conteúdo

- Português europeu, forma «tu», sem «você».
- Callouts: `**DICA:**`, `**ATENÇÃO:**`, `**NOTA:**`, `**PRATICAR:**`.
- Código em blocos indentados com 4 espaços; tabelas Markdown.
- Limitações do gerador: sem itálico em títulos nem dentro de negrito; sem código dentro de negrito; sem `|` dentro de células; sem acento grave solto (atenção aos template literals fora de blocos de código); sem sequências de escape.
- Cada aula termina com `## Exercícios` e `## Fontes oficiais` (links verificados com curl).
- Todo o código foi executado com o Bun 1.5.0 (antes, com o 1.4.0); o que não foi executado está assinalado. Ao executar a partir de um agente de IA, usa `env -u CLAUDECODE -u AI_AGENT -u CLAUDE_CODE_ENTRYPOINT bun ...`: com essas variáveis o Bun 1.5 muda o formato da saída (blocos XML no bun check, testes que passam escondidos no bun test) e as saídas deixam de ser as que o aluno vê.
- Nenhum exemplo usa pacotes do npm (exceção: o @types/bun, só tipos, de que o bun check precisa no módulo 16). Nunca `node_modules`, `bun.lock`, `.sqlite` nem binários dentro da pasta do curso.
- No máximo 3 agentes de cada vez; tarefas curtas. Os agentes nunca terminam processos por nome ou filtro, só pelo PID que lançaram.
- Os módulos 05 e 06 usam Docker (PostgreSQL, MySQL, Redis, armazenamento compatível com S3): o Docker Desktop tem de estar aberto. No fim remover contentores, volumes e imagens descarregadas (ver `_rascunho/BRIEFING.md`).

## Registo

- **2026-11-22 — criação:** estrutura, gerador, dados da loja e briefing criados.
- **2026-11-22 — módulos 00 a 08 escritos** (um agente por módulo, 3 de cada vez).
- **2026-11-23 — módulos 09 a 11 escritos; projeto final (12), consulta rápida (14), exercícios (13) e gabarito (15) montados; 32 ficheiros Office gerados.**

- **2026-12-28 — revisão para o Bun 1.5.0:** módulos 00, 14 e 16 pelo coordenador; 01 a 04, 05 a 08 e 09 a 12 por três agentes (um por grupo), com os exemplos reexecutados no 1.5.0 e as secções dos módulos 13 e 15 atualizadas. Novo módulo 16 (bun check, bun lint, bun fmt, bun compile, compatibilidade com o Vitest, lista de migração) e exercícios 46 a 49. Exemplos novos: 01/13-import-meta-glob, 02/12-arquivos, 03/13-websocket-pausa, 05/09-sqlite-funcoes-e-hooks, 07/13-diff-catalogo, 07/14-allkeyed-e-clone, 09/11-glob-e-wasm e a pasta 16/exemplos.

## Estado em 2026-12-28: CONCLUÍDO (revisto para a 1.5.0)

Curso completo: módulos 00 a 16 escritos e gerados (17 aulas, Word e PowerPoint). Fonte das novidades: as notas da versão 1.5 (https://bun.com/blog/bun-v1.5), que cobrem tudo desde a 1.4.0, e as páginas novas da documentação (runtime/check, lint, format, compiler/aot, compiler/compatibility, compiler/size).

**O que não foi reexecutado na 1.5.0**
- Tudo o que precisa de Docker (PostgreSQL, MySQL, Redis e S3 nos módulos 05 e 06): atualizado pelas notas e pela documentação e assinalado nas aulas.
- As soluções 2, 3, 4 e 12 (os comportamentos de que dependem foram confirmados nos exemplos).
- Por executar e assinalado: tls dentro de uma FetchSession, websocket.error(err, ws), verbose "curl", increx, psubscribe, jsdom e happy-dom, publish --recursive, migração do Yarn Berry, addons nativos, Linux e macOS.

**Surpresas da 1.5.0 registadas nas aulas**
- A saída comprimida ficou bem maior nos dados repetitivos do curso (gzip 9384 para 12455 bytes), apesar de as notas dizerem «parecida».
- O --trim do bun compile só retirou 9,4 MB no Windows (as notas falam de 19,4 MB no total em Linux). Executável do relatório: 162,6 MB com bun build --compile, 76,5 MB com bun compile.
- O bun lint sem configuração não aplica as regras de bun:test a ficheiros que importam de "vitest".
- No SQLite, um sql.unsafe com vários comandos devolve só o primeiro resultado.
- O packageExtensions é ignorado em dependências de um tarball local.

## Estado em 2026-11-23: CONCLUÍDO (versão 1.4.0)

Curso completo: módulos 00 a 15 escritos e gerados (16 aulas, Word e PowerPoint). Exemplos executados com o Bun 1.4.0 no Windows 11; o que não foi executado está assinalado nas aulas. A pasta `_rascunho/` foi apagada.

**Pontos a rever periodicamente**
- A documentação online anda à frente da versão instalada (na revisão de dezembro de 2026 coincidia com a 1.5.0). As peculiaridades registadas podem estar corrigidas na versão seguinte: reconfirmar ao mudar de versão e registar as diferenças como no módulo 16.
- Os links de `bun.com/docs` respondem 200 mesmo em páginas inexistentes («soft 404»): verificar sempre o título da página. A página `bundler/executables` consta do índice oficial mas devolve 404, por isso as aulas apontam para `bundler`.
- A renderização do Swagger UI no browser não foi testada (só o HTML e o JSON devolvidos).
- O comportamento em Linux e macOS vem da documentação e não foi executado.

**Efeitos laterais no computador do utilizador (para saber)**
- Uma experiência no módulo 01 (um `.tsx` sem tsconfig) fez o Bun instalar o `react` sozinho na cache global `~/.bun`.
- No módulo 09, `--target=bun-windows-arm64` descarregou o runtime ARM64 (75 MB) para `~/.bun/install/cache/bun-windows-aarch64-v1.4.0`. Fica por apagar à decisão do utilizador.
- No módulo 10, um `bun pm cache rm` apagou 1 pacote em cache do `bunx` na pasta TEMP do utilizador (regenerável).
