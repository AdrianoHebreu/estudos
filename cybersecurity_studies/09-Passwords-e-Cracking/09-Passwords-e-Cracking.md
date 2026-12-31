# 09 Passwords e armazenamento seguro

Nesta aula vais guardar e verificar passwords, medir a latência de uma autenticação legítima e detetar padrões de falha. Revê o hash e o sal do módulo 01 e as categorias A04 e A07 do OWASP Top 10:2025 no módulo 06. Usa o âmbito de laboratório do módulo 00 e apenas dados fictícios. Os dois programas correm localmente e trabalham em memória. Qualquer teste a um serviço exige autorização escrita e um âmbito acordado.

## O que fica na base de dados

Quando uma conta é criada, a aplicação gera um sal aleatório e usa uma função própria para derivar um verificador da password. Guarda o verificador, o sal e os parâmetros de custo. Para autenticar, calcula um novo verificador com o mesmo sal e os parâmetros registados e compara-o com o guardado. A aplicação só precisa de confirmar que a entrada é válida.

| Elemento | O que guardar | Para que serve |
|---|---|---|
| Algoritmo e versão | Nome ou formato da biblioteca | Escolher como verificar e saber quando atualizar |
| Custo | Parâmetros associados ao verificador | Repetir a verificação com a configuração certa |
| Sal | Bytes aleatórios novos a cada criação | Distinguir registos com a mesma password |
| Verificador | Saída da função de derivação | Confirmar a entrada durante a autenticação |

O sal pode acompanhar o registo. Gera-o com uma fonte aleatória adequada e renova-o quando geras um verificador novo. Com sais independentes, duas contas que escolham a mesma password terão, na prática, verificadores diferentes. Isso impede reutilizar uma tabela pré-calculada comum a todos os registos.

O verificador continua a ser informação sensível. Controla o acesso à base de dados, às cópias de segurança e às exportações. Evita registar passwords, verificadores ou credenciais de recuperação na telemetria.

**NOTA:** TLS protege a transmissão. O armazenamento seguro protege outra parte do percurso, incluindo a cópia da base de dados. Aplica os dois controlos.

## Escolher a função e o custo

SHA-256 serve, por exemplo, para verificar a integridade de um ficheiro. Um hash rápido usado sozinho, mesmo com sal, tem um custo de verificação baixo para um segredo escolhido por uma pessoa. Para passwords, usa uma função de derivação com sal e parâmetros de custo. Escolhe uma implementação mantida.

| Função | Quando usar | O que confirmar |
|---|---|---|
| Argon2id | Primeira escolha segundo a OWASP | Memória, iterações e paralelismo |
| scrypt | Alternativa quando Argon2id estiver indisponível | Parâmetros N, r e p e memória disponível |
| bcrypt | Compatibilidade com sistemas antigos | Fator de custo e limite de entrada da biblioteca |

Em bcrypt, muitas implementações têm um limite de 72 bytes. Um carácter Unicode pode ocupar vários bytes. Verifica o comportamento da implementação e planeia a migração de contas antigas. Para sistemas novos, uma biblioteca de Argon2id pode gerir o sal e guardar uma representação que inclua os parâmetros.

Usa as orientações da OWASP como ponto de partida. Para Argon2id, um dos perfis apresentados usa 19 MiB, duas iterações e paralelismo 1. Para scrypt, a aula usa N igual a 2 elevado a 17, r igual a 8 e p igual a 1. O componente principal de memória deste perfil é de cerca de 128 MiB por verificação.

**ATENÇÃO:** Escolhe o perfil num servidor representativo e mede a latência e o consumo de memória com concorrência legítima. Define limites de utilização. Quando alterares o perfil, documenta a alteração e prepara o tratamento dos registos antigos.

## Verificar uma password fictícia

Executa o primeiro exemplo a partir da raiz de `cybersecurity_studies`. Usa Python com suporte a `hashlib.scrypt`. O programa cria dois registos em memória, testa a validação e mede três verificações da entrada conhecida.

    python -B 09-Passwords-e-Cracking/exemplos/armazenar_password.py

O código completo está em `exemplos/armazenar_password.py`. As chamadas abaixo são as duas operações principais do exemplo.

    registo = criar_registo(password_de_teste)
    aceite = verificar(password_de_teste, registo)

