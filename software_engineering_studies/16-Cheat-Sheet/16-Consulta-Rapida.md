# 16 Consulta rápida

Este módulo junta, em tabelas, o essencial do curso: os comandos do Bun, as regras da Biblioteca, os processos, os requisitos, os princípios e padrões de design, os testes, a refatorização, o Git, a entrega contínua, a arquitetura, a segurança e a operação, e um glossário. Serve para rever e para consultar enquanto trabalhas. As explicações estão nas aulas indicadas em cada tabela.

## Os comandos do Bun usados no curso

Todos correm a partir da pasta do curso (módulo 00).

| Comando | Para que serve |
|---|---|
| bun install | Instala o `@types/bun` e grava o bun.lock (uma vez) |
| bun run caminho/ficheiro.ts | Executa um ficheiro TypeScript, sem verificar os tipos |
| bun test caminho | Corre os testes (ficheiros .test.ts) de uma pasta ou de um ficheiro |
| bun test --coverage | Corre os testes e mostra a cobertura por ficheiro |
| bun check | Verifica os tipos de todo o projeto |
| bun check --no-follow-imports ficheiros | Só mostra os erros dos ficheiros indicados |
| bun lint | Procura erros prováveis e código por usar |
| bun fmt --check | Diz que ficheiros precisam de formatação (sem --check, formata) |
| bun run verificar | check, lint, fmt --check e test seguidos (script do package.json) |

## As regras da Biblioteca

| Regra | Valor |
|---|---|
| Prazo | 14 dias |
| Limite de empréstimos ativos | adulto 5, estudante 8, infantil 3 |
| Renovação | no máximo 1, mais 14 dias, sem atraso e sem reservas para o livro |
| Multa | 20 cêntimos por dia (infantil: 10), no máximo 5,00 € por empréstimo |
| Bloqueio | 2,00 € ou mais de multas por pagar, ou um empréstimo em atraso |
| Reservas | por ordem de data; exemplar guardado 3 dias para o primeiro da fila |
| Dinheiro | sempre em cêntimos inteiros |
| Datas | texto ISO, contas em dias UTC, a data de hoje entra como parâmetro |

## Processos (módulo 01)

| Modelo | Ideia | Quando serve |
|---|---|---|
| Cascata | Fases em sequência: requisitos, design, construção, testes, operação | Requisitos estáveis e bem conhecidos, contratos fechados |
| Modelo em V | Cada fase de construção tem uma fase de teste correspondente | Sistemas críticos com validação formal |
| Espiral | Ciclos guiados pela análise de riscos | Projetos grandes com riscos altos |
| Iterativo e incremental | Entregar partes do sistema em ciclos curtos | Quase sempre |
| Scrum | Sprints de duração fixa, papéis e eventos definidos | Equipas de produto com prioridades que mudam |
| Kanban | Fluxo contínuo com limites de trabalho em curso | Trabalho que chega aos poucos, como suporte e manutenção |
| XP | Práticas técnicas: pares, TDD, integração contínua, pequenas entregas | Equipas que querem qualidade técnica alta |

Scrum, segundo o Scrum Guide de 2020:

| Elemento | Quais |
|---|---|
| Responsabilidades | Product Owner, Scrum Master, Developers |
| Eventos | Sprint, Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective |
| Artefactos e compromissos | Product Backlog e o Product Goal; Sprint Backlog e o Sprint Goal; Increment e a Definition of Done |

Métricas de fluxo:

| Métrica | O que mede |
|---|---|
| Lead time | Do pedido à entrega |
| Cycle time | Do início do trabalho à entrega |
| Throughput | Itens entregues por unidade de tempo |
| Trabalho em curso (WIP) | Itens começados e ainda não entregues |
| Lei de Little | WIP médio = throughput × cycle time médio (John Little, 1961) |
| Velocidade | Pontos de história terminados por sprint (só serve para a própria equipa planear) |

## Requisitos (módulo 02)

| Ferramenta | Forma |
|---|---|
| História de utilizador | Como (papel), quero (objetivo), para (benefício) |
| INVEST | Independente, Negociável, Valiosa, Estimável, Pequena (Small), Testável |
| Critérios de aceitação | Dado (contexto), Quando (ação), Então (resultado), em Gherkin |
| MoSCoW | Must, Should, Could, Won't (desta vez) |
| Requisito não funcional | Mensurável: «a pesquisa responde em menos de 300 ms para 95% dos pedidos» |

