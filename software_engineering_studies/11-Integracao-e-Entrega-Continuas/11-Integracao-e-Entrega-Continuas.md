# 11 Integração e entrega contínuas

O código que só existe no computador de quem o escreveu ainda não serve a ninguém. Nesta aula vês como uma equipa junta o trabalho de todos várias vezes por dia sem partir nada (integração contínua), como o leva até aos utilizadores com segurança (entrega e implantação contínuas), como mede se o faz bem (as métricas DORA) e como separa o código da configuração e do ambiente onde corre. Precisas dos testes dos módulos 07 e 08 e do Git do módulo 10. Os exemplos estão na pasta `exemplos/` deste módulo.

## Integração contínua

A expressão vem da Extreme Programming (módulo 01). Martin Fowler descreveu-a num artigo publicado em 2000, reescrito em 2006 e revisto em 2024: cada pessoa da equipa junta as suas alterações às dos colegas na linha principal pelo menos uma vez por dia, e cada integração é verificada por uma construção automática, com testes, que deteta os erros o mais cedo possível. A ideia é simples: integrar dói, por isso faz-se muitas vezes, em pedaços pequenos, até deixar de doer. Um servidor que corre testes sobre branches de duas semanas não é integração contínua: só confirma tarde o que devia saber-se cedo.

| Prática (artigo de Fowler) | O que quer dizer na Biblioteca |
|---|---|
| Tudo numa linha principal com controlo de versões | Código, testes, dados de teste e configuração no mesmo repositório |
| Construção automática | Um só comando faz tudo: bun run verificar |
| Construção que se testa a si própria | O bun test corre em cada construção e um teste vermelho falha tudo |
| Todos integram na linha principal todos os dias | Branches que vivem horas, não semanas (módulo 10) |
| Corrigir de imediato uma construção partida | Parar o que se está a fazer; reverter se a correção demorar |
| Manter a construção rápida | Minutos, não horas: os testes lentos vão para uma etapa posterior |
| Esconder o trabalho em curso | Feature flags (mais abaixo) em vez de branches longas |

## O pipeline

O pipeline é a sequência automática de etapas por onde passa cada alteração. Ordena-se das etapas mais baratas para as mais caras, para falhar depressa: não vale a pena correr cinco minutos de testes num código que nem sequer compila.

| Etapa | Comando | O que apanha |
|---|---|---|
| Instalar | bun install --frozen-lockfile | Dependências diferentes das do ficheiro de bloqueio |
| Verificar tipos | bun check | Erros de tipos que o bun run deixaria passar |
| Lint | bun lint | Erros prováveis: variáveis por usar, um debugger esquecido |
| Formato | bun fmt --check | Código fora do formato combinado |
| Testes | bun test | Regras de negócio partidas |
| Construir | bun build | Imports que não resolvem; o artefacto que vai ser implantado |

## Um workflow do GitHub Actions

No GitHub, o pipeline escreve-se num ficheiro YAML em `.github/workflows/`. Este corre em cada push e em cada pull request:

    name: CI
    on: [push, pull_request]
    jobs:
      verificar:
        runs-on: ubuntu-latest
        steps:
          - uses: actions/checkout@v7
          - uses: oven-sh/setup-bun@v2
            with:
              bun-version: 1.5.0
          - run: bun install --frozen-lockfile
          - run: bun check
          - run: bun lint
          - run: bun fmt --check
          - run: bun test
          - run: bun build src/principal.ts --target=bun --outdir=dist

**ATENÇÃO:** este workflow é mostrado mas não foi executado (o curso não tem um repositório no GitHub). As versões foram confirmadas nas páginas das actions em dezembro de 2026: a última versão do actions/checkout é a 7.0.1 e a do oven-sh/setup-bun é a 2.2.0, por isso usam-se as etiquetas v7 e v2. Fixar o bun-version garante que o servidor usa o mesmo Bun que tu, e o --frozen-lockfile faz o bun install falhar se o `bun.lock` não corresponder ao `package.json`, para o servidor instalar exatamente as versões que a equipa testou. Segundo a documentação do bun check, cada erro de tipos aparece também como anotação na linha certa do pull request.

## O pipeline executado localmente

