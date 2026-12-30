# 15 Exercícios práticos

São 60 exercícios, quatro por módulo (do 00 ao 14), numerados de 1 a 60 pela ordem das aulas. Cada aula indica com **PRATICAR** os seus exercícios. Em cada módulo vão do mais fácil ao mais difícil, e o nível está indicado: Iniciante, Intermédio ou Avançado.

Os exercícios de código resolvem-se em TypeScript com o Bun 1.5, numa pasta tua de treino (bun init cria uma). Um exercício de código só está feito quando bun check não dá erros, bun lint não se queixa e, quando o enunciado pede testes, bun test passa. Os exercícios sem código pedem um texto, uma tabela ou um diagrama no teu caderno. Só consultas as soluções do módulo 17 depois de tentares.

## Módulo 00 · Introdução, ferramentas e o projeto Biblioteca

### Exercício 1 · Programar ou fazer engenharia?

**Nível:** Iniciante

Para cada situação, diz se basta programar ou se é preciso engenharia de software, e justifica numa frase com as dimensões da tabela do módulo 00 (tempo, pessoas, escala, decisões, qualidade).

1. Um script para renomear as fotografias das tuas férias.
2. O sistema de empréstimos de uma biblioteca municipal, que vai ser usado durante dez anos.
3. Um protótipo para mostrar amanhã a um cliente, que vai ser deitado fora.
4. A aplicação de marcação de consultas de um centro de saúde.
5. Uma folha de cálculo com as tuas despesas do mês.
6. O programa que controla uma bomba de insulina.

### Exercício 2 · Onde fica no SWEBOK?

**Nível:** Iniciante

Diz a que área de conhecimento do SWEBOK pertence cada problema e em que módulo do curso o vais estudar.

1. O cliente diz que o sistema faz o que ele pediu, mas não o que ele precisava.
2. Uma alteração numa função partiu três ecrãs e ninguém deu por isso antes de chegar aos utilizadores.
3. Ninguém sabe ao certo que versão do código está em produção.
4. As passwords dos leitores estão guardadas em texto simples na base de dados.
5. O servidor parou às três da manhã e só se soube quando a biblioteca abriu.
6. O projeto vai custar o dobro do que estava previsto.

### Exercício 3 · A data-limite de um empréstimo

**Nível:** Intermédio

Escreve a função `dataLimite(dataEmprestimo: string, dias = 14): string`, que devolve a data-limite em texto ISO, contando os dias em UTC como o exemplo 02 do módulo 00. Escreve os testes com o bun test:

- 2026-12-05 dá 2026-12-19, 2026-10-20 dá 2026-11-03 e 2026-12-20 dá 2027-01-03;
- 2028-02-20 dá 2028-03-05 (2028 é bissexto) e 2027-02-20 dá 2027-03-06;
- aplicada a todos os empréstimos de biblioteca.json, a função só não bate certo com a data-limite guardada no empréstimo que foi renovado (o P04).

Cria os ficheiros numa pasta tua dois níveis abaixo da pasta do curso (por exemplo treino/ex03/ex03.ts e treino/ex03/ex03.test.ts), para poderes importar os dados com `../../00-Introducao/exemplos/biblioteca.ts`. Faz o mesmo no exercício 4, em treino/ex04/.

### Exercício 4 · A multa de cada empréstimo

**Nível:** Avançado

Escreve a função `multaCent(emprestimo, tipo, hoje)`, que devolve a multa em cêntimos com as regras da Biblioteca: 20 cêntimos por dia de atraso (10 para leitores infantis), no máximo 500 cêntimos. Um empréstimo ainda não devolvido conta o atraso até hoje. Usa `REGRAS` e `diasDeAtraso` do módulo 00, em vez de repetires os números.

Escreve os testes (sem atraso, adulto ou estudante, infantil, o máximo de 5,00 € e um empréstimo ativo) e um programa que, para a data de referência dos dados, mostra os empréstimos com multa:

    P02 Bruno Costa (devolvido): 1,40 €
    P04 Eva Rodrigues (ativo): 1,40 €
    P05 Carla Mendes (devolvido): 0,60 €
    P08 Gabriela Lopes (devolvido): 5,00 €

## Módulo 01 · Processos, ciclos de vida e equipas

### Exercício 5 · Escolher o ciclo de vida

**Nível:** Iniciante

Para cada projeto, escolhe o modelo de processo que te parece mais adequado (cascata, V, espiral, iterativo e incremental com Scrum, ou Kanban) e justifica numa ou duas frases:

1. O software de uma bomba de insulina, que tem de ser certificado e cujos requisitos vêm de uma norma.
2. Uma aplicação móvel nova para os leitores da Biblioteca; ninguém sabe ao certo que funcionalidades vão usar.
3. Os pedidos de suporte e as pequenas correções que chegam à equipa de informática da câmara a qualquer hora e com tamanhos muito diferentes.
4. A ligação da Biblioteca ao catálogo nacional, feita com uma tecnologia que a equipa nunca usou e que pode nem servir.

### Exercício 6 · Um Scrum que não é Scrum

**Nível:** Intermédio

A equipa da Biblioteca diz que usa Scrum. Lê a descrição e, com o Scrum Guide de 2020 aberto, encontra o que contraria o guia e diz como corrigir cada ponto:

- Os sprints duram seis semanas.
- A Daily Scrum dura 45 minutos e cada pessoa relata ao chefe de projeto o que fez.
- A meio do sprint, o diretor da biblioteca troca as tarefas por outras, sem falar com o Product Owner.
- Não há definição de feito: uma tarefa está feita quando quem a programou acha que funciona.
- O Scrum Master distribui as tarefas pelas pessoas todas as manhãs.
- Quando há pressa, a retrospetiva salta-se.
- A equipa tem 14 pessoas.

### Exercício 7 · A lei de Little no quadro

**Nível:** Intermédio

A equipa tem, em média, 12 tarefas em curso e entrega 3 tarefas por semana.

1. Qual é o cycle time médio?
2. A equipa quer que uma tarefa demore em média 2 semanas desde que começa, sem mudar o throughput. Que limite de WIP deve pôr no quadro?
3. Escreve as funções `cycleTimeEsperado(wip, throughput)` e `limiteDeWip(throughput, cycleTimeAlvo)` e testa-as com o bun test. O limite arredonda para baixo (um limite de 7,5 passa a 7).

Ao executar o ficheiro, deves ver:

    Cycle time atual: 4 semanas
    Limite de WIP para 2 semanas: 6 tarefas

### Exercício 8 · Prever com uma simulação de Monte Carlo

**Nível:** Avançado

Em vez de estimar pontos, a equipa conta tarefas. Nas últimas oito semanas entregou 3, 5, 2, 4, 4, 6, 3 e 5 tarefas. Faltam 20 tarefas. Escreve um programa que simula 10 000 vezes o futuro: em cada semana simulada, sorteia um dos oito valores do histórico e soma-o às tarefas feitas, até chegar a 20; guarda quantas semanas foram precisas. No fim, mostra quantas simulações acabaram em cada número de semanas e as semanas com 50% e com 85% de confiança (os percentis 50 e 85).

Usa um gerador pseudoaleatório com semente (por exemplo o mulberry32, com a semente 2026), para o resultado ser sempre o mesmo, e escreve pelo menos três testes: a mesma semente dá a mesma sequência, um histórico constante dá um resultado exato e o percentil está certo numa lista conhecida.

## Módulo 02 · Requisitos e histórias de utilizador

### Exercício 9 · Funcional ou não funcional?

**Nível:** Iniciante

Classifica cada requisito como funcional ou não funcional. Reescreve os não funcionais de forma mensurável (com um número, uma condição e uma forma de verificar).

