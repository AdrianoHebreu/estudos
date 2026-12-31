# 17 Exercícios práticos

São 60 exercícios, quatro por módulo (do 01 ao 15), numerados de 1 a 60 pela ordem das aulas. Cada aula indica com **PRATICAR** os seus exercícios. Em cada módulo vão do mais fácil ao mais difícil, e o nível está indicado: Iniciante, Intermédio ou Avançado.

**ATENÇÃO:** todos os exercícios práticos se resolvem no laboratório isolado do módulo 00 (Docker em rede interna), na tua própria máquina ou sobre os dados fictícios do curso. Nunca uses estas ferramentas contra sistemas que não sejam teus nem contra alvos para os quais não tenhas autorização por escrito. A parte técnica é inútil sem a parte legal e ética do módulo 00.

## Módulo 01 · Fundamentos de cibersegurança

### Exercício 1 · Que propriedade foi violada?

**Nível:** Iniciante

Para cada caso, indica a propriedade principal que falhou (confidencialidade, integridade, disponibilidade, autenticidade ou não-repúdio) e uma medida que o teria evitado:

1. Um portátil sem cifra de disco é roubado com a lista de clientes.
2. Alguém muda o IBAN num ficheiro de pagamentos antes de ser enviado ao banco.
3. A loja online fica fora de serviço durante a Black Friday por excesso de pedidos.
4. Chega um email que parece do diretor, mas foi enviado de fora.
5. Um funcionário aprova uma despesa numa conta partilhada por cinco pessoas e depois nega tê-lo feito.

### Exercício 2 · O que se corrige primeiro?

**Nível:** Iniciante

Tens quatro falhas e tempo para corrigir uma por dia. Dá a cada uma uma probabilidade e um impacto de 1 a 5, calcula o risco e ordena-as:

- A: falha crítica num servidor de testes desligado da rede e sem dados reais.
- B: password de origem na página de administração da loja, exposta à internet.
- C: cabeçalho que revela a versão do Apache no site público.
- D: falta de autenticação multifator no email de todos os funcionários.

### Exercício 3 · Integridade com hash e com HMAC

**Nível:** Intermédio

Cria o ficheiro `f.csv` com as linhas `fatura;total` e `1;25,00`. Calcula o SHA-256, muda 25,00 para 95,00 e calcula-o outra vez. Depois responde: se guardares o hash ao lado do ficheiro, o que impede quem o altera de alterar também o hash? Resolve o problema com um HMAC.

### Exercício 4 · Assinar e apanhar uma alteração

**Nível:** Avançado

Cria um par de chaves RSA de 2048 bits, assina o ficheiro do exercício anterior e verifica a assinatura. Acrescenta uma linha ao ficheiro e verifica de novo. Explica quando escolherias uma assinatura em vez de um HMAC.

## Módulo 02 · Redes e protocolos para segurança

### Exercício 5 · Serviços e cifra

**Nível:** Iniciante

Um varrimento encontrou num servidor as portas 21, 22, 23, 80, 443 e 3306. Para cada uma, diz o serviço habitual, se o tráfego vai em claro e o que recomendas.

### Exercício 6 · Dentro ou fora do âmbito?

**Nível:** Intermédio

A autorização diz «192.168.10.0/26». Com o módulo `ipaddress` do Python, responde: quantos endereços abrange, qual é o último, e se 192.168.10.63 e 192.168.10.64 estão dentro. Divide a rede em blocos /28. Por fim, diz quais destes endereços são privados: 10.1.2.3, 172.20.0.1, 172.40.0.1, 192.168.1.1 e 8.8.8.8.

### Exercício 7 · O que respondeu o servidor?

**Nível:** Intermédio

Enviaste um SYN a quatro portas da mesma máquina. Diz o estado de cada uma e o que concluis:

1. Porta 443: chegou SYN-ACK.
2. Porta 25: chegou RST, ACK.
3. Porta 3389: não chegou nada, nem à terceira tentativa.
4. Porta 80: chegou SYN-ACK, e o pedido seguinte recebeu 301 para https.

### Exercício 8 · Um vigia de certificados

**Nível:** Avançado

Escreve um programa em Python que receba o caminho de um certificado e diga quantos dias faltam para expirar, com três estados: EXPIRADO, RENOVAR (menos de 30 dias) e ok. Testa com dois certificados criados por ti com o openssl, um de 20 e outro de 90 dias.

