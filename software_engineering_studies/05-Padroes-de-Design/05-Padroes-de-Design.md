# 05 Padrões de design

Um padrão de design é uma solução conhecida para um problema que se repete, com um nome que a equipa partilha. Dizer «isto é um Adapter» poupa um quarto de hora de explicação numa revisão de código. Nesta aula vês de onde vêm os padrões, seis deles aplicados à Biblioteca (Strategy, Observer, Factory, Adapter, Decorator e Repository), o Singleton e a razão por que é muitas vezes um antipadrão, as versões leves com funções do TypeScript e, sobretudo, quando não usar um padrão. Do módulo 04 precisas das interfaces, da composição e da injeção de dependências: os padrões são esses princípios aplicados a problemas concretos. Os exemplos estão na pasta `exemplos/`.

## O que é um padrão

A ideia veio da arquitetura. Em A Pattern Language (1977), Christopher Alexander e os coautores descreveram 253 padrões para cidades, edifícios e casas: cada um apresenta um problema e uma solução que se pode aplicar muitas vezes sem nunca a repetir igual. Em 1994, Erich Gamma, Richard Helm, Ralph Johnson e John Vlissides (o Gang of Four, ou GoF) publicaram Design Patterns: Elements of Reusable Object-Oriented Software, com 23 padrões para software orientado a objetos, em três famílias:

| Família | Para que serve | Padrões do livro |
|---|---|---|
| Criação (5) | Criar objetos sem fixar a classe concreta | Abstract Factory, Builder, Factory Method, Prototype, Singleton |
| Estrutura (7) | Juntar objetos em estruturas maiores | Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy |
| Comportamento (11) | Distribuir responsabilidades e comunicação | Chain of Responsibility, Command, Interpreter, Iterator, Mediator, Memento, Observer, State, Strategy, Template Method, Visitor |

Um padrão não é código para copiar: é um nome, um problema, uma solução e as consequências (o que ganhas e o que pagas). O livro tem exemplos em C++ e Smalltalk; em TypeScript, várias soluções ficam mais curtas, porque as funções são valores.

## Strategy: a multa por tipo de leitor

Problema: o cálculo da multa varia com o tipo de leitor, e a câmara pode criar tipos novos. Solução: uma família de algoritmos com a mesma interface, escolhida por quem usa, sem `if` nem `switch` espalhados. O exemplo 01:

    export interface PoliticaDeMulta {
      readonly nome: string;
      calcular(diasDeAtraso: number): number;
    }

    export class MultaPorDia implements PoliticaDeMulta {
      constructor(
        readonly nome: string,
        private readonly centPorDia: number,
        private readonly maximoCent: number,
      ) {}
      calcular(diasDeAtraso: number): number {
        return Math.min(diasDeAtraso * this.centPorDia, this.maximoCent);
      }
    }

Um objeto `POLITICAS` liga cada tipo de leitor à sua estratégia, e `multaDoEmprestimo(politica, dataLimite, dataFim)` usa-a sem saber qual é. Em TypeScript, uma estratégia também pode ser só uma função: `export const amnistia: CalculoDeMulta = () => 0;`. Executa com bun run 05-Padroes-de-Design/exemplos/01-strategy.ts:

    P02 Bruno Costa (estudante): 140 cêntimos
    P05 Carla Mendes (adulto): 60 cêntimos
    P08 Gabriela Lopes (adulto): 500 cêntimos
    P04 Eva Rodrigues (estudante): 140 cêntimos
    P10 devolvido a 2026-12-20 (infantil): 40 cêntimos
    Com a amnistia, 47 dias de atraso: 0 cêntimos

## Observer: avisar quando a reserva fica disponível

