### Exercício 41

| Alerta | Ferramenta e ativo | Observação | Confirmação |
|---|---|---|---|
| N-01 | Nikto, WEB-01 | Resposta sem X-Content-Type-Options | Política do portal e resposta da mesma rota |
| P-13 | Nuclei, WEB-03 | HTTP 200 e título genérico | Origem do conteúdo, encaminhamento e controlo de acesso |
| G-21 | Greenbone/OpenVAS, SRV-02 | Inferência a partir de um banner | Revisão do pacote em execução e boletim aplicável |

O rótulo alta descreve a severidade atribuída pelo relatório fictício. O QoD 30 descreve a qualidade associada à deteção baseada num banner que não identifica de forma fiável a revisão com correções.

**Critérios:** Três observações com a confirmação adequada, distinção correta entre severidade e QoD e âmbito fictício registado.

### Exercício 42

Na raiz do curso:

    python -B 11-Scanners-de-Vulnerabilidades/exemplos/resumir_triagem.py

Código completo:

    """Agrupa alertas fictícios e apresenta as decisões registadas pelo analista."""

    import json
    from collections import Counter, defaultdict
    from pathlib import Path


    def chave(registo):
        return registo["ativo"], registo["superficie"], registo["controlo"]


    def resumir(relatorio):
        grupos = defaultdict(list)
        for alerta in relatorio["alertas"]:
            grupos[chave(alerta)].append(alerta)

        revisoes = {}
        for revisao in relatorio["revisoes"]:
            referencia = chave(revisao)
            if referencia in revisoes or referencia not in grupos:
                raise ValueError(f"Revisão sem grupo único: {referencia}")
            revisoes[referencia] = revisao["estado"]

        print(f"Alertas recebidos: {len(relatorio['alertas'])}")
        print(f"Grupos para triagem: {len(grupos)}")

        totais = Counter()
        for referencia, alertas in sorted(grupos.items()):
            ativo, superficie, controlo = referencia
            estado = revisoes.get(referencia, "por verificar")
            totais[estado] += 1
            ids = ", ".join(sorted(alerta["id"] for alerta in alertas))
            print(f"{ativo} / {superficie} / {controlo}: {estado} [{ids}]")

        for estado, quantidade in sorted(totais.items()):
            print(f"{estado}: {quantidade}")


    if __name__ == "__main__":
        ficheiro = Path(__file__).with_name("relatorio_laboratorio.json")
        resumir(json.loads(ficheiro.read_text(encoding="utf-8")))

Saída real:

    Alertas recebidos: 6
    Grupos para triagem: 4
    SRV-02 / HTTPS servidor web / LAB-PACOTE-1: falso positivo [G-21, P-12]
    SRV-04 / HTTPS consola / TLS-VALIDADE: por verificar [G-22]
    WEB-01 / HTTPS /entrada / CABECALHO-XCTO: confirmado [N-01, P-11]
    WEB-03 / HTTPS /relatorio / LAB-PAGINA-1: inconclusivo [P-13]
    confirmado: 1
    falso positivo: 1
    inconclusivo: 1
    por verificar: 1

N-01 e P-11 referem o mesmo controlo na mesma rota de WEB-01. G-21 e P-12 referem a mesma condição no serviço web de SRV-02. Os identificadores ligam cada grupo às observações que lhe deram origem. SRV-04 ainda não tem revisão. WEB-03 já foi revisto e a evidência é ambígua.

**Critérios:** Seis alertas, quatro grupos, dois pares com os identificadores corretos e distinção entre revisão ausente e inconclusiva.

### Exercício 43

Hipótese inicial: o banner 2.4.10 poderia indicar que a condição LAB-PACOTE-1 se aplicava ao serviço. Os dois alertas dependem do mesmo banner. A fonte independente é o inventário do serviço em execução, que identifica lab-httpd 2.4.10-7.lab2. O boletim fictício LAB-2025-01 confirma a correção nessa revisão. Classifica como falso positivo para o ativo, serviço e revisão verificados.

Uma mudança de versão, de serviço ou de revisão do boletim pode invalidar a decisão. Define um responsável e uma data de revisão da anotação. Risco aceite exige que a condição exista e que haja aprovação documentada para manter a exposição residual.

**Critérios:** Hipótese e fonte partilhada identificadas, revisão e boletim corretos, âmbito definido, condições de reabertura e distinção entre falso positivo e risco aceite.

### Exercício 44

Mantém o achado confirmado com verificação da remediação pendente. A execução posterior ficou sem cobertura para a rota de interesse. Pede à equipa da aplicação ou à equipa responsável pelo proxy que confirme a regra implantada e forneça uma evidência correspondente à resposta original.

1. Confirma o mesmo ativo, rota e contexto de autenticação.
2. Verifica se o perfil inclui o teste e se a execução terminou para essa rota.
3. Confirma o cabeçalho na resposta após implantação ou através de uma evidência equivalente da configuração efetiva dessa rota.

Fecha quando houver cobertura comparável e evidência de que o controlo está aplicado à resposta para a qual tinha sido confirmado o achado.

**Critérios:** Achado mantém estado, lacuna de cobertura explicitada, três verificações, dono e critério de fecho.