## Princípios de design (módulos 03 e 04)

| Princípio | Em uma frase |
|---|---|
| Coesão alta | Cada módulo trata de uma coisa só |
| Acoplamento baixo | Os módulos sabem pouco uns dos outros |
| Ocultação de informação | Esconder as decisões que podem mudar atrás de uma interface (Parnas, 1972) |
| S, responsabilidade única | Uma razão para mudar por módulo |
| O, aberto e fechado | Acrescentar comportamento sem alterar o código que já funciona |
| L, substituição de Liskov | Um subtipo pode ser usado onde se espera o tipo base, sem surpresas |
| I, segregação de interfaces | Interfaces pequenas e específicas, em vez de uma grande |
| D, inversão de dependências | As regras dependem de abstrações, não de detalhes como a base de dados |
| DRY | Cada conhecimento num só sítio |
| KISS | A solução mais simples que resolve o problema |
| YAGNI | Não construir hoje o que talvez seja preciso amanhã |
| Lei de Deméter | Falar só com os vizinhos diretos, sem cadeias como a.b().c().d() |
| Composição em vez de herança | Juntar objetos pequenos em vez de hierarquias fundas |
| Estados ilegais impossíveis | Modelar os tipos para que um estado inválido não compile |

## Padrões de design (módulo 05)

| Padrão | Família | Problema que resolve | Na Biblioteca |
|---|---|---|---|
| Strategy | Comportamental | Trocar um algoritmo sem mudar quem o usa | A multa por tipo de leitor |
| Observer | Comportamental | Avisar vários interessados quando algo muda | Avisar o leitor de que a reserva está disponível |
| Factory | Criacional | Centralizar a criação de objetos | Criar leitores de cada tipo |
| Adapter | Estrutural | Usar uma interface com outro formato | Um catálogo externo |
| Decorator | Estrutural | Acrescentar comportamento à volta de um objeto | Registo e cache à volta do repositório |
| Repository | Acesso a dados | Esconder onde e como os dados se guardam | Repositório em memória ou bun:sqlite |
| Singleton | Criacional | Uma só instância global | Evitar: dificulta os testes |

O livro do Gang of Four (1994) descreve 23 padrões em três famílias: criacionais, estruturais e comportamentais.

## Testes (módulos 07 e 08)

| Nível | O que testa | Quantos |
|---|---|---|
| Unidade | Uma função ou classe, isolada | Muitos, rápidos |
| Integração | Várias partes juntas, como o código e a base de dados | Alguns |
| Sistema ou ponta a ponta | O sistema inteiro, como o utilizador o vê | Poucos, lentos |
| Aceitação | Os critérios de aceitação das histórias | Um por critério |

| Duplo de teste | O que faz |
|---|---|
| Dummy | Preenche um parâmetro que não é usado |
| Stub | Devolve respostas preparadas |
| Spy | Regista como foi chamado |
| Mock | Verifica que foi chamado da forma esperada |
| Fake | Uma implementação simples que funciona, como um repositório em memória |

| bun:test | Para que serve |
|---|---|
| describe, test | Agrupar e declarar testes |
| expect(valor).toBe(esperado) | Igualdade estrita |
| expect(valor).toEqual(esperado) | Igualdade de conteúdo de objetos e arrays |
| expect(funcao).toThrow() | Verificar que lança uma exceção |
| beforeEach, afterEach | Preparar e limpar antes e depois de cada teste |
| test.each | O mesmo teste com vários dados |
| mock, spyOn | Criar funções falsas e espiar métodos |
| setSystemTime | Fixar a data e a hora nos testes |

O ciclo do TDD: escrever um teste que falha (vermelho), escrever o código mínimo que o faz passar (verde), melhorar o código com os testes a passar (refatorizar).

## Refatorização (módulo 09)

| Code smell | Refatorização habitual |
|---|---|
| Função longa | Extrair função |
| Código duplicado | Extrair função ou mover para um sítio comum |
| Lista longa de parâmetros | Introduzir objeto parâmetro |
| Obsessão por primitivos | Substituir o primitivo por um tipo do domínio |
| Condicionais repetidas sobre um tipo | Substituir condicional por polimorfismo ou por um mapa de estratégias |
| Nomes que não dizem nada | Renomear |
| Comentários a explicar código confuso | Extrair função com um bom nome |

