# 15 Defesa, deteção e resposta a incidentes

Nesta aula vais definir controlos de reforço de segurança, recolher registos úteis, distinguir a função de um IDS da de um SIEM e transformar sinais técnicos em decisões de resposta. Revê os padrões de autenticação do módulo 09, a correlação de fontes no 10, o menor privilégio no 13 e a verificação de correções no 14. Usa apenas os dados fictícios do laboratório. A prática analisa ficheiros locais e não altera sistemas.

## Reforçar a configuração antes do incidente

O reforço de segurança, ou hardening, reduz a exposição e o impacto de uma falha. Começa pelo inventário e por saber quais os serviços, identidades e fluxos necessários. Define uma configuração de referência para cada tipo de ativo. Aprova alterações, testa o funcionamento legítimo e mantém um processo para rever desvios.

| Área | Controlo | Evidência útil |
|---|---|---|
| Atualizações | Corrigir sistemas e dependências e gerir versões sem suporte | Inventário, versão em execução e reteste |
| Serviços expostos | Desativar serviços desnecessários e restringir administração | Configuração efetiva e decisões de rede observadas |
| Identidades | Separar contas administrativas, usar MFA e aplicar menor privilégio | Papéis efetivos, aprovações e registos de autenticação |
| Fronteiras de rede | Limitar fluxos entre segmentos aos serviços aprovados | Matriz, regras aplicadas e verificações de funcionamento |
| Aplicação e entrega | Proteger segredos e rever código, dependências e imagem | Registo da entrega e identidade do artefacto analisado |
| Continuidade | Proteger cópias de segurança e testar restauro | Evidência de reconstituição e verificação funcional |

Numa mudança de reforço, guarda a configuração anterior e a referência da alteração. Verifica uma operação autorizada e uma operação que deve ser recusada. Por exemplo, a equipa de manutenção continua a administrar a partir do bastião e um posto comum deixa de poder iniciar a mesma comunicação. Confirma igualmente que a telemetria continua a chegar ao destino.

## Preparar registos úteis

Um registo deve ajudar a responder a quem, o quê, quando e onde. Escolhe as fontes que permitem verificar uma hipótese. Por exemplo, uma suspeita de conta comprometida exige mais contexto do que uma contagem de falhas. Compara o serviço, a origem, os resultados de MFA, a sessão e a atividade posterior quando esses dados estiverem disponíveis.

| Fonte | Dados a recolher | Primeira utilização |
|---|---|---|
| Autenticação e identidade | Conta, resultado, sessão, origem e MFA | Entender tentativas e alterações de acesso |
| Aplicação | Operação, recurso, decisão e ID de pedido | Confirmar acesso ou ação efetiva |
| Firewall e proxy | Origem, destino, serviço e decisão | Identificar o percurso e o ponto de controlo |
| IDS de rede | Regra, sensor, fluxo e hora | Adicionar contexto independente da aplicação |
| Endpoint | Processo, conta e dispositivo | Verificar atividade no sistema |
| Gestão de mudanças | Aprovador, ativo e janela | Reconhecer operações previstas |

Mantém a hora do evento e a hora de receção. Usa UTC para a linha temporal e acompanha desvios dos relógios. Protege os registos em trânsito e na retenção. Limita privilégios para ler, alterar ou apagar evidência e evita recolher passwords, tokens ou grandes volumes de conteúdo que não são necessários à investigação.

**DICA:** Monitoriza a própria recolha. A interrupção de uma fonte pode justificar um alerta de saúde. Distingue a queda de volume, a falha do coletor e um filtro novo antes de avaliar o que aconteceu no ativo.

## Distinguir IDS IPS e SIEM

| Componente | Papel | Limite |
|---|---|---|
| IDS | Observa tráfego ou atividade e gera alertas | Um alerta indica uma regra ou condição observada |
| IPS | Pode intervir no tráfego quando está no percurso e configurado para isso | Verifica o veredicto e o efeito nos serviços legítimos |
| SIEM | Recolhe, normaliza e cruza fontes, e encaminha alertas | O resultado depende da cobertura, dos dados e das regras |

Um IDS de rede como Suricata pode produzir eventos JSON no formato EVE. Campos como `flow_id` e `alert.signature_id` ajudam a localizar o fluxo e a regra. Em Suricata, a ação associada ao alerta pode ser diferente do veredicto final do pacote. Para saber se houve bloqueio, consulta o modo de operação, o veredicto quando disponível e o registo do ponto de controlo.

