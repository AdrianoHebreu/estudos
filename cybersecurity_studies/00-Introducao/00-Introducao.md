# 00 Introdução, ética, lei e laboratório

Este curso ensina a encontrar e a demonstrar vulnerabilidades em sistemas informáticos, com as ferramentas que os profissionais de testes de intrusão (pentest) usam todos os dias, e a corrigir e detetar o que se encontra. Antes de qualquer ferramenta, esta aula trata do que te mantém do lado certo da lei: o que é a cibersegurança, porque a autorização por escrito vem sempre primeiro, o que diz a lei portuguesa e europeia, como se define o âmbito de um teste, que metodologias existem e, no fim, como montar o laboratório isolado onde vais praticar tudo o resto em segurança.

**ATENÇÃO:** usar estas ferramentas contra sistemas que não são teus, ou sem autorização escrita de quem os pode autorizar, é crime em Portugal, mesmo que não causes danos e mesmo que seja "só para ver". Este curso só te manda apontar as ferramentas para o teu próprio laboratório, para alvos propositadamente vulneráveis ou para sistemas com uma autorização formal. Se levares uma técnica deste curso para fora disso, a responsabilidade é tua.

## O que é a cibersegurança

A cibersegurança protege três propriedades da informação, a tríade CIA: confidencialidade (só quem deve é que lê), integridade (os dados não são alterados sem autorização) e disponibilidade (o sistema responde quando é preciso). Um ataque viola uma destas três; uma defesa protege-as.

O trabalho divide-se em dois lados que se completam:

| Lado | O que faz | Exemplos de função |
|---|---|---|
| Ofensivo (red team) | Simula o atacante: procura e explora falhas para as provar antes do inimigo | Pentester, red teamer, investigador de vulnerabilidades |
| Defensivo (blue team) | Protege, deteta e responde: endurece sistemas, lê registos, trata incidentes | Analista de SOC, engenheiro de segurança, resposta a incidentes |
| Roxo (purple team) | Junta os dois: o ataque melhora a deteção e a deteção guia o ataque | Exercícios conjuntos de ataque e deteção |

Este curso tem um peso maior no lado ofensivo (o pentest e as suas ferramentas), mas cada vulnerabilidade que exploras vem sempre com a correção e com a forma de a detetar, porque encontrar sem saber corrigir não serve a ninguém.

## Porque a lei e a ética vêm primeiro

A única diferença entre um pentester e um criminoso informático é a autorização. As ferramentas são as mesmas, os comandos são os mesmos, as falhas são as mesmas. O que separa os dois é um documento assinado antes de começar, que diz o que podes tocar e o que não podes. Sem esse documento, um varrimento de portas já pode ser um crime.

Por isso a regra de ouro do curso é simples: nunca apontes uma ferramenta a um sistema sem teres, por escrito, a autorização de quem é dono desse sistema ou de quem o pode autorizar. "Parecia que estava à minha espera", "só queria ajudar" e "não cheguei a fazer nada" não são defesas.

## A lei portuguesa e europeia

Em Portugal, a Lei n.º 109/2009, de 15 de setembro (a Lei do Cibercrime), define os crimes informáticos. Vários acontecem só por tentar, sem causar dano nem lucro:

| Artigo | Crime | O que basta para o cometer |
|---|---|---|
| Artigo 6 | Acesso ilegítimo | Aceder a um sistema sem autorização; a tentativa também é punível |
| Artigo 7 | Interceção ilegítima | Capturar comunicações que não te são dirigidas (por exemplo, tráfego numa rede que não é tua) |
| Artigo 5 | Sabotagem informática | Impedir, interromper ou perturbar gravemente o funcionamento de um sistema |
| Artigo 4 | Dano relativo a dados ou programas | Apagar, alterar ou tornar inutilizáveis dados ou programas alheios |
| Artigo 3 | Falsidade informática | Introduzir ou alterar dados para que passem por autênticos |
| Artigo 8 | Reprodução ilegítima de programa protegido | Copiar software protegido sem autorização |

Repara no artigo 6 e no artigo 7: o acesso não autorizado e a captura de tráfego alheio são crime por si só. Se um varrimento agressivo derrubar ou perturbar gravemente um serviço, entra em jogo o artigo 5. Os artigos 4 a 7 também punem quem, ilegitimamente, produz ou distribui programas destinados a esses atos. A autorização do proprietário é o que torna estes atos legítimos.

