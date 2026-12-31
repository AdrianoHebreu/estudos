# 11 Scanners de vulnerabilidades e triagem

Nesta aula vais ler resultados de Nikto, Nuclei e Greenbone/OpenVAS, juntar alertas repetidos e distinguir um falso positivo de um achado por confirmar. Revê a descoberta de serviços no módulo 04, a configuração web no 06 e os limites da evidência no 10. Trabalha com os relatórios fictícios do laboratório. Uma análise de sistemas exige autorização escrita e um âmbito acordado, conforme o módulo 00.

## Da observação ao achado

Um scanner executa verificações sobre o que consegue observar a partir da posição e das permissões que tem. Cada verificação tem uma condição de deteção. Um alerta pode resultar da presença de um cabeçalho, de um número de versão, de uma resposta que corresponde a um padrão ou da identificação de um pacote instalado.

Começa por ler três elementos da linha. Identifica o ativo e o serviço, localiza a observação concreta e descobre como a ferramenta passou da observação para a conclusão. Por exemplo, uma ferramenta conseguiu ler um cabeçalho HTTP com uma versão. A presença de uma falha depende da revisão efetivamente instalada, da configuração e da regra que foi aplicada.

| Evidência disponível | O que sustenta | O que falta confirmar |
|---|---|---|
| Cabeçalho Server | A resposta apresentou um nome ou uma versão | Produto em execução e revisão com correções |
| HTTP 200 | O servidor ou intermediário devolveu sucesso HTTP | Conteúdo e origem da resposta |
| Ausência de um cabeçalho | O campo faltava na resposta observada | Requisito, percurso e condições da resposta |
| Pacote instalado | Há uma versão inventariada no ativo | Aplicabilidade do boletim e versão em execução |
| Resultado vazio com erro | A recolha ficou incompleta | Cobertura e estado do controlo |

Regista também a execução original. A data, o perfil, a versão da ferramenta, a revisão dos testes ou do feed e a cobertura permitem comparar resultados posteriores. Dois relatórios recolhidos em condições diferentes podem produzir números diferentes sem que o estado do ativo tenha mudado.

## O que procurar em cada ferramenta

| Ferramenta | Que trabalho costuma apoiar | O que ler primeiro |
|---|---|---|
| Nikto | Revisão de servidores web e da configuração observável | Mensagem, caminho, referência e tipo de observação |
| Nuclei | Verificações configuradas em templates | Identificador do template, correspondência, severidade e local observado |
| Greenbone/OpenVAS | Gestão de avaliações e resultados de testes de vulnerabilidade | Host, serviço, teste, evidência, severidade e QoD |

No Nikto há linhas que servem para inventário. Identificar um software ou observar uma resposta ajuda a decidir o que rever. Determinar se existe uma falha exige contexto. Confirma também se a resposta é do serviço pretendido ou de um proxy intermediário.

No Nuclei, o identificador liga o alerta ao template. Lê o que os matchers reconhecem e distingue deteção de produto, indicação por versão e observação direta de um controlo. Uma correspondência genérica, como uma resposta de sucesso com um título comum, pode vir de uma página de recurso do portal. Guarda a versão da regra e os campos de evidência disponíveis no relatório.

Na Greenbone, QoD, ou Quality of Detection, representa a qualidade associada ao método de deteção numa escala de 0 a 100. Uma deteção remota por banner e um teste autenticado de inventário podem ter QoD diferentes. Um QoD elevado descreve a qualidade atribuída ao método e deve ser lido com a sua evidência. A severidade descreve uma dimensão diferente. Regista ambas quando existirem.

**NOTA:** Os exemplos desta aula foram normalizados manualmente. Os nomes de campos do ficheiro de treino não representam o formato de exportação de nenhum dos três produtos.

## Atribuir um estado com fundamento

| Estado | Quando usar | O que guardar |
|---|---|---|
| Por verificar | Ainda não houve revisão suficiente | Fonte e próxima ação |
| Inconclusivo | A revisão encontrou evidência insuficiente ou ambígua | Limite da evidência e verificação em falta |
| Confirmado | A evidência sustenta a condição concreta no ativo | Condição, âmbito e fonte da confirmação |
| Falso positivo | Uma fonte fiável contradiz a condição que a ferramenta atribuiu ao ativo | Evidência que contradiz o alerta |
| Corrigido | Uma verificação após a mudança demonstra que a condição deixou de se aplicar | Mudança, cobertura e evidência posterior |
| Risco aceite | A condição existe e o responsável aceita a exposição residual por um período | Aprovação, prazo e controlo compensatório |

