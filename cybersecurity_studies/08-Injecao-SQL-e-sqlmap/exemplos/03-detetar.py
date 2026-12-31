"""Conta erros de SQL por origem num registo e avisa quando passam o limite."""
import pathlib
from collections import Counter

LIMITE = 3
linhas = pathlib.Path(__file__).with_name("registo.txt").read_text(encoding="utf-8").splitlines()
erros = Counter(linha.split()[1] for linha in linhas if "erro_sql=" in linha)
for origem, total in erros.most_common():
    print("ALERTA" if total >= LIMITE else "rever ", origem, total, "erros de SQL")