1. O leitor pode pesquisar livros por autor.
2. O site tem de ser rápido.
3. O bibliotecário regista a devolução de um exemplar.
4. O sistema não pode falhar.
5. Os dados pessoais dos leitores têm de estar protegidos.
6. O sistema avisa o leitor dois dias antes da data-limite.
7. O sistema tem de ser fácil de usar pelos bibliotecários.

### Exercício 10 · A história da reserva

**Nível:** Intermédio

Escreve a história de utilizador «reservar um livro» no formato «Como... quero... para...», verifica-a com a lista INVEST e escreve pelo menos quatro cenários em Gherkin, em português (Funcionalidade, Cenário, Dado, Quando, Então, E), com dados da Biblioteca. Usa as regras do módulo 00: as reservas fazem fila por data, e o exemplar devolvido fica guardado 3 dias para o primeiro da fila. Inclui pelo menos um caso-limite e um caso de recusa.

### Exercício 11 · Priorizar com MoSCoW

**Nível:** Intermédio

A próxima versão da Biblioteca tem capacidade para 30 pontos. Para haver margem, os Must have não podem passar de 18 pontos. Classifica os pedidos em Must, Should, Could e Won't e justifica cada escolha numa frase:

| Pedido | Pontos |
|---|---|
| A · Renovar um empréstimo pelo site | 5 |
| B · Aviso por email dois dias antes da data-limite | 3 |
| C · Pagar multas por telemóvel | 8 |
| D · Aplicação móvel | 21 |
| E · Conta do leitor infantil ligada à do tutor | 5 |
| F · Estatísticas por género para a direção | 3 |
| G · Páginas públicas acessíveis (WCAG 2.2, nível AA), exigência da câmara | 5 |
| H · O bibliotecário força uma renovação, com justificação | 2 |
| I · Entregar ao leitor os seus dados pessoais, a pedido (RGPD) | 3 |

### Exercício 12 · Critérios da requisição como testes

**Nível:** Avançado

A história H03 diz: «Como leitor, quero requisitar um exemplar, para o levar para casa». Os critérios de aceitação, a 2026-12-15:

- CA1: um leitor sem impedimentos requisita um exemplar disponível (a Ana, leitor 1, e o E02).
- CA2: quem tem um empréstimo em atraso não pode requisitar (a Eva, leitor 5).
- CA3: quem tem 2,00 € ou mais de multas por pagar não pode requisitar (a Gabriela, leitor 7, com 500 cêntimos).
- CA4: com multas abaixo de 2,00 € pode requisitar (a Carla, leitor 3, com 60 cêntimos).
- CA5: um exemplar que não está disponível não se requisita (o E07, em reparação).
- CA6: um leitor no limite de empréstimos ativos não pode requisitar (o Diogo, infantil, com 3 empréstimos ativos acrescentados no teste).

Escreve `podeRequisitar(biblioteca, leitorId, exemplarId, hoje)`, que devolve `{ ok: true }` ou `{ ok: false, motivo }`, e `multasPorPagarCent(biblioteca, leitorId)`: a soma das multas dos empréstimos devolvidos (com o máximo de 500 cêntimos por empréstimo) menos os pagamentos. Escreve um teste por critério, com o identificador no nome. Põe os ficheiros numa pasta tua dois níveis abaixo da pasta do curso (por exemplo `treino/ex12/`), para importares a Biblioteca com `../../00-Introducao/exemplos/biblioteca.ts`.

## Módulo 03 · Modelação e design do domínio

### Exercício 13 · A linguagem ubíqua da Biblioteca

**Nível:** Iniciante

O texto seguinte, tirado de uma ata de reunião, mistura termos do domínio. Reescreve-o com a linguagem ubíqua da aula (livro, exemplar, requisitar, reservar, renovar, data-limite) e, depois, classifica cada conceito da lista como entidade ou objeto de valor, com uma frase de justificação: leitor, exemplar, empréstimo, valor de uma multa em cêntimos, intervalo de datas de um empréstimo, endereço de email.

    A Carla reservou o exemplar L03 porque o livro E05 está com o Filipe.
    O Filipe pode requisitar outra vez o livro até dia 29, se ninguém o
    tiver pedido. Quando o livro voltar, fica guardado para a Carla.

### Exercício 14 · O diagrama de estados da reserva

**Nível:** Intermédio

Uma reserva começa na fila. Quando um exemplar do livro é devolvido, o primeiro da fila passa a ter o exemplar à espera durante 3 dias. Se o levantar, a reserva fica levantada; se não o levantar a tempo, expira e o exemplar passa ao seguinte. O leitor pode cancelar a reserva enquanto está na fila ou à espera. Escreve o diagrama de estados em Mermaid (stateDiagram-v2), com o estado inicial e os estados finais, e uma tabela com as transições (estado, evento, novo estado). Diz que transições ficam proibidas e porquê.

### Exercício 15 · Dinheiro como objeto de valor

**Nível:** Intermédio

Cria um tipo de marca `Cent` para valores em cêntimos, com:

- `cent(n)`, que recusa números negativos ou com parte decimal;
- `somar(a, b)`, que só aceita dois `Cent`;
- `formatar(c)`, que escreve o valor à portuguesa (140 cêntimos dão «1,40 €», 5 dão «0,05 €»).

Escreve testes para a formatação, a soma e as recusas. Num ficheiro de rascunho, chama `somar(cent(140), 60)` e mostra o erro que o bun check dá.

### Exercício 16 · A fila de reservas como agregado

**Nível:** Avançado

Modela a fila de reservas de um livro como um agregado: uma classe `FilaDeReservas` que guarda as reservas num campo privado e é o único caminho para as alterar. O estado de cada reserva é uma união discriminada (na fila; à espera, com o exemplar e a data até à qual fica guardado; levantada; expirada). A classe garante três invariantes: um leitor tem no máximo uma reserva ativa do mesmo livro; a fila está sempre ordenada pela data da reserva; só o primeiro da fila fica com o exemplar guardado.

Métodos: `reservar(id, leitorId, data)`, `ativas` (uma cópia das reservas na fila ou à espera), `exemplarDevolvido(exemplarId, hoje)`, `levantar(leitorId, hoje)` e `expirar(hoje)`, que expira as reservas com o prazo ultrapassado e passa o exemplar ao seguinte.

Testa com as reservas de A Cidade e as Serras (L03): a R03 da Ana (leitor 1, 2026-12-11) entra antes da R01 da Carla (leitor 3, 2026-12-03), mas a fila tem de ficar R01, R03. O E05 é devolvido a 2026-12-15 e fica guardado para a Carla até 2026-12-18; se ela não o levantar, a 2026-12-19 passa para a Ana, guardado até 2026-12-22.

## Módulo 04 · Princípios de design

### Exercício 17 · Que princípio foi quebrado?

**Nível:** Iniciante

Para cada excerto, diz que princípio da aula é violado (pode haver mais de um) e como corrigirias, numa ou duas frases:

    // a) No ficheiro do balcão e no ficheiro do site:
    const multa = Math.min(dias * 20, 500);

    // b)
    class Leitor {
      calcularMulta() {}
      enviarEmail() {}
      gerarPdfDoCartao() {}
      guardarNaBaseDeDados() {}
    }

    // c)
    const codigo = reserva.leitor().cartao().morada().codigoPostal;

    // d)
    class ServicoDeReservas {
      private repositorio = new RepositorioSqlite("biblioteca.db");
    }

    // e) Só o relatório mensal usa isto, e só exporta CSV:
    interface Exportador {
      exportarPdf(): void;
      exportarCsv(): void;
      exportarXml(): void;
      exportarJson(): void;
    }

