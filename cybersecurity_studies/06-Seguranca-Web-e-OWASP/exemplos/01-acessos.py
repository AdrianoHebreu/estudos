"""A01: a mesma consulta de faturas, sem e com verificação do dono."""
import logging

logging.basicConfig(format="%(levelname)s %(message)s", level=logging.INFO)
FATURAS = {1: {"dono": "ana", "total": "25,00 €"}, 2: {"dono": "rui", "total": "80,00 €"}}


def ver_fatura_fragil(utilizador, numero):
    return FATURAS[numero]  # sabe quem é o utilizador, mas não verifica se a fatura é dele


def ver_fatura(utilizador, numero):
    fatura = FATURAS.get(numero)
    if fatura is None or fatura["dono"] != utilizador:
        logging.warning("acesso recusado utilizador=%s fatura=%s", utilizador, numero)
        return None  # a mesma resposta para "não existe" e "não é tua"
    return fatura


print("frágil:   ", ver_fatura_fragil("ana", 2))
print("corrigido:", ver_fatura("ana", 2))
print("corrigido:", ver_fatura("ana", 1))
