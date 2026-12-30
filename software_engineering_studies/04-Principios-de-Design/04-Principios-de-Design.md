# 04 Princípios de design

Os princípios de design são regras práticas para responder a uma pergunta: quando o requisito mudar (e vai mudar), quanto código tenho de mexer? Nesta aula vês a abstração, a modularidade e a ocultação de informação, a coesão e o acoplamento, os cinco princípios SOLID com um antes e um depois para cada letra, o DRY, o KISS e o YAGNI, a composição em vez da herança, a lei de Deméter, a separação de responsabilidades e a injeção de dependências, com um relógio e um repositório injetados. Do módulo 03 precisas da ideia de modelo do domínio; do 00, das regras da Biblioteca. Os exemplos estão na pasta `exemplos/`.

## Abstração, modularidade e ocultação de informação

Uma abstração mostra o que uma coisa faz e esconde como o faz: `diasDeAtraso(dataLimite, hoje)` diz o que calcula, e quem a chama não precisa de saber que há conversões para dias em UTC. A modularidade divide o sistema em partes com uma interface clara, que se percebem, testam e mudam uma de cada vez. O encapsulamento é o mecanismo da linguagem que protege o interior de uma parte: em TypeScript, o que um ficheiro não exporta e os campos privados de uma classe.

Em 1972, David Parnas publicou On the Criteria To Be Used in Decomposing Systems into Modules, onde propôs o critério que ainda hoje guia o design: cada módulo esconde uma decisão de design que é provável mudar. Não se divide o sistema pelos passos do fluxograma (ler, calcular, escrever), mas pelos segredos. Na Biblioteca, o cálculo da multa é um segredo: o valor por dia, o teto de 5,00 € e a diferença para os leitores infantis podem mudar por decisão da câmara, e só um módulo deve saber disso.

## Coesão e acoplamento

Larry Constantine criou estas duas medidas no fim dos anos 1960, e o artigo Structured Design de Stevens, Myers e Constantine (1974) divulgou-as. A coesão mede quanto as partes de um módulo pertencem juntas; o acoplamento mede quanto um módulo depende de outros. Quer-se coesão alta e acoplamento baixo.

| Grau | Coesão (dentro do módulo) | Acoplamento (entre módulos) |
|---|---|---|
| Pior | Coincidental: um ficheiro `utils.ts` com datas, multas e emails | De conteúdo: um módulo mexe nos dados internos de outro |
| Mau | Lógica: funções juntas só por serem «de validação» | Comum: vários módulos leem e escrevem a mesma variável global |
| Aceitável | Temporal ou sequencial: coisas que acontecem juntas na devolução | De controlo: passa-se uma flag que diz ao outro o que fazer |
| Bom | Funcional: tudo contribui para uma só tarefa, calcular a multa | De dados: só se passam os dados necessários, por parâmetro |

## SOLID

Robert C. Martin reuniu estes princípios num artigo de 2000, Design Principles and Design Patterns, e o acrónimo SOLID foi criado por volta de 2004 por Michael Feathers. Cada letra é uma forma de reduzir o custo da mudança.

S, responsabilidade única: um módulo deve ter uma só razão para mudar. A função seguinte tem quatro (a regra, o cálculo, o relógio e o texto):

    // Antes: calcula, decide e escreve, tudo na mesma função.
    export function verificarLeitor(b: Biblioteca, leitorId: number): void {
      const hoje = new Date().toISOString().slice(0, 10);
      let multas = 0;
      // ... o cálculo da multa, repetido aqui ...
      if (multas >= 200) console.log(`${hoje}: bloqueado, multas por pagar`);
      else console.log(`${hoje}: pode requisitar`);
    }

No exemplo 01, `situacaoDoLeitor` só calcula, `motivosDeBloqueio` só decide e o bloco principal só escreve.