### Exercício 18 · Injetar o relógio

**Nível:** Intermédio

Esta função lê a data de hoje lá dentro, e por isso não se consegue testar para um dia escolhido:

    import type { Emprestimo } from "../../00-Introducao/exemplos/biblioteca.ts";

    export function avisoDePrazo(e: Emprestimo): string | null {
      const hoje = new Date().toISOString().slice(0, 10);
      const faltam = (Date.parse(e.dataLimite) - Date.parse(hoje)) / 86_400_000;
      if (faltam < 0) return `O empréstimo ${e.id} está em atraso`;
      if (faltam === 2) return `O empréstimo ${e.id} termina dentro de 2 dias`;
      return null;
    }

Muda-a para receber um `Relogio` (uma interface com o método `hoje(): string`), faz com que um empréstimo já devolvido não tenha aviso e conta os dias em UTC, como o exemplo 02 do módulo 00. Escreve testes com os dados da Biblioteca: o P09 tem aviso a 2026-12-22 e não tem a 2026-12-15 nem a 2026-12-24; o P04 está em atraso a 2026-12-15; o P08, devolvido, não tem aviso. Põe os ficheiros numa pasta tua dois níveis abaixo da pasta do curso (por exemplo `treino/ex18/`), para importares a Biblioteca com `../../00-Introducao/exemplos/biblioteca.ts`.

### Exercício 19 · Separar as responsabilidades da devolução

**Nível:** Intermédio

Escreve a devolução de um exemplar em três partes, cada uma com uma só responsabilidade:

- `calcularMulta(tipo, dataLimite, dataDevolucao)`, uma regra pura, com o valor por dia do tipo de leitor e o máximo de 500 cêntimos;
- `estadoDepoisDaDevolucao(haReservas)`, outra regra pura: «reservado» se houver reservas para o livro, «disponivel» se não;
- `devolver(biblioteca, emprestimoId, hoje)`, que coordena: encontra o empréstimo, regista a data de devolução, muda o estado do exemplar e devolve `{ emprestimoId, multaCent, estadoDoExemplar }`, sem escrever no ecrã.

Testa as regras puras e a coordenação com os dados: a Eva devolve o P04 a 2026-12-15 (140 cêntimos, exemplar disponível); o Filipe devolve o P06 no mesmo dia (sem multa, e o E05 fica reservado, porque há reservas para L03); o Henrique devolve o P10 a 2026-12-20 (40 cêntimos, porque é infantil). Devolver um empréstimo já devolvido dá erro.

### Exercício 20 · Políticas de leitor por composição

**Nível:** Avançado

A câmara quer exceções às regras: estudantes isentos de multas, leitores infantis com o limite alargado nas férias, e combinações das duas. Uma hierarquia de classes precisaria de uma subclasse por combinação. Resolve com composição:

- uma interface `Politica` com a descrição, o limite de empréstimos, a multa por dia e a multa máxima;
- `politicaBase(tipo)`, tirada de `REGRAS`;
- ajustes, que são funções de `Politica` para `Politica`: `comIsencaoDeMultas` e `comLimiteAlargado(extra)`;
- `compor(base, ...ajustes)` e `multaCent(politica, diasDeAtraso)`.

Escreve testes que mostrem que as políticas base seguem as regras, que a multa tem o teto de 500 cêntimos, que os ajustes se combinam por qualquer ordem e que compor não altera a política base. Ao executar, mostra quatro combinações e a multa de 47 dias de atraso de cada uma.

## Módulo 05 · Padrões de design

### Exercício 21 · Que padrão resolve isto?

**Nível:** Iniciante

Para cada problema da Biblioteca, escolhe um padrão da aula (Strategy, Observer, Factory, Adapter, Decorator, Repository) ou responde «nenhum», e justifica numa frase:

1. A câmara comprou um leitor de códigos de barras cuja biblioteca devolve `{ code: string, ts: number }`, e o balcão espera um `ExemplarId`.
2. Quando um leitor paga uma multa, o sistema tem de desbloquear o cartão, atualizar as estatísticas e enviar um recibo, e a equipa vai acrescentar mais reações.
3. As regras de renovação vão ser diferentes para os leitores estudantes na época de exames.
4. Queres medir quanto tempo demora cada pesquisa no catálogo, sem mexer no catálogo.
5. Os testes do serviço de empréstimos precisam de correr sem base de dados.
6. Há uma só forma de calcular o prazo de devolução, e ninguém pediu outra.
7. Os avisos podem ir por email, SMS ou papel no balcão, conforme os dados do leitor.

### Exercício 22 · A política de multa dos leitores seniores

**Nível:** Intermédio

A câmara vai criar o tipo de leitor sénior: os primeiros 3 dias de atraso não pagam, depois paga 10 cêntimos por dia, com um máximo de 300 cêntimos. Escreve uma estratégia nova, `MultaComTolerancia`, que implemente a interface `PoliticaDeMulta` do exemplo 01 sem a mudar, e uma constante `senior` com estes valores. Testa 0, 3, 4, 7 e 47 dias de atraso com `test.each`, e mostra que `multaDoEmprestimo` aceita a estratégia nova sem alterações. Ao executar, compara a multa do sénior com a do adulto para 2, 3, 7 e 47 dias.

### Exercício 23 · Adaptar um catálogo em CSV

**Nível:** Intermédio

Um fornecedor envia o seu catálogo num texto CSV, com cabeçalho e o ponto e vírgula como separador. Os vários autores vêm separados por uma barra:

    isbn;titulo;autores;ano
    9780000000001;Os Lusíadas;Luís de Camões;1572
    9780000000002;Contos Exemplares;Sophia de Mello Breyner Andresen;1962
    9780000000003;Guia de Lisboa;Ana Lopes/Rui Neves;2019
    978972;Livro sem ISBN;Alguém;2001
    9780000000004;Sem ano;Alguém

Os ISBN são fictícios. Escreve um `CatalogoCsvAdapter` que implemente a interface `FonteDeLivros` do exemplo 03: recebe o texto no construtor, transforma cada linha num `Livro` (identificador `ISBN-` seguido do ISBN, autores juntos com « e », género «outro») e guarda numa lista `rejeitadas` as linhas inválidas, com o número da linha no ficheiro e o motivo (ISBN sem 13 algarismos, ano sem 4 algarismos, número de campos errado). Aceita fins de linha do Windows. Testa a tradução, os vários autores, a pesquisa pelo autor e as rejeições.

### Exercício 24 · Cache com validade e relógio injetado

**Nível:** Avançado

A cache do exemplo 04 nunca expira, e o catálogo nacional atualiza-se. Escreve um decorador `comCacheComValidade(interior, relogio, validadeMs)` com a mesma interface `FonteDeLivros`: uma entrada guardada há menos de `validadeMs` milissegundos responde sem consultar o interior; depois disso, a pesquisa repete-se. A chave ignora maiúsculas e espaços nas pontas. O relógio é uma interface com um só método, `agoraMs(): number`; para os testes, escreve um `RelogioManual` que só avança quando lhe pedes. Testa a validade (59 999 ms e 60 000 ms), termos diferentes e o empilhamento com o decorador de registo do exemplo 04, sem nenhuma espera real.

## Módulo 06 · Código limpo e tratamento de erros

### Exercício 25 · Formatar cêntimos sem surpresas

**Nível:** Iniciante

