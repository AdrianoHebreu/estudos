# 03 Modelação e design do domínio

Um modelo é uma simplificação que deixa de fora o que não interessa para pensar melhor no que interessa. Nesta aula vês para que servem os modelos, os quatro diagramas de UML que mais se usam (escritos em texto, em Mermaid), o modelo do domínio da Biblioteca, o essencial do Domain-Driven Design e, sobretudo, como pôr o modelo dentro dos tipos do TypeScript: identificadores que não se confundem, estados que não se misturam e uma máquina de estados que recusa transições proibidas. Do módulo 02 precisas das histórias e dos critérios de aceitação; do 00, dos tipos de `biblioteca.ts`. Os exemplos estão na pasta `exemplos/`.

## Para que servem os modelos

Um modelo serve para três coisas: comunicar (a equipa e os bibliotecários olham para o mesmo desenho), raciocinar (descobrir um caso esquecido antes de o programar) e documentar (quem chega daqui a um ano percebe a estrutura). Cada modelo responde a uma pergunta e esconde o resto: o diagrama de classes não diz nada sobre a ordem das chamadas, e o diagrama de sequência não diz que campos tem um leitor. O erro mais comum é querer um modelo que diga tudo; o segundo é desenhar modelos que ninguém volta a abrir. Um modelo pequeno, guardado no repositório ao lado do código e atualizado com ele, vale mais do que um documento completo que envelheceu.

## UML essencial, em texto

A UML (Unified Modeling Language) juntou nos anos 1990 as notações de Grady Booch, James Rumbaugh e Ivar Jacobson. Foi adotada como norma pelo Object Management Group (OMG) em 1997, e a versão atual é a 2.5.1, de dezembro de 2017. Tem catorze tipos de diagrama, mas no dia a dia usam-se quatro:

| Diagrama | Responde a | Na Biblioteca |
|---|---|---|
| Casos de uso | Quem usa o sistema e para quê? | O leitor requisita, renova e reserva; o bibliotecário devolve e regista pagamentos |
| Classes | Que conceitos existem e como se ligam? | Um livro tem vários exemplares; um leitor faz empréstimos |
| Sequência | Que mensagens trocam as partes, e por que ordem? | O balcão pede ao serviço de empréstimos que verifique o leitor |
| Estados | Por que estados passa um objeto e o que o faz mudar? | Um exemplar passa de disponível a emprestado |

Desenhar à mão numa ferramenta gráfica tem um custo: o desenho sai do repositório e desatualiza-se. O Mermaid descreve diagramas em texto, que se guarda com o código e se revê num pull request como qualquer outra alteração. O GitHub e muitos editores mostram-no já desenhado. Neste curso, os diagramas ficam em texto (o gerador do Word não os desenha).

## O modelo do domínio da Biblioteca

O diagrama de classes do domínio, em Mermaid:

    classDiagram
        Livro "1" --> "1..*" Exemplar : tem
        Leitor "1" --> "0..*" Emprestimo : faz
        Exemplar "1" --> "0..*" Emprestimo : é levado em
        Leitor "1" --> "0..*" Reserva : faz
        Livro "1" --> "0..*" Reserva : é pedido em
        Leitor "1" --> "0..*" Pagamento : faz

A distinção mais importante do modelo é entre Livro e Exemplar. O livro é a obra (Os Lusíadas); o exemplar é a cópia física com etiqueta (E01, E02). Empresta-se um exemplar, mas reserva-se um livro: a Carla quer A Cidade e as Serras, qualquer cópia serve. Confundir os dois era um erro de modelo que nenhum teste de unidade apanharia. O diagrama de sequência da requisição mostra quem fala com quem:

    sequenceDiagram
        actor Leitor
        participant Balcao as Balcão
        participant Servico as Serviço de empréstimos
        participant Repo as Repositório
        Leitor->>Balcao: requisitar E02
        Balcao->>Servico: requisitar(leitor 1, E02, hoje)
        Servico->>Repo: empréstimos e multas do leitor 1
        Repo-->>Servico: 1 empréstimo ativo, nada por pagar
        Servico->>Repo: guardar empréstimo e E02 emprestado
        Servico-->>Balcao: data-limite 2026-12-29

## Domain-Driven Design essencial

