# Máquina do atacante do laboratório, com as ferramentas usadas no curso.
# Baseada no Kali Linux. Construir uma vez com internet; depois corre na rede
# interna est-lab, sem acesso ao exterior.
FROM kalilinux/kali-last-release:latest

ENV DEBIAN_FRONTEND=noninteractive

# Ferramentas do curso. Instala-se tudo na construção, para a máquina do
# atacante funcionar depois sem internet.
RUN apt-get update && apt-get install -y --no-install-recommends \
        nmap \
        nikto \
        sqlmap \
        hydra \
        whatweb \
        dnsutils \
        iputils-ping \
        netcat-traditional \
        curl \
        wget \
        git \
        python3 \
        python3-pip \
        wordlists \
        seclists \
        metasploit-framework \
    && rm -rf /var/lib/apt/lists/*

# Captura de tráfego (05), proxy web (07), cracking (09) e scanner (11).
RUN apt-get update && apt-get install -y --no-install-recommends \
        tcpdump \
        tshark \
        zaproxy \
        john \
        hashcat \
        pocl-opencl-icd \
        nuclei \
    && rm -rf /var/lib/apt/lists/*

# Os modelos do Nuclei descarregam-se agora, porque depois não há internet.
RUN nuclei -update-templates

WORKDIR /root
CMD ["sleep", "infinity"]
