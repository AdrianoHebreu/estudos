# 06 Segurança web e OWASP Top 10

As aplicações web são a porta mais exposta de quase todas as organizações: estão na internet, aceitam dados de qualquer pessoa e guardam informação valiosa. O OWASP Top 10 é a lista de referência dos riscos mais importantes nestas aplicações. Nesta aula percorres as dez categorias da edição de 2025: o que são, como aparecem no código, como se corrigem e como se detetam. Quatro delas têm exemplos em Python que podes correr, com a versão frágil e a corrigida lado a lado. Do módulo 01 trazes a autorização e a criptografia; do módulo 02, o HTTP. Os módulos 07 e 08 passam à prática no laboratório.

## O que é o OWASP Top 10

O OWASP (Open Worldwide Application Security Project) é uma fundação sem fins lucrativos que publica guias e ferramentas gratuitas. O Top 10 junta dados de testes a muitas aplicações com um inquérito a profissionais. É um documento de sensibilização, não uma lista completa: para verificar uma aplicação a sério usam-se dois outros projetos.

| Projeto | Para que serve |
|---|---|
| Top 10 | Conhecer os riscos principais |
| WSTG (Web Security Testing Guide) | Saber como testar cada coisa, passo a passo |
| ASVS (Application Security Verification Standard) | Lista de requisitos que uma aplicação segura cumpre |

As categorias da edição de 2025, e o que mudou desde 2021:

| Código | Categoria | Mudança |
|---|---|---|
| A01 | Quebra do controlo de acessos | Continua em primeiro; passou a incluir o SSRF |
| A02 | Configuração de segurança errada | Subiu do quinto lugar |
| A03 | Falhas na cadeia de fornecimento de software | Alarga a antiga categoria dos componentes desatualizados |
| A04 | Falhas criptográficas | Desceu do segundo lugar |
| A05 | Injeção | Desceu do terceiro lugar |
| A06 | Desenho inseguro | Desceu do quarto lugar |
| A07 | Falhas de autenticação | Nome mais curto |
| A08 | Falhas de integridade de software ou dados | Mantém-se |
| A09 | Falhas de registo e alerta de segurança | O nome dá agora peso ao alerta |
| A10 | Tratamento errado de condições excecionais | Nova |

**NOTA:** muitos relatórios e cursos ainda citam a edição de 2021, em que A03 era a injeção e A10 o SSRF. Escreve sempre o ano junto ao código, por exemplo A05:2025.

## A01: quebra do controlo de acessos

A aplicação sabe quem és, mas não verifica se podes fazer o que pediste. O caso mais comum chama-se IDOR (referência direta insegura a um objeto): o número da fatura vem no endereço, e o servidor entrega-a a qualquer utilizador com sessão.

    def ver_fatura_fragil(utilizador, numero):
        return FATURAS[numero]  # não verifica se a fatura é dele

    def ver_fatura(utilizador, numero):
        fatura = FATURAS.get(numero)
        if fatura is None or fatura["dono"] != utilizador:
            logging.warning("acesso recusado utilizador=%s fatura=%s", utilizador, numero)
            return None  # a mesma resposta para "não existe" e "não é tua"
        return fatura

A Ana pede a fatura 2, que é do Rui, e depois a sua:

    $ python exemplos/01-acessos.py
    WARNING acesso recusado utilizador=ana fatura=2
    frágil:    {'dono': 'rui', 'total': '80,00 €'}
    corrigido: None
    corrigido: {'dono': 'ana', 'total': '25,00 €'}

- **Corrigir:** recusar por omissão e verificar a permissão no servidor, em cada pedido. Esconder o botão no ecrã não conta.
- **Detetar:** o aviso no registo. Muitos acessos recusados do mesmo utilizador, com números seguidos, são um sinal claro.

O SSRF (falsificação de pedidos do lado do servidor) faz agora parte desta categoria: a aplicação vai buscar um endereço dado pelo utilizador e acaba por aceder a sistemas internos. Corrige-se com uma lista de destinos permitidos.

## A02: configuração de segurança errada

O código está certo, mas a instalação não: passwords de origem, páginas de administração abertas, mensagens de erro com detalhes internos, serviços ligados sem necessidade. Já viste um caso no módulo 03, quando o DVWA anunciou a sua versão de PHP:

    X-Powered-By: PHP/8.6.0

- **Corrigir:** uma instalação endurecida e repetível, igual em todos os ambientes, sem contas de origem e com cabeçalhos de segurança (Content-Security-Policy, Strict-Transport-Security).
- **Detetar:** scanners de configuração (módulo 11) e revisão periódica do que está exposto.

