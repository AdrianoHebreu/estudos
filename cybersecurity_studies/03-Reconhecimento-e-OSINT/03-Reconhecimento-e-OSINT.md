# 03 Reconhecimento e OSINT

O reconhecimento é a primeira fase de qualquer teste: antes de atacar, conhece-se o alvo. Quanto mais souberes sobre os sistemas, os serviços e as tecnologias de uma organização, mais caminhos de ataque encontras e menos barulho fazes. Esta aula mostra a diferença entre reconhecimento passivo e ativo, o que é a informação de fontes abertas (OSINT), que dados públicos existem (DNS, WHOIS, certificados, motores de busca) e como identificar as tecnologias de um servidor, com demonstrações reais contra o laboratório. Do módulo 02 trazes as camadas e os protocolos; o módulo 04 continua, com o Nmap.

**ATENÇÃO:** o reconhecimento passivo sobre informação pública costuma ser legal, mas o reconhecimento ativo (tocar no alvo) e qualquer ação dentro de um teste precisam de autorização e de estar dentro do âmbito (módulo 00). Neste curso, as demonstrações ativas são só contra o laboratório. Se quiseres praticar OSINT passivo, fá-lo sobre um domínio teu ou com permissão expressa.

## Passivo contra ativo

| Tipo | O que é | Deixa rasto no alvo? |
|---|---|---|
| Passivo | Recolher informação pública sem tocar no alvo (OSINT) | Não: o alvo não vê nada |
| Ativo | Interagir com o alvo (pedir páginas, varrer portas) | Sim: aparece nos registos do alvo |

O passivo é silencioso e de baixo risco; faz-se primeiro, para desenhar o terreno. O ativo é mais revelador mas deixa rasto e precisa sempre de autorização. Um bom teste começa no passivo e só depois passa ao ativo, do mais discreto para o mais ruidoso.

## OSINT: as fontes públicas

OSINT (open source intelligence) é a informação que já está disponível ao público e que, junta, desenha a superfície de ataque de uma organização:

| Fonte | O que revela |
|---|---|
| DNS | Servidores, subdomínios, serviços de email (registos A, MX, NS, TXT) |
| WHOIS | Quem registou um domínio e quando, contactos técnicos |
| Certificados (transparência) | Subdomínios que aparecem em certificados TLS públicos |
| Motores de busca | Páginas e ficheiros indexados, por vezes expostos por engano |
| Shodan e censys | Serviços e dispositivos ligados à internet, por país e por tipo |
| Redes sociais e sites | Nomes, cargos, emails, tecnologias usadas |
| Fugas de dados | Credenciais de fugas antigas (importantes para o módulo 09) |

Ferramentas comuns para isto são o whois, o dig, o theHarvester (junta emails e subdomínios), o Shodan e as pesquisas avançadas em motores de busca (os Google dorks, por exemplo filetype:pdf site:exemplo.pt para achar ficheiros de um domínio). Repara que nada disto toca ainda no alvo: é tudo informação que terceiros já publicaram.

## O registo do domínio: do WHOIS ao RDAP

O WHOIS dizia quem registou um domínio. Nos domínios genéricos, como .com, foi substituído pelo RDAP, que devolve JSON por HTTPS. Desde o RGPD, os contactos de pessoas aparecem quase sempre escondidos, mas as datas e os servidores de nomes continuam públicos. Para o example.com, um domínio reservado para exemplos:

    $ curl -s https://rdap.verisign.com/com/v1/domain/example.com
    registration   1995-08-14T04:00:00Z
    expiration     2027-08-13T04:00:00Z
    last changed   2026-08-14T08:01:43Z
    nameservers    ELLIOTT.NS.CLOUDFLARE.COM, HERA.NS.CLOUDFLARE.COM
    registrar      RESERVED-Internet Assigned Numbers Authority

(A resposta real é um JSON longo; estes são os campos úteis.) Para o defensor, a data mais importante é a de expiração: um domínio que expira pode ser registado por outra pessoa, que passa a receber o email da organização. E um domínio criado há três dias, muito parecido com o teu, é provavelmente a preparação de um phishing.

