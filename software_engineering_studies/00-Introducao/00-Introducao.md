# 00 Introdução, ferramentas e o projeto Biblioteca

Este curso ensina a construir software como se faz numa equipa profissional: perceber o que é preciso, desenhar, escrever código que outros conseguem ler, testá-lo, mudá-lo sem medo, entregá-lo com frequência e mantê-lo a funcionar em produção. Nesta aula vês o que é a engenharia de software e de onde vem, o mapa da disciplina, a ética da profissão, as ferramentas que vais usar (o Bun 1.5 com TypeScript) e o projeto que atravessa o curso inteiro: o sistema de uma biblioteca municipal. Os exemplos estão na pasta `exemplos/` deste módulo e os dados em `dados/`.

**NOTA:** o curso é para quem já programa. Não ensina TypeScript: ensina as práticas, com código que as mostra. Se precisares de rever a linguagem, os cursos de JavaScript e de TypeScript deste repositório cobrem-na do zero.

## O que é engenharia de software

Há muitas definições, e todas dizem o mesmo por palavras diferentes. A do glossário do IEEE, a mais citada, fala da aplicação de uma abordagem sistemática, disciplinada e quantificável ao desenvolvimento, à operação e à manutenção do software. Ian Sommerville, autor de um dos manuais mais usados, chama-lhe a disciplina de engenharia que trata de todos os aspetos da produção de software. Os autores do livro Software Engineering at Google (Winters, Manshreck e Wright, 2020) resumem-na numa ideia: engenharia de software é programação integrada no tempo, ou seja, tudo o que é preciso para que o código continue útil enquanto muda durante anos.

A diferença entre programar e fazer engenharia de software vê-se melhor numa tabela:

| Dimensão | Programar | Engenharia de software |
|---|---|---|
| Tempo | O programa tem de funcionar hoje | O sistema tem de continuar a funcionar e a mudar durante anos |
| Pessoas | Uma pessoa, que sabe tudo de cabeça | Uma equipa que muda, com conhecimento que tem de ficar escrito |
| Escala | Dezenas ou centenas de linhas | Milhares de ficheiros, dependências e utilizadores |
| Decisões | O que funciona | O que funciona, quanto custa, que riscos traz e o que fica mais difícil depois |
| Qualidade | Verificada à mão, uma vez | Verificada automaticamente, a cada alteração |

Um script que só tu usas, uma vez, não precisa de quase nada deste curso. Um sistema que uma câmara municipal vai usar durante dez anos, mantido por pessoas que ainda não foram contratadas, precisa de tudo.

## Um pouco de história

| Ano | Acontecimento |
|---|---|
| Anos 1960 | Margaret Hamilton usa a expressão «engenharia de software» no programa Apollo, para dar ao trabalho de software o mesmo estatuto das outras engenharias |
| 1968 | A NATO organiza em Garmisch, na Alemanha, a primeira conferência sobre engenharia de software; alguns participantes falam de uma «crise do software»: projetos atrasados, caros e cheios de erros |
| 1975 | Fred Brooks publica The Mythical Man-Month, com a lei de Brooks: acrescentar pessoas a um projeto atrasado atrasa-o mais |
| 1986 | Brooks publica No Silver Bullet: nenhuma técnica sozinha vai multiplicar por dez a produtividade, porque a dificuldade essencial está no próprio problema |
| 1999 | A ACM e a IEEE Computer Society aprovam o Código de Ética da engenharia de software |
| 2001 | Dezassete programadores escrevem o Manifesto para o Desenvolvimento Ágil de Software (módulo 01) |
| 2024 | A IEEE Computer Society publica a versão 4 do SWEBOK, o guia do corpo de conhecimento da disciplina |

A crise de 1968 nunca acabou de todo: os projetos de software continuam a falhar por razões parecidas. O que mudou foram as respostas. Cada bloco deste curso é uma dessas respostas: processos iterativos, requisitos testáveis, design modular, testes automáticos, integração contínua, observação em produção.

## O mapa da disciplina: o SWEBOK

