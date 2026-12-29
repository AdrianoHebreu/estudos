"""Monta os módulos 16 (exercícios) e 18 (soluções) a partir dos blocos em tools/exercicios.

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
    ("01", "Variáveis, tipos e controlo de fluxo"),
    ("02", "Ownership e borrowing"),
    ("03", "Structs, enums e pattern matching"),
    ("04", "Coleções e strings"),
    ("05", "Tratamento de erros"),
    ("06", "Genéricos e traits"),
    ("07", "Lifetimes"),
    ("08", "Closures e iteradores"),
    ("09", "Módulos, crates e Cargo"),
    ("10", "Testes, documentação e qualidade"),
    ("11", "Smart pointers e mutabilidade interior"),
    ("12", "Concorrência"),
    ("13", "Async com Tokio"),
    ("14", "Macros, unsafe e FFI"),
    ("15", "Projeto final"),
]

CABECALHO_EX = """# 16 Exercícios práticos

São {total} exercícios, quatro por módulo (do 01 ao 15), numerados de 1 a {total} pela ordem das aulas. Cada aula indica com **PRATICAR** os seus exercícios. Em cada módulo vão do mais fácil ao mais difícil, e o nível está indicado: Iniciante, Intermédio ou Avançado.

Resolve cada exercício num projeto teu (cargo new exNN) ou num ficheiro novo em src/bin de um projeto de treino. Um exercício só está feito quando cargo build não dá erros nem avisos, cargo clippy não se queixa e, quando o enunciado pede testes, cargo test passa. Só consultas as soluções do módulo 18 depois de tentares.
"""

CABECALHO_SOL = """# 18 Soluções e critérios

Soluções dos {total} exercícios do módulo 16, pela mesma ordem e com a mesma numeração. Todo o código foi compilado e executado com o Rust 1.101.0 (edição 2024), e as saídas mostradas são as reais. Há quase sempre mais de uma solução certa: compara a ideia, não as linhas. Os critérios no fim de cada solução dizem o que tem de estar certo.
"""

FONTES = """
## Fontes oficiais

- The Rust Programming Language (o livro): https://doc.rust-lang.org/book/
- Rust by Example: https://doc.rust-lang.org/rust-by-example/
- Documentação da biblioteca padrão: https://doc.rust-lang.org/std/
- Rustlings (exercícios oficiais): https://github.com/rust-lang/rustlings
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
    destino_ex = ROOT / "16-Exercicios-Praticos" / "16-Exercicios.md"
    destino_sol = ROOT / "18-Gabarito" / "18-Solucoes.md"
    destino_ex.parent.mkdir(exist_ok=True)
    destino_sol.parent.mkdir(exist_ok=True)
    destino_ex.write_text(CABECALHO_EX.format(total=total) + "\n" + "\n".join(partes_ex) + FONTES,
                          encoding="utf-8", newline="\n")
    destino_sol.write_text(CABECALHO_SOL.format(total=total) + "\n" + "\n".join(partes_sol) + FONTES,
                           encoding="utf-8", newline="\n")
    print(f"Montados {total} exercícios em {destino_ex.name} e {destino_sol.name}")


if __name__ == "__main__":
    main()
