# Briefing para escrever as aulas do Mini-Curso de Engenharia de Software

Este ficheiro é o guia de quem escreve as aulas (pessoas ou agentes). Lê-o inteiro antes de começar. Lê também o `CLAUDE.md` da raiz do repositório (`C:\temp\Sites\studies\CLAUDE.md`) e a aula do módulo 00 (`00-Introducao/00-Introducao.md`), que é o modelo de estilo e define o projeto Biblioteca.

## O curso

- Pasta: `C:\temp\Sites\studies\software_engineering_studies`. Cada módulo é uma pasta com uma aula em Markdown; o Word e o PowerPoint são gerados por `tools/build_course_artifacts.py` (nunca se editam à mão).
- Âmbito: a engenharia de software inteira, de forma autónoma (o curso não depende dos cursos de Git, Docker ou Solution Architect do repositório; pode remeter para eles numa frase, «para aprofundar»): processo, requisitos, modelação, design, código, testes, manutenção, colaboração, entrega, arquitetura, segurança e operação.
- Público: quem já programa (os cursos de JavaScript, TypeScript e Python do repositório) e quer aprender a construir software em equipa, com qualidade e ao longo do tempo. Não ensines a linguagem: explica as práticas, com código que as mostra.
- Código: **TypeScript executado com o Bun 1.5.0** no Windows 11, sem pacotes npm além do `@types/bun` 1.5.0 (já instalado na raiz do curso; não corras `bun install` nem mexas no `package.json`, no `tsconfig.json` nem no `.prettierignore`: se precisares de mudar alguma coisa, diz no relatório).
- Língua: português europeu, forma «tu», nunca «você». Frases curtas e claras. Termos de Portugal: ficheiro, ecrã, utilizador, equipa, pasta, executar, registo, partilhar, refatorizar e refatorização, implantação (deploy, na primeira vez), padrões de design, história de utilizador, critérios de aceitação, dívida técnica, revisão de código, integração contínua, entrega contínua. Termos sem tradução corrente ficam em inglês com explicação na primeira vez (pull request, branch, merge, commit, pipeline, feature flag, mock, stub, sprint, backlog, code smell) e depois usam-se assim.
- Acordo Ortográfico de 1990 com as formas de Portugal: facto, contacto, receção, ação, ótimo, objeto, arquitetura.

## O fio condutor: a Biblioteca

O sistema de gestão de uma biblioteca municipal atravessa o curso. Os dados estão em `00-Introducao/dados/biblioteca.json` e o módulo partilhado `00-Introducao/exemplos/biblioteca.ts` tem os tipos (`Leitor`, `Livro`, `Exemplar`, `Emprestimo`, `Reserva`, `Pagamento`, `Biblioteca`), as regras (`REGRAS`) e `carregarBiblioteca()`. Importa-o com `import { carregarBiblioteca, REGRAS } from "../../00-Introducao/exemplos/biblioteca.ts";`. Podes definir tipos melhores no teu módulo (é o assunto dos módulos 03, 04 e 06), mas não mudes o ficheiro partilhado.

As regras de negócio (iguais em todo o curso):

| Regra | Valor |
|---|---|
| Prazo de um empréstimo | 14 dias a contar da data do empréstimo |
| Limite de empréstimos ativos | adulto 5, estudante 8, infantil 3 |
| Renovação | no máximo 1, mais 14 dias a contar da data-limite atual; só se o empréstimo não estiver em atraso e não houver reservas para esse livro |
| Multa por dia de atraso | 20 cêntimos (infantil: 10 cêntimos) |
| Multa máxima por empréstimo | 500 cêntimos (5,00 €) |
| Bloqueio | não pode requisitar quem tem multas por pagar de 200 cêntimos ou mais, ou um empréstimo em atraso |
| Reservas | fila por ordem de data; um exemplar devolvido com reservas fica «reservado» 3 dias para o primeiro da fila |

