"""A05: juntar texto a uma consulta SQL contra usar parâmetros."""
import html
import sqlite3

bd = sqlite3.connect(":memory:")
bd.execute("CREATE TABLE clientes (id INTEGER, nome TEXT)")
bd.executemany("INSERT INTO clientes VALUES (?, ?)", [(1, "Ana Silva"), (2, "Sean O'Neill")])


def procurar_fragil(nome):
    return bd.execute("SELECT id, nome FROM clientes WHERE nome = '" + nome + "'").fetchall()


def procurar(nome):
    return bd.execute("SELECT id, nome FROM clientes WHERE nome = ?", (nome,)).fetchall()


nome = "Sean O'Neill"
try:
    print("frágil:   ", procurar_fragil(nome))
except sqlite3.OperationalError as erro:
    print("frágil:    erro de SQL:", erro)
print("corrigido:", procurar(nome))

comentario = "Gostei do <b>curso</b>"
print("HTML frágil:   ", "<p>" + comentario + "</p>")
print("HTML corrigido:", "<p>" + html.escape(comentario) + "</p>")
