### Exercício 53

Resumo executivo possível:

> Na versão de homologação do Portal Lab observou-se que um leitor de uma unidade podia ver o título e a data reservados de um relatório de outra unidade. A equipa do portal deve aplicar a autorização por unidade e verificar a recusa da leitura indevida e o funcionamento da leitura legítima.

| Campo | Solução |
|---|---|
| Âmbito | LAB-AUT-14, homologação e contas de treino |
| Ativo | PORTAL-LAB, área de relatórios, LAB-1.0 |
| Evidência | EV-00, conta U01 e metadados de relatório de U02 |
| Impacto e limite | Divulgação limitada de metadados, sem evidência de alteração, indisponibilidade ou impacto noutro sistema |
| Correção | Autorização por unidade verificada no servidor |
| Reteste | A recusa entre unidades e o acesso na própria unidade funcionam na versão corrigida |

**Critérios:** Resumo compreensível, referência de autorização, achado sustentado e distinção entre impacto observado e hipóteses.

### Exercício 54

Vetor e saída real do cálculo de referência:

    CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:L/VI:N/VA:N/SC:N/SI:N/SA:N
    CVSS-B: 5,3 (Média)

PR:L porque já é necessária uma conta normal de leitura. VC:L porque a premissa deste exercício limita a exposição a alguns metadados. SC:N porque o exercício não estabelece perda de confidencialidade noutro sistema. Carga de trabalho, exposição, valor dos dados e possibilidade de contenção podem mudar a prioridade da equipa. Regista a justificação operacional separadamente.

**Critérios:** Versão, grupo, vetor e pontuação corretos, razões adequadas para PR, VC e SC e dois fatores de prioridade.

### Exercício 55

Na raiz do curso:

    python -B 14-Relatorio-e-Gestao/exemplos/rever_fecho.py

Código completo:

    """Revê evidência fictícia de revalidação sem alterar o estado de achados."""

    import json
    from pathlib import Path


    def avaliar_revalidacao(achado, revalidacao):
        if any(achado[c] != revalidacao[c] for c in ("ativo", "controlo")):
            return ["ativo ou controlo diferente do achado"]
        if revalidacao["versao"] != achado["versao_alvo"]:
            return ["versão diferente da indicada para revalidação"]

        pendencias = []
        for caso, esperado in achado["casos_esperados"].items():
            observado = revalidacao["casos"].get(caso)
            if not observado or not observado.get("prova"):
                pendencias.append(f"{caso}: falta evidência")
                continue
            if observado["resultado"] != esperado:
                resultado = observado["resultado"]
                pendencias.append(f"{caso}: esperado {esperado}, observado {resultado}")

        return pendencias


    def main():
        ficheiro = Path(__file__).with_name("registo_reteste.json")
        registo = json.loads(ficheiro.read_text(encoding="utf-8"))
        achado = registo["achado"]

        for revisao in registo["revalidacoes"]:
            pendencias = avaliar_revalidacao(achado, revisao)
            if pendencias:
                print(f"{revisao['id']}: pendente")
                for motivo in pendencias:
                    print(f"  {motivo}")
            else:
                print(f"{revisao['id']}: evidência pronta para revisão de fecho")


    if __name__ == "__main__":
        main()

Saída real:

    R14-01: pendente
      leitura_outra_unidade: falta evidência
    R14-02: pendente
      leitura_unidade_propria: esperado permitida, observado recusada
    R14-03: evidência pronta para revisão de fecho

R14-01 fica pendente por falta da verificação de leitura entre unidades. R14-02 fica pendente porque perdeu a função legítima. R14-03 tem os dois resultados previstos e referências para revisão, EV-04 e EV-05. Antes de encerrar, o responsável confirma que as evidências são autênticas e correspondem ao portal, aos perfis e à versão efetiva. Uma versão diferente obriga a corrigir a identificação e revalidar a evidência ou a retestar o artefacto aprovado.

**Critérios:** Três estados justificados, verificação do conteúdo e contexto das provas, tratamento correto de versão diferente e decisão de fecho atribuída.

### Exercício 56

Exemplo de âmbito. LAB-AUT-14 autoriza a verificação de acessos com contas fictícias U01 e U02 em PORTAL-LAB homologação, entre as 10:00 e as 11:00 UTC. Produção, contas reais e operações de alteração estão excluídas. A equipa interrompe a atividade ao encontrar dados inesperados ou ao observar degradação. Identifica o aprovador e o contacto de escalada antes da abertura da janela.

Minuta para revisão:

> Equipa de segurança do Portal Lab,
>
> Na avaliação LAB-AUT-14 em homologação, a evidência EV-00 indicou que uma conta de leitura de U01 recebeu título e data reservados de um relatório de U02 na versão LAB-1.0. O identificador do achado é P14-01. A observação ficou limitada a metadados fictícios.
>
> Podemos disponibilizar a evidência saneada pelo canal seguro que indicarem. Pedimos confirmação de receção e o contacto da equipa que acompanhará a validação e a correção.

Num caso aplicável em Portugal, consulta a Lei do Cibercrime consolidada e a Instrução Técnica n.º 01/2026 do CNCS. Segue o processo e os destinatários que se apliquem, incluindo a comunicação ao CERT.PT nos casos abrangidos pelo procedimento. Guarda o registo da coordenação e controla o acesso à evidência.

**Critérios:** Âmbito, exclusão e paragem explícitos, mensagem curta com versão, impacto e canal seguro, referência portuguesa e nenhum envio de treino.