Datas: texto ISO (`"2026-12-15"`), contadas em dias UTC (vê `02-atraso.ts` do módulo 00). A data de hoje entra sempre como parâmetro ou relógio injetado, nunca `new Date()` escondido numa função de negócio. A data de referência dos dados é 2026-12-15. Dinheiro sempre em cêntimos inteiros (`multaCent`, `valorCent`), nunca em números decimais; para mostrar, 140 cêntimos escrevem-se «1,40 €».

Factos dos dados em 2026-12-15 (confere com os teus exemplos):

| Empréstimo | Leitor | Situação |
|---|---|---|
| P02 | 2 Bruno Costa (estudante) | devolvido com 7 dias de atraso: multa de 140, paga (pagamento G01) |
| P04 | 5 Eva Rodrigues (estudante) | ativo, renovado 1 vez, data-limite 2026-12-08: 7 dias de atraso, 140 cêntimos até hoje; está bloqueada |
| P05 | 3 Carla Mendes (adulto) | devolvido com 3 dias de atraso: multa de 60 por pagar |
| P08 | 7 Gabriela Lopes (adulto) | devolvido com 47 dias de atraso: 940 cêntimos, limitados a 500, por pagar; está bloqueada |
| P06 | 6 Filipe Sousa | ativo, data-limite hoje: ainda não está em atraso |
| P07, P09, P10 | 2, 1, 8 | ativos e dentro do prazo |

O leitor 4 (Diogo Martins, infantil) não tem email (`null`). O exemplar E07 está em reparação. Há reservas para L03 (R01 de Carla e R03 de Ana) e para L05 (R02 de Eva).

## Módulos

| Pasta | Título | Exercícios |
|---|---|---|
| 00-Introducao | Introdução, ferramentas e o projeto Biblioteca | 1 a 4 |
| 01-Processos-e-Equipas | Processos, ciclos de vida e equipas | 5 a 8 |
| 02-Requisitos | Requisitos e histórias de utilizador | 9 a 12 |
| 03-Modelacao-do-Dominio | Modelação e design do domínio | 13 a 16 |
| 04-Principios-de-Design | Princípios de design | 17 a 20 |
| 05-Padroes-de-Design | Padrões de design | 21 a 24 |
| 06-Codigo-Limpo | Código limpo e tratamento de erros | 25 a 28 |
| 07-Testes-Automaticos | Testes automáticos | 29 a 32 |
| 08-TDD-e-Estrategias-de-Teste | TDD e estratégias de teste | 33 a 36 |
| 09-Refatorizacao-e-Divida-Tecnica | Refatorização, código legado e dívida técnica | 37 a 40 |
| 10-Versoes-e-Colaboracao | Controlo de versões e colaboração | 41 a 44 |
| 11-Integracao-e-Entrega-Continuas | Integração e entrega contínuas | 45 a 48 |
| 12-Arquitetura-de-Software | Arquitetura de software | 49 a 52 |
| 13-Seguranca-Fiabilidade-e-Operacao | Segurança, fiabilidade e operação | 53 a 56 |
| 14-Projeto-Final | Projeto final: a Biblioteca | 57 a 60 |
| 15-Exercicios-Praticos | Exercícios (montado a partir dos blocos) | |
| 16-Cheat-Sheet | Consulta rápida | |
| 17-Gabarito | Soluções (montado a partir dos blocos) | |

O nome do ficheiro da aula é o da pasta com `.md` (por exemplo `07-Testes-Automaticos/07-Testes-Automaticos.md`). O módulo NN tem os exercícios 4·NN + 1 a 4·NN + 4.

## O que cada módulo cobre

Respeita as fronteiras: não ensines a fundo o que pertence a outro módulo (basta uma frase e «vês no módulo NN»).

