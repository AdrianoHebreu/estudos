### Exercício 37

| Registo | O que sustenta | Evidência adicional |
|---|---|---|
| Firewall permitiu TCP 445 | A ligação passou pela fronteira observada | Identificação do serviço, configuração e versão SMB |
| Alerta IDS | O sensor classificou o tráfego segundo uma regra | Direção, contexto e registos do sistema na janela |
| Sessão referida em relatório | A ferramenta reportou uma sessão à hora indicada | Evidência de quem autorizou, origem, destino e efeito corroborado |

Nenhum dos três registos, isoladamente, confirma execução de código. O âmbito deste exercício é a análise dos três registos fictícios.

**Critérios:** Três conclusões proporcionais à evidência, três verificações concretas e âmbito registado.

### Exercício 38

Na raiz do curso:

    python -B 10-Metasploit-e-Exploracao/exemplos/correlacionar_smb.py

Código completo:

    """Resume eventos fictícios de SMB sem contactar qualquer sistema."""

    import json
    from collections import defaultdict
    from datetime import datetime, timedelta
    from pathlib import Path


    def ler_eventos(ficheiro):
        with ficheiro.open(encoding="utf-8") as entrada:
            for linha in entrada:
                evento = json.loads(linha)
                evento["hora"] = datetime.fromisoformat(evento["hora"])
                yield evento


    def resumir(eventos, janela=timedelta(minutes=5)):
        grupos = defaultdict(list)
        for evento in eventos:
            grupos[evento["ativo"], evento["origem"]].append(evento)

        for (ativo, origem), grupo in sorted(grupos.items()):
            alertas = [e["hora"] for e in grupo if e["tipo"] == "alerta_ids"]
            acessos = [e["hora"] for e in grupo if e["tipo"] == "partilha_5140"]
            correlacionados = sum(
                any(abs(acesso - alerta) <= janela for alerta in alertas)
                for acesso in acessos
            )

            if correlacionados:
                detalhe = f"alerta de rede e {correlacionados} acesso(s) na janela"
            elif alertas:
                detalhe = "alerta de rede sem acesso a partilha na janela"
            elif acessos:
                detalhe = "acesso a partilha observado"
            elif any(e["tipo"] == "fluxo_smb_permitido" for e in grupo):
                detalhe = "ligação SMB observada"
            else:
                detalhe = "outros registos"

            yield f"{ativo} / {origem}: {detalhe}."


    if __name__ == "__main__":
        ficheiro = Path(__file__).with_name("eventos_smb.jsonl")
        for resultado in resumir(ler_eventos(ficheiro)):
            print(resultado)

Saída real com cinco minutos:

    PC-LEGADO / LAB-POSTO-1: ligação SMB observada.
    SRV-ARQUIVO / LAB-ORIGEM-X: alerta de rede e 1 acesso(s) na janela.
    SRV-FICHEIROS / LAB-SUPORTE: acesso a partilha observado.
    SRV-IMAGEM / LAB-ORIGEM-Y: alerta de rede sem acesso a partilha na janela.

Em SRV-ARQUIVO, o acesso das 09:01:00 está a 40 segundos do alerta das 09:00:20. O acesso anterior, às 08:53:00, dista 7 minutos e 20 segundos. Em SRV-IMAGEM, o acesso das 09:13:00 fica a oito minutos do alerta. Em SRV-FICHEIROS, confirma a referência LAB-42 antes de tratar a atividade como prevista. Não há alerta IDS registado para esse grupo.

Numa cópia do programa, muda o argumento predefinido de `timedelta(minutes=5)` para `timedelta(minutes=10)`. Na execução local com dez minutos, mudam estas duas linhas:

    SRV-ARQUIVO / LAB-ORIGEM-X: alerta de rede e 2 acesso(s) na janela.
    SRV-IMAGEM / LAB-ORIGEM-Y: alerta de rede e 1 acesso(s) na janela.

A correlação usa origem, equipamento e tempo. O Logon ID é um campo distinto que podes usar na validação manual. O aumento da janela faz entrar mais acessos no resultado e pode juntar eventos independentes.

**Critérios:** Diferenças temporais certas, dois resultados alterados explicados, mudança LAB-42 reconhecida como contexto a verificar e âmbito local documentado.

### Exercício 39

O responsável pelo serviço aprova uma janela de mudança. A equipa de operações confirma a edição do sistema, instala a atualização aplicável ou a que a substitui e reinicia se necessário. Até à correção, limita o acesso SMB às origens estritamente necessárias. Inventaria o cliente antigo, avalia a migração dele para SMB moderno e agenda a retirada de SMBv1.

Como evidências, guarda o estado efetivo da atualização, o estado de SMBv1 após a mudança e o resultado de uma verificação funcional da partilha pelos clientes autorizados. Se o acesso legítimo ficar indisponível, aciona o plano acordado com o dono do serviço. Uma exceção temporária mantém o isolamento, tem prazo e fica registada. A atualização e a gestão da dependência continuam a ser ações distintas.

**Critérios:** Atualização aplicável, medida temporária, plano para a dependência, três evidências, autor, janela de mudança e procedimento de recuperação.

### Exercício 40

Uma nota possível:

    Ativo: SRV-ARQUIVO. Origem observada: LAB-ORIGEM-X.
    09:00:20 UTC: alerta IDS de SMB.
    09:00:42 UTC: início de sessão de rede 4624, ID 0x21.
    09:01:00 UTC: evento 5140 de partilha, ID 0x21.
    Estado da atualização: por verificar.
    Ação: equipa de resposta revê sensor e evidência do endpoint.

O intervalo e a sessão Windows permitem priorizar a análise. A associação entre alerta de rede e atividade do equipamento ainda precisa de confirmação. A equipa de resposta recolhe contexto da sessão, registos de criação de processos e efeitos no sistema. Uma sequência coerente com execução inesperada reforçaria a hipótese, depois de excluir a atividade autorizada. A confirmação da atualização e a investigação do incidente seguem em paralelo.

**Critérios:** Horas UTC, evidências e limites corretos, sem alegar execução de código, com próximo passo, responsável e âmbito definidos.
