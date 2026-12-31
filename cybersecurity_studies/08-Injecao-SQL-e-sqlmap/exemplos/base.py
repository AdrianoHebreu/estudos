"""Base de dados de treino, em memória, partilhada pelos exemplos."""
import sqlite3


def criar():
    bd = sqlite3.connect(":memory:")
    bd.executescript("""
        CREATE TABLE produtos (id INTEGER PRIMARY KEY, nome TEXT, preco_cent INTEGER);
        INSERT INTO produtos VALUES (1, 'Caneca', 850), (2, 'Livro', 2490),
                                    (3, 'Saco 100% algodão', 600), (4, 'Copo d''água', 320);
        CREATE TABLE clientes (id INTEGER PRIMARY KEY, email TEXT);
        INSERT INTO clientes VALUES (1, 'ana@exemplo.pt'), (2, 'rui@exemplo.pt');
    """)
    return bd