## Módulo 03 · Reconhecimento e OSINT

### Exercício 9 · Passivo ou ativo?

**Nível:** Iniciante

Classifica cada ação como passiva ou ativa e diz se deixa rasto nos registos do alvo:

1. Consultar o RDAP de um domínio.
2. Correr o whatweb contra o site.
3. Ler anúncios de emprego da empresa que pedem experiência em Oracle.
4. Procurar subdomínios nos registos públicos de certificados.
5. Pedir o robots.txt do site.

### Exercício 10 · Ler os registos de um domínio

**Nível:** Iniciante

Com o RDAP e o nslookup, descobre sobre o example.com: o ano de registo, a data de expiração, quem gere o DNS e se o domínio pode enviar email. Diz de que resposta tiraste cada facto.

### Exercício 11 · Que cabeçalhos ajudam quem?

**Nível:** Intermédio

No laboratório, pede só os cabeçalhos da página inicial do Juice Shop. Indica dois que protegem o utilizador, um que é largo demais e um que dá informação curiosa. Recomenda uma alteração.

### Exercício 12 · Um inventário de cabeçalhos

**Nível:** Avançado

Escreve um programa em Python, só com a biblioteca padrão, que receba vários endereços e mostre para cada um os cabeçalhos de segurança em falta (Content-Security-Policy, X-Content-Type-Options, X-Frame-Options, Referrer-Policy) e os que revelam tecnologia (Server, X-Powered-By). Corre-o contra os dois alvos do laboratório.

## Módulo 04 · Nmap e descoberta de serviços

### Exercício 13 · Escolher as opções

**Nível:** Iniciante

Escreve o comando do Nmap para cada objetivo, sempre contra est-dvwa ou a rede do laboratório:

1. Saber que máquinas estão ligadas, sem varrer portas.
2. Ver todas as portas TCP.
3. Descobrir a versão do serviço na porta 80.
4. Verificar as portas UDP 53 e 161.
5. Guardar o resultado em todos os formatos, com o nome base.

### Exercício 14 · Ler um varrimento

**Nível:** Intermédio

Varre todas as portas de est-juice, est-dvwa e est-dvwa-db. Para cada porta aberta diz se faz sentido estar acessível a partir da máquina do atacante e o que recomendarias.

### Exercício 15 · O que mudou desde ontem?

**Nível:** Intermédio

Dentro de est-atacante, varre as portas 1 a 10000 da própria máquina e guarda em `antes.gnmap`. Liga um servidor de testes com `python3 -m http.server 8000`, varre outra vez para `depois.gnmap` e mostra só a diferença. Desliga o servidor no fim.

### Exercício 16 · A lista de portas permitidas

**Nível:** Avançado

Escreve um programa em Python que leia o XML do Nmap (-oX ou -oA) e compare as portas abertas com uma lista de portas permitidas por máquina. Permitidas: 3000 em est-juice e 80 em est-dvwa. Tudo o resto é inesperado.

## Módulo 05 · Wireshark e análise de tráfego

### Exercício 17 · Escrever filtros

**Nível:** Iniciante

Escreve o filtro de visualização do Wireshark para cada caso:

1. Só os pedidos HTTP.
2. Só as respostas HTTP com erro.
3. Todo o tráfego de e para 172.19.0.2.
4. Só as recusas de ligação (RST).
5. O início de cada sessão TLS.

### Exercício 18 · Encontrar o login que falhou

**Nível:** Intermédio

Gera as capturas com `capturar.sh`. Em `http.pcap`, encontra o número do pacote da resposta de erro e o seu estado. Em `portas.pcap`, lista as portas que recusaram a ligação. Quantas foram, e porque falta uma das nove?

### Exercício 19 · Contar portas por origem

**Nível:** Intermédio

Com o tshark e os comandos sort, cut e uniq, mostra quantas portas diferentes cada origem tentou abrir em `portas.pcap`. Diz a partir de que número darias um alerta e porquê.

### Exercício 20 · Um detetor com janela de tempo

**Nível:** Avançado

Escreve um programa em Python que leia do tshark o tempo, a origem, o destino e a porta de cada SYN, e avise quando uma origem tenta 5 ou mais portas do mesmo destino em 10 segundos. Só deve avisar uma vez por par. Confirma que dispara em `portas.pcap` e que fica calado em `http.pcap`.

## Módulo 06 · Segurança web e OWASP Top 10

