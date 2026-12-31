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