O Domain-Driven Design (DDD) vem do livro de Eric Evans, Domain-Driven Design: Tackling Complexity in the Heart of Software (2003). A ideia central é que o código deve falar a língua do negócio. A linguagem ubíqua é o vocabulário partilhado por quem conhece o negócio e por quem programa, usado nas conversas, nos testes e nos nomes do código:

| Termo | Significado na Biblioteca | Não confundir com |
|---|---|---|
| Exemplar | Cópia física de um livro, com etiqueta | Livro, a obra |
| Requisitar | Levar um exemplar para casa | Reservar, ficar na fila por um livro |
| Data-limite | Último dia sem multa | Data do empréstimo |
| Renovar | Prolongar 14 dias a data-limite | Requisitar outra vez |

O DDD distingue entidades de objetos de valor. Uma entidade tem identidade própria, que se mantém quando os atributos mudam: o leitor 3 continua a ser a Carla se mudar de email. Um objeto de valor define-se só pelos seus atributos e é imutável: 140 cêntimos são iguais a quaisquer outros 140 cêntimos, e o intervalo de 2026-12-01 a 2026-12-15 é igual a qualquer outro intervalo com as mesmas datas.

Um agregado é um grupo de objetos que muda em conjunto, com uma raiz por onde passam todas as alterações, para garantir as invariantes (as regras que têm de ser sempre verdade). Se o limite de 5 empréstimos ativos de um adulto tiver de ser sempre verdade, todos os empréstimos novos passam pela raiz que o verifica, e nenhum código os acrescenta por fora.

Um contexto delimitado é uma fronteira dentro da qual cada termo tem um só significado. Num sistema grande, a mesma palavra quer dizer coisas diferentes em partes diferentes, e o DDD aceita isso em vez de forçar um modelo único:

| Contexto | O que é um «leitor» aqui | O que interessa |
|---|---|---|
| Catálogo | Não aparece | Títulos, autores, géneros |
| Empréstimos | Alguém com tipo, limite e bloqueios | Exemplares, datas, renovações |
| Pagamentos | Um devedor | Valores em cêntimos, pagamentos |
| Avisos | Um contacto | Email, ou aviso ao balcão se não houver |

## Identificadores com tipos de marca

Nos tipos do módulo 00, o leitor é um `number` e o livro e o exemplar são `string`. Nada impede passar o identificador de um livro onde se espera o de um exemplar: ambos são texto. Um tipo de marca acrescenta ao tipo uma etiqueta que só o verificador vê. O exemplo 01:

    declare const marca: unique symbol;
    type Marca<T, M extends string> = T & { readonly [marca]: M };

    export type LeitorId = Marca<number, "LeitorId">;
    export type LivroId = Marca<string, "LivroId">;
    export type ExemplarId = Marca<string, "ExemplarId">;

    export function exemplarId(texto: string): ExemplarId {
      if (!/^E\d{2}$/.test(texto)) throw new Error(`exemplar inválido: ${texto}`);
      return texto as ExemplarId;
    }

    export function requisitar(leitor: LeitorId, exemplar: ExemplarId): string {
      return `O leitor ${leitor} requisitou o exemplar ${exemplar}`;
    }

Os construtores (`leitorId`, `livroId`, `exemplarId`) são o único sítio com `as`, e por isso o único sítio onde se valida o formato. Executa com bun run 03-Modelacao-do-Dominio/exemplos/01-identificadores.ts:

    O leitor 1 requisitou o exemplar E02
    Aceite: E14
    Recusado: exemplar inválido: L03
    Recusado: exemplar inválido: e2

Num ficheiro de rascunho (fora de `exemplos/`, porque não passa na verificação), troca os argumentos de propósito: `requisitar(leitorId(1), livroId("L03"))` e `requisitar(exemplarId("E02"), leitorId(1))`. O bun check apanha os dois erros sem executar nada:

    03-Modelacao-do-Dominio/rascunho/troca.ts(8,25): error TS2345: Argument of type 'LivroId' is not assignable to parameter of type 'ExemplarId'.
      Type 'LivroId' is not assignable to type '{ readonly [marca]: "ExemplarId"; }'.
        Types of property '[marca]' are incompatible.
          Type '"LivroId"' is not assignable to type '"ExemplarId"'.
    03-Modelacao-do-Dominio/rascunho/troca.ts(9,12): error TS2345: Argument of type 'ExemplarId' is not assignable to parameter of type 'LeitorId'.
      Type 'ExemplarId' is not assignable to type 'number'.
    Found 2 errors in 1 file, checked 1 file [25.92ms]

