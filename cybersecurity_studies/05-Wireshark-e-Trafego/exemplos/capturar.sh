#!/bin/bash
# Gera tráfego de treino no laboratório est-lab e grava três capturas em /tmp/cap.
# Correr dentro de um contentor da rede est-lab que tenha tcpdump, curl, openssl e python3.
# O utilizador e a password são fictícios.
set -u
PASTA="$(cd "$(dirname "$0")" && pwd)"
mkdir -p /tmp/cap && cd /tmp/cap

capturar() {            # capturar <interface> <ficheiro> <filtro>
    tcpdump --immediate-mode -i "$1" -w "$2" -U "$3" 2>/dev/null &
    PID_CAPTURA=$!
    sleep 1
}
parar() { sleep 1; kill "$PID_CAPTURA"; wait "$PID_CAPTURA" 2>/dev/null; }

# O Juice Shop demora cerca de 20 segundos a arrancar.
for i in $(seq 1 60); do
    curl -s -o /dev/null --max-time 1 http://est-juice:3000 && break
    sleep 1
done

# 1. Login em HTTP, sem cifra
capturar eth0 http.pcap 'tcp port 3000'
curl -s --max-time 5 -o /dev/null -w 'http: %{http_code}\n' -H 'Content-Type: application/json' \
     -d '{"email":"ana@exemplo.pt","password":"treino-123"}' \
     http://est-juice:3000/rest/user/login
parar

# 2. O mesmo pedido em HTTPS, para um servidor local com certificado de treino
openssl req -x509 -newkey rsa:2048 -nodes -days 1 -subj '/CN=treino.local' \
        -keyout chave.pem -out cert.pem 2>/dev/null
python3 "$PASTA/servidor_https.py" &
PID_SERVIDOR=$!
sleep 1
capturar lo https.pcap 'tcp port 8443'
curl -sk --max-time 5 -o /dev/null -w "https: %{http_code}\n" -H 'Content-Type: application/json' \
     -d '{"email":"ana@exemplo.pt","password":"treino-123"}' \
     --resolve treino.local:8443:127.0.0.1 https://treino.local:8443/
parar
kill "$PID_SERVIDOR"

# 3. Tentativas de ligação a várias portas, para ver o padrão do lado da defesa
capturar eth0 portas.pcap 'tcp and host est-juice'
for p in 21 22 23 25 80 443 3000 3306 8080; do
    curl -s -o /dev/null --max-time 1 "http://est-juice:$p/"
done
parar
ls -l *.pcap | awk '{print $5, $NF}'
