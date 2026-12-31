### Exercício 25

| Passo | Se o saltares |
|---|---|
| 1. Confirmar a autorização | Podes estar a cometer um crime |
| 2. Definir o âmbito na ferramenta | O spider segue ligações para sites de terceiros |
| 3. Percorrer como utilizador normal | A ferramenta não conhece metade das páginas |
| 4. Análise passiva | Perdes achados sem custo nem risco |
| 5. Repetir pedidos alterados | Escapam as falhas de acessos e de lógica |
| 6. Remover o certificado do proxy | O navegador fica a confiar numa autoridade que não devia |

**Critérios:** a autorização primeiro e a limpeza no fim; o âmbito antes de qualquer pedido.

### Exercício 26

O navegador pertence ao utilizador: quem mudar o campo para 99 paga 1% do preço. O cliente envia só o nome do cupão, e a percentagem está no servidor.

    import unittest

    CUPOES = {"NATAL10": 10}
    PRECOS_CENT = {"caneca": 850, "livro": 2490}


    def total(pedido):
        preco = PRECOS_CENT.get(pedido.get("artigo"))
        quantidade = pedido.get("quantidade")
        if preco is None or type(quantidade) is not int or not 1 <= quantidade <= 20:
            raise ValueError("pedido inválido")
        desconto = CUPOES.get(pedido.get("cupao"), 0)  # a percentagem vem do servidor
        return preco * quantidade * (100 - desconto) // 100


    class Testes(unittest.TestCase):
        def test_cupao_valido(self):
            self.assertEqual(total({"artigo": "livro", "quantidade": 2, "cupao": "NATAL10"}), 4482)

        def test_ignora_o_desconto_enviado_pelo_cliente(self):
            self.assertEqual(total({"artigo": "livro", "quantidade": 2, "desconto": 99}), 4980)

        def test_quantidades_invalidas(self):
            for q in (0, -1, 21, 1.5, "2", True, None):
                with self.subTest(q=q), self.assertRaises(ValueError):
                    total({"artigo": "livro", "quantidade": q})


    unittest.main()

Saída:

    Ran 3 tests in 0.000s

    OK

Repara no teste com True: em Python, True é um inteiro (vale 1), e só o `type(quantidade) is not int` o recusa.

**Critérios:** o campo desconto é ignorado; as quantidades têm limites; contas em cêntimos inteiros. Um cupão desconhecido não dá desconto.

### Exercício 27

| Alerta | Como confirmar | Relatório? |
|---|---|---|
| CSP em falta | curl -I e procurar o cabeçalho | Sim, como melhoria de defesa |
| Vulnerable JS Library | Ver a versão, procurar o CVE e se a função afetada é usada | Sim, com o resultado da análise |
| Timestamp Disclosure | Ver o valor: é mesmo uma data, e diz algo útil? | Quase nunca |
| Modern Web Application | Nada a confirmar: é informação | Não; serve para escolher o tipo de spider |

**Critérios:** nenhum alerta copiado sem confirmação; a biblioteca não é declarada explorável só pela versão.

### Exercício 28

    import json
    import sys

    RISCO = {"3": "Alto", "2": "Médio", "1": "Baixo", "0": "Informativo"}
    CONFIANCA = {"3": "alta", "2": "média", "1": "baixa", "0": "falso positivo"}
    with open(sys.argv[1], encoding="utf-8") as f:
        alertas = [a for site in json.load(f)["site"] for a in site["alerts"]]
    alertas.sort(key=lambda a: (-int(a["riskcode"]), -int(a["confidence"])))
    for a in alertas:
        if a["riskcode"] != "0":
            print(f"{RISCO[a['riskcode']]:6} confiança {CONFIANCA[a['confidence']]:6} {a['count']:>3}x  {a['name']}")
    print("informativos ignorados:", sum(a["riskcode"] == "0" for a in alertas))

Com o relatório da aula:

    $ python3 ex28.py /tmp/zap/relatorio.json
    Alto   confiança média    1x  Vulnerable JS Library
    Médio  confiança alta     5x  Content Security Policy (CSP) Header Not Set
    Médio  confiança média    5x  Cross-Domain Misconfiguration
    Baixo  confiança média    5x  Cross-Domain JavaScript Source File Inclusion
    Baixo  confiança baixa    5x  Timestamp Disclosure - Unix
    informativos ignorados: 1

**Critérios:** ordena por risco e depois por confiança; aceita vários sites no mesmo relatório; os informativos contam mas não distraem.
