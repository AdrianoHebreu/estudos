"""Revê evidência fictícia de revalidação sem alterar o estado de achados."""

import json
from pathlib import Path


def avaliar_revalidacao(achado, revalidacao):
    if any(achado[c] != revalidacao[c] for c in ("ativo", "controlo")):
        return ["ativo ou controlo diferente do achado"]
    if revalidacao["versao"] != achado["versao_alvo"]:
        return ["versão diferente da indicada para revalidação"]

    pendencias = []
    for caso, esperado in achado["casos_esperados"].items():
        observado = revalidacao["casos"].get(caso)
        if not observado or not observado.get("prova"):
            pendencias.append(f"{caso}: falta evidência")
            continue
        if observado["resultado"] != esperado:
            resultado = observado["resultado"]
            pendencias.append(f"{caso}: esperado {esperado}, observado {resultado}")

    return pendencias


def main():
    ficheiro = Path(__file__).with_name("registo_reteste.json")
    registo = json.loads(ficheiro.read_text(encoding="utf-8"))
    achado = registo["achado"]

    for revisao in registo["revalidacoes"]:
        pendencias = avaliar_revalidacao(achado, revisao)
        if pendencias:
            print(f"{revisao['id']}: pendente")
            for motivo in pendencias:
                print(f"  {motivo}")
        else:
            print(f"{revisao['id']}: evidência pronta para revisão de fecho")


if __name__ == "__main__":
    main()
