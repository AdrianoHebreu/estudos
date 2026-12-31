# 13 Pós-exploração e escalada de privilégios

Nesta aula vais analisar sinais que surgem após um acesso inicial, distinguir elevações autorizadas de mudanças suspeitas e verificar o menor privilégio e a segmentação. Revê autenticação e autorização no módulo 01, os registos de autenticação no 09 e a correlação de fontes no 10. A prática usa apenas ficheiros fictícios do laboratório. Qualquer trabalho sobre um sistema exige autorização escrita e um âmbito acordado.

## Distinguir acesso inicial de efeitos posteriores

Na ótica da defesa, a pós-exploração é o período em que importa descobrir o que aconteceu depois do acesso inicial. Identifica que recursos a conta alcançou, que permissões recebeu, que sessões ficaram ativas e que efeitos foram observados. Regista cada conclusão com a fonte e a hora. A existência de um alerta justifica investigação e não demonstra, por si só, que houve um efeito.

| Situação | O que muda | Pergunta para a defesa |
|---|---|---|
| Escalada vertical | A identidade passa a ter permissões superiores | Quem concedeu ou ativou o privilégio e para quê? |
| Acesso horizontal indevido | A identidade chega a dados ou ações fora da atribuição | A autorização foi avaliada para aquele recurso? |
| Movimento lateral | A atividade estende-se a outro sistema | A identidade, a origem e o acesso eram esperados? |
| Persistência | Um meio de acesso continua disponível depois da sessão inicial | Que contas, permissões ou aplicações mudaram? |

A escalada de privilégios e o movimento lateral são objetivos distintos no MITRE ATT&CK. Uma mudança de grupo pode permitir acesso elevado no mesmo sistema. Uma ligação a outro ativo pode acontecer com uma identidade que já tinha direitos. Para aplicar um controlo, identifica o limite que foi atravessado e que política o deveria proteger.

## Aplicar o menor privilégio

O princípio é dar a cada utilizador, serviço ou aplicação apenas o acesso necessário à sua tarefa. Descreve a operação, a duração, o recurso e o responsável. Uma conta de serviço que lê dados em nome de uma aplicação pode precisar de uma permissão distinta da usada por quem administra a base de dados.

| Identidade | Necessita de | Controlo a aplicar |
|---|---|---|
| Operador de suporte | Ler registos de um serviço | Papel de leitura limitado aos ativos que suporta |
| Administrador de manutenção | Gerir um serviço numa janela aprovada | Conta dedicada e acesso temporário aos ativos autorizados |
| Aplicação de consulta | Ler dados das encomendas | Identidade de serviço exclusiva e operações de leitura |
| Equipa de resposta | Recolher evidências de ativos atribuídos | Acesso auditado, limitado e separado da administração habitual |

Verifica permissões efetivas, incluindo grupos aninhados, papéis herdados e identidades de aplicações. Um grupo cujo nome sugere leitura pode herdar escrita de outro papel. Revê também os direitos de conceder permissões a terceiros. Quem pode aprovar a sua própria elevação pode contornar a intenção do processo de aprovação.

1. Associa cada direito a uma tarefa e a um responsável.
2. Usa contas dedicadas para administração e autenticação multifator onde aplicável.
3. Concede o privilégio quando necessário e define a expiração, o executor e o recurso autorizado.
4. Confirma a retirada do direito quando termina a janela. Revê também sessões e tokens já emitidos, conforme a plataforma e a política do serviço.
5. Regista justificações e revê permissões permanentes, contas antigas e acessos de emergência.

**DICA:** Testa duas operações por papel. Uma deve mostrar que a tarefa atribuída funciona. A outra deve mostrar que uma ação fora dessa atribuição é recusada.

## Verificar a segmentação

Segmenta para limitar que origens conseguem iniciar comunicações com zonas sensíveis. Distingue a rede de postos, as aplicações, os dados e o plano de gestão. Um bastião ou posto de administração é um ponto controlado para acesso de gestão. Aplica também autorização na aplicação ou serviço, pois a posição na rede não comprova a identidade ou a permissão necessária.

A matriz seguinte é o contrato do laboratório para fluxos iniciados. A sua orientação é relevante. Trata separadamente o retorno de uma ligação já estabelecida, de acordo com o comportamento da firewall.