A função `formatarCent` do exemplo 01 do módulo 06 só funciona com valores não negativos. Escreve uma versão nova, `formatarCent(cent: number): string`, que escreve os cêntimos em euros com vírgula decimal e o símbolo no fim, também para valores negativos (um estorno, por exemplo), e que lança um `RangeError` quando recebe um valor que não é um número inteiro de cêntimos (como 1.4, `NaN` ou `Infinity`), porque isso é um erro de programação de quem a chamou. Escreve os testes com `test.each`. Resultados esperados:

    140     → "1,40 €"
    5       → "0,05 €"
    0       → "0,00 €"
    -50     → "-0,50 €"
    -1405   → "-14,05 €"
    123456  → "1234,56 €"
    1.4     → RangeError

### Exercício 26 · Limpar uma regra sem mudar o que ela faz

**Nível:** Intermédio

Esta função decide se um leitor pode requisitar mais um livro. Funciona, mas ninguém percebe porquê:

    export function f(l: { t: string }, n: number, d: number) {
      if (l.t == "infantil") {
        if (n >= 3) return false;
      } else if (l.t == "estudante") {
        if (n >= 8) return false;
      } else {
        if (n >= 5) return false;
      }
      if (d >= 200) return false;
      return true;
    }

Guarda-a num ficheiro `exercicio-26-antigo.ts` e escreve, noutro ficheiro, `podeRequisitar(tipo, ativos, multasPorPagarCent)`: um tipo `TipoDeLeitor` em vez de texto livre, nomes que digam o que cada valor é, constantes com nome em vez dos números 3, 8, 5 e 200, e funções pequenas com um só nível de abstração. Para provar que a regra não mudou, escreve um teste que compara as duas versões em todas as combinações de tipo (os três), empréstimos ativos (de 0 a 9) e multas (0, 199, 200 e 500 cêntimos), e outro com quatro exemplos que se leiam como a regra.

### Exercício 27 · Validar um pedido de renovação

**Nível:** Intermédio

A API da Biblioteca vai receber pedidos de renovação em JSON. Escreve `lerPedidoDeRenovacao(entrada: unknown)`, que devolve um `Resultado<PedidoDeRenovacao, string[]>` (o tipo do exemplo 02 do módulo 06), em que `PedidoDeRenovacao` tem `emprestimoId` (texto com a forma P01) e `hoje` (um dia real no formato AAAA-MM-DD). A função junta todos os erros numa lista, recusa o que não é um objeto e recusa campos que não conhece (um cliente que mande `dataLimite` está a tentar escolher o prazo). Escreve os testes para: um pedido válido; dois campos errados ao mesmo tempo, com as duas mensagens; o dia 2026-11-31, que não existe; um campo a mais; `null`, um texto e uma lista vazia. Exemplo de recusa:

    { ok: false, erro: ["campo desconhecido: dataLimite"] }

### Exercício 28 · Renovar com Resultado e sem mudar o original

**Nível:** Avançado

Escreve `renovar(emprestimo, reservas, hoje)`, que aplica a regra de renovação da Biblioteca (no máximo 1 renovação, mais 14 dias a contar da data-limite atual, só se não estiver em atraso e não houver reservas para esse livro) e devolve um `Resultado<Emprestimo, RecusaDeRenovacao>`. A recusa é uma união discriminada com quatro motivos, verificados por esta ordem: `ja_devolvido`, `em_atraso` (com o número de dias), `limite_de_renovacoes` (com o máximo) e `ha_reservas` (com quantas). Usa um tipo `Emprestimo` com campos `readonly` (id, livroId, dataLimite, dataDevolucao, renovacoes) e devolve um objeto novo, sem mudar o que recebeste. Escreve também `explicar(recusa)`, com um `switch` e a verificação exaustiva com `never`. Testa com os empréstimos ativos do curso em 2026-12-15 (P04 do livro L01, P06 do L03, P07 do L05 e P09 do L08) e as reservas R01, R02 e R03. Resultados esperados:

    P09 → renovado, nova data-limite 2027-01-07, renovacoes 1
    P04 → em_atraso, 7 dias
    P06 → ha_reservas, 2 (a data-limite é hoje: ainda não está em atraso)
    P07 → "há 1 reserva(s) para este livro"

Inclui um teste que passa o P09 por `Object.freeze` e confirma que o original ficou igual.

## Módulo 07 · Testes automáticos

### Exercício 29 · Testar o estado do prazo com test.each

**Nível:** Iniciante

Guarda esta função num ficheiro `exercicio-29.ts`:

    export type EstadoDoPrazo = "no prazo" | "último dia" | "em atraso";

    export function estadoDoPrazo(dataLimite: string, hoje: string): EstadoDoPrazo {
      if (hoje === dataLimite) return "último dia";
      return hoje < dataLimite ? "no prazo" : "em atraso";
    }

Escreve `exercicio-29.test.ts` com um `describe` e um `test.each` de pelo menos seis linhas (data-limite, hoje e estado esperado), em que o nome de cada caso mostre os valores com `%s`. Inclui os três estados, a passagem de um mês para o outro e a passagem de 2026 para 2027. Acrescenta um teste com nome de regra («o P06 da Biblioteca acaba hoje e ainda não está em atraso»), escrito com as três partes Preparar, Agir e Verificar marcadas por comentários.

### Exercício 30 · Um stub, um mock e um spy

**Nível:** Intermédio

Quando um exemplar reservado é devolvido, a Biblioteca avisa o primeiro leitor da fila. Escreve `avisarReservaDisponivel(livroId, deps)`, em que `deps` tem quatro funções: `reservasDoLivro(livroId)` devolve as reservas desse livro (pela ordem em que estão guardadas, que pode não ser a das datas), `leitor(id)` devolve o leitor ou `undefined`, `enviar(para, assunto)` envia um email e `aviso(mensagem)` escreve no registo. A função ordena a fila pela data, avisa o primeiro por email ou, se ele não tiver email, escreve no registo `reserva R09: leitor sem email, avisar no balcão`, e devolve o id da reserva avisada (ou `null` se não houver reservas). Testa três casos com duplos: a fila do L03 dada fora de ordem (R03 da Ana a 2026-12-11 antes de R01 da Carla a 2026-12-03), em que tem de ser a Carla a receber `O livro L03 está à sua espera`; um livro sem reservas, em que nada é enviado nem registado; e uma reserva do Diogo, que não tem email. Usa stubs para as duas primeiras funções e `mock()` do bun:test para as outras duas.

### Exercício 31 · Tirar o relógio de dentro da função

**Nível:** Intermédio

Esta função diz que empréstimos ativos acabam hoje, mas lê o relógio lá dentro:

    export function vencemHoje(emprestimos: Emprestimo[]): string[] {
      const hoje = new Date().toISOString().slice(0, 10);
      return emprestimos
        .filter((e) => e.dataDevolucao === null && e.dataLimite === hoje)
        .map((e) => e.id);
    }

O tipo `Emprestimo` só precisa de `id`, `dataLimite` e `dataDevolucao`. Faz três coisas. Primeiro, testa a função tal como está com `setSystemTime`, para os dias 2026-12-15 e 2026-12-16, sem te esqueceres de repor o relógio num `afterEach`. Depois, mostra com um teste o defeito escondido: às 00:30 de 15 de julho de 2026 em Lisboa (hora de verão, `2026-07-15T00:30:00+01:00`) a função usa o dia 14, porque o `toISOString` dá o dia em UTC. Por fim, escreve `vencemNoDia(emprestimos, relogio)`, que recebe o relógio como parâmetro e conta o dia do calendário de Lisboa (sugestão: `Intl.DateTimeFormat` com `timeZone: "Europe/Lisbon"`), e testa-a com relógios injetados, sem `setSystemTime`.

### Exercício 32 · Um fake, beforeEach e cobertura

**Nível:** Avançado

