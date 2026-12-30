# 13 Segurança, fiabilidade e operação

Um sistema em produção vive num ambiente hostil: há quem tente entrar, redes que falham, dependências que trazem vulnerabilidades e picos de utilização às seis da tarde. Nesta aula vês como desenhar a Biblioteca para resistir a isso: o OWASP Top 10, a injeção de SQL e a validação de entrada, passwords e segredos, a cadeia de fornecimento, a modelação de ameaças, timeouts, novas tentativas e idempotência, e depois como a operas: registos estruturados, métricas, objetivos de serviço, incidentes e desempenho. Precisas da arquitetura do módulo 12 e do pipeline do módulo 11. Os exemplos estão na pasta `exemplos/` deste módulo.

## Segurança desde o desenho e o OWASP Top 10

Segurança não é uma etapa no fim: é uma propriedade do desenho, como a manutenibilidade. Cada decisão (o que se guarda, quem pode chamar o quê, o que se regista) abre ou fecha portas a atacantes. O OWASP (Open Worldwide Application Security Project) publica o Top 10, a lista dos riscos mais graves das aplicações web. A edição atual é a de 2025, a oitava:

| Risco (OWASP Top 10:2025) | Na Biblioteca |
|---|---|
| A01 Controlo de acessos quebrado | Um leitor consulta as multas de outro mudando o id no URL |
| A02 Configuração de segurança errada | O servidor mostra o rasto de uma exceção aos utilizadores |
| A03 Falhas na cadeia de fornecimento de software | Uma dependência comprometida entra numa atualização |
| A04 Falhas criptográficas | Passwords guardadas em texto ou com um hash rápido |
| A05 Injeção | O email do formulário vai colado dentro do SQL |
| A06 Desenho inseguro | A renovação não tem limite e alguém renova para sempre |
| A07 Falhas de autenticação | Sem limite de tentativas no início de sessão do balcão |
| A08 Falhas de integridade de software ou dados | Um ficheiro de importação do catálogo aceite sem verificação |
| A09 Falhas no registo e nos alertas | Ninguém dá por milhares de tentativas de entrada falhadas |
| A10 Tratamento errado de condições excecionais | Um erro a meio deixa um empréstimo criado sem exemplar marcado |

Em relação a 2021 há duas categorias novas e uma fusão: a A03, que alarga a antiga categoria dos componentes vulneráveis a toda a cadeia de fornecimento, e a A10, sobre erros e situações anormais mal geridas, são novas; a falsificação de pedidos do lado do servidor (SSRF) passou para dentro da A01.

## Injeção de SQL

A injeção acontece quando um dado do utilizador passa a ser lido como código. O exemplo 01 cria a tabela dos leitores no bun:sqlite em memória e procura por email de duas maneiras:

    // VULNERÁVEL: o texto do utilizador passa a fazer parte do SQL.
    const sql = `SELECT id, nome FROM leitores WHERE email = '${email}'`;
    return bd.query<Encontrado, []>(sql).all();

    // SEGURO: o SQL é fixo e o texto vai como parâmetro, nunca como código.
    const sql = "SELECT id, nome FROM leitores WHERE email = ?";
    return bd.query<Encontrado, [string]>(sql).all(email);

Executa com bun run 13-Seguranca-Fiabilidade-e-Operacao/exemplos/01-injecao-sql.ts:

    Vulnerável, com um email normal:
      SQL: SELECT id, nome FROM leitores WHERE email = 'eva.rodrigues@exemplo.pt'
      ids devolvidos: [5]
    Vulnerável, com x' OR '1'='1:
      SQL: SELECT id, nome FROM leitores WHERE email = 'x' OR '1'='1'
      ids devolvidos: [1, 2, 3, 4, 5, 6, 7, 8]
    Parametrizada, com x' OR '1'='1:
      ids devolvidos: []

