# 19 Soluções e critérios

Soluções dos 60 exercícios do módulo 17, pela mesma ordem e com a mesma numeração. As saídas foram obtidas no laboratório isolado do módulo 00 ou a correr os programas do curso sobre dados fictícios. Quando uma saída vem da documentação, a solução diz-o. Há quase sempre mais do que um caminho certo: compara a abordagem, não as linhas exatas. Os critérios no fim de cada solução dizem o que tem de estar certo, incluindo registar o âmbito e a autorização antes de agir.

## Módulo 01 · Fundamentos de cibersegurança

### Exercício 1

| Caso | Propriedade | Medida |
|---|---|---|
| 1. Portátil roubado | Confidencialidade | Cifra do disco |
| 2. IBAN alterado | Integridade | Assinatura ou HMAC do ficheiro, e dupla aprovação |
| 3. Loja fora de serviço | Disponibilidade | Capacidade elástica, limites de pedidos, proteção contra DoS |
| 4. Email falso | Autenticidade | SPF, DKIM e DMARC, e confirmação por outro canal |
| 5. Aprovação negada | Não-repúdio | Contas individuais e registo de quem fez o quê |

**Critérios:** as cinco propriedades certas; cada medida atua sobre a causa. No caso 1, o roubo também afeta a disponibilidade, mas a fuga dos dados é o dano principal.

### Exercício 2

| Falha | Probabilidade | Impacto | Risco | Ordem |
|---|---|---|---|---|
| B: password de origem exposta | 5 | 5 | 25 | 1.ª |
| D: email sem multifator | 4 | 5 | 20 | 2.ª |
| C: versão do Apache visível | 3 | 1 | 3 | 3.ª |
| A: servidor de testes isolado | 1 | 1 | 1 | 4.ª |

A falha A é «crítica» no papel, mas ninguém lhe chega e não há nada a perder. A gravidade técnica não é o risco.

**Critérios:** B e D nos dois primeiros lugares; A atrás delas, com a explicação da diferença entre gravidade e risco. Os números podem ser outros, desde que justificados.

### Exercício 3

    $ printf 'fatura;total\n1;25,00\n' > f.csv
    $ openssl dgst -sha256 f.csv
    SHA2-256(f.csv)= fa5a8e8eeb2097998fff707088d75d0300f5908b3301930dc6c9df3c75d6cb64
    $ sed -i 's/25,00/95,00/' f.csv
    $ openssl dgst -sha256 f.csv
    SHA2-256(f.csv)= 3e014c4883d6d314496231778b2208519793ccfac29fd8172265f31ab6b4408a

Nada impede: quem altera o ficheiro calcula o hash novo e substitui-o. O hash sozinho protege contra erros, não contra pessoas. O HMAC junta uma chave secreta (aqui, `treino`), e sem ela não se calcula o valor certo:

    $ openssl dgst -sha256 -hmac treino f.csv
    HMAC-SHA2-256(f.csv)= 21d1c00afe07ac771f9ba3fc49bdcc3743221a1f55299a8bcc751fd2e3d90c2d

**Critérios:** os dois hashes diferentes; a explicação de que o hash ao lado do ficheiro não prova nada; o HMAC com uma chave guardada noutro sítio. A mesma versão do ficheiro tem de dar os valores acima.

### Exercício 4

    $ openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:2048 -out priv.pem
    $ openssl pkey -in priv.pem -pubout -out pub.pem
    $ openssl dgst -sha256 -sign priv.pem -out f.sig f.csv
    $ openssl dgst -sha256 -verify pub.pem -signature f.sig f.csv
    Verified OK
    $ echo "2;1,00" >> f.csv
    $ openssl dgst -sha256 -verify pub.pem -signature f.sig f.csv
    Verification failure

No HMAC, quem verifica tem a mesma chave de quem cria, por isso qualquer dos dois podia ter feito o valor. Na assinatura, só o dono da chave privada assina e todos podem verificar. Escolhe a assinatura quando quem verifica não deve poder criar (atualizações de software, contratos) ou quando precisas de não-repúdio; o HMAC é mais rápido e chega entre dois sistemas da mesma equipa.

**Critérios:** Verified OK antes e Verification failure depois; a diferença explicada pela posse da chave. No fim, apaga a chave privada de treino.

## Módulo 02 · Redes e protocolos para segurança

### Exercício 5

| Porta | Serviço | Em claro? | Recomendação |
|---|---|---|---|
| 21 | FTP | Sim, incluindo a password | Trocar por SFTP |
| 22 | SSH | Não | Manter, com chaves e acesso restrito |
| 23 | Telnet | Sim, incluindo a password | Desligar já; o SSH substitui-o |
| 80 | HTTP | Sim | Só para redirecionar para HTTPS |
| 443 | HTTPS | Não | Manter, com TLS atualizado |
| 3306 | MySQL | Depende da configuração | Fechar ao exterior; só a aplicação lhe deve chegar |

**Critérios:** Telnet e FTP identificados como os mais urgentes; a base de dados não deve estar exposta, mesmo com cifra. A porta sugere o serviço, mas só a deteção de versão o confirma.

### Exercício 6

    import ipaddress

    rede = ipaddress.ip_network("192.168.10.0/26")
    print(rede.num_addresses, rede.broadcast_address)
    print([str(r) for r in rede.subnets(new_prefix=28)])
    for a in ("192.168.10.63", "192.168.10.64"):
        print(a, ipaddress.ip_address(a) in rede)
    for a in ("10.1.2.3", "172.20.0.1", "172.40.0.1", "192.168.1.1", "8.8.8.8"):
        print(a, ipaddress.ip_address(a).is_private)

Saída:

    64 192.168.10.63
    ['192.168.10.0/28', '192.168.10.16/28', '192.168.10.32/28', '192.168.10.48/28']
    192.168.10.63 True
    192.168.10.64 False
    10.1.2.3 True
    172.20.0.1 True
    172.40.0.1 False
    192.168.1.1 True
    8.8.8.8 False

**Critérios:** 64 endereços (62 para máquinas, porque o primeiro é a rede e o último o broadcast); o .64 fora do âmbito e, por isso, intocável; o 172.40.0.1 é público, porque o bloco privado acaba em 172.31.255.255.

### Exercício 7

| Porta | Estado | Conclusão |
|---|---|---|
| 443 | Aberta | Há um serviço à escuta, provavelmente HTTPS |
| 25 | Fechada | A máquina está viva, mas não há servidor de email |
| 3389 | Filtrada | Uma firewall descarta os pacotes; pode haver RDP atrás |
| 80 | Aberta | Serve só para enviar os visitantes para HTTPS, o que é correto |

**Critérios:** distinguir fechada (há resposta) de filtrada (silêncio); não concluir que a 3389 está desligada.