Escreve duas funções de serviço que trabalham sobre uma interface `Repositorio` (com `exemplar(id)`, `emprestimo(id)`, `ativosDoLeitor(leitorId)`, `guardar({ exemplar, emprestimo })` e `novoId()`):

- `requisitar(repo, { leitorId, exemplarId, limite }, hoje)` cria um empréstimo com 14 dias de prazo e marca o exemplar como emprestado, ou recusa com uma mensagem se o exemplar não existe, não está disponível ou o leitor já tem `limite` empréstimos ativos;
- `devolver(repo, emprestimoId, hoje)` marca a devolução, volta a pôr o exemplar disponível e devolve a multa (20 cêntimos por dia de atraso, no máximo 500), ou recusa se não há empréstimo ativo com esse id.

Ambas devolvem um Resultado (módulo 06). Nos testes, escreve um fake `RepositorioEmMemoria` com dois `Map`, cria-o de novo num `beforeEach` com os exemplares E02 e E03 disponíveis e o E07 em reparação, e testa as recusas, o caso normal e duas devoluções (no prazo e com 7 dias de atraso). Corre bun test --coverage. Que regra continua por testar apesar de a cobertura estar a 100%? Escreve o teste que falta.

## Módulo 08 · TDD e estratégias de teste

### Exercício 33 · O limite de empréstimos com TDD

**Nível:** Iniciante

Escreve, com TDD, a função `atingiuOLimite(tipo, ativos)`, em `exercicio-33.ts`, que diz se um leitor com `ativos` empréstimos ativos já atingiu o limite do seu tipo: 5 para adultos, 8 para estudantes e 3 para leitores infantis. Começa por uma lista de testes e segue o ciclo um teste de cada vez: escreve o primeiro teste em `exercicio-33.test.ts` antes de o ficheiro da função existir, corre o bun test e confirma que falha; faz o código mais simples que o põe a passar (pode ser `return false`); e só depois escreve o teste seguinte. Guarda a saída de cada vermelho. No fim, refatoriza: os três limites ficam numa tabela com o tipo como chave, e acrescenta um `test.each` com os casos que faltam (por exemplo, o estudante com 7 e com 8).

### Exercício 34 · A fila de reservas em bun:sqlite

**Nível:** Intermédio

Escreve, em `exercicio-34.ts`, três funções que recebem uma `Database` do bun:sqlite: `criarTabela(db)`, que cria a tabela `reservas` (id, livro, leitor e data, com a restrição de um leitor só poder reservar o mesmo livro uma vez); `reservar(db, reserva)`; e `filaDeReservas(db, livroId)`, que devolve as reservas desse livro por ordem de data e, no mesmo dia, por id, com os campos em camelCase (`livroId`, `leitorId`). Testa com uma base de dados `":memory:"` nova em cada teste, carregada com as reservas R01, R02 e R03 do curso guardadas fora de ordem: a fila do L03 começa pela Carla (leitor 3); um livro sem reservas tem a fila vazia; duas reservas no mesmo dia desempatam pelo id; e a base de dados recusa a mesma pessoa duas vezes na fila do mesmo livro. Fecha a base de dados no `afterEach`.

### Exercício 35 · Propriedades das datas

**Nível:** Intermédio

Escreve `somarDias(data, dias)` e `diasEntre(inicio, fim)` para datas ISO AAAA-MM-DD, contadas em dias UTC, e testa-as com propriedades sobre 500 casos gerados por um gerador pseudoaleatório com semente (podes copiar o mulberry32 do exemplo 03 para um ficheiro `gerador.ts`). Cada caso tem uma data entre 2026 e 2030 e dois saltos, `a` e `b`, entre -400 e 400 dias. Testa quatro propriedades: o resultado é sempre uma data ISO real; somar 0 dias não muda a data; `diasEntre(data, somarDias(data, a))` dá `a`; e somar `a` e depois `b` dá o mesmo que somar `a + b`. Depois escreve uma versão ingénua, `somarDiasIngenuo`, que cria a data com `new Date(data + "T00:00")` (hora local), soma com `setDate` e devolve `toISOString().slice(0, 10)`, e testa nela a propriedade de somar 0 dias com o fuso horário de Lisboa. Que contraexemplo aparece, e porquê?

### Exercício 36 · Um avaliador de mutantes

**Nível:** Avançado

Esta é a multa do curso, reduzida ao essencial (o número de dias de atraso já calculado):

    const taxa = (tipo: Tipo) => (tipo === "infantil" ? 10 : 20);

    export const multaCent: Multa = (tipo, dias) =>
      Math.min(Math.max(0, dias) * taxa(tipo), 500);

Escreve, em `exercicio-36.ts`, uma lista de pelo menos cinco mutantes desta função, cada um com um nome («min passa a max», «500 passa a 5000», ...), e uma função `avaliar(suite)` que recebe uma lista de casos (nome, tipo, dias e multa esperada) e devolve, para cada mutante, o nome do primeiro caso que o mata, ou `null` se ele sobreviver. Mostra o resultado de duas suites: uma fraca, com dois casos de adultos e estudantes, e uma forte, que acrescenta os casos que matam todos os sobreviventes. Escreve também `exercicio-36.test.ts`, que confirma que a suite forte passa na multa verdadeira e não deixa nenhum mutante vivo.

## Módulo 09 · Refatorização, código legado e dívida técnica

### Exercício 37 · Cheiros, nomes e números mágicos

**Nível:** Iniciante

Esta função, herdada de um sistema antigo, escreve o texto do aviso que a Biblioteca envia aos leitores. Guarda-a em `exercicio-37-antigo.ts`:

    export function aviso(nome: string, dl: string, h: string, t: string) {
      const d = (Date.parse(h) - Date.parse(dl)) / 86400000;
      if (d > 0) {
        let v = d * 20;
        if (t == "infantil") v = d * 10;
        if (v > 500) v = 500;
        return (
          "Caro(a) " +
          nome +
          ", o empréstimo está atrasado " +
          d +
          " dias. Multa: " +
          (v / 100).toFixed(2) +
          " euros."
        );
      }
      if (d > -3) {
        return (
          "Caro(a) " + nome + ", o empréstimo acaba dentro de " + -d + " dias."
        );
      }
      return "";
    }

Faz uma tabela com pelo menos cinco cheiros que encontras nela e, para cada um, o nome da refatorização que o trata. Depois, corre a função com cinco casos (um atraso de estudante, um atraso de leitor infantil acima do teto, um prazo que acaba dentro de 2 dias, um que acaba hoje e um sem aviso) e copia os textos para testes de caracterização em `exercicio-37.test.ts`. Por fim, escreve em `exercicio-37.ts` uma função `textoDoAviso(pedido)` que recebe um objeto com `nome`, `dataLimite`, `hoje` e `tipo`, sem números mágicos nem nomes de uma letra, e põe os mesmos testes a correr contra as duas versões. Mede a complexidade e o número de parâmetros das duas com o bun lint.

### Exercício 38 · Abrir pontos de costura

**Nível:** Intermédio