Chama falso negativo ao caso em que a falha existe, mas a verificação não a assinala. A falta de credenciais, um serviço filtrado, um template excluído e a falha de ligação são razões para rever a cobertura. Regista separadamente a falta de evidência sobre um ativo. O relatório deve permitir saber se a verificação aconteceu.

**DICA:** Uma confirmação independente testa a premissa que causou o alerta. Para uma inferência por versão, consulta o inventário e o boletim do fornecedor. Para uma regra de configuração, consulta a política e uma evidência correspondente à mesma rota, ativo e estado de autenticação.

## Verificar antes de fechar ou corrigir

1. Confirma o âmbito, o ativo e a execução. Liga o identificador do relatório ao serviço e ao percurso observados.
2. Guarda a evidência original e identifica se veio de uma inferência ou de uma observação direta. Evita transportar dados sensíveis para a descrição do achado.
3. Procura uma fonte independente. Usa inventário do serviço em execução, estado da configuração, documentação do equipamento ou uma captura autorizada da resposta normal.
4. Regista a decisão, o responsável e os limites da evidência. Dois resultados que usam o mesmo banner continuam a depender da mesma observação.
5. Se o achado for confirmado, propõe a correção e a verificação da mudança. Se a descrição estiver errada, limita a exceção à condição e ao ativo confirmados.
6. Compara os resultados posteriores com a execução inicial. Confirma a cobertura e documenta qualquer alteração de perfil, origem ou autenticação.

Em distribuições que aplicam backports, o fornecedor pode corrigir uma falha mantendo o número de versão base a montante. O pacote tem a sua revisão da distribuição. Compara a revisão completa do produto em execução com o boletim correspondente. Ter instalado um pacote recente não comprova que o processo antigo já foi substituído.

Quando a ferramenta suporta notas ou exceções, indica a referência de evidência e uma data de revisão. Evita uma exclusão geral só para reduzir o número de alertas. Um falso positivo para um ativo, data ou revisão não serve como decisão automática para os restantes.

## Laboratório de triagem local

A partir da raiz de `cybersecurity_studies`, executa o programa Python. O ficheiro `relatorio_laboratorio.json` contém seis alertas fictícios e três decisões previamente registadas por um analista. O programa junta resultados pela combinação de ativo, superfície e controlo, mantendo os identificadores originais.

    python -B 11-Scanners-de-Vulnerabilidades/exemplos/resumir_triagem.py

O programa apresenta decisões que já constam dos dados. Quando falta revisão, mantém o grupo por verificar. A revisão independente está descrita no próprio ficheiro. A correlação de resultados ajuda a evitar trabalho repetido e deve manter separados os serviços ou as condições que são diferentes.

Saída real da análise local sobre os dados fictícios:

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

| Grupo | Evidência no exemplo | Próximo passo |
|---|---|---|
| SRV-02 | Duas ferramentas leem o mesmo banner. Inventário e boletim fictício confirmam a revisão corrigida | Registar a fundamentação e rever se o pacote ou feed mudar |
| SRV-04 | O excerto aponta validade expirada sem certificado nem hora de recolha | Pedir evidência do certificado, nome de serviço e hora UTC |
| WEB-01 | A política exige o cabeçalho e a resposta arquivada mostra a sua ausência | Corrigir na camada que responde pela rota e rever a resposta |
| WEB-03 | O HTTP 200 e o título comum deixam a validação em aberto | Rever encaminhamento e controlo de acesso com o dono do portal |

Em WEB-01, o estado confirmado refere-se à ausência do cabeçalho exigido na resposta observada. O impacto para utilizadores deve ainda ser avaliado. Em SRV-02, a classe alta veio dos alertas iniciais. A decisão de falso positivo aplica-se à revisão do serviço naquela avaliação.

### Quando uma nova execução vem vazia