### Exercício 21 · Que categoria é?

**Nível:** Iniciante

Indica a categoria do OWASP Top 10:2025 de cada caso:

1. Mudando o número no endereço, vê-se a encomenda de outro cliente.
2. O servidor mantém a conta admin com a password de origem.
3. Uma biblioteca com uma falha conhecida há dois anos.
4. Passwords guardadas com MD5 sem sal.
5. O serviço de permissões falha e a aplicação deixa passar.
6. Ninguém reparou em 40 000 logins falhados numa noite.
7. A loja permite reservar todos os bilhetes sem pagar.

### Exercício 22 · Os empréstimos dos outros

**Nível:** Intermédio

Numa biblioteca, um leitor só vê os seus empréstimos e um bibliotecário vê todos. Escreve `ver_emprestimo(utilizador, papel, numero)`, que recusa por omissão, regista a recusa e responde da mesma forma quando o empréstimo não existe. Escreve quatro testes.

### Exercício 23 · Comentários seguros

**Nível:** Intermédio

Escreve duas funções em Python com sqlite3: uma guarda um comentário (autor e texto), a outra devolve o HTML com os comentários de um autor. Têm de funcionar com o autor D'Artagnan e com o texto `3 < 5 & <i>verdade</i>`, que deve aparecer no ecrã tal como foi escrito.

### Exercício 24 · Um limitador de tentativas

**Nível:** Avançado

Escreve uma classe que bloqueia uma conta durante 60 segundos depois de 5 falhas. Se o serviço que verifica a password avariar, a classe recusa a entrada mas não conta como falha. O relógio deve ser injetado, para os testes não esperarem. Testa o bloqueio, o desbloqueio, a independência entre contas e a avaria.

## Módulo 07 · Proxies de interceção: Burp Suite e OWASP ZAP

### Exercício 25 · Preparar a sessão

**Nível:** Iniciante

Ordena os passos de um teste com proxy e diz o que corre mal se saltares cada um: correr a análise passiva; confirmar a autorização; remover o certificado do proxy; definir o âmbito na ferramenta; percorrer a aplicação como utilizador normal; repetir pedidos alterados.

### Exercício 26 · O cupão de desconto

**Nível:** Intermédio

A loja de treino vai aceitar o cupão NATAL10, de 10%. Um programador propôs que o navegador envie a percentagem no campo `desconto`. Explica o problema e escreve `total(pedido)` de forma segura, com testes para o cupão válido, um desconto enviado pelo cliente e quantidades inválidas.

### Exercício 27 · Verdadeiro ou falso positivo?

**Nível:** Intermédio

Para estes alertas do ZAP, diz como confirmarias cada um e se o porias no relatório: Content Security Policy Header Not Set; Vulnerable JS Library; Timestamp Disclosure; Modern Web Application.

### Exercício 28 · Resumir o relatório

**Nível:** Avançado

Escreve um programa em Python que leia o relatório traditional-json do ZAP e mostre os alertas por ordem de risco e de confiança, com o número de ocorrências. Os informativos só contam no fim.

## Módulo 08 · Injeção de SQL e sqlmap

### Exercício 29 · Encontrar as consultas frágeis

**Nível:** Iniciante

Quais destas linhas são frágeis, e porquê?

    1. bd.execute("SELECT * FROM livros WHERE id = ?", (id,))
    2. bd.execute(f"SELECT * FROM livros WHERE ano = {ano}")
    3. bd.execute("SELECT * FROM livros ORDER BY " + request.args["ordem"])
    4. bd.execute("SELECT * FROM livros WHERE titulo LIKE ?", (f"%{t}%",))
    5. bd.execute(f"SELECT * FROM {TABELA} WHERE id = ?", (id,))    # TABELA = "livros", constante

### Exercício 30 · Corrigir a pesquisa completa

**Nível:** Intermédio

Escreve `procurar(bd, texto, ordem, sentido, limite)` para uma tabela de livros (titulo, ano): pesquisa por parte do título, com ordenação por titulo ou ano, sentido asc ou desc e limite entre 1 e 100. Testa um título com apóstrofo, a pesquisa pelo sinal % e uma ordenação que não existe.

### Exercício 31 · Alerta com janela de tempo

**Nível:** Avançado

Melhora o detetor da aula: só há alerta quando a mesma origem causa 3 ou mais erros de SQL em 60 segundos, e o aviso diz em que páginas. Usa o ficheiro `registo.txt` do módulo 08.