O SIEM, ou sistema de gestão de informações e eventos de segurança, pode normalizar esses alertas e cruzá-los com autenticação e aplicação. Preserva a referência ao evento original. Um sensor tem visibilidade do percurso que observa e a cifragem pode limitar a inspeção do conteúdo. A confirmação de uma operação pede evidência da aplicação ou do equipamento.

## Traduzir deteção em hipóteses

Escreve a regra como uma condição verificável. Decide a fonte, os campos, a janela, o limiar e o procedimento de triagem. Regista como verificas que a regra apanha o caso de interesse e como tratas resultados legítimos. Analisa a qualidade dos dados antes de ajustar o limiar.

| Tema do curso | Sinal de deteção | Controlo que reduz o risco |
|---|---|---|
| Falhas de autenticação | Sequência de falhas, acesso bem-sucedido e contexto anómalo | MFA e limitação de tentativas |
| Condições inseguras na aplicação | Erros anómalos e decisões de autorização | Consultas parametrizadas e autorização no servidor |
| Dependências e imagens | Inventário afetado e alertas de componentes | Gestão de atualizações e revisão do artefacto |
| Alteração de privilégios | Grupo alterado sem aprovação correspondente | Menor privilégio e acesso temporário auditado |
| Comunicação para gestão | Tráfego admitido fora da matriz | Segmentação e identidade de administração dedicada |

A estratégia DET0463 do MITRE ATT&CK associa padrões de tentativas de autenticação à hipótese T1110. Uma investigação pode também considerar T1078, uso indevido de contas válidas, se existir evidência de utilização anómala. Mantém o mapeamento como hipótese até confirmares contexto com as fontes adequadas.

## Laboratório de correlação local

Executa o script a partir da raiz de `cybersecurity_studies`. O ficheiro `eventos_incidente.jsonl` contém registos fictícios normalizados. Os eventos 4625 representam falhas de início de sessão e os 4624 representam sucessos. As linhas IDS são dados de treino inspirados em campos de telemetria e não são exportações EVE.

    python -B 15-Defesa-Deteccao-e-Resposta/exemplos/correlacionar_incidente.py

O programa elimina repetições idênticas pelo ID atribuído no laboratório. Para cada sucesso, conta falhas com a mesma conta, origem e ativo dentro dos cinco minutos anteriores, incluindo os limites da janela. Anexa alertas IDS da mesma origem e ativo nesse intervalo. O limiar de investigação é três falhas. O sinal IDS acrescenta contexto.

Saída real no ambiente local:

    Eventos recebidos: 11
    Eventos únicos: 10
    EV-04 / SRV-PORTAL / U-ANA: investigar
      falhas na janela: 3 [EV-01, EV-02, EV-03]
      alertas IDS na janela: 1 [IDS-01]
    EV-07 / SRV-PORTAL / U-BRUNO: abaixo do limiar
      falhas na janela: 2 [EV-05, EV-06]
      alertas IDS na janela: 0 [-]

- EV-04 tem três falhas entre as 09:00 e as 09:02 UTC. IDS-01 coincide em origem e ativo. IDS-02 tem o mesmo destino, mas origem diferente.
- EV-07 tem duas falhas únicas desde as 09:05 UTC. EV-06 foi recebido duas vezes. EV-08 ocorreu às 09:04:50 e fica fora da janela, apesar de surgir no fim do ficheiro.
- Um caso abaixo do limiar continua sujeito aos restantes controlos. A regra de treino descreve só a sequência e a granularidade especificadas.

Em produção, usa uma chave de deduplicação que inclua a identidade da fonte ou do coletor quando os IDs não forem globais. Considera eventos atrasados, reinícios, nomes de ativos inconsistentes e endereços de origem que passam por NAT ou proxy. Uma sequência próxima no tempo e um alerta sem informação de conta podem corresponder a utilizadores diferentes.

## Validar uma regra antes de a ativar

Uma regra de triagem precisa de um caso esperado, um caso normal e um cenário em que faltam dados. Antes de a ativar num SIEM, aplica a mesma versão aos registos de treino. Guarda a janela, o limiar, as fontes e o responsável pela revisão.

| Caso de validação | Resultado a rever |
|---|---|
| Três falhas únicas seguidas de sucesso | Encaminhar para triagem com a evidência correspondente |
| Duas falhas e uma repetição de ingestão | Contar apenas as duas falhas únicas |
| Alerta IDS do mesmo ativo com origem diferente | Preservar o alerta sem o associar àquela sessão |
| Origem de autenticação sem eventos recentes | Investigar a cobertura antes de concluir sobre atividade |

