"""Menor privilégio: a ligação da pesquisa só pode ler a tabela dos produtos."""
import sqlite3

from base import criar


def so_ler_produtos(acao, tabela, coluna, base, origem):
    if acao == sqlite3.SQLITE_SELECT:
        return sqlite3.SQLITE_OK
    if acao == sqlite3.SQLITE_READ and tabela == "produtos":
        return sqlite3.SQLITE_OK
    return sqlite3.SQLITE_DENY


bd = criar()
bd.set_authorizer(so_ler_produtos)
for sql in ["SELECT nome FROM produtos WHERE id = 1", "SELECT email FROM clientes", "DELETE FROM produtos"]:
    try:
        print("permitido:", sql, "->", bd.execute(sql).fetchall())
    except sqlite3.DatabaseError as erro:
        print("recusado: ", sql, "->", erro)