### Exercício 32 · Escrever o achado

**Nível:** Intermédio

Num teste autorizado, a pesquisa de livros devolve um erro de sintaxe SQL quando o título tem um apóstrofo, e a conta da aplicação é administradora da base de dados. Escreve o achado para o relatório: título, classificação, prova, impacto, correção (imediata e de fundo) e como verificar.

## Módulo 09 · Passwords e armazenamento seguro

### Exercício 33 · Validar dois registos com sal

**Nível:** Iniciante

Na tua máquina de laboratório, executa `armazenar_password.py` com os valores fictícios da aula. Regista os quatro resultados funcionais. Explica por que motivo as duas contas com a mesma password têm verificadores distintos e que campos a aplicação precisa de conservar. Indica o teu âmbito de teste.

### Exercício 34 · Dimensionar a verificação

**Nível:** Intermédio

Uma equipa quer tolerar oito verificações legítimas simultâneas e está a avaliar o perfil scrypt da aula. Estima a memória de trabalho a partir dos 128 MiB aproximados por verificação. Usa a mediana observada como uma referência local. Propõe duas medições que ainda terias de fazer antes de aprovar a configuração. Explica como introduzir um perfil novo sem invalidar todos os registos antigos.

### Exercício 35 · Distinguir falhas de contas distintas

**Nível:** Avançado

Executa `detetar_falhas.py` com os eventos fictícios. Identifica o alerta por conta e o alerta por origem. Explica por que motivo a segunda falha para conta-b, o sucesso aos 260 segundos e a falha aos 310 segundos não aumentam o total de contas distintas na primeira janela. Indica uma situação em que investigarias o alerta sem suspender imediatamente as contas.

### Exercício 36 · Elaborar um plano de remediação

**Nível:** Intermédio

Uma aplicação fictícia tem uma base de dados antiga com verificadores rápidos sem sal. Há indícios de acesso indevido a uma cópia. Escreve um plano curto com duas ações imediatas, duas mudanças duradouras e duas evidências para verificar a correção. Inclui os sinais de autenticação e recuperação que analisarias. Limita o cenário aos sistemas e às contas explicitamente incluídos na autorização de laboratório.

## Módulo 10 · Metasploit na defesa e na deteção

### Exercício 37 · Classificar o que foi observado

**Nível:** Iniciante

Tens três registos fictícios. No primeiro, a firewall permitiu tráfego para TCP 445. No segundo, um IDS emitiu um alerta de SMB. No terceiro, um relatório de avaliação refere que o Metasploit abriu uma sessão, mas só apresenta a hora registada na ferramenta. Para cada um, indica o que podes afirmar e que evidência adicional procurarias. Regista o âmbito de laboratório.

### Exercício 38 · Analisar duas janelas de correlação

**Nível:** Intermédio

Executa `correlacionar_smb.py` com os dados de laboratório. Explica os resultados de SRV-ARQUIVO, SRV-FICHEIROS e SRV-IMAGEM. Calcula as diferenças entre alerta e acesso nos grupos de SRV-ARQUIVO e SRV-IMAGEM. Numa cópia local do programa, muda a janela de cinco para dez minutos, volta a correr e explica que resultados mudaram e porquê.

### Exercício 39 · Verificar a remediação de SMBv1

**Nível:** Avançado

Um inventário de treino confirma que um servidor suporta SMBv1 e que a atualização aplicável ao MS17-010 está em falta. Um cliente antigo continua a depender da partilha. Escreve um plano com a correção, uma medida temporária para reduzir o alcance, a revisão da dependência e três evidências que permitem validar a mudança. Inclui quem autoriza a mudança, a janela e o que fazer perante indisponibilidade.

### Exercício 40 · Escrever a nota de triagem

**Nível:** Intermédio

Usa os sinais de SRV-ARQUIVO para redigir uma nota para a equipa de resposta. Inclui resumo, evidência com horas UTC, estado da correção ainda desconhecido, limitações da correlação, próxima ação e responsável. Indica o que teria de ser observado para sustentar a hipótese de execução de código. Trabalha apenas com os registos fictícios da aula.

## Módulo 11 · Scanners de vulnerabilidades e triagem

### Exercício 41 · Ler o que o alerta demonstra

**Nível:** Iniciante

