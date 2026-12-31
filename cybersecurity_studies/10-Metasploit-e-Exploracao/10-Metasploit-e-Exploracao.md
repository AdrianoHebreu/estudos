# 10 Metasploit na defesa e na deteção

Nesta aula vais interpretar os termos de um relatório que menciona Metasploit, avaliar a exposição a uma vulnerabilidade e correlacionar sinais de rede e de sistema. Revê a tríade CIA no módulo 01, a identificação de serviços no 04 e a distinção entre falha e evidência no 08. Usa apenas os dados fictícios fornecidos para a prática. Qualquer trabalho sobre um sistema exige autorização escrita e um âmbito acordado, conforme o módulo 00.

## Ler os termos da ferramenta

O Metasploit Framework organiza tarefas em módulos. Como defensor, podes encontrar esses termos num relatório de avaliação, numa nota do fornecedor ou num registo de um exercício autorizado. Começa por perguntar que ação foi observada, que sistema contava como alvo e qual é a evidência apresentada. O nome da ferramenta, por si só, não identifica a pessoa ou o processo que produziu um alerta.

| Termo | Significado num relatório | Pergunta para a defesa |
|---|---|---|
| Módulo de exploração | Componente associado ao aproveitamento de uma falha | Que produto, versão e condição estão documentados? |
| Módulo auxiliar | Componente para tarefas complementares, como recolha | Que ação foi observada e que efeitos teve? |
| Payload | Código que um cenário de exploração pretende executar | Há evidência de execução no sistema? |
| Encoder | Componente que altera a representação de dados | Que comportamento foi observado no sistema ou na rede? |
| Sessão | Contexto de comunicação que a ferramenta reporta ter estabelecido | Que origem, destino, hora e nível de acesso são corroborados? |
| Módulo de pós-exploração | Componente que pressupõe acesso prévio | A evidência mostra efeitos adicionais sobre dados ou serviços? |

A designação auxiliar descreve uma categoria. Confirma a ação efetiva antes de inferir o impacto. Num relatório, uma sessão merece tratamento próprio. Guarda o identificador da evidência, a hora e o contexto de autorização. Procura confirmação na telemetria disponível. Uma sessão reportada pela ferramenta e um identificador Windows de início de sessão são artefactos diferentes.

**NOTA:** Esta aula não executa o Metasploit. Para acompanhar o exercício, basta Python e o ficheiro de eventos sintéticos. O catálogo da Rapid7 é a referência para a terminologia.

## Separar exposição de atividade

O resultado de descoberta de um serviço é um inventário inicial. Um serviço acessível é uma superfície a rever. Para determinar se uma falha se aplica, confirma a edição e compilação do sistema, a configuração em vigor e a atualização efetiva, incluindo as substituições que o fornecedor documenta. Regista como obtiveste cada dado e em que data.

| Evidência | Conclusão sustentada | O que ainda precisas de verificar |
|---|---|---|
| Registo de firewall permite uma ligação SMB | Houve tráfego permitido entre as zonas observadas | Versão negociada e configuração do servidor |
| Inventário de versão e atualização incompleto | A exposição continua por confirmar | Aplicabilidade do boletim e estado da correção |
| Configuração afetada e atualização aplicável em falta | A falha aplica-se ao ativo inventariado | Alcance de rede, impacto e prioridade |
| Alerta IDS | Um sensor detetou um padrão de tráfego | Contexto da origem e registos do equipamento |
| Evento de acesso à partilha | Houve uma tentativa de acesso registada | Identidade, sessão Windows e motivo do acesso |
| Alerta de processo ou efeito no sistema | Há uma evidência adicional a investigar | Origem do processo e se o efeito foi autorizado |

Os primeiros três sinais apoiam a gestão de vulnerabilidades. Os restantes apoiam a análise de atividade. Uma vulnerabilidade pode estar confirmada com base no inventário e no boletim, mesmo quando não há incidentes observados. Uma suspeita de incidente exige investigação própria.

## Caso MS17-010 e WannaCry

Em março de 2017, o boletim Microsoft MS17-010 descreveu falhas no servidor SMBv1 do Windows, incluindo vulnerabilidades de execução remota de código. EternalBlue é o nome usado para um exploit associado a esse conjunto de falhas. Em maio de 2017, o WannaCry demonstrou o impacto que uma falha de rede sem correção pode ter quando sistemas afetados conseguem comunicar entre si.

SMB tem usos normais, como partilhar ficheiros. Um registo de tráfego em TCP 445 não indica por si só a versão SMB, a presença de uma vulnerabilidade ou a execução de código. A correção vem da atualização de segurança que se aplica ao sistema e da gestão das versões suportadas. Retira SMBv1 onde for dispensável, após confirmares dependências. Restringe a comunicação entre zonas às origens e destinos que precisam da partilha.