Este relatório lê o relógio e os dados de dentro da função, e por isso não tem pontos de costura. Guarda-o em `exercicio-38-antigo.ts`:

    export interface Emprestimo {
      id: string;
      leitorId: number;
      dataLimite: string;
      dataDevolucao: string | null;
    }

    const emprestimos: Emprestimo[] = [
      { id: "P04", leitorId: 5, dataLimite: "2026-12-08", dataDevolucao: null },
      {
        id: "P05",
        leitorId: 3,
        dataLimite: "2026-12-09",
        dataDevolucao: "2026-12-12",
      },
      { id: "P06", leitorId: 6, dataLimite: "2026-12-15", dataDevolucao: null },
      { id: "P07", leitorId: 2, dataLimite: "2026-12-19", dataDevolucao: null },
      { id: "P10", leitorId: 8, dataLimite: "2026-12-16", dataDevolucao: null },
    ];

    export function relatorioDeAtrasos(): string {
      const hoje = new Date().toISOString().slice(0, 10);
      let r = "";
      for (const e of emprestimos) {
        if (e.dataDevolucao == null && e.dataLimite < hoje) {
          r += e.id + " (leitor " + e.leitorId + ")\n";
        }
      }
      return r == "" ? "Sem atrasos." : r;
    }

Primeiro, caracteriza-o tal como está: escreve testes que fixam o relógio do sistema com `setSystemTime` e verificam o texto em três dias (2026-12-01, 2026-12-15 e 2026-12-17). Depois, numa versão nova, extrai uma função pura `relatorio(lista, hoje)` e faz a antiga delegar nela, recebendo um relógio opcional com o do sistema por omissão, para quem já a chama não ter de mudar nada. Corre os testes de caracterização contra as duas versões e acrescenta três testes que já não mexem no relógio: um empréstimo que acaba hoje, um já devolvido e o relógio passado pela costura nova.

### Exercício 39 · Pagar a dívida da renovação

**Nível:** Intermédio

O `renovar` do exemplo 02 tem um comentário `// DÍVIDA:`: a regra do curso proíbe renovar um empréstimo quando há reservas para o livro, e o código não o verifica. Copia `02-refatorizado.ts` para `exercicio-39.ts`, na pasta `exemplos/` do módulo 09, e paga a dívida com TDD. Escreve primeiro, em `exercicio-39.test.ts`, os testes da regra nova (o P07, com o L05 reservado pela Eva, é recusado e o empréstimo fica como estava; o P06, com o L03 reservado duas vezes, é recusado a 2026-12-14; o P09 continua a renovar; e o P07 renova se a reserva do L05 deixar de existir), vê-os falhar, e só depois muda o código. No fim, explica o que acontece aos testes de caracterização do exemplo 03 se os correres contra a versão nova, e o que fazes com eles.

### Exercício 40 · Uma migração sem bug do ano 2000

**Nível:** Avançado

Um sistema antigo guarda os leitores em linhas `nome;DD/MM/AA`, com o ano em dois dígitos. Escreve, em `exercicio-40.ts`, a migração para datas ISO, sem obsessão por primitivos: um tipo `DataISO` com marca (`string & { readonly marca: "DataISO" }`) e uma função `dataISO(texto)`, a única forma de obter um, que só aceita datas reais; `converterNascimento(antiga, hoje)`, que usa uma janela deslizante em vez de um pivô fixo (o século mais recente que não dê uma data de nascimento no futuro); e `migrar(linhas, hoje)`, que devolve os leitores migrados e as linhas rejeitadas. Testa com `hoje` igual a 2026-12-15: «20/02/20» é 2020 (uma janela fixa com pivô em 20 daria 1920), «16/12/26» é 1926, «29/02/00» é 2000, e «31/04/90», «29/02/27» e formatos errados são recusados.

## Módulo 10 · Controlo de versões e colaboração

### Exercício 41 · Seis mensagens de commit

**Nível:** Iniciante

Escreve uma mensagem Conventional Commits para cada uma destas alterações à Biblioteca, com tipo e, quando fizer sentido, âmbito: corrigir a multa dos leitores infantis, que estava a ser cobrada a 20 cêntimos por dia; acrescentar a pesquisa de livros por autor no catálogo; explicar no README como correr os testes; substituir a função `tratar` por `devolver` e `renovar`, retirando a antiga (quem a chamava deixa de compilar); acrescentar testes de propriedades para a multa; e indexar os empréstimos por leitor para a pesquisa ser mais rápida. Diz que versão sai da 2.3.1 com as seis, e qual sairia sem a quarta. Confirma as respostas com um ficheiro de testes, `exercicio-41.test.ts`, na pasta `exemplos/` do módulo 10, que use o `lerCommit`, o `subidaDoCommit` e o `proximaVersao` do exemplo 01.

### Exercício 42 · Um gancho commit-msg e um rebase com conflito

**Nível:** Intermédio

Num repositório de treino novo, fora de qualquer projeto, com o autor configurado só nesse repositório, cria uma pasta `ganchos/` com uma cópia do `01-commits.ts`, um script `validar-mensagem.ts` que lê o ficheiro com a mensagem (o Git passa-lhe o caminho como primeiro argumento), ignora as linhas começadas por `#` e termina com código 1 se a mensagem não seguir a especificação, e o gancho `commit-msg` que o chama. Ativa-o com `git config core.hooksPath ganchos` e confirma que um commit com a mensagem «arrumei o README» é recusado. Depois, cria um ramo `docs-testes` que muda a linha dos testes do README, muda a mesma linha no `main` com outro texto, faz rebase do ramo sobre o `main`, resolve o conflito juntando as duas intenções, termina o rebase e junta o ramo ao `main` só com avanço (`--ff-only`). Mostra o `git log --oneline --graph` final.

### Exercício 43 · Gerar o changelog a partir dos commits

**Nível:** Intermédio

Escreve, em `exercicio-43.ts`, a função `seccaoDoChangelog(versaoAnterior, data, mensagens)`, que usa o exemplo 01 para calcular a versão nova e devolve a secção do changelog no formato Keep a Changelog: um título `## [versão] - data` e as secções Added (os `feat`), Changed (as quebras e os `perf`) e Fixed (os `fix`), por esta ordem, só as que tiverem linhas. Cada linha leva o âmbito, quando existe, e as quebras levam `(BREAKING CHANGE)` no fim. Os commits que não interessam a quem usa o software (`docs`, `test`, `refactor` sem quebra, `chore`) ficam de fora, e uma mensagem fora da especificação é um erro. Testa com as mensagens do exercício 41 e com casos pequenos para cada regra.

### Exercício 44 · Rever as dependências antes de as atualizar

**Nível:** Avançado

Escreve, em `exercicio-44.ts`, a função `rever(declaradas, bloqueadas, avisos, nivelMinimo)`, que recebe os intervalos do `package.json`, as versões do `bun.lock` e uma lista de avisos de segurança, e devolve uma linha por problema, com os pacotes por ordem alfabética: um pacote declarado que falta no `bun.lock`; uma versão bloqueada que já não cumpre o intervalo declarado; e cada aviso que afeta a versão bloqueada, com a gravidade, o identificador, a versão corrigida e se a correção cabe no intervalo declarado (o que o `bun audit fix` resolve) ou obriga a mudar o `package.json`. O `nivelMinimo` (`low`, `moderate`, `high` ou `critical`) deixa de fora os avisos menos graves, como a opção `--audit-level` do bun audit. Usa o `Bun.semver.satisfies` e estes três avisos, tirados de uma execução do bun audit:

| Aviso | Pacote | Versões vulneráveis | Corrigida em | Gravidade |
|---|---|---|---|---|
| GHSA-xvch-5gv4-984h | minimist | >=1.0.0 <1.2.6 | 1.2.6 | critical |
| GHSA-c2qf-rxjj-qqgw | semver | >=7.0.0 <7.5.2 | 7.5.2 | high |
| GHSA-rfgr-cjwv-66j6 | semver | >=7.0.0 <7.8.6 | 7.8.6 | moderate |

## Módulo 11 · Integração e entrega contínuas

### Exercício 45 · As métricas DORA de uma semana

**Nível:** Iniciante