Usa o ficheiro fictício `relatorio_laboratorio.json`. Para N-01, P-13 e G-21, indica a ferramenta, o ativo, a observação e o que ainda precisas de confirmar. Explica a diferença entre a severidade indicada em G-21 e o QoD. Regista o âmbito de laboratório.

### Exercício 42 · Agrupar sem perder evidência

**Nível:** Intermédio

Executa `resumir_triagem.py` com os dados do módulo. Regista o número de alertas e grupos, identifica os dois pares agrupados e indica por que razão o programa conserva os identificadores originais. Explica por que motivo SRV-04 fica por verificar e WEB-03 fica inconclusivo.

### Exercício 43 · Justificar o falso positivo

**Nível:** Avançado

Em SRV-02, dois alertas de classe alta partem do cabeçalho Server. Usa a revisão registada no ficheiro fictício para escrever a decisão. Inclui a primeira hipótese, a evidência que a contradiz, a revisão completa do pacote, o boletim, a validade da decisão e o que te levaria a reabri-la. Distingue falso positivo de risco aceite.

### Exercício 44 · Decidir se o achado está corrigido

**Nível:** Intermédio

Depois de uma mudança no WEB-01, um relatório já não inclui CABECALHO-XCTO. A execução posterior apenas recebeu um redirecionamento para uma página de entrada diferente e deixou a rota original fora da cobertura. Decide o estado do achado. Indica três verificações que fariam falta antes de o fechar, a equipa responsável e um critério de fecho.

## Módulo 12 · Segurança de código e contentores

### Exercício 45 · Confirmar a regra de depuração

**Nível:** Iniciante

Executa o Semgrep sobre `exemplos/antes` e `exemplos/depois` com a regra local. Identifica o ficheiro, a linha e o valor que causou o achado. Explica por que motivo a mesma regra pode precisar de revisão quando o valor vem de outra configuração, e que diferença faria verificar uma resposta da aplicação em execução.

### Exercício 46 · Tratar um marcador de segredo

**Nível:** Intermédio

Executa o Gitleaks com o relatório redigido. Regista o identificador da regra, o ficheiro, a linha e os códigos de saída antes e depois. Confirma que o relatório oculta o marcador fictício. Para o cenário hipotético de uma credencial real exposta, indica duas ações imediatas e em que ponto verificarias o histórico ou os artefactos.

### Exercício 47 · Rever uma dependência com SCA

**Nível:** Intermédio

Analisa os dois manifestos com Trivy usando a mesma base de dados. Regista o CVE, o pacote, a versão identificada e a versão indicada como corrigida. Confirma o valor no aviso do fornecedor e explica por que motivo a correção no manifesto ainda precisa de ser verificada no artefacto distribuído.

### Exercício 48 · Comparar Dockerfile e imagem

**Nível:** Avançado

Compara os Dockerfiles com Trivy. Identifica o aviso que mudou e um aviso que ficou. Constrói só a imagem da pasta `depois`, verifica o UID efetivo e analisa a imagem local exportada. Apresenta a identidade do artefacto, o tipo de pacotes encontrados e dois controlos que manterias na entrega. Regista o âmbito de laboratório.

## Módulo 13 · Pós-exploração e escalada de privilégios

### Exercício 49 · Desenhar papéis com o menor privilégio

**Nível:** Iniciante

Na análise fictícia, um operador só precisa de consultar registos, um administrador tem de reiniciar um serviço durante uma janela aprovada e uma aplicação só lê encomendas. Para cada identidade, define as permissões mínimas, o ativo e uma operação que deva ser recusada. Indica como verificas que o acesso temporário do administrador terminou.

### Exercício 50 · Confirmar três mudanças de grupo

**Nível:** Intermédio

Executa `rever_privilegios.py` na máquina de laboratório. Usa E01, E02 e E08 para explicar por que motivo a autorização só corresponde a uma das três mudanças. Identifica os pares 4624 e 4672 associados, explica a ausência de E05 no resumo e indica o que a correlação não consegue demonstrar.

### Exercício 51 · Comparar a matriz com a firewall

**Nível:** Avançado

Usa o resultado de rede produzido pelo mesmo programa. Para F01, F02 e F03, identifica decisão esperada e observada, o impacto de cada divergência e o ponto de controlo que verificarias. Descreve uma verificação de fecho com um fluxo que deve ser permitido e outro que deve ser bloqueado. Trabalha apenas com os dados do laboratório.

