# 10 Versões e colaboração

Software faz-se em equipa, e a equipa precisa de guardar cada versão do código, trabalhar em paralelo sem se atropelar, rever o trabalho uns dos outros e dizer a quem usa o código o que mudou. Nesta aula usas o Git num repositório de treino (commits, ramos, fusões, conflitos e rebase), comparas fluxos de trabalho, escreves mensagens de commit que uma ferramenta consegue ler, revês código, versionas com SemVer, controlas dependências com o bun.lock e o bun audit e pões o bun lint e o bun fmt a correr antes de cada commit. Precisas do Git instalado. Os exemplos estão na pasta `exemplos/` deste módulo.

## Git essencial num repositório de treino

O Git foi criado por Linus Torvalds em 2005, para o desenvolvimento do núcleo Linux. Um repositório guarda a história como uma sequência de commits, e cada commit é uma fotografia de todos os ficheiros, com autor, data, mensagem e o commit anterior. Entre a pasta de trabalho e a história fica a área de preparação (staging): o `git add` escolhe o que entra no próximo commit.

**ATENÇÃO:** treina numa pasta nova, fora de qualquer projeto teu, e configura o autor só nesse repositório, sem `--global`. Os exemplos desta aula usam uma pessoa fictícia, a Ana Silva.

    $ git init -q -b main
    $ git config user.name "Ana Silva"
    $ git config user.email "ana.silva@exemplo.pt"
    $ git add regras.ts
    $ git commit -m "feat: regras iniciais da biblioteca"
    [main (root-commit) a82d481] feat: regras iniciais da biblioteca
     1 file changed, 4 insertions(+)
     create mode 100644 regras.ts

O `a82d481` é o início do identificador do commit, calculado a partir do conteúdo: no teu computador será outro.

## Ramos, fusões e conflitos

Um ramo (branch) é um nome que aponta para um commit e avança com os commits novos. A Ana abre um ramo para a multa infantil, enquanto no `main` alguém acrescenta o teto da multa, na mesma linha do mesmo ficheiro:

    $ git switch -c multa-infantil
    Switched to a new branch 'multa-infantil'
    $ git commit -am "feat(multas): multa reduzida para leitores infantis"
    [multa-infantil 65612b1] feat(multas): multa reduzida para leitores infantis
     1 file changed, 1 insertion(+), 1 deletion(-)
    $ git switch main
    Switched to branch 'main'
    $ git commit -am "fix(multas): limitar a multa a 5 euros"
    [main 551279a] fix(multas): limitar a multa a 5 euros
     1 file changed, 1 insertion(+)
    $ git merge multa-infantil
    Auto-merging regras.ts
    CONFLICT (content): Merge conflict in regras.ts
    Automatic merge failed; fix conflicts and then commit the result.

O Git não escolhe entre duas alterações à mesma linha: marca as duas versões no ficheiro e espera por uma pessoa. O `regras.ts` fica assim:

    export const REGRAS = {
      prazoDias: 14,
    <<<<<<< HEAD
      multaPorDiaCent: 20,
      multaMaximaCent: 500,
    =======
      multaPorDiaCent: { adulto: 20, estudante: 20, infantil: 10 },
    >>>>>>> multa-infantil
    };

Resolver é escrever a versão que junta as duas intenções (a tabela por tipo e o teto), apagar as marcas, correr os testes e terminar a fusão com `git add regras.ts` e `git commit --no-edit`. O `git log --oneline --graph` mostra os dois caminhos e o commit de fusão:

    *   f966746 Merge branch 'multa-infantil'
    |\
    | * 65612b1 feat(multas): multa reduzida para leitores infantis
    * | 551279a fix(multas): limitar a multa a 5 euros
    |/
    * a82d481 feat: regras iniciais da biblioteca

## Rebase: reescrever a história local

O rebase pega nos commits de um ramo e volta a aplicá-los por cima de outro, como se o trabalho tivesse começado ali. Com o ramo `reservas` criado antes do commit do README no `main`:

    $ git switch reservas
    Switched to branch 'reservas'
    $ git rebase main
    Successfully rebased and updated refs/heads/reservas.
    $ git switch main
    Switched to branch 'main'
    $ git merge --ff-only reservas
    Updating 62ee038..44af7f7
    Fast-forward