O SWEBOK (Guide to the Software Engineering Body of Knowledge) organiza a disciplina em áreas de conhecimento. A versão 4, de outubro de 2024, tem 18 áreas, três delas novas: arquitetura, operações e segurança. A tabela mostra onde cada área aparece neste curso.

| Área de conhecimento (SWEBOK v4) | Módulos do curso |
|---|---|
| Requisitos | 02 |
| Arquitetura | 12 |
| Design | 03, 04 e 05 |
| Construção | 06 |
| Testes | 07 e 08 |
| Operações | 11 e 13 |
| Manutenção | 09 |
| Gestão de configuração | 10 |
| Gestão da engenharia de software | 01 |
| Processo | 01 |
| Modelos e métodos | 03 |
| Qualidade | 07, 08 e 12 |
| Segurança | 13 |
| Prática profissional | 00 e 10 |
| Economia da engenharia de software | 01 e 09 |
| Fundamentos de computação, de matemática e de engenharia (três áreas) | Ao longo do curso, sem módulo próprio |

## A profissão e a ética

O software decide empréstimos bancários, doses de radiação e o preço de um bilhete de avião. Por isso a profissão tem um código de ética, aprovado em 1999 pela ACM e pela IEEE Computer Society. Tem oito princípios:

| Princípio | O que pede (resumo) |
|---|---|
| Público | Agir de acordo com o interesse público |
| Cliente e empregador | Servir o cliente e o empregador, sem ir contra o interesse público |
| Produto | Garantir que o que entregas cumpre os padrões profissionais mais altos possíveis |
| Juízo | Manter a integridade e a independência do teu juízo profissional |
| Gestão | Quem gere deve promover uma gestão ética do desenvolvimento e da manutenção |
| Profissão | Defender a integridade e a reputação da profissão |
| Colegas | Ser justo com os colegas e apoiá-los |
| O próprio | Aprender ao longo da vida e promover uma prática ética |

Na prática, isto quer dizer coisas concretas: não esconder um defeito conhecido para cumprir um prazo, dizer «não sei» quando não sabes, não recolher dados pessoais que o sistema não precisa (na Biblioteca, não há razão para guardar a morada de um leitor infantil) e avisar quando uma estimativa é irrealista.

## O ambiente de trabalho

Vais usar o **Bun 1.5.0**, um runtime de JavaScript e TypeScript que traz no mesmo executável tudo o que o curso precisa: corre TypeScript sem compilar à parte (bun run), testa (bun test), verifica os tipos (bun check), procura erros prováveis (bun lint) e formata (bun fmt). O único pacote do curso é o `@types/bun`, as declarações de tipos do Bun.

Prepara a pasta do curso uma vez:

    $ bun --version
    1.5.0
    $ bun install
    bun install v1.5.0 (9749a871a)
    Resolving dependencies
    Resolved, downloaded and extracted [2]
    Saved lockfile

    + @types/bun@1.5.0

    4 packages installed [2.09s]

O bun install lê o `package.json` da raiz do curso, cria a pasta `node_modules` com os tipos e grava o ficheiro de bloqueio `bun.lock` com as versões exatas instaladas (módulo 10). Depois disso, todos os comandos correm a partir da pasta do curso:

| Comando | Para que serve |
|---|---|
| bun run 00-Introducao/exemplos/01-ola-biblioteca.ts | Executar um ficheiro TypeScript |
| bun test 00-Introducao/exemplos | Correr os testes de uma pasta (os ficheiros terminados em .test.ts) |
| bun check | Verificar os tipos de todo o curso, sem executar nada |
| bun lint | Procurar erros prováveis e código por usar |
| bun fmt --check | Ver se o código está formatado (sem --check, formata) |
| bun run verificar | Fazer as quatro verificações seguidas (o script está no package.json) |

**ATENÇÃO:** o bun run apaga os tipos e executa, sem os verificar. Um programa com erros de tipos pode correr na mesma. É por isso que o bun check existe e que o curso o corre sempre antes de dar um exemplo por bom.

