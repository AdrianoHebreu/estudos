### Exercício 57

| Alteração | Responsável | Evidência |
|---|---|---|
| Restringir administração à via aprovada | Equipa de rede | Regra aplicada, bastião permitido e posto comum recusado |
| Substituir a conta partilhada por acessos individuais com MFA e direitos limitados | Equipa de identidade | Papéis, registos de aprovação e autenticação por conta |
| Centralizar os registos com retenção e acesso adequados | Equipa de monitorização | Evento de teste presente e alerta quando a recolha se interrompe |

Valida que o operador autorizado mantém acesso a partir do bastião e que a administração a partir de um posto comum fica bloqueada. Regista o ativo, a janela de mudança e a autorização. A equipa responsável pela aplicação confirma que as funções normais do portal continuam disponíveis.

**Critérios:** Três controlos, donos e evidência por controlo, teste permitido, teste recusado e âmbito de treino.

### Exercício 58

Na raiz do curso:

    python -B 15-Defesa-Deteccao-e-Resposta/exemplos/correlacionar_incidente.py

Código completo:

    """Exemplo de correlação sobre registos fictícios, sem consultar a rede."""

    import json
    from datetime import datetime, timedelta
    from pathlib import Path


    def ler_eventos(ficheiro):
        por_id = {}
        recebidos = 0

        with ficheiro.open(encoding="utf-8") as entrada:
            for linha in entrada:
                if not linha.strip():
                    continue
                recebidos += 1
                evento = json.loads(linha)
                referencia = evento["id"]
                if referencia in por_id and por_id[referencia] != evento:
                    raise ValueError(f"Eventos diferentes com o mesmo identificador: {referencia}")
                por_id[referencia] = evento

        eventos = [
            dict(evento, instante=datetime.fromisoformat(evento["hora"]))
            for evento in por_id.values()
        ]
        return recebidos, sorted(eventos, key=lambda evento: (evento["instante"], evento["id"]))


    def listar_ids(eventos):
        return ", ".join(evento["id"] for evento in eventos) or "-"


    def correlacionar(eventos, minutos=5, limiar=3):
        janela = timedelta(minutes=minutos)
        for sucesso in eventos:
            if sucesso["tipo"] != "autenticacao_sucesso":
                continue

            fim = sucesso["instante"]
            vizinhos = [
                evento for evento in eventos
                if fim - janela <= evento["instante"] <= fim
                and evento["ativo"] == sucesso["ativo"]
                and evento["origem"] == sucesso["origem"]
            ]
            falhas = [
                evento for evento in vizinhos
                if evento["tipo"] == "autenticacao_falha"
                and evento["conta"] == sucesso["conta"]
            ]
            alertas = [evento for evento in vizinhos if evento["tipo"] == "alerta_ids"]

            estado = "investigar" if len(falhas) >= limiar else "abaixo do limiar"
            yield f"{sucesso['id']} / {sucesso['ativo']} / {sucesso['conta']}: {estado}"
            yield f"  falhas na janela: {len(falhas)} [{listar_ids(falhas)}]"
            yield f"  alertas IDS na janela: {len(alertas)} [{listar_ids(alertas)}]"


    if __name__ == "__main__":
        ficheiro = Path(__file__).with_name("eventos_incidente.jsonl")
        recebidos, eventos = ler_eventos(ficheiro)
        print(f"Eventos recebidos: {recebidos}")
        print(f"Eventos únicos: {len(eventos)}")
        for mensagem in correlacionar(eventos):
            print(mensagem)

Saída real com limiar de três falhas:

    Eventos recebidos: 11
    Eventos únicos: 10
    EV-04 / SRV-PORTAL / U-ANA: investigar
      falhas na janela: 3 [EV-01, EV-02, EV-03]
      alertas IDS na janela: 1 [IDS-01]
    EV-07 / SRV-PORTAL / U-BRUNO: abaixo do limiar
      falhas na janela: 2 [EV-05, EV-06]
      alertas IDS na janela: 0 [-]

A segunda cópia de EV-06 repete o mesmo evento e acrescenta zero falhas. EV-08 ocorreu dez segundos antes do início da janela de EV-07. IDS-02 tem a mesma hora aproximada e o mesmo destino de EV-04, mas vem de outra origem. Apenas IDS-01 entra na correlação de EV-04.

Para comparar, usa uma cópia local que chame `correlacionar(eventos, limiar=2)`. EV-04 mantém a decisão. A saída real para EV-07 passa a:

    EV-07 / SRV-PORTAL / U-BRUNO: investigar
      falhas na janela: 2 [EV-05, EV-06]
      alertas IDS na janela: 0 [-]

O limiar reduzido acrescenta um caso que merece triagem segundo essa regra. A saída não confirma se ele representa um incidente.

**Critérios:** Contagem de 11 entradas e 10 eventos únicos, três exclusões fundamentadas, alteração do estado de EV-07 explicada e limites da correlação registados.

### Exercício 59

IDS-01 regista que o sensor observou uma condição associada à sua regra. A ação do alerta por si só não comprova o veredicto final de um pacote ou fluxo. Confirma o modo do sensor, o veredicto quando existe e os registos da fronteira. O SIEM aproxima IDS-01 e EV-04 por hora, ativo e origem. A conta está do lado do registo de autenticação.

Pede ao serviço de identidade o contexto de MFA e à aplicação os pedidos ligados à sessão. Podes mapear a hipótese de tentativas repetidas a T1110, sem a tratar como conclusão. Para detetar falta de telemetria, acompanha o último evento esperado, o estado do coletor e o atraso de entrega. Uma origem partilhada reduz a confiança na associação entre eventos de rede e a conta.

**Critérios:** Distingue alerta, ação e veredicto, indica chaves corretas, acrescenta duas fontes, trata ATT&CK como hipótese e propõe um controlo de disponibilidade da recolha.

### Exercício 60

Uma ficha possível:

    Caso: IR-LAB-15. Estado: em triagem.
    EV-04: início de sessão de U-ANA às 09:03 UTC.
    EV-01 a EV-03: três falhas na mesma origem e ativo.
    IDS-01: condição observada no percurso de rede.
    Falta confirmar o resultado de MFA e a atividade da sessão.
    Identidade e operação do portal são os responsáveis pela validação.

A equipa de resposta preserva as referências e valida o alerta com identidade e operação. Perante indícios suficientes, a equipa de identidade pode restringir ou revogar a sessão suspeita após aprovação. Regista a decisão, o impacto e a hora. A operação confirma que o acesso legítimo e o serviço foram restabelecidos e que os registos continuam a chegar.

Define uma revisão do alerta do coletor ou o enriquecimento da regra com resultados de MFA e sessão quando disponíveis. Mantém monitorização durante o período acordado e reabre se surgirem sinais semelhantes ou se a telemetria ficar indisponível.

**Critérios:** Factos e lacunas separados, medida proporcional com responsável e aprovação, evidência de recuperação e melhoria concreta de monitorização.