- **01** o que é um processo; cascata (o artigo de Royce, 1970, e o que ele dizia de facto), modelo em V, espiral (Boehm), iterativo e incremental; o Manifesto Ágil (2001: os 4 valores e os 12 princípios, em paráfrase); Scrum segundo o Scrum Guide de 2020 (3 responsabilidades, 5 eventos, 3 artefactos e os compromissos); Kanban (limites de trabalho em curso, fluxo, lei de Little); XP e as suas práticas; Lean; tamanho e comunicação das equipas (lei de Brooks, 1975); estimativas (pontos de história, planning poker, velocidade, cone da incerteza, #NoEstimates) e métricas de fluxo (lead time, cycle time, throughput). Código: um script que calcula a velocidade, o cycle time e a lei de Little a partir de uma lista de tarefas da Biblioteca.
- **02** partes interessadas; técnicas de levantamento (entrevistas, workshops, observação, protótipos); requisitos funcionais e não funcionais (mensuráveis); histórias de utilizador (formato «Como... quero... para...», INVEST), critérios de aceitação em Dado/Quando/Então (Gherkin), casos de uso; priorização (MoSCoW, Kano em uma frase); especificação e rastreabilidade (ISO/IEC/IEEE 29148 em uma frase); gerir alterações. Código: critérios de aceitação da renovação transformados em testes do bun test (especificação executável).
- **03** para que servem os modelos; UML essencial (casos de uso, classes, sequência, estados), escrito em texto num bloco de código (por exemplo em Mermaid), porque o gerador não desenha diagramas; modelação do domínio da Biblioteca; Domain-Driven Design essencial (Evans, 2003: linguagem ubíqua, entidades, objetos de valor, agregados e invariantes, contextos delimitados); modelar com os tipos do TypeScript (uniões discriminadas para o estado de um empréstimo, tipos de marca para identificadores, «tornar impossíveis os estados ilegais»); a máquina de estados do exemplar. Mostra pelo menos um erro real do bun check que o tipo apanhou.
- **04** abstração, modularidade e encapsulamento; ocultação de informação (Parnas, 1972); coesão e acoplamento; SOLID com um exemplo antes e depois para cada letra; DRY, KISS e YAGNI; composição em vez de herança; lei de Deméter; separação de responsabilidades; injeção de dependências (o relógio e o repositório injetados) e interfaces do TypeScript.
- **05** o que é um padrão (o livro do Gang of Four, 1994: 23 padrões em 3 famílias); Strategy (a multa por tipo de leitor), Observer (avisar o leitor quando a reserva fica disponível), Factory, Adapter (um catálogo externo com outro formato), Decorator (registo e cache), Repository (Fowler, 2002); o Singleton e porque é muitas vezes um antipadrão; padrões mais leves com funções em TypeScript; quando não usar um padrão.
- **06** nomes, funções pequenas e com um só nível de abstração, efeitos secundários, comentários úteis e inúteis; formatação (bun fmt) e linter (bun lint); tratamento de erros: exceções, valores de erro (um tipo Resultado com união discriminada), validar nas fronteiras; null e undefined com o modo estrito; imutabilidade (readonly, as const); números e dinheiro (0.1 + 0.2, cêntimos inteiros); datas e fusos horários (o problema de new Date com texto sem hora).
- **07** porque testar; níveis (unidade, integração, sistema, aceitação); a pirâmide dos testes (Cohn); o bun test (describe, test, expect, os matchers principais, beforeEach e afterEach, test.each); o padrão Preparar, Agir, Verificar; bons nomes de testes; duplos de teste (dummy, stub, spy, mock, fake, segundo Meszaros) com mock e spyOn do bun:test; controlar o tempo (setSystemTime do bun:test ou um relógio injetado); cobertura com bun test --coverage e os seus limites. Snapshots só em texto (escrevem ficheiros; se os experimentares, fá-lo na tua pasta de trabalho).
- **08** TDD (Beck, 2002): vermelho, verde, refatorizar, numa sessão passo a passo (a regra do bloqueio por multas), com as saídas reais de cada passo, incluindo o teste a falhar (mostra-o na aula mas não o deixes a falhar em exemplos/); passos pequenos e triangulação; BDD; testes de integração com bun:sqlite em memória; testes de contrato e testes de ponta a ponta (conceito); testes baseados em propriedades (gerador aleatório com semente, sem bibliotecas); testes de mutação (conceito, Stryker numa frase); testes instáveis (flaky) e como os evitar; medir desempenho (performance.now ou Bun.nanoseconds).
- **09** o que é refatorizar (Fowler, 1999 e 2018); code smells (função longa, duplicação, obsessão por primitivos, lista longa de parâmetros, condicionais repetidas); refatorizações (extrair função, renomear, introduzir objeto parâmetro, substituir condicional por polimorfismo, mover função), passo a passo com os testes a passar; código legado (Feathers, 2004: código sem testes; testes de caracterização; pontos de costura); dívida técnica (Cunningham, 1992; o quadrante de Fowler); a regra do escuteiro; tipos de manutenção (corretiva, adaptativa, perfectiva, preventiva) e as leis de Lehman em uma frase; complexidade ciclomática (McCabe, 1976) medida num exemplo.
- **10** Git essencial (commit, branch, merge, rebase, conflitos) num repositório de treino; fluxos de trabalho (GitFlow, GitHub Flow, trunk-based); mensagens de commit (Conventional Commits 1.0.0); pull requests e revisão de código (o que procurar, como comentar, tamanho das alterações); programação a pares e em grupo; versionamento semântico (SemVer 2.0.0) e changelog; dependências (intervalos de versões, ficheiros de bloqueio como o bun.lock, auditoria de vulnerabilidades se o Bun 1.5 a tiver: confirma); ganchos do Git com bun lint --staged e bun fmt --staged; documentação (README, docs como código).
- **11** integração contínua (Fowler, 2006); o pipeline (instalar, verificar tipos, lint, formato, testes, construir); um workflow do GitHub Actions com o oven-sh/setup-bun (mostrado, não executado; confirma as versões das actions nas páginas delas); os mesmos passos executados localmente por um script em TypeScript; entrega contínua e implantação contínua; estratégias de implantação (blue-green, canary, rolling) e feature flags (implementadas em TypeScript); as métricas DORA; ambientes e configuração (The Twelve-Factor App); infraestrutura como código e contentores (um Dockerfile com a imagem oven/bun, mostrado e não executado). O DevOps como cultura.
- **12** o que é arquitetura (ISO/IEC/IEEE 42010 em uma frase); atributos de qualidade (ISO/IEC 25010, na versão de 2023: confirma as características); estilos: camadas, hexagonal (portas e adaptadores, Cockburn), arquitetura limpa, monólito modular e microsserviços, orientada a eventos; a lei de Conway (1968); o modelo C4; registos de decisões de arquitetura (ADR, Nygard, 2011); APIs e contratos (REST, OpenAPI, versões); compromissos e o teorema CAP em uma frase. Código: a Biblioteca em hexagonal, com um adaptador HTTP com Bun.serve e um repositório em memória.
- **13** segurança desde o desenho; o OWASP Top 10 (confirma a edição atual no site); injeção de SQL com bun:sqlite (a versão vulnerável e a parametrizada, executadas); validação de entrada e escape de saída; passwords com Bun.password (argon2id); segredos em variáveis de ambiente, nunca no repositório; a cadeia de fornecimento de dependências; modelação de ameaças (STRIDE); fiabilidade: timeouts, novas tentativas com espera exponencial, idempotência; observabilidade: registos estruturados, métricas e traces (OpenTelemetry em uma frase); SLI, SLO e orçamento de erro (o livro de SRE da Google); incidentes e post-mortems sem culpa; desempenho: medir antes de otimizar.
- **14** projeto final: a Biblioteca de ponta a ponta em `14-Projeto-Final/biblioteca/` (pastas `src/` e `testes/`, sem `.md` lá dentro): histórias e critérios de aceitação, dois ou três ADR (escritos na aula), modelo do domínio, arquitetura hexagonal, regras com TDD, API HTTP com Bun.serve (listar livros e disponibilidade, requisitar, devolver, renovar, reservar, consultar multas), repositório em memória e repositório bun:sqlite em memória atrás da mesma porta, registos estruturados, script de verificação local (check, lint, fmt, testes) e uma lista de verificação para a revisão. Os quatro exercícios do 14 são extensões do projeto.

## Casos reais

Cada aula pode ter uma caixa `### Caso real: nome (ano)` com um acontecimento conhecido que ilustra o tema, em 6 a 10 linhas: o que aconteceu, a causa técnica e a lição para a prática. Os factos (datas, números, causas) têm de estar confirmados na Wikipédia ou num relatório oficial que abriste. Sugestões, uma por módulo, para não haver repetições: 01 FBI Virtual Case File (2000 a 2005); 02 Mars Climate Orbiter (1999); 03 Therac-25 (1985 a 1987); 06 Ariane 5, voo 501 (1996); 08 Heartbleed (2014); 09 o problema do ano 2000; 10 left-pad (2016); 11 Knight Capital (2012); 13 Log4Shell (2021) ou a falha da CrowdStrike (19 de julho de 2024). Se usares outro caso, diz no relatório.

## Estrutura de cada aula (150 a 230 linhas)

1. `# NN Título` e um parágrafo de abertura: o que vais aprender, o que precisas dos módulos anteriores e onde estão os exemplos (pasta `exemplos/`).
2. Entre 6 e 9 secções `## ...` com os conceitos, por ordem. Nos conceitos com código: a ideia em palavras, o código, a saída real, a explicação. Nos conceitos sem código (processo, requisitos, colaboração): exemplos concretos da Biblioteca, tabelas de comparação e um mini-caso.
3. Pelo menos dois exemplos executados por aula, também nos módulos 01, 02, 10 e 12.
4. `## Resumo`: tabela do módulo (conceito ou prática, para que serve, exemplo curto sem `|`).
5. `## Erros comuns`: tabela com o erro ou antipadrão, porque acontece e como corrigir.
6. `## Exercícios`: uma linha **PRATICAR:** com os números dos exercícios do módulo (estão no módulo 15; soluções no 17).
7. `## Fontes e leituras`: lista de links verificados. Este título é obrigatório e tem de ser o último.

Callouts disponíveis: `**DICA:**`, `**ATENÇÃO:**`, `**NOTA:**`, `**PRATICAR:**` no início do parágrafo.

Autores e livros: dá o autor, o título e o ano (Brooks, The Mythical Man-Month, 1975). Não copies texto de livros com direitos de autor (Clean Code, Refactoring, Design Patterns e outros): explica por palavras tuas. Citações curtas (até 25 palavras, em tradução tua e entre «») só de páginas que abriste, como o Manifesto Ágil, o Scrum Guide ou um artigo publicado na web pelo próprio autor, com o link nas fontes.

## Código e saídas

- Código em blocos indentados com 4 espaços. Sem crases triplas. Linhas com 80 caracteres no máximo (é o que o bun fmt produz).
- Depois do código, um parágrafo curto (por exemplo «Executa com bun run 05-Padroes-de-Design/exemplos/01-strategy.ts e vês:») e a saída noutro bloco indentado. A saída é **copiada da execução real**, nunca escrita à mão. Nenhum caminho absoluto nem nome de utilizador nas saídas.
- Os comandos correm a partir da pasta do curso (`C:\temp\Sites\studies\software_engineering_studies`), por isso os caminhos nos comandos e nas saídas começam pela pasta do módulo.
- Identificadores do domínio em português, sem acentos e em camelCase (`leitor`, `emprestimo`, `multaCent`, `calcularMulta`); textos e comentários com acentos.
- Código inline entre acentos graves só em parágrafos e listas. Tudo o que tiver um `*` vai entre acentos graves.
- Os exemplos que **não passam** (um erro de tipos, um teste vermelho do TDD, um aviso do linter) não ficam em `exemplos/`: corre-os na tua pasta de trabalho, copia a saída e mostra na aula só o código mínimo e a saída.
- Cada afirmação sobre uma API ou opção do Bun (bun test, bun:sqlite, Bun.serve, Bun.password, bun check, bun lint, bun fmt) tem de ter sido executada por ti. Se algo indicado neste briefing não existir no Bun 1.5.0, não o uses e diz isso no relatório.

## A pasta exemplos de cada módulo

- Cada módulo de aula tem `NN-Pasta/exemplos/` com ficheiros `.ts` numerados dentro do módulo: `01-velocidade.ts`, `02-renovacao.ts`, e os testes ao lado, `02-renovacao.test.ts`. Cada ficheiro começa com dois comentários: `// Módulo NN · Exemplo 01: título` e `// Executar: bun run NN-Pasta/exemplos/01-nome.ts` (ou `bun test NN-Pasta/exemplos/02-nome.test.ts`).
- Todos os ficheiros de `exemplos/` passam em `bun check --no-follow-imports <os teus ficheiros>`, `bun lint <a tua pasta>`, `bun fmt --check <a tua pasta>` e `bun test <a tua pasta>`. Usa `bun fmt <a tua pasta>` para formatar, só nas tuas pastas.
- Nenhum ficheiro `.md` dentro de `exemplos/` ou de `biblioteca/` (o gerador apanhava-o).
- Os exemplos não escrevem ficheiros dentro do curso: bun:sqlite só com `":memory:"`; ficheiros temporários em `os.tmpdir()` e apagados no fim do exemplo.
- Servidores: um exemplo com Bun.serve arranca o servidor com `port: 0` (porta livre escolhida pelo sistema, que não mostras na saída), faz os pedidos com fetch, mostra as respostas e termina com `server.stop()`. Assim nenhum processo fica a correr. Se precisares de uma porta fixa, usa só o intervalo 4600 a 4699 e termina o processo só pelo PID que lançaste, nunca por nome ou filtro.

## Executar o Bun

Usa sempre, a partir da pasta do curso:

    env -u CLAUDECODE -u AI_AGENT -u CLAUDE_CODE_ENTRYPOINT -u AGENT -u REPL_ID bun ...

Com essas variáveis definidas, o Bun 1.5 muda o formato da saída (blocos parecidos com XML no bun check e testes que passam escondidos no bun test), e as saídas deixariam de ser as que o leitor vê.

- Git (módulos 10 e 11): só em repositórios de treino criados na tua pasta de trabalho, com `git config user.name "Ana Silva"` e `git config user.email "ana.silva@exemplo.pt"` locais. Nunca mostres o nome nem o email do utilizador desta máquina, e nunca corras comandos Git no repositório do curso.
- Docker: não executes. O Dockerfile do módulo 11 é mostrado e assinalado como não executado.
- GitHub Actions: não há execução real; mostra o YAML, executa os mesmos passos localmente e diz isso na aula.
- Usa `python` com `export PYTHONIOENCODING=utf-8` só se precisares (o Python daqui não abre HTTPS: descarrega com curl e lê o ficheiro).

## Limitações do gerador (obrigatório)

- Nenhum carácter `|` dentro de células de tabela (parte a célula): nada de tipos união (`"a" | "b"`) nem de operadores `||` em tabelas; escreve-os em texto corrido ou em blocos de código.
- Sem itálico em títulos nem dentro de negrito; sem acento grave (código) dentro de negrito; sem três acentos graves; sem acentos graves soltos.
- Tabelas Markdown simples, com o mesmo número de células em todas as linhas; nas células podes usar código inline entre acentos graves, mas não negrito.
- Nos URLs dos links, nada de parênteses: escreve `(` como `%28` e `)` como `%29` (o gerador corta o link no primeiro `)`).
- Nenhum carácter de controlo.
- Verificação: `python software_engineering_studies/tools/apoio/lint.py software_engineering_studies` (a partir de `C:\temp\Sites\studies`) tem de dar «problemas: 0» nas tuas aulas.

## Exercícios e soluções (blocos)

Cada módulo tem dois ficheiros em `tools/exercicios/`: `ex_NN.md` e `sol_NN.md`. Não escrevas nos módulos 15 e 17: o coordenador monta-os com `python tools/montar_exercicios.py`.

Formato de `ex_NN.md` (quatro exercícios, numeração da tabela acima, do mais fácil ao mais difícil):

    ### Exercício 21 · Título curto

    **Nível:** Iniciante

    Enunciado com tudo o que é preciso: o que recebe, o que tem de fazer e o resultado esperado (quando faz sentido, um exemplo de saída num bloco indentado).

Níveis: Iniciante, Intermédio, Avançado (pelo menos um de cada por módulo). Nos módulos 04 a 14, pelo menos um exercício pede código com testes. Nos módulos 01, 02, 03, 10 e 12 podem existir exercícios sem código (escrever histórias, um ADR, um diagrama em texto, uma mensagem de commit). Formato de `sol_NN.md`:

    ### Exercício 21

    Explicação curta da ideia, o código completo num bloco indentado e a saída real noutro bloco (ou a resposta-modelo, nos exercícios sem código).

    **Critérios:** o que tem de estar certo para considerar o exercício resolvido.

Todo o código das soluções é executado por ti na tua pasta de trabalho (copia para lá o `package.json`, o `tsconfig.json` e a pasta `node_modules` da raiz do curso, ou importa a partir da raiz) e passa no bun check, no bun lint e, quando tem testes, no bun test.

## Fontes e links

A extensão do Chrome está desativada: usa `curl -sL -A "Mozilla/5.0" -o <ficheiro> -w "%{http_code}" <url>` e confirma o `<title>`. Só links que confirmaste (título certo, não só o código 200). Ao gravar listas de URLs com Python, usa `newline="\n"` (o `\r` faz o curl falhar).

Funcionam a partir desta rede (testados): bun.com/docs (por exemplo `https://bun.com/docs/test` e `https://bun.com/docs/test/mocks`), agilemanifesto.org (`https://agilemanifesto.org/iso/ptpt/manifesto.html`, `https://agilemanifesto.org/principles.html`), scrumguides.org, kanban.university, agilealliance.org, martinfowler.com, refactoring.com, refactoring.guru, computer.org (SWEBOK), owasp.org e cheatsheetseries.owasp.org, conventionalcommits.org, semver.org, git-scm.com/book, dora.dev, 12factor.net, c4model.com, adr.github.io, cognitect.com (o artigo de Nygard), alistair.cockburn.us, melconway.com, iso25000.com, sre.google, opentelemetry.io, docs.github.com, github.com, hub.docker.com, cucumber.io, typescriptlang.org, stryker-mutator.io, pt.wikipedia.org e en.wikipedia.org.

Não funcionam: scrum.org e acm.org (Cloudflare). Estavam em baixo no teste: `https://keepachangelog.com/pt-PT/1.1.0/` (404; experimenta `https://keepachangelog.com/pt-BR/1.1.0/` ou a versão inglesa) e `https://google.github.io/eng-practices/review/` (503; volta a tentar).

## Regras de trabalho

- Não geres os .docx/.pptx (o coordenador gera tudo no fim) e não toques em módulos que não são teus, nem noutros cursos. Não faças commits.
- Ficheiros temporários só na tua pasta de trabalho (indicada no pedido); apaga-a no fim. Não deixes `__pycache__`, `node_modules` nem `bun.lock` em pastas do curso que não sejam a raiz.
- Relatório final curto (até 30 linhas): o que escreveste (aulas, número de linhas, exemplos e testes), o que não conseguiste executar ou confirmar, as APIs do briefing que não existiam e as decisões que o coordenador deve rever.