Compara o volume e o tipo de alertas antes e depois de mudar um limiar. A variante com dois eventos chama a atenção para EV-07. Avalia se essa alteração ajuda a equipa de triagem no contexto do serviço e regista as situações legítimas observadas. Mede também atrasos de receção para perceber quando vale a pena reavaliar uma janela.

**NOTA:** Uma regra de avaliação pode gerar alertas inicialmente sem executar contenção. Acrescenta uma decisão humana ou um procedimento aprovado antes de automatizares alterações com impacto em contas ou serviços.

## Responder com papéis e critérios de recuperação

A NIST SP 800-61 Rev. 3 integra a resposta a incidentes nas funções do CSF 2.0. Governação, identificação e proteção ajudam a preparar. Deteção, resposta e recuperação orientam o tratamento da ocorrência. Os resultados da análise alimentam a melhoria de controlos e procedimentos.

| Etapa de trabalho | Decisão e evidência |
|---|---|
| Triagem | Determinar âmbito, impacto possível, qualidade dos dados e responsável |
| Contenção | Aplicar uma medida autorizada para limitar o dano e acompanhar os efeitos |
| Correção e erradicação | Tratar a causa confirmada e reduzir meios de acesso ainda ativos |
| Recuperação | Validar a operação legítima, a telemetria e os critérios de reabertura |
| Revisão posterior | Registar causas, lições, alterações e responsáveis |

Para EV-04, guarda os IDs, a hora e a origem observada. Pede à equipa de identidade o resultado de MFA e a identificação da sessão. Pede à equipa do portal evidência de operações efetuadas nessa sessão. Se houver evidência suficiente e autorização, restringe ou revoga a sessão suspeita com o menor impacto possível. Preserva as evidências de acordo com o plano e regista a decisão.

Usa `exemplos/ficha_incidente.md` para reunir os factos, as lacunas e as medidas. Para recuperar, confirma que a via suspeita foi tratada, que a autenticação legítima e o serviço funcionam e que os registos chegam ao SIEM. Define quem monitoriza e que sinal leva a reabrir o caso.

**ATENÇÃO:** Mantém um responsável pela comunicação durante a resposta. Comunica o impacto que a evidência sustenta e identifica o que continua em investigação.

## Resumo

| Tarefa | Resultado esperado |
|---|---|
| Reforçar a segurança | Configuração de referência e verificação funcional |
| Recolher registos | Eventos úteis, protegidos, normalizados e com boa cobertura |
| Interpretar IDS | Regra e fluxo observados com limites explícitos |
| Criar uma correlação SIEM | Chaves, janela, limiar, evidência e procedimento de triagem |
| Responder e recuperar | Decisões aprovadas, evidência preservada e serviço validado |

## Erros comuns

| Erro | Correção |
|---|---|
| Contar a repetição de um evento como nova tentativa | Deduplicar com uma chave adequada |
| Associar dois sinais só porque têm o mesmo destino | Confirmar tempo, origem, conta e contexto |
| Assumir que um IDS bloqueou tráfego | Confirmar modo, veredicto e ponto de controlo |
| Ignorar a perda de uma fonte de registos | Verificar a saúde do coletor e a cobertura |
| Encerrar quando o alerta desaparece | Validar a causa tratada, a recuperação e a monitorização |

## Exercícios

**PRATICAR:** Faz os exercícios 57 a 60 no módulo 17.

## Fontes oficiais

- [CIS Control 4 configuração segura de ativos e software](https://cas8.docs.cisecurity.org/en/latest/source/Controls4/)
- [CISA orientações de registos e visibilidade](https://www.cisa.gov/sites/default/files/2024-02/Joint-Guidance-Identifying-and-Mitigating-LOTL_V3508c.pdf#page=12)
- [Suricata formato EVE JSON](https://docs.suricata.io/en/suricata-8.0.4/output/eve/eve-json-format.html)
- [Microsoft evento Windows 4625](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4625)
- [Microsoft evento Windows 4624](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624)
- [MITRE ATT&CK estratégia de deteção DET0463](https://attack.mitre.org/detectionstrategies/DET0463/)
- [MITRE ATT&CK estratégia de deteção de abuso de contas válidas](https://attack.mitre.org/detectionstrategies/DET0560/)
- [NIST SP 800-61 Rev. 3 resposta a incidentes](https://csrc.nist.gov/pubs/sp/800/61/r3/final)
- [NIST Cybersecurity Framework 2.0](https://csrc.nist.gov/pubs/cswp/29/the-nist-cybersecurity-framework-csf-20/final)