O, aberto e fechado (Bertrand Meyer, 1988): aberto à extensão, fechado à modificação. Antes, cada regra de bloqueio nova obriga a abrir a mesma função; depois, cada regra é um valor e a função que as aplica não muda:

    export type RegraDeBloqueio = (s: SituacaoDoLeitor) => string | null;

    export const emprestimoEmAtraso: RegraDeBloqueio = (s) =>
      s.diasDoMaiorAtraso > 0
        ? `empréstimo com ${s.diasDoMaiorAtraso} dias de atraso`
        : null;

    export function motivosDeBloqueio(
      s: SituacaoDoLeitor,
      regras: readonly RegraDeBloqueio[] = REGRAS_DE_BLOQUEIO,
    ): string[] {
      return regras.map((r) => r(s)).filter((m) => m !== null);
    }

Executa com bun run 04-Principios-de-Design/exemplos/01-bloqueio.ts e vês:

    Ana Ferreira: pode requisitar
    Bruno Costa: pode requisitar
    Carla Mendes: pode requisitar
    Diogo Martins: pode requisitar
    Eva Rodrigues: bloqueado, empréstimo com 7 dias de atraso
    Filipe Sousa: pode requisitar
    Gabriela Lopes: bloqueado, multas por pagar (500 cêntimos)
    Henrique Almeida: pode requisitar

L, substituição de Liskov (Barbara Liskov, 1987; formalizado com Jeannette Wing em 1994): quem usa um tipo tem de poder usar qualquer subtipo sem surpresas. Um exemplar de consulta, que não sai da sala de leitura, não é um exemplar emprestável que lança um erro:

    class ExemplarDeConsultaAntes extends ExemplarAntes {
      override emprestar(): string {
        throw new Error(`${this.id} é só para consulta na sala de leitura`);
      }
    }

O exemplo 02 passa uma lista com os dois tipos a `emprestarTodosAntes`, que funcionava com a classe-mãe, e parte: `Antes: E16 é só para consulta na sala de leitura`. Depois, só é emprestável o que promete sê-lo (`interface Emprestavel extends Exemplar`), e o erro passa da execução para o bun check:

    04-Principios-de-Design/rascunho/lsp.ts(4,17): error TS2741: Property 'emprestar' is missing in type 'Exemplar' but required in type 'Emprestavel'.

I, segregação de interfaces: nenhum cliente deve depender de métodos que não usa. Um relatório que só conta empréstimos não deve receber um repositório com cinco métodos, porque o teste teria de implementar os cinco:

    export interface RepositorioDaBiblioteca {
      leitores(): readonly Leitor[];
      emprestimos(): readonly Emprestimo[];
      guardarEmprestimo(e: Emprestimo): void;
      apagarLeitor(id: number): void;
      registarPagamento(p: Pagamento): void;
    }

Depois, `emprestimosDoMes` recebe uma `FonteDeEmprestimos`, com um só método, `emprestimos()`. O exemplo 02 mostra `Empréstimos de novembro: 3`, e o teste passa-lhe um objeto literal de uma linha.

D, inversão de dependências: os módulos de alto nível (as regras) não dependem dos de baixo nível (a base de dados, o relógio do sistema); ambos dependem de abstrações, que pertencem a quem as usa. É a secção «Injeção de dependências», no fim desta aula.

## DRY, KISS e YAGNI

| Princípio | Origem | O que pede | Na Biblioteca |
|---|---|---|---|
| DRY, não te repitas | Hunt e Thomas, The Pragmatic Programmer (1999) | Cada conhecimento tem uma só representação | O teto da multa está em `REGRAS.multaMaximaCent`, não espalhado em `500` |
| KISS, mantém simples | Associado ao engenheiro Kelly Johnson; registado na Marinha dos EUA em 1960 | A solução mais simples que resolve o problema | Uma tabela de transições em vez de uma hierarquia de classes de estados |
| YAGNI, não vais precisar | XP; Ron Jeffries | Não construir hoje o que só se imagina para amanhã | Nada de suporte a várias bibliotecas «para o caso de» a câmara abrir outra |