O apóstrofo fecha o texto e o `OR '1'='1'` torna a condição sempre verdadeira: o atacante recebe os oito leitores. Com o parâmetro, a base de dados procura um email que se escreve literalmente `x' OR '1'='1` e não encontra nenhum. A regra é absoluta: nunca construas SQL juntando texto vindo de fora.

## Validar a entrada e escapar a saída

Os dados que atravessam uma fronteira (HTTP, ficheiros, filas) validam-se logo à entrada, com uma lista do que é permitido e não do que é proibido. O exemplo 02 recebe o corpo de um pedido de requisição como `unknown`, recusa campos que não conhece e só devolve um `PedidoDeRequisicao` tipado quando tudo está certo. Na saída, o texto vindo de utilizadores escapa-se para o contexto onde vai aparecer; para HTML, o Bun tem Bun.escapeHTML. Executa com bun run 13-Seguranca-Fiabilidade-e-Operacao/exemplos/02-validacao.ts:

    Aceite: {"leitorId":3,"exemplarId":"E13"}
    Recusado:
    - campo desconhecido: admin
    - leitorId tem de ser um inteiro positivo
    - exemplarId tem de ter a forma E01
    <p><b>Bruno</b>: &lt;script&gt;roubar()&lt;/script&gt; Ótimo!</p>

O script do comentário fica como texto e não corre no navegador de quem o lê (é a defesa contra o cross-site scripting). O ficheiro de testes ao lado tem uma armadilha real do test.each: cada caso vai dentro de um array, porque um `[]` sozinho é lido como zero argumentos e o teste fica à espera de um callback até ao timeout.

## Passwords, segredos e dependências

Uma password nunca se guarda: guarda-se um hash lento, com sal. O Bun.password usa por omissão o argon2id, o algoritmo que o OWASP recomenda (no mínimo 19 MiB de memória, 2 iterações e 1 de paralelismo; o Bun usa 64 MiB). O exemplo 03 regista e verifica uma password:

    async function registar(password: string): Promise<string> {
      return Bun.password.hash(password, { algorithm: "argon2id" });
    }

Executa com bun run 13-Seguranca-Fiabilidade-e-Operacao/exemplos/03-passwords.ts:

    Algoritmo: argon2id, v=19, m=65536,t=2,p=1 (180 ms)
    Tamanho do hash: 118 caracteres
    A mesma password dá o mesmo hash? false
    Verificar a certa: true; a errada: false
    Arranque recusado: Falta o segredo BIBLIOTECA_SMTP_PASSWORD no ambiente

Os 180 ms são de propósito: para quem inicia sessão é imperceptível, para quem tenta mil milhões de passwords roubadas é proibitivo. O hash leva o algoritmo, os parâmetros e o sal, por isso duas chamadas dão hashes diferentes e o verify sabe como comparar.

Os segredos (a password do servidor de email, chaves de APIs) vivem em variáveis de ambiente ou no cofre do serviço de alojamento, nunca no repositório: um segredo num commit fica no histórico mesmo depois de apagado e tem de ser trocado. O `.env` local vai para o `.gitignore`, e a aplicação recusa arrancar quando falta um segredo.

A cadeia de fornecimento são as dependências e as ferramentas que constroem o software. Fixa as versões com o `bun.lock` e o --frozen-lockfile (módulo 11), revê o que cada pacote novo traz e procura vulnerabilidades conhecidas. O Bun 1.5 tem bun audit; na pasta do curso, que só depende do `@types/bun`, dá:

    No vulnerabilities found (checked 4 packages) [234.00ms]

Além disso, segundo a documentação, o Bun não executa os scripts de instalação (como o postinstall) dos pacotes, a não ser os de uma lista embutida de pacotes populares do npm. Se definires `trustedDependencies` no `package.json`, essa lista é substituída pela tua, e `trustedDependencies: []` não deixa correr nenhum.

### Caso real: Log4Shell (2021)

