"""Os quatro casos que aparecem numa pesquisa real, todos sem juntar texto ao SQL."""
from base import criar

bd = criar()

# 1. Um valor: um parâmetro
print("valor: ", bd.execute("SELECT nome FROM produtos WHERE nome = ?", ("Copo d'água",)).fetchall())


# 2. LIKE: o parâmetro leva o padrão, com % e _ do utilizador escapados
def contem(texto):
    escapado = texto.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")
    sql = "SELECT nome FROM produtos WHERE nome LIKE ? ESCAPE '\\'"
    return bd.execute(sql, (f"%{escapado}%",)).fetchall()


print("like:  ", contem("100%"))


# 3. Uma lista: um ? por elemento, criado a partir do tamanho e nunca do conteúdo
def por_ids(ids):
    marcas = ", ".join("?" for _ in ids)
    return bd.execute(f"SELECT nome FROM produtos WHERE id IN ({marcas})", ids).fetchall()


print("lista: ", por_ids([1, 2]))

# 4. O nome de uma coluna não pode ser parâmetro: escolhe-se de uma lista fixa
ORDENS = {"nome": "nome", "preco": "preco_cent"}


def ordenar(campo):
    coluna = ORDENS.get(campo)
    if coluna is None:
        raise ValueError(f"ordem desconhecida: {campo}")
    return [n for (n,) in bd.execute(f"SELECT nome FROM produtos ORDER BY {coluna}")]


print("ordem: ", ordenar("preco"))
try:
    ordenar("tamanho")
except ValueError as erro:
    print("recusa:", erro)
