# 12 Arquitetura de software

Até aqui desenhaste funções, tipos e módulos. A arquitetura é o desenho no ponto mais alto: as grandes peças do sistema, como falam entre si e as decisões que custam mais a mudar depois. Nesta aula vês os atributos de qualidade que guiam essas decisões, os estilos de arquitetura mais usados, a Biblioteca organizada em arquitetura hexagonal (com um adaptador HTTP sobre Bun.serve e um repositório em memória), um teste que vigia a arquitetura, a comunicação por eventos, a lei de Conway e as formas de documentar: o modelo C4, os registos de decisões e os contratos das APIs. Precisas dos princípios de design do módulo 04 e dos padrões do módulo 05. Os exemplos estão na pasta `exemplos/` deste módulo.

## O que é arquitetura

Não há uma definição única. A norma ISO/IEC/IEEE 42010 (edição atual de 2022) não diz como deve ser uma arquitetura: diz como descrevê-la, com termos comuns e uma separação clara entre a arquitetura de um sistema e os documentos que a descrevem. Na prática, chama-se arquitetura às decisões estruturais que afetam o sistema inteiro e que são caras de reverter: dividir em módulos ou em serviços, onde vivem os dados, como se fala com o exterior.

| Decisão na Biblioteca | Porque é de arquitetura |
|---|---|
| Um só programa (monólito) ou vários serviços | Muda a implantação, as equipas e o tratamento de falhas |
| SQLite ou um servidor de base de dados | Muda a operação, as cópias de segurança e a escala |
| O domínio não depende do HTTP nem da base de dados | Decide o que se consegue testar e trocar sem reescrever |
| Avisar os leitores por eventos | Muda o acoplamento entre módulos e a forma de seguir um erro |

## Atributos de qualidade

As funcionalidades dizem o que o sistema faz; os atributos de qualidade dizem quão bem o faz, e são eles que decidem a arquitetura. O modelo de qualidade do produto da ISO/IEC 25010, na versão de 2023, tem nove características (eram oito na de 2011: a segurança de pessoas e bens é nova, a usabilidade passou a capacidade de interação e a portabilidade a flexibilidade):

| Característica (ISO/IEC 25010:2023) | Exemplo mensurável na Biblioteca |
|---|---|
| Adequação funcional | As multas calculadas coincidem com as regras em 100% dos testes de aceitação |
| Eficiência de desempenho | 95% dos pedidos de disponibilidade respondem em menos de 200 ms |
| Compatibilidade | O catálogo importa registos de outro sistema sem perder campos |
| Capacidade de interação | Um funcionário novo faz uma requisição sozinho ao fim de 10 minutos |
| Fiabilidade | Disponível 99,5% do horário de abertura |
| Segurança (security) | Um leitor só consulta as suas multas |
| Manutenibilidade | Uma regra nova muda um só módulo e os seus testes |
| Flexibilidade | O mesmo código corre com SQLite em memória ou em ficheiro |
| Segurança (safety) | Uma falha no envio de avisos nunca apaga empréstimos |

Os atributos competem entre si: mais camadas de segurança custam desempenho, mais flexibilidade custa simplicidade. Escrevê-los como cenários com números, como na tabela, é o que permite escolher e, mais tarde, verificar (módulo 13).

## Estilos de arquitetura

| Estilo | Ideia | Bom para | Custo |
|---|---|---|---|
| Camadas | Apresentação, negócio e dados, cada camada só usa a de baixo | Aplicações simples; fácil de explicar | O negócio acaba a depender da base de dados |
| Hexagonal (portas e adaptadores) | O domínio no centro; o exterior liga-se por portas e adaptadores | Testar sem infraestrutura; trocar tecnologias | Mais interfaces e ficheiros |
| Arquitetura limpa | Círculos concêntricos; as dependências só apontam para dentro | O mesmo objetivo da hexagonal, com mais camadas nomeadas | Pode ficar cerimoniosa num sistema pequeno |
| Monólito modular | Um só programa, dividido em módulos com fronteiras rígidas | A maioria dos sistemas no início | Exige disciplina para manter as fronteiras |
| Microsserviços | Serviços pequenos, implantados e escalados à parte, cada um com os seus dados | Muitas equipas autónomas; escalas diferentes | Rede, falhas parciais, operação muito mais pesada |
| Orientada a eventos | Os módulos publicam factos e outros reagem | Desacoplar quem produz de quem consome | O fluxo fica difícil de seguir e depurar |

