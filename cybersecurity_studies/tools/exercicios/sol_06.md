### Exercício 21

| Caso | Categoria |
|---|---|
| 1. Encomenda de outro cliente | A01 Quebra do controlo de acessos |
| 2. Password de origem | A02 Configuração de segurança errada |
| 3. Biblioteca com falha antiga | A03 Cadeia de fornecimento de software |
| 4. MD5 sem sal | A04 Falhas criptográficas |
| 5. A falha deixa passar | A10 Condições excecionais |
| 6. Logins falhados sem alerta | A09 Registo e alerta |
| 7. Reservas sem limite | A06 Desenho inseguro |

**Critérios:** as sete certas. O caso 2 também toca na A07 (autenticação): aceita-se, se explicares porquê.

### Exercício 22

    import logging
    import unittest

    EMPRESTIMOS = {10: {"leitor": "ana", "livro": "Os Maias"}, 11: {"leitor": "rui", "livro": "Mensagem"}}


    def ver_emprestimo(utilizador, papel, numero):
        emprestimo = EMPRESTIMOS.get(numero)
        if emprestimo and (papel == "bibliotecario" or emprestimo["leitor"] == utilizador):
            return emprestimo
        logging.warning("acesso recusado utilizador=%s emprestimo=%s", utilizador, numero)
        return None


    class Testes(unittest.TestCase):
        def test_o_leitor_ve_o_seu(self):
            self.assertEqual(ver_emprestimo("ana", "leitor", 10)["livro"], "Os Maias")

        def test_o_leitor_nao_ve_o_dos_outros_e_fica_registo(self):
            with self.assertLogs(level="WARNING") as registo:
                self.assertIsNone(ver_emprestimo("ana", "leitor", 11))
            self.assertIn("emprestimo=11", registo.output[0])

        def test_inexistente_responde_igual(self):
            with self.assertLogs(level="WARNING"):
                self.assertIsNone(ver_emprestimo("ana", "leitor", 99))

        def test_o_bibliotecario_ve_todos(self):
            self.assertIsNotNone(ver_emprestimo("eva", "bibliotecario", 11))


    unittest.main()

Saída:

    Ran 4 tests in 0.003s

    OK

**Critérios:** a permissão é verificada na função e não no ecrã; o caminho normal do código é recusar; «não existe» e «não é teu» dão a mesma resposta; a recusa fica no registo sem dados pessoais a mais.

### Exercício 23

    import html
    import sqlite3

    bd = sqlite3.connect(":memory:")
    bd.executescript("CREATE TABLE comentarios (autor TEXT, texto TEXT);")


    def guardar(autor, texto):
        bd.execute("INSERT INTO comentarios VALUES (?, ?)", (autor, texto))


    def pagina(autor):
        linhas = bd.execute("SELECT texto FROM comentarios WHERE autor = ?", (autor,))
        itens = "".join(f"<li>{html.escape(texto)}</li>" for (texto,) in linhas)
        return f"<h2>{html.escape(autor)}</h2><ul>{itens}</ul>"


    guardar("D'Artagnan", "3 < 5 & <i>verdade</i>")
    print(pagina("D'Artagnan"))

Saída:

    <h2>D&#x27;Artagnan</h2><ul><li>3 &lt; 5 &amp; &lt;i&gt;verdade&lt;/i&gt;</li></ul>

O texto guarda-se tal como foi escrito e escapa-se só ao mostrar. Se escapasses ao guardar, o mesmo texto apareceria estragado num email ou numa folha de cálculo.

**Critérios:** parâmetros nas duas consultas; html.escape no autor e no texto; o escape feito na saída.

### Exercício 24

    import unittest


    class Limitador:
        """Bloqueia uma conta durante alguns segundos depois de várias falhas."""

        def __init__(self, relogio, maximo=5, bloqueio_s=60):
            self.relogio, self.maximo, self.bloqueio_s = relogio, maximo, bloqueio_s
            self.falhas, self.ate = {}, {}

        def entrar(self, conta, verificar):
            if self.relogio() < self.ate.get(conta, 0):
                return "bloqueado"
            try:
                certo = verificar() is True
            except Exception:
                return "indisponível"  # falha do serviço: recusa, mas não castiga a conta
            if certo:
                self.falhas.pop(conta, None)
                return "entrou"
            self.falhas[conta] = self.falhas.get(conta, 0) + 1
            if self.falhas[conta] >= self.maximo:
                self.ate[conta] = self.relogio() + self.bloqueio_s
                self.falhas.pop(conta)
            return "recusado"


    def avaria():
        raise TimeoutError


    class Testes(unittest.TestCase):
        def setUp(self):
            self.agora = 0
            self.lim = Limitador(lambda: self.agora)

        def test_bloqueia_e_desbloqueia(self):
            for _ in range(5):
                self.assertEqual(self.lim.entrar("ana", lambda: False), "recusado")
            self.assertEqual(self.lim.entrar("ana", lambda: True), "bloqueado")
            self.agora = 60
            self.assertEqual(self.lim.entrar("ana", lambda: True), "entrou")

        def test_outra_conta_nao_e_afetada(self):
            for _ in range(5):
                self.lim.entrar("ana", lambda: False)
            self.assertEqual(self.lim.entrar("rui", lambda: True), "entrou")

        def test_avaria_recusa(self):
            self.assertEqual(self.lim.entrar("ana", avaria), "indisponível")


    unittest.main()

Saída:

    Ran 3 tests in 0.000s

    OK

**Critérios:** bloqueado mesmo com a password certa durante os 60 segundos; a avaria recusa sem castigar a conta; os testes não usam sleep. Numa aplicação real, junta um limite por origem, porque um atacante pode tentar uma password em muitas contas.