## Tornar impossíveis os estados ilegais

O tipo `Emprestimo` do módulo 00 aceita estados que não existem no negócio: `renovacoes: 7`, ou uma data de devolução anterior à do empréstimo. A expressão «tornar impossíveis os estados ilegais» (make illegal states unrepresentable) foi divulgada por Yaron Minsky num artigo de 2011 do blogue da Jane Street: em vez de verificar em todo o lado se os campos combinam, desenha-se o tipo para que as combinações erradas não se consigam escrever. No exemplo 02, cada estado tem só os seus campos, e o campo `estado` discrimina-os:

    export interface EmprestimoAtivo extends Comum {
      estado: "ativo";
      dataLimite: string;
      renovacoes: 0 | 1;
    }

    export interface EmprestimoDevolvido extends Comum {
      estado: "devolvido";
      dataLimite: string;
      dataDevolucao: string;
    }

    export type Emprestimo = EmprestimoAtivo | EmprestimoDevolvido;

A função `paraModelo` converte os dados soltos no modelo e recusa o que é ilegal; a função `situacao` trata cada estado num `switch`, e o ramo `default` chama `impossivel(e)`, que só aceita `never`. Executa com bun run 03-Modelacao-do-Dominio/exemplos/02-emprestimo.ts:

    P01 devolvido a 2026-10-14
    P02 devolvido a 2026-11-10
    P03 devolvido a 2026-11-16
    P04 ativo, 7 dias de atraso
    P05 devolvido a 2026-12-12
    P06 ativo, até 2026-12-15
    P07 ativo, até 2026-12-19
    P08 devolvido a 2026-12-01
    P09 ativo, até 2026-12-24
    P10 ativo, até 2026-12-16
    Recusado: P04: não pode ter 7 renovações

O ganho vê-se no bun check. Ler `e.dataDevolucao` sem saber o estado deixa de compilar:

    03-Modelacao-do-Dominio/rascunho/campo.ts(4,12): error TS2339: Property 'dataDevolucao' does not exist on type 'Emprestimo'.
      Property 'dataDevolucao' does not exist on type 'EmprestimoAtivo'.
    Found 1 error in 1 file, checked 1 file [25.84ms]

E se um dia acrescentares o estado `"perdido"` à união e te esqueceres de o tratar no `switch`, o `impossivel(e)` acusa-o, em vez de o sistema mostrar «undefined» a um bibliotecário:

    03-Modelacao-do-Dominio/rascunho/perdido.ts(80,25): error TS2345: Argument of type 'EmprestimoPerdido' is not assignable to parameter of type 'never'.
    Found 1 error in 1 file, checked 1 file [25.29ms]

## A máquina de estados do exemplar

Um exemplar está sempre num de quatro estados, e só certos eventos o fazem mudar. O exemplo 03 guarda as transições numa tabela tipada: o que não está na tabela não é permitido.

    export const TRANSICOES: Record<
      EstadoDoExemplar,
      Partial<Record<Evento, EstadoDoExemplar>>
    > = {
      disponivel: { requisitar: "emprestado", enviarParaReparacao: "em_reparacao" },
      emprestado: { devolver: "disponivel", devolverComReserva: "reservado" },
      reservado: { levantarReserva: "emprestado", expirarReserva: "disponivel" },
      em_reparacao: { voltarDaReparacao: "disponivel" },
    };

A função `transitar(estado, evento)` devolve o novo estado ou um erro, e `paraMermaid()` gera o diagrama de estados a partir da tabela, por isso o desenho nunca desatualiza. Executa com bun run 03-Modelacao-do-Dominio/exemplos/03-exemplar.ts:

    E05: emprestado --devolverComReserva--> reservado
    E05: reservado --levantarReserva--> emprestado
    E07: requisitar não é permitido no estado em_reparacao
    stateDiagram-v2
        [*] --> disponivel
        disponivel --> emprestado: requisitar
        disponivel --> em_reparacao: enviarParaReparacao
        emprestado --> disponivel: devolver
        emprestado --> reservado: devolverComReserva
        reservado --> emprestado: levantarReserva
        reservado --> disponivel: expirarReserva
        em_reparacao --> disponivel: voltarDaReparacao

