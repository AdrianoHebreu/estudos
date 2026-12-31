# 02 Redes e protocolos para segurança

Quase tudo o que atacas e defendes viaja por uma rede. Esta aula dá-te o modelo mental das redes do ponto de vista da segurança: as camadas, os endereços e as portas, a diferença entre TCP e UDP, o aperto de mão (handshake) que abre uma ligação, os protocolos de aplicação mais comuns e, com capturas reais do laboratório, a diferença entre o que vai em claro e o que vai cifrado. Do módulo 01 trazes a tríade CIA; aqui vais perceber porque a confidencialidade se perde quando o tráfego não é cifrado. As capturas desta aula foram feitas no laboratório do módulo 00, contra o alvo est-dvwa.

## O modelo em camadas

Uma mensagem na rede é tratada por camadas, cada uma com a sua função. O modelo TCP/IP tem quatro:

| Camada | Função | Exemplos |
|---|---|---|
| Aplicação | O que o programa fala | HTTP, DNS, SSH, SMTP |
| Transporte | Entregar aos programas certos, com ou sem garantia | TCP, UDP |
| Internet | Levar o pacote de uma rede a outra | IP, ICMP |
| Ligação | Mover dados no meio físico local | Ethernet, Wi-Fi, ARP |

Para a segurança, cada camada tem os seus ataques e as suas defesas: na ligação, o envenenamento de ARP; na internet, a falsificação de endereços; no transporte, o varrimento de portas (módulo 04); na aplicação, quase tudo o resto do curso.

## Endereços e portas

Um endereço IP identifica uma máquina na rede (por exemplo, 172.19.0.2 no laboratório). Uma porta identifica um serviço dentro dessa máquina: o mesmo computador pode ter um servidor web na porta 80 e um servidor SSH na porta 22 ao mesmo tempo. Um serviço é, então, um par de endereço e porta.

As portas de 0 a 1023 são as bem conhecidas, reservadas a serviços comuns. Vale a pena saber de cor as mais frequentes, porque são o primeiro que um atacante procura:

| Porta | Serviço | Protocolo |
|---|---|---|
| 22 | SSH (acesso remoto seguro) | TCP |
| 25 | SMTP (envio de email) | TCP |
| 53 | DNS (nomes para endereços) | UDP e TCP |
| 80 | HTTP (web em claro) | TCP |
| 443 | HTTPS (web cifrada) | TCP |
| 445 | SMB (partilha de ficheiros Windows) | TCP |
| 3306 | MySQL | TCP |
| 3389 | RDP (ambiente de trabalho remoto) | TCP |

### Redes, máscaras e endereços privados

Um endereço vem quase sempre com uma máscara, escrita como /24 ou /16: diz quantos bits identificam a rede. Os bits que sobram identificam as máquinas.

| Notação | Endereços | Uso típico |
|---|---|---|
| /32 | 1 | Uma só máquina |
| /28 | 16 | Um grupo pequeno de servidores |
| /24 | 256 | Uma rede de escritório |
| /16 | 65 536 | Uma rede grande; é a do laboratório (172.19.0.0/16) |

Isto importa num teste porque o âmbito se escreve assim. Autorização para 192.168.10.0/26 abrange os endereços até 192.168.10.63; o 192.168.10.64 já está fora. O módulo `ipaddress` do Python tira as dúvidas:

    >>> import ipaddress
    >>> rede = ipaddress.ip_network("192.168.10.0/26")
    >>> ipaddress.ip_address("192.168.10.63") in rede
    True
    >>> ipaddress.ip_address("192.168.10.64") in rede
    False

Três blocos estão reservados para redes privadas e não circulam na internet: 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16. Encontrar um destes endereços numa página pública é um pequeno achado: revela como é a rede por dentro.

## TCP e UDP

Há dois protocolos de transporte, com filosofias opostas:

| Protocolo | Garante entrega | Para que serve |
|---|---|---|
| TCP | Sim: ordena, confirma e retransmite | Web, email, SSH, tudo o que não pode perder dados |
| UDP | Não: envia e esquece, mais rápido | DNS, voz, vídeo, jogos, onde a rapidez importa mais |