Problema: quando um exemplar reservado é devolvido, várias partes querem saber (os avisos ao leitor, o registo, as estatísticas), e a devolução não deve conhecer nenhuma delas. Solução: um sujeito guarda uma lista de observadores e avisa-os todos quando acontece o evento. No exemplo 02, o sujeito é um `Canal` genérico, e `subscrever` devolve a função que cancela a subscrição:

    export class Canal<E> {
      #observadores: Observador<E>[] = [];

      subscrever(o: Observador<E>): () => void {
        this.#observadores.push(o);
        return () => {
          this.#observadores = this.#observadores.filter((x) => x !== o);
        };
      }

      publicar(evento: E): void {
        for (const o of this.#observadores) o(evento);
      }
    }

Executa com bun run 05-Padroes-de-Design/exemplos/02-observer.ts:

    Email para carla.mendes@exemplo.pt: «A Cidade e as Serras» guardado até 2026-12-18
    [registo] R01 disponível
    Balcão: avisar Diogo Martins em pessoa (Mensagem)
    [registo] R04 disponível
    Avisos contados antes de cancelar a subscrição: 1

Acrescentar um observador novo (um SMS, um painel no balcão) não muda a devolução nem os outros observadores. O preço: o fluxo fica menos visível, porque quem publica não sabe quem reage, e um observador lento atrasa os outros (o módulo 12 leva esta ideia para a arquitetura orientada a eventos).

## Factory: escolher o notificador

Repara na diferença entre a Carla e o Diogo na saída acima. O Diogo, leitor infantil, não tem email, e o aviso vai para o balcão. Quem decide é uma fábrica: uma função que escolhe e cria o objeto certo, para que o resto do código peça um `Notificador` sem saber qual vem:

    export function criarNotificador(leitor: Leitor): Notificador {
      if (leitor.email === null) {
        const nome = leitor.nome;
        return {
          avisar: (e) => `Balcão: avisar ${nome} em pessoa (${e.titulo})`,
        };
      }
      const email = leitor.email;
      return {
        avisar: (e) =>
          `Email para ${email}: «${e.titulo}» guardado até ${e.guardadoAte}`,
      };
    }

O Factory Method do GoF faz o mesmo com uma subclasse que decide o que criar; em TypeScript, uma função chega na maioria dos casos. A fábrica é o único sítio que conhece as implementações, e é aí que entra o notificador por SMS quando existir.

## Adapter: um catálogo externo com outro formato

Problema: a Biblioteca quer pesquisar também num catálogo nacional (aqui imaginado), que devolve registos com outros nomes e outra estrutura (`title`, `authors` como lista de objetos, `firstPublished` como texto, `subjects` em inglês). Solução: um adaptador que implementa a interface que a Biblioteca já conhece e traduz para a do outro sistema. O exemplo 03:

    export class CatalogoNacionalAdapter implements FonteDeLivros {
      constructor(private readonly cliente: ClienteDoCatalogoNacional) {}

      procurar(termo: string): readonly Livro[] {
        return this.cliente.search(termo).map((r) => ({
          id: r.codigo,
          titulo: r.title,
          autor: r.authors.map((a) => a.name).join(" e "),
          ano: Number.parseInt(r.firstPublished.slice(0, 4), 10),
          genero: GENEROS[r.subjects[0] ?? ""] ?? "outro",
        }));
      }
    }

Com um cliente falso em memória no lugar do serviço verdadeiro, o catálogo local e o externo ficam na mesma lista de `FonteDeLivros`, e a pesquisa por «Saramago» devolve os dois livros locais (L08 e L09) e os dois do catálogo nacional (CN-0001 e CN-0002), todos no mesmo formato. Se o catálogo nacional mudar o formato, só o adaptador muda; no módulo 12 vais ver que é este o papel dos adaptadores na arquitetura hexagonal.

## Decorator: registo e cache

Problema: queres registar as pesquisas e guardar os resultados em cache, sem mexer no catálogo e sem misturar as três responsabilidades. Solução: um objeto com a mesma interface que envolve o original e acrescenta comportamento antes ou depois de lhe passar o pedido. O exemplo 04 tem um decorador em forma de classe (`ComRegisto`) e outro em forma de função:

    export function comCache(interior: FonteDeLivros): FonteDeLivros {
      const cache = new Map<string, readonly Livro[]>();
      return {
        procurar(termo) {
          const chave = termo.toLowerCase();
          const guardado = cache.get(chave);
          if (guardado !== undefined) return guardado;
          const resultado = interior.procurar(termo);
          cache.set(chave, resultado);
          return resultado;
        },
      };
    }

Os decoradores empilham-se, e a ordem conta. Executa com bun run 05-Padroes-de-Design/exemplos/04-decorator.ts:

    Registo por fora da cache:
      [registo] procurar("Eça"): 2 resultados
      [registo] procurar("eça"): 2 resultados
      [registo] procurar("Pessoa"): 1 resultado
      pesquisas no catálogo: 2
    Registo por dentro da cache:
      [registo] procurar("Eça"): 2 resultados
      [registo] procurar("Pessoa"): 1 resultado
      pesquisas no catálogo: 2

Por fora, o registo vê todos os pedidos; por dentro, só os que a cache não respondeu. Nos dois casos, o catálogo só pesquisou duas vezes.

## Repository: uma coleção de empréstimos

O Repository vem de Patterns of Enterprise Application Architecture, de Martin Fowler (2002), na descrição escrita por Edward Hieatt e Rob Mee, e não do GoF: faz a mediação entre o domínio e a forma de guardar os dados, com uma interface parecida com a de uma coleção. O domínio pede «os empréstimos ativos do leitor 2» e não sabe se a resposta vem de uma lista, de um mapa ou de uma base de dados:

    export interface RepositorioDeEmprestimos {
      porId(id: string): Emprestimo | undefined;
      ativosDoLeitor(leitorId: number): readonly Emprestimo[];
      guardar(e: Emprestimo): void;
    }

O exemplo 05 tem duas implementações, uma em lista e outra em mapa, que devolvem e guardam cópias: mudar um empréstimo lido não muda o repositório até alguém chamar `guardar`. Os testes são os mesmos para as duas, com `describe.each`, e é isso que garante que se trocam sem surpresas. No projeto final (módulo 14), um repositório com bun:sqlite fica atrás de uma interface como esta. Corre bun test 05-Padroes-de-Design/exemplos (mostro só os testes do repositório em mapa e o fim):

    (pass) Repository em mapa > encontra pelo identificador [0.13ms]
    (pass) Repository em mapa > lista só os empréstimos ativos do leitor [0.15ms]
    (pass) Repository em mapa > mudar um objeto lido não muda o repositório [0.01ms]
    (pass) Repository em mapa > guardar um id que já existe substitui [0.05ms]
    ...
     16 pass
     0 fail

## Singleton, padrões leves e quando não usar

O Singleton garante uma só instância de uma classe e dá um ponto de acesso global a ela. Parece arrumado, mas é estado global com outro nome:

    export class Configuracao {
      static #instancia: Configuracao | undefined;
      private constructor(readonly hoje: string) {}

      static obter(): Configuracao {
        Configuracao.#instancia ??= new Configuracao(
          new Date().toISOString().slice(0, 10),
        );
        return Configuracao.#instancia;
      }
    }