Desde 2026 há ainda o artigo 8.º-A, aditado pelo Decreto-Lei n.º 125/2025: o acesso e a interceção não são puníveis quando alguém procura vulnerabilidades por interesse público. As condições são cumulativas e apertadas:

| Condição | O que exige |
|---|---|
| Intenção | Só identificar vulnerabilidades que não criaste, para contribuir para a segurança |
| Sem lucro | Não procurar vantagem económica, além do salário da tua profissão |
| Comunicar logo | Ao proprietário do sistema e à autoridade nacional de cibersegurança |
| Proporcionalidade | Só o necessário: sem interromper o serviço nem apagar ou copiar dados |
| Dados pessoais | Não violar dados pessoais protegidos |
| Práticas proibidas | DoS, engenharia social, phishing, furto de passwords, software malicioso, alterar dados |

**ATENÇÃO:** o artigo 8.º-A não é uma licença para testar o que te apetecer. Basta falhar uma condição para perderes a proteção. A regra do curso não muda: autorização escrita primeiro. Isto é um resumo de estudo, não aconselhamento jurídico; num caso real, fala com um advogado.

A estes juntam-se o Regulamento Geral sobre a Proteção de Dados (RGPD, o Regulamento (UE) 2016/679), que protege os dados pessoais que possas encontrar num teste, e o regime jurídico da cibersegurança, aprovado pelo Decreto-Lei n.º 125/2025, de 4 de dezembro, que transpôs a diretiva NIS2 (Diretiva (UE) 2022/2555) e está em vigor desde abril de 2026. O regime anterior era o da Lei n.º 46/2018. A autoridade nacional é o Centro Nacional de Cibersegurança (CNCS). Num teste real, tocar em dados pessoais exige cuidado redobrado: regista o mínimo, protege o que recolhes e apaga-o no fim.

## A autorização e o âmbito

Um teste de intrusão legítimo começa com um contrato e um documento de âmbito (as regras de empenhamento, em inglês rules of engagement). Antes de correr o primeiro comando, tens de ter por escrito:

| Elemento | O que define |
|---|---|
| Âmbito | Que endereços IP, domínios e aplicações podes testar, e quais estão de fora |
| Autorização | Quem autoriza, com poder para o fazer, e a assinatura e a data |
| Janela | Em que dias e horas podes testar |
| Limites | O que não podes fazer: ataques de negação de serviço, engenharia social, tocar em dados reais |
| Contactos | A quem ligas se algo correr mal ou se encontrares um sistema já comprometido |
| Tratamento de dados | O que fazes com os dados que encontras e como os apagas no fim |

Esse documento é também a tua proteção: é o "cartão para sair da prisão" (get out of jail card) que prova que agiste com autorização. O módulo 14 mostra a folha de registo que preenches antes de cada sessão.

Fora de um contrato, há dois caminhos legítimos para testar sistemas de terceiros: os programas de divulgação responsável e as plataformas de recompensa por falhas (bug bounty), em que a empresa publica um âmbito e autoriza, à partida, testes dentro desse âmbito. Mesmo aí, lês as regras do programa antes e não sais do que ele permite.

## Tipos de teste e de conhecimento

Nem todos os trabalhos de segurança ofensiva são iguais:

| Trabalho | Objetivo |
|---|---|
| Avaliação de vulnerabilidades | Listar o maior número de falhas, em largura, geralmente com scanners (módulo 11) |
| Teste de intrusão (pentest) | Provar o impacto, explorando falhas escolhidas até onde o âmbito deixa |
| Red team | Simular um adversário real contra toda a organização, incluindo deteção e resposta, com objetivos concretos |

E conforme a informação que recebes à partida:

| Modo | O que sabes do alvo |
|---|---|
| Caixa preta | Nada: começas como um atacante externo sem informação |
| Caixa cinzenta | Alguma: por exemplo, uma conta de utilizador normal |
| Caixa branca | Tudo: código-fonte, arquitetura e credenciais, para a análise mais completa |

## Metodologias e normas

Não se testa ao acaso. Há metodologias que dão uma ordem e garantem que não se esquece nada:

| Referência | Para que serve |
|---|---|
| PTES (Penetration Testing Execution Standard) | As sete fases de um pentest, do pré-contrato ao relatório |
| NIST SP 800-115 | Guia técnico de testes de segurança, uma referência oficial dos EUA |
| OWASP Web Security Testing Guide (WSTG) | O catálogo de testes a aplicações web (base dos módulos 06 a 08) |
| OSSTMM | Manual de metodologia de testes de segurança |
| MITRE ATT&CK | Catálogo de táticas e técnicas de atacantes reais, usado por ataque e por defesa |
| Cyber Kill Chain (Lockheed Martin) | As fases de um ataque, do reconhecimento à ação sobre o objetivo |

As fases que vais seguir no curso, e que o PTES e a Kill Chain descrevem, são: reconhecimento (módulos 03 a 05), varrimento e enumeração (04 e 11), exploração (06 a 10), pós-exploração e escalada (13), e relatório (14). A defesa (15) acompanha todas.

## O laboratório isolado

Para praticar sem cometer crimes, precisas de alvos que foram feitos para ser atacados, numa rede sem saída para o mundo. Vais montá-lo com o Docker: uma rede interna chamada est-lab, sem rota para a internet, com dois alvos vulneráveis, a base de dados de um deles e uma máquina de atacante com as ferramentas do curso. Todos os nomes começam por est-, para não se confundirem com outros contentores teus.

| Contentor | O que é |
|---|---|
| est-juice | OWASP Juice Shop, uma aplicação web moderna cheia de falhas propositadas |
| est-dvwa | DVWA (Damn Vulnerable Web Application), com falhas clássicas e níveis de dificuldade |
| est-dvwa-db | A base de dados MariaDB de que o DVWA precisa |
| est-atacante | Kali Linux com nmap, tshark, ZAP, sqlmap, nikto, hydra, Metasploit e outras ferramentas |

Os ficheiros estão em `00-Introducao/laboratorio/`. O `docker-compose.yml` descreve a rede e os quatro contentores, e `atacante/Dockerfile` constrói a máquina do atacante. A rede tem `internal: true`, por isso, depois de montada, nada lá dentro fala com a internet: o tráfego de ataque fica todo entre os contentores.

Preparar as imagens, uma só vez e com internet (a construção do atacante demora, porque instala muitas ferramentas):

    cd 00-Introducao/laboratorio
    docker compose -p est-lab pull est-juice est-dvwa est-dvwa-db
    docker compose -p est-lab build est-atacante

Ligar o laboratório e entrar na máquina do atacante:

    docker compose -p est-lab up -d
    docker exec -it est-atacante bash

A partir da máquina do atacante, os alvos alcançam-se pelo nome: `est-juice` (porta 3000) e `est-dvwa` (porta 80). Um primeiro teste de que está tudo a comunicar, sem atacar nada, é pedir a página inicial do Juice Shop:

    curl -s -o /dev/null -w "%{http_code}\n" http://est-juice:3000

Uma resposta `200` confirma que a máquina do atacante vê o alvo. Se vier `000`, espera: depois de ligar o laboratório, os alvos demoram cerca de 20 segundos a ficar prontos. Até lá, a página de login do DVWA mostra um erro fatal, porque a base de dados ainda está a arrancar. As saídas dos módulos 04 e 05 e a análise passiva do 07 vêm deste laboratório. No resto, a partir do módulo 06, as aulas usam sobretudo programas pequenos e dados fictícios que corres na tua máquina, para ver a falha, a correção e a deteção sem atacar os alvos.

**ATENÇÃO:** não publiques as portas dos alvos para a tua máquina nem para a rede local (nada de `ports:` no `docker-compose.yml`). Os alvos são propositadamente inseguros; se ficarem acessíveis fora da rede interna, qualquer pessoa na tua rede os pode alcançar. Mantém-nos dentro de est-lab.

Desligar e apagar tudo no fim de cada sessão de estudo:

    docker compose -p est-lab down -v

Isto para e remove os contentores, a rede e os dados do DVWA; as imagens ficam, para a próxima vez ser rápida (no fim do curso, apaga-as com docker image rm). A regra de higiene do curso é deixar a máquina como a encontraste: nada de contentores nem redes est- a correr quando acabas.

