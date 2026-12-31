# 05 Wireshark e análise de tráfego

O tráfego de rede não mente: mostra o que cada programa enviou de facto, e não o que a documentação promete. Nesta aula aprendes a capturar tráfego com o tcpdump, a lê-lo com o Wireshark e com o tshark (a versão de linha de comandos), a filtrar o que interessa e a seguir uma conversa completa. No fim comparas o mesmo login enviado em HTTP e em HTTPS, e reconheces um varrimento de portas visto do lado de quem defende. Do módulo 02 trazes as camadas, o handshake e o TLS; do módulo 04, os estados das portas.

**ATENÇÃO:** capturar comunicações alheias sem autorização é interceção ilegítima (artigo 7 da Lei do Cibercrime, módulo 00), mesmo numa rede Wi-Fi aberta ou na rede da empresa. Captura só no laboratório, na tua própria máquina ou numa rede para a qual tenhas autorização escrita.

## Para que serve analisar tráfego

| Quem | O que procura |
|---|---|
| Administrador de redes | Porque é que uma ligação é lenta ou falha |
| Programador | O que a aplicação envia realmente à API |
| Pentester | Dados sensíveis sem cifra, para os pôr no relatório |
| Defensor | Sinais de reconhecimento, de fuga de dados ou de máquinas comprometidas |

Há um limite importante: só vês o tráfego que passa pela tua interface. Numa rede com switches, isso quer dizer o teu próprio tráfego e o que é enviado a todos (broadcast). As empresas que querem ver mais configuram, com autorização, uma porta espelho no switch ou um sensor de rede.

## As ferramentas

| Ferramenta | O que faz | Quando usar |
|---|---|---|
| tcpdump | Captura e grava em ficheiro | Em servidores e contentores, sem ambiente gráfico |
| Wireshark | Abre, filtra e explica cada campo | Para analisar com calma, no teu computador |
| tshark | O motor do Wireshark na linha de comandos | Para automatizar e para trabalhar por SSH |

O fluxo habitual é capturar com o tcpdump onde está o problema e abrir o ficheiro no Wireshark noutra máquina. O ficheiro chama-se pcap e pode conter passwords e dados pessoais: trata-o como informação confidencial e apaga-o quando já não for preciso.

## Capturar

O tcpdump precisa de saber a interface, o ficheiro e, de preferência, um filtro para gravar só o necessário:

    tcpdump -i eth0 -w http.pcap 'tcp port 3000'

| Parte | Significado |
|---|---|
| -i eth0 | A interface onde escutar (lo é a da própria máquina) |
| -w http.pcap | Grava os pacotes no ficheiro, em vez de os mostrar |
| 'tcp port 3000' | Filtro de captura: só grava este tráfego |

As capturas desta aula fazem-se com o ficheiro `exemplos/capturar.sh`. O script gera três situações com dados fictícios: um login em HTTP no Juice Shop, o mesmo login em HTTPS num servidor de treino e uma série de tentativas de ligação a várias portas. Com o laboratório ligado:

    docker cp 05-Wireshark-e-Trafego/exemplos est-atacante:/root/captura
    docker exec est-atacante bash /root/captura/capturar.sh
    docker cp est-atacante:/tmp/cap ./cap

A última linha traz os ficheiros para a tua máquina, para os abrires no Wireshark. O `.gitignore` do curso já impede que um pcap vá parar ao repositório.

**NOTA:** as saídas mostradas vêm do tshark 4.6.9, num contentor ligado à rede est-lab. Os endereços IP e as portas de origem mudam de execução para execução.

## Ler um resumo

Cada linha do tshark é um pacote: número, tempo, origem, destino, protocolo e resumo. Este é o início do login em HTTP (encurtado):

    $ tshark -n -r http.pcap
    1  0.000000  172.19.0.3 → 172.19.0.2  TCP        35000 → 3000 [SYN]
    2  0.003740  172.19.0.2 → 172.19.0.3  TCP        3000 → 35000 [SYN, ACK]
    3  0.003757  172.19.0.3 → 172.19.0.2  TCP        35000 → 3000 [ACK]
    4  0.003897  172.19.0.3 → 172.19.0.2  HTTP/JSON  POST /rest/user/login HTTP/1.1
    6  0.108573  172.19.0.2 → 172.19.0.3  HTTP       HTTP/1.1 401 Unauthorized