A arquitetura hexagonal é de Alistair Cockburn, que a descreveu num relatório de 2005 com o nome de portas e adaptadores: a aplicação deve poder ser conduzida por pessoas, programas, testes automáticos ou scripts, e ser desenvolvida e testada isolada das bases de dados e dos dispositivos. A arquitetura limpa, de Robert C. Martin (artigo de 2012), chega ao mesmo sítio com a regra da dependência: o código de dentro não sabe nada do código de fora.

## A Biblioteca em hexagonal

O exemplo divide o catálogo em três ficheiros. O núcleo (`01-nucleo.ts`) tem o domínio, as portas e os casos de uso, e só importa tipos. A porta de saída diz do que o núcleo precisa:

    export interface RepositorioDoCatalogo {
      livros(): readonly Livro[];
      livro(id: string): Livro | undefined;
      exemplaresDoLivro(livroId: string): readonly Exemplar[];
      exemplar(id: string): Exemplar | undefined;
      guardar(exemplar: Exemplar): void;
    }

A porta de entrada (`CasosDeUsoDoCatalogo`) diz o que o exterior pode pedir: a disponibilidade de todos os livros, a de um livro e emprestar um exemplar. O `ServicoDoCatalogo` implementa-a e devolve um `Resultado` com uma falha do domínio ("nao_encontrado" ou "indisponivel"), sem saber o que é um código 404. Os adaptadores (`02-adaptadores.ts`) fazem a tradução nos dois sentidos: o `RepositorioEmMemoria` implementa a porta de saída com os dados do módulo 00, e o adaptador HTTP transforma pedidos em casos de uso e falhas em códigos HTTP:

    const ESTADO_HTTP: Record<Falha, number> = {
      nao_encontrado: 404,
      indisponivel: 409,
    };

    function responder<T>(r: Resultado<T>): Response {
      if (r.ok) return Response.json(r.valor);
      return Response.json({ erro: r.mensagem }, { status: ESTADO_HTTP[r.falha] });
    }

A raiz de composição (`03-arranque.ts`) é o único sítio que conhece todas as peças: cria o serviço com o repositório em memória, entrega o adaptador HTTP ao Bun.serve numa porta livre (port: 0), faz os pedidos com fetch e para o servidor no fim. Executa com bun run 12-Arquitetura-de-Software/exemplos/03-arranque.ts e vês:

    GET /livros/L01 → 200
      {"livroId":"L01","titulo":"Os Lusíadas","disponiveis":1,"total":2}
    POST /exemplares/E02/emprestimo → 200
      {"id":"E02","livroId":"L01","estado":"emprestado"}
    POST /exemplares/E02/emprestimo → 409
      {"erro":"O exemplar E02 está emprestado"}
    GET /livros/L01 → 200
      {"livroId":"L01","titulo":"Os Lusíadas","disponiveis":0,"total":2}
    GET /livros/L99 → 404
      {"erro":"Não existe o livro L99"}
    DELETE /livros → 404
      {"erro":"Rota desconhecida"}

O ganho vê-se nos testes. O `01-nucleo.test.ts` testa os casos de uso com um repositório falso de dois exemplares, sem servidor nem dados; o `02-adaptadores.test.ts` testa o adaptador HTTP com um stub dos casos de uso, chamando a função com um `new Request(...)`, sem abrir nenhuma porta. Cada lado testa-se sozinho.

## Testar a arquitetura

Uma regra de arquitetura escrita só num documento acaba por ser quebrada numa sexta-feira à tarde. Neal Ford, Rebecca Parsons e Patrick Kua chamam funções de aptidão (fitness functions, no livro Building Evolutionary Architectures, 2017) às verificações automáticas destas regras. O exemplo 05 usa o Bun.Transpiler para ler os imports que sobram depois de apagar os tipos, ou seja, as dependências reais em tempo de execução:

    async function importsDe(ficheiro: string): Promise<string[]> {
      const codigo = await codigoDe(ficheiro);
      return transpilador.scanImports(codigo).map((i) => i.path);
    }

    test("o núcleo não depende de nada em tempo de execução", async () => {
      expect(await importsDe("./01-nucleo.ts")).toEqual([]);
    });

Corre bun test 12-Arquitetura-de-Software/exemplos e os três ficheiros passam (cortei os tempos e os outros testes). Se alguém importar o `bun:sqlite` ou o adaptador HTTP dentro do núcleo, o pipeline do módulo 11 fica vermelho:

    12-Arquitetura-de-Software\exemplos\05-arquitetura.test.ts:
    (pass) o núcleo não depende de nada em tempo de execução
    (pass) o núcleo não conhece HTTP nem o Bun
    (pass) só a raiz de composição junta o núcleo e os adaptadores

     11 pass
     0 fail