## As ferramentas do curso

| Ferramenta | Para que serve | Módulo |
|---|---|---|
| Nmap | Descobrir máquinas, portas e serviços | 04 |
| Wireshark e tcpdump | Capturar e ler tráfego de rede | 05 |
| whatweb e Nikto | Identificar e varrer servidores web | 06 e 11 |
| OWASP ZAP e Burp Suite | Intercetar e manipular pedidos web | 07 |
| sqlmap | Explorar injeção de SQL | 08 |
| Hydra, John the Ripper e Hashcat | Avaliar a robustez de passwords (o que põem à prova e como te defendes) | 09 |
| Metasploit | Explorar vulnerabilidades conhecidas (termos, relatórios e deteção) | 10 |
| Nuclei, OpenVAS e Nikto | Varrer vulnerabilidades em escala | 11 |
| Trivy, Semgrep e Gitleaks | Analisar código, segredos e contentores | 12 |

## Como está organizado o curso

| Bloco | Módulos | Tema |
|---|---|---|
| Base | 00 | Ética, lei e laboratório |
| Fundamentos | 01 e 02 | Conceitos, criptografia, redes e protocolos |
| Reconhecimento | 03 a 05 | OSINT, Nmap, análise de tráfego |
| Ataque a aplicações | 06 a 08 | OWASP, proxies de interceção, injeção de SQL |
| Exploração e deteção | 09 e 10 | Passwords e Metasploit, vistos pelo lado da defesa |
| Vulnerabilidades e código | 11 e 12 | Scanners, código e contentores |
| Pós-exploração e relatório | 13 e 14 | Escalada de privilégios, CVSS, relatório |
| Defesa | 15 | Endurecimento, deteção e resposta |
| Prática | 16 a 19 | Projeto final, exercícios, consulta rápida e soluções |

## Resumo

| Ideia | Em poucas palavras |
|---|---|
| Tríade CIA | Confidencialidade, integridade, disponibilidade |
| Regra de ouro | Nunca testar sem autorização escrita de quem pode autorizar |
| Lei do Cibercrime | O acesso e a interceção não autorizados são crime por si só (artigos 6 e 7) |
| Âmbito | O documento que diz o que podes tocar, quando e como |
| Laboratório | Rede Docker interna est-lab, alvos vulneráveis, máquina de atacante |
| Higiene | Apagar tudo no fim: docker compose down -v |

## Erros comuns

| Erro | Porquê é grave | Como evitar |
|---|---|---|
| Testar "só para ver" um site que não é teu | É crime, mesmo sem dano (artigo 6) | Só o laboratório ou alvos com autorização escrita |
| Começar sem o âmbito definido | Sais do que foi autorizado sem dar conta | Lê e guarda o âmbito antes do primeiro comando |
| Publicar as portas dos alvos vulneráveis | Qualquer pessoa na rede os alcança | Mantém os alvos na rede interna est-lab |
| Guardar dados pessoais encontrados | Viola o RGPD | Recolhe o mínimo, protege e apaga no fim |
| Deixar o laboratório a correr | Consome recursos e fica exposto | docker compose down -v no fim de cada sessão |

## Exercícios

**PRATICAR:** monta o laboratório, confirma que a máquina do atacante recebe resposta dos dois alvos e apaga tudo no fim. Os exercícios numerados começam no módulo 01.

## Fontes oficiais

- [Lei n.º 109/2009 (Lei do Cibercrime)](https://www.pgdlisboa.pt/leis/lei_mostra_articulado.php?nid=1137&tabela=leis)
- [Centro Nacional de Cibersegurança (CNCS)](https://www.cncs.gov.pt/)
- [OWASP Top 10](https://owasp.org/Top10/2025/)
- [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)
- [OWASP Juice Shop](https://owasp.org/www-project-juice-shop/)
- [Decreto-Lei n.º 125/2025, resumo da ECIJA](https://www.ecija.com/adcecija/novo-regime-juridico-da-ciberseguranca-entrou-em-vigor-em-portugal/)
- [DVWA (Damn Vulnerable Web Application)](https://github.com/digininja/DVWA)
- [NIST SP 800-115](https://csrc.nist.gov/pubs/sp/800/115/final)
- [MITRE ATT&CK](https://attack.mitre.org/)