**ATENÇÃO:** o DRY fala de conhecimento, não de texto igual. O prazo do empréstimo e o prolongamento da renovação são ambos 14 dias, mas são duas regras: se a câmara mudar a renovação para 7 dias, o empréstimo não muda. Juntar código só porque se parece cria um acoplamento entre regras que mudam por razões diferentes. O `REGRAS` do módulo 00 ainda tem só `prazoDias`, e o exemplo do módulo 02 usa-o para as duas: no dia em que a renovação mudar, o primeiro passo é dar-lhe uma constante própria.

## Composição em vez de herança

O livro Design Patterns (1994) recomendava preferir a composição de objetos à herança de classes. A herança fixa as combinações no momento em que se escrevem as classes:

    class LeitorBase {
      limite = 5;
      multaPorDiaCent = 20;
    }
    class LeitorEstudante extends LeitorBase {
      override limite = 8;
    }
    class LeitorInfantil extends LeitorBase {
      override limite = 3;
      override multaPorDiaCent = 10;
    }

E o estudante com isenção de multas? E o infantil com limite alargado nas férias? Cada combinação é uma classe nova. Com composição, o leitor tem uma política, e as políticas combinam-se com funções:

    export interface Politica {
      limite: number;
      multaPorDiaCent: number;
    }
    export const estudante: Politica = { limite: 8, multaPorDiaCent: 20 };
    export const comIsencao = (p: Politica): Politica => ({
      ...p,
      multaPorDiaCent: 0,
    });
    export const bruno = { nome: "Bruno Costa", politica: comIsencao(estudante) };

## Lei de Deméter

A lei de Deméter, proposta por Ian Holland na Northeastern University em 1987, diz que um objeto só deve falar com os seus vizinhos diretos: os seus campos, os seus parâmetros e o que ele próprio cria. Na prática, desconfia de cadeias de pontos que atravessam objetos:

    // Antes: o balcão percorre a estrutura de três objetos.
    return leitor.emprestimoAtivo().exemplar.livro.titulo;

    // Depois: pergunta a quem sabe.
    return catalogo.tituloDoExemplar(e.exemplarId);

A versão de antes acopla o balcão à forma do empréstimo, do exemplar e do livro: se o título passar a vir do catálogo externo (módulo 05), o balcão parte. Uma cadeia sobre dados simples (`r.emprestimo.dataLimite`) não é um problema; é a navegação por objetos de outros módulos que é.

## Separação de responsabilidades

Edsger Dijkstra usou a expressão separação de responsabilidades (separation of concerns) num texto de 1974, On the Role of Scientific Thought: para pensar bem num aspeto, isola-se dos outros. No código da Biblioteca, isso dá três camadas que vais reencontrar na arquitetura hexagonal do módulo 12: as regras do negócio (multas, bloqueios, renovações), que não sabem que existe HTTP nem base de dados; a coordenação dos casos de uso (requisitar, devolver); e os detalhes técnicos (o relógio, o repositório, o email, o ecrã).

## Injeção de dependências