A função `criar_registo` gera 16 bytes de sal. A função `verificar` usa o perfil guardado e compara os resultados com `hmac.compare_digest`. O exemplo assume registos de confiança, criados pela própria aplicação. Num serviço, mantém o perfil e os limites de memória sob controlo da configuração do servidor. O argumento `maxmem` estabelece o limite que a implementação aceita para a operação. O processo ainda precisa de recursos para atender verificações concorrentes.

Saída real no ambiente local com Python 3.13:

    Sais distintos: True
    Verificadores distintos: True
    Entrada correta aceite: True
    Entrada incorreta rejeitada: True
    Mediana de 3 verificações válidas: 523,2 ms

As quatro primeiras linhas são verificações funcionais. A duração depende da máquina e da carga. A mediana de três amostras descreve esta execução. Mede também o percentil 95, o consumo de memória e o comportamento sob utilização concorrente antes de escolher um perfil para produção.

## Distinguir os padrões de risco

**NOTA:** Hydra, John the Ripper e Hashcat são ferramentas que os pentesters usam para avaliar a robustez de passwords. Fazem parte da imagem do laboratório, mas esta aula não as executa: explica o que elas põem à prova e como te defendes. O Hydra faz tentativas em linha contra um serviço. O John the Ripper e o Hashcat trabalham fora de linha, sobre verificadores copiados.

Um pedido enviado ao serviço é uma tentativa em linha. O serviço pode limitar a frequência, pedir um fator adicional e registar o resultado. Perante uma exposição da base de dados, o risco passa também pelos verificadores copiados. A eficácia da defesa depende do esquema de armazenamento e da gestão do incidente.

| Padrão | O que descreve | Controlo útil |
|---|---|---|
| Dicionário | Escolhas previsíveis ou palavras conhecidas | Lista de bloqueio e passwords longas e únicas |
| Força bruta | Pesquisa sistemática entre valores possíveis | Custo de derivação e limitação em linha |
| Tabelas pré-calculadas | Reutilização de resultados calculados de antemão | Sal aleatório por verificador |
| Password spraying | Poucas falhas observadas em muitas contas | Correlação entre contas e MFA |
| Credential stuffing | Uso de credenciais reutilizadas e já expostas | Passwords únicas, MFA e passkeys |

O login pode ter pouca atividade numa conta e, ainda assim, mostrar um padrão relevante quando olhas para muitas contas. O armazenamento com sal e custo limita o impacto de uma cópia da base de dados. O controlo de login e de recuperação limita o impacto da reutilização de credenciais em linha.

## Aplicar controlos no login e na recuperação

Segue uma política que valorize comprimento, unicidade e recuperação segura. O NIST SP 800-63B-4 fixa o mínimo em 15 caracteres quando a password é o único fator. Quando usada apenas como parte de MFA, admite um mínimo de oito. A mesma referência recomenda aceitar pelo menos 64 caracteres e evitar regras arbitrárias de composição.

1. Na criação ou alteração, compara a password inteira com uma lista de valores comuns ou comprometidos. Preserva a privacidade da entrada durante a consulta.
2. Permite gestores de passwords, preenchimento automático e colagem. Pede alteração quando houver indícios de compromisso.
3. Limita falhas por conta. Usa também sinais de contexto e evita bloquear permanentemente um utilizador legítimo devido a um único sinal.
4. Adota MFA e dá preferência a autenticação resistente a phishing, como passkeys com WebAuthn, quando apropriado.
5. Protege a recuperação e os pedidos de mudança de fator. Regista a decisão e revê sessões existentes quando houver indícios de compromisso.

**DICA:** Testa a recuperação com uma conta fictícia. Confirma que a alternativa mantém um nível de garantia adequado e gera registos suficientes para uma investigação.

## Detetar falhas nos registos

Regista hora em UTC, identificador de conta adequado ao contexto, origem observada, resultado e identificador do pedido. Restringe o acesso e a retenção dos registos. Quando existe um proxy, recolhe a origem a partir da infraestrutura que controlas. Uma origem partilhada pode corresponder a muitas pessoas.

O segundo programa trabalha com eventos fictícios. Em cada janela fixa de cinco minutos, conta falhas por conta e contas distintas com falhas por origem. O limiar de treino é cinco falhas numa conta ou quatro contas distintas numa origem. Uma conta repetida contribui uma vez para a contagem de contas distintas.

    python -B 09-Passwords-e-Cracking/exemplos/detetar_falhas.py

Saída real:

    Janela 0s: conta-a teve 5 falhas.
    Janela 0s: origem-3 teve falhas em 4 contas.