| Tipo de manutenção (ISO/IEC 14764) | O que é | Exemplo |
|---|---|---|
| Corretiva | Corrigir um defeito encontrado | Recusar a renovação de um livro reservado |
| Adaptativa | Acompanhar uma mudança no ambiente | Passar do Bun 1.4 para o 1.5, ou cumprir uma lei nova |
| Perfectiva | Melhorar o desempenho ou a facilidade de manutenção | Refatorizar o cálculo das multas |
| Preventiva | Corrigir um defeito latente antes de se manifestar | Guardar os anos com quatro dígitos |

## Git e colaboração (módulo 10)

| Comando | Para que serve |
|---|---|
| git switch -c nome | Criar uma branch e mudar para ela |
| git add ficheiro | Pôr uma alteração na área de preparação |
| git commit -m "mensagem" | Gravar um commit |
| git log --oneline --graph | Ver o histórico |
| git merge branch | Juntar outra branch à atual |
| git rebase main | Reaplicar os commits da branch sobre a main |
| git diff | Ver o que mudou e ainda não está preparado |

| Conventional Commits | Uso |
|---|---|
| feat: | Funcionalidade nova (sobe a versão MINOR) |
| fix: | Correção de um erro (sobe a PATCH) |
| feat!: ou BREAKING CHANGE: | Mudança incompatível (sobe a MAJOR) |
| docs:, test:, refactor:, chore:, ci:, perf: | Outros tipos comuns, que não mudam a versão |

Versionamento semântico (SemVer 2.0.0): MAJOR.MINOR.PATCH, por exemplo 2.4.1. A MAJOR sobe com mudanças incompatíveis, a MINOR com funcionalidades compatíveis e a PATCH com correções compatíveis.

## Entrega contínua (módulo 11)

| Passo do pipeline | Comando no curso |
|---|---|
| Instalar dependências | bun install --frozen-lockfile |
| Verificar tipos | bun check |
| Linter | bun lint |
| Formato | bun fmt --check |
| Testes | bun test |

As métricas DORA (dora.dev), em dois grupos:

| Métrica | Grupo | O que mede |
|---|---|---|
| Lead time de alteração | Débito | Do commit à alteração em produção |
| Frequência de implantação | Débito | Implantações por período |
| Tempo de recuperação de implantação falhada | Débito | Até recuperar de uma implantação que exigiu intervenção imediata |
| Taxa de falhas das alterações | Instabilidade | Parte das implantações que exigiram intervenção imediata |
| Taxa de retrabalho | Instabilidade | Parte das implantações não planeadas, por causa de um incidente |

| Estratégia de implantação | Ideia |
|---|---|
| Blue-green | Dois ambientes iguais; muda-se o tráfego de um para o outro de uma vez |
| Canary | A versão nova recebe primeiro uma pequena parte do tráfego |
| Rolling | As instâncias são substituídas aos poucos |
| Feature flag | O código novo vai para produção desligado e liga-se quando se quer |

## Arquitetura (módulo 12)

As nove características de qualidade do produto da ISO/IEC 25010:2023: adequação funcional, eficiência de desempenho, compatibilidade, capacidade de interação (era a usabilidade), fiabilidade, segurança (security), manutenibilidade, flexibilidade (era a portabilidade) e segurança de pessoas e bens (safety, nova).

| Estilo | Ideia | Cuidado |
|---|---|---|
| Camadas | Apresentação, aplicação, domínio, dados | As camadas de baixo não podem depender das de cima |
| Hexagonal | O domínio no centro; portas e adaptadores para o exterior | Mais ficheiros e interfaces |
| Monólito modular | Uma só aplicação, com módulos bem separados | Manter as fronteiras entre módulos |
| Microsserviços | Serviços pequenos, implantados em separado | Rede, dados distribuídos, operação mais complexa |
| Orientada a eventos | As partes comunicam por eventos | Fluxo mais difícil de seguir e de depurar |

| Nível do modelo C4 | Mostra |
|---|---|
| Contexto | O sistema, os utilizadores e os sistemas vizinhos |
| Contentores | As aplicações e bases de dados que compõem o sistema |
| Componentes | As partes principais de um contentor |
| Código | As classes e funções (raramente se desenha) |

Um ADR tem título, contexto, decisão, estado e consequências.

## Segurança e operação (módulo 13)

