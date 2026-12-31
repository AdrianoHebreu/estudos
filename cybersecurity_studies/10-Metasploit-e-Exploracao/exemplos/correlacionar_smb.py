"""Resume eventos fictícios de SMB sem contactar qualquer sistema."""

import json
from collections import defaultdict
from datetime import datetime, timedelta
from pathlib import Path


def ler_eventos(ficheiro):
    with ficheiro.open(encoding="utf-8") as entrada:
        for linha in entrada:
            evento = json.loads(linha)
            evento["hora"] = datetime.fromisoformat(evento["hora"])
            yield evento


def resumir(eventos, janela=timedelta(minutes=5)):
    grupos = defaultdict(list)
    for evento in eventos:
        grupos[evento["ativo"], evento["origem"]].append(evento)

    for (ativo, origem), grupo in sorted(grupos.items()):
        alertas = [e["hora"] for e in grupo if e["tipo"] == "alerta_ids"]
        acessos = [e["hora"] for e in grupo if e["tipo"] == "partilha_5140"]
        correlacionados = sum(
            any(abs(acesso - alerta) <= janela for alerta in alertas)
            for acesso in acessos
        )

        if correlacionados:
            detalhe = f"alerta de rede e {correlacionados} acesso(s) na janela"
        elif alertas:
            detalhe = "alerta de rede sem acesso a partilha na janela"
        elif acessos:
            detalhe = "acesso a partilha observado"
        elif any(e["tipo"] == "fluxo_smb_permitido" for e in grupo):
            detalhe = "ligação SMB observada"
        else:
            detalhe = "outros registos"

        yield f"{ativo} / {origem}: {detalhe}."


if __name__ == "__main__":
    ficheiro = Path(__file__).with_name("eventos_smb.jsonl")
    for resultado in resumir(ler_eventos(ficheiro)):
        print(resultado)
