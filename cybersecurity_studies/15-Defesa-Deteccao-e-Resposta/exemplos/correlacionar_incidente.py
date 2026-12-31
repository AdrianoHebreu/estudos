"""Exemplo de correlação sobre registos fictícios, sem consultar a rede."""

import json
from datetime import datetime, timedelta
from pathlib import Path


def ler_eventos(ficheiro):
    por_id = {}
    recebidos = 0

    with ficheiro.open(encoding="utf-8") as entrada:
        for linha in entrada:
            if not linha.strip():
                continue
            recebidos += 1
            evento = json.loads(linha)
            referencia = evento["id"]
            if referencia in por_id and por_id[referencia] != evento:
                raise ValueError(f"Eventos diferentes com o mesmo identificador: {referencia}")
            por_id[referencia] = evento

    eventos = [
        dict(evento, instante=datetime.fromisoformat(evento["hora"]))
        for evento in por_id.values()
    ]
    return recebidos, sorted(eventos, key=lambda evento: (evento["instante"], evento["id"]))


def listar_ids(eventos):
    return ", ".join(evento["id"] for evento in eventos) or "-"


def correlacionar(eventos, minutos=5, limiar=3):
    janela = timedelta(minutes=minutos)
    for sucesso in eventos:
        if sucesso["tipo"] != "autenticacao_sucesso":
            continue

        fim = sucesso["instante"]
        vizinhos = [
            evento for evento in eventos
            if fim - janela <= evento["instante"] <= fim
            and evento["ativo"] == sucesso["ativo"]
            and evento["origem"] == sucesso["origem"]
        ]
        falhas = [
            evento for evento in vizinhos
            if evento["tipo"] == "autenticacao_falha"
            and evento["conta"] == sucesso["conta"]
        ]
        alertas = [evento for evento in vizinhos if evento["tipo"] == "alerta_ids"]

        estado = "investigar" if len(falhas) >= limiar else "abaixo do limiar"
        yield f"{sucesso['id']} / {sucesso['ativo']} / {sucesso['conta']}: {estado}"
        yield f"  falhas na janela: {len(falhas)} [{listar_ids(falhas)}]"
        yield f"  alertas IDS na janela: {len(alertas)} [{listar_ids(alertas)}]"


if __name__ == "__main__":
    ficheiro = Path(__file__).with_name("eventos_incidente.jsonl")
    recebidos, eventos = ler_eventos(ficheiro)
    print(f"Eventos recebidos: {recebidos}")
    print(f"Eventos únicos: {len(eventos)}")
    for mensagem in correlacionar(eventos):
        print(mensagem)