Precisas também do Git (módulo 10) e de um editor; o Visual Studio Code serve bem. O `.prettierignore` da raiz diz ao bun fmt que não toque nas aulas em Markdown.

## O projeto Biblioteca

O curso constrói, módulo a módulo, o sistema de gestão de uma biblioteca municipal. É um domínio que toda a gente conhece e que tem regras suficientes para tornar o design e os testes interessantes.

| Entidade | O que é | Campos principais |
|---|---|---|
| Leitor | Quem tem cartão da biblioteca | id, nome, tipo (adulto, estudante ou infantil), email (pode faltar) |
| Livro | Uma obra do catálogo | id, título, autor, ano, género |
| Exemplar | Uma cópia física de um livro | id, livro, estado (disponível, emprestado, reservado, em reparação) |
| Empréstimo | Um exemplar levado por um leitor | exemplar, leitor, data do empréstimo, data-limite, data de devolução, renovações |
| Reserva | Um leitor à espera de um livro | livro, leitor, data |
| Pagamento | Uma multa paga | leitor, valor em cêntimos, data |

As regras de negócio, iguais em todo o curso:

| Regra | Valor |
|---|---|
| Prazo de um empréstimo | 14 dias |
| Limite de empréstimos ativos | adulto 5, estudante 8, infantil 3 |
| Renovação | no máximo 1, mais 14 dias, se não estiver em atraso e não houver reservas para o livro |
| Multa por dia de atraso | 20 cêntimos (infantil: 10 cêntimos), no máximo 5,00 € por empréstimo |
| Bloqueio | quem tem 2,00 € ou mais de multas por pagar, ou um empréstimo em atraso, não pode requisitar |
| Reservas | por ordem de data; o exemplar devolvido fica guardado 3 dias para o primeiro da fila |

Duas decisões atravessam todo o código do curso. O dinheiro guarda-se em cêntimos inteiros (`multaCent: 140` e não `1.4`), porque os números decimais do JavaScript não representam valores como 0,1 de forma exata (módulo 06). E a data de hoje nunca se lê dentro de uma regra de negócio: entra como parâmetro, para que os testes possam escolher o dia (módulos 04 e 07). Nos dados, o dia de referência é 15 de dezembro de 2026.

O ficheiro `exemplos/biblioteca.ts` tem os tipos, as regras (`REGRAS`) e a função `carregarBiblioteca()`, que os outros módulos importam. Um excerto:

    export type TipoDeLeitor = "adulto" | "estudante" | "infantil";

    export const REGRAS = {
      prazoDias: 14,
      limiteDeEmprestimos: { adulto: 5, estudante: 8, infantil: 3 },
      maxRenovacoes: 1,
      multaPorDiaCent: { adulto: 20, estudante: 20, infantil: 10 },
      multaMaximaCent: 500,
      bloqueioMultasCent: 200,
      diasDeReservaGuardada: 3,
    } as const;

## O primeiro programa

O exemplo 01 lê os dados e mostra um resumo:

    import { carregarBiblioteca } from "./biblioteca.ts";

    const biblioteca = carregarBiblioteca();
    const ativos = biblioteca.emprestimos.filter((e) => e.dataDevolucao === null);

    console.log(`Data de referência: ${biblioteca.dataDeReferencia}`);
    console.log(`Leitores: ${biblioteca.leitores.length}`);
    console.log(`Livros: ${biblioteca.livros.length}`);
    console.log(`Exemplares: ${biblioteca.exemplares.length}`);
    console.log(
      `Empréstimos: ${biblioteca.emprestimos.length} (${ativos.length} ativos)`,
    );
    console.log(`Reservas: ${biblioteca.reservas.length}`);

    const semEmail = biblioteca.leitores.filter((l) => l.email === null);
    console.log(`Leitores sem email: ${semEmail.map((l) => l.nome).join(", ")}`);

