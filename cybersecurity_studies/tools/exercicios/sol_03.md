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
