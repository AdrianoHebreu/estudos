# 01 Fundamentos de cibersegurança

Antes de pegar em ferramentas, precisas do vocabulário e das ideias que estão por trás de tudo o que vem a seguir. Nesta aula vês o que se protege (a tríade CIA e mais duas propriedades), quem ataca e porquê, a diferença entre vulnerabilidade, exploração e carga, o que é a superfície de ataque e, com algum detalhe prático, a criptografia que vais encontrar em todo o curso: hash, cifra simétrica e assimétrica, assinaturas e TLS, com demonstrações reais em openssl. Fecha com a diferença entre autenticação e autorização. Do módulo 00 precisas da ética e do laboratório; aqui ainda não atacas nada.

## O que se protege: CIA e mais duas

A segurança da informação protege três propriedades, a tríade CIA, e na prática juntam-se-lhe mais duas:

| Propriedade | O que garante | Exemplo de violação |
|---|---|---|
| Confidencialidade | Só quem deve é que lê | Uma fuga de uma base de dados de clientes |
| Integridade | Os dados não são alterados sem autorização | Mudar o valor de uma transferência em trânsito |
| Disponibilidade | O sistema responde quando é preciso | Um ataque que deita o serviço abaixo |
| Autenticidade | Prova de quem enviou ou criou algo | Fazer-se passar por outra pessoa num email |
| Não-repúdio | O autor não pode negar o que fez | Negar ter assinado uma ordem digital |

Todo o ataque viola pelo menos uma destas, e toda a defesa protege pelo menos uma. Quando mais à frente classificares uma falha, pergunta sempre qual destas ela quebra.

## Quem ataca e porquê

Nem todos os atacantes são iguais, e a defesa muda com o adversário:

| Tipo | Motivação | Capacidade |
|---|---|---|
| Curiosos e principiantes | Diversão, estatuto | Baixa: ferramentas prontas, alvos fáceis |
| Crime organizado | Dinheiro (extorsão, fraude, roubo de dados) | Média a alta, muito ativo |
| Hacktivistas | Causa política ou social | Variável |
| Estados | Espionagem, sabotagem | Muito alta, paciente, recursos grandes |
| Ameaça interna | Vingança, dinheiro, erro | Alta: já está lá dentro |

Chama-se ameaça persistente avançada (APT) a um adversário com recursos que entra e fica meses sem ser notado. O defensor desenha o seu sistema para o atacante realista: a maioria das organizações cai por falhas simples e conhecidas, não por técnicas de estado.

## Vulnerabilidade, exploração, carga e risco

Quatro palavras que o curso usa a toda a hora:

| Termo | O que é |
|---|---|
| Vulnerabilidade | Uma fraqueza num sistema (um erro de código, uma configuração errada, uma password fraca) |
| Exploração (exploit) | O código ou a técnica que aproveita a vulnerabilidade |
| Carga (payload) | O que a exploração faz depois de entrar (abrir uma shell, ler um ficheiro) |
| Ameaça | Um possível acontecimento mau (alguém explorar a vulnerabilidade) |

O risco junta tudo: risco é a probabilidade de uma ameaça explorar uma vulnerabilidade, vezes o impacto que isso tem. Uma vulnerabilidade crítica num sistema sem valor e sem acesso tem risco baixo; uma vulnerabilidade média num sistema exposto e importante tem risco alto. O módulo 14 mostra como pontuar isto com o CVSS.

## Superfície de ataque

A superfície de ataque é o conjunto de todos os pontos por onde um atacante pode tentar entrar: portas abertas, aplicações web, formulários, APIs, contas de utilizador, dependências de software, pessoas (engenharia social). Um vetor de ataque é o caminho concreto que ele usa.

A primeira defesa é reduzir a superfície: fechar o que não é preciso, desligar serviços que não se usam, remover contas antigas, atualizar dependências. Boa parte do reconhecimento (módulos 03 a 05) é, do lado do atacante, medir essa superfície, e do lado do defensor, conhecê-la antes dele.

## Criptografia aplicada

A criptografia aparece em quase todas as aulas. Não precisas da matemática, mas precisas de saber para que serve cada tipo. Os exemplos abaixo correm com o openssl, que tens na tua máquina.

### Hash: integridade, só num sentido

Uma função de hash transforma qualquer entrada num resumo de tamanho fixo, de onde não se volta atrás. A mesma entrada dá sempre o mesmo resultado:

    $ printf 'cao123' | openssl dgst -sha256
    (stdin)= 01e4ac43fb353e5f96ba441e4b7ab47a2ce396c1dc4d6d044ac2919f9cb731b1
    $ printf 'cao123' | openssl dgst -sha256
    (stdin)= 01e4ac43fb353e5f96ba441e4b7ab47a2ce396c1dc4d6d044ac2919f9cb731b1

Serve para verificar integridade (se o hash mudou, o ficheiro mudou) e para guardar passwords sem as guardar em claro. Mas um hash igual para a mesma entrada é um problema: duas pessoas com a mesma password ficam com o mesmo hash, e um atacante pré-calcula hashes de passwords comuns. A solução é o sal, um valor aleatório junto a cada password, que torna cada hash diferente:

    $ printf 'sal1:cao123' | openssl dgst -sha256
    (stdin)= 28b2fdaf564439669088ea8c3644666008c47ede99746749a2a67f9806c1a852
    $ printf 'sal2:cao123' | openssl dgst -sha256
    (stdin)= 502fbf5ffcb69eba4cb7fa608b81e39bbc56e85f04a8b6d719b814c83878b13e