Executa com bun run 00-Introducao/exemplos/01-ola-biblioteca.ts e vês:

    Data de referência: 2026-12-15
    Leitores: 8
    Livros: 10
    Exemplares: 15
    Empréstimos: 10 (5 ativos)
    Reservas: 3
    Leitores sem email: Diogo Martins

O Diogo Martins, leitor infantil, não tem email. Esse `null` vai aparecer mais vezes: é o tipo de caso que um bom design obriga a tratar (módulos 03 e 06).

## A primeira regra e o primeiro teste

A primeira regra de negócio é contar os dias de atraso de um empréstimo. Parece trivial, mas tem duas armadilhas: os fusos horários (uma data sem hora pode ser lida como meia-noite local ou de Greenwich) e as mudanças de mês. O exemplo 02 converte cada data num número de dias em UTC:

    const MS_POR_DIA = 24 * 60 * 60 * 1000;

    // Converte "2026-12-15" num número de dias, sem horas nem fusos horários.
    function diaUTC(data: string): number {
      return Date.parse(`${data}T00:00:00Z`) / MS_POR_DIA;
    }

    export function diasDeAtraso(dataLimite: string, dataFim: string): number {
      return Math.max(0, diaUTC(dataFim) - diaUTC(dataLimite));
    }

E o ficheiro de testes ao lado, `02-atraso.test.ts`, verifica os casos que interessam, com datas tiradas dos dados (o P08 foi devolvido a 1 de dezembro, com data-limite a 15 de outubro):

    import { describe, expect, test } from "bun:test";
    import { diasDeAtraso } from "./02-atraso.ts";

    describe("diasDeAtraso", () => {
      test("devolvido antes do prazo não tem atraso", () => {
        expect(diasDeAtraso("2026-10-15", "2026-10-14")).toBe(0);
      });

      test("devolvido no último dia não tem atraso", () => {
        expect(diasDeAtraso("2026-11-16", "2026-11-16")).toBe(0);
      });

      test("conta os dias depois da data-limite", () => {
        expect(diasDeAtraso("2026-11-03", "2026-11-10")).toBe(7);
      });

      test("atravessa o fim do mês", () => {
        expect(diasDeAtraso("2026-10-15", "2026-12-01")).toBe(47);
      });
    });

Corre os testes com bun test 00-Introducao/exemplos:

    bun test v1.5.0 (9749a871a)

    00-Introducao\exemplos\02-atraso.test.ts:
    (pass) diasDeAtraso > devolvido antes do prazo não tem atraso [0.72ms]
    (pass) diasDeAtraso > devolvido no último dia não tem atraso [0.06ms]
    (pass) diasDeAtraso > conta os dias depois da data-limite [0.04ms]
    (pass) diasDeAtraso > atravessa o fim do mês [0.05ms]

     4 pass
     0 fail
     4 expect() calls
    Ran 4 tests across 1 file. [60.00ms]

Repara nos nomes dos testes: cada um diz uma regra em português. Quando um falhar daqui a um ano, a mensagem explica o que se partiu sem ser preciso ler o código. Os testes são o assunto dos módulos 07 e 08.

## A verificação completa

Antes de dares um trabalho por terminado, corre as quatro verificações. O script verificar do `package.json` fá-lo de uma vez e para no primeiro problema. Com o curso completo (cortei as linhas de cada teste):

    $ bun run verificar
    $ bun check --no-script && bun lint --no-script && bun fmt --check --no-script && bun test
    ✓ No type errors in 92 files [63.07ms]
    ✓ No problems in 92 files [18.84ms]
    All 95 files are formatted.
    bun test v1.5.0 (9749a871a)
    ...
     223 pass
     0 fail
     306 expect() calls
    Ran 223 tests across 30 files. [98.00ms]

O --no-script garante que corre a ferramenta embutida do Bun, mesmo que um dia alguém crie no `package.json` um script com o nome check, lint ou fmt. É esta mesma sequência que o módulo 11 põe a correr automaticamente a cada alteração, num pipeline de integração contínua.

## Como está organizado o curso

