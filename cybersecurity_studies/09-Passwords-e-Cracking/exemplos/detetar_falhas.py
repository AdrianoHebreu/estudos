"""Gera alertas de treino a partir de eventos de autenticação fictícios."""

from collections import Counter, defaultdict
from dataclasses import dataclass


@dataclass(frozen=True)
class Evento:
    segundo: int
    conta: str
    origem: str
    sucesso: bool = False


def alertas(eventos, janela=300, min_falhas=5, min_contas=4):
    falhas_por_conta = Counter()
    contas_por_origem = defaultdict(set)

    for evento in eventos:
        if evento.sucesso:
            continue
        janela_inicio = evento.segundo // janela * janela
        falhas_por_conta[janela_inicio, evento.conta] += 1
        contas_por_origem[janela_inicio, evento.origem].add(evento.conta)

    for (inicio, conta), falhas in sorted(falhas_por_conta.items()):
        if falhas >= min_falhas:
            yield f"Janela {inicio}s: {conta} teve {falhas} falhas."

    for (inicio, origem), contas in sorted(contas_por_origem.items()):
        if len(contas) >= min_contas:
            yield f"Janela {inicio}s: {origem} teve falhas em {len(contas)} contas."


def main():
    eventos = [
        Evento(10, "conta-a", "origem-1"),
        Evento(30, "conta-a", "origem-1"),
        Evento(50, "conta-a", "origem-2"),
        Evento(75, "conta-a", "origem-2"),
        Evento(90, "conta-a", "origem-1"),
        Evento(110, "conta-b", "origem-3"),
        Evento(130, "conta-b", "origem-3"),
        Evento(170, "conta-c", "origem-3"),
        Evento(190, "conta-d", "origem-3"),
        Evento(210, "conta-e", "origem-3"),
        Evento(260, "conta-f", "origem-3", sucesso=True),
        Evento(310, "conta-g", "origem-3"),
    ]
    for mensagem in alertas(eventos):
        print(mensagem)


if __name__ == "__main__":
    main()
