"""A10: quando o serviço de permissões falha, o código deve recusar, não aceitar."""
import logging

logging.basicConfig(format="%(levelname)s %(message)s", level=logging.INFO)


def consultar_permissao(utilizador):
    raise TimeoutError("o serviço de permissões não respondeu")


def pode_apagar_fragil(utilizador):
    try:
        return consultar_permissao(utilizador)
    except Exception:
        return True  # "para não incomodar o utilizador"


def pode_apagar(utilizador):
    try:
        return consultar_permissao(utilizador) is True
    except TimeoutError as erro:
        logging.error("permissão recusada por falha utilizador=%s erro=%s", utilizador, erro)
        return False


print("frágil:   ", pode_apagar_fragil("rui"))
print("corrigido:", pode_apagar("rui"))
