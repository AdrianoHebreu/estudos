# Estado do projeto: Mini-Curso de Cibersegurança

Ler este ficheiro e `tools/BRIEFING-AULAS.md` antes de continuar.

| Módulos | Estado |
|---|---|
| 00 a 08 e exercícios 1 a 32 | Completos |
| 09 a 16 e exercícios 33 a 60 | Completos, escritos com outro modelo de IA e revistos em 31 de dezembro de 2026 |
| 17 e 19 | Montados por tools/montar_exercicios.py |
| 18 Consulta rápida | Revisto com o conteúdo final |

## Decisões

- O autor pediu dois módulos de cada vez e um só commit e push no fim, sem Co-Authored-By.
- Ataques não se executam nas aulas a partir da 06: explica-se a falha, a correção e a deteção. O sqlmap (08) vem da documentação.
- Lei: Lei n.º 109/2009 com o artigo 8.º-A (Decreto-Lei n.º 125/2025, que transpôs a NIS2). OWASP Top 10 na edição de 2025.
- Links das fontes sempre em formato Markdown; os outros o gerador ignora.

## Laboratório

- `docker compose -p est-lab -f 00-Introducao/laboratorio/docker-compose.yml up -d`, esperar cerca de 20 segundos, e `down -v` no fim.
- O DVWA precisa de est-dvwa-db. A imagem est-atacante:curso (6,78 GB) fica no disco até ao fim do curso.
- No Git Bash, usar `MSYS_NO_PATHCONV=1` com docker cp e docker exec.

## Revisão dos módulos 09 a 16

- Todos os programas de exemplo foram executados e as saídas coincidem com as aulas. Semgrep, Gitleaks e Trivy do módulo 12 foram repetidos com o mesmo resultado; a contagem de pacotes da imagem não foi repetida.
- As aulas 09 a 11 não executam Hydra, John, Hashcat, Metasploit, Nikto, Nuclei nem Greenbone.
- As fichas .md em exemplos/ (14, 15 e 16) são modelos para o aluno. O gerador ignora-as porque só lê o .md ao nível do módulo.
- ftc.gov, cisa.gov e o blogue da Microsoft bloqueiam o curl. Os links da FTC foram confirmados na Wayback Machine.

## Por fazer

- Revisão por um profissional de segurança e, no módulo 00 e no 14, por um jurista.
