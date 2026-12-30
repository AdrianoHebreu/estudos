# Estado do projeto — Mini-Curso de Engenharia de Software

**Ler este ficheiro primeiro ao retomar o trabalho.**

## Resumo

- Pasta: `C:\temp\Sites\studies\software_engineering_studies`. Pedido do utilizador (2026-12-30): «Agora na pasta C:\temp\Sites\studies\software_engineering_studies faça um curso de engenharia de software». Escolhas do utilizador: curso completo (15 aulas), exemplos em TypeScript com o Bun, cobrir tudo de novo (o curso é autónomo, incluindo arquitetura, DevOps, segurança e Git, com uma frase a apontar para os outros cursos «para aprofundar»), 3 agentes, commit e push no fim.
- Modelo seguido: `rust_studies` e `history_of_ancient_rome_studies` (aula `.md` + `.docx` + `.pptx` por módulo; gerador copiado de `rust_studies/tools` e adaptado; exercícios em blocos montados por script).
- Versão: Bun 1.5.0 (`bun test v1.5.0 (9749a871a)`), `@types/bun` 1.5.0, Windows 11.
- Público: quem já programa (de preferência em JavaScript ou TypeScript) e quer as práticas de uma equipa profissional. O curso não ensina TypeScript.
- Fio condutor: a Biblioteca municipal, em `00-Introducao/dados/biblioteca.json` e `00-Introducao/exemplos/biblioteca.ts` (tipos, `REGRAS`, `carregarBiblioteca`).

## Módulos

00 Introdução, ferramentas e o projeto Biblioteca · 01 Processos, ciclos de vida e equipas · 02 Requisitos e histórias de utilizador · 03 Modelação e design do domínio · 04 Princípios de design · 05 Padrões de design · 06 Código limpo e tratamento de erros · 07 Testes automáticos · 08 TDD e estratégias de teste · 09 Refatorização, código legado e dívida técnica · 10 Controlo de versões e colaboração · 11 Integração e entrega contínuas · 12 Arquitetura de software · 13 Segurança, fiabilidade e operação · 14 Projeto final (a Biblioteca em `14-Projeto-Final/biblioteca/`, com `src/`, `testes/` e `verificar.ts`) · 15 Exercícios · 16 Consulta rápida · 17 Soluções

Numeração dos exercícios: o módulo NN (00 a 14) tem os exercícios 4·NN+1 a 4·NN+4 (00 = 1–4, 01 = 5–8, ..., 14 = 57–60). As soluções contam que o leitor trabalha em `treino/exNN/`, dois níveis abaixo da pasta do curso (importam com `../../00-Introducao/...`); o `.gitignore` do curso ignora `treino/`.

## Como gerar e verificar

    export PYTHONIOENCODING=utf-8
    bun install                                       # uma vez; cria node_modules (ignorado pelo Git)
    bun run verificar                                 # check, lint, fmt --check e test: 92 ficheiros, 223 testes
    python tools/montar_exercicios.py                 # monta 15 e 17 a partir de tools/exercicios
    python tools/build_course_artifacts.py            # tudo (18 aulas, 36 ficheiros Office)
    python tools/build_course_artifacts.py --only 04,05
    python tools/apoio/lint.py software_engineering_studies   # a partir de C:\temp\Sites\studies; tem de dar «problemas: 0»

Depois: apagar `tools/__pycache__` e a pasta `node_modules`. Executar o Bun a partir de um agente como `env -u CLAUDECODE -u AI_AGENT -u CLAUDE_CODE_ENTRYPOINT -u AGENT -u REPL_ID bun ...` (sem isso, o Bun 1.5 muda a saída para o formato destinado a agentes). Nos exemplos de um só módulo: `bun check --no-follow-imports <ficheiros>`, `bun lint <pasta>`, `bun fmt --check <pasta>`, `bun test <pasta>`.

## Ficheiros da raiz do curso

- `package.json`: só a devDependency `@types/bun` 1.5.0 e o script `verificar` (com `--no-script` em check, lint e fmt).
- `tsconfig.json`: modo estrito, `noUncheckedIndexedAccess`, `noImplicitOverride`, `allowImportingTsExtensions`, `types: ["bun"]`, exclui `tools`.
- `.prettierignore`: `*.md` e `tools/` (o bun fmt não pode mexer nas aulas, o gerador depende do formato delas).
- `.gitignore`: `treino/`, `node_modules/`, `*.tsbuildinfo`. O `bun.lock` fica no repositório de propósito (o módulo 10 ensina a fazer commit dele).
- `.gitattributes`: `*.ts`, `*.json` e `*.lock` com `eol=lf`. O repositório usa `core.autocrlf=true`, e um ficheiro com CRLF falha no `bun fmt --check` («1 file needs formatting»); sem isto, o `bun run verificar` falhava numa cópia nova no Windows.

## Regras de conteúdo

As regras completas estão em `tools/BRIEFING-AULAS.md` (fronteiras de cada módulo, estrutura da aula, regras da Biblioteca, código e saídas, limitações do gerador, formato dos blocos de exercícios, sites que funcionam e que não funcionam). O essencial:

- Português europeu, forma «tu». Callouts `**DICA:**`, `**ATENÇÃO:**`, `**NOTA:**`, `**PRATICAR:**`. Cada aula acaba em `## Fontes e leituras`.
- Código em blocos indentados com 4 espaços, em 80 colunas; saídas e erros copiados de execuções reais. Os exemplos que falham de propósito correm só numa pasta de trabalho fora do curso.
- Sem `|` em células de tabela (nada de tipos união nem `||` em tabelas), sem crases triplas, sem itálico em títulos. URLs com `%28`, `%29` e `%2A`.
- Dinheiro em cêntimos inteiros; datas em texto ISO contadas em dias UTC; a data de hoje entra como parâmetro ou por um relógio injetado.
- bun:sqlite só com `":memory:"`; servidores com `port: 0` e `server.stop()` no mesmo script; nunca matar processos por nome.
- Git só em repositórios de treino com «Ana Silva» / `ana.silva@exemplo.pt` configurados localmente; Docker e GitHub Actions mostrados e não executados.
- Termo usado para test double: «duplo de teste» (não «doble» nem «dobro»).

## Verificações feitas (2026-12-30)

- `bun run verificar` na raiz do curso: 92 ficheiros sem erros de tipos, sem problemas de lint, 95 ficheiros formatados, 223 testes a passar (306 expect).
- Cópia limpa (git checkout-index dos ficheiros do curso para uma pasta temporária): `bun install --frozen-lockfile`, `bun run verificar` com 223 testes a passar e `bun run 14-Projeto-Final/biblioteca/verificar.ts` todo verde.
- `lint.py`: 0 problemas. Sem «você», sem caracteres de controlo, sem `.md` dentro de `exemplos/` ou `biblioteca/`.
- Links: 9 (00) + 61 (01 a 05) + 64 (06 a 10) + 46 (11 a 14) + 12 (16) + 4 (15), todos com estado 200 e título certo, verificados por curl. O relatório de Cunningham em c2.com não tem `<title>` (o H1 é «The WyCash Portfolio Management System»).
- Office: 18 aulas e 36 ficheiros, 390 hiperligações, sem restos de Markdown fora do código, «A seguir» certo em todos e «Mini-Curso concluído» no 17.
- Factos conferidos pelo coordenador, além dos agentes: Therac-25 («up to 250 times higher than normal»), OpenAPI 3.2.1 (10 de setembro de 2026), grupos DORA (dora.dev), anotações do bun check no GitHub Actions, lista embutida de `trustedDependencies` do Bun, custos do ano 2000 (mais de 300 mil milhões de dólares, memória entre 10 e mais de 100 dólares por kilobyte em 1975), as quatro categorias da ISO/IEC 14764.

## Decisões e correções da revisão

- Aula 04: o DRY diz que o prazo e a renovação são regras diferentes, mas `REGRAS` só tem `prazoDias`; a aula diz agora que a renovação deve ganhar uma constante própria no dia em que mudar.
- Aula 11: «continuous deployment, em inglês»; a I03 e a I07 são as implantações falhadas (20 %).
- Aula 13: o Bun tem uma lista embutida de pacotes populares que podem correr scripts de instalação; `trustedDependencies` substitui-a.
- Aula 07 e seguintes: «doble» passou a «duplo».
- Consulta rápida: a lei de Little em função do cycle time; os tipos de manutenção alinhados com a ISO/IEC 14764 e com a aula 09; tabelas do OWASP Top 10:2025, da ISO/IEC 25010:2023 e das métricas DORA.
- Exercícios 3 e 4 passaram para `treino/ex03/` e `treino/ex04/`, como os outros, e foram executados de novo.
- O módulo 14 acrescenta duas regras ao domínio: só o primeiro da fila levanta um exemplar guardado, e os ids vêm de um contador `proximoId` que nunca repete. O exercício 60 muda o construtor do serviço e a solução atualiza os testes antigos.
- As «multas por pagar» contam só empréstimos devolvidos; um empréstimo ativo em atraso bloqueia por estar em atraso (Eva, P04).

## Não executado ou não confirmado

- O workflow do GitHub Actions (actions/checkout v7.0.1, oven-sh/setup-bun v2.2.0) e o Dockerfile (oven/bun:1.5.0-slim) não foram executados.
- iso.org, standards.ieee.org, a SEC e a ESA bloqueiam o curl: a ISO/IEC 29148, o caso Knight Capital e o Ariane 5 apoiam-se na Wikipédia; a ISO/IEC 25010:2023 em iso25000.com e quality.arc42.org.
- Os diagramas Mermaid estão em texto e não passaram por um parser do Mermaid.
- O `bun audit` com vulnerabilidades usa um projeto de treino com um `bun.lock` escrito à mão (minimist 1.2.5); na pasta do curso dá «No vulnerabilities found (checked 4 packages)».
- Falta revisão por um profissional ou professor de engenharia de software.

## Custo

Três agentes em paralelo: A (01 a 05) cerca de 151 mil tokens e 6,8 h; B (06 a 10) cerca de 314 mil tokens e 7,2 h; C (11 a 14) cerca de 303 mil tokens e 7,2 h. Com a coordenação (módulo 00, consulta rápida, revisão de todas as aulas, montagem e geração), o total ficou perto de 1,1 milhões de tokens, dentro da estimativa de 1,0 a 1,4 milhões.