| Origem | Destino | Serviço | Política esperada |
|---|---|---|---|
| BASTIAO | GESTAO | administracao | Permitir com identidade e janela autorizadas |
| POSTOS | GESTAO | administracao | Bloquear |
| APP | DADOS | consulta | Permitir com identidade de serviço e direitos de leitura |
| Outras combinações | Conforme inventário | Conforme inventário | Bloquear até existir autorização explícita |

Confirma onde se aplica a política. Pode haver firewall de rede, filtragem no equipamento e políticas na plataforma de contentores ou de cloud. Uma regra escrita só é útil quando está ativa no percurso certo. Regista o resultado do ponto de controlo, a regra, a origem e o destino observados. Testa cada sentido relevante e distingue uma autorização indevida de um bloqueio que interrompe uma operação necessária.

**NOTA:** Um registo de fluxo permitido sustenta que aquele ponto de controlo deixou passar tráfego. Consulta os registos do serviço para saber se houve autenticação, autorização ou operação sobre dados.

## Ler registos de identidade e de rede

| Sinal | Interpretação | Confirmação |
|---|---|---|
| Windows 4728 | Membro adicionado a um grupo global de segurança | Ator, membro, grupo e pedido válido |
| Windows 4729 | Membro removido de um grupo global de segurança | Data de retirada e acessos que ainda possam existir |
| Windows 4624 | Início de sessão bem-sucedido | Tipo de sessão, conta e equipamento |
| Windows 4672 | Privilégios especiais atribuídos a um novo início de sessão | Mesmo contexto de sessão e atividade esperada |
| Firewall permitiu um fluxo | A fronteira registou uma autorização de rede | Matriz de fluxos, origem real e registos do serviço |

O programa cruza um 4624 e um 4672 pelo equipamento, pela conta e pelo Logon ID. Num ambiente real, verifica também o contexto do sistema e do arranque, a proximidade temporal e a sincronização dos relógios. As contas de serviço e a conta SYSTEM podem gerar eventos 4672 esperados. Mantém o contexto necessário para distinguir a atividade prevista de uma anomalia.

Numa alteração de grupo, o executor é quem fez a mudança. O membro é quem recebeu o direito. Usa identificadores estáveis, como SIDs em registos Windows, quando estiverem disponíveis no ambiente autorizado. Para cruzar a alteração do diretório com uma sessão no servidor, usa a identidade, o grupo relevante para o ativo e os horários. Esse cruzamento não demonstra que o novo direito causou a sessão ou que foi usado para uma ação posterior.

## Laboratório de correlação local

Executa o script a partir da raiz de `cybersecurity_studies`. O ficheiro `registos_laboratorio.json` contém eventos de identidade, duas aprovações fictícias e três observações de firewall normalizadas. O programa lê os ficheiros e imprime o resultado da comparação.

    python -B 13-Pos-Exploracao-e-Escalada/exemplos/rever_privilegios.py

Na primeira parte, a autorização tem de corresponder ao pedido, executor, membro e grupo. A hora da alteração deve estar a partir do início e antes do fim da janela. Para a correlação, o exemplo aceita o 4672 até um minuto após o 4624 emparelhado e procura uma sessão no ativo abrangido até dez minutos após a mudança de grupo.

Saída real da parte de identidade sobre os dados fictícios:

    E01 / U-ALICE: autorização correspondente [E04]
    E02 / U-BRUNO: sem autorização correspondente [E07]
    E08 / U-CARLA: sem autorização correspondente [sem sessão correlacionada]

- Em E01, o pedido LAB-013 corresponde a U-ALICE, ao executor e ao grupo. A mudança ocorre no início da janela. A sessão E04 partilha equipamento, conta e Logon ID com E03.
- Em E02, o pedido existe, mas foi aprovado para U-ALICE. O membro alterado é U-BRUNO. A sessão E07 está associada a E06 e merece investigação.
- Em E08, o pedido LAB-014 para U-CARLA terminou às 09:14 UTC. A mudança foi registada às 09:15. O programa não encontrou uma sessão correspondente na amostra.
- E05 é um 4672 da conta SYSTEM. A amostra não inclui um 4624 com a mesma chave e esse evento não entra nos resultados. Verifica a cobertura antes de generalizar esta exclusão.

Na segunda parte, o programa compara a decisão do registo com a lista de fluxos esperados. Tudo o que está fora dessa lista tem como resultado esperado bloqueado. É uma comparação de registos com política, sem aplicar regras.