**ATENÇÃO:** o SHA-256 é rápido de propósito, o que é mau para guardar passwords: um atacante testa milhares de milhões por segundo. Para passwords usam-se funções lentas e com sal, como o bcrypt, o scrypt ou o argon2 (módulo 09). O SHA-256 serve para integridade, não para guardar passwords sozinho.

### Cifra simétrica: a mesma chave dos dois lados

Uma cifra protege a confidencialidade: transforma texto legível em texto ilegível. Na cifra simétrica, a mesma chave cifra e decifra. O AES é o padrão:

    $ openssl enc -aes-256-cbc -pbkdf2 -in msg.txt -out msg.enc -pass pass:umachavefraca
    $ openssl base64 -in msg.enc
    U2FsdGVkX1/0HS8GN4EsviK8jjdA+etNcleGuOtPYYGj9cp35MzmvsO0NtF+TXDS
    $ openssl enc -d -aes-256-cbc -pbkdf2 -in msg.enc -pass pass:umachavefraca
    relatorio secreto

É rápida e serve para grandes volumes de dados, mas tem um problema: como é que as duas pontas combinam a chave sem alguém a apanhar pelo caminho?

### Cifra assimétrica: um par de chaves

A cifra assimétrica resolve isso com duas chaves ligadas: uma privada, que guardas, e uma pública, que distribuis. O que uma cifra, só a outra decifra. Gerar um par com RSA:

    $ openssl genrsa -out priv.pem 2048
    $ openssl rsa -in priv.pem -pubout -out pub.pem
    $ head -2 pub.pem
    -----BEGIN PUBLIC KEY-----
    MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA3r31NTkpLBiikDyYt8BA

Quem quiser enviar-te algo secreto cifra-o com a tua chave pública, e só a tua privada o abre. É mais lenta do que a simétrica, por isso, na prática, combina-se: a assimétrica troca uma chave simétrica, e depois os dados seguem cifrados com a simétrica, que é rápida. É o que o TLS faz.

### Assinaturas digitais: autenticidade e não-repúdio

O par de chaves também assina. Assinas com a tua chave privada, e qualquer pessoa confirma com a tua pública que foste tu e que nada mudou:

    $ openssl dgst -sha256 -sign priv.pem -out msg.sig msg.txt
    $ openssl dgst -sha256 -verify pub.pem -signature msg.sig msg.txt
    Verified OK

Se a mensagem mudar uma letra, a verificação falha. É assim que se garante que uma atualização de software veio mesmo de quem diz.

### TLS: o cadeado do HTTPS

O TLS (a tecnologia por trás do HTTPS) junta tudo isto: usa certificados e criptografia assimétrica para autenticar o servidor e combinar uma chave, e depois cifra a sessão com criptografia simétrica. É o que separa o HTTP, que vai em claro e qualquer pessoa na rede lê (vais ver isso no módulo 05), do HTTPS, que vai cifrado.

## Autenticação e autorização

Duas ideias que se confundem muito:

| Conceito | Pergunta a que responde |
|---|---|
| Autenticação | Quem és tu? Provas a tua identidade |
| Autorização | O que podes fazer? Que permissões tens |

A autenticação usa um ou mais fatores: algo que sabes (password), algo que tens (telemóvel, chave física), algo que és (impressão digital). Juntar dois ou mais é a autenticação multifator (MFA), e é das defesas que mais estraga a vida a um atacante com uma password roubada.

A autorização vem depois e segue o princípio do menor privilégio: cada utilizador e cada serviço tem só as permissões de que precisa, e mais nenhuma. Quando este princípio falha, um atacante que entra com uma conta simples consegue chegar a tudo (é a escalada de privilégios do módulo 13, e a falha A01 do OWASP no módulo 06).

## Resumo

| Ideia | Em poucas palavras |
|---|---|
| Tríade CIA | Confidencialidade, integridade, disponibilidade |
| Risco | Probabilidade de explorar uma vulnerabilidade, vezes o impacto |
| Superfície de ataque | Todos os pontos por onde se pode tentar entrar |
| Hash | Resumo num só sentido, para integridade e passwords (com sal) |
| Cifra simétrica | A mesma chave dos dois lados, rápida (AES) |
| Cifra assimétrica | Par de chaves pública e privada (RSA), troca de chaves e assinaturas |
| Autenticação vs autorização | Quem és vs o que podes fazer |
| Menor privilégio | Só as permissões estritamente necessárias |

## Erros comuns

| Erro | Porquê é grave | Como evitar |
|---|---|---|
| Guardar passwords com SHA-256 simples | É rápido de quebrar e sem sal | bcrypt, scrypt ou argon2, com sal |
| Confundir codificação com cifra | Base64 não protege nada, só transforma | Cifra com uma chave; base64 é só representação |
| Confundir autenticação com autorização | Deixa um utilizador simples fazer o que não devia | Verifica as permissões em cada ação |
| Confiar só na password | Uma password roubada chega para entrar | Ativa a autenticação multifator |
| Inventar a própria criptografia | É quase sempre fraca | Usa algoritmos padrão (AES, RSA, TLS) e bibliotecas conhecidas |

## Exercícios

**PRATICAR:** faz os exercícios 1 a 4 no módulo 17 e confere as soluções no módulo 19.

## Fontes oficiais

- [OWASP Top 10](https://owasp.org/Top10/2025/)
- [MITRE ATT&CK (táticas e técnicas de atacantes)](https://attack.mitre.org/)
- [NIST, glossário de segurança](https://csrc.nist.gov/glossary)
- [Documentação do openssl](https://docs.openssl.org/)