## O DNS como mapa

O DNS é a fonte de reconhecimento mais rica, porque os nomes contam uma história: vpn.exemplo.pt sugere um acesso remoto, mail.exemplo.pt um servidor de email, dev.exemplo.pt um ambiente de testes talvez menos protegido. Descobrir subdomínios (enumeração) alarga a superfície conhecida.

No laboratório, o DNS interno do Docker resolve os nomes dos alvos. A partir da máquina do atacante:

    $ host est-juice
    est-juice has address 172.19.0.2
    $ dig +short est-dvwa A
    172.19.0.4

Cada tipo de registo responde a uma pergunta diferente. Outra vez com o example.com:

    $ nslookup -type=NS example.com
    example.com  nameserver = hera.ns.cloudflare.com
    example.com  nameserver = elliott.ns.cloudflare.com
    $ nslookup -type=TXT example.com
    example.com  text = "v=spf1 -all"

| Registo | O que revela | Neste caso |
|---|---|---|
| A e AAAA | O endereço do servidor | Está atrás da rede da Cloudflare |
| NS | Quem gere o DNS | Cloudflare |
| MX | Quem recebe o email | Um MX vazio: o domínio não recebe email |
| TXT | Regras de email e provas de posse | SPF com -all: ninguém pode enviar email em nome dele |

Os registos TXT merecem atenção dos dois lados. O SPF, o DKIM e o DMARC dizem que servidores podem enviar email em nome do domínio; sem eles, é fácil falsificar o remetente. E as provas de posse que muitos serviços pedem para lá pôr revelam que fornecedores a organização usa.

Numa rede real, usarias o dig contra os servidores de nomes do domínio e ferramentas de enumeração de subdomínios, sempre dentro do âmbito.

## Identificar as tecnologias (fingerprinting)

Saber que software corre num servidor diz-te logo que falhas procurar. O whatweb identifica tecnologias web. Contra o DVWA, no laboratório:

    $ whatweb http://est-dvwa
    http://est-dvwa/ [302 Found] Apache[2.4.71], Cookies[PHPSESSID,security],
      HTTPServer[Debian Linux][Apache/2.4.71 (Debian)], PHP[8.6.0],
      RedirectLocation[login.php], X-Powered-By[PHP/8.6.0]

Numa linha ficas a saber: servidor Apache 2.4.71 em Debian, aplicação em PHP 8.6.0, e que a raiz redireciona para login.php. Contra o Juice Shop, o whatweb mostra outra pilha:

    $ whatweb http://est-juice:3000
    http://est-juice:3000/ [200 OK] HTML5, JQuery[2.2.4], Script[module],
      Title[OWASP Juice Shop], UncommonHeaders[x-recruiting], X-Frame-Options[SAMEORIGIN]

Os próprios cabeçalhos da resposta já dizem muito. Um curl -I pede só os cabeçalhos:

    $ curl -sI http://est-dvwa/login.php
    HTTP/1.1 200 OK
    Server: Apache/2.4.71 (Debian)
    X-Powered-By: PHP/8.6.0
    Set-Cookie: security=impossible; path=/; HttpOnly

O cabeçalho X-Powered-By a anunciar a versão do PHP é um presente para o atacante: com a versão exata, procura falhas conhecidas dessa versão. Por isso, do lado da defesa, esconder ou remover estes cabeçalhos é uma medida simples e útil.

## Ficheiros que o próprio site publica

Dois ficheiros têm lugar marcado e vale sempre a pena lê-los. O robots.txt diz aos motores de busca o que não devem indexar:

    $ curl -s http://est-juice:3000/robots.txt
    User-agent: *
    Disallow: /ftp

O paradoxo é evidente: ao pedir que não olhem para /ftp, a aplicação anuncia que existe. O robots.txt é um pedido de boa educação, não uma proteção. Uma pasta privada protege-se com autenticação.

