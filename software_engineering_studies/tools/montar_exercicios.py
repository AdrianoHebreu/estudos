"""Monta os módulos 15 (exercícios) e 17 (soluções) a partir dos blocos em tools/exercicios.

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
    ("00", "Introdução, ferramentas e o projeto Biblioteca"),
    ("01", "Processos, ciclos de vida e equipas"),
    ("02", "Requisitos e histórias de utilizador"),
    ("03", "Modelação e design do domínio"),
    ("04", "Princípios de design"),
    ("05", "Padrões de design"),
    ("06", "Código limpo e tratamento de erros"),
    ("07", "Testes automáticos"),
    ("08", "TDD e estratégias de teste"),
    ("09", "Refatorização, código legado e dívida técnica"),
    ("10", "Controlo de versões e colaboração"),
    ("11", "Integração e entrega contínuas"),
    ("12", "Arquitetura de software"),
    ("13", "Segurança, fiabilidade e operação"),
    ("14", "Projeto final: a Biblioteca"),
]

CABECALHO_EX = """# 15 Exercícios práticos

São {total} exercícios, quatro por módulo (do 00 ao 14), numerados de 1 a {total} pela ordem das aulas. Cada aula indica com **PRATICAR** os seus exercícios. Em cada módulo vão do mais fácil ao mais difícil, e o nível está indicado: Iniciante, Intermédio ou Avançado.

Os exercícios de código resolvem-se em TypeScript com o Bun 1.5, numa pasta tua de treino (bun init cria uma). Um exercício de código só está feito quando bun check não dá erros, bun lint não se queixa e, quando o enunciado pede testes, bun test passa. Os exercícios sem código pedem um texto, uma tabela ou um diagrama no teu caderno. Só consultas as soluções do módulo 17 depois de tentares.
"""

CABECALHO_SOL = """# 17 Soluções e critérios

Soluções dos {total} exercícios do módulo 15, pela mesma ordem e com a mesma numeração. Todo o código foi executado com o Bun 1.5.0 no Windows, e as saídas mostradas são as reais. Há quase sempre mais de uma solução certa: compara a ideia, não as linhas. Os critérios no fim de cada solução dizem o que tem de estar certo.
"""

FONTES = """
## Fontes e leituras

- Documentação do Bun (test runner): https://bun.com/docs/test
- SWEBOK, o corpo de conhecimento da engenharia de software (IEEE Computer Society): https://www.computer.org/education/bodies-of-knowledge/software-engineering
- Catálogo de refatorizações de Martin Fowler: https://refactoring.com/catalog/
- Manifesto Ágil em português: https://agilemanifesto.org/iso/ptpt/manifesto.html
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
    destino_ex = ROOT / "15-Exercicios-Praticos" / "15-Exercicios.md"
    destino_sol = ROOT / "17-Gabarito" / "17-Solucoes.md"
    destino_ex.parent.mkdir(exist_ok=True)
    destino_sol.parent.mkdir(exist_ok=True)
    destino_ex.write_text(CABECALHO_EX.format(total=total) + "\n" + "\n".join(partes_ex) + FONTES,
                          encoding="utf-8", newline="\n")
    destino_sol.write_text(CABECALHO_SOL.format(total=total) + "\n" + "\n".join(partes_sol) + FONTES,
                           encoding="utf-8", newline="\n")
    print(f"Montados {total} exercícios em {destino_ex.name} e {destino_sol.name}")


if __name__ == "__main__":
    main()
