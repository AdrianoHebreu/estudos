"""Revê registos fictícios de privilégios e segmentação, sem fazer alterações."""

import json
from datetime import datetime, timedelta
from pathlib import Path


def hora(evento):
    return datetime.fromisoformat(evento["hora"])


def chave_sessao(evento):
    return evento["ativo"], evento["conta"], evento["sessao"]


def sessoes_privilegiadas(eventos):
    logons = {
        chave_sessao(e): e for e in eventos if e["codigo"] == 4624
    }
    for evento in eventos:
        if evento["codigo"] != 4672:
            continue
        logon = logons.get(chave_sessao(evento))
        if logon and timedelta(0) <= hora(evento) - hora(logon) <= timedelta(minutes=1):
            yield evento


def autorizacao_corresponde(evento, registo):
    campos = ("pedido", "executor", "conta", "grupo")
    if any(evento[campo] != registo[campo] for campo in campos):
        return False

    inicio = datetime.fromisoformat(registo["inicio"])
    fim = datetime.fromisoformat(registo["fim"])
    return inicio <= hora(evento) < fim


def rever_privilegios(dados):
    eventos = dados["eventos"]
    sessoes = list(sessoes_privilegiadas(eventos))
    grupos = dados["grupos_criticos"]

    for evento in eventos:
        if evento["codigo"] != 4728 or evento["grupo"] not in grupos:
            continue

        autorizada = any(
            autorizacao_corresponde(evento, registo)
            for registo in dados["autorizacoes"]
        )
        posteriores = [
            sessao["id"] for sessao in sessoes
            if sessao["conta"] == evento["conta"]
            and sessao["ativo"] in grupos[evento["grupo"]]
            and timedelta(0) <= hora(sessao) - hora(evento) <= timedelta(minutes=10)
        ]
        estado = "autorização correspondente" if autorizada else "sem autorização correspondente"
        contexto = ", ".join(posteriores) or "sem sessão correlacionada"
        yield f"{evento['id']} / {evento['conta']}: {estado} [{contexto}]"


def chave_fluxo(fluxo):
    return fluxo["origem"], fluxo["destino"], fluxo["servico"]


def rever_segmentacao(dados):
    permitidos = {chave_fluxo(fluxo) for fluxo in dados["fluxos_permitidos"]}
    for fluxo in dados["observacoes_rede"]:
        origem, destino, servico = chave_fluxo(fluxo)
        esperado = "permitido" if chave_fluxo(fluxo) in permitidos else "bloqueado"
        observado = fluxo["decisao"]
        estado = "coerente" if esperado == observado else "divergência"
        yield f"{fluxo['id']} / {origem} > {destino} / {servico}: {estado}"
        yield f"  previsto: {esperado}, observado: {observado}"


if __name__ == "__main__":
    ficheiro = Path(__file__).with_name("registos_laboratorio.json")
    dados = json.loads(ficheiro.read_text(encoding="utf-8"))
    for mensagem in rever_privilegios(dados):
        print(mensagem)
    for mensagem in rever_segmentacao(dados):
        print(mensagem)