Os três primeiros pacotes são o handshake do módulo 02. O quarto é o pedido de login e o sexto é a resposta: 401, porque a conta não existe. Repara nos tempos: o servidor demorou cerca de 0,1 segundos a responder. É assim que se descobre se a lentidão vem da rede ou da aplicação.

No Wireshark vês o mesmo em três painéis: a lista de pacotes, o detalhe do pacote escolhido, camada a camada, e os bytes.

## Filtros de visualização

Uma captura real tem milhares de pacotes. O filtro de visualização esconde o que não interessa, sem apagar nada. A sintaxe é diferente da do filtro de captura:

| Filtro | Mostra |
|---|---|
| ip.addr == 172.19.0.2 | Tudo o que envolve este endereço |
| tcp.port == 3000 | Tudo o que usa esta porta |
| http.request | Só os pedidos HTTP |
| http.response.code >= 400 | Só as respostas de erro |
| dns | Só o DNS |
| tls.handshake.type == 1 | O início de cada sessão TLS |
| tcp.flags.syn == 1 && tcp.flags.ack == 0 | As tentativas de abrir ligação |

O tshark aceita os mesmos filtros com -Y, e com -T fields extrai só os campos que pedires:

    $ tshark -n -r http.pcap -Y http.request -T fields -e ip.src -e http.request.method -e http.host -e http.request.uri
    172.19.0.3  POST  est-juice:3000  /rest/user/login

**DICA:** no Wireshark, clica com o botão direito num campo e escolhe aplicar como filtro. É a forma mais rápida de aprender os nomes dos campos.

## Seguir uma conversa

Ler pacote a pacote cansa. A opção seguir fluxo TCP (follow TCP stream) junta a conversa inteira. No tshark:

    $ tshark -n -r http.pcap -q -z follow,tcp,ascii,0
    POST /rest/user/login HTTP/1.1
    Host: est-juice:3000
    User-Agent: curl/8.23.0
    Content-Type: application/json
    Content-Length: 50

    {"email":"ana@exemplo.pt","password":"treino-123"}

    HTTP/1.1 401 Unauthorized
    X-Recruiting: /#/jobs
    Content-Type: text/html; charset=utf-8

    Invalid email or password.

O email e a password estão ali, legíveis. Não foi preciso quebrar nada: o HTTP não cifra. Num pentest, isto é um achado para o relatório: credenciais transmitidas sem cifra, com o pacote como prova e a password tapada na imagem.

## O mesmo login em HTTPS

O segundo ficheiro tem o mesmo pedido, com os mesmos dados, enviado por HTTPS (encurtado):

    $ tshark -n -r https.pcap -d tcp.port==8443,tls
    4   0.002611  127.0.0.1 → 127.0.0.1  TLSv1.2  Client Hello (SNI=treino.local)
    6   0.005745  127.0.0.1 → 127.0.0.1  TLSv1.3  Server Hello, Change Cipher Spec, Application Data
    9   0.007969  127.0.0.1 → 127.0.0.1  TLSv1.3  Application Data
    12  0.011948  127.0.0.1 → 127.0.0.1  TLSv1.3  Application Data, Application Data

O pedido e a resposta são agora só Application Data. Uma procura pela password nos dois ficheiros confirma-o:

    $ grep -ac treino-123 http.pcap
    1
    $ grep -ac treino-123 https.pcap
    0

Mas o TLS não esconde tudo. Quem observa a rede continua a saber:

| Visível com HTTPS | Escondido |
|---|---|
| Endereços IP e portas | O caminho e os parâmetros do endereço |
| O nome do servidor (SNI), aqui treino.local | Cabeçalhos e cookies |
| Quando e quanto se transferiu | O conteúdo do pedido e da resposta |

O nome aparece porque o cliente o envia no Client Hello, antes de haver cifra. Uma extensão recente, o Encrypted Client Hello (ECH), cifra-o, mas nem todos os servidores a suportam.

## Um varrimento visto do lado da defesa