Na semana de 14 a 18 de dezembro, a Biblioteca teve seis implantações. Para cada uma tens a data em que chegou a produção, a data do commit mais antigo que levou, a data de recuperação (só nas que falharam) e se foi uma correção não planeada:

    I11  em 2026-12-14T09:00Z  commit 2026-12-11T16:00Z
    I12  em 2026-12-14T15:00Z  commit 2026-12-14T10:00Z  falhou, recuperada 2026-12-14T15:45Z
    I13  em 2026-12-14T16:10Z  commit 2026-12-14T15:50Z  não planeada
    I14  em 2026-12-16T11:00Z  commit 2026-12-16T03:00Z
    I15  em 2026-12-17T10:00Z  commit 2026-12-16T18:00Z  falhou, recuperada 2026-12-17T10:15Z
    I16  em 2026-12-18T14:00Z  commit 2026-12-18T12:00Z

Escreve um script em TypeScript que guarda estes dados numa lista e calcula as cinco métricas DORA: frequência por semana, lead time de alteração (mediana, em horas), tempo de recuperação (mediana, em minutos), taxa de falhas e taxa de retrabalho (em percentagem inteira). A saída esperada é:

    Frequência de implantação: 6 por semana
    Lead time de alteração (mediana): 6,5 h
    Recuperação de implantação falhada: 30 min
    Taxa de falhas das alterações: 33 %
    Taxa de retrabalho: 17 %

### Exercício 46 · Feature flags com tipos de leitor e prazo

**Nível:** Intermédio

Parte da função `estaAtiva` do exemplo 02 do módulo 11 e acrescenta à flag dois campos: `tipos`, a lista dos tipos de leitor que a podem ver (vazia quer dizer todos), e `removerAte`, uma data ISO depois da qual a flag conta como desligada, porque já devia ter sido apagada do código. A função passa a receber o leitor (id e tipo) e a data de hoje: `estaAtiva(flag, leitor, hoje)`. Escreve também `flagsExpiradas(flags, hoje)`, que devolve os nomes das flags fora do prazo, para o pipeline avisar.

Escreve os testes com o bun test: um tipo da lista vê a flag; um tipo fora da lista não a vê, mesmo a 100%; a lista vazia aceita todos; no último dia a flag ainda está ativa; no dia seguinte já não; `flagsExpiradas` devolve só as que passaram o prazo.

### Exercício 47 · Promover ou recuar um canary

**Nível:** Intermédio

A versão nova da Biblioteca está em canary. Escreve `decidirCanary(atual, canary)`, em que cada argumento é uma amostra com o número de pedidos, o número de erros e o percentil 95 do tempo de resposta em milissegundos. A função devolve "esperar" se o canary tiver menos de 200 pedidos; "recuar" se a taxa de erros do canary passar a da versão atual em mais de um ponto percentual, ou se o percentil 95 for mais de 20% pior; e "promover" nos outros casos. Guarda os limites numa constante.

Testa com test.each, com a versão atual a 9500 pedidos, 19 erros e 120 ms: 150 pedidos sem erros dá "esperar"; 500 pedidos com 1 erro e 110 ms dá "promover"; com 5 erros e 125 ms dá "promover"; com 7 erros dá "recuar"; com 1 erro e 150 ms dá "recuar". Evita casos de teste exatamente em cima do limite, onde os arredondamentos dos números decimais decidem o resultado.

### Exercício 48 · Um pipeline em paralelo e com --continuar

**Nível:** Avançado

Reescreve o pipeline do exemplo 01 do módulo 11 em fases. A primeira verifica os tipos; a segunda corre o lint e o formato em paralelo, porque não dependem um do outro; a terceira corre os testes. Por omissão, o pipeline para no fim da primeira fase com falhas. Com a opção --continuar, corre todas as fases e só no fim mostra a saída de cada etapa falhada. A última linha diz a cor, o número de etapas, quantas falharam e o tempo total, e o código de saída é 1 se alguma falhou.

Experimenta numa pasta de treino com um ficheiro que tem um debugger esquecido e está mal formatado. Com --continuar, a saída deve ter esta forma (os tempos variam):

    ✓ verificar tipos (637 ms)
    ✗ lint (1042 ms)
    ✗ formato (559 ms)
    ✓ testes (570 ms)
    --- lint ---
    ...
    --- formato ---
    ...
    Pipeline vermelho: 4 etapas, 2 com falhas, 2263 ms

## Módulo 12 · Arquitetura de software

### Exercício 49 · Um ADR para os avisos

**Nível:** Iniciante

A Biblioteca tem de avisar o leitor por email quando um exemplar fica guardado para a sua reserva. A equipa hesita entre duas opções: o caso de uso da devolução chama diretamente o serviço de email, ou publica um evento ExemplarGuardado e um módulo de avisos reage a ele, como no exemplo 04 do módulo 12. Sabe-se que o servidor de email da câmara falha algumas vezes por semana, que há leitores sem email (o Diogo Martins) e que no próximo ano a câmara quer também avisos por SMS.

Escreve o ADR 002 no formato de Michael Nygard: título, estado, contexto, decisão e consequências (as boas e as más). Não passes de 20 linhas.

### Exercício 50 · Cenários de qualidade para a Biblioteca

**Nível:** Intermédio

Escolhe cinco características da ISO/IEC 25010:2023: eficiência de desempenho, fiabilidade, segurança (security), manutenibilidade e flexibilidade. Para cada uma, escreve numa tabela um cenário da Biblioteca com três partes: a situação (o que acontece e em que condições), a resposta esperada do sistema e a medida que permite dizer se foi cumprida (um número). Acrescenta uma quarta coluna com a decisão de arquitetura do módulo 12 que ajuda a cumprir o cenário, e termina com dois pares de características que entram em conflito na Biblioteca, explicando porquê numa frase cada.

### Exercício 51 · Um segundo adaptador, com SQLite

**Nível:** Intermédio

Escreve um adaptador `RepositorioSqlite` que implementa a porta `RepositorioDoCatalogo` do exemplo 01 do módulo 12 com o bun:sqlite numa base de dados ":memory:". No construtor, cria as tabelas `livros` e `exemplares` e carrega os dados do módulo 00 numa transação. As consultas usam sempre parâmetros (nunca texto concatenado) e um id inexistente devolve undefined, como no repositório em memória.

Escreve um teste de contrato com describe.each que corre os mesmos cinco testes contra os dois adaptadores: os 10 livros por ordem de id; os exemplares do L04 (E06 emprestado e E07 em reparação); undefined para L99 e E99; guardar muda o estado; e o `ServicoDoCatalogo` empresta o E02 e passa a ver 0 de 2 disponíveis no L01. Por fim, troca o repositório na raiz de composição (`03-arranque.ts`) e confirma que a saída não muda. O que acontece ao teste de arquitetura do exemplo 05?

### Exercício 52 · Devolver e publicar um evento

**Nível:** Avançado

Acrescenta ao núcleo hexagonal do módulo 12 o caso de uso `devolver(exemplarId)`. Um exemplar que não existe dá "nao_encontrado"; um exemplar que não está emprestado dá "indisponivel"; caso contrário, o exemplar volta a "disponivel", é guardado e o núcleo publica o evento ExemplarDevolvido (com o id do exemplar e do livro) através de uma porta de saída nova, `PublicadorDeEventos`, que o construtor do serviço recebe.

No lado dos adaptadores, cria um `PublicadorNaConsola` que escreve cada evento numa linha e a rota POST /exemplares/:id/devolucao. Atualiza a raiz de composição para devolver o E05 duas vezes e consultar o L03. Escreve os testes: no núcleo, com um publicador falso que guarda os eventos numa lista, a devolução publica um evento e uma devolução recusada não publica nada; no adaptador HTTP, a rota nova chama `devolver`. O teste de arquitetura tem de continuar verde.