Imagina que, depois de uma mudança em WEB-01, o relatório deixa de mostrar CABECALHO-XCTO. A execução posterior seguiu para um ecrã de entrada diferente e a rota original ficou fora da cobertura. Antes de fechar o achado, confirma que o endereço, a rota, o contexto de sessão e a verificação correspondem aos da avaliação inicial. Pede a resposta arquivada da rota corrigida ou uma evidência equivalente da configuração efetiva.

| Comparação | Razão |
|---|---|
| Mesmo serviço, percurso e contexto | Confirma que as respostas dizem respeito ao mesmo controlo |
| Perfil, regras e revisão do feed | Explica a ausência de uma verificação no segundo relatório |
| Falhas e componentes sem cobertura | Distingue lacunas de recolha de uma remediação demonstrada |
| Configuração efetiva após mudança | Liga o resultado à correção que a equipa aplicou |

Antes de comparar dois relatórios já exportados, confirma também os filtros usados para os gerar. Um limiar de QoD ou de severidade pode esconder resultados que continuam no relatório original. Guarda a versão integral autorizada e documenta o filtro aplicado à vista que enviaste para remediação.

Se várias equipas partilham a operação, encaminha cada verificação para quem detém a evidência. A equipa de infraestrutura confirma o pacote em execução. A equipa responsável pelo portal confirma o cabeçalho na resposta. A equipa de segurança regista a decisão e o prazo de revisão.

## Caso Log4Shell e dependências indiretas

O aviso da Apache para CVE-2021-44228 identifica `log4j-core` como o componente afetado. Uma aplicação que inclua apenas `log4j-api`, sem `log4j-core`, não está afetada por essa vulnerabilidade específica. Uma referência ao nome Log4j numa página ou num manifesto pode ser um indício. Verifica o componente e a versão efetivamente distribuídos, incluindo dependências transitivas ou componentes incluídos num pacote maior.

Para encerrar a revisão, compara o inventário do artefacto implantado com o boletim aplicável e guarda a evidência da atualização. O módulo 12 retoma o inventário de dependências e imagens.

## Relatar e priorizar

A severidade técnica, a confiança na evidência e a prioridade operacional são dimensões distintas. Se o relatório enviar uma pontuação CVSS, guarda também a versão, o vetor e a sua fonte quando disponíveis. Avalia exposição de rede, criticidade do ativo, dados e controlos já implementados. O módulo 14 desenvolve a classificação do risco e o relatório.

O registo de um achado deve permitir retomar a investigação depois. Inclui referência original, âmbito observado, conclusão atual, condição em falta quando houver incerteza, responsável, medida proposta e verificação prevista.

## Resumo

| Tarefa | Resultado esperado |
|---|---|
| Ler um alerta | Identificar ativo, teste, observação e inferência |
| Agrupar duplicados | Conservar todos os resultados de origem |
| Confirmar ou rejeitar | Sustentar a decisão com evidência independente |
| Tratar ausência de resultados | Registar lacunas, falhas e limites da cobertura |
| Fechar após correção | Comparar a mesma condição com evidência da mudança |

## Erros comuns

| Erro | Correção |
|---|---|
| Tomar uma versão de banner pela revisão instalada | Confirmar pacote, execução e boletim do fornecedor |
| Usar a severidade como medida de confiança | Ler o método de deteção e a evidência |
| Contar duas ferramentas como duas provas independentes | Comparar as observações subjacentes |
| Fechar um alerta porque deixou de aparecer | Confirmar a cobertura e a configuração após a mudança |
| Tratar risco aceite como falso positivo | Registar condição real, controlo e aprovação com prazo |

## Exercícios

**PRATICAR:** Faz os exercícios 41 a 44 no módulo 17.

## Fontes oficiais

- [Nikto visão geral e documentação](https://github.com/sullo/nikto/wiki/Overview-%26-Description)
- [ProjectDiscovery estrutura dos templates Nuclei](https://docs.projectdiscovery.io/templates/structure)
- [Greenbone análise de dados e qualidade de deteção](https://docs.greenbone.net/OPENVAS-SECURITY-INTELLIGENCE-Manual/en/analyzing-data.html)
- [Red Hat prática de backport de correções](https://access.redhat.com/security/updates/backporting)
- [Apache Logging Services avisos de segurança](https://logging.apache.org/security.html)
- [FIRST guia CVSS v4.0](https://www.first.org/cvss/v4.0/user-guide.html)
