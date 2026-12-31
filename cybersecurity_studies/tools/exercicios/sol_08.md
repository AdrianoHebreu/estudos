### Exercício 29

| Linha | Frágil? | Porquê |
|---|---|---|
| 1 | Não | Usa um parâmetro |
| 2 | Sim | O ano é colado ao texto; ser «um número» só é verdade se alguém o converter |
| 3 | Sim | A ordenação vem do pedido; precisa de uma lista fixa |
| 4 | Não | O padrão vai no parâmetro. Falta escapar % e _, mas isso dá resultados a mais, não injeção |
| 5 | Não | A constante é do programador e não do utilizador |

**Critérios:** 2 e 3 frágeis; a 5 aceite com a explicação da origem do valor. A pergunta certa é «de onde vem este texto?», e não «há um f antes das aspas?».

### Exercício 30

    import sqlite3
    import unittest

    ORDENS = {"titulo": "titulo", "ano": "ano"}
    SENTIDOS = {"asc": "ASC", "desc": "DESC"}


    def procurar(bd, texto, ordem="titulo", sentido="asc", limite=20):
        if ordem not in ORDENS or sentido not in SENTIDOS:
            raise ValueError("ordenação inválida")
        escapado = texto.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")
        sql = ("SELECT titulo FROM livros WHERE titulo LIKE ? ESCAPE '\\' "
               f"ORDER BY {ORDENS[ordem]} {SENTIDOS[sentido]} LIMIT ?")
        return [t for (t,) in bd.execute(sql, (f"%{escapado}%", min(max(int(limite), 1), 100)))]


    class Testes(unittest.TestCase):
        def setUp(self):
            self.bd = sqlite3.connect(":memory:")
            self.bd.execute("CREATE TABLE livros (titulo TEXT, ano INTEGER)")
            self.bd.executemany("INSERT INTO livros VALUES (?, ?)",
                                [("Os Maias", 1888), ("100% Natural", 2020), ("Gota d'Água", 1975)])

        def test_apostrofo(self):
            self.assertEqual(procurar(self.bd, "d'Á"), ["Gota d'Água"])

        def test_percentagem_e_texto(self):
            self.assertEqual(procurar(self.bd, "%"), ["100% Natural"])

        def test_ordem(self):
            self.assertEqual(procurar(self.bd, "", "ano", "desc")[0], "100% Natural")

        def test_ordem_fora_da_lista(self):
            with self.assertRaises(ValueError):
                procurar(self.bd, "", "preco")


    unittest.main()

Saída:

    Ran 4 tests in 0.002s

    OK

**Critérios:** o texto e o limite como parâmetros; coluna e sentido escolhidos de dicionários fixos; a pesquisa por % encontra só o título que tem esse sinal.

### Exercício 31

    import sys
    from collections import defaultdict
    from datetime import datetime, timedelta

    JANELA, LIMITE = timedelta(seconds=60), 3
    por_origem = defaultdict(list)
    with open(sys.argv[1], encoding="utf-8") as f:
        for linha in f:
            if "erro_sql=" in linha:
                hora, origem, _, caminho = linha.split()[:4]
                por_origem[origem].append((datetime.fromisoformat(hora), caminho.split("?")[0]))
    for origem, erros in por_origem.items():
        for i, (inicio, _) in enumerate(erros):
            grupo = [e for e in erros[i:] if e[0] - inicio <= JANELA]
            if len(grupo) >= LIMITE:
                print(f"ALERTA {origem}: {len(grupo)} erros em {(grupo[-1][0] - inicio).seconds} s,",
                      "páginas:", ", ".join(sorted({c for _, c in grupo})))
                break
        else:
            print(f"rever  {origem}: {len(erros)} erro(s) isolado(s)")

Saída:

    $ python ex31.py registo.txt
    ALERTA 172.19.0.7: 4 erros em 2 s, páginas: /produtos
    rever  172.19.0.8: 1 erro(s) isolado(s)

**Critérios:** a janela começa em cada erro e não só no primeiro; o erro isolado não gera alerta, mas não desaparece; o aviso diz onde procurar.

### Exercício 32

| Campo | Texto |
|---|---|
| Título | Injeção de SQL na pesquisa de livros por título |
| Classificação | CWE-89, OWASP A05:2025; agravada por permissões a mais |
| Prova | Pedido com um título que contém um apóstrofo e resposta 500 com erro de sintaxe SQL |
| Impacto | A conta é administradora: leitura e alteração de todas as tabelas, incluindo dados pessoais dos leitores |
| Correção imediata | Consulta parametrizada na pesquisa; mensagem de erro genérica |
| Correção de fundo | Conta própria com o mínimo de permissões; procurar consultas iguais no resto do código |
| Verificação | Repetir o pedido: deve devolver resultados ou nenhum, sem erro. Confirmar as permissões da conta |

**Critérios:** a prova é mínima e sem dados de leitores; as permissões aparecem como agravante com correção própria; quem lê consegue repetir a prova e confirmar a correção.
