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