Os testes ao lado usam `test.each` para as transições permitidas e proibidas e verificam que todos os estados se alcançam a partir de disponível. Corre bun test 03-Modelacao-do-Dominio/exemplos (mostro só o fim):

    ...
     12 pass
     0 fail
    Ran 12 tests across 1 file. [19.00ms]

### Caso real: Therac-25 (1985 a 1987)

O Therac-25, da Atomic Energy of Canada Limited, era um acelerador para radioterapia controlado por computador. Entre 1985 e 1987 esteve envolvido em pelo menos seis acidentes em que doentes receberam doses até 250 vezes acima do normal, com mortes e ferimentos graves. Os modelos anteriores tinham bloqueios físicos que impediam disparar o feixe de alta corrente sem o alvo no sítio; no Therac-25 esses bloqueios foram substituídos por verificações em software. Uma das falhas acontecia quando o operador escolhia o modo de raios X e o corrigia para o modo de eletrões em menos de 8 segundos: a máquina ficava num estado que não devia existir, com a energia de um modo e a posição do outro. Outra vinha de uma variável de controlo que era incrementada em vez de posta a um valor fixo e que, ao transbordar, voltava a zero e desligava uma verificação. As mensagens de erro diziam só «MALFUNCTION» e um número. A investigação de Nancy Leveson (1993) apontou também a reutilização de código cujos defeitos os bloqueios físicos escondiam e a falta de revisão independente. A lição para a modelação: os estados perigosos têm de ser impossíveis por construção, de preferência em mais de uma camada, e não apenas improváveis.

## Resumo

| Conceito ou prática | Para que serve | Exemplo |
|---|---|---|
| Diagrama de classes | Conceitos e ligações | Um livro tem vários exemplares |
| Diagrama de estados | Estados e eventos que os mudam | Disponível, emprestado, reservado |
| Linguagem ubíqua | Mesmas palavras no negócio e no código | Exemplar, requisitar, data-limite |
| Entidade e objeto de valor | Identidade própria ou definido pelos valores | Leitor 3; 140 cêntimos |
| Agregado | Garantir invariantes através de uma raiz | Limite de empréstimos ativos |
| Tipo de marca | Identificadores que não se trocam | `ExemplarId` |
| União discriminada | Cada estado com os seus campos | `estado: "ativo"` |
| Máquina de estados | Transições permitidas numa tabela | `transitar("em_reparacao", "requisitar")` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| Confundir livro e exemplar | Na conversa diz-se «levei um livro» | Fixa os termos na linguagem ubíqua e usa-os no código |
| Campos opcionais para tudo | Parece flexível | Uma união discriminada, um tipo por estado |
| Identificadores como texto ou número simples | É o que vem da base de dados | Tipos de marca com construtores que validam |
| `switch` sem verificação de exaustividade | O código compila na mesma | Ramo `default` com uma função que aceita `never` |
| Mudar o estado com atribuições soltas | É mais curto | Uma tabela de transições e uma função que a aplica |

## Exercícios

**PRATICAR:** faz os exercícios 13 a 16 no módulo 15 e confere as soluções no módulo 17.

## Fontes e leituras

- [Unified Modeling Language (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Unified_Modeling_Language)
- [About the Unified Modeling Language Specification 2.5.1 (OMG)](https://www.omg.org/spec/UML/2.5.1/About-UML)
- [Creating diagrams (GitHub Docs)](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams)
- [Mermaid: diagramas de estados](https://mermaid.js.org/syntax/stateDiagram.html)
- [Domain-driven design (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Domain-driven_design)
- [Ubiquitous Language (Martin Fowler)](https://martinfowler.com/bliki/UbiquitousLanguage.html)
- [Bounded Context (Martin Fowler)](https://martinfowler.com/bliki/BoundedContext.html)
- [Effective ML Revisited (Yaron Minsky, Jane Street)](https://blog.janestreet.com/effective-ml-revisited/)
- [TypeScript Handbook: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
- [Therac-25 (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Therac-25)