Cortei a linha de progresso do rebase e as dos ficheiros. Repara que o commit das reservas se chamava `aa35e9d` antes do rebase e passou a `44af7f7`: é um commit novo, com o mesmo conteúdo e outro pai. Por isso a regra de ouro é não fazer rebase de commits que já partilhaste, porque quem os tem fica com uma história diferente da tua. Num ramo só teu, o rebase dá uma história linear e o `--ff-only` recusa a fusão se ela não puder ser um simples avanço.

## Fluxos de trabalho

| Fluxo | Como funciona | Quando serve |
|---|---|---|
| GitFlow (Vincent Driessen, 2010) | Ramos `develop`, de funcionalidade, de versão e de correção urgente, além do `main` | Software com várias versões em uso ao mesmo tempo |
| GitHub Flow (Scott Chacon, 2011) | O `main` está sempre pronto a publicar; cada trabalho num ramo curto, com pull request e revisão | Aplicações web com entrega contínua |
| Trunk-based | Todos integram num só ramo principal, com ramos de poucas horas e funcionalidades escondidas por flags | Equipas com boa automação de testes (módulo 11) |

Em 2020, o próprio Driessen acrescentou uma nota ao artigo: para equipas que fazem entrega contínua, recomenda um fluxo mais simples, como o GitHub Flow. Quanto mais tempo um ramo vive, maiores os conflitos quando volta.

## Mensagens de commit: Conventional Commits

A especificação Conventional Commits 1.0.0 dá às mensagens uma forma que pessoas e ferramentas leem: `tipo(âmbito opcional): descrição`. Um `fix` corresponde a uma versão PATCH e um `feat` a uma MINOR; um `!` depois do tipo, ou um rodapé `BREAKING CHANGE:`, marca uma quebra de compatibilidade, que pede uma MAJOR. Outros tipos são permitidos (a configuração do commitlint sugere `build`, `chore`, `ci`, `docs`, `style`, `refactor`, `perf` e `test`). O exemplo 01 lê mensagens e calcula a versão seguinte. Executa bun run 10-Versoes-e-Colaboracao/exemplos/01-commits.ts:

    minor    feat(multas): multa reduzida para leitores infantis
    patch    fix(multas): limitar a multa a 5 euros
    nenhuma  docs: acrescentar README
    major    feat(api)!: devolver as multas em cêntimos
    inválida Corrigi a multa
    inválida feat:sem espaço
    1.4.2 com os 3 primeiros: 1.5.0
    1.4.2 com os 4 primeiros: 2.0.0
    1.4.2 só com docs: 1.4.2

Os 12 testes de `01-commits.test.ts` cobrem o rodapé de quebra, as mensagens recusadas e a subida de versão (bun test 10-Versoes-e-Colaboracao/exemplos: 12 pass, 0 fail). Uma boa descrição diz o que muda, no imperativo e em poucas palavras; o porquê vai no corpo da mensagem, depois de uma linha em branco.

## Pull requests e revisão de código

Um pull request pede para juntar um ramo ao principal e abre a conversa sobre ele. O guia de revisão de código da Google, publicado como eng-practices, resume o que procurar: desenho, funcionalidade para quem usa, complexidade a mais, código para necessidades que ainda não existem, testes, nomes, comentários que explicam porquê, documentação e estilo. E dá conselhos sobre a forma:

| Em vez de | Escreve |
|---|---|
| «Isto está mal.» | «Se `dataLimite` vier vazia, o `Date.parse` dá NaN e a multa também. Validamos na fronteira?» |
| «Porque é que fizeste assim?» | «O `find` aqui dá o mesmo resultado e evita o ciclo. Preferes?» |
| Vinte comentários do mesmo nível | Prefixos como «Nit:» para pormenores e «Opcional:» para sugestões |

Comenta o código, nunca a pessoa, explica a razão e elogia o que está bem feito. O tamanho conta: o guia diz que 100 linhas são normalmente um tamanho razoável e 1000 linhas normalmente demasiado. Alterações pequenas reveem-se melhor, entram mais depressa e desfazem-se com menos custo.

## Programar a pares e em grupo

Na programação a pares, duas pessoas trabalham no mesmo computador: uma conduz (escreve o código) e a outra navega (revê cada linha, pensa no passo seguinte e nos casos que faltam), e trocam de papel com frequência. É uma revisão contínua, que também espalha o conhecimento do sistema. Na programação em grupo (mob programming, descrita por Woody Zuill em 2014), a equipa inteira trabalha na mesma coisa, ao mesmo tempo, no mesmo espaço e no mesmo computador.

