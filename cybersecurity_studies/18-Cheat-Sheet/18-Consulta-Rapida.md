# 18 Consulta rápida

Esta aula junta, em tabelas, o essencial do curso para rever e consultar enquanto trabalhas no laboratório. As explicações estão nas aulas indicadas. Antes de tudo, a regra que não se quebra: só testas o que é teu ou o que tens autorização escrita para testar.

## Antes de começar (módulos 00 e 14)

| Verificação | Pergunta |
|---|---|
| Autorização | Tenho o âmbito assinado por quem pode autorizar? |
| Âmbito | Que IP, domínios e aplicações posso tocar, e quais estão de fora? |
| Janela | Em que dias e horas posso testar? |
| Limites | O que não posso fazer (DoS, engenharia social, dados reais)? |
| Contactos | A quem ligo se algo correr mal? |
| Dados | Como protejo e apago o que encontrar? |

## O laboratório (módulo 00)

| Ação | Comando |
|---|---|
| Preparar imagens | docker compose -p est-lab pull est-juice est-dvwa est-dvwa-db |
| Construir o atacante | docker compose -p est-lab build est-atacante |
| Ligar | docker compose -p est-lab up -d |
| Entrar no atacante | docker exec -it est-atacante bash |
| Apagar tudo | docker compose -p est-lab down -v |

Alvos a partir de est-atacante: est-juice (porta 3000) e est-dvwa (porta 80).

## Portas e serviços comuns (módulo 02)

| Porta | Serviço |
|---|---|
| 21 | FTP |
| 22 | SSH |
| 23 | Telnet |
| 25 | SMTP (email) |
| 53 | DNS |
| 80 | HTTP |
| 443 | HTTPS |
| 445 | SMB |
| 3306 | MySQL |
| 3389 | RDP |

## Nmap (módulo 04)

| Objetivo | Comando |
|---|---|
| Descobrir máquinas na rede | nmap -sn 10.0.0.0/24 |
| Varrimento rápido das portas comuns | nmap est-dvwa |
| Todas as portas TCP | nmap -p- est-dvwa |
| Serviços e versões | nmap -sV est-dvwa |
| Com scripts por omissão | nmap -sC -sV est-dvwa |

## OWASP Top 10 (2025) (módulo 06)

| Código | Categoria |
|---|---|
| A01 | Quebra do controlo de acessos (inclui SSRF) |
| A02 | Configuração de segurança errada |
| A03 | Falhas na cadeia de fornecimento de software |
| A04 | Falhas criptográficas |
| A05 | Injeção |
| A06 | Desenho inseguro |
| A07 | Falhas de autenticação |
| A08 | Falhas de integridade de software ou dados |
| A09 | Falhas de registo e alerta de segurança |
| A10 | Tratamento errado de condições excecionais |

## Ferramentas por tarefa

| Tarefa | Ferramenta | Módulo |
|---|---|---|
| Descobrir máquinas, portas e serviços | Nmap | 04 |
| Capturar e ler tráfego | Wireshark, tshark, tcpdump | 05 |
| Identificar um servidor web | whatweb | 06 |
| Intercetar e alterar pedidos | OWASP ZAP, Burp Suite | 07 |
| Explorar injeção de SQL | sqlmap | 08 |
| Avaliar a robustez de passwords em linha | Hydra | 09 |
| Avaliar verificadores de passwords fora de linha | John the Ripper, Hashcat | 09 |
| Explorar uma vulnerabilidade conhecida | Metasploit | 10 |
| Varrer servidores e aplicações web | Nikto, Nuclei | 11 |
| Gerir varrimentos de uma rede | Greenbone/OpenVAS | 11 |
| Procurar padrões perigosos no código | Semgrep | 12 |
| Procurar segredos no código | Gitleaks | 12 |
| Analisar dependências e imagens | Trivy | 12 |

## Guardar passwords (módulo 09)

| Função | Quando usar | Ponto de partida |
|---|---|---|
| Argon2id | Primeira escolha | 19 MiB, 2 iterações, paralelismo 1 |
| scrypt | Sem Argon2id disponível | N = 2^17, r = 8, p = 1 |
| bcrypt | Sistemas antigos | Atenção ao limite de 72 bytes |

## Estado de um alerta (módulo 11)

| Estado | Quando usar |
|---|---|
| Por verificar | Ainda ninguém o reviu |
| Inconclusivo | A evidência é insuficiente ou ambígua |
| Confirmado | A evidência sustenta a condição no ativo |
| Falso positivo | Uma fonte fiável contradiz o alerta |
| Corrigido | Uma verificação depois da mudança mostra que desapareceu |
| Risco aceite | A falha existe e foi aceite, com prazo e responsável |

## Eventos do Windows (módulos 10, 13 e 15)

| Evento | O que regista |
|---|---|
| 4624 | Início de sessão bem-sucedido |
| 4625 | Início de sessão falhado |
| 4672 | Privilégios especiais numa sessão nova |
| 4728 e 4729 | Membro adicionado ou removido de um grupo global de segurança |
| 5140 | Acesso a uma partilha de rede |

## Responder a um incidente (módulo 15)

| Etapa | O essencial |
|---|---|
| Triagem | Âmbito, impacto possível e qualidade dos dados |
| Contenção | Medida autorizada que limita o dano |
| Erradicação | Tratar a causa confirmada |
| Recuperação | Serviço, telemetria e acessos validados |
| Revisão | Lições, alterações e responsáveis |

## Gravidade CVSS (módulo 14)

| Pontuação | Gravidade |
|---|---|
| 0,0 | Nenhuma |
| 0,1 a 3,9 | Baixa |
| 4,0 a 6,9 | Média |
| 7,0 a 8,9 | Alta |
| 9,0 a 10,0 | Crítica |

## Fontes oficiais

- [OWASP Top 10](https://owasp.org/Top10/2025/)
- [Documentação do Nmap](https://nmap.org/book/man.html)
- [Calculadora CVSS (FIRST)](https://www.first.org/cvss/calculator/4.0)