O TCP abre sempre uma ligação com um aperto de mão de três passos (three-way handshake): o cliente envia SYN, o servidor responde SYN-ACK, o cliente confirma com ACK. Só depois seguem os dados. Esta captura real do laboratório mostra-o, do atacante (172.19.0.4) para o DVWA (172.19.0.2):

    IP 172.19.0.4.55574 > 172.19.0.2.80: Flags [S], seq 4247281075
    IP 172.19.0.2.80 > 172.19.0.4.55574: Flags [S.], seq 851516920, ack 4247281076
    IP 172.19.0.4.55574 > 172.19.0.2.80: Flags [.], ack 1
    IP 172.19.0.4.55574 > 172.19.0.2.80: Flags [P.], length 72: HTTP: GET / HTTP/1.1
    IP 172.19.0.2.80 > 172.19.0.4.55574: Flags [P.], length 647: HTTP: HTTP/1.1 302 Found

As três primeiras linhas são o handshake: S (SYN), S. (SYN-ACK), . (ACK). Só a seguir é que vai o GET e a resposta. É este handshake que o Nmap usa e manipula para descobrir que portas estão abertas (módulo 04): uma porta aberta responde com SYN-ACK, uma fechada responde com RST.

## HTTP em claro contra HTTPS

O HTTP (porta 80) envia tudo em texto legível. Qualquer pessoa que veja o tráfego (na mesma rede, num ponto de passagem) lê o pedido e a resposta. Esta captura real do laboratório mostra linhas de um pedido HTTP ao DVWA (as duas primeiras) e da resposta (as restantes), todas legíveis:

    GET /login.php HTTP/1.1
    Host: est-dvwa

    Server: Apache/2.4.71 (Debian)
    Set-Cookie: security=impossible; path=/; HttpOnly
    Set-Cookie: PHPSESSID=91404dd59f22f8859ff63170bea7ea51; path=/; HttpOnly

Repara no cookie de sessão (PHPSESSID) em claro: quem o apanhar pode fazer-se passar pela sessão do utilizador (roubo de sessão). Também se vê o servidor e a sua versão (Apache 2.4.71), informação valiosa para o atacante. Com HTTPS (porta 443), tudo isto viaja cifrado por TLS (módulo 01): quem vê o tráfego só apanha ruído. É por isto que uma password enviada por HTTP é uma password comprometida, e por isso o curso insiste em HTTPS em todo o lado.

**NOTA:** no laboratório usamos HTTP de propósito, para poderes ver o tráfego. Na vida real, nunca envies credenciais nem dados sensíveis por HTTP.

### Ler um pedido e uma resposta

| Parte | Exemplo | Interesse para a segurança |
|---|---|---|
| Método | GET, POST, PUT, DELETE | Um GET não deve alterar dados |
| Caminho | /login.php | Mostra a tecnologia e a organização da aplicação |
| Cabeçalhos | Host, Cookie, Authorization | Levam a sessão e as credenciais |
| Estado | 200, 302, 401, 403, 500 | Diz como o servidor reagiu |

Os estados contam uma história. Um 401 pede autenticação, um 403 diz que o servidor sabe quem és mas não te deixa entrar, e um 404 diz que não existe. Muitos 500 seguidos, vindos da mesma origem, sugerem que alguém está a enviar dados estranhos à aplicação.

### Ver o certificado de um site

No HTTPS, o servidor prova quem é com um certificado. O openssl mostra-o (aqui o example.com, um domínio reservado para exemplos):

    $ openssl s_client -connect example.com:443 -servername example.com | openssl x509 -noout -subject -issuer -dates
    subject=CN = example.com
    issuer=C = US, O = SSL Corporation, CN = Cloudflare TLS Issuing ECC CA 3
    notBefore=Nov 24 23:48:34 2026 GMT
    notAfter=Feb 22 23:53:08 2027 GMT

Confirma sempre três coisas: se o nome é o do site, se quem o emitiu é uma autoridade reconhecida e se está dentro da validade. Este dura cerca de 90 dias. Prazos curtos limitam o estrago de uma chave roubada, mas obrigam a automatizar a renovação.

## A rede local e o ARP

Dentro de uma rede local, as máquinas falam por endereços de hardware (MAC), e o ARP é o protocolo que descobre que MAC corresponde a cada IP. O problema é que o ARP confia em quem responde: um atacante na mesma rede pode responder "o IP do router sou eu" (envenenamento de ARP) e pôr-se no meio do tráfego (ataque do homem no meio). É uma das razões para a captura de tráfego ser tão poderosa numa rede partilhada, e para o TLS ser essencial: mesmo que o atacante fique no meio, não lê o que está cifrado.