| OWASP Top 10:2025 | Risco |
|---|---|
| A01 | Controlo de acessos quebrado (inclui agora o SSRF) |
| A02 | Configuração de segurança errada |
| A03 | Falhas na cadeia de fornecimento de software (nova) |
| A04 | Falhas criptográficas |
| A05 | Injeção |
| A06 | Desenho inseguro |
| A07 | Falhas de autenticação |
| A08 | Falhas de integridade de software ou dados |
| A09 | Falhas no registo e nos alertas |
| A10 | Tratamento errado de condições excecionais (nova) |

| STRIDE | Ameaça | Defesa típica |
|---|---|---|
| Spoofing | Fazer-se passar por outro | Autenticação |
| Tampering | Alterar dados | Integridade, assinaturas |
| Repudiation | Negar uma ação | Registos de auditoria |
| Information disclosure | Expor dados | Cifra, controlo de acessos |
| Denial of service | Tornar o sistema indisponível | Limites de pedidos, capacidade |
| Elevation of privilege | Ganhar permissões que não tem | Autorização, menor privilégio |

| Termo | O que é |
|---|---|
| SLI | Um indicador medido, como a percentagem de pedidos com sucesso |
| SLO | O objetivo para esse indicador, como 99,9% num mês |
| SLA | Um compromisso contratual com consequências |
| Orçamento de erro | O que o SLO deixa falhar (100% menos o SLO) |
| Registos, métricas e traces | Os três sinais da observabilidade |

## Glossário

| Termo | Significado | Módulo |
|---|---|---|
| ADR | Registo de uma decisão de arquitetura | 12 |
| Agregado | Grupo de objetos do domínio tratado como uma unidade, com as suas invariantes | 03 |
| Backlog | Lista ordenada do trabalho por fazer | 01 |
| Branch | Linha de desenvolvimento separada no Git | 10 |
| Code smell | Sinal no código de um problema de design | 09 |
| Critério de aceitação | Condição que uma história tem de cumprir para estar feita | 02 |
| Dívida técnica | O custo futuro de um atalho tomado hoje | 09 |
| Entidade | Objeto do domínio com identidade própria, como um leitor | 03 |
| Feature flag | Interruptor que liga ou desliga uma funcionalidade sem nova implantação | 11 |
| Fixture | Os dados e o estado preparados para um teste | 07 |
| Idempotência | Repetir uma operação dá o mesmo resultado que fazê-la uma vez | 13 |
| Integração contínua | Juntar e verificar as alterações de todos várias vezes por dia | 11 |
| Invariante | Regra que tem de ser sempre verdadeira, como o limite de empréstimos | 03 |
| Linguagem ubíqua | O mesmo vocabulário no código e nas conversas com o negócio | 03 |
| Objeto de valor | Objeto definido só pelos valores, como uma quantia em cêntimos | 03 |
| Pipeline | Sequência automática de passos de verificação e entrega | 11 |
| Pull request | Pedido para juntar uma branch, com revisão de código | 10 |
| Refatorização | Mudar a estrutura do código sem mudar o comportamento | 09 |
| Sprint | Ciclo de duração fixa do Scrum, até um mês | 01 |
| Teste de caracterização | Teste que regista o comportamento atual de código legado | 09 |
| Velocidade | Trabalho terminado por sprint, em pontos de história | 01 |

## Fontes e leituras

- [Documentação do Bun: test runner](https://bun.com/docs/test)
- [Manifesto Ágil em português](https://agilemanifesto.org/iso/ptpt/manifesto.html)
- [Scrum Guide](https://scrumguides.org/scrum-guide.html)
- [Catálogo de refatorizações (Martin Fowler)](https://refactoring.com/catalog/)
- [Padrões de design (Refactoring Guru)](https://refactoring.guru/pt-br/design-patterns)
- [Conventional Commits 1.0.0](https://www.conventionalcommits.org/pt-br/v1.0.0/)
- [Versionamento Semântico 2.0.0](https://semver.org/lang/pt-BR/)
- [The Twelve-Factor App](https://12factor.net/pt_br/)
- [Modelo C4](https://c4model.com/)
- [OWASP Top 10:2025](https://owasp.org/Top10/2025/)
- [DORA, as métricas da entrega de software](https://dora.dev/guides/dora-metrics/)
- [Livro de SRE da Google](https://sre.google/sre-book/table-of-contents/)
