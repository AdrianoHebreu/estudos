# Relatório de referência da auditoria defensiva

Este relatório demonstra como escrever a entrega do projeto. LAB-AUT-16 representa uma aprovação fictícia. O relatório combina saídas reais de análise estática sobre os ficheiros do curso com análise real de registos deliberadamente fictícios.

## Resumo executivo

O manifesto do laboratório declara quatro serviços ligados à rede interna est-lab e nenhuma entrada de publicação de portas. Na variante inicial do projeto de treino, foram observadas depuração ativa e ausência de um utilizador sem privilégios explícito no Dockerfile. As duas condições deixaram de aparecer no reteste estático da variante corrigida. A gestão do aviso de saúde ficou separada e a configuração em execução fica por confirmar neste projeto.

## Âmbito e limites

| Campo | Referência |
|---|---|
| Aprovação | LAB-AUT-16, exemplo fictício |
| Infraestrutura | Modelo renderizado de 00-Introducao/laboratorio/docker-compose.yml |
| Artefactos | Pastas antes e depois do módulo 12 e amostra de registos do módulo 15 |
| Métodos | Compose config, análise estática de código, texto e Dockerfile, correlação local |
| Fora do âmbito | Produção, sistemas externos, contas reais e operações sobre serviços ativos |

## Achados

### P16-01 Depuração ativa na configuração inicial

- **Ativo e evidência:** `antes/configuracao.py`, linha 4, regra `lab.curso-debug-ativo` no Semgrep 1.190.0. Referência EV-16-02.
- **Condição e impacto:** A atribuição ativa depuração. Se este perfil for usado numa entrega, pode aumentar a informação técnica disponibilizada pela aplicação. O efeito de uma resposta da aplicação não foi medido.
- **Correção e responsável:** A equipa de aplicação desativa a depuração no perfil de entrega.
- **Reteste RT-16-01:** A análise de `depois/configuracao.py` terminou sem erros e sem correspondências. O ficheiro consta da cobertura. Correção confirmada no ficheiro. A validação do perfil efetivo fica a cargo da equipa de aplicação antes de qualquer entrega.

### P16-02 Utilizador do contentor sem restrição explícita na variante inicial

- **Ativo e evidência:** `antes/Dockerfile`, regra `DS-0002` no Trivy 0.77.0. Referência EV-16-03.
- **Condição e impacto:** O Dockerfile inicial não fixa um utilizador sem privilégios. Executar como root no contentor aumenta os efeitos possíveis sobre os recursos acessíveis ao processo. Esta evidência não demonstra privilégios de root no host.
- **Correção e responsável:** A equipa de plataforma define `USER 10001:10001` e verifica as permissões dos recursos usados.
- **Reteste RT-16-02:** A análise do Dockerfile da variante depois já não contém DS-0002. O aviso DS-0026 continua, confirmando também que houve análise do Dockerfile. Correção confirmada na configuração. A confirmação do UID efetivo num artefacto de entrega deve seguir o procedimento do módulo 12.

## Observações e limites de cobertura

| ID | Resultado | Interpretação |
|---|---|---|
| EV-16-01 | Rede interna, quatro serviços, zero entradas de portas publicadas | Resultado do manifesto, sem conclusão sobre o estado ativo |
| EV-16-04 | Um marcador de treino encontrado pela regra de Gitleaks 8.30.1 | Dado fictício, relatório redigido e deteção esperada |
| EV-16-05 | EV-04 sinalizado com três falhas e um alerta IDS | Triagem sobre registos simulados, sem incidente real |
| RT-16-03 | Python e Dockerfile constam da análise depois | Cobertura suficiente para a comparação estática prevista |

## Seguimento

A prioridade imediata neste exercício é conservar as correções nas versões entregues e confirmar que os perfis de execução correspondem aos artefactos revistos. A equipa de plataforma regista uma decisão própria para DS-0026 de acordo com o tipo de processo. A equipa de deteção mantém EV-16-05 como caso de teste e valida a sua regra com outras amostras antes de aplicá-la num SIEM real.
