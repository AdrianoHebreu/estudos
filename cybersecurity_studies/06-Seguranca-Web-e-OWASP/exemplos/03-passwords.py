"""A04 e A07: guardar uma password com sal e função lenta, e limitar tentativas."""
import hashlib
import hmac
import os


def guardar(password):
    sal = os.urandom(16)
    return sal, hashlib.scrypt(password.encode(), salt=sal, n=2**14, r=8, p=1)


def confirmar(password, sal, resumo):
    novo = hashlib.scrypt(password.encode(), salt=sal, n=2**14, r=8, p=1)
    return hmac.compare_digest(novo, resumo)


a, b = guardar("treino-123"), guardar("treino-123")
print("mesma password, resumos iguais?", a[1] == b[1])
print("password certa: ", confirmar("treino-123", *a))
print("password errada:", confirmar("outra", *a))

falhas = {}


def entrar(utilizador, password):
    if falhas.get(utilizador, 0) >= 5:
        return "bloqueado: espera e tenta mais tarde"
    if confirmar(password, *a):
        falhas.pop(utilizador, None)
        return "entrou"
    falhas[utilizador] = falhas.get(utilizador, 0) + 1
    return "utilizador ou password errados"


for tentativa in range(1, 7):
    print(tentativa, entrar("ana", "errada"))