O Log4j é uma biblioteca de registos em Java, usada em quase todo o software empresarial. Por omissão, o Log4j 2 substituía expressões como `${jndi:ldap://servidor/objeto}` dentro das mensagens registadas, indo buscar e executar código a um servidor remoto. Como as aplicações registam dados vindos dos utilizadores (um URL, um cabeçalho User-Agent), bastava enviar essa expressão para executar código no servidor. A falha existia desde 2013, foi comunicada à Apache a 24 de novembro de 2021 e recebeu o identificador CVE-2021-44228 a 10 de dezembro, com a gravidade máxima (CVSS 10). Seguiram-se as versões 2.15.0, 2.16.0, 2.17.0 e 2.17.1 para fechar falhas relacionadas. As lições: uma dependência pequena e indireta pode expor tudo; um registo também é uma fronteira, onde os dados nunca devem ser interpretados; e é preciso saber em minutos que versões de cada dependência estão em produção.

## Modelação de ameaças com STRIDE

Modelar ameaças é perguntar, ainda no desenho, o que pode correr mal. O STRIDE, criado na Microsoft por Praerit Garg e Loren Kohnfelder, dá seis categorias para percorrer cada componente e cada fluxo de dados:

| Ameaça | Propriedade violada | Na API da Biblioteca | Defesa |
|---|---|---|---|
| Spoofing (fazer-se passar por outro) | Autenticidade | Requisitar com o cartão de outro leitor | Autenticação forte no balcão e na API |
| Tampering (adulterar) | Integridade | Mudar `valorCent` num pedido de pagamento | Validar no servidor; nunca confiar no cliente |
| Repudiation (negar) | Não repúdio | Um funcionário diz que não anulou uma multa | Registo de auditoria com quem, o quê e quando |
| Information disclosure (divulgar) | Confidencialidade | Listar os emails dos leitores | Controlo de acessos; devolver só o necessário |
| Denial of service (negar o serviço) | Disponibilidade | Milhares de pesquisas por segundo | Limites de pedidos e timeouts |
| Elevation of privilege (subir privilégios) | Autorização | Um leitor chama a rota de anular multas | Verificar o papel em cada caso de uso |

## Fiabilidade: timeouts, novas tentativas e idempotência

Numa rede, tudo pode falhar ou demorar. Três regras resolvem a maior parte: cada chamada tem um timeout, só se repete o que é transitório (um 503, um timeout, nunca um 400) e repete-se com espera exponencial e aleatória (jitter), para que mil clientes não voltem todos no mesmo milissegundo. O exemplo 04 faz isto contra um catálogo externo simulado com Bun.serve:

    export function espera(tentativa: number, o: Opcoes): number {
      const teto = Math.min(o.maxMs, o.baseMs * 2 ** (tentativa - 1));
      return Math.round(o.aleatorio() * teto);
    }

Cada pedido usa `AbortSignal.timeout(100)` e o gerador aleatório tem semente, para a saída ser sempre igual. Executa com bun run 13-Seguranca-Fiabilidade-e-Operacao/exemplos/04-novas-tentativas.ts:

    Catálogo instável:
      tentativa 1: 503
      à espera 60 ms
      tentativa 2: 503
      à espera 90 ms
      tentativa 3: 200
    {
      isbn: "9789722025473",
      titulo: "Bichos",
    }
    Catálogo lento:
      tentativa 1: sem resposta em 100 ms
      à espera 85 ms
      tentativa 2: sem resposta em 100 ms
      desisti: timeout

Repetir só é seguro se a operação for idempotente: fazê-la duas vezes tem de dar o mesmo que uma. Ler é idempotente; pagar uma multa não é. A solução é o cliente mandar uma chave única por operação no cabeçalho Idempotency-Key e o servidor guardar a resposta de cada chave. O exemplo 05 simula a Carla a pagar os 60 cêntimos com uma rede que falha. Executa com bun run 13-Seguranca-Fiabilidade-e-Operacao/exemplos/05-idempotencia.ts:

    a1b2 → 201 {"id":"G02","leitorId":3,"valorCent":60} repetida=false
    a1b2 → 201 {"id":"G02","leitorId":3,"valorCent":60} repetida=true
    a1b2 → 422 {"erro":"chave usada com outro pedido"} repetida=false
    Pagamentos registados: 1