| Bloco | Módulos | Pergunta a que responde |
|---|---|---|
| Introdução | 00 | O que é a disciplina e com que ferramentas trabalhamos? |
| Processo e requisitos | 01 e 02 | Como se organiza uma equipa e como se decide o que construir? |
| Design e código | 03 a 06 | Como se modela o problema e se escreve código fácil de mudar? |
| Testes e manutenção | 07 a 09 | Como sabemos que funciona e como o mudamos sem o partir? |
| Colaboração e entrega | 10 e 11 | Como se trabalha a várias mãos e se entrega com frequência? |
| Arquitetura e operação | 12 e 13 | Como se organiza um sistema grande e se mantém seguro e a funcionar? |
| Projeto final | 14 | A Biblioteca de ponta a ponta |
| Consolidação | 15 a 17 | Exercícios, consulta rápida e soluções |

Em cada módulo: lê a aula, executa os exemplos (e muda-os, para veres o que acontece), resolve os exercícios do módulo 15 e só depois consultas as soluções no módulo 17. Resolve os exercícios numa pasta `treino/` dentro da pasta do curso, com uma subpasta por exercício (`treino/ex03/`, por exemplo): os caminhos das soluções contam com isso, e o `.gitignore` do curso deixa essa pasta fora do repositório. O módulo 16 junta numa só aula as tabelas para rever.

## Resumo

| Conceito | Para que serve | Exemplo |
|---|---|---|
| Engenharia de software | Construir e manter software útil ao longo do tempo, em equipa | O sistema da Biblioteca, mantido durante anos |
| SWEBOK | Mapa das 18 áreas de conhecimento da disciplina | Requisitos, design, testes, operações |
| Código de Ética | Os oito deveres do profissional | Não esconder um defeito conhecido |
| bun run | Executar TypeScript | bun run 00-Introducao/exemplos/01-ola-biblioteca.ts |
| bun test | Correr testes automáticos | bun test 00-Introducao/exemplos |
| bun check | Verificar tipos sem executar | bun check |
| Cêntimos inteiros | Evitar erros de arredondamento com dinheiro | `multaCent: 140` |
| Data injetada | Regras que os testes conseguem controlar | `diasDeAtraso(dataLimite, hoje)` |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| Achar que engenharia de software é só escrever código | O código é a parte visível | Conta também os requisitos, os testes, a revisão, a entrega e a manutenção |
| Confiar no bun run para apanhar erros de tipos | O bun run apaga os tipos sem os verificar | Corre bun check (ou bun run verificar) |
| Guardar dinheiro em números decimais | 0,1 não tem representação exata em binário | Guarda cêntimos inteiros |
| Ler a data de hoje dentro de uma regra | Parece mais simples | Passa a data como parâmetro; os testes escolhem o dia |
| Contar dias com datas sem fuso | Uma data sem hora pode ser lida em hora local | Converte para UTC, como o exemplo 02 |
| Correr os comandos dentro da pasta do módulo | Os caminhos dos exemplos partem da raiz do curso | Corre sempre a partir da pasta do curso |

## Exercícios

**PRATICAR:** faz os exercícios 1 a 4 no módulo 15 e confere as soluções no módulo 17.

## Fontes e leituras

- [Software Engineering Body of Knowledge, SWEBOK (IEEE Computer Society)](https://www.computer.org/education/bodies-of-knowledge/software-engineering)
- [Código de Ética da engenharia de software (IEEE Computer Society)](https://www.computer.org/education/code-of-ethics)
- [Engenharia de software (Wikipédia)](https://pt.wikipedia.org/wiki/Engenharia_de_software)
- [NATO Software Engineering Conferences (Wikipédia em inglês)](https://en.wikipedia.org/wiki/NATO_Software_Engineering_Conferences)
- [Brooks's law (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Brooks%27s_law)
- [No Silver Bullet (Wikipédia em inglês)](https://en.wikipedia.org/wiki/No_Silver_Bullet)
- [Documentação do Bun: test runner](https://bun.com/docs/test)
- [Documentação do Bun: bun check](https://bun.com/docs/runtime/check)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