## Versões semânticas e changelog

O Versionamento Semântico 2.0.0 (SemVer, de Tom Preston-Werner) dá um significado a cada parte de MAJOR.MINOR.PATCH: a MAJOR sobe com mudanças incompatíveis na API, a MINOR com funcionalidades novas compatíveis e a PATCH com correções compatíveis. As versões 0.y.z são de desenvolvimento inicial, em que tudo pode mudar, e um sufixo como `-beta.1` marca uma pré-versão, que vem antes da versão final. O exemplo 02 usa o `Bun.semver` para ver que versões cada intervalo aceita. Executa bun run 10-Versoes-e-Colaboracao/exemplos/02-versoes.ts:

    1.4.2           1.4.2
    ~1.4.2          1.4.2 1.4.9
    ^1.4.2          1.4.2 1.4.9 1.5.0
    >=1.4.2 <2.0.0  1.4.2 1.4.9 1.5.0
    ^0.4.2          (nenhuma)

    ^0.4.2 aceita 0.4.7? true
    ^0.4.2 aceita 0.5.0? false

    como texto: 1.10.0, 1.10.0-beta, 1.10.0-rc.1, 1.2.3, 1.9.0
    como versões: 1.2.3, 1.9.0, 1.10.0-beta, 1.10.0-rc.1, 1.10.0

O til aceita correções, o acento circunflexo aceita também funcionalidades novas, e nenhum aceita a pré-versão 2.0.0-beta.1. Nas versões 0.y.z, o `^` é mais apertado: `^0.4.2` não aceita 0.5.0, porque aí uma MINOR pode partir tudo. O changelog conta a mesma história às pessoas. O formato Keep a Changelog, de Olivier Lacan, junta as alterações por versão, com uma secção «Unreleased» no topo e as categorias Added, Changed, Deprecated, Removed, Fixed e Security.

## Dependências, bun.lock e bun audit

O `package.json` diz que intervalos aceitas; o `bun.lock` regista as versões exatas instaladas, em texto, para que toda a equipa e a integração contínua instalem o mesmo. Faz commit do `bun.lock`, e na integração contínua usa `bun install --frozen-lockfile`, que falha em vez de mudar o ficheiro. O Bun 1.5 tem `bun audit`, que compara as versões do ficheiro de bloqueio com a base de vulnerabilidades conhecidas. Num projeto de treino com o `minimist` fixado na 1.2.5:

    bun audit v1.5.0 (9749a871a)

    minimist@1.2.5
      (direct dependency)
      critical: Prototype Pollution in minimist (>=1.0.0 <1.2.6) - https://github.com/advisories/GHSA-xvch-5gv4-984h

    1 vulnerability (1 critical)

O `bun audit` termina com código 1, o que chega para parar uma pipeline. O `bun audit fix --dry-run` mostra o que mudaria sem mudar nada:

    fixing:
      ^ minimist 1.2.5 -> 1.2.6
        package.json: 1.2.5 -> 1.2.6

### Caso real: left-pad (2016)

A 22 de março de 2016, o programador Azer Koçulu retirou do npm os 273 pacotes que lá tinha publicado, depois de um conflito com a empresa Kik sobre o nome de um deles, que o npm decidiu entregar à empresa. Um dos pacotes era o `left-pad`, uma função de 11 linhas que acrescenta caracteres à esquerda de um texto e que tinha mais de 15 milhões de transferências. Milhares de projetos dependiam dele, direta ou indiretamente, incluindo o Babel e o React, e deixaram de se conseguir instalar ou construir. Cerca de duas horas depois, o npm repôs a versão 0.0.3 a partir de uma cópia, e mais tarde passou a impedir a remoção de um pacote publicado há mais de 24 horas de que outro projeto dependa. Lição: cada dependência é código de outra pessoa de que passas a depender; conta as dependências indiretas, fixa versões com o ficheiro de bloqueio e pondera se uma função de 11 linhas justifica um pacote.

## Ganchos do Git e documentação

Um gancho (hook) é um script que o Git corre num momento certo. O `.git/hooks/pre-commit` corre antes de cada commit, e um código de saída diferente de 0 cancela o commit:

    #!/bin/sh
    # Corre antes de cada commit; se terminar com erro, o commit não se faz.
    bun fmt --staged || exit 1
    bun lint --staged --max-warnings 0

