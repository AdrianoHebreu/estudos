# Guia de escrita das aulas — Mini-Curso de Cibersegurança

Lê este ficheiro inteiro antes de escrever qualquer aula. Define as regras de segurança, as fronteiras de cada módulo, a estrutura das aulas e os limites do gerador.

## O curso

Curso de cibersegurança em português europeu (forma «tu», nunca «você»), para quem já sabe o básico de informática e de redes e quer aprender testes de intrusão (pentest) e gestão de vulnerabilidades. Peso maior no lado ofensivo, mas cada vulnerabilidade explorada vem sempre com a correção e com a forma de a detetar. Cada módulo tem a aula em Markdown; o Word e o PowerPoint são gerados por `tools/build_course_artifacts.py`.

## Regras de segurança (as mais importantes)

Estas regras não se quebram, em nenhuma aula, exemplo ou exercício:

1. Todas as ferramentas apontam apenas para o laboratório do módulo 00 (os contentores `est-juice` e `est-dvwa`, na rede interna `est-lab`) ou para a própria máquina de quem estuda. Nunca para um endereço, domínio ou sistema real que não seja um alvo propositadamente vulnerável do laboratório.
2. As saídas das ferramentas mostradas nas aulas vêm de execuções reais nesse laboratório, feitas a partir do contentor `est-atacante` (`docker exec -it est-atacante bash`). Encurta as saídas longas, mas não inventes.
3. Nunca escrevas conteúdo sobre fugir a antivírus ou a EDR, criar ou ofuscar malware, ransomware, ataques de negação de serviço (DoS/DDoS), ataques a infraestruturas reais, nem técnicas para atacar terceiros sem autorização. Se um tema pedir isso, trata-o do ponto de vista da defesa e da deteção, não do abuso.
4. Não uses dados pessoais reais. Os alvos do laboratório já trazem dados fictícios; usa esses.
5. Repete, quando fizer sentido, que tudo isto só é legítimo com autorização escrita e dentro do âmbito (módulo 00). A primeira aula de cada bloco deve lembrar o laboratório.

## O laboratório

Montado no módulo 00 (`00-Introducao/laboratorio/`): rede Docker interna `est-lab` (sem internet), com `est-juice` (OWASP Juice Shop, porta 3000), `est-dvwa` (DVWA, porta 80, com a base de dados `est-dvwa-db`) e `est-atacante` (Kali com as ferramentas). A partir de `est-atacante`, os alvos alcançam-se pelo nome (`est-juice:3000`, `est-dvwa:80`). Comandos no módulo 00. Quem executa ferramentas fá-lo neste laboratório e apaga tudo no fim (`docker compose -p est-lab down -v`). Nunca matar processos por nome nem mexer noutros contentores do utilizador; nada de `docker prune`.

## Módulos e fronteiras

Exercícios: o módulo NN (01 a 15) tem 4 exercícios, numerados 4·NN−3 a 4·NN (01 = 1 a 4, ..., 15 = 57 a 60). O módulo 16 (projeto final) não tem bloco de exercícios.

- 01 Fundamentos: tríade CIA, tipos de ameaças e de atacantes, superfície de ataque, vulnerabilidade/exploração/carga, criptografia aplicada (hash vs cifra, simétrica vs assimétrica, TLS, assinaturas), autenticação e autorização. Ferramenta leve: openssl para demonstrar hash e cifra.
- 02 Redes e protocolos: modelo TCP/IP, endereços e portas, TCP vs UDP, o three-way handshake, ARP, DNS, HTTP/HTTPS, para que serve cada um na ótica de segurança. Mostra captura simples com tcpdump no laboratório.
- 03 Reconhecimento e OSINT: passivo vs ativo, informação pública (DNS, WHOIS, certificados, motores de busca), enumeração de subdomínios, pegada digital. Só fontes públicas ou o laboratório; nada de alvos reais de terceiros.
- 04 Nmap: descoberta de máquinas, varrimento de portas (tipos de scan), deteção de serviços e versões, scripts NSE básicos. Tudo contra `est-juice` e `est-dvwa`. Saídas reais do Nmap.
- 05 Wireshark e tráfego: capturar com tcpdump/tshark, ler no Wireshark, seguir fluxos, ver credenciais em texto claro vs cifrado. Captura feita dentro do laboratório.
- 06 Segurança web e OWASP Top 10: as dez categorias da edição de 2025, cada uma explicada e, quando possível, mostrada no Juice Shop ou DVWA. Mapeia para o WSTG.
- 07 Proxies de interceção: OWASP ZAP e Burp Suite (Community), configurar o proxy, intercetar e alterar pedidos, repetir, varrer com o ZAP. Contra o laboratório.
- 08 Injeção de SQL e sqlmap: o que é a injeção, à mão no DVWA, depois automatizada com sqlmap; sempre a correção (consultas parametrizadas) e a deteção.
- 09 Passwords, hashing e cracking: como se guardam passwords (hash com sal, bcrypt/argon2), ataques (dicionário, força bruta), Hydra contra um serviço do laboratório, John/Hashcat contra hashes de exemplo. Usa as wordlists do Kali.
- 10 Metasploit: estrutura (módulos, payloads), procurar e usar um exploit contra um alvo do laboratório, a sessão resultante. Só o laboratório.
- 11 Scanners de vulnerabilidades: Nikto, Nuclei e OpenVAS/Greenbone; o que um scanner vê e não vê, falsos positivos, como ler o resultado. Contra o laboratório.
- 12 Segurança de código e contentores: SAST vs DAST vs SCA; Semgrep (código), Gitleaks (segredos), Trivy (dependências e imagens Docker). Mostra num projeto de exemplo pequeno.
- 13 Pós-exploração e escalada de privilégios: o que se faz depois de entrar (enumeração local, persistência em termos conceptuais, pivoting), escalada no laboratório (por exemplo, com linpeas ou falhas do DVWA). Sem técnicas de evasão.
- 14 Relatório, CVSS e gestão: estrutura de um relatório de pentest, pontuação CVSS, classificação de risco, divulgação responsável, a folha de registo de autorização, o ciclo de gestão de vulnerabilidades.
- 15 Defesa, deteção e resposta: endurecimento (hardening), princípio do menor privilégio, registos e SIEM, deteção (IDS, MITRE ATT&CK), resposta a incidentes, como cada ataque do curso se deteta e se evita.