No módulo 04 viste um varrimento de portas de quem o faz. O terceiro ficheiro mostra como ele aparece a quem defende. Primeiro, cada tentativa e a sua resposta:

    $ tshark -n -r portas.pcap
    1  0.000000  172.19.0.3 → 172.19.0.2  TCP  53788 → 21 [SYN]
    2  0.000074  172.19.0.2 → 172.19.0.3  TCP  21 → 53788 [RST, ACK]
    3  0.004727  172.19.0.3 → 172.19.0.2  TCP  48044 → 22 [SYN]
    4  0.004795  172.19.0.2 → 172.19.0.3  TCP  22 → 48044 [RST, ACK]

Depois, só as aberturas de ligação, com a origem e a porta de destino:

    $ tshark -n -r portas.pcap -Y "tcp.flags.syn==1 && tcp.flags.ack==0" -T fields -e ip.src -e tcp.dstport
    172.19.0.3  21
    172.19.0.3  22
    172.19.0.3  23
    172.19.0.3  25
    172.19.0.3  80
    172.19.0.3  443
    172.19.0.3  3000
    172.19.0.3  3306
    172.19.0.3  8080

O padrão salta à vista: uma só origem, nove portas diferentes em poucos instantes, e oito respostas RST (portas fechadas). Um utilizador normal liga-se a uma ou duas portas e obtém resposta. Esta regra, muitas portas distintas a partir da mesma origem em pouco tempo, é a que um sistema de deteção de intrusões usa (módulo 15).

## Outros sinais que valem um alerta

| Sinal no tráfego | O que pode ser |
|---|---|
| Ligações a intervalos muito regulares para o mesmo destino | Uma máquina comprometida a pedir ordens |
| Muitos pedidos DNS a nomes longos e aleatórios | Dados a sair escondidos no DNS |
| Um servidor interno a enviar muitos dados para fora, de noite | Fuga de dados |
| Várias respostas ARP a dizer que o router mudou de MAC | Envenenamento de ARP (módulo 02) |
| Protocolos sem cifra, como Telnet, FTP ou HTTP | Credenciais expostas |

Nenhum destes sinais prova nada sozinho: uma cópia de segurança noturna também envia muitos dados. Um bom analista conhece o tráfego normal da sua rede, e é por comparação que repara no estranho.

## Resumo

| Ideia | Em poucas palavras |
|---|---|
| tcpdump, Wireshark, tshark | Capturar, analisar com ambiente gráfico, analisar na linha de comandos |
| Filtro de captura | Decide o que se grava (tcp port 3000) |
| Filtro de visualização | Decide o que se vê (tcp.port == 3000) |
| Seguir fluxo | Junta a conversa completa entre as duas pontas |
| HTTP | Tudo legível, incluindo passwords |
| HTTPS | Conteúdo cifrado; ficam visíveis IP, nome do servidor, tempos e volume |
| Varrimento | Uma origem, muitas portas, muitos RST |

## Erros comuns

| Erro | Porquê é grave | Como evitar |
|---|---|---|
| Capturar numa rede alheia | É interceção ilegítima, um crime | Só o laboratório ou com autorização escrita |
| Trocar os dois tipos de filtro | A sintaxe é diferente e o filtro falha | Captura: tcp port 80; visualização: tcp.port == 80 |
| Capturar sem filtro num servidor ativo | Enche o disco e grava dados a mais | Filtra na captura e limita o tempo |
| Partilhar um pcap sem o rever | Pode levar passwords e dados pessoais | Trata-o como confidencial e apaga-o no fim |
| Achar que o HTTPS esconde tudo | O nome do servidor e os volumes ficam visíveis | Conta com isso ao avaliar a privacidade |

## Exercícios

**PRATICAR:** faz os exercícios 17 a 20 no módulo 17 e confere as soluções no módulo 19.

## Fontes oficiais

- [Guia do utilizador do Wireshark](https://www.wireshark.org/docs/wsug_html_chunked/)
- [Manual do tshark](https://www.wireshark.org/docs/man-pages/tshark.html)
- [Wireshark Wiki: TLS](https://wiki.wireshark.org/TLS)
- [Manual do tcpdump](https://www.tcpdump.org/manpages/tcpdump.1.html)