| Situação | Medida defensiva | Evidência de conclusão |
|---|---|---|
| Sistema afetado e atualização em falta | Aplicar atualização adequada e reiniciar quando exigido | Inventário atualizado e estado da instalação |
| SMBv1 ativo e dispensável | Desativar a versão antiga com mudança aprovada | Configuração efetiva e partilhas modernas operacionais |
| SMB atravessa zonas sem necessidade | Restringir regras de firewall e analisar tráfego | Regra aprovada e telemetria da fronteira |
| Sistema antigo com dependência comprovada | Segmentar, limitar acesso e definir data de substituição | Exceção aprovada com prazo, dono e controlo |
| Suspeita fundada de compromisso | Acionar resposta a incidentes e preservar evidências | Linha temporal, decisões e artefactos recolhidos |

O boletim tem valor histórico e ajuda a entender a falha. Para verificar um servidor concreto, usa o catálogo e a documentação da sua edição. A presença de uma atualização que substitui outra pode ser suficiente mesmo que o número do boletim não apareça diretamente no inventário.

**ATENÇÃO:** Planeia a interrupção e valida as partilhas legítimas antes e depois de mudar a configuração. Gere sistemas que perderam suporte através de isolamento e substituição.

## Correlacionar sinais de rede e do equipamento

Usa a mesma referência temporal em todos os registos, de preferência UTC. Confirma que as origens e os destinos são comparáveis entre sensores, pois um proxy ou NAT pode alterar a forma como aparecem. Se a hora ou a origem forem incertas, documenta essa limitação.

| Fonte | Campo útil | Pergunta de triagem |
|---|---|---|
| Firewall | Origem, destino, porta e decisão | A ligação atravessou uma fronteira prevista? |
| IDS | Hora, tipo de alerta e direção | O sinal coincide com a atividade do equipamento? |
| Windows 4624 | Tipo de início de sessão e Logon ID | Foi um início de sessão de rede, tipo 3? |
| Windows 5140 | Partilha, origem e Logon ID | O acesso observado pertence à sessão esperada? |
| Plataforma de endpoint | Processo, utilizador, hora e relação de origem | Existem efeitos fora da atividade normal? |
| Registo de mudanças | Janela, equipamento e responsável | O acesso coincide com o trabalho aprovado? |

Em registos Windows, verifica se a auditoria adequada estava ativa durante a janela. O evento 5140 é gerado na primeira tentativa de acesso à partilha por sessão, conforme a documentação da Microsoft. Se o Logon ID estiver disponível, compara-o entre registos do mesmo equipamento e no contexto do mesmo arranque do sistema. A ausência de registos é compatível com recolha incompleta, filtros ou retenção insuficiente.

MITRE ATT&CK T1210 descreve a exploração de serviços remotos no contexto de movimento lateral. Usa a classificação para documentar a hipótese em análise. Um caso com indicadores insuficientes deve manter essa incerteza no registo.

## Laboratório de análise sem tráfego

A partir da raiz de `cybersecurity_studies`, corre o exemplo Python. O ficheiro `eventos_smb.jsonl` contém registos simplificados que simulam resultados de firewall, IDS e Windows. Os identificadores e horas são fictícios. O esquema serve o exercício e difere dos formatos emitidos por produtos reais.

    python -B 10-Metasploit-e-Exploracao/exemplos/correlacionar_smb.py

O programa agrupa por equipamento e origem e conta registos de partilha até cinco minutos antes ou depois de pelo menos um alerta IDS do grupo. Um acesso conta uma vez mesmo quando há dois alertas próximos. Lê o código em `exemplos/correlacionar_smb.py`.

Saída real da execução local sobre os dados fictícios:

    PC-LEGADO / LAB-POSTO-1: ligação SMB observada.
    SRV-ARQUIVO / LAB-ORIGEM-X: alerta de rede e 1 acesso(s) na janela.
    SRV-FICHEIROS / LAB-SUPORTE: acesso a partilha observado.
    SRV-IMAGEM / LAB-ORIGEM-Y: alerta de rede sem acesso a partilha na janela.

1. O PC-LEGADO tem um registo de ligação. Pede inventário de versão e configuração antes de concluir que o ativo está afetado.
2. Em SRV-ARQUIVO, o alerta das 09:00:20 está a 40 segundos do acesso das 09:01:00. O acesso das 08:53:00 fica fora da janela.
3. No mesmo SRV-ARQUIVO, o evento 4624 das 09:00:42 e o 5140 das 09:01:00 partilham a sessão fictícia 0x21. O programa não usa o identificador. Confirma essa associação ao ler a linha temporal.
4. SRV-FICHEIROS tem um acesso com a referência LAB-42 nos dados fictícios. Confirma se a janela e a origem correspondem à mudança aprovada antes de fechar a análise.
5. Em SRV-IMAGEM, passaram oito minutos entre alerta e acesso. A janela de cinco minutos não os aproxima. Com uma janela de dez minutos, passam a entrar no mesmo resultado.