O `bun fmt --staged` formata só os ficheiros preparados e volta a prepará-los; o `bun lint --staged` analisa só esses. No repositório de treino, um `let` que devia ser `const` travou o commit (cortei as linhas do código e a última):

    multas.ts
    Formatted 1 file, 0 unchanged [192.57ms]
    warn: 'multa' is never reassigned. Use 'const' instead.  prefer-const
       at multas.ts:4:7

    1 problem (0 errors, 1 warning)
    1 can be fixed with --fix
    error: Found too many warnings (maximum: 0).

A pasta `.git/hooks` não vai para o repositório: para a equipa toda, guarda o script no projeto (por exemplo, `ganchos/pre-commit`) e cada pessoa ativa-o com `git config core.hooksPath ganchos`. Os ganchos ajudam, mas quem quiser salta-os com `--no-verify`: a verificação que conta é a da integração contínua (módulo 11).

A documentação vive com o código e muda no mesmo pull request (docs como código): um README com o que o projeto faz, como instalar, como correr os testes e como contribuir; os registos de decisões de arquitetura (módulo 12); e o changelog. Documentação que fica noutro sítio desatualiza-se em silêncio.

## Resumo

| Prática | Para que serve | Na aula |
|---|---|---|
| Commits pequenos e com mensagem clara | Uma história que se lê e se desfaz | `feat(multas): ...` |
| Ramos curtos | Menos conflitos ao voltar | `multa-infantil`, `reservas` |
| Resolver conflitos à mão | Juntar duas intenções | O `regras.ts` com a tabela e o teto |
| Rebase só local | História linear sem enganar ninguém | `aa35e9d` passou a `44af7f7` |
| Conventional Commits | Mensagens que dão a versão seguinte | Exemplo 01 |
| SemVer e intervalos | Dizer o que muda e o que se aceita | Exemplo 02 |
| bun.lock e bun audit | Instalações iguais e vulnerabilidades à vista | `minimist@1.2.5` |
| Gancho pre-commit | Formatar e analisar antes de cada commit | `bun lint --staged` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| Configurar o autor com `--global` num computador partilhado | É o que os tutoriais mostram | Configura por repositório |
| Rebase de commits já publicados | Querer uma história bonita | Rebase só no que ainda não partilhaste |
| Resolver um conflito escolhendo um dos lados às cegas | Pressa | Lê as duas intenções e corre os testes |
| Pull requests com milhares de linhas | Juntar semanas de trabalho | Partir em alterações pequenas, cada uma com sentido |
| Mensagens como «arrumei» | Parece óbvio no momento | Tipo, âmbito e o que muda |
| Não fazer commit do bun.lock | Parece um ficheiro gerado | É ele que garante as mesmas versões para todos |
| Subir a MINOR numa mudança incompatível | Não querer assustar | Uma quebra é uma MAJOR, ou 0.y.z enquanto não houver API estável |

## Exercícios

**PRATICAR:** faz os exercícios 41 a 44 no módulo 15 e confere as soluções no módulo 17.

## Fontes e leituras

- [Pro Git, em português do Brasil](https://git-scm.com/book/pt-br/v2)
- [githooks (documentação do Git)](https://git-scm.com/docs/githooks)
- [A successful Git branching model (Vincent Driessen, 2010)](https://nvie.com/posts/a-successful-git-branching-model/)
- [GitHub Flow (Scott Chacon, 2011)](https://scottchacon.com/2011/08/31/github-flow/)
- [Trunk Based Development](https://trunkbaseddevelopment.com/)
- [Conventional Commits 1.0.0, em português](https://www.conventionalcommits.org/pt-br/v1.0.0/)
- [Versionamento Semântico 2.0.0](https://semver.org/lang/pt-BR/)
- [Mantenha um Changelog](https://keepachangelog.com/pt-BR/1.1.0/)
- [What to look for in a code review (Google)](https://google.github.io/eng-practices/review/reviewer/looking-for.html)
- [Small CLs (Google)](https://google.github.io/eng-practices/review/developer/small-cls.html)
- [Pair programming (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Pair_programming)
- [Documentação do Bun: Semver](https://bun.com/docs/runtime/semver)
- [Documentação do Bun: Lockfile](https://bun.com/docs/pm/lockfile)
- [Documentação do Bun: bun audit](https://bun.com/docs/pm/cli/audit)
- [npm left-pad incident (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Npm_left-pad_incident)
- [Docs as code (Write the Docs)](https://www.writethedocs.org/guide/docs-as-code/)
