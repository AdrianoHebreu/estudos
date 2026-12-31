"""Monta os módulos 17 (exercícios) e 19 (soluções) a partir dos blocos em tools/exercicios.

Cada módulo NN (01 a 15) tem tools/exercicios/ex_NN.md e sol_NN.md. Correr a partir da pasta do curso:

    python tools/montar_exercicios.py
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BLOCOS = ROOT / "tools" / "exercicios"

MODULOS = [
    ("01", "Fundamentos de cibersegurança"),
    ("02", "Redes e protocolos para segurança"),
    ("03", "Reconhecimento e OSINT"),
    ("04", "Nmap e descoberta de serviços"),
    ("05", "Wireshark e análise de tráfego"),
    ("06", "Segurança web e OWASP Top 10"),
    ("07", "Proxies de interceção: Burp Suite e OWASP ZAP"),
    ("08", "Injeção de SQL e sqlmap"),
    ("09", "Passwords e armazenamento seguro"),
    ("10", "Metasploit na defesa e na deteção"),
    ("11", "Scanners de vulnerabilidades e triagem"),
    ("12", "Segurança de código e contentores"),
    ("13", "Pós-exploração e escalada de privilégios"),
    ("14", "Relatórios de pentest e gestão de vulnerabilidades"),
    ("15", "Defesa, deteção e resposta a incidentes"),
]

CABECALHO_EX = """# 17 Exercícios práticos

São {total} exercícios, quatro por módulo (do 01 ao 15), numerados de 1 a {total} pela ordem das aulas. Cada aula indica com **PRATICAR** os seus exercícios. Em cada módulo vão do mais fácil ao mais difícil, e o nível está indicado: Iniciante, Intermédio ou Avançado.

**ATENÇÃO:** todos os exercícios práticos se resolvem no laboratório isolado do módulo 00 (Docker em rede interna), na tua própria máquina ou sobre os dados fictícios do curso. Nunca uses estas ferramentas contra sistemas que não sejam teus nem contra alvos para os quais não tenhas autorização por escrito. A parte técnica é inútil sem a parte legal e ética do módulo 00.
"""

CABECALHO_SOL = """# 19 Soluções e critérios

Soluções dos {total} exercícios do módulo 17, pela mesma ordem e com a mesma numeração. As saídas foram obtidas no laboratório isolado do módulo 00 ou a correr os programas do curso sobre dados fictícios. Quando uma saída vem da documentação, a solução diz-o. Há quase sempre mais do que um caminho certo: compara a abordagem, não as linhas exatas. Os critérios no fim de cada solução dizem o que tem de estar certo, incluindo registar o âmbito e a autorização antes de agir.
"""

FONTES = """
## Fontes oficiais

- [OWASP Top 10](https://owasp.org/Top10/2025/)
- [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)
- [OWASP Juice Shop](https://owasp.org/www-project-juice-shop/)
- [Documentação do Nmap](https://nmap.org/book/man.html)
- [NIST SP 800-115 (Technical Guide to Information Security Testing)](https://csrc.nist.gov/pubs/sp/800/115/final)
"""


def ler(nome: str) -> str:
    caminho = BLOCOS / nome
    if not caminho.exists():
        sys.exit(f"Falta o bloco {caminho}")
    return caminho.read_text(encoding="utf-8").strip()


def numeros(texto: str) -> list[int]:
    return [int(n) for n in re.findall(r"^### Exercício (\d+)", texto, flags=re.M)]


def main() -> None:
    partes_ex, partes_sol, todos = [], [], []
    for num, titulo in MODULOS:
        if not (BLOCOS / f"ex_{num}.md").exists():
            print(f"AVISO: módulo {num} ainda sem exercícios")
            continue
        ex, sol = ler(f"ex_{num}.md"), ler(f"sol_{num}.md")
        n_ex, n_sol = numeros(ex), numeros(sol)
        if n_ex != n_sol:
            sys.exit(f"Módulo {num}: exercícios {n_ex} e soluções {n_sol} não coincidem")
        todos += n_ex
        partes_ex.append(f"## Módulo {num} · {titulo}\n\n{ex}\n")
        partes_sol.append(f"## Módulo {num} · {titulo}\n\n{sol}\n")
    esperado = list(range(1, len(todos) + 1))
    if todos != esperado:
        sys.exit(f"Numeração com falhas: {todos}")
    total = len(todos)
    destino_ex = ROOT / "17-Exercicios-Praticos" / "17-Exercicios.md"
    destino_sol = ROOT / "19-Gabarito" / "19-Solucoes.md"
    destino_ex.parent.mkdir(exist_ok=True)
    destino_sol.parent.mkdir(exist_ok=True)
    destino_ex.write_text(CABECALHO_EX.format(total=total) + "\n" + "\n".join(partes_ex) + FONTES,
                          encoding="utf-8", newline="\n")
    destino_sol.write_text(CABECALHO_SOL.format(total=total) + "\n" + "\n".join(partes_sol) + FONTES,
                           encoding="utf-8", newline="\n")
    print(f"Montados {total} exercícios em {destino_ex.name} e {destino_sol.name}")


if __name__ == "__main__":
    main()