## Módulo 13 · Segurança, fiabilidade e operação

### Exercício 53 · Pesquisa por título sem injeção

**Nível:** Iniciante

O balcão quer pesquisar livros por parte do título. Um colega escreveu esta função, que junta o texto escrito pelo funcionário ao SQL:

    function procurarPorTitulo(texto: string): string[] {
      const sql = `SELECT id FROM livros WHERE titulo LIKE '%${texto}%'`;
      return bd.query<{ id: string }, []>(sql).all().map((l) => l.id);
    }

Cria um script que carrega os dez livros da Biblioteca (com carregarBiblioteca do módulo 00) numa tabela do bun:sqlite em memória e reescreve a função com uma consulta parametrizada. Há um segundo problema: no LIKE, os caracteres `%` e `_` são curingas, por isso uma pesquisa por «%» devolve todos os livros. Escapa-os com a cláusula ESCAPE. Mostra o resultado para «os», «Maias», «' OR 1=1 --», «%» e «_», e para «%» sem escapar.

### Exercício 54 · Validar um pagamento de multas

**Nível:** Intermédio

A rota POST /leitores/:id/pagamentos vai receber um corpo JSON com leitorId e valorCent. Escreve validarPagamento(corpo: unknown, porPagarCent: number), que devolve { ok: true, valor } ou { ok: false, erros }, seguindo a técnica do exemplo 02 do módulo 13: lista de campos permitidos (recusa tudo o resto, como um desconto vindo do cliente), leitorId e valorCent inteiros positivos (o valor em cêntimos, nunca 0,6 nem "60") e valorCent que não passa o que o leitor tem por pagar. Repara que porPagarCent é um argumento: o valor em dívida calcula-o o servidor, nunca vem do pedido.

Escreve testes com bun:test, usando test.each para os valores inválidos (lembra-te de pôr cada caso dentro de um array).

### Exercício 55 · Registos que não divulgam dados

**Nível:** Intermédio

Os registos são uma fonte de fugas de dados: uma password ou um email registado fica em ficheiros copiados para muitos sítios. Escreve um registo estruturado em JSON, com relógio injetado, que antes de escrever cada linha substitui por "[oculto]" o valor dos campos password, token, email e authorization (sem olhar a maiúsculas) e substitui por "[email]" qualquer endereço de email que apareça dentro de um texto. Mostra duas linhas de exemplo e escreve testes que provem, entre outras coisas, que a linha escrita não contém a password.

### Exercício 56 · Um disjuntor para o catálogo externo

**Nível:** Avançado

As novas tentativas do exemplo 04 ajudam com falhas curtas, mas, se o catálogo externo estiver em baixo durante uma hora, cada pedido da Biblioteca espera e falha várias vezes, e o catálogo recebe ainda mais carga. Um disjuntor (circuit breaker) resolve isto: depois de várias falhas seguidas, deixa de chamar o serviço durante um tempo.

Escreve a classe Disjuntor com três estados. Fechado: as chamadas passam e as falhas seguidas contam-se; ao chegar ao limite (3), abre. Aberto: as chamadas falham logo com o erro DisjuntorAberto, sem chamar o serviço. Meio-aberto: passada a espera (30 s), deixa passar uma chamada de experiência; se resultar, fecha; se falhar, volta a abrir por mais 30 s. Um sucesso, em qualquer momento, repõe a contagem. O relógio é injetado, para os testes não esperarem 30 segundos a sério. Escreve pelo menos cinco testes com bun:test.

## Módulo 14 · Projeto final: a Biblioteca

### Exercício 57 · Os empréstimos ativos de um leitor

**Nível:** Iniciante

No balcão, o funcionário quer ver o que um leitor tem em casa antes de lhe emprestar mais um livro. Acrescenta ao projeto do módulo 14 a rota GET /leitores/:id/emprestimos, que devolve os empréstimos ativos do leitor (os devolvidos não aparecem), cada um com o id, o exemplar, o título do livro, a data-limite, os dias de atraso e a multa a correr, em cêntimos. Um leitor que não existe dá 404 e um id que não é um número dá 400.

Põe o caso de uso no serviço (emprestimosAtivos), não no adaptador HTTP, e escreve os testes num ficheiro novo, `testes/emprestimos-do-leitor.test.ts`, contra o servidor arrancado com `port: 0`. Para a Eva, na data de referência, a resposta tem o P04, de Os Lusíadas, com 7 dias de atraso e 140 cêntimos.

### Exercício 58 · Pagar multas

**Nível:** Intermédio

Acrescenta a rota POST /leitores/:id/pagamentos, com o corpo { "valorCent": 300 }. O serviço ganha o caso de uso pagar(leitorId, valorCent), que regista um Pagamento com o id seguinte (G02, G03...) e a data de hoje, e devolve-o com o que fica por pagar. Recusa um valor que não seja um inteiro positivo e um valor maior do que o leitor tem por pagar (o valor em dívida calcula-o o servidor, como no exercício 54).

A porta Repositorio precisa de guardarPagamento e de um prefixo novo em proximoId: implementa-os nos dois repositórios. Escreve os testes com describe.each, para correrem com os dois. Um deles deve contar esta história: a Gabriela paga 3,00 € e continua bloqueada, porque fica com 2,00 € por pagar; com mais 1 cêntimo, já pode requisitar.

### Exercício 59 · Pesquisar livros

**Nível:** Intermédio

Muda a rota GET /livros para aceitar uma pesquisa opcional, GET /livros?q=eca, que encontra os livros cujo título ou autor contém o texto. A pesquisa não distingue maiúsculas nem acentos: «eca» encontra os dois livros de Eça de Queirós e «aparicao» encontra Aparição. Escreve a função pura normalizar(texto) no `dominio.ts` (procura String.prototype.normalize e a classe Unicode `\p{Diacritic}`), faz a filtragem no serviço e recusa com 400 uma pesquisa com mais de 50 caracteres.

Testa a função, o serviço com vários textos (com test.each) e a rota, incluindo um texto com acentos codificado no URL e um `%` sozinho, que não pode servir de curinga.

### Exercício 60 · Avisar o leitor quando a reserva fica guardada

**Nível:** Avançado

Hoje, quando um exemplar fica guardado para uma reserva, o serviço só escreve um registo. Cria uma porta Notificador, com o método enviar(para, assunto, texto), e passa-a ao ServicoDaBiblioteca como quarto argumento do construtor. Depois de uma devolução com reservas, o serviço avisa o primeiro da fila por email, com o título do livro e a data até à qual o exemplar fica guardado (3 dias, REGRAS.diasDeReservaGuardada).

Há dois casos difíceis. Um leitor sem email (o Diogo Martins) não pode ser avisado: o serviço escreve um aviso no registo para o balcão telefonar. E se o envio falhar (o servidor de email está em baixo), a devolução tem de ficar feita na mesma, com um aviso no registo. Escreve um adaptador NotificadorNaConsola para a raiz de composição e testes com um notificador falso que guarda as mensagens ou falha a pedido. Não te esqueças de atualizar quem já constrói o serviço.

## Fontes e leituras

- Documentação do Bun (test runner): https://bun.com/docs/test
- SWEBOK, o corpo de conhecimento da engenharia de software (IEEE Computer Society): https://www.computer.org/education/bodies-of-knowledge/software-engineering
- Catálogo de refatorizações de Martin Fowler: https://refactoring.com/catalog/
- Manifesto Ágil em português: https://agilemanifesto.org/iso/ptpt/manifesto.html