Saída real da parte de segmentação:

    F01 / BASTIAO > GESTAO / administracao: coerente
      previsto: permitido, observado: permitido
    F02 / POSTOS > GESTAO / administracao: divergência
      previsto: bloqueado, observado: permitido
    F03 / APP > DADOS / consulta: divergência
      previsto: permitido, observado: bloqueado

F02 é uma permissão fora da política. F03 é um bloqueio incompatível com a operação prevista. Confirma as regras no ponto de controlo, o serviço real e a atribuição das zonas. F01 só comprova coerência na decisão de rede. A autorização individual para administração depende dos controlos de identidade.

## Encaminhar uma suspeita

1. Preserva os identificadores de eventos, relógios e fontes antes de alterar o estado. Se houver atividade a causar dano, segue o procedimento autorizado para contenção imediata.
2. Confirma o grupo, o membro, quem executou a mudança e a aprovação que se aplica ao recurso e à janela.
3. Correlaciona com os registos do equipamento e do serviço. Procura ações efetivas antes de concluir que o privilégio foi usado.
4. Coordena a retirada de acesso não autorizado e a revisão de sessões com a equipa de identidade. Verifica efeitos em serviços partilhados.
5. Aciona a equipa de rede para confirmar a regra de F02 e testar a limitação. Investiga F03 separadamente como possível falha de disponibilidade.
6. Regista a decisão, o responsável e a evidência de verificação posterior. A semelhança temporal entre uma mudança de grupo e um fluxo de rede não identifica por si só o mesmo agente.

**ATENÇÃO:** Fecha a investigação com evidência do direito efetivamente revogado, da sessão tratada quando aplicável e dos fluxos legítimos ainda operacionais.

## Caso Midnight Blizzard

Em janeiro de 2024, a Microsoft descreveu um incidente em que uma conta de teste antiga, sem MFA, foi comprometida e em que uma aplicação OAuth de teste tinha acesso elevado ao ambiente empresarial. A equipa explicou, na sua publicação para equipas de resposta, que era necessário rever permissões e atividade das aplicações, para além das contas de utilizador.

O caso mostra por que motivo as fronteiras entre teste e produção devem existir também na identidade. Inventaria relações entre ambientes, limita permissões de aplicações ao recurso necessário e acompanha as alterações de concessões. Protege contas antigas e termina acessos quando deixam de servir uma tarefa.

## Resumo

| Tarefa | Resultado esperado |
|---|---|
| Reduzir privilégios | Papéis limitados por tarefa, recurso e janela |
| Rever mudanças | Ator, membro, grupo, autorização e hora |
| Correlacionar sessões | Evidência do início de sessão e do privilégio atribuído |
| Verificar segmentação | Comparação entre política e decisões observadas |
| Encaminhar um incidente | Factos, incertezas, responsáveis e evidência de fecho |

## Erros comuns

| Erro | Correção |
|---|---|
| Usar a existência de um pedido como aprovação | Confirmar executor, membro, grupo e período |
| Tratar 4672 como prova de escalada indevida | Correlacionar com o início de sessão, a conta e a atividade |
| Inferir autorização só por origem de rede | Verificar também identidade e permissão sobre o recurso |
| Concluir que uma regra funciona ao ler a configuração | Confirmar decisões observadas nos percursos autorizados |
| Dar a revogação por concluída ao remover um grupo | Verificar direitos efetivos e sessões já iniciadas |

## Exercícios

**PRATICAR:** Faz os exercícios 49 a 52 no módulo 17.

## Fontes oficiais

- [NIST SP 800-53 Rev. 5 e controlo AC-6](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final)
- [NIST SP 800-207 Zero Trust Architecture](https://csrc.nist.gov/pubs/sp/800/207/final)
- [CISA segmentação de rede](https://www.cisa.gov/sites/default/files/publications/layering-network-security-segmentation_infographic_508_0.pdf#page=1)
- [MITRE ATT&CK escalada de privilégios TA0004](https://attack.mitre.org/tactics/TA0004/)
- [MITRE ATT&CK movimento lateral TA0008](https://attack.mitre.org/tactics/TA0008/)
- [Microsoft auditoria de grupos de segurança](https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/audit-security-group-management)
- [Microsoft evento Windows 4624](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624)
- [Microsoft evento Windows 4672](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4672)
- [Microsoft análise de Midnight Blizzard](https://www.microsoft.com/en-us/security/blog/2024/01/25/midnight-blizzard-guidance-for-responders-on-nation-state-attack/)
