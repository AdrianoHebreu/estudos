# 04 Nmap e descoberta de serviços

O Nmap é a ferramenta de reconhecimento ativo mais usada do mundo: descobre que máquinas existem numa rede, que portas têm abertas e que serviços e versões correm em cada porta. É quase sempre o primeiro passo ativo de um teste, depois do reconhecimento passivo do módulo 03. Esta aula mostra, com varrimentos reais contra o laboratório, como descobrir máquinas, varrer portas, identificar serviços e correr scripts, e o que cada tipo de varrimento revela. Do módulo 02 trazes as portas e o handshake TCP, que é exatamente o que o Nmap manipula.

**ATENÇÃO:** o Nmap toca no alvo e deixa rasto nos registos. Contra um sistema que não é teu e sem autorização, arriscas-te a cometer um crime (módulo 00). Aqui aponta-se sempre a est-juice e est-dvwa, no laboratório.

## Descobrir máquinas na rede

Antes de varrer portas, descobre-se que máquinas estão ligadas. A opção -sn faz só descoberta de máquinas, sem varrer portas:

    $ nmap -sn 172.19.0.0/24
    Nmap scan report for 172.19.0.1
    Nmap scan report for est-juice.est-lab (172.19.0.2)
    Nmap scan report for est-dvwa.est-lab (172.19.0.4)
    Nmap scan report for 537c384a5e07 (172.19.0.3)
    Nmap done: 256 IP addresses (4 hosts up) scanned in 2.13 seconds

Em segundos, o Nmap encontrou quatro máquinas vivas na rede do laboratório: a porta de saída (.1), os dois alvos e a própria máquina do atacante (.3). Numa rede real, este é o mapa inicial.

## Varrer portas

Sem opções de tipo, o Nmap faz um varrimento das 1000 portas mais comuns do alvo:

    $ nmap est-dvwa
    Nmap scan report for est-dvwa (172.19.0.4)
    Host is up (0.000013s latency).
    Not shown: 999 closed tcp ports (reset)
    PORT   STATE SERVICE
    80/tcp open  http
    Nmap done: 1 IP address (1 host up) scanned in 0.85 seconds

O DVWA só tem a porta 80 (HTTP) aberta. Uma porta pode estar em três estados: aberta (um serviço responde), fechada (a máquina responde mas sem serviço) ou filtrada (uma firewall não deixa saber). Para ver todas as 65535 portas, e não só as comuns, usa-se -p-; para portas específicas, -p 80,443.

### Todas as portas, várias máquinas

As 1000 portas comuns deixam de fora mais de 64 000, e há serviços que se instalam em portas altas. Com -p-, e três alvos de uma vez (encurtado):

    $ nmap -n -p- est-juice est-dvwa est-dvwa-db
    Nmap scan report for est-juice (172.19.0.2)
    Not shown: 65534 closed tcp ports (reset)
    3000/tcp open  ppp

    Nmap scan report for est-dvwa (172.19.0.5)
    80/tcp open  http

    Nmap scan report for est-dvwa-db (172.19.0.3)
    3306/tcp open  mysql

    Nmap done: 3 IP addresses (3 hosts up) scanned in 3.03 seconds

O terceiro resultado é o mais interessante: a base de dados do DVWA aceita ligações de qualquer máquina da rede, quando só o DVWA precisa dela. Numa empresa, isto seria um achado de segmentação. A opção -n evita as consultas de DNS inverso e acelera o varrimento.

Os três segundos devem-se à rede local. Pela internet, varrer 65 535 portas de uma máquina pode levar muitos minutos, e uma firewall que descarta pacotes sem responder torna tudo ainda mais lento.

### Porque é que o Nmap decidiu assim

A opção --reason mostra a resposta que justifica cada estado:

    $ nmap -n --reason -p 22,80,443 est-dvwa
    PORT    STATE  SERVICE REASON
    22/tcp  closed ssh     reset ttl 64
    80/tcp  open   http    syn-ack ttl 64
    443/tcp closed https   reset ttl 64

| Resposta ao SYN | Estado | Leitura |
|---|---|---|
| SYN-ACK | open | Há um serviço à escuta |
| RST | closed | A máquina responde, mas não há serviço |
| Nenhuma, ou erro ICMP | filtered | Uma firewall está a travar |

## Tipos de varrimento

O Nmap tem várias formas de perguntar se uma porta está aberta, cada uma com o seu rasto:

| Opção | Nome | Como funciona |
|---|---|---|
| -sS | SYN (meio aberto) | Envia SYN e não completa o handshake; rápido e discreto (precisa de privilégios) |
| -sT | Connect | Completa o handshake TCP; não precisa de privilégios, mas é mais ruidoso |
| -sU | UDP | Varre portas UDP (DNS, SNMP); lento mas necessário |
| -sn | Ping scan | Só descobre máquinas, não varre portas |

No varrimento SYN, uma porta aberta responde SYN-ACK e uma fechada responde RST (o handshake do módulo 02). O Nmap lê essas respostas para decidir o estado, sem chegar a abrir a ligação por completo.

O UDP merece uma nota. Não tem handshake, por isso o Nmap decide pela falta de resposta: uma porta fechada devolve um erro ICMP, uma aberta muitas vezes não diz nada. Contra o DVWA:

    $ nmap -n -sU -p 53,123,161 est-dvwa
    53/udp  closed domain
    123/udp closed ntp
    161/udp closed snmp

Quando o estado aparece como open|filtered, o Nmap não conseguiu distinguir uma porta aberta de uma filtrada, e só o -sV pode desempatar. Ignorar o UDP é um erro frequente: o DNS e o SNMP vivem aí.

