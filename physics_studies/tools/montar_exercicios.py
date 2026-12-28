"""Monta os módulos 14 (exercícios) e 16 (soluções) a partir dos blocos em tools/exercicios.

Cada módulo NN tem tools/exercicios/ex_NN.md e sol_NN.md. Correr a partir da pasta do curso:

    python tools/montar_exercicios.py
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BLOCOS = ROOT / "tools" / "exercicios"

MODULOS = [
    ("00", "Introdução: grandezas, unidades e vetores"),
    ("01", "Cinemática"),
    ("02", "Dinâmica: leis de Newton"),
    ("03", "Trabalho e energia"),
    ("04", "Momento linear e colisões"),
    ("05", "Rotação, equilíbrio e gravitação"),
    ("06", "Oscilações e ondas"),
    ("07", "Fluidos"),
    ("08", "Termodinâmica"),
    ("09", "Eletrostática"),
    ("10", "Corrente elétrica e circuitos"),
    ("11", "Magnetismo e indução"),
    ("12", "Ondas eletromagnéticas e ótica"),
    ("13", "Física moderna"),
]

CABECALHO_EX = """# 14 Exercícios práticos

São {total} exercícios, quatro por módulo, numerados de 1 a {total} pela ordem das aulas. Cada aula indica com **PRATICAR** os seus exercícios. Em cada módulo vão do mais fácil ao mais difícil, e o nível está indicado: Iniciante, Intermédio ou Avançado.

Usa g = 9,8 m/s² salvo indicação contrária, faz as contas com as unidades e confirma a ordem de grandeza do resultado. Só consultas as soluções do módulo 16 depois de tentares.
"""

CABECALHO_SOL = """# 16 Soluções e critérios

Soluções dos {total} exercícios do módulo 14, pela mesma ordem e com a mesma numeração. Todas as contas foram conferidas com Python. Há muitas vezes mais de um caminho certo: compara o raciocínio e o resultado, não as palavras. Os critérios no fim de cada solução dizem o que tem de estar certo.
"""

FONTES = """
## Fontes e leituras

- OpenStax, University Physics, volume 1: https://openstax.org/books/university-physics-volume-1/pages/1-introduction
- OpenStax, University Physics, volume 2: https://openstax.org/books/university-physics-volume-2/pages/1-introduction
- OpenStax, University Physics, volume 3: https://openstax.org/books/university-physics-volume-3/pages/1-introduction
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
        todos += n_ex
        partes_ex.append(f"## Módulo {num} · {titulo}\n\n{ex}\n")
        partes_sol.append(f"## Módulo {num} · {titulo}\n\n{sol}\n")
    esperado = list(range(1, len(todos) + 1))
    if todos != esperado:
        sys.exit(f"Numeração com falhas: {todos}")
    total = len(todos)
    destino_ex = ROOT / "14-Exercicios-Praticos" / "14-Exercicios.md"
    destino_sol = ROOT / "16-Gabarito" / "16-Solucoes.md"
    destino_ex.parent.mkdir(exist_ok=True)
    destino_sol.parent.mkdir(exist_ok=True)
    destino_ex.write_text(CABECALHO_EX.format(total=total) + "\n" + "\n".join(partes_ex) + FONTES,
                          encoding="utf-8", newline="\n")
    destino_sol.write_text(CABECALHO_SOL.format(total=total) + "\n" + "\n".join(partes_sol) + FONTES,
                           encoding="utf-8", newline="\n")
    print(f"Montados {total} exercícios em {destino_ex.name} e {destino_sol.name}")


if __name__ == "__main__":
    main()