### Exercício 52 · Redigir o encaminhamento para resposta

**Nível:** Intermédio

Escreve uma nota de triagem a partir de E02, E06, E07 e F02. Inclui os factos observados, o que falta confirmar, duas medidas de contenção aprováveis e os responsáveis de identidade e rede. Explica por que motivo F02 não pode ser atribuído à conta U-BRUNO com base nos dados fornecidos. Indica quando darias cada medida por concluída.

## Módulo 14 · Relatórios de pentest e gestão de vulnerabilidades

### Exercício 53 · Redigir o achado e o resumo executivo

**Nível:** Iniciante

Usa P14-01 e EV-00 do Portal Lab. Escreve duas frases para o resumo executivo e uma ficha técnica com ativo, versão, evidência, efeito observado, limite, correção proposta e critério de reteste. Indica a referência do âmbito. Mantém os identificadores fictícios e não inventes efeitos que a amostra não demonstra.

### Exercício 54 · Justificar o vetor CVSS v4.0

**Nível:** Intermédio

Introduz o vetor de P14-01 na calculadora oficial da FIRST. Regista a versão, o vetor e o valor com a categoria. Justifica as métricas PR, VC e SC. Propõe dois elementos de contexto que poderiam alterar a prioridade operacional. Usa o [exemplo na calculadora da FIRST](https://www.first.org/cvss/calculator/4.0#CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:L/VI:N/VA:N/SC:N/SI:N/SA:N).

### Exercício 55 · Decidir o estado após o reteste

**Nível:** Avançado

Executa `rever_fecho.py` com `registo_reteste.json`. Explica os resultados de R14-01, R14-02 e R14-03. Para R14-03, escreve o que o responsável ainda tem de comprovar antes de encerrar o achado e indica que decisão tomarias se o artefacto testado fosse de outra versão.

### Exercício 56 · Preparar a divulgação e a autorização

**Nível:** Intermédio

Preenche uma cópia da folha de autorização para Portal Lab em homologação. Limita o âmbito a contas de treino e indica uma exclusão e um critério de paragem. Depois redige uma minuta curta para o contacto de segurança do portal, com identificação do achado, condição observada, efeito, proposta de partilha da evidência e pedido de confirmação. Indica as referências portuguesas que consultarias num caso aplicável. A minuta fica por enviar.

## Módulo 15 · Defesa, deteção e resposta a incidentes

### Exercício 57 · Reforçar um serviço de laboratório

**Nível:** Iniciante

O Portal Lab permite administração a partir de postos comuns, usa uma conta administrativa partilhada e guarda apenas registos locais. Propõe três alterações de segurança. Para cada uma, indica o responsável e a evidência de verificação. Inclui uma operação legítima que deve continuar a funcionar e uma operação que deve ser recusada.

### Exercício 58 · Correlacionar com deduplicação e janela

**Nível:** Intermédio

Executa `correlacionar_incidente.py`. Explica os totais de eventos e por que EV-04 é sinalizado e EV-07 fica abaixo do limiar. Identifica o papel de EV-06, EV-08 e IDS-02. Numa cópia local do programa junto ao ficheiro de eventos, altera o limiar para dois e compara as conclusões.

### Exercício 59 · Interpretar um alerta IDS no SIEM

**Nível:** Avançado

O IDS de laboratório emitiu IDS-01 com a ação `allowed`. Explica o que podes registar, a diferença entre alerta e bloqueio efetivo e quais os campos que ligam o alerta a EV-04. Indica duas fontes adicionais e uma hipótese ATT&CK que poderias investigar. Explica como detetarias a falta de uma dessas fontes.

### Exercício 60 · Preparar a resposta e a recuperação

**Nível:** Intermédio

Preenche uma cópia da ficha de incidente para EV-04. Indica duas observações, duas lacunas, uma medida de contenção condicionada à aprovação, os responsáveis e os critérios de recuperação. Inclui uma melhoria de monitorização que resulte do caso. Trabalha apenas com os dados do laboratório.

## Fontes oficiais

- [OWASP Top 10](https://owasp.org/Top10/2025/)
- [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)
- [OWASP Juice Shop](https://owasp.org/www-project-juice-shop/)
- [Documentação do Nmap](https://nmap.org/book/man.html)
- [NIST SP 800-115 (Technical Guide to Information Security Testing)](https://csrc.nist.gov/pubs/sp/800/115/final)