A origem 3 tem uma falha repetida na conta B. A repetição conta para as falhas dessa conta e mantém o conjunto de quatro contas distintas. A autenticação bem-sucedida e o evento depois dos 300 segundos ficam fora do primeiro alerta. Uma janela fixa também pode separar dois eventos próximos, por exemplo aos 299 e 300 segundos. Uma janela deslizante pode ser preferível quando esse efeito prejudica a deteção.

| Sinal | Verifica antes de decidir |
|---|---|
| Muitas falhas numa conta | Se o utilizador comunicou problemas ou houve mudança recente de password |
| Muitas contas numa origem | Se é um proxy, VPN ou ponto de acesso partilhado |
| Sucesso depois de várias falhas | Se houve mudança de contexto, MFA ou dispositivo |
| Alteração de recuperação após login | Se o titular reconhece o pedido e se existem eventos correlacionados |

**NOTA:** Um alerta é uma hipótese de investigação. Correlaciona com os resultados de MFA, a recuperação e a gestão de sessões. Ajusta limiares com a carga e o comportamento do serviço real.

## Migrar verificadores antigos

Inventaria o formato atual e define a configuração aprovada para novos registos. Quando uma conta autenticar legitimamente com um formato antigo permitido, usa a password que a aplicação acabou de validar para gerar um verificador no formato novo. Atualiza os metadados e o verificador juntos, preservando a consistência do registo.

Para contas que nunca voltam a entrar, considera uma campanha de redefinição ou a remoção de contas sem uso, conforme a política aplicável. Perante exposição de dados, trata o incidente antes de adotar uma migração gradual. Avalia os registos afetados, a rotação de credenciais, a proteção das sessões e as notificações previstas.

## Caso CafePress

Na queixa publicada em 2022, a Federal Trade Commission alegou que a CafePress tinha usado SHA-1 para armazenar passwords sem sal. A ordem final exigiu melhorias, entre elas reforçar a autenticação e reduzir os dados recolhidos e retidos. A alegação sobre o armazenamento consta da queixa da FTC. O resultado administrativo consta do anúncio da ordem final.

A lição para uma equipa de defesa é reduzir o impacto de uma exposição antes de ela acontecer. Usa um esquema adequado, limita as cópias de dados e prepara um processo para investigar e comunicar incidentes. Numa revisão, pede evidência da configuração efetiva e do procedimento de resposta.

## Resumo

| Se precisas de | Aplica |
|---|---|
| Guardar uma password de forma verificável | Derivação com custo, sal aleatório e parâmetros |
| Medir o efeito para utilizadores | Latência legítima e memória sob concorrência |
| Reduzir risco no login | Limites por conta, lista de bloqueio e MFA |
| Distinguir padrões de falha | Contas distintas, origem, janela e resultado |
| Atualizar registos antigos | Migração validada no login ou recuperação adequada |

## Erros comuns

| Erro | Correção |
|---|---|
| Guardar passwords em claro ou usar um hash rápido sozinho | Usar uma biblioteca de armazenamento de passwords |
| Reutilizar o mesmo sal | Gerar sal independente ao criar cada verificador |
| Escolher o custo com uma medição isolada | Verificar latência e memória no servidor de destino |
| Contar eventos como se fossem contas distintas | Contar identificadores distintos por janela |
| Registar dados de autenticação sensíveis | Registar só os campos necessários ao diagnóstico |

## Exercícios

**PRATICAR:** Faz os exercícios 33 a 36 no módulo 17.

## Fontes oficiais

- [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- [OWASP A04 Cryptographic Failures](https://top10.owasp.org/2025/A04_2025-Cryptographic_Failures/)
- [OWASP A07 Authentication Failures](https://top10.owasp.org/2025/A07_2025-Authentication_Failures/)
- [OWASP Credential Stuffing Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Credential_Stuffing_Prevention_Cheat_Sheet.html)
- [OWASP Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)
- [NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html)
- [Python hashlib e scrypt](https://docs.python.org/3.13/library/hashlib.html#hashlib.scrypt)
- [FTC queixa CafePress](https://www.ftc.gov/system/files/ftc_gov/pdf/1923209CafePressComplaint.pdf)
- [FTC ordem final CafePress](https://www.ftc.gov/news-events/news/press-releases/2022/06/ftc-finalizes-action-against-cafepress-covering-data-breach-lax-security-0)