Uma regra que chame `Configuracao.obter().hoje` tem uma dependência escondida: não se vê na assinatura, os testes não conseguem escolher o dia e o resultado depende da ordem em que os testes correm. Se precisas de uma só instância, cria-a uma vez na raiz de composição e injeta-a (módulo 04); um módulo ES já é avaliado uma só vez, por isso uma constante exportada chega para valores imutáveis.

Em 1998, Peter Norvig mostrou que 16 dos 23 padrões do livro, pensado sobretudo para C++, ficam mais simples ou desaparecem com recursos de linguagens como Lisp ou Dylan. Em TypeScript, onde as funções são valores, vários ficam mais leves:

| Padrão | Versão com classes | Versão leve em TypeScript |
|---|---|---|
| Strategy | Interface e uma classe por algoritmo | Uma função passada por parâmetro |
| Observer | Interface Observador e classe Sujeito | Uma lista de funções e um `subscrever` que devolve o cancelamento |
| Factory | Subclasses que decidem o que criar | Uma função que devolve um objeto literal |
| Decorator | Classe que implementa a interface e envolve outra | Uma função que recebe e devolve a interface |

Quando não usar um padrão: quando só há um caso (uma estratégia com uma só implementação é um `if` com mais passos), quando o problema não existe ainda (YAGNI) e quando a equipa não conhece o padrão e o nome deixa de ajudar. Um padrão justifica-se quando a variação é real e já apareceu pelo menos duas vezes.

## Resumo

| Padrão | Para que serve | Na Biblioteca |
|---|---|---|
| Strategy | Trocar o algoritmo sem mudar quem o usa | A multa por tipo de leitor |
| Observer | Avisar quem quiser saber, sem o conhecer | Reserva disponível: aviso, registo, estatísticas |
| Factory | Escolher e criar o objeto certo num só sítio | Email ou aviso ao balcão |
| Adapter | Usar um sistema com outra interface | O catálogo nacional como `FonteDeLivros` |
| Decorator | Acrescentar comportamento sem mexer no original | Registo e cache das pesquisas |
| Repository | Tratar os dados guardados como uma coleção | Empréstimos em lista, em mapa ou em SQLite |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| Singleton para tudo o que é «único» | É fácil de chamar de qualquer sítio | Cria na raiz de composição e injeta |
| Decoradores pela ordem errada | A ordem parece indiferente | Decide o que cada camada deve ver e testa a combinação |
| Repositório que devolve os objetos internos | Devolver a referência é mais rápido | Devolve cópias ou objetos imutáveis; guarda só com `guardar` |

## Exercícios

**PRATICAR:** faz os exercícios 21 a 24 no módulo 15 e confere as soluções no módulo 17.

## Fontes e leituras

- [Design Patterns (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Design_Patterns)
- [A Pattern Language (Wikipédia em inglês)](https://en.wikipedia.org/wiki/A_Pattern_Language)
- [Catálogo de padrões de design (Refactoring.Guru)](https://refactoring.guru/design-patterns/catalog)
- [Strategy (Refactoring.Guru)](https://refactoring.guru/design-patterns/strategy)
- [Observer (Refactoring.Guru)](https://refactoring.guru/design-patterns/observer)
- [Factory Method (Refactoring.Guru)](https://refactoring.guru/design-patterns/factory-method)
- [Adapter (Refactoring.Guru)](https://refactoring.guru/design-patterns/adapter)
- [Decorator (Refactoring.Guru)](https://refactoring.guru/design-patterns/decorator)
- [Repository (Martin Fowler, catálogo de P of EAA)](https://martinfowler.com/eaaCatalog/repository.html)
- [Singleton pattern (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Singleton_pattern)