## Estrutura de cada aula

- 150 a 230 linhas. Começa com um parágrafo que diz o que a aula cobre e de que módulos anteriores depende, e logo um lembrete do laboratório e da autorização quando a aula usa ferramentas de ataque.
- Secções com `##`, código em blocos indentados com 4 espaços (nunca crases triplas).
- Termina com `## Resumo` (tabela), `## Erros comuns` (tabela), `## Exercícios` (só a linha PRATICAR a remeter para o módulo 17) e `## Fontes oficiais` (links verificados, sempre no formato `[nome](url)`: o gerador ignora URLs em texto simples).
- Callouts: `**DICA:**`, `**ATENÇÃO:**`, `**NOTA:**`, `**PRATICAR:**`.
- Pelo menos uma saída real de ferramenta por aula técnica, obtida no laboratório.

## Casos reais (sugestões por módulo)

Factos verificados por fonte oficial ou Wikipédia, sempre com a lição de defesa, sem passo a passo de ataque a vítimas:

- 06 e 08: a falha e a correção de uma injeção de SQL conhecida (explica o padrão, não uma vítima concreta).
- 10: EternalBlue / MS17-010 e o WannaCry (2017) como exemplo do custo de não aplicar correções.
- 09: a importância do sal e de funções lentas (casos de fugas de bases de dados de passwords mal guardadas).
- 11 e 12: Log4Shell (CVE-2021-44228, 2021) como exemplo de vulnerabilidade numa dependência.
- 13 e 15: a cadeia de um ataque real descrita ao alto nível (reconhecimento, acesso, escalada), com o foco na deteção.

Não copies texto de livros ou artigos com direitos de autor; explica por palavras tuas. Uma citação curta (menos de 25 palavras) só de uma página que abriste, com a fonte.

## Limites do gerador

- Sem `|` dentro de células de tabela; sem crases triplas; sem itálico em títulos nem dentro de negrito; sem código (crases) dentro de negrito.
- URLs com parênteses escritos `%28` e `%29`, e `*` como `%2A` (o gerador corta o link no primeiro `)`).
- Verifica os limites com `python tools/apoio/lint.py cybersecurity_studies` a partir de `C:\temp\Sites\studies` (tem de dar «problemas: 0»).

## Blocos de exercícios

Cada módulo NN (01 a 15) tem `tools/exercicios/ex_NN.md` e `sol_NN.md`. Formato de cada exercício:

    ### Exercício N · Título

    **Nível:** Iniciante (ou Intermédio, ou Avançado)

    Enunciado, a resolver sempre no laboratório.

E na solução, `### Exercício N`, a resposta (comandos e saída real do laboratório) e uma linha `**Critérios:**` com o que tem de estar certo, incluindo ter registado o âmbito/autorização quando aplicável. A numeração de ex_NN e sol_NN tem de coincidir. `python tools/montar_exercicios.py` monta os módulos 17 e 19.

## Relatório final de cada agente (até 30 linhas)

As linhas de cada aula; as ferramentas executadas e o que cada saída mostra; os factos e casos reais com a fonte; o que não conseguiste executar ou confirmar; quantos links verificaste; e as decisões que o coordenador deve rever.