## A03: falhas na cadeia de fornecimento de software

Uma aplicação moderna traz dezenas ou centenas de dependências, e cada uma pode ter falhas ou ser adulterada. O exemplo mais conhecido é o Log4Shell (CVE-2021-44228), de dezembro de 2021: uma falha no Log4j, uma biblioteca Java de registos, com a gravidade máxima no CVSS (10). Muitas equipas demoraram a responder porque nem sabiam que a usavam.

- **Corrigir:** manter um inventário das dependências (SBOM), fixar as versões num ficheiro de bloqueio, atualizar com regularidade e remover o que não se usa.
- **Detetar:** ferramentas como o Trivy, que comparam as tuas dependências com bases de vulnerabilidades conhecidas (módulo 12).

## A04: falhas criptográficas

Dados sensíveis sem cifra, algoritmos antigos, chaves escritas no código. O login em HTTP do módulo 05 é um caso. Outro é guardar passwords com um hash rápido. A forma certa usa sal e uma função lenta:

    def guardar(password):
        sal = os.urandom(16)
        return sal, hashlib.scrypt(password.encode(), salt=sal, n=2**14, r=8, p=1)

    $ python exemplos/03-passwords.py
    mesma password, resumos iguais? False
    password certa:  True
    password errada: False

- **Corrigir:** TLS em todo o lado, scrypt, bcrypt ou argon2 para passwords (módulo 09), e chaves num cofre de segredos.
- **Detetar:** procurar segredos no código com o Gitleaks (módulo 12) e tráfego sem cifra com o Wireshark (módulo 05).

## A05: injeção

A aplicação junta dados do utilizador a um comando, e o interpretador deixa de distinguir uns do outro. Acontece em SQL, em HTML (onde se chama XSS, cross-site scripting) e em comandos do sistema. Nem é preciso um atacante para o ver: basta um cliente chamado O'Neill, cujo apóstrofo fecha o texto antes do tempo.

    def procurar_fragil(nome):
        return bd.execute("SELECT id, nome FROM clientes WHERE nome = '" + nome + "'").fetchall()

    def procurar(nome):
        return bd.execute("SELECT id, nome FROM clientes WHERE nome = ?", (nome,)).fetchall()

    $ python exemplos/02-injecao.py
    frágil:    erro de SQL: near "Neill": syntax error
    corrigido: [(2, "Sean O'Neill")]
    HTML frágil:    <p>Gostei do <b>curso</b></p>
    HTML corrigido: <p>Gostei do &lt;b&gt;curso&lt;/b&gt;</p>

Se um apóstrofo inocente muda a consulta, um texto escolhido de propósito também a muda. Com parâmetros, o nome é sempre tratado como dado. No HTML passa-se o mesmo: sem escapar o comentário, o navegador interpreta as etiquetas que o utilizador escreveu.

- **Corrigir:** consultas parametrizadas, escapar a saída conforme o contexto (as bibliotecas de interface atuais fazem-no por omissão) e validar a entrada.
- **Detetar:** análise de código com o Semgrep (módulo 12) e erros de sintaxe SQL nos registos, que quase nunca são normais em produção.

## A06: desenho inseguro

Aqui o código faz o que foi pedido, mas o pedido estava errado: uma recuperação de password com a pergunta "como se chama o teu cão?", ou uma loja que não limita quantos bilhetes uma pessoa reserva. Nenhuma correção de código resolve um mau desenho.

- **Corrigir:** modelação de ameaças antes de programar. Para cada funcionalidade, pergunta quem a pode abusar, como e o que acontece a seguir.
- **Detetar:** revisão do desenho e casos de teste para o abuso, não só para o uso normal.

## A07: falhas de autenticação

Passwords fracas aceites, tentativas ilimitadas, sessões que nunca expiram. O mesmo exemplo das passwords inclui um limite de cinco falhas:

    $ python exemplos/03-passwords.py
    5 utilizador ou password errados
    6 bloqueado: espera e tenta mais tarde

A mensagem é igual quer falhe o utilizador quer falhe a password, para não revelar que contas existem.

- **Corrigir:** autenticação multifator, limite de tentativas, recusa de passwords que já apareceram em fugas e um sistema de autenticação já testado, em vez de um feito em casa.
- **Detetar:** muitas falhas de login numa conta, ou poucas falhas em muitas contas a partir da mesma origem.