## Serviços e versões

Saber que a porta 80 está aberta é pouco; interessa saber que software a serve. A opção -sV interroga o serviço e deduz o produto e a versão:

    $ nmap -sV est-dvwa
    PORT   STATE SERVICE VERSION
    80/tcp open  http    Apache httpd 2.4.71 ((Debian))

Agora sabes que é um Apache 2.4.71 em Debian, e podes procurar vulnerabilidades conhecidas dessa versão. A deteção de versão é das informações mais valiosas de um teste, porque liga diretamente a exploits (módulo 10).

O mesmo pedido à base de dados mostra que a deteção também se engana:

    $ nmap -n -sV -p 3306 est-dvwa-db
    3306/tcp open  mysql   MariaDB 5.5.5-10.11.20

A versão real é a 10.11.20. O prefixo 5.5.5 é um artifício de compatibilidade do MariaDB, que alguém distraído relataria como um servidor muito antigo. Confirma sempre antes de escrever no relatório.

## Scripts do Nmap (NSE)

O Nmap traz uma biblioteca de scripts (o Nmap Scripting Engine) para tarefas extra: apanhar títulos de páginas, detetar falhas conhecidas, enumerar partilhas. A opção -sC corre os scripts por omissão; juntando -sV, faz tudo de uma vez. Contra o Juice Shop na porta 3000:

    $ nmap -sV -sC -p 3000 est-juice
    PORT     STATE SERVICE VERSION
    3000/tcp open  ppp?
    | fingerprint-strings:
    |   GetRequest:
    |     HTTP/1.1 200 OK
    |     Access-Control-Allow-Origin: *
    |     X-Frame-Options: SAMEORIGIN
    |     X-Recruiting: /#/jobs

O Nmap não reconheceu logo o serviço (marcou ppp?), mas os scripts recolheram a resposta HTTP, onde se vê um cabeçalho curioso, X-Recruiting: /#/jobs, uma pista deixada pela aplicação. É assim que os scripts transformam um varrimento num pequeno reconhecimento de aplicação.

**DICA:** o Nmap grava relatórios em vários formatos com -oN (texto), -oX (XML) e -oA (todos). Guardar o resultado é essencial para o relatório do módulo 14 e para comparar varrimentos ao longo do tempo.

O formato -oG põe cada máquina numa linha, fácil de filtrar com o grep; o XML é o melhor para programas:

    $ nmap -n -oA base est-dvwa
    $ grep Ports: base.gnmap
    Host: 172.19.0.5 ()  Ports: 80/open/tcp//http///  Ignored State: closed (999)

## O Nmap do lado da defesa

O Nmap não serve só para atacar. Muitas equipas correm-no todas as semanas contra os seus próprios servidores, com esta rotina:

- Definir, para cada máquina, a lista de portas que devem estar abertas.
- Varrer tudo e guardar o resultado com a data.
- Comparar com a lista e com a semana anterior.
- Investigar cada porta nova: um serviço esquecido, um teste que ficou ligado ou algo pior.

É a forma mais barata de conhecer a própria superfície de ataque (módulo 01). Os exercícios 15 e 16 montam esta rotina.

## O ruído e a deteção

O Nmap é ativo e visível. A opção -T (de -T0, muito lento e discreto, a -T5, muito rápido e barulhento) controla o ritmo; -T4 é um bom equilíbrio. Um varrimento rápido de todas as portas acende alarmes num sistema de deteção de intrusões (módulo 15). Do lado da defesa, varrimentos vindos de um mesmo endereço contra muitas portas são um sinal clássico de reconhecimento em curso.

## Resumo

| Opção | Para que serve |
|---|---|
| -sn | Descobrir máquinas vivas, sem varrer portas |
| -p- e -p 80,443 | Todas as portas, ou portas escolhidas |
| -sS e -sT | Varrimento SYN (discreto) e Connect (sem privilégios) |
| -sU | Portas UDP, sem as esquecer |
| -n e --reason | Sem DNS inverso; mostrar a razão de cada estado |
| -sV | Detetar serviço e versão |
| -sC | Correr os scripts NSE por omissão |
| -oA | Guardar o relatório em todos os formatos |

## Erros comuns

| Erro | Porquê é grave | Como evitar |
|---|---|---|
| Varrer um alvo fora do âmbito | Deixa rasto e pode ser crime | Só o laboratório ou alvos autorizados |
| Varrer só as 1000 portas comuns | Perde serviços em portas altas | Usa -p- quando o tempo deixa |
| Esquecer -sV | Uma porta aberta sem versão diz pouco | Junta sempre a deteção de versão |
| Usar -T5 num alvo real | Pode sobrecarregar e derrubar serviços | Ritmo moderado (-T4 ou menos) |
| Não guardar o resultado | Perde-se a prova para o relatório | Usa -oA desde o início |

## Exercícios

**PRATICAR:** faz os exercícios 13 a 16 no módulo 17 e confere as soluções no módulo 19.

## Fontes oficiais

- [Manual de referência do Nmap](https://nmap.org/book/man.html)
- [Nmap, estados das portas](https://nmap.org/book/man-port-scanning-basics.html)
- [Nmap, formatos de saída](https://nmap.org/book/output.html)
- [Nmap, deteção de serviços e versões](https://nmap.org/book/vscan.html)
- [Nmap Scripting Engine (NSE)](https://nmap.org/book/nse.html)
- [OWASP WSTG, enumeração de rede](https://owasp.org/www-project-web-security-testing-guide/)