O security.txt (RFC 9116) é o contrário: existe para ser encontrado. Diz a quem comunicar uma vulnerabilidade:

    $ curl -s http://est-juice:3000/.well-known/security.txt
    Contact: mailto:donotreply@owasp-juice.shop
    Preferred-languages: en, ar, az, bg, ... pl, pt, ro, ...
    Expires: Fri, 31 Dec 2027 09:14:30 GMT

Se geres um site, publica um. Custa cinco minutos e evita que quem encontra uma falha não saiba a quem a dizer.

## Registar o que se encontra

O reconhecimento só vale se ficar escrito. Regista cada facto com a fonte, a data e o que sugere, sem tirar conclusões a mais:

| Facto | Fonte | O que sugere |
|---|---|---|
| Apache 2.4.71 em Debian | Cabeçalho Server de est-dvwa | Procurar falhas dessa versão |
| PHP 8.6.0 | Cabeçalho X-Powered-By | Confirmar se tem suporte |
| Existe /ftp | robots.txt de est-juice | Verificar se exige autenticação |
| jQuery 2.2.4 | whatweb em est-juice | Biblioteca antiga, provavelmente com falhas conhecidas |

**NOTA:** um cabeçalho pode mentir, e as distribuições Linux corrigem falhas sem mudar o número da versão. Uma versão antiga é uma pista a confirmar, não um achado.

## A pegada digital e a sua redução

Tudo isto junto é a pegada digital da organização. O defensor deve conhecê-la tão bem como o atacante: que subdomínios estão expostos, que serviços respondem na internet, que versões se anunciam, que ficheiros foram indexados por engano. Reduzir a pegada, ou seja, tirar da internet o que não precisa de lá estar e calar os cabeçalhos que não precisam de falar, encolhe a superfície antes de qualquer ataque.

## Resumo

| Ideia | Em poucas palavras |
|---|---|
| Reconhecimento | Conhecer o alvo antes de atacar |
| Passivo vs ativo | Sem tocar no alvo vs a interagir e a deixar rasto |
| OSINT | Informação pública: DNS, WHOIS, certificados, motores de busca, Shodan |
| DNS | Os nomes revelam servidores e serviços |
| RDAP | Datas, entidade registadora e servidores de nomes do domínio |
| robots.txt e security.txt | O que o site pede para não indexar, e a quem comunicar falhas |
| Fingerprinting | Identificar servidor, linguagem e versões (whatweb, cabeçalhos) |
| Reduzir a pegada | Tirar o que não precisa de estar exposto, calar versões |

## Erros comuns

| Erro | Porquê é grave | Como evitar |
|---|---|---|
| Saltar o passivo e ir logo ao ativo | Mais barulho e menos contexto | Começa pelo OSINT, depois o ativo |
| Fazer recon ativo fora do âmbito | Pode ser crime (módulo 00) | Só o laboratório ou alvos autorizados |
| Anunciar versões nos cabeçalhos | Entrega ao atacante o exploit certo | Remove ou minimiza X-Powered-By e Server |
| Deixar subdomínios de teste expostos | Ambientes de dev são menos protegidos | Inventaria e fecha o que não precisa |
| Ignorar fugas de dados antigas | Credenciais velhas ainda funcionam | Monitoriza fugas, força mudança de passwords |

## Exercícios

**PRATICAR:** faz os exercícios 9 a 12 no módulo 17 e confere as soluções no módulo 19.

## Fontes oficiais

- [OWASP WSTG, recolha de informação](https://owasp.org/www-project-web-security-testing-guide/stable/4-Web_Application_Security_Testing/01-Information_Gathering/)
- [Documentação do whatweb](https://github.com/urbanadventurer/WhatWeb)
- [RFC 9116, security.txt](https://www.rfc-editor.org/rfc/rfc9116)
- [ICANN, RDAP](https://www.icann.org/rdap)
- [Shodan](https://www.shodan.io/)
- [theHarvester](https://github.com/laramies/theHarvester)
