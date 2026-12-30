"""Monta os módulos 17 (exercícios) e 19 (soluções) a partir dos blocos em tools/exercicios.

Cada módulo NN (00 a 16) tem tools/exercicios/ex_NN.md e sol_NN.md. Correr a partir da pasta do curso:

    python tools/montar_exercicios.py
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BLOCOS = ROOT / "tools" / "exercicios"

MODULOS = [
    ("00", "Introdução: fontes, datas e geografia"),
    ("01", "Origens e Monarquia"),
    ("02", "A República e a conquista da Itália"),
    ("03", "As Guerras Púnicas"),
    ("04", "O Mediterrâneo e a Hispânia"),
    ("05", "A crise da República"),
    ("06", "César e o fim da República"),
    ("07", "Augusto e o Principado"),
    ("08", "Júlio-Cláudios e Flávios"),
    ("09", "Antoninos e Severos"),
    ("10", "Sociedade e vida quotidiana"),
    ("11", "Religião, cultura e cristianismo"),
    ("12", "Exército, engenharia e Lusitânia romana"),
    ("13", "A crise do século III e o Império tardio"),
    ("14", "A queda do Ocidente"),
    ("15", "O Império do Oriente até Heráclio"),
    ("16", "O Império do Oriente até 1453"),
]

CABECALHO_EX = """# 17 Exercícios práticos

São {total} exercícios, quatro por módulo, numerados de 1 a {total} pela ordem das aulas. Cada aula indica com **PRATICAR** os seus exercícios. Em cada módulo vão do mais fácil ao mais difícil, e o nível está indicado: Iniciante, Intermédio ou Avançado.

Responde por escrito, com datas e nomes, e diz sempre de onde vem a informação (a aula, uma fonte antiga com a sua referência, um mapa). Nos exercícios de análise de fontes, separa o que a fonte diz do que tu concluis. Só consultas as soluções do módulo 19 depois de tentares.
"""

CABECALHO_SOL = """# 19 Soluções e critérios

Soluções dos {total} exercícios do módulo 17, pela mesma ordem e com a mesma numeração. Em história há muitas vezes mais de uma resposta certa: compara os factos, as datas e o raciocínio, não as palavras. Os critérios no fim de cada solução dizem o que tem de estar presente para considerares o exercício resolvido.
"""

FONTES = """
## Fontes e leituras

- [Roma Antiga (Wikipédia)](https://pt.wikipedia.org/wiki/Roma_Antiga)
- [LacusCurtius: textos antigos sobre Roma em tradução inglesa (Universidade de Chicago)](http://penelope.uchicago.edu/Thayer/E/Roman/home.html)
- [The Latin Library: textos latinos](https://www.thelatinlibrary.com/)
- [Internet History Sourcebooks: Ancient History (Universidade Fordham)](https://sourcebooks.fordham.edu/ancient/asbook09.asp)
- [Internet History Sourcebooks: Byzantium (Universidade Fordham)](https://sourcebooks.fordham.edu/byzantium/)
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
        ex, sol = ler(f"ex_{num}.md"), ler(f"sol_{num}.md")
        n_ex, n_sol = numeros(ex), numeros(sol)
        if n_ex != n_sol:
            sys.exit(f"Módulo {num}: exercícios {n_ex} e soluções {n_sol} não coincidem")
        esperado_mod = list(range(int(num) * 4 + 1, int(num) * 4 + 5))
        if n_ex != esperado_mod:
            sys.exit(f"Módulo {num}: esperava os exercícios {esperado_mod} e encontrei {n_ex}")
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
