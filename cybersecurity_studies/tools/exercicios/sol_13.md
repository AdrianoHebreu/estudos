### Exercício 49

| Identidade | Acesso permitido | Operação a recusar |
|---|---|---|
| Operador | Ler registos do serviço sob a sua responsabilidade | Alterar a configuração ou apagar registos |
| Administrador | Reiniciar o serviço no ativo aprovado durante a janela | Administrar outro ativo ou reiniciar fora da janela |
| Aplicação | Ler encomendas no recurso atribuído | Alterar dados ou gerir permissões da base |

Para fechar o acesso temporário, verifica a expiração, a retirada da atribuição e o estado das sessões ou tokens que possam continuar a vigorar. Guarda um registo de auditoria e comprova que a operação administrativa é recusada após o fim da janela.

**Critérios:** Três papéis com operação e ativo delimitados, três negações verificáveis e controlo de expiração explícito.

### Exercício 50

Na raiz do curso:

    python -B 13-Pos-Exploracao-e-Escalada/exemplos/rever_privilegios.py

Código completo:

    """Revê registos fictícios de privilégios e segmentação, sem fazer alterações."""

    import json
    from datetime import datetime, timedelta
    from pathlib import Path


    def hora(evento):
        return datetime.fromisoformat(evento["hora"])


    def chave_sessao(evento):
        return evento["ativo"], evento["conta"], evento["sessao"]


    def sessoes_privilegiadas(eventos):
        logons = {
            chave_sessao(e): e for e in eventos if e["codigo"] == 4624
        }
        for evento in eventos:
            if evento["codigo"] != 4672:
                continue
            logon = logons.get(chave_sessao(evento))
            if logon and timedelta(0) <= hora(evento) - hora(logon) <= timedelta(minutes=1):
                yield evento


    def autorizacao_corresponde(evento, registo):
        campos = ("pedido", "executor", "conta", "grupo")
        if any(evento[campo] != registo[campo] for campo in campos):
            return False

        inicio = datetime.fromisoformat(registo["inicio"])
        fim = datetime.fromisoformat(registo["fim"])
        return inicio <= hora(evento) < fim


    def rever_privilegios(dados):
        eventos = dados["eventos"]
        sessoes = list(sessoes_privilegiadas(eventos))
        grupos = dados["grupos_criticos"]

        for evento in eventos:
            if evento["codigo"] != 4728 or evento["grupo"] not in grupos:
                continue

            autorizada = any(
                autorizacao_corresponde(evento, registo)
                for registo in dados["autorizacoes"]
            )
            posteriores = [
                sessao["id"] for sessao in sessoes
                if sessao["conta"] == evento["conta"]
                and sessao["ativo"] in grupos[evento["grupo"]]
                and timedelta(0) <= hora(sessao) - hora(evento) <= timedelta(minutes=10)
            ]
            estado = "autorização correspondente" if autorizada else "sem autorização correspondente"
            contexto = ", ".join(posteriores) or "sem sessão correlacionada"
            yield f"{evento['id']} / {evento['conta']}: {estado} [{contexto}]"


    def chave_fluxo(fluxo):
        return fluxo["origem"], fluxo["destino"], fluxo["servico"]


    def rever_segmentacao(dados):
        permitidos = {chave_fluxo(fluxo) for fluxo in dados["fluxos_permitidos"]}
        for fluxo in dados["observacoes_rede"]:
            origem, destino, servico = chave_fluxo(fluxo)
            esperado = "permitido" if chave_fluxo(fluxo) in permitidos else "bloqueado"
            observado = fluxo["decisao"]
            estado = "coerente" if esperado == observado else "divergência"
            yield f"{fluxo['id']} / {origem} > {destino} / {servico}: {estado}"
            yield f"  previsto: {esperado}, observado: {observado}"


    if __name__ == "__main__":
        ficheiro = Path(__file__).with_name("registos_laboratorio.json")
        dados = json.loads(ficheiro.read_text(encoding="utf-8"))
        for mensagem in rever_privilegios(dados):
            print(mensagem)
        for mensagem in rever_segmentacao(dados):
            print(mensagem)

Saída real da verificação de identidade:

    E01 / U-ALICE: autorização correspondente [E04]
    E02 / U-BRUNO: sem autorização correspondente [E07]
    E08 / U-CARLA: sem autorização correspondente [sem sessão correlacionada]

E01 tem pedido, executor, membro, grupo e hora compatíveis. O acesso tem o par E03 e E04, sessão 0x51. E02 usa o número de pedido de Alice para uma alteração da conta Bruno. Os eventos E06 e E07 formam o par da sessão 0x52 e justificam recolher contexto. Em E08, Carla tem um pedido para a sua conta e o grupo certo, mas a mudança ocorreu depois do fim da janela.

E05 não tem um 4624 correspondente no ficheiro. Isso limita a correlação nesta amostra e não demonstra que a atividade seja aprovada ou suspeita. O programa procura atribuição de privilégios a uma sessão posterior. Para comprovar a utilização do direito, procura evidência de uma operação sobre o recurso.

**Critérios:** Três decisões explicadas, dois pares corretos, exclusão de E05 justificada, distinção entre atribuição e utilização, âmbito local registado.

### Exercício 51

Executa o programa indicado no exercício 50. Saída real da parte de rede:

    F01 / BASTIAO > GESTAO / administracao: coerente
      previsto: permitido, observado: permitido
    F02 / POSTOS > GESTAO / administracao: divergência
      previsto: bloqueado, observado: permitido
    F03 / APP > DADOS / consulta: divergência
      previsto: permitido, observado: bloqueado

F01 corresponde à matriz. Continua a ser necessário confirmar a identidade e a autorização do serviço. F02 alarga a exposição do plano de gestão. Revê no ponto de controlo a regra efetiva, a classificação das zonas e o serviço. F03 pode afetar disponibilidade porque impede uma consulta de negócio prevista. Verifica a política nas fronteiras e a confirmação no serviço de dados antes de alterar a configuração.

Para fechar, confirma que a via autorizada BASTIAO para GESTAO funciona e que POSTOS para GESTAO é recusada. Para F03, confirma que APP consegue fazer a consulta autorizada e que as operações fora do seu papel continuam recusadas. Guarda as regras e observações após a mudança.

**Critérios:** Três comparações certas, distinção entre exposição e indisponibilidade, fronteiras verificadas e testes positivos e negativos dentro do âmbito.

### Exercício 52

Uma nota possível:

    09:01:00 UTC: E02 acrescentou U-BRUNO ao grupo de administração.
    O pedido LAB-013 foi aprovado para U-ALICE.
    09:06:00 UTC: E06 registou um início de sessão de U-BRUNO.
    09:06:01 UTC: E07 registou privilégios especiais na mesma sessão.
    F02 registou tráfego POSTOS para GESTAO permitido fora da matriz.
    Falta evidência que associe o fluxo a uma identidade ou sessão.

A equipa de identidade verifica o executor e o pedido. Se a atribuição for indevida, remove-a e revê a necessidade de terminar sessões autorizadamente. O fecho exige evidência de retirada efetiva e do estado da sessão. A equipa de rede restringe a via indevida após aprovação, confirma a recusa em POSTOS e a disponibilidade das vias previstas.

F02 pertence à telemetria de uma fronteira de rede e não contém a identidade de U-BRUNO, uma sessão de sistema ou sequer uma hora comparável. Pede a origem concreta e dados de firewall e do serviço antes de estabelecer uma relação.

**Critérios:** Factos com horas quando disponíveis, ausência de atribuição indevida, duas medidas proporcionais, responsáveis e evidência de fecho.
