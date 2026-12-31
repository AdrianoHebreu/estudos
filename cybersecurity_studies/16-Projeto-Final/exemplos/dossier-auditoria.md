# Dossier da auditoria defensiva

Preenche uma cópia desta ficha. Associa a folha de autorização do módulo 14 e usa os identificadores abaixo para manter a relação entre o relatório e a evidência.

## Âmbito e execução

| Campo | Registo |
|---|---|
| Referência e aprovação | LAB-AUT-16 ou referência equivalente, responsável e data |
| Âmbito | Manifesto do laboratório e pastas de treino explicitamente incluídas |
| Exclusões | Sistemas externos, outras redes e contentores, contas e dados reais |
| Janela e contacto | Hora de início e fim em UTC, contacto e critério de paragem |
| Métodos | Revisão estática, análise local de registos e reteste em variantes didáticas |

## Evidência

| ID | Artefacto e versão | Explicação a preencher |
|---|---|---|
| EV-16-01 | Manifesto Compose | Redes, ligações e entradas de portas publicadas |
| EV-16-02 | Configuração Python antes | Regra Semgrep, linha e configuração observada |
| EV-16-03 | Dockerfile antes | Regra Trivy, configuração e limite da conclusão |
| EV-16-04 | Configuração de treino | Regra Gitleaks, valor redigido e classificação |
| EV-16-05 | Registos fictícios | Regra de correlação, resultado e limitações |

Para cada evidência guarda data, ferramenta, versão, origem, comando ou procedimento e resultado resumido. Guarda apenas a evidência necessária para a decisão.

## Achado e plano de correção

| Campo | Registo |
|---|---|
| Identificador, título e estado | |
| Ativo, variante e controlo esperado | |
| Evidência e impacto condicionado | |
| Restrições da avaliação | |
| Prioridade e justificação | |
| Mudança, responsável e prazo | |
| Método e critério do reteste | |

Duplica a ficha de achado para condições diferentes. Trata dados de treino intencionais como observações do âmbito e separa os sinais que pertencem à triagem.

## Reteste

| ID | Controlo e nova variante | Resultado previsto | Observado | Estado e responsável |
|---|---|---|---|---|
| RT-16-01 | Semgrep, configuração depois | A declaração de depuração ativa deixa de corresponder à regra | | |
| RT-16-02 | Trivy, Dockerfile depois | DS-0002 deixa de constar no relatório | | |
| RT-16-03 | Preservação de cobertura | Semgrep analisa o ficheiro e Trivy analisa o Dockerfile previsto | | |

Associa as saídas à versão e às opções usadas antes e depois. Regista separadamente a disponibilidade da confirmação em execução. Fecha o relatório com o resumo executivo, o estado atual, os riscos residuais e o responsável por cada seguimento.