Uma regra que faz `new Date()` lá dentro não se consegue testar para o dia 17, e um serviço que cria o seu próprio repositório não se consegue testar sem ele. A injeção de dependências, nome dado por Martin Fowler num artigo de 2004, inverte isso: o serviço declara do que precisa, em interfaces, e alguém de fora entrega-lhe as implementações. No exemplo 03:

    export interface Relogio {
      hoje(): string;
    }

    export class ServicoDeEmprestimos {
      // As dependências entram pelo construtor: o serviço não as cria.
      constructor(
        private readonly relogio: Relogio,
        private readonly repositorio: RepositorioDeEmprestimos,
      ) {}

O bloco principal é a raiz de composição, o único sítio que escolhe as implementações (um relógio fixo em 2026-12-15 e um repositório em memória). Executa com bun run 04-Principios-de-Design/exemplos/03-injecao.ts:

    P11: E02 para Ana Ferreira até 2026-12-29
    Eva Rodrigues: recusado, tem um empréstimo em atraso

Nos testes, cada um escolhe o seu dia. O Henrique tem o P10 com data-limite 2026-12-16; o mesmo pedido é aceite no dia 16 e recusado no dia 17:

    const relogioEm = (dia: string): Relogio => ({ hoje: () => dia });

    test("o mesmo leitor fica em atraso se o relógio avançar", () => {
      // P10 do Henrique tem data-limite 2026-12-16.
      expect(servicoEm("2026-12-16").requisitar(leitor(8), "E03").ok).toBe(true);
      expect(servicoEm("2026-12-17").requisitar(leitor(8), "E03")).toEqual({
        ok: false,
        motivo: "tem um empréstimo em atraso",
      });
    });

Corre bun test 04-Principios-de-Design/exemplos (mostro só os testes do serviço e o fim):

    (pass) ServicoDeEmprestimos > a data-limite conta a partir do dia do relógio [0.43ms]
    (pass) ServicoDeEmprestimos > o mesmo leitor fica em atraso se o relógio avançar [0.10ms]
    (pass) ServicoDeEmprestimos > o repositório guarda o empréstimo criado [0.04ms]
    ...
     6 pass
     0 fail

Não precisas de nenhuma biblioteca de injeção: um construtor com interfaces chega. O relógio verdadeiro (`{ hoje: () => new Date().toISOString().slice(0, 10) }`) só aparece na raiz de composição.

## Resumo

| Princípio | Para que serve | Exemplo |
|---|---|---|
| Ocultação de informação | Cada módulo guarda um segredo que pode mudar | O cálculo da multa num só sítio |
| Responsabilidade única | Uma razão para mudar | Calcular, decidir e escrever separados |
| Aberto e fechado | Estender sem modificar | Uma regra de bloqueio nova na lista |
| Substituição de Liskov | Subtipos sem surpresas | `Emprestavel` só para o que se empresta |
| Segregação de interfaces | Dependências pequenas | `FonteDeEmprestimos` com um método |
| Inversão e injeção de dependências | Regras testáveis e independentes dos detalhes | Relógio e repositório no construtor |
| DRY, KISS, YAGNI | Uma fonte por conhecimento, simples, só o preciso | `REGRAS.multaMaximaCent` |
| Composição em vez de herança | Combinar comportamentos sem explosão de classes | `comIsencao(estudante)` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| `new Date()` dentro de uma regra | Parece inofensivo | Injeta um relógio ou passa a data por parâmetro |
| Subclasse que lança «não suportado» | Reutilizar código da classe-mãe | Separa as interfaces; o que não faz, não promete |
| Juntar código parecido de regras diferentes | DRY mal entendido | Junta conhecimento, não texto |
| Abstrações «para o futuro» | Medo de mudar depois | YAGNI: abstrai quando aparecer o segundo caso real |

## Exercícios

**PRATICAR:** faz os exercícios 17 a 20 no módulo 15 e confere as soluções no módulo 17.

## Fontes e leituras

- [Information hiding (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Information_hiding)
- [Coupling (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Coupling_%28computer_programming%29)
- [Cohesion (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Cohesion_%28computer_science%29)
- [SOLID (Wikipédia em inglês)](https://en.wikipedia.org/wiki/SOLID)
- [Liskov substitution principle (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Liskov_substitution_principle)
- [Open–closed principle (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Open%E2%80%93closed_principle)
- [Don't repeat yourself (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Don%27t_repeat_yourself)
- [KISS principle (Wikipédia em inglês)](https://en.wikipedia.org/wiki/KISS_principle)
- [Composition over inheritance (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Composition_over_inheritance)
- [Law of Demeter (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Law_of_Demeter)
- [Separation of concerns (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Separation_of_concerns)
- [Inversion of Control Containers and the Dependency Injection pattern (Martin Fowler)](https://martinfowler.com/articles/injection.html)
