"""Resume campos de rede do modelo Compose JSON recebido pela entrada padrão."""

import json
import sys


def resumir(modelo):
    redes = modelo.get("networks") or {}
    servicos = modelo.get("services") or {}

    yield f"Serviços declarados: {len(servicos)}"
    yield f"Redes declaradas: {len(redes)}"
    for nome, rede in sorted(redes.items()):
        interna = str(bool((rede or {}).get("internal"))).lower()
        yield f"Rede {nome}: internal={interna}"

    total_portas = 0
    for nome, servico in sorted(servicos.items()):
        ligacoes = sorted(servico.get("networks") or [])
        redes_servico = ", ".join(ligacoes) or "sem rede listada"
        portas = len(servico.get("ports") or [])
        total_portas += portas
        yield f"{nome}: redes={redes_servico}; entradas de portas publicadas={portas}"
        if servico.get("network_mode"):
            yield f"  network_mode={servico['network_mode']}"

    yield f"Total de entradas de portas publicadas declaradas: {total_portas}"


if __name__ == "__main__":
    modelo = json.load(sys.stdin)
    for linha in resumir(modelo):
        print(linha)
