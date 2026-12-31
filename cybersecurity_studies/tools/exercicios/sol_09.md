### Exercício 33

Na raiz do curso:

    python -B 09-Passwords-e-Cracking/exemplos/armazenar_password.py

Código completo:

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

Saída real:

    Sais distintos: True
    Verificadores distintos: True
    Entrada correta aceite: True
    Entrada incorreta rejeitada: True
    Mediana de 3 verificações válidas: 523,2 ms

Os sais independentes fazem com que a mesma entrada seja derivada em contextos diferentes. Conserva algoritmo e versão, parâmetros, sal e verificador. A password apresentada só é necessária durante a criação ou verificação. Regista que o exemplo foi executado em memória na máquina de laboratório, com valores fictícios.

**Critérios:** Quatro verificações funcionais corretas, papel do sal explicado, campos do registo identificados e âmbito local documentado.

### Exercício 34

Oito operações com cerca de 128 MiB cada representam aproximadamente 1024 MiB, ou 1 GiB, só para a componente principal do cálculo. O processo, o sistema e os restantes serviços consomem memória adicional. O parâmetro maxmem é um limite da chamada e não é uma medição de memória utilizada.

Nesta execução local, a mediana de três verificações válidas foi 523,2 ms. Mede o percentil 95 de latência e o pico de memória com o volume de autenticação legítima esperado no ambiente de destino. Emite novos registos com o perfil aprovado. Nos registos antigos elegíveis, verifica com os parâmetros guardados e atualiza o registo após autenticação bem-sucedida.

**Critérios:** Estimativa de 1 GiB com margem adicional reconhecida, duas medições pertinentes e atualização após verificação legítima.

### Exercício 35

Na raiz do curso:

    python -B 09-Passwords-e-Cracking/exemplos/detetar_falhas.py

Código completo:

    """Gera alertas de treino a partir de eventos de autenticação fictícios."""

    from collections import Counter, defaultdict
    from dataclasses import dataclass


    @dataclass(frozen=True)
    class Evento:
        segundo: int
        conta: str
        origem: str
        sucesso: bool = False


    def alertas(eventos, janela=300, min_falhas=5, min_contas=4):
        falhas_por_conta = Counter()
        contas_por_origem = defaultdict(set)

        for evento in eventos:
            if evento.sucesso:
                continue
            janela_inicio = evento.segundo // janela * janela
            falhas_por_conta[janela_inicio, evento.conta] += 1
            contas_por_origem[janela_inicio, evento.origem].add(evento.conta)

        for (inicio, conta), falhas in sorted(falhas_por_conta.items()):
            if falhas >= min_falhas:
                yield f"Janela {inicio}s: {conta} teve {falhas} falhas."

        for (inicio, origem), contas in sorted(contas_por_origem.items()):
            if len(contas) >= min_contas:
                yield f"Janela {inicio}s: {origem} teve falhas em {len(contas)} contas."


    def main():
        eventos = [
            Evento(10, "conta-a", "origem-1"),
            Evento(30, "conta-a", "origem-1"),
            Evento(50, "conta-a", "origem-2"),
            Evento(75, "conta-a", "origem-2"),
            Evento(90, "conta-a", "origem-1"),
            Evento(110, "conta-b", "origem-3"),
            Evento(130, "conta-b", "origem-3"),
            Evento(170, "conta-c", "origem-3"),
            Evento(190, "conta-d", "origem-3"),
            Evento(210, "conta-e", "origem-3"),
            Evento(260, "conta-f", "origem-3", sucesso=True),
            Evento(310, "conta-g", "origem-3"),
        ]
        for mensagem in alertas(eventos):
            print(mensagem)


    if __name__ == "__main__":
        main()

Saída real:

    Janela 0s: conta-a teve 5 falhas.
    Janela 0s: origem-3 teve falhas em 4 contas.

Na janela de 0 a menos de 300 segundos, conta-a tem cinco falhas somadas entre origens. As contas distintas com falhas para origem-3 são b, c, d e e. A segunda falha para b repete uma conta, o sucesso é filtrado e a falha a 310 segundos pertence à janela seguinte. Uma VPN partilhada pode concentrar falhas legítimas. Verifica pedidos, registos de MFA, horário e atividade de recuperação.

**Critérios:** Dois alertas corretos, exclusões justificadas, razão concreta para investigar e uso exclusivo de eventos fictícios no laboratório.

### Exercício 36

Primeiro restringe o acesso à cópia e preserva evidências autorizadas, como quem acedeu, quando e a que dados. Depois ativa a resposta a incidentes e avalia o restabelecimento de credenciais e a revogação de sessões das contas afetadas. Revê falhas concentradas por conta, falhas distribuídas, sucessos anómalos e mudanças de fatores ou de dados de recuperação.

Como medidas duradouras, migra para uma função adequada com sal e custo e reforça a autenticação e a recuperação com fatores apropriados. Confirma a configuração efetiva em registos de teste e corre os casos de login, recuperação e expiração de sessão. Revê também a exposição e retenção de exportações e backups.

**Critérios:** Ações de contenção e resposta, duas melhorias duradouras, evidências verificáveis, sinais para triagem e limites da autorização registados.