Como não há servidor, o exemplo 01 faz os mesmos passos na tua máquina, por ordem, e para na primeira etapa que falha:

    const etapas: Etapa[] = [
      { nome: "verificar tipos", comando: [bun, "check", pasta] },
      { nome: "lint", comando: [bun, "lint", pasta] },
      { nome: "formato", comando: [bun, "fmt", "--check", pasta] },
      { nome: "testes", comando: [bun, "test", pasta] },
      {
        nome: "construir",
        comando: [bun, "build", ...entradas, "--target=bun", `--outdir=${saida}`],
      },
    ];

Cada etapa corre num processo com Bun.spawn; a saída só se mostra quando a etapa falha, e o artefacto da construção vai para uma pasta temporária, apagada no fim. Executa com bun run 11-Integracao-e-Entrega-Continuas/exemplos/01-pipeline.ts e vês:

    ✓ verificar tipos (1695 ms)
    ✓ lint (1539 ms)
    ✓ formato (1972 ms)
    ✓ testes (1832 ms)
    ✓ construir (2154 ms)
    Pipeline verde: 5 etapas em 9197 ms

Numa pasta de treino com um debugger esquecido, o mesmo script fica vermelho na segunda etapa e as outras já não correm (falhar depressa):

    ✓ verificar tipos (2040 ms)
    ✗ lint (1722 ms)
    1 | export function multaCent(dias: number, porDia: number): number {
    2 |   const total = dias * porDia;
    3 |   debugger;
          ^
    error: Unexpected 'debugger' statement.  no-debugger
        at treino/multa.ts:3:3

    1 problem (1 error, 0 warnings)
    Linted 2 files [42.94ms]
    Pipeline vermelho: falhou em «lint»

O script termina com código de saída 1, como faria no servidor, e serve também para correres antes do push o que o servidor vai correr depois.

## Entrega contínua e implantação contínua

Na entrega contínua, o software está sempre num estado em que pode ir para produção a qualquer momento, com um botão; a decisão de o fazer é do negócio. Na implantação contínua (continuous deployment, em inglês) não há botão: cada alteração que passa o pipeline vai sozinha para produção. Fowler resume a diferença assim: para fazer implantação contínua tens de fazer entrega contínua, mas não o contrário.

| Prática | Até onde chega a automação | Quem decide ir para produção |
|---|---|---|
| Integração contínua | Construir e testar cada alteração na linha principal | Ninguém: o código ainda não sai do repositório |
| Entrega contínua | Um artefacto testado, pronto a implantar em qualquer ambiente | Uma pessoa, com um botão |
| Implantação contínua | Produção, automaticamente | O pipeline, se tudo estiver verde |

### Caso real: Knight Capital (2012)

Na manhã de 1 de agosto de 2012, a Knight Capital, uma corretora americana, pôs em produção o código de um novo programa de bolsa. Um técnico esqueceu-se de copiar o código novo para um dos oito servidores do sistema de encaminhamento de ordens. O código novo reaproveitava uma flag que antes ativava uma função antiga, chamada Power Peg, que ainda estava nesse oitavo servidor. As ordens com a flag ativaram o código morto, que enviava ordens sem parar. Em cerca de 45 minutos houve 4 milhões de execuções em 154 ações e a empresa perdeu 440 milhões de dólares antes de impostos. A lição tem três partes: implantação automática e igual em todos os servidores, código morto apagado em vez de desligado, e flags com um só significado e com data para serem removidas.

## Estratégias de implantação e feature flags

Implantar não tem de ser trocar tudo de uma vez:

| Estratégia | Como funciona | Como se recua |
|---|---|---|
| Blue-green | Dois ambientes de produção iguais; prepara-se a versão nova no que está parado e muda-se o encaminhamento | Voltar a mudar o encaminhamento |
| Canary | A versão nova recebe primeiro uma pequena parte dos utilizadores e cresce se as métricas estiverem boas | Tirar o tráfego à versão nova |
| Rolling | As instâncias são atualizadas umas a seguir às outras | Atualizar de novo para a versão anterior |
| Feature flag | O código novo vai para produção desligado e liga-se por configuração | Desligar a flag, sem nova implantação |

Uma feature flag separa implantar (pôr o código em produção) de lançar (mostrar a funcionalidade). O exemplo 02 ativa a renovação online para uma percentagem de leitores. Cada leitor cai num «balde» de 0 a 99, calculado a partir do nome da flag e do id, sempre igual:

    export function estaAtiva(flag: Flag, leitorId: number): boolean {
      if (!flag.ligada) return false;
      if (flag.leitores.includes(leitorId)) return true;
      return balde(flag.nome, leitorId) < flag.percentagem;
    }

Executa com bun run 11-Integracao-e-Entrega-Continuas/exemplos/02-feature-flags.ts e vês a ativação a crescer (a leitora 1 está na lista da equipa e vê a flag sempre):

      0%: leitores 1
     25%: leitores 1, 5
     50%: leitores 1, 3, 4, 5
    100%: leitores 1, 2, 3, 4, 5, 6, 7, 8
    Baldes: 1→0 2→57 3→38 4→43 5→24 6→81 7→62 8→67

Como o balde não muda, quem viu a funcionalidade a 25% continua a vê-la a 50%; é um dos cinco testes de `02-feature-flags.test.ts` (bun test 11-Integracao-e-Entrega-Continuas/exemplos corre-os, com os três do exemplo 04: 8 pass, 0 fail). Cada flag é dívida técnica com prazo (módulo 09): quando chega aos 100% e fica estável, apaga-se a flag e o ramo antigo do código. O caso da Knight Capital mostra o que acontece a uma flag esquecida.

## As métricas DORA

O programa de investigação DORA (DevOps Research and Assessment) mede o desempenho da entrega de software. No site dora.dev, o modelo atual tem cinco métricas, em dois grupos; a recuperação substituiu o antigo MTTR e a taxa de retrabalho é a mais recente:

| Métrica | Grupo | O que mede |
|---|---|---|
| Lead time de alteração | Débito | Tempo desde o commit até à alteração estar em produção |
| Frequência de implantação | Débito | Número de implantações num período |
| Tempo de recuperação de implantação falhada | Débito | Tempo até recuperar de uma implantação que exigiu intervenção imediata |
| Taxa de falhas das alterações | Instabilidade | Parte das implantações que exigiram intervenção imediata |
| Taxa de retrabalho | Instabilidade | Parte das implantações não planeadas, feitas por causa de um incidente |

A investigação mostra que velocidade e estabilidade andam juntas: as equipas melhores são boas nas cinco. O site avisa contra transformar as métricas em metas (a lei de Goodhart) e contra comparar aplicações muito diferentes. O exemplo 03 calcula-as para duas semanas de implantações da Biblioteca (a I03 e a I07 falharam, e a I08 foi a correção urgente da I07). Executa com bun run 11-Integracao-e-Entrega-Continuas/exemplos/03-dora.ts:

    Frequência de implantação: 5 por semana
    Lead time de alteração (mediana): 10,5 h
    Recuperação de implantação falhada: 60 min
    Taxa de falhas das alterações: 20 %
    Taxa de retrabalho: 10 %

## Configuração, contentores e infraestrutura como código

The Twelve-Factor App, apresentado por Adam Wiggins, da Heroku, por volta de 2011, reúne doze regras para aplicações que correm em servidores. Três tocam diretamente este módulo:

| Fator | Regra | Na Biblioteca |
|---|---|---|
| III. Configuração | Guardar a configuração no ambiente | Porta, base de dados e flags em variáveis de ambiente |
| V. Construir, lançar, executar | Separar as três fases | O pipeline constrói uma vez; o mesmo artefacto vai para todos os ambientes |
| XI. Registos | Tratar os registos como um fluxo de eventos | Escrever para a saída padrão; quem corre a aplicação decide onde os guarda (módulo 13) |

O exemplo 04 lê a configuração de um objeto com as variáveis de ambiente, valida tudo e junta os erros, para a aplicação recusar arrancar logo com uma mensagem clara em vez de falhar horas depois. A função recebe o ambiente como parâmetro (o programa passa-lhe Bun.env), por isso os testes não mexem nas variáveis do processo. Executa com bun run 11-Integracao-e-Entrega-Continuas/exemplos/04-configuracao.ts:

    Arranque em producao: porta 8080, nível info
    Flags ativas: renovacao-online
    Arranque recusado:
    - BIBLIOTECA_PORTA inválida: «oitenta»
    - BIBLIOTECA_NIVEL tem de ser debug, info, aviso, erro
    - falta BIBLIOTECA_BD

Um contentor leva a aplicação com o seu ambiente de execução, igual em todo o lado. Este Dockerfile usa a imagem oficial oven/bun (a etiqueta 1.5.0-slim existe no Docker Hub):

    FROM oven/bun:1.5.0-slim
    WORKDIR /app
    COPY package.json bun.lock ./
    RUN bun install --frozen-lockfile --production
    COPY src ./src
    ENV NODE_ENV=production
    USER bun
    EXPOSE 3000
    CMD ["bun", "run", "src/principal.ts"]

**ATENÇÃO:** o Dockerfile é mostrado mas não foi executado. Copia primeiro o `package.json` e o `bun.lock` para que a camada das dependências fique em cache enquanto elas não mudam, e corre como o utilizador bun, não como root. Para aprofundar, o curso de Docker deste repositório trata os contentores do zero.

A infraestrutura como código leva a mesma ideia aos servidores, redes e bases de dados: descrevem-se em ficheiros versionados (com ferramentas como Terraform ou OpenTofu), revistos em pull request e aplicados pelo pipeline, em vez de configurados à mão numa consola. Por fim, o DevOps não é uma ferramenta nem um cargo: é a cultura de quem desenvolve e de quem opera partilharem a responsabilidade pelo software em produção, com automação, medição e conversas sem culpados (módulo 13).

## Resumo

| Prática | Para que serve | Exemplo |
|---|---|---|
| Integração contínua | Juntar o trabalho de todos todos os dias, verificado automaticamente | Push para a main dispara o pipeline |
| Entrega e implantação contínuas | Estar sempre pronto a implantar, ou implantar cada alteração verde | Um botão, ou nenhum |
| Feature flag | Separar implantar de lançar | `estaAtiva(flag, leitorId)` |
| Métricas DORA | Medir débito e instabilidade da entrega | Taxa de falhas de 20 % |
| Twelve-Factor App | Configuração no ambiente, um artefacto para todos os ambientes | `BIBLIOTECA_PORTA=8080` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| Branches que duram semanas | Medo de partir a linha principal | Alterações pequenas, integradas todos os dias, com flags para o trabalho em curso |
| Ignorar um pipeline vermelho | «Não fui eu que parti» | Parar e corrigir ou reverter já; um vermelho tapa os seguintes |
| Pipeline lento | Testes lentos misturados com os rápidos | Ordenar por custo e passar os lentos para uma etapa posterior |
| Flags que nunca se apagam | Ninguém fica responsável por elas | Data de remoção e dono para cada flag |
| Transformar as métricas DORA em metas | Pressão por números | Usá-las para melhorar a equipa, não para a comparar |

## Exercícios

**PRATICAR:** faz os exercícios 45 a 48 no módulo 15 e confere as soluções no módulo 17.

## Fontes e leituras

- [Martin Fowler, Continuous Integration](https://martinfowler.com/articles/continuousIntegration.html)
- [Martin Fowler, Continuous Delivery](https://martinfowler.com/bliki/ContinuousDelivery.html)
- [Danilo Sato, Canary Release (martinfowler.com)](https://martinfowler.com/bliki/CanaryRelease.html)
- [Pete Hodgson, Feature Toggles (martinfowler.com)](https://martinfowler.com/articles/feature-toggles.html)
- [DORA, as métricas de desempenho da entrega de software](https://dora.dev/guides/dora-metrics/)
- [The Twelve-Factor App](https://12factor.net/)
- [actions/checkout (GitHub)](https://github.com/actions/checkout)
- [oven-sh/setup-bun (GitHub)](https://github.com/oven-sh/setup-bun)
- [Documentação do Bun: GitHub Actions](https://bun.com/docs/guides/runtime/cicd)
- [A imagem oven/bun no Docker Hub](https://hub.docker.com/r/oven/bun)
- [Knight Capital Group (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Knight_Capital_Group)
