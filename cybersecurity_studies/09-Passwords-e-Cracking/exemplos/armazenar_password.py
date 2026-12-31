"""Verifica uma password de demonstração e mede a latência da verificação."""

from dataclasses import dataclass
from hashlib import scrypt
from hmac import compare_digest
from secrets import token_bytes
from statistics import median
from time import perf_counter


@dataclass(frozen=True)
class Registo:
    sal: bytes
    verificador: bytes
    n: int = 2 ** 17
    r: int = 8
    p: int = 1


def derivar(password, sal, n, r, p):
    return scrypt(
        password.encode("utf-8"),
        salt=sal,
        n=n,
        r=r,
        p=p,
        maxmem=256 * 1024 * 1024,
        dklen=32,
    )


def criar_registo(password):
    sal = token_bytes(16)
    n, r, p = 2 ** 17, 8, 1
    return Registo(sal, derivar(password, sal, n, r, p), n, r, p)


def verificar(password, registo):
    resultado = derivar(
        password, registo.sal, registo.n, registo.r, registo.p
    )
    return compare_digest(resultado, registo.verificador)


def main():
    password_de_teste = "Exemplo fictício para o laboratório 09"
    primeiro = criar_registo(password_de_teste)
    segundo = criar_registo(password_de_teste)
    sal_distinto = primeiro.sal != segundo.sal
    verificador_distinto = primeiro.verificador != segundo.verificador
    password_errada_rejeitada = not verificar("entrada incorreta", primeiro)
    assert sal_distinto and verificador_distinto and password_errada_rejeitada

    tempos = []
    for _ in range(3):
        inicio = perf_counter()
        aceite = verificar(password_de_teste, primeiro)
        tempos.append((perf_counter() - inicio) * 1000)
        assert aceite

    duracao = f"{median(tempos):.1f}".replace(".", ",")
    print(f"Sais distintos: {sal_distinto}")
    print(f"Verificadores distintos: {verificador_distinto}")
    print(f"Entrada correta aceite: {aceite}")
    print(f"Entrada incorreta rejeitada: {password_errada_rejeitada}")
    print(f"Mediana de 3 verificações válidas: {duracao} ms")


if __name__ == "__main__":
    main()