**DICA:** Uma janela mais larga aumenta as hipóteses de encontrar coincidências e também o ruído. Usa uma diferença temporal coerente com a hipótese e com o atraso observado na recolha.

## Verificar a cobertura da deteção

Antes de usar a ausência de alertas para tomar uma decisão, confirma se tinhas visibilidade. Por exemplo, uma firewall pode registar a porta de destino e omitir a classificação do tráfego. Uma plataforma de recolha pode receber o evento 4624 e perder o 5140 se a política ou o filtro da origem forem diferentes.

| Teste de cobertura | Resultado esperado |
|---|---|
| Importar o ficheiro fictício de eventos | Cada evento conserva a hora, o ativo e a origem |
| Rever o acesso de uma origem de suporte conhecida | A mudança e os registos podem ser associados |
| Rever um alerta com acesso fora da janela | O caso mantém a diferença temporal na nota de triagem |
| Rever uma origem sem eventos recentes | A equipa confirma saúde, horário e retenção do coletor |

Quando alterares uma regra na plataforma de deteção, valida-a com exemplos representativos que incluam eventos normais e coincidências esperadas. Guarda a janela, a versão da regra e os campos de correlação. Usa a ficha LAB-42 como exemplo de contexto operacional que não está na classificação automática.

**NOTA:** Recolhe apenas os metadados necessários. Os acessos a partilhas podem revelar nomes de contas e informação sobre recursos internos.

## Registar e encaminhar o resultado

Distingue no relatório o estado da configuração, a atividade observada e o impacto demonstrado. Para cada afirmação técnica, referencia o inventário, a fonte do fornecedor ou o evento correspondente. Usa uma formulação como a seguinte para identificar o que falta apurar na triagem:

    SRV-ARQUIVO teve um alerta de rede às 09:00:20 UTC.
    O equipamento registou acesso a partilha 40 segundos depois.
    O estado da correção está por verificar.
    Ainda não há evidência de execução de código.

Se houver sinais consistentes de compromisso, encaminha para a equipa de resposta. Preserva a linha temporal e aplica as medidas de contenção autorizadas. Para fechar um achado de configuração, combina evidência da mudança com a verificação de que o serviço legítimo continua operacional. No módulo 14 vais desenvolver o relatório e a classificação do risco.

## Resumo

| Tarefa | O que guardar |
|---|---|
| Interpretar termos do Metasploit | Categoria e ação registada, com fonte |
| Confirmar exposição | Edição, compilação, configuração e atualização |
| Correlacionar sinais | Hora, origem, destino, sensor e evidência do equipamento |
| Encaminhar incidente | Estado de confiança, âmbito e próximos passos |
| Dar a correção por concluída | Estado após mudança e verificação funcional |

## Erros comuns

| Erro | Correção |
|---|---|
| Tratar TCP 445 como prova de SMBv1 | Confirmar configuração ou versão negociada |
| Atribuir um alerta IDS ao Metasploit | Pedir evidência que permita atribuir a atividade |
| Tratar acesso a partilha como prova de execução | Procurar sinais de processo e efeitos no equipamento |
| Assumir cobertura a partir de um registo vazio | Verificar auditoria, retenção e recolha |
| Fechar o achado sem testar o serviço legítimo | Registar estado da correção e verificação funcional |

## Exercícios

**PRATICAR:** Faz os exercícios 37 a 40 no módulo 17.

## Fontes oficiais

- [Rapid7 Metasploit Modules](https://docs.rapid7.com/metasploit/modules/)
- [Rapid7 Metasploit Glossary](https://docs.rapid7.com/metasploit/glossary/)
- [Microsoft Security Bulletin MS17-010](https://learn.microsoft.com/en-us/security-updates/securitybulletins/2017/ms17-010)
- [Microsoft análise do WannaCrypt em maio de 2017](https://www.microsoft.com/en-us/security/blog/2017/05/12/wannacrypt-ransomware-worm-targets-out-of-date-systems/)
- [Microsoft gestão de versões SMB em Windows](https://learn.microsoft.com/en-us/windows-server/storage/file-server/troubleshoot/detect-enable-and-disable-smbv1-v2-v3)
- [Microsoft evento Windows 4624](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624)
- [Microsoft evento Windows 5140](https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/event-5140)
- [MITRE ATT&CK T1210](https://attack.mitre.org/techniques/T1210/)