### Exercício 8

    import ssl
    import subprocess
    import sys
    import time

    fim = subprocess.run(["openssl", "x509", "-in", sys.argv[1], "-noout", "-enddate"],
                         capture_output=True, text=True, check=True).stdout.strip().split("=", 1)[1]
    dias = int((ssl.cert_time_to_seconds(fim) - time.time()) // 86400)
    estado = "EXPIRADO" if dias < 0 else "RENOVAR" if dias < 30 else "ok"
    print(f"{estado}: faltam {dias} dias")

Teste:

    $ openssl req -x509 -newkey rsa:2048 -nodes -days 20 -subj /CN=treino.local -keyout k.pem -out c20.pem
    $ python3 ex08.py c20.pem
    RENOVAR: faltam 19 dias
    $ python3 ex08.py c90.pem
    ok: faltam 89 dias

Dá 19 e não 20 porque já passaram alguns segundos e só se contam dias completos.

**Critérios:** os dois estados certos; a data lida do certificado e não escrita à mão; o programa falha com erro se o ficheiro não for um certificado (é o que faz o `check=True`).

## Módulo 03 · Reconhecimento e OSINT

### Exercício 9

| Ação | Tipo | Rasto no alvo |
|---|---|---|
| 1. RDAP | Passiva | Não: a pergunta vai para o registo do domínio |
| 2. whatweb | Ativa | Sim: faz pedidos ao site |
| 3. Anúncios de emprego | Passiva | Não, se estiverem num site de emprego |
| 4. Certificados | Passiva | Não: os registos são públicos e de terceiros |
| 5. robots.txt | Ativa | Sim, embora pareça uma visita normal |

**Critérios:** a pergunta que decide é «contacto o alvo?». O caso 5 é o que mais engana: é inofensivo, mas toca no alvo.

### Exercício 10

    $ curl -s https://rdap.verisign.com/com/v1/domain/example.com
    $ nslookup -type=NS example.com
    $ nslookup -type=TXT example.com

| Facto | Resposta | Fonte |
|---|---|---|
| Registo | 1995 | RDAP, evento registration |
| Expiração | 13 de agosto de 2027 | RDAP, evento expiration |
| DNS | Cloudflare | Registos NS |
| Email | Não envia nem recebe | TXT com v=spf1 -all e MX vazio |

**Critérios:** cada facto com a sua fonte. A data de expiração muda com as renovações, por isso a tua pode ser diferente.

### Exercício 11

    $ curl -sI http://est-juice:3000
    HTTP/1.1 200 OK
    Access-Control-Allow-Origin: *
    X-Content-Type-Options: nosniff
    X-Frame-Options: SAMEORIGIN
    Feature-Policy: payment 'self'
    X-Recruiting: /#/jobs

- **Protegem:** X-Content-Type-Options (o navegador não adivinha tipos de ficheiro) e X-Frame-Options (o site não pode ser posto dentro de outro).
- **Largo demais:** Access-Control-Allow-Origin com asterisco deixa qualquer site ler as respostas públicas.
- **Curioso:** X-Recruiting aponta para uma página de empregos.
- **Recomendação:** juntar uma Content-Security-Policy, limitar o Access-Control-Allow-Origin aos sites que precisam e trocar o Feature-Policy, já obsoleto, por Permissions-Policy.

**Critérios:** dois cabeçalhos de proteção certos; o asterisco identificado; uma recomendação concreta.

### Exercício 12

    import sys
    import urllib.request

    ESPERADOS = ["Content-Security-Policy", "X-Content-Type-Options", "X-Frame-Options", "Referrer-Policy"]
    REVELAM = ["Server", "X-Powered-By"]

    for url in sys.argv[1:]:
        with urllib.request.urlopen(url, timeout=5) as resposta:
            cab = resposta.headers
        print(url)
        print("  em falta:", ", ".join(c for c in ESPERADOS if c not in cab) or "nenhum")
        print("  revelam: ", ", ".join(f"{c}={cab[c]}" for c in REVELAM if c in cab) or "nada")

No laboratório, a partir de est-atacante:

    $ python3 ex12.py http://est-juice:3000 http://est-dvwa/login.php
    http://est-juice:3000
      em falta: Content-Security-Policy, Referrer-Policy
      revelam:  nada
    http://est-dvwa/login.php
      em falta: Content-Security-Policy, X-Content-Type-Options, X-Frame-Options, Referrer-Policy
      revelam:  Server=Apache/2.4.71 (Debian), X-Powered-By=PHP/8.6.0

**Critérios:** a procura ignora maiúsculas (os cabeçalhos do urllib já o fazem); há um limite de tempo no pedido; os resultados dos dois alvos são os de cima. Âmbito registado: só os contentores est-.

## Módulo 04 · Nmap e descoberta de serviços

### Exercício 13

    nmap -sn 172.19.0.0/24
    nmap -p- est-dvwa
    nmap -sV -p 80 est-dvwa
    nmap -sU -p 53,161 est-dvwa
    nmap -oA base est-dvwa

**Critérios:** os cinco comandos certos, todos dentro do laboratório. A rede é a que o Docker te deu: confirma-a com docker network inspect est-lab.

### Exercício 14

    $ nmap -p- -oA todos est-juice est-dvwa est-dvwa-db

| Máquina | Porta | Faz sentido? | Recomendação |
|---|---|---|---|
| est-juice | 3000 | Sim: é a aplicação | Pôr HTTPS à frente |
| est-dvwa | 80 | Sim: é a aplicação | Pôr HTTPS à frente |
| est-dvwa-db | 3306 | Não | Só est-dvwa lhe devia chegar: separar em duas redes |

**Critérios:** a base de dados identificada como o problema; a recomendação é de rede (segmentação), e não só uma password melhor.

### Exercício 15

    $ nmap -n -p 1-10000 -oG antes.gnmap 127.0.0.1
    $ python3 -m http.server 8000 --bind 127.0.0.1 &
    $ nmap -n -p 1-10000 -oG depois.gnmap 127.0.0.1
    $ diff <(grep -oE "[0-9]+/open" antes.gnmap) <(grep -oE "[0-9]+/open" depois.gnmap)
    0a1
    > 8000/open
    $ kill %1

O intervalo vai até 10000 de propósito: acima disso aparecem portas temporárias da própria máquina, que mudam sozinhas e enchem a comparação de falsos alarmes.

**Critérios:** a diferença mostra só a porta 8000; o servidor fica desligado no fim; o --bind 127.0.0.1 evita expô-lo à rede.

### Exercício 16

    import sys
    import xml.etree.ElementTree as ET

    PERMITIDAS = {"est-juice": {3000}, "est-dvwa": {80}}

    for maquina in ET.parse(sys.argv[1]).getroot().iter("host"):
        nome = maquina.find("hostnames/hostname").get("name")
        abertas = {int(p.get("portid")): p.find("service").get("name")
                   for p in maquina.iter("port") if p.find("state").get("state") == "open"}
        for porta, servico in sorted(abertas.items()):
            estado = "ok      " if porta in PERMITIDAS.get(nome, set()) else "INESPERADA"
            print(f"{estado} {nome} {porta}/tcp {servico}")

Com o ficheiro do exercício 14:

    $ python3 ex16.py todos.xml
    ok       est-juice 3000/tcp ppp
    ok       est-dvwa 80/tcp http
    INESPERADA est-dvwa-db 3306/tcp mysql

**Critérios:** só conta portas no estado open; uma máquina que não está na lista tem todas as portas inesperadas (recusar por omissão); o nome ppp é o palpite do Nmap para a porta 3000, e não o serviço real.

## Módulo 05 · Wireshark e análise de tráfego

### Exercício 17

    http.request
    http.response.code >= 400
    ip.addr == 172.19.0.2
    tcp.flags.reset == 1
    tls.handshake.type == 1

**Critérios:** a sintaxe é a de visualização e não a de captura; o ip.addr apanha os dois sentidos, enquanto o ip.src só apanharia um.

### Exercício 18

    $ tshark -n -r http.pcap -Y "http.response.code >= 400" -T fields -e frame.number -e http.response.code
    6   401
    $ tshark -n -r portas.pcap -Y "ip.src==172.19.0.2 && tcp.flags.reset==1" -T fields -e tcp.srcport
    21 22 23 25 80 443 3306 8080

(A segunda saída está numa só linha para poupar espaço; o endereço é o de est-juice na tua captura.) Foram oito recusas. Falta a 3000, porque é a do Juice Shop: está aberta e respondeu com SYN-ACK.

**Critérios:** pacote 6 com 401; as oito portas; a razão da nona.

### Exercício 19

    $ tshark -n -r portas.pcap -Y "tcp.flags.syn==1 && tcp.flags.ack==0" -T fields -e ip.src -e tcp.dstport | sort -u | cut -f1 | uniq -c
          9 172.19.0.4

Um cliente normal usa uma ou duas portas do mesmo servidor. Um limite de 5 portas em poucos segundos apanha isto com poucos falsos alarmes. Um varrimento muito lento passa por baixo, e por isso também vale a pena uma contagem por dia.

**Critérios:** o sort -u antes de contar, para não contar tentativas repetidas; o limite justificado pelo comportamento normal.

### Exercício 20

    import sys
    from collections import defaultdict, deque

    JANELA_S, LIMITE = 10, 5
    recentes, avisados = defaultdict(deque), set()

    for linha in sys.stdin:
        tempo, origem, destino, porta = linha.split()
        fila = recentes[origem, destino]
        fila.append((float(tempo), porta))
        while fila[0][0] < float(tempo) - JANELA_S:
            fila.popleft()
        portas = {p for _, p in fila}
        if len(portas) >= LIMITE and (origem, destino) not in avisados:
            avisados.add((origem, destino))
            print(f"ALERTA varrimento {origem} -> {destino}: {len(portas)} portas em {JANELA_S} s")
    if not avisados:
        print("sem alertas")

Teste:

    $ tshark -n -r portas.pcap -Y "tcp.flags.syn==1 && tcp.flags.ack==0" -T fields -e frame.time_epoch -e ip.src -e ip.dst -e tcp.dstport | python3 ex20.py
    ALERTA varrimento 172.19.0.4 -> 172.19.0.2: 5 portas em 10 s

Com `http.pcap`, o mesmo comando dá:

    sem alertas

**Critérios:** a janela desliza (os SYN antigos saem da fila); conta portas distintas; um só aviso por par; não dispara com tráfego normal.

## Módulo 06 · Segurança web e OWASP Top 10

### Exercício 21

| Caso | Categoria |
|---|---|
| 1. Encomenda de outro cliente | A01 Quebra do controlo de acessos |
| 2. Password de origem | A02 Configuração de segurança errada |
| 3. Biblioteca com falha antiga | A03 Cadeia de fornecimento de software |
| 4. MD5 sem sal | A04 Falhas criptográficas |
| 5. A falha deixa passar | A10 Condições excecionais |
| 6. Logins falhados sem alerta | A09 Registo e alerta |
| 7. Reservas sem limite | A06 Desenho inseguro |

**Critérios:** as sete certas. O caso 2 também toca na A07 (autenticação): aceita-se, se explicares porquê.

### Exercício 22

    import logging
    import unittest

    EMPRESTIMOS = {10: {"leitor": "ana", "livro": "Os Maias"}, 11: {"leitor": "rui", "livro": "Mensagem"}}


    def ver_emprestimo(utilizador, papel, numero):
        emprestimo = EMPRESTIMOS.get(numero)
        if emprestimo and (papel == "bibliotecario" or emprestimo["leitor"] == utilizador):
            return emprestimo
        logging.warning("acesso recusado utilizador=%s emprestimo=%s", utilizador, numero)
        return None


    class Testes(unittest.TestCase):
        def test_o_leitor_ve_o_seu(self):
            self.assertEqual(ver_emprestimo("ana", "leitor", 10)["livro"], "Os Maias")

        def test_o_leitor_nao_ve_o_dos_outros_e_fica_registo(self):
            with self.assertLogs(level="WARNING") as registo:
                self.assertIsNone(ver_emprestimo("ana", "leitor", 11))
            self.assertIn("emprestimo=11", registo.output[0])

        def test_inexistente_responde_igual(self):
            with self.assertLogs(level="WARNING"):
                self.assertIsNone(ver_emprestimo("ana", "leitor", 99))

        def test_o_bibliotecario_ve_todos(self):
            self.assertIsNotNone(ver_emprestimo("eva", "bibliotecario", 11))


    unittest.main()

Saída:

    Ran 4 tests in 0.003s

    OK

**Critérios:** a permissão é verificada na função e não no ecrã; o caminho normal do código é recusar; «não existe» e «não é teu» dão a mesma resposta; a recusa fica no registo sem dados pessoais a mais.

### Exercício 23

    import html
    import sqlite3

    bd = sqlite3.connect(":memory:")
    bd.executescript("CREATE TABLE comentarios (autor TEXT, texto TEXT);")


    def guardar(autor, texto):
        bd.execute("INSERT INTO comentarios VALUES (?, ?)", (autor, texto))


    def pagina(autor):
        linhas = bd.execute("SELECT texto FROM comentarios WHERE autor = ?", (autor,))
        itens = "".join(f"<li>{html.escape(texto)}</li>" for (texto,) in linhas)
        return f"<h2>{html.escape(autor)}</h2><ul>{itens}</ul>"


    guardar("D'Artagnan", "3 < 5 & <i>verdade</i>")
    print(pagina("D'Artagnan"))

Saída:

    <h2>D&#x27;Artagnan</h2><ul><li>3 &lt; 5 &amp; &lt;i&gt;verdade&lt;/i&gt;</li></ul>

O texto guarda-se tal como foi escrito e escapa-se só ao mostrar. Se escapasses ao guardar, o mesmo texto apareceria estragado num email ou numa folha de cálculo.

**Critérios:** parâmetros nas duas consultas; html.escape no autor e no texto; o escape feito na saída.

### Exercício 24

    import unittest


    class Limitador:
        """Bloqueia uma conta durante alguns segundos depois de várias falhas."""

        def __init__(self, relogio, maximo=5, bloqueio_s=60):
            self.relogio, self.maximo, self.bloqueio_s = relogio, maximo, bloqueio_s
            self.falhas, self.ate = {}, {}

        def entrar(self, conta, verificar):
            if self.relogio() < self.ate.get(conta, 0):
                return "bloqueado"
            try:
                certo = verificar() is True
            except Exception:
                return "indisponível"  # falha do serviço: recusa, mas não castiga a conta
            if certo:
                self.falhas.pop(conta, None)
                return "entrou"
            self.falhas[conta] = self.falhas.get(conta, 0) + 1
            if self.falhas[conta] >= self.maximo:
                self.ate[conta] = self.relogio() + self.bloqueio_s
                self.falhas.pop(conta)
            return "recusado"


    def avaria():
        raise TimeoutError


    class Testes(unittest.TestCase):
        def setUp(self):
            self.agora = 0
            self.lim = Limitador(lambda: self.agora)

        def test_bloqueia_e_desbloqueia(self):
            for _ in range(5):
                self.assertEqual(self.lim.entrar("ana", lambda: False), "recusado")
            self.assertEqual(self.lim.entrar("ana", lambda: True), "bloqueado")
            self.agora = 60
            self.assertEqual(self.lim.entrar("ana", lambda: True), "entrou")

        def test_outra_conta_nao_e_afetada(self):
            for _ in range(5):
                self.lim.entrar("ana", lambda: False)
            self.assertEqual(self.lim.entrar("rui", lambda: True), "entrou")

        def test_avaria_recusa(self):
            self.assertEqual(self.lim.entrar("ana", avaria), "indisponível")


    unittest.main()

Saída:

    Ran 3 tests in 0.000s

    OK

**Critérios:** bloqueado mesmo com a password certa durante os 60 segundos; a avaria recusa sem castigar a conta; os testes não usam sleep. Numa aplicação real, junta um limite por origem, porque um atacante pode tentar uma password em muitas contas.

## Módulo 07 · Proxies de interceção: Burp Suite e OWASP ZAP

### Exercício 25

| Passo | Se o saltares |
|---|---|
| 1. Confirmar a autorização | Podes estar a cometer um crime |
| 2. Definir o âmbito na ferramenta | O spider segue ligações para sites de terceiros |
| 3. Percorrer como utilizador normal | A ferramenta não conhece metade das páginas |
| 4. Análise passiva | Perdes achados sem custo nem risco |
| 5. Repetir pedidos alterados | Escapam as falhas de acessos e de lógica |
| 6. Remover o certificado do proxy | O navegador fica a confiar numa autoridade que não devia |

**Critérios:** a autorização primeiro e a limpeza no fim; o âmbito antes de qualquer pedido.

### Exercício 26

O navegador pertence ao utilizador: quem mudar o campo para 99 paga 1% do preço. O cliente envia só o nome do cupão, e a percentagem está no servidor.

    import unittest

    CUPOES = {"NATAL10": 10}
    PRECOS_CENT = {"caneca": 850, "livro": 2490}


    def total(pedido):
        preco = PRECOS_CENT.get(pedido.get("artigo"))
        quantidade = pedido.get("quantidade")
        if preco is None or type(quantidade) is not int or not 1 <= quantidade <= 20:
            raise ValueError("pedido inválido")
        desconto = CUPOES.get(pedido.get("cupao"), 0)  # a percentagem vem do servidor
        return preco * quantidade * (100 - desconto) // 100


    class Testes(unittest.TestCase):
        def test_cupao_valido(self):
            self.assertEqual(total({"artigo": "livro", "quantidade": 2, "cupao": "NATAL10"}), 4482)

        def test_ignora_o_desconto_enviado_pelo_cliente(self):
            self.assertEqual(total({"artigo": "livro", "quantidade": 2, "desconto": 99}), 4980)

        def test_quantidades_invalidas(self):
            for q in (0, -1, 21, 1.5, "2", True, None):
                with self.subTest(q=q), self.assertRaises(ValueError):
                    total({"artigo": "livro", "quantidade": q})


    unittest.main()

Saída:

    Ran 3 tests in 0.000s

    OK

Repara no teste com True: em Python, True é um inteiro (vale 1), e só o `type(quantidade) is not int` o recusa.

**Critérios:** o campo desconto é ignorado; as quantidades têm limites; contas em cêntimos inteiros. Um cupão desconhecido não dá desconto.

### Exercício 27

| Alerta | Como confirmar | Relatório? |
|---|---|---|
| CSP em falta | curl -I e procurar o cabeçalho | Sim, como melhoria de defesa |
| Vulnerable JS Library | Ver a versão, procurar o CVE e se a função afetada é usada | Sim, com o resultado da análise |
| Timestamp Disclosure | Ver o valor: é mesmo uma data, e diz algo útil? | Quase nunca |
| Modern Web Application | Nada a confirmar: é informação | Não; serve para escolher o tipo de spider |

**Critérios:** nenhum alerta copiado sem confirmação; a biblioteca não é declarada explorável só pela versão.

### Exercício 28

    import json
    import sys

    RISCO = {"3": "Alto", "2": "Médio", "1": "Baixo", "0": "Informativo"}
    CONFIANCA = {"3": "alta", "2": "média", "1": "baixa", "0": "falso positivo"}
    with open(sys.argv[1], encoding="utf-8") as f:
        alertas = [a for site in json.load(f)["site"] for a in site["alerts"]]
    alertas.sort(key=lambda a: (-int(a["riskcode"]), -int(a["confidence"])))
    for a in alertas:
        if a["riskcode"] != "0":
            print(f"{RISCO[a['riskcode']]:6} confiança {CONFIANCA[a['confidence']]:6} {a['count']:>3}x  {a['name']}")
    print("informativos ignorados:", sum(a["riskcode"] == "0" for a in alertas))

Com o relatório da aula:

    $ python3 ex28.py /tmp/zap/relatorio.json
    Alto   confiança média    1x  Vulnerable JS Library
    Médio  confiança alta     5x  Content Security Policy (CSP) Header Not Set
    Médio  confiança média    5x  Cross-Domain Misconfiguration
    Baixo  confiança média    5x  Cross-Domain JavaScript Source File Inclusion
    Baixo  confiança baixa    5x  Timestamp Disclosure - Unix
    informativos ignorados: 1

**Critérios:** ordena por risco e depois por confiança; aceita vários sites no mesmo relatório; os informativos contam mas não distraem.

## Módulo 08 · Injeção de SQL e sqlmap

### Exercício 29

| Linha | Frágil? | Porquê |
|---|---|---|
| 1 | Não | Usa um parâmetro |
| 2 | Sim | O ano é colado ao texto; ser «um número» só é verdade se alguém o converter |
| 3 | Sim | A ordenação vem do pedido; precisa de uma lista fixa |
| 4 | Não | O padrão vai no parâmetro. Falta escapar % e _, mas isso dá resultados a mais, não injeção |
| 5 | Não | A constante é do programador e não do utilizador |

**Critérios:** 2 e 3 frágeis; a 5 aceite com a explicação da origem do valor. A pergunta certa é «de onde vem este texto?», e não «há um f antes das aspas?».

### Exercício 30

    import sqlite3
    import unittest

    ORDENS = {"titulo": "titulo", "ano": "ano"}
    SENTIDOS = {"asc": "ASC", "desc": "DESC"}


    def procurar(bd, texto, ordem="titulo", sentido="asc", limite=20):
        if ordem not in ORDENS or sentido not in SENTIDOS:
            raise ValueError("ordenação inválida")
        escapado = texto.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")
        sql = ("SELECT titulo FROM livros WHERE titulo LIKE ? ESCAPE '\\' "
               f"ORDER BY {ORDENS[ordem]} {SENTIDOS[sentido]} LIMIT ?")
        return [t for (t,) in bd.execute(sql, (f"%{escapado}%", min(max(int(limite), 1), 100)))]


    class Testes(unittest.TestCase):
        def setUp(self):
            self.bd = sqlite3.connect(":memory:")
            self.bd.execute("CREATE TABLE livros (titulo TEXT, ano INTEGER)")
            self.bd.executemany("INSERT INTO livros VALUES (?, ?)",
                                [("Os Maias", 1888), ("100% Natural", 2020), ("Gota d'Água", 1975)])

        def test_apostrofo(self):
            self.assertEqual(procurar(self.bd, "d'Á"), ["Gota d'Água"])

        def test_percentagem_e_texto(self):
            self.assertEqual(procurar(self.bd, "%"), ["100% Natural"])

        def test_ordem(self):
            self.assertEqual(procurar(self.bd, "", "ano", "desc")[0], "100% Natural")

        def test_ordem_fora_da_lista(self):
            with self.assertRaises(ValueError):
                procurar(self.bd, "", "preco")


    unittest.main()

Saída:

    Ran 4 tests in 0.002s

    OK

**Critérios:** o texto e o limite como parâmetros; coluna e sentido escolhidos de dicionários fixos; a pesquisa por % encontra só o título que tem esse sinal.

### Exercício 31

    import sys
    from collections import defaultdict
    from datetime import datetime, timedelta

    JANELA, LIMITE = timedelta(seconds=60), 3
    por_origem = defaultdict(list)
    with open(sys.argv[1], encoding="utf-8") as f:
        for linha in f:
            if "erro_sql=" in linha:
                hora, origem, _, caminho = linha.split()[:4]
                por_origem[origem].append((datetime.fromisoformat(hora), caminho.split("?")[0]))
    for origem, erros in por_origem.items():
        for i, (inicio, _) in enumerate(erros):
            grupo = [e for e in erros[i:] if e[0] - inicio <= JANELA]
            if len(grupo) >= LIMITE:
                print(f"ALERTA {origem}: {len(grupo)} erros em {(grupo[-1][0] - inicio).seconds} s,",
                      "páginas:", ", ".join(sorted({c for _, c in grupo})))
                break
        else:
            print(f"rever  {origem}: {len(erros)} erro(s) isolado(s)")

Saída:

    $ python ex31.py registo.txt
    ALERTA 172.19.0.7: 4 erros em 2 s, páginas: /produtos
    rever  172.19.0.8: 1 erro(s) isolado(s)

**Critérios:** a janela começa em cada erro e não só no primeiro; o erro isolado não gera alerta, mas não desaparece; o aviso diz onde procurar.

### Exercício 32

| Campo | Texto |
|---|---|
| Título | Injeção de SQL na pesquisa de livros por título |
| Classificação | CWE-89, OWASP A05:2025; agravada por permissões a mais |
| Prova | Pedido com um título que contém um apóstrofo e resposta 500 com erro de sintaxe SQL |
| Impacto | A conta é administradora: leitura e alteração de todas as tabelas, incluindo dados pessoais dos leitores |
| Correção imediata | Consulta parametrizada na pesquisa; mensagem de erro genérica |
| Correção de fundo | Conta própria com o mínimo de permissões; procurar consultas iguais no resto do código |
| Verificação | Repetir o pedido: deve devolver resultados ou nenhum, sem erro. Confirmar as permissões da conta |

**Critérios:** a prova é mínima e sem dados de leitores; as permissões aparecem como agravante com correção própria; quem lê consegue repetir a prova e confirmar a correção.

## Módulo 09 · Passwords e armazenamento seguro

### Exercício 33

Na raiz do curso:

    python -B 09-Passwords-e-Cracking/exemplos/armazenar_password.py

Código completo:

    """Verifica uma password de demonstração e mede a latência da verificação."""

    from dataclasses import dataclass
    from hashlib import scrypt
    from hmac import compare_digest
    from secrets import token_bytes
    from statistics import median
    from time import perf_counter


    @dataclass(frozen=True)
    class Registo:
        sal: bytes
        verificador: bytes
        n: int = 2 ** 17
        r: int = 8
        p: int = 1


    def derivar(password, sal, n, r, p):
        return scrypt(
            password.encode("utf-8"),
            salt=sal,
            n=n,
            r=r,
            p=p,
            maxmem=256 * 1024 * 1024,
            dklen=32,
        )


    def criar_registo(password):
        sal = token_bytes(16)
        n, r, p = 2 ** 17, 8, 1
        return Registo(sal, derivar(password, sal, n, r, p), n, r, p)


    def verificar(password, registo):
        resultado = derivar(
            password, registo.sal, registo.n, registo.r, registo.p
        )
        return compare_digest(resultado, registo.verificador)


    def main():
        password_de_teste = "Exemplo fictício para o laboratório 09"
        primeiro = criar_registo(password_de_teste)
        segundo = criar_registo(password_de_teste)
        sal_distinto = primeiro.sal != segundo.sal
        verificador_distinto = primeiro.verificador != segundo.verificador
        password_errada_rejeitada = not verificar("entrada incorreta", primeiro)
        assert sal_distinto and verificador_distinto and password_errada_rejeitada

        tempos = []
        for _ in range(3):
            inicio = perf_counter()
            aceite = verificar(password_de_teste, primeiro)
            tempos.append((perf_counter() - inicio) * 1000)
            assert aceite

        duracao = f"{median(tempos):.1f}".replace(".", ",")
        print(f"Sais distintos: {sal_distinto}")
        print(f"Verificadores distintos: {verificador_distinto}")
        print(f"Entrada correta aceite: {aceite}")
        print(f"Entrada incorreta rejeitada: {password_errada_rejeitada}")
        print(f"Mediana de 3 verificações válidas: {duracao} ms")


    if __name__ == "__main__":
        main()

Saída real:

    Sais distintos: True
    Verificadores distintos: True
    Entrada correta aceite: True
    Entrada incorreta rejeitada: True
    Mediana de 3 verificações válidas: 523,2 ms

Os sais independentes fazem com que a mesma entrada seja derivada em contextos diferentes. Conserva algoritmo e versão, parâmetros, sal e verificador. A password apresentada só é necessária durante a criação ou verificação. Regista que o exemplo foi executado em memória na máquina de laboratório, com valores fictícios.

**Critérios:** Quatro verificações funcionais corretas, papel do sal explicado, campos do registo identificados e âmbito local documentado.

### Exercício 34

Oito operações com cerca de 128 MiB cada representam aproximadamente 1024 MiB, ou 1 GiB, só para a componente principal do cálculo. O processo, o sistema e os restantes serviços consomem memória adicional. O parâmetro maxmem é um limite da chamada e não é uma medição de memória utilizada.

Nesta execução local, a mediana de três verificações válidas foi 523,2 ms. Mede o percentil 95 de latência e o pico de memória com o volume de autenticação legítima esperado no ambiente de destino. Emite novos registos com o perfil aprovado. Nos registos antigos elegíveis, verifica com os parâmetros guardados e atualiza o registo após autenticação bem-sucedida.

**Critérios:** Estimativa de 1 GiB com margem adicional reconhecida, duas medições pertinentes e atualização após verificação legítima.

### Exercício 35

Na raiz do curso:

    python -B 09-Passwords-e-Cracking/exemplos/detetar_falhas.py

Código completo:

    """Gera alertas de treino a partir de eventos de autenticação fictícios."""

    from collections import Counter, defaultdict
    from dataclasses import dataclass


    @dataclass(frozen=True)
    class Evento:
        segundo: int
        conta: str
        origem: str
        sucesso: bool = False


    def alertas(eventos, janela=300, min_falhas=5, min_contas=4):
        falhas_por_conta = Counter()
        contas_por_origem = defaultdict(set)

        for evento in eventos:
            if evento.sucesso:
                continue
            janela_inicio = evento.segundo // janela * janela
            falhas_por_conta[janela_inicio, evento.conta] += 1
            contas_por_origem[janela_inicio, evento.origem].add(evento.conta)

        for (inicio, conta), falhas in sorted(falhas_por_conta.items()):
            if falhas >= min_falhas:
                yield f"Janela {inicio}s: {conta} teve {falhas} falhas."

        for (inicio, origem), contas in sorted(contas_por_origem.items()):
            if len(contas) >= min_contas:
                yield f"Janela {inicio}s: {origem} teve falhas em {len(contas)} contas."


    def main():
        eventos = [
            Evento(10, "conta-a", "origem-1"),
            Evento(30, "conta-a", "origem-1"),
            Evento(50, "conta-a", "origem-2"),
            Evento(75, "conta-a", "origem-2"),
            Evento(90, "conta-a", "origem-1"),
            Evento(110, "conta-b", "origem-3"),
            Evento(130, "conta-b", "origem-3"),
            Evento(170, "conta-c", "origem-3"),
            Evento(190, "conta-d", "origem-3"),
            Evento(210, "conta-e", "origem-3"),
            Evento(260, "conta-f", "origem-3", sucesso=True),
            Evento(310, "conta-g", "origem-3"),
        ]
        for mensagem in alertas(eventos):
            print(mensagem)


    if __name__ == "__main__":
        main()

Saída real:

    Janela 0s: conta-a teve 5 falhas.
    Janela 0s: origem-3 teve falhas em 4 contas.

Na janela de 0 a menos de 300 segundos, conta-a tem cinco falhas somadas entre origens. As contas distintas com falhas para origem-3 são b, c, d e e. A segunda falha para b repete uma conta, o sucesso é filtrado e a falha a 310 segundos pertence à janela seguinte. Uma VPN partilhada pode concentrar falhas legítimas. Verifica pedidos, registos de MFA, horário e atividade de recuperação.

**Critérios:** Dois alertas corretos, exclusões justificadas, razão concreta para investigar e uso exclusivo de eventos fictícios no laboratório.

### Exercício 36

Primeiro restringe o acesso à cópia e preserva evidências autorizadas, como quem acedeu, quando e a que dados. Depois ativa a resposta a incidentes e avalia o restabelecimento de credenciais e a revogação de sessões das contas afetadas. Revê falhas concentradas por conta, falhas distribuídas, sucessos anómalos e mudanças de fatores ou de dados de recuperação.

Como medidas duradouras, migra para uma função adequada com sal e custo e reforça a autenticação e a recuperação com fatores apropriados. Confirma a configuração efetiva em registos de teste e corre os casos de login, recuperação e expiração de sessão. Revê também a exposição e retenção de exportações e backups.

**Critérios:** Ações de contenção e resposta, duas melhorias duradouras, evidências verificáveis, sinais para triagem e limites da autorização registados.

## Módulo 10 · Metasploit na defesa e na deteção

### Exercício 37

| Registo | O que sustenta | Evidência adicional |
|---|---|---|
| Firewall permitiu TCP 445 | A ligação passou pela fronteira observada | Identificação do serviço, configuração e versão SMB |
| Alerta IDS | O sensor classificou o tráfego segundo uma regra | Direção, contexto e registos do sistema na janela |
| Sessão referida em relatório | A ferramenta reportou uma sessão à hora indicada | Evidência de quem autorizou, origem, destino e efeito corroborado |

Nenhum dos três registos, isoladamente, confirma execução de código. O âmbito deste exercício é a análise dos três registos fictícios.

**Critérios:** Três conclusões proporcionais à evidência, três verificações concretas e âmbito registado.

### Exercício 38

Na raiz do curso:

    python -B 10-Metasploit-e-Exploracao/exemplos/correlacionar_smb.py

Código completo:

    """Resume eventos fictícios de SMB sem contactar qualquer sistema."""

    import json
    from collections import defaultdict
    from datetime import datetime, timedelta
    from pathlib import Path


    def ler_eventos(ficheiro):
        with ficheiro.open(encoding="utf-8") as entrada:
            for linha in entrada:
                evento = json.loads(linha)
                evento["hora"] = datetime.fromisoformat(evento["hora"])
                yield evento


    def resumir(eventos, janela=timedelta(minutes=5)):
        grupos = defaultdict(list)
        for evento in eventos:
            grupos[evento["ativo"], evento["origem"]].append(evento)

        for (ativo, origem), grupo in sorted(grupos.items()):
            alertas = [e["hora"] for e in grupo if e["tipo"] == "alerta_ids"]
            acessos = [e["hora"] for e in grupo if e["tipo"] == "partilha_5140"]
            correlacionados = sum(
                any(abs(acesso - alerta) <= janela for alerta in alertas)
                for acesso in acessos
            )

            if correlacionados:
                detalhe = f"alerta de rede e {correlacionados} acesso(s) na janela"
            elif alertas:
                detalhe = "alerta de rede sem acesso a partilha na janela"
            elif acessos:
                detalhe = "acesso a partilha observado"
            elif any(e["tipo"] == "fluxo_smb_permitido" for e in grupo):
                detalhe = "ligação SMB observada"
            else:
                detalhe = "outros registos"

            yield f"{ativo} / {origem}: {detalhe}."


    if __name__ == "__main__":
        ficheiro = Path(__file__).with_name("eventos_smb.jsonl")
        for resultado in resumir(ler_eventos(ficheiro)):
            print(resultado)

Saída real com cinco minutos:

    PC-LEGADO / LAB-POSTO-1: ligação SMB observada.
    SRV-ARQUIVO / LAB-ORIGEM-X: alerta de rede e 1 acesso(s) na janela.
    SRV-FICHEIROS / LAB-SUPORTE: acesso a partilha observado.
    SRV-IMAGEM / LAB-ORIGEM-Y: alerta de rede sem acesso a partilha na janela.

Em SRV-ARQUIVO, o acesso das 09:01:00 está a 40 segundos do alerta das 09:00:20. O acesso anterior, às 08:53:00, dista 7 minutos e 20 segundos. Em SRV-IMAGEM, o acesso das 09:13:00 fica a oito minutos do alerta. Em SRV-FICHEIROS, confirma a referência LAB-42 antes de tratar a atividade como prevista. Não há alerta IDS registado para esse grupo.

Numa cópia do programa, muda o argumento predefinido de `timedelta(minutes=5)` para `timedelta(minutes=10)`. Na execução local com dez minutos, mudam estas duas linhas:

    SRV-ARQUIVO / LAB-ORIGEM-X: alerta de rede e 2 acesso(s) na janela.
    SRV-IMAGEM / LAB-ORIGEM-Y: alerta de rede e 1 acesso(s) na janela.

A correlação usa origem, equipamento e tempo. O Logon ID é um campo distinto que podes usar na validação manual. O aumento da janela faz entrar mais acessos no resultado e pode juntar eventos independentes.

**Critérios:** Diferenças temporais certas, dois resultados alterados explicados, mudança LAB-42 reconhecida como contexto a verificar e âmbito local documentado.

### Exercício 39

O responsável pelo serviço aprova uma janela de mudança. A equipa de operações confirma a edição do sistema, instala a atualização aplicável ou a que a substitui e reinicia se necessário. Até à correção, limita o acesso SMB às origens estritamente necessárias. Inventaria o cliente antigo, avalia a migração dele para SMB moderno e agenda a retirada de SMBv1.

Como evidências, guarda o estado efetivo da atualização, o estado de SMBv1 após a mudança e o resultado de uma verificação funcional da partilha pelos clientes autorizados. Se o acesso legítimo ficar indisponível, aciona o plano acordado com o dono do serviço. Uma exceção temporária mantém o isolamento, tem prazo e fica registada. A atualização e a gestão da dependência continuam a ser ações distintas.

**Critérios:** Atualização aplicável, medida temporária, plano para a dependência, três evidências, autor, janela de mudança e procedimento de recuperação.

### Exercício 40

Uma nota possível:

    Ativo: SRV-ARQUIVO. Origem observada: LAB-ORIGEM-X.
    09:00:20 UTC: alerta IDS de SMB.
    09:00:42 UTC: início de sessão de rede 4624, ID 0x21.
    09:01:00 UTC: evento 5140 de partilha, ID 0x21.
    Estado da atualização: por verificar.
    Ação: equipa de resposta revê sensor e evidência do endpoint.

O intervalo e a sessão Windows permitem priorizar a análise. A associação entre alerta de rede e atividade do equipamento ainda precisa de confirmação. A equipa de resposta recolhe contexto da sessão, registos de criação de processos e efeitos no sistema. Uma sequência coerente com execução inesperada reforçaria a hipótese, depois de excluir a atividade autorizada. A confirmação da atualização e a investigação do incidente seguem em paralelo.

**Critérios:** Horas UTC, evidências e limites corretos, sem alegar execução de código, com próximo passo, responsável e âmbito definidos.

## Módulo 11 · Scanners de vulnerabilidades e triagem

### Exercício 41

| Alerta | Ferramenta e ativo | Observação | Confirmação |
|---|---|---|---|
| N-01 | Nikto, WEB-01 | Resposta sem X-Content-Type-Options | Política do portal e resposta da mesma rota |
| P-13 | Nuclei, WEB-03 | HTTP 200 e título genérico | Origem do conteúdo, encaminhamento e controlo de acesso |
| G-21 | Greenbone/OpenVAS, SRV-02 | Inferência a partir de um banner | Revisão do pacote em execução e boletim aplicável |

O rótulo alta descreve a severidade atribuída pelo relatório fictício. O QoD 30 descreve a qualidade associada à deteção baseada num banner que não identifica de forma fiável a revisão com correções.

**Critérios:** Três observações com a confirmação adequada, distinção correta entre severidade e QoD e âmbito fictício registado.

### Exercício 42

Na raiz do curso:

    python -B 11-Scanners-de-Vulnerabilidades/exemplos/resumir_triagem.py

Código completo:

    """Agrupa alertas fictícios e apresenta as decisões registadas pelo analista."""

    import json
    from collections import Counter, defaultdict
    from pathlib import Path


    def chave(registo):
        return registo["ativo"], registo["superficie"], registo["controlo"]


    def resumir(relatorio):
        grupos = defaultdict(list)
        for alerta in relatorio["alertas"]:
            grupos[chave(alerta)].append(alerta)

        revisoes = {}
        for revisao in relatorio["revisoes"]:
            referencia = chave(revisao)
            if referencia in revisoes or referencia not in grupos:
                raise ValueError(f"Revisão sem grupo único: {referencia}")
            revisoes[referencia] = revisao["estado"]

        print(f"Alertas recebidos: {len(relatorio['alertas'])}")
        print(f"Grupos para triagem: {len(grupos)}")

        totais = Counter()
        for referencia, alertas in sorted(grupos.items()):
            ativo, superficie, controlo = referencia
            estado = revisoes.get(referencia, "por verificar")
            totais[estado] += 1
            ids = ", ".join(sorted(alerta["id"] for alerta in alertas))
            print(f"{ativo} / {superficie} / {controlo}: {estado} [{ids}]")

        for estado, quantidade in sorted(totais.items()):
            print(f"{estado}: {quantidade}")


    if __name__ == "__main__":
        ficheiro = Path(__file__).with_name("relatorio_laboratorio.json")
        resumir(json.loads(ficheiro.read_text(encoding="utf-8")))

Saída real:

    Alertas recebidos: 6
    Grupos para triagem: 4
    SRV-02 / HTTPS servidor web / LAB-PACOTE-1: falso positivo [G-21, P-12]
    SRV-04 / HTTPS consola / TLS-VALIDADE: por verificar [G-22]
    WEB-01 / HTTPS /entrada / CABECALHO-XCTO: confirmado [N-01, P-11]
    WEB-03 / HTTPS /relatorio / LAB-PAGINA-1: inconclusivo [P-13]
    confirmado: 1
    falso positivo: 1
    inconclusivo: 1
    por verificar: 1

N-01 e P-11 referem o mesmo controlo na mesma rota de WEB-01. G-21 e P-12 referem a mesma condição no serviço web de SRV-02. Os identificadores ligam cada grupo às observações que lhe deram origem. SRV-04 ainda não tem revisão. WEB-03 já foi revisto e a evidência é ambígua.

**Critérios:** Seis alertas, quatro grupos, dois pares com os identificadores corretos e distinção entre revisão ausente e inconclusiva.

### Exercício 43

Hipótese inicial: o banner 2.4.10 poderia indicar que a condição LAB-PACOTE-1 se aplicava ao serviço. Os dois alertas dependem do mesmo banner. A fonte independente é o inventário do serviço em execução, que identifica lab-httpd 2.4.10-7.lab2. O boletim fictício LAB-2025-01 confirma a correção nessa revisão. Classifica como falso positivo para o ativo, serviço e revisão verificados.

Uma mudança de versão, de serviço ou de revisão do boletim pode invalidar a decisão. Define um responsável e uma data de revisão da anotação. Risco aceite exige que a condição exista e que haja aprovação documentada para manter a exposição residual.

**Critérios:** Hipótese e fonte partilhada identificadas, revisão e boletim corretos, âmbito definido, condições de reabertura e distinção entre falso positivo e risco aceite.

### Exercício 44

Mantém o achado confirmado com verificação da remediação pendente. A execução posterior ficou sem cobertura para a rota de interesse. Pede à equipa da aplicação ou à equipa responsável pelo proxy que confirme a regra implantada e forneça uma evidência correspondente à resposta original.

1. Confirma o mesmo ativo, rota e contexto de autenticação.
2. Verifica se o perfil inclui o teste e se a execução terminou para essa rota.
3. Confirma o cabeçalho na resposta após implantação ou através de uma evidência equivalente da configuração efetiva dessa rota.

Fecha quando houver cobertura comparável e evidência de que o controlo está aplicado à resposta para a qual tinha sido confirmado o achado.

**Critérios:** Achado mantém estado, lacuna de cobertura explicitada, três verificações, dono e critério de fecho.

## Módulo 12 · Segurança de código e contentores

### Exercício 45

Executa os comandos da secção Semgrep do módulo 12. A regra completa é:

    rules:
      - id: curso-debug-ativo
        message: A configuração da aplicação ativa o modo de depuração.
        languages:
          - python
        severity: WARNING
        pattern: $APP.config["DEBUG"] = True

O exemplo inicial contém:

    def configurar(app):
        app.config["DEBUG"] = True

A variante corrigida contém:

    def configurar(app):
        app.config["DEBUG"] = False

Excerto observado após executar:

    antes: 1 resultado, 0 erros
    lab.curso-debug-ativo, /lab/antes/configuracao.py, linha 4
    depois: 0 resultados, 0 erros

A regra corresponde a uma atribuição explícita. Um ficheiro de configuração separado pode determinar o valor efetivo. Uma verificação dinâmica de um ambiente autorizado permite observar o comportamento da aplicação quando corre com o perfil de implantação.

**Critérios:** Regra, ficheiro, linha e correção identificados, diferença entre observação estática e dinâmica e limite da regra explicados.

### Exercício 46

Executa os comandos Gitleaks do módulo com `--redact=100`. A configuração completa da regra de treino é:

    title = "Regra do token fictício do curso"

    [[rules]]
    id = "curso-token-ficticio"
    description = "Marcador de credencial fictícia para o exercício"
    regex = '''CURSO12_TOKEN_[A-Z0-9]{12}'''
    keywords = ["CURSO12_TOKEN_"]

Excerto observado:

    antes: 1 resultado, código 1
    curso-token-ficticio, /lab/antes/configuracao.txt, linha 2, REDACTED
    depois: 0 resultados, código 0

O campo Secret do relatório inicial mostrou `REDACTED`. Se fosse uma credencial real, revoga-a ou roda-a e avisa o responsável pelo serviço através do processo de incidentes. Revê histórico, imagens e relatórios distribuídos para delimitar a exposição. A análise `dir` só cobre os ficheiros presentes no âmbito indicado.

**Critérios:** Valores não reproduzidos, regra, linha e códigos corretos, duas ações iniciais e distinção entre ficheiros atuais, histórico e artefactos.

### Exercício 47

Usa a mesma cache do Trivy e os comandos da secção de dependências do módulo. Os manifestos do laboratório têm estas entradas:

    Antes: Jinja2==3.1.5
    Depois: Jinja2==3.1.6

Excerto observado:

    antes: CVE-2025-27516, Jinja2, instalada 3.1.5, corrigida 3.1.6
    depois: sem entrada para CVE-2025-27516

O aviso Pallets confirma a versão 3.1.6 para esta falha. O relatório do sistema de ficheiros neste exemplo lê o manifesto. Verifica a resolução das dependências e o artefacto distribuído de um projeto real. O Dockerfile do exercício não instala Jinja2.

**Critérios:** CVE, pacote e versões corretos, comparação com a mesma base e distinção entre declaração, resolução e instalação.

### Exercício 48

Executa a análise de configuração dos Dockerfiles e constrói apenas a variante `depois`, conforme a aula. O Dockerfile inicial é:

    FROM python:3.13-slim
    WORKDIR /app
    COPY configuracao.py .
    CMD ["python", "-c", "import configuracao"]

O Dockerfile corrigido é:

    FROM python:3.13-slim
    WORKDIR /app
    COPY configuracao.py .
    USER 10001:10001
    CMD ["python", "-c", "import configuracao"]

Excerto observado:

    antes: DS-0002 Image user should not be 'root'
    antes: DS-0026 No HEALTHCHECK defined
    depois: DS-0026 No HEALTHCHECK defined
    UID em execução: 10001
    Artefacto analisado: container_image, Debian 13.8
    os-pkgs / debian: 255 entradas
    lang-pkgs / python-pkg: 8 entradas

Na execução de referência, o identificador local da imagem foi `sha256:495f9949f4899ea446fc02fb1dd2aac02a559bc49318248964b49d750ca83dca`. Obtém o teu com `docker image inspect`. O identificador, as versões e as contagens podem mudar quando mudam a base, a plataforma ou a base de deteção. Mantém a análise de pacotes do sistema e da linguagem depois do build e confirma o utilizador efetivo antes de distribuir.

**Critérios:** DS-0002 removido e DS-0026 reconhecido, UID verificado, imagem corretamente identificada, tipos de pacotes separados, dois controlos e âmbito documentado.

## Módulo 13 · Pós-exploração e escalada de privilégios

### Exercício 49

| Identidade | Acesso permitido | Operação a recusar |
|---|---|---|
| Operador | Ler registos do serviço sob a sua responsabilidade | Alterar a configuração ou apagar registos |
| Administrador | Reiniciar o serviço no ativo aprovado durante a janela | Administrar outro ativo ou reiniciar fora da janela |
| Aplicação | Ler encomendas no recurso atribuído | Alterar dados ou gerir permissões da base |

Para fechar o acesso temporário, verifica a expiração, a retirada da atribuição e o estado das sessões ou tokens que possam continuar a vigorar. Guarda um registo de auditoria e comprova que a operação administrativa é recusada após o fim da janela.

**Critérios:** Três papéis com operação e ativo delimitados, três negações verificáveis e controlo de expiração explícito.

### Exercício 50

Na raiz do curso:

    python -B 13-Pos-Exploracao-e-Escalada/exemplos/rever_privilegios.py

Código completo:

    """Revê registos fictícios de privilégios e segmentação, sem fazer alterações."""

    import json
    from datetime import datetime, timedelta
    from pathlib import Path


    def hora(evento):
        return datetime.fromisoformat(evento["hora"])


    def chave_sessao(evento):
        return evento["ativo"], evento["conta"], evento["sessao"]


    def sessoes_privilegiadas(eventos):
        logons = {
            chave_sessao(e): e for e in eventos if e["codigo"] == 4624
        }
        for evento in eventos:
            if evento["codigo"] != 4672:
                continue
            logon = logons.get(chave_sessao(evento))
            if logon and timedelta(0) <= hora(evento) - hora(logon) <= timedelta(minutes=1):
                yield evento


    def autorizacao_corresponde(evento, registo):
        campos = ("pedido", "executor", "conta", "grupo")
        if any(evento[campo] != registo[campo] for campo in campos):
            return False

        inicio = datetime.fromisoformat(registo["inicio"])
        fim = datetime.fromisoformat(registo["fim"])
        return inicio <= hora(evento) < fim


    def rever_privilegios(dados):
        eventos = dados["eventos"]
        sessoes = list(sessoes_privilegiadas(eventos))
        grupos = dados["grupos_criticos"]

        for evento in eventos:
            if evento["codigo"] != 4728 or evento["grupo"] not in grupos:
                continue

            autorizada = any(
                autorizacao_corresponde(evento, registo)
                for registo in dados["autorizacoes"]
            )
            posteriores = [
                sessao["id"] for sessao in sessoes
                if sessao["conta"] == evento["conta"]
                and sessao["ativo"] in grupos[evento["grupo"]]
                and timedelta(0) <= hora(sessao) - hora(evento) <= timedelta(minutes=10)
            ]
            estado = "autorização correspondente" if autorizada else "sem autorização correspondente"
            contexto = ", ".join(posteriores) or "sem sessão correlacionada"
            yield f"{evento['id']} / {evento['conta']}: {estado} [{contexto}]"


    def chave_fluxo(fluxo):
        return fluxo["origem"], fluxo["destino"], fluxo["servico"]


    def rever_segmentacao(dados):
        permitidos = {chave_fluxo(fluxo) for fluxo in dados["fluxos_permitidos"]}
        for fluxo in dados["observacoes_rede"]:
            origem, destino, servico = chave_fluxo(fluxo)
            esperado = "permitido" if chave_fluxo(fluxo) in permitidos else "bloqueado"
            observado = fluxo["decisao"]
            estado = "coerente" if esperado == observado else "divergência"
            yield f"{fluxo['id']} / {origem} > {destino} / {servico}: {estado}"
            yield f"  previsto: {esperado}, observado: {observado}"


    if __name__ == "__main__":
        ficheiro = Path(__file__).with_name("registos_laboratorio.json")
        dados = json.loads(ficheiro.read_text(encoding="utf-8"))
        for mensagem in rever_privilegios(dados):
            print(mensagem)
        for mensagem in rever_segmentacao(dados):
            print(mensagem)

Saída real da verificação de identidade:

    E01 / U-ALICE: autorização correspondente [E04]
    E02 / U-BRUNO: sem autorização correspondente [E07]
    E08 / U-CARLA: sem autorização correspondente [sem sessão correlacionada]

E01 tem pedido, executor, membro, grupo e hora compatíveis. O acesso tem o par E03 e E04, sessão 0x51. E02 usa o número de pedido de Alice para uma alteração da conta Bruno. Os eventos E06 e E07 formam o par da sessão 0x52 e justificam recolher contexto. Em E08, Carla tem um pedido para a sua conta e o grupo certo, mas a mudança ocorreu depois do fim da janela.

E05 não tem um 4624 correspondente no ficheiro. Isso limita a correlação nesta amostra e não demonstra que a atividade seja aprovada ou suspeita. O programa procura atribuição de privilégios a uma sessão posterior. Para comprovar a utilização do direito, procura evidência de uma operação sobre o recurso.

**Critérios:** Três decisões explicadas, dois pares corretos, exclusão de E05 justificada, distinção entre atribuição e utilização, âmbito local registado.

### Exercício 51

Executa o programa indicado no exercício 50. Saída real da parte de rede:

    F01 / BASTIAO > GESTAO / administracao: coerente
      previsto: permitido, observado: permitido
    F02 / POSTOS > GESTAO / administracao: divergência
      previsto: bloqueado, observado: permitido
    F03 / APP > DADOS / consulta: divergência
      previsto: permitido, observado: bloqueado

F01 corresponde à matriz. Continua a ser necessário confirmar a identidade e a autorização do serviço. F02 alarga a exposição do plano de gestão. Revê no ponto de controlo a regra efetiva, a classificação das zonas e o serviço. F03 pode afetar disponibilidade porque impede uma consulta de negócio prevista. Verifica a política nas fronteiras e a confirmação no serviço de dados antes de alterar a configuração.

Para fechar, confirma que a via autorizada BASTIAO para GESTAO funciona e que POSTOS para GESTAO é recusada. Para F03, confirma que APP consegue fazer a consulta autorizada e que as operações fora do seu papel continuam recusadas. Guarda as regras e observações após a mudança.

**Critérios:** Três comparações certas, distinção entre exposição e indisponibilidade, fronteiras verificadas e testes positivos e negativos dentro do âmbito.

### Exercício 52

Uma nota possível:

    09:01:00 UTC: E02 acrescentou U-BRUNO ao grupo de administração.
    O pedido LAB-013 foi aprovado para U-ALICE.
    09:06:00 UTC: E06 registou um início de sessão de U-BRUNO.
    09:06:01 UTC: E07 registou privilégios especiais na mesma sessão.
    F02 registou tráfego POSTOS para GESTAO permitido fora da matriz.
    Falta evidência que associe o fluxo a uma identidade ou sessão.

A equipa de identidade verifica o executor e o pedido. Se a atribuição for indevida, remove-a e revê a necessidade de terminar sessões autorizadamente. O fecho exige evidência de retirada efetiva e do estado da sessão. A equipa de rede restringe a via indevida após aprovação, confirma a recusa em POSTOS e a disponibilidade das vias previstas.

F02 pertence à telemetria de uma fronteira de rede e não contém a identidade de U-BRUNO, uma sessão de sistema ou sequer uma hora comparável. Pede a origem concreta e dados de firewall e do serviço antes de estabelecer uma relação.

**Critérios:** Factos com horas quando disponíveis, ausência de atribuição indevida, duas medidas proporcionais, responsáveis e evidência de fecho.

## Módulo 14 · Relatórios de pentest e gestão de vulnerabilidades

### Exercício 53

Resumo executivo possível:

> Na versão de homologação do Portal Lab observou-se que um leitor de uma unidade podia ver o título e a data reservados de um relatório de outra unidade. A equipa do portal deve aplicar a autorização por unidade e verificar a recusa da leitura indevida e o funcionamento da leitura legítima.

| Campo | Solução |
|---|---|
| Âmbito | LAB-AUT-14, homologação e contas de treino |
| Ativo | PORTAL-LAB, área de relatórios, LAB-1.0 |
| Evidência | EV-00, conta U01 e metadados de relatório de U02 |
| Impacto e limite | Divulgação limitada de metadados, sem evidência de alteração, indisponibilidade ou impacto noutro sistema |
| Correção | Autorização por unidade verificada no servidor |
| Reteste | A recusa entre unidades e o acesso na própria unidade funcionam na versão corrigida |

**Critérios:** Resumo compreensível, referência de autorização, achado sustentado e distinção entre impacto observado e hipóteses.

### Exercício 54

Vetor e saída real do cálculo de referência:

    CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:L/VI:N/VA:N/SC:N/SI:N/SA:N
    CVSS-B: 5,3 (Média)

PR:L porque já é necessária uma conta normal de leitura. VC:L porque a premissa deste exercício limita a exposição a alguns metadados. SC:N porque o exercício não estabelece perda de confidencialidade noutro sistema. Carga de trabalho, exposição, valor dos dados e possibilidade de contenção podem mudar a prioridade da equipa. Regista a justificação operacional separadamente.

**Critérios:** Versão, grupo, vetor e pontuação corretos, razões adequadas para PR, VC e SC e dois fatores de prioridade.

### Exercício 55

Na raiz do curso:

    python -B 14-Relatorio-e-Gestao/exemplos/rever_fecho.py

Código completo:

    """Revê evidência fictícia de revalidação sem alterar o estado de achados."""

    import json
    from pathlib import Path


    def avaliar_revalidacao(achado, revalidacao):
        if any(achado[c] != revalidacao[c] for c in ("ativo", "controlo")):
            return ["ativo ou controlo diferente do achado"]
        if revalidacao["versao"] != achado["versao_alvo"]:
            return ["versão diferente da indicada para revalidação"]

        pendencias = []
        for caso, esperado in achado["casos_esperados"].items():
            observado = revalidacao["casos"].get(caso)
            if not observado or not observado.get("prova"):
                pendencias.append(f"{caso}: falta evidência")
                continue
            if observado["resultado"] != esperado:
                resultado = observado["resultado"]
                pendencias.append(f"{caso}: esperado {esperado}, observado {resultado}")

        return pendencias


    def main():
        ficheiro = Path(__file__).with_name("registo_reteste.json")
        registo = json.loads(ficheiro.read_text(encoding="utf-8"))
        achado = registo["achado"]

        for revisao in registo["revalidacoes"]:
            pendencias = avaliar_revalidacao(achado, revisao)
            if pendencias:
                print(f"{revisao['id']}: pendente")
                for motivo in pendencias:
                    print(f"  {motivo}")
            else:
                print(f"{revisao['id']}: evidência pronta para revisão de fecho")


    if __name__ == "__main__":
        main()

Saída real:

    R14-01: pendente
      leitura_outra_unidade: falta evidência
    R14-02: pendente
      leitura_unidade_propria: esperado permitida, observado recusada
    R14-03: evidência pronta para revisão de fecho

R14-01 fica pendente por falta da verificação de leitura entre unidades. R14-02 fica pendente porque perdeu a função legítima. R14-03 tem os dois resultados previstos e referências para revisão, EV-04 e EV-05. Antes de encerrar, o responsável confirma que as evidências são autênticas e correspondem ao portal, aos perfis e à versão efetiva. Uma versão diferente obriga a corrigir a identificação e revalidar a evidência ou a retestar o artefacto aprovado.

**Critérios:** Três estados justificados, verificação do conteúdo e contexto das provas, tratamento correto de versão diferente e decisão de fecho atribuída.

### Exercício 56

Exemplo de âmbito. LAB-AUT-14 autoriza a verificação de acessos com contas fictícias U01 e U02 em PORTAL-LAB homologação, entre as 10:00 e as 11:00 UTC. Produção, contas reais e operações de alteração estão excluídas. A equipa interrompe a atividade ao encontrar dados inesperados ou ao observar degradação. Identifica o aprovador e o contacto de escalada antes da abertura da janela.

Minuta para revisão:

> Equipa de segurança do Portal Lab,
>
> Na avaliação LAB-AUT-14 em homologação, a evidência EV-00 indicou que uma conta de leitura de U01 recebeu título e data reservados de um relatório de U02 na versão LAB-1.0. O identificador do achado é P14-01. A observação ficou limitada a metadados fictícios.
>
> Podemos disponibilizar a evidência saneada pelo canal seguro que indicarem. Pedimos confirmação de receção e o contacto da equipa que acompanhará a validação e a correção.

Num caso aplicável em Portugal, consulta a Lei do Cibercrime consolidada e a Instrução Técnica n.º 01/2026 do CNCS. Segue o processo e os destinatários que se apliquem, incluindo a comunicação ao CERT.PT nos casos abrangidos pelo procedimento. Guarda o registo da coordenação e controla o acesso à evidência.

**Critérios:** Âmbito, exclusão e paragem explícitos, mensagem curta com versão, impacto e canal seguro, referência portuguesa e nenhum envio de treino.

## Módulo 15 · Defesa, deteção e resposta a incidentes

### Exercício 57

| Alteração | Responsável | Evidência |
|---|---|---|
| Restringir administração à via aprovada | Equipa de rede | Regra aplicada, bastião permitido e posto comum recusado |
| Substituir a conta partilhada por acessos individuais com MFA e direitos limitados | Equipa de identidade | Papéis, registos de aprovação e autenticação por conta |
| Centralizar os registos com retenção e acesso adequados | Equipa de monitorização | Evento de teste presente e alerta quando a recolha se interrompe |

Valida que o operador autorizado mantém acesso a partir do bastião e que a administração a partir de um posto comum fica bloqueada. Regista o ativo, a janela de mudança e a autorização. A equipa responsável pela aplicação confirma que as funções normais do portal continuam disponíveis.

**Critérios:** Três controlos, donos e evidência por controlo, teste permitido, teste recusado e âmbito de treino.

### Exercício 58

Na raiz do curso:

    python -B 15-Defesa-Deteccao-e-Resposta/exemplos/correlacionar_incidente.py

Código completo:

    """Exemplo de correlação sobre registos fictícios, sem consultar a rede."""

    import json
    from datetime import datetime, timedelta
    from pathlib import Path


    def ler_eventos(ficheiro):
        por_id = {}
        recebidos = 0

        with ficheiro.open(encoding="utf-8") as entrada:
            for linha in entrada:
                if not linha.strip():
                    continue
                recebidos += 1
                evento = json.loads(linha)
                referencia = evento["id"]
                if referencia in por_id and por_id[referencia] != evento:
                    raise ValueError(f"Eventos diferentes com o mesmo identificador: {referencia}")
                por_id[referencia] = evento

        eventos = [
            dict(evento, instante=datetime.fromisoformat(evento["hora"]))
            for evento in por_id.values()
        ]
        return recebidos, sorted(eventos, key=lambda evento: (evento["instante"], evento["id"]))


    def listar_ids(eventos):
        return ", ".join(evento["id"] for evento in eventos) or "-"


    def correlacionar(eventos, minutos=5, limiar=3):
        janela = timedelta(minutes=minutos)
        for sucesso in eventos:
            if sucesso["tipo"] != "autenticacao_sucesso":
                continue

            fim = sucesso["instante"]
            vizinhos = [
                evento for evento in eventos
                if fim - janela <= evento["instante"] <= fim
                and evento["ativo"] == sucesso["ativo"]
                and evento["origem"] == sucesso["origem"]
            ]
            falhas = [
                evento for evento in vizinhos
                if evento["tipo"] == "autenticacao_falha"
                and evento["conta"] == sucesso["conta"]
            ]
            alertas = [evento for evento in vizinhos if evento["tipo"] == "alerta_ids"]

            estado = "investigar" if len(falhas) >= limiar else "abaixo do limiar"
            yield f"{sucesso['id']} / {sucesso['ativo']} / {sucesso['conta']}: {estado}"
            yield f"  falhas na janela: {len(falhas)} [{listar_ids(falhas)}]"
            yield f"  alertas IDS na janela: {len(alertas)} [{listar_ids(alertas)}]"


    if __name__ == "__main__":
        ficheiro = Path(__file__).with_name("eventos_incidente.jsonl")
        recebidos, eventos = ler_eventos(ficheiro)
        print(f"Eventos recebidos: {recebidos}")
        print(f"Eventos únicos: {len(eventos)}")
        for mensagem in correlacionar(eventos):
            print(mensagem)

Saída real com limiar de três falhas:

    Eventos recebidos: 11
    Eventos únicos: 10
    EV-04 / SRV-PORTAL / U-ANA: investigar
      falhas na janela: 3 [EV-01, EV-02, EV-03]
      alertas IDS na janela: 1 [IDS-01]
    EV-07 / SRV-PORTAL / U-BRUNO: abaixo do limiar
      falhas na janela: 2 [EV-05, EV-06]
      alertas IDS na janela: 0 [-]

A segunda cópia de EV-06 repete o mesmo evento e acrescenta zero falhas. EV-08 ocorreu dez segundos antes do início da janela de EV-07. IDS-02 tem a mesma hora aproximada e o mesmo destino de EV-04, mas vem de outra origem. Apenas IDS-01 entra na correlação de EV-04.

Para comparar, usa uma cópia local que chame `correlacionar(eventos, limiar=2)`. EV-04 mantém a decisão. A saída real para EV-07 passa a:

    EV-07 / SRV-PORTAL / U-BRUNO: investigar
      falhas na janela: 2 [EV-05, EV-06]
      alertas IDS na janela: 0 [-]

O limiar reduzido acrescenta um caso que merece triagem segundo essa regra. A saída não confirma se ele representa um incidente.

**Critérios:** Contagem de 11 entradas e 10 eventos únicos, três exclusões fundamentadas, alteração do estado de EV-07 explicada e limites da correlação registados.

### Exercício 59

IDS-01 regista que o sensor observou uma condição associada à sua regra. A ação do alerta por si só não comprova o veredicto final de um pacote ou fluxo. Confirma o modo do sensor, o veredicto quando existe e os registos da fronteira. O SIEM aproxima IDS-01 e EV-04 por hora, ativo e origem. A conta está do lado do registo de autenticação.

Pede ao serviço de identidade o contexto de MFA e à aplicação os pedidos ligados à sessão. Podes mapear a hipótese de tentativas repetidas a T1110, sem a tratar como conclusão. Para detetar falta de telemetria, acompanha o último evento esperado, o estado do coletor e o atraso de entrega. Uma origem partilhada reduz a confiança na associação entre eventos de rede e a conta.

**Critérios:** Distingue alerta, ação e veredicto, indica chaves corretas, acrescenta duas fontes, trata ATT&CK como hipótese e propõe um controlo de disponibilidade da recolha.

### Exercício 60

Uma ficha possível:

    Caso: IR-LAB-15. Estado: em triagem.
    EV-04: início de sessão de U-ANA às 09:03 UTC.
    EV-01 a EV-03: três falhas na mesma origem e ativo.
    IDS-01: condição observada no percurso de rede.
    Falta confirmar o resultado de MFA e a atividade da sessão.
    Identidade e operação do portal são os responsáveis pela validação.

A equipa de resposta preserva as referências e valida o alerta com identidade e operação. Perante indícios suficientes, a equipa de identidade pode restringir ou revogar a sessão suspeita após aprovação. Regista a decisão, o impacto e a hora. A operação confirma que o acesso legítimo e o serviço foram restabelecidos e que os registos continuam a chegar.

Define uma revisão do alerta do coletor ou o enriquecimento da regra com resultados de MFA e sessão quando disponíveis. Mantém monitorização durante o período acordado e reabre se surgirem sinais semelhantes ou se a telemetria ficar indisponível.

**Critérios:** Factos e lacunas separados, medida proporcional com responsável e aprovação, evidência de recuperação e melhoria concreta de monitorização.

## Fontes oficiais

- [OWASP Top 10](https://owasp.org/Top10/2025/)
- [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)
- [OWASP Juice Shop](https://owasp.org/www-project-juice-shop/)
- [Documentação do Nmap](https://nmap.org/book/man.html)
- [NIST SP 800-115 (Technical Guide to Information Security Testing)](https://csrc.nist.gov/pubs/sp/800/115/final)