## Observabilidade: registos, métricas e traces

Observar um sistema é conseguir responder, a partir de fora, a perguntas que não previste. Usa três sinais: registos (o que aconteceu, um acontecimento por linha), métricas (números agregados no tempo, como pedidos por estado ou o percentil 95 da latência) e traces (o caminho de um pedido por vários serviços). O OpenTelemetry é o projeto aberto que normaliza a recolha e a exportação dos três, sem prender a um fornecedor. O exemplo 06 escreve registos em JSON, com um relógio injetado e um registo filho que junta o id do pedido a todas as linhas. Executa com bun run 13-Seguranca-Fiabilidade-e-Operacao/exemplos/06-registos.ts (mostro duas das seis linhas):

    {"ts":"2026-12-15T10:00:00.000Z","nivel":"info","msg":"pedido","servico":"biblioteca","pedidoId":"p1","caminho":"/livros","estado":200,"ms":12}
    ...
    {"ts":"2026-12-15T10:00:00.000Z","nivel":"erro","msg":"pedido falhou","servico":"biblioteca","pedidoId":"p6","caminho":"/emprestimos/P04/renovacao","estado":500,"ms":410}
    Pedidos por estado: 200: 3, 201: 1, 409: 1, 500: 1
    Latência: p50 18 ms, p95 410 ms

Repara que a mediana (18 ms) esconde o pedido lento; o percentil 95 mostra-o. Num registo estruturado, encontrar todos os erros do pedido p6 é um filtro, não uma pesquisa de texto. E nunca registes passwords, segredos nem dados pessoais desnecessários.

## SLI, SLO e orçamento de erro

O livro Site Reliability Engineering, de engenheiros da Google (Beyer e outros, 2016), deu nome a três ideias. Um SLI (indicador do nível de serviço) é uma medida, como a parte dos pedidos sem erro. Um SLO (objetivo) é o valor que a equipa quer atingir para esse indicador, como 99,5% em 28 dias. Um SLA é um contrato com os utilizadores, com consequências (um reembolso, uma penalização) se os SLO que contém não forem cumpridos. A diferença entre 100% e o SLO é o orçamento de erro: com 99,9% e um milhão de pedidos em quatro semanas, podem falhar 1000 (é o exemplo do The Site Reliability Workbook, de 2018). Enquanto há orçamento, a equipa lança; quando acaba, congela os lançamentos e trata da fiabilidade. O exemplo 07 avalia dois SLO da Biblioteca (o teste usa esse exemplo). Executa com bun run 13-Seguranca-Fiabilidade-e-Operacao/exemplos/07-slo.ts:

    Disponibilidade (sem erro 5xx): SLI 99,75 %, SLO 99,5 %
      orçamento 420, gastos 210, resta 50 %
    Latência (até 300 ms): SLI 98,83 %, SLO 99,0 %
      orçamento 840, gastos 980, resta -17 %
      orçamento esgotado: congelar lançamentos

Um SLO de 100% é um erro: nenhum sistema o cumpre, e tentá-lo impede qualquer mudança.

## Incidentes, post-mortems e desempenho

Quando algo corre mal em produção, primeiro restaura-se o serviço (recuar a implantação, desligar a flag) e só depois se procura a causa. No fim escreve-se um post-mortem sem culpa: a cronologia, o impacto, as causas que contribuíram, o que correu bem e as ações, cada uma com dono e prazo. Sem culpa não quer dizer sem responsabilidade: quer dizer que se pergunta porque o sistema deixou uma pessoa cometer o erro, porque quem tem medo de ser castigado esconde informação.