## Arquitetura orientada a eventos

Num sistema orientado a eventos, um módulo publica um facto («o exemplar E05 foi devolvido») e não sabe quem reage. O exemplo 04 tem um barramento de eventos tipado e três módulos que nunca se chamam diretamente: as reservas reagem às devoluções, os avisos reagem aos exemplares guardados e as estatísticas contam devoluções sem que ninguém saiba que existem.

    type Evento =
      | { tipo: "ExemplarDevolvido"; exemplarId: string; livroId: string }
      | { tipo: "ExemplarGuardado"; exemplarId: string; leitorId: number };

Executa com bun run 12-Arquitetura-de-Software/exemplos/04-eventos.ts:

    [evento] ExemplarDevolvido E05
      reservas: E05 guardado para R01
    [evento] ExemplarGuardado E05
      avisos: email para carla.mendes@exemplo.pt
    [evento] ExemplarDevolvido E06
      reservas: ninguém espera por L04
    Devoluções contadas: 2

O E05 é do livro L03, que tem duas reservas; a R01, da Carla, é a mais antiga. Acrescentar um módulo novo é só subscrever um evento. O preço: para saber o que acontece numa devolução já não basta ler uma função, e entre processos diferentes os eventos chegam com atraso, por isso o resto do sistema tem de tolerar uma consistência eventual.

## Monólito modular, microsserviços e a lei de Conway

Em 1968, Melvin Conway publicou na revista Datamation o artigo How Do Committees Invent?, com a ideia que Fred Brooks batizou de lei de Conway: uma organização que desenha um sistema produz um desenho que copia a sua estrutura de comunicação. Se a Biblioteca tiver uma equipa para o balcão e outra para o catálogo, o sistema vai acabar com uma fronteira entre balcão e catálogo, queiras ou não. Há equipas que usam a lei ao contrário: organizam-se primeiro como querem que a arquitetura fique.

Os microsserviços (descritos no artigo de James Lewis e Martin Fowler, de 2014) dão autonomia a muitas equipas, mas trazem rede, falhas parciais, dados distribuídos e uma operação pesada. Para uma câmara municipal com uma equipa de cinco pessoas, a escolha sensata é um monólito modular: um só programa, módulos com fronteiras claras (empréstimos, catálogo, avisos) e testes de arquitetura a guardá-las. Fowler defende o mesmo no artigo Monolith First (2015): começar por um monólito e só separar serviços quando as fronteiras estiverem estáveis e houver uma razão concreta.

## Documentar: o modelo C4 e os ADR

O modelo C4, de Simon Brown, desenha a arquitetura em quatro níveis de zoom, cada um com o seu diagrama:

| Nível | Mostra | Na Biblioteca |
|---|---|---|
| Contexto do sistema | O sistema, quem o usa e os sistemas à volta | Leitores, funcionários, servidor de email |
| Contentores | As aplicações e os armazéns de dados que se implantam | API em Bun, base de dados SQLite, página do balcão |
| Componentes | As peças dentro de um contentor | Núcleo do catálogo, adaptador HTTP, repositório |
| Código | Classes e funções | `ServicoDoCatalogo` e as portas |

O gerador deste curso não desenha diagramas, por isso o de contentores fica em texto, no formato do Mermaid:

    flowchart LR
      leitor([Leitor]) -->|consulta e reserva| api
      funcionario([Funcionário]) -->|requisita e devolve| balcao
      balcao[Página do balcão] -->|JSON por HTTPS| api
      api[API da Biblioteca, Bun] -->|SQL| bd[(SQLite)]
      api -->|SMTP| email[Servidor de email externo]

Um registo de decisão de arquitetura (ADR, architecture decision record) guarda o porquê de cada decisão importante. Michael Nygard propôs o formato em 2011: um ficheiro curto e numerado no repositório, com título, contexto, decisão, estado e consequências. Quando uma decisão muda, escreve-se um ADR novo e o antigo fica marcado como substituído. Um exemplo:

    ADR 001: Arquitetura hexagonal para o núcleo da Biblioteca
    Estado: aceite (2026-12-15)
    Contexto: as regras de empréstimo e multas mudam com cada regulamento
      municipal; a base de dados vai passar de SQLite em memória (testes) para
      um ficheiro (produção) e talvez para um servidor.
    Decisão: o domínio e os casos de uso ficam num núcleo que só depende de
      portas; HTTP e base de dados são adaptadores ligados no arranque.
    Consequências: os testes do domínio correm sem infraestrutura; trocar a
      base de dados é um adaptador novo; há mais interfaces para manter e um
      teste de arquitetura no pipeline para guardar a regra.

