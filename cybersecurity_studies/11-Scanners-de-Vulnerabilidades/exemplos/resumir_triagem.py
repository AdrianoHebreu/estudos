"""Agrupa alertas fictícios e apresenta as decisões registadas pelo analista."""

import json
from collections import Counter, defaultdict
from pathlib import Path


def chave(registo):
    return registo["ativo"], registo["superficie"], registo["controlo"]


def resumir(relatorio):
    grupos = defaultdict(list)
    for alerta in relatorio["alertas"]:
        grupos[chave(alerta)].append(alerta)

    revisoes = {}
    for revisao in relatorio["revisoes"]:
        referencia = chave(revisao)
        if referencia in revisoes or referencia not in grupos:
            raise ValueError(f"Revisão sem grupo único: {referencia}")
        revisoes[referencia] = revisao["estado"]

    print(f"Alertas recebidos: {len(relatorio['alertas'])}")
    print(f"Grupos para triagem: {len(grupos)}")

    totais = Counter()
    for referencia, alertas in sorted(grupos.items()):
        ativo, superficie, controlo = referencia
        estado = revisoes.get(referencia, "por verificar")
        totais[estado] += 1
        ids = ", ".join(sorted(alerta["id"] for alerta in alertas))
        print(f"{ativo} / {superficie} / {controlo}: {estado} [{ids}]")

    for estado, quantidade in sorted(totais.items()):
        print(f"{estado}: {quantidade}")


if __name__ == "__main__":
    ficheiro = Path(__file__).with_name("relatorio_laboratorio.json")
    resumir(json.loads(ficheiro.read_text(encoding="utf-8")))
