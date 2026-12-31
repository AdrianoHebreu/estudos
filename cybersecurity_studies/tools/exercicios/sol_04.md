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