No desempenho, a regra é medir antes de otimizar: a intuição sobre onde está a lentidão falha muitas vezes. O exemplo 08 mede com Bun.nanoseconds duas formas de somar as multas de 2000 leitores em 50 000 empréstimos, depois de uma execução de aquecimento. Executa com bun run 13-Seguranca-Fiabilidade-e-Operacao/exemplos/08-medir.ts (os tempos variam de máquina para máquina):

    Simples: 187,4 ms (leitor 1: 480)
    Numa passagem: 1,2 ms (leitor 1: 480)
    Diferença: 158 vezes

Primeiro confirma-se que o resultado é igual (480 nos dois); depois decide-se se a diferença importa. Com os oito leitores reais da Biblioteca, a versão simples chega e é mais fácil de ler.

## Resumo

| Prática | Para que serve | Exemplo |
|---|---|---|
| OWASP Top 10:2025 | Conhecer os riscos mais graves | A05 Injeção |
| Consultas parametrizadas | Impedir a injeção de SQL | `WHERE email = ?` |
| Validar e escapar | Só aceitar o permitido; mostrar texto como texto | Bun.escapeHTML |
| Hash de passwords | Guardar sem poder recuperar | Bun.password com argon2id |
| Segredos no ambiente | Tirar credenciais do código | `BIBLIOTECA_SMTP_PASSWORD` |
| STRIDE | Procurar ameaças no desenho | Tampering do `valorCent` |
| Novas tentativas com jitter | Sobreviver a falhas transitórias | 100, 200, 400 ms no máximo |
| Idempotency-Key | Repetir sem efeitos duplicados | Um só pagamento G02 |
| Registos estruturados | Filtrar e agregar acontecimentos | Uma linha JSON por pedido |
| SLO e orçamento de erro | Equilibrar lançar e estabilizar | 99,5% em 28 dias |

## Erros comuns

| Erro | Porque acontece | Como corrigir |
|---|---|---|
| Juntar texto do utilizador ao SQL | Parece mais simples | Parâmetros sempre |
| Validar só no navegador | O formulário já valida | Validar de novo no servidor, na fronteira |
| Guardar passwords com SHA-256 | É um hash conhecido | Hash lento e com sal: argon2id |
| Segredos no repositório | Para funcionar «já» | Variáveis de ambiente; trocar o segredo se escapou |
| Repetir sem limite nem espera | Parece resiliência | Poucas tentativas, espera exponencial com jitter, só para erros transitórios |
| Repetir operações que não são idempotentes | O cliente não sabe se a primeira chegou | Idempotency-Key no servidor |
| Registar tudo em texto livre | É o console.log de sempre | JSON com campos fixos e id do pedido |
| Olhar só para a média da latência | É fácil de calcular | Percentis 95 e 99 |
| Procurar culpados num incidente | Reação natural | Post-mortem sem culpa, com ações e donos |

## Exercícios

**PRATICAR:** faz os exercícios 53 a 56 no módulo 15 e confere as soluções no módulo 17.

## Fontes e leituras

- [OWASP Top 10:2025](https://owasp.org/Top10/2025/)
- [OWASP, SQL Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)
- [OWASP, Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)
- [OWASP, Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- [Injeção de SQL (Wikipédia)](https://pt.wikipedia.org/wiki/Inje%C3%A7%C3%A3o_de_SQL)
- [Log4Shell (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Log4Shell)
- [STRIDE model (Wikipédia em inglês)](https://en.wikipedia.org/wiki/STRIDE_model)
- [Exponential backoff (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Exponential_backoff)
- [Google SRE, Service Level Objectives](https://sre.google/sre-book/service-level-objectives/)
- [Google SRE, Error Budget Policy](https://sre.google/workbook/error-budget-policy/)
- [Google SRE, Postmortem Culture](https://sre.google/sre-book/postmortem-culture/)
- [O que é o OpenTelemetry](https://opentelemetry.io/docs/what-is-opentelemetry/)
- [Documentação do Bun: hashing e Bun.password](https://bun.com/docs/runtime/hashing)
- [Documentação do Bun: scripts de instalação](https://bun.com/docs/pm/lifecycle)