**ATENÇÃO:** bloquear a conta de vez cria outro problema, porque qualquer pessoa pode bloquear os outros. Prefere um atraso crescente ou um bloqueio curto.

## A08: falhas de integridade de software ou dados

A aplicação confia em código ou dados sem confirmar a origem: atualizações sem assinatura, objetos desserializados vindos do utilizador, um script carregado de outro site.

- **Corrigir:** verificar assinaturas (módulo 01), usar formatos de dados simples como JSON e proteger o pipeline de publicação.
- **Detetar:** comparar o hash do que está em produção com o do que foi publicado.

## A09: falhas de registo e alerta

Sem registos não se sabe que houve um ataque; com registos que ninguém lê, também não. A edição de 2025 dá mais peso ao alerta.

| Registar | Nunca registar |
|---|---|
| Logins com e sem sucesso | Passwords, mesmo as erradas |
| Acessos recusados | Tokens e cookies de sessão |
| Mudanças de permissões | Números de cartão |
| Erros inesperados | Dados pessoais sem necessidade |

- **Corrigir:** registos centralizados, com hora, utilizador e origem, e alertas com um responsável definido (módulo 15).
- **Detetar:** faz o teste. Provoca dez logins errados no laboratório e vê se alguém é avisado.

## A10: tratamento errado de condições excecionais

A novidade de 2025. Quando algo falha, o que faz o código? Se a resposta é aceitar, a falha torna-se uma porta aberta (fail open). No exemplo, o serviço de permissões não responde:

    def pode_apagar_fragil(utilizador):
        try:
            return consultar_permissao(utilizador)
        except Exception:
            return True  # "para não incomodar o utilizador"

    $ python exemplos/04-excecoes.py
    ERROR permissão recusada por falha utilizador=rui erro=o serviço de permissões não respondeu
    frágil:    True
    corrigido: False

- **Corrigir:** na dúvida, recusar (fail closed), apanhar exceções concretas e mostrar ao utilizador uma mensagem genérica.
- **Detetar:** testes que desligam as dependências de propósito e alertas para picos de erros.

## Como usar a lista num teste

O Top 10 ajuda a não esquecer temas, mas quem dá o método é o WSTG. Num pentest a uma aplicação web, segue esta ordem: confirma o âmbito, percorre a aplicação como utilizador normal, desenha o mapa de páginas e parâmetros, testa categoria a categoria e regista cada achado com prova, impacto e correção (módulo 14).

## Resumo

| Categoria | A pergunta a fazer |
|---|---|
| A01 Acessos | O servidor confirma que isto é meu? |
| A02 Configuração | O que está ligado, exposto ou com a password de origem? |
| A03 Fornecimento | Sei que dependências uso e se têm falhas? |
| A04 Criptografia | O que viaja ou fica guardado sem proteção? |
| A05 Injeção | Os dados do utilizador podem virar comando? |
| A06 Desenho | Alguém pensou no abuso antes de programar? |
| A07 Autenticação | Quantas vezes posso errar a password? |
| A08 Integridade | Confirmo a origem do que executo? |
| A09 Registo | Se isto fosse atacado hoje, quem saberia? |
| A10 Exceções | Quando falha, recusa ou aceita? |

## Erros comuns

| Erro | Porquê é grave | Como evitar |
|---|---|---|
| Verificar permissões só no ecrã | O pedido pode ser feito sem o ecrã | Verifica sempre no servidor |
| Filtrar caracteres em vez de usar parâmetros | Há sempre um caso que escapa e estraga nomes reais | Consultas parametrizadas |
| Tratar o Top 10 como lista completa | Ficam riscos por testar | Usa o WSTG e o ASVS |
| Citar A03 sem o ano | O código mudou de significado em 2025 | Escreve A05:2025 |
| Aceitar o pedido quando algo falha | Uma avaria passa a ser uma falha de segurança | Recusa por omissão |

## Exercícios

**PRATICAR:** faz os exercícios 21 a 24 no módulo 17 e confere as soluções no módulo 19.

## Fontes oficiais

- [OWASP Top 10:2025](https://owasp.org/Top10/2025/)
- [OWASP Top 10:2025, introdução e mudanças](https://owasp.org/Top10/2025/0x00_2025-Introduction/)
- [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)
- [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/)
- [OWASP: prevenção de injeção de SQL](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)
- [OWASP: autorização](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
- [OWASP: registos de segurança](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)
- [Log4Shell (Wikipédia em inglês)](https://en.wikipedia.org/wiki/Log4Shell)