A tabela ARP de uma máquina mostra os pares que ela conhece. Na máquina do atacante, depois de falar com os dois alvos:

    $ cat /proc/net/arp
    IP address       HW type     Flags       HW address            Mask     Device
    172.19.0.2       0x1         0x2         de:17:63:1d:4d:0f     *        eth0
    172.19.0.5       0x1         0x2         4a:47:a0:d1:7b:94     *        eth0

Se dois endereços IP diferentes aparecerem com o mesmo MAC, e um deles for o do router, desconfia de um envenenamento de ARP. No Windows, o comando equivalente é `arp -a`.

## DNS

O DNS traduz nomes (como est-juice) em endereços IP. Usa sobretudo UDP na porta 53. Para o atacante, o DNS é uma fonte rica de reconhecimento (módulo 03): os nomes de subdomínios revelam servidores, serviços e tecnologias. Para o defensor, os registos de DNS mostram pedidos a domínios estranhos, um sinal frequente de máquina comprometida.

O dig mostra a pergunta e a resposta. No laboratório, quem responde é o DNS interno do Docker (encurtado):

    $ dig est-juice A
    ;; QUESTION SECTION:
    ;est-juice.             IN  A
    ;; ANSWER SECTION:
    est-juice.        600   IN  A   172.19.0.2
    ;; SERVER: 127.0.0.11#53(127.0.0.11) (UDP)

O 600 é o TTL: durante 600 segundos, a resposta pode ficar em cache. O DNS clássico não é cifrado nem assinado. O DNSSEC assina as respostas, e o DNS sobre HTTPS (DoH) cifra o caminho até ao servidor de nomes.

E a prova de que o laboratório está mesmo isolado: a partir de est-atacante, um nome da internet não resolve.

    $ curl https://example.com
    curl: (6) Could not resolve host: example.com

## O que cada camada expõe

| Camada | O que o atacante procura | A defesa |
|---|---|---|
| Ligação | Tráfego na mesma rede, ARP | Segmentar a rede, deteção de ARP |
| Internet | Máquinas e rotas acessíveis | Firewall, filtragem de endereços |
| Transporte | Portas abertas | Fechar o que não se usa, firewall |
| Aplicação | Serviços, versões, falhas | Atualizar, endurecer, cifrar com TLS |

## Resumo

| Ideia | Em poucas palavras |
|---|---|
| Camadas TCP/IP | Ligação, internet, transporte, aplicação |
| Endereço e porta | A máquina e o serviço dentro dela |
| TCP vs UDP | Com garantia de entrega vs rápido e sem garantia |
| Handshake | SYN, SYN-ACK, ACK antes dos dados |
| Máscara | Diz que endereços pertencem à rede, e define o âmbito (/26 são 64) |
| HTTP vs HTTPS | Em claro e legível vs cifrado por TLS |
| ARP | Liga IP a MAC e confia em quem responde (risco de homem no meio) |

## Erros comuns

| Erro | Porquê é grave | Como evitar |
|---|---|---|
| Enviar credenciais por HTTP | Vão em claro e qualquer pessoa as lê | HTTPS sempre, redireciona o HTTP para HTTPS |
| Deixar portas abertas sem necessidade | Aumentam a superfície de ataque | Fecha o que não usas, usa firewall |
| Confiar na rede local | Um atacante na mesma rede vê e desvia tráfego | Cifra tudo, segmenta a rede |
| Expor a versão do servidor | Facilita escolher o exploit certo | Esconde ou minimiza os cabeçalhos de versão |
| Achar que o cookie de sessão é inofensivo | Em claro, permite roubo de sessão | Cookies com HttpOnly, Secure e só por HTTPS |

## Exercícios

**PRATICAR:** faz os exercícios 5 a 8 no módulo 17 e confere as soluções no módulo 19.

## Fontes oficiais

- [MDN, visão geral do HTTP](https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Overview)
- [RFC 1918, endereços privados](https://datatracker.ietf.org/doc/html/rfc1918)
- [IANA, registo de portas e serviços](https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml)
- [Documentação do tcpdump](https://www.tcpdump.org/manpages/tcpdump.1.html)
- [OWASP, folha de referência de segurança de transporte](https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html)