## APIs, contratos e compromissos

A API é o contrato entre a Biblioteca e quem a usa. Numa API REST, os recursos têm URLs (`/livros/L01`), os verbos HTTP dizem a intenção (GET lê, POST cria ou executa) e os códigos de estado dizem o resultado (200, 404, 409). O contrato escreve-se em OpenAPI (a versão mais recente é a 3.2.1, de setembro de 2026), num ficheiro YAML ou JSON que serve de documentação, gera clientes e alimenta testes de contrato (módulo 08). Um excerto:

    paths:
      /livros/{livroId}:
        get:
          summary: Disponibilidade de um livro
          responses:
            "200": { description: Exemplares disponíveis e total }
            "404": { description: O livro não existe }

Mudar um contrato publicado exige cuidado: acrescentar um campo opcional é compatível, mas mudar um nome ou um tipo parte os clientes. Nesses casos publica-se uma versão nova (`/v2/livros`) e mantém-se a antiga durante um prazo anunciado, como no versionamento semântico do módulo 10.

Toda a arquitetura é feita de compromissos, e o mais famoso é o teorema CAP (Eric Brewer, 2000): quando a rede se parte entre nós de um sistema de dados distribuído, é preciso escolher entre responder com dados possivelmente desatualizados (disponibilidade) ou recusar responder (consistência). Um monólito com uma só base de dados evita a pergunta; com microsserviços ela aparece em cada fronteira.

## Resumo

| Conceito | Para que serve | Exemplo |
|---|---|---|
| Arquitetura | As decisões estruturais caras de reverter | Monólito modular com SQLite |
| ISO/IEC 25010:2023 | Nomear e medir os atributos de qualidade | 95% dos pedidos em menos de 200 ms |
| Hexagonal | Isolar o domínio da infraestrutura | `RepositorioDoCatalogo` como porta |
| Função de aptidão | Verificar a arquitetura no pipeline | O núcleo sem imports em tempo de execução |
| Eventos | Desacoplar quem produz de quem reage | `ExemplarDevolvido` |
| C4 | Diagramas em quatro níveis de zoom | Contexto, contentores, componentes, código |
| ADR | Guardar o porquê das decisões | ADR 001: arquitetura hexagonal |
| OpenAPI | Escrever o contrato da API | `/livros/{livroId}` com 200 e 404 |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| Começar com microsserviços | Moda e currículos | Monólito modular; separar só com uma razão concreta |
| O domínio importa a base de dados | É o caminho mais curto | Portas no núcleo e um teste de arquitetura no pipeline |
| Atributos de qualidade vagos | «Tem de ser rápido» não se mede | Cenários com números: 95% em menos de 200 ms |
| Decisões que só existem na cabeça de alguém | Ninguém escreveu o porquê | Um ADR curto por decisão |
| Mudar o contrato da API sem aviso | Parece uma correção pequena | Alterações compatíveis ou uma versão nova com prazo |
| Eventos para tudo | Desacoplamento a mais | Chamadas diretas dentro de um módulo; eventos entre módulos |

## Exercícios

**PRATICAR:** faz os exercícios 49 a 52 no módulo 15 e confere as soluções no módulo 17.

## Fontes e leituras

- [ISO/IEC 42010 (Wikipédia em inglês)](https://en.wikipedia.org/wiki/ISO/IEC_42010)
- [ISO/IEC 25010, as características de qualidade (iso25000.com)](https://iso25000.com/index.php/en/iso-25000-standards/iso-25010)
- [ISO/IEC 25010:2023 no arc42 Quality Model](https://quality.arc42.org/standards/iso-25010)
- [Alistair Cockburn, Hexagonal Architecture](https://alistair.cockburn.us/hexagonal-architecture/)
- [Robert C. Martin, The Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Melvin Conway, Conway's Law](https://www.melconway.com/Home/Conways_Law.html)
- [James Lewis e Martin Fowler, Microservices](https://martinfowler.com/articles/microservices.html)
- [Martin Fowler, Monolith First](https://martinfowler.com/bliki/MonolithFirst.html)
- [O modelo C4](https://c4model.com/)
- [Martin Fowler, prefácio de Building Evolutionary Architectures](https://martinfowler.com/articles/evo-arch-forward.html)
- [Michael Nygard, Documenting Architecture Decisions](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions)
- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html)
- [CAP theorem (Wikipédia em inglês)](https://en.wikipedia.org/wiki/CAP_theorem)
- [Documentação do Bun: servidor HTTP](https://bun.com/docs/runtime/http/server)
