# 14 Relatórios de pentest e gestão de vulnerabilidades

Nesta aula vais transformar evidência de uma avaliação autorizada num relatório, justificar uma pontuação CVSS v4.0 e acompanhar uma correção até ao reteste. Revê o âmbito do módulo 00, os estados de triagem do módulo 11 e a separação entre evidência e hipótese do módulo 13. A prática usa apenas o Portal Lab e os seus registos fictícios. Nenhuma mensagem do exercício é enviada.

## Fixar a autorização e o âmbito

Antes da avaliação, obtém autorização escrita de quem pode representar o titular do sistema. Liga a autorização a uma versão, data, equipa, ativos, ambiente e janela de trabalho. Confirma os métodos permitidos, as operações excluídas, o canal de emergência e quem pode decidir uma alteração de âmbito. Usa a ficha `exemplos/folha-autorizacao.md` como ponto de partida.

| Campo | Exemplo de treino | Para que serve |
|---|---|---|
| Referência e responsável | LAB-AUT-14, dono do Portal Lab | Ligar decisões e evidências à aprovação |
| Ativo e ambiente | PORTAL-LAB, homologação | Evitar confundir ambientes e recursos |
| Janela e contactos | Janela UTC documentada, equipa de operação | Coordenar incidentes e paragens |
| Permissões e exclusões | Revisão de acessos com contas de treino, produção excluída | Delimitar as ações acordadas |
| Evidência e entrega | Registos saneados, área restrita e contacto autorizado | Controlar acesso e retenção |
| Critério de paragem | Dado imprevisto, degradação ou ativo fora do âmbito | Interromper e escalar a atividade |

Se a situação mudar, regista o que foi encontrado e pede aprovação para qualquer ampliação necessária. O relatório deve refletir o âmbito efetivo e as limitações. Inclui os pontos que ficaram por avaliar para que o leitor saiba até onde chegam as conclusões.

## Estruturar um relatório para decidir e corrigir

O resumo executivo explica o impacto, a cobertura e as decisões prioritárias com linguagem acessível. A secção técnica permite à equipa responsável localizar a condição, rever a evidência, aplicar a correção e preparar o reteste. Os destinatários e a classificação do documento determinam o nível de detalhe que pode circular.

| Secção | Conteúdo |
|---|---|
| Identificação | Cliente ou equipa, datas, versão, classificação e destinatários |
| Resumo executivo | Riscos principais, impacto no negócio e decisões recomendadas |
| Âmbito e limites | Ativos, versões, perfis, janela, cobertura e itens excluídos |
| Metodologia | Fontes, tipos de verificação e forma de tratar falsos positivos |
| Achados | Evidência, impacto, severidade, prioridade, correção e verificação |
| Plano e estado | Responsável, trabalho previsto, prazo, estado e dependências |
| Anexos controlados | Registos saneados, referência da autorização e evidência técnica |

Escreve o título do achado de forma que indique o efeito observado. No corpo, separa a observação da inferência. Por exemplo, a autorização esperada foi violada num caso controlado. A extensão a outras unidades dependeria de evidência adicional. Usa horários consistentes, referências estáveis e dados saneados. Guarda a versão integral só quando houver necessidade, aprovação e acesso restrito.

**DICA:** Uma pessoa que só lê o resumo deve perceber o que decidir. Uma pessoa que vai corrigir precisa de saber qual é o controlo, o ativo e a evidência que permite verificar a mudança.

## Exemplo de achado do Portal Lab

| Campo | Registo fictício |
|---|---|
| Identificador e título | P14-01, leitor de uma unidade vê metadados reservados de outra |
| Ativo e versão observada | PORTAL-LAB, área de relatórios, LAB-1.0 |
| Evidência | EV-00, uma conta de leitura de U01 recebeu título e data reservados de um relatório de U02 |
| Impacto sustentado | Divulgação limitada de metadados dentro do portal |
| Limites | Não foram observadas alterações de conteúdo, indisponibilidade ou efeitos noutras aplicações |
| Correção proposta | Aplicar autorização por unidade no servidor a cada consulta de relatório |
| Verificação proposta | Recusar leitura entre unidades e manter leitura da própria unidade |

O caso assume que o portal é acessível por rede e que uma conta normal autenticada é suficiente para observar a condição. Não há requisitos além dos descritos nem ação de outro utilizador. A evidência de treino representa um resultado de avaliação previamente registado. Os ficheiros desta aula tratam a documentação e a revalidação da correção.

## Aplicar CVSS v4.0 ao achado

CVSS comunica a severidade técnica com uma pontuação e um vetor. Indica a versão e os grupos aplicados. A base descreve a condição técnica. As métricas de ameaça e de ambiente acrescentam informação sobre o contexto quando há dados para as preencher. As métricas suplementares fornecem contexto e não alteram a pontuação.

| Métrica base do exemplo | Valor | Justificação |
|---|---|---|
| AV | N | O portal é alcançável por rede |
| AC | L | A condição surge num uso normal após autenticação |
| AT | N | Não há pré-condição especial além do cenário descrito |
| PR | L | Uma conta autenticada de leitura é suficiente |
| UI | N | O cenário não requer ação de outra pessoa |
| VC | L | A exposição observada limita-se a alguns metadados |
| VI e VA | N | O exercício não estabelece alteração ou perda de disponibilidade |
| SC, SI e SA | N | O exercício não estabelece impacto num sistema subsequente |

Introduz este vetor na calculadora oficial da FIRST. O identificador `CVSS-B` indica que o resultado usa apenas as métricas base.

    CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:L/VI:N/VA:N/SC:N/SI:N/SA:N
    CVSS-B: 5,3 (Média)

O resultado foi verificado localmente com a implementação de referência da FIRST. A pontuação depende das premissas explícitas. Se uma investigação sustentasse exposição total ou dados de maior impacto, revê as métricas adequadas em vez de alterar a pontuação à mão.

## Converter severidade em prioridade operacional

A equipa gere prazos pela exposição real, pelo valor dos ativos, pela disponibilidade de correções e pelos controlos compensatórios. Um achado de severidade média num serviço muito usado com dados sensíveis pode justificar intervenção mais rápida do que outro de severidade superior em condições diferentes. Mantém a pontuação CVSS e a decisão de prioridade no registo.

| Etapa | Ação e evidência |
|---|---|
| Identificar | Ligar o alerta ou observação ao inventário e ao controlo |
| Validar | Guardar a evidência que confirma, contradiz ou deixa dúvida |
| Priorizar | Atribuir responsável e prazo de acordo com o contexto |
| Corrigir ou mitigar | Registar a alteração ou a medida temporária e o risco residual |
| Retestar | Confirmar a versão e executar as verificações autorizadas |
| Encerrar ou reabrir | Guardar a decisão, a evidência e as condições de revisão |

Se houver uma mitigação temporária, descreve o que ainda fica exposto e quem é responsável pela correção definitiva. Quando a decisão for aceitar risco, regista a aprovação informada, a justificação, a data de revisão e as condições que obrigam a reavaliar. Usa um estado distinto de corrigido.

## Exercício guiado de revisão do fecho

A partir da raiz de `cybersecurity_studies`, executa o script. Ele lê as três revalidações fictícias de `exemplos/registo_reteste.json`. Verifica ativo, controlo e versão. Depois compara os resultados e as referências de evidência dos casos obrigatórios.

    python -B 14-Relatorio-e-Gestao/exemplos/rever_fecho.py

Saída real:

    R14-01: pendente
      leitura_outra_unidade: falta evidência
    R14-02: pendente
      leitura_unidade_propria: esperado permitida, observado recusada
    R14-03: evidência pronta para revisão de fecho

- Em R14-01, existe evidência de acesso legítimo. Falta a decisão para a leitura de outra unidade.
- Em R14-02, a leitura de outra unidade é recusada, mas a leitura legítima também falha. A correção não preservou o comportamento requerido.
- Em R14-03, os dois casos têm a decisão esperada e referência à evidência. Revê as provas EV-04 e EV-05 e regista a decisão da equipa responsável.

O programa verifica um registo de treino e a presença de referências. A equipa responsável confirma o conteúdo das provas e a sua proveniência. Se o reteste usa uma versão diferente, exige a confirmação da correspondência antes de usar o resultado para encerrar o achado.

## Coordenar a divulgação

Usa o canal publicado pelo titular, fabricante ou programa aplicável. A primeira comunicação deve permitir triagem e conter o produto ou serviço, as versões ou ativos observados, o efeito, a data e uma forma segura de receber evidências. Pede confirmação de receção. Acorda responsáveis, atualizações e condições para qualquer publicação. Protege contas, dados pessoais, segredos e detalhes técnicos que não sejam necessários ao destinatário.

| Situação | Tratamento |
|---|---|
| Achado durante avaliação contratada | Entregar pelos destinatários definidos na autorização |
| Produto ou componente de terceiro | Consultar a política de divulgação do fornecedor e coordenar com o titular |
| Informação sensível | Saneia o resumo e entrega os anexos pelo canal seguro acordado |
| Publicação ou falta de resposta | Seguir o processo de coordenação e as regras aplicáveis ao caso |

Em Portugal, consulta o artigo 8.º-A da Lei do Cibercrime na versão consolidada. O artigo prevê circunstâncias cumulativas para situações específicas. A Instrução Técnica n.º 01/2026 do CNCS descreve a divulgação coordenada no âmbito aplicável e os passos de comunicação à entidade afetada e ao CERT.PT. No curso, mantém a autorização escrita e o âmbito do módulo 00. Se houver dúvida num caso real quanto a obrigações, prazos ou destinatários, envolve o responsável da entidade e valida o enquadramento antes de atuar.

**ATENÇÃO:** Mantém um registo de datas e destinatários, com acesso restrito. No exercício vais redigir uma minuta para revisão, sem a enviar.

## Resumo

| Tarefa | Evidência útil |
|---|---|
| Autorizar a avaliação | Âmbito, janela, limites e aprovação escrita |
| Relatar um achado | Identificador, condição observada, impacto, fonte e correção |
| Usar CVSS | Versão, vetor, pontuação e premissas |
| Verificar o fecho | Provas da recusa do acesso indevido e da manutenção do acesso legítimo |
| Coordenar divulgação | Canal, registo de comunicação e próximos passos acordados |

## Erros comuns

| Erro | Correção |
|---|---|
| Confundir autorização inicial com autorização para ampliar a avaliação | Registar nova aprovação e limites |
| Publicar só uma pontuação CVSS | Incluir o vetor, a versão e a justificação |
| Tratar severidade como prazo automático | Avaliar contexto e atribuir um responsável e uma data |
| Fechar só porque um caso perigoso é bloqueado | Confirmar também que a utilização autorizada funciona |
| Circular evidência sem controlo | Minimizar o conteúdo e restringir anexos e destinatários |

## Exercícios

**PRATICAR:** Faz os exercícios 53 a 56 no módulo 17.

## Fontes oficiais

- [OWASP WSTG estrutura do relatório](https://wstg.owasp.org/latest/18-Reporting/01-Reporting_Structure/)
- [FIRST especificação CVSS v4.0](https://www.first.org/cvss/v4.0/specification-document)
- [FIRST calculadora oficial CVSS v4.0](https://www.first.org/cvss/calculator/4.0)
- [FIRST implementação de referência do cálculo](https://github.com/FIRSTdotorg/cvss-v4-calculator/tree/c5b0d409ae9f57c44264c6ce5f27d89298e1d32a)
- [NIST SP 800-40 Rev. 4 gestão de correções](https://csrc.nist.gov/pubs/sp/800/40/r4/final)
- [Diário da República Lei do Cibercrime consolidada](https://diariodarepublica.pt/dr/legislacao-consolidada/lei/2009-128879174-128828723)
- [CNCS Instrução Técnica n.º 01/2026 sobre divulgação coordenada](https://www.cncs.gov.pt/docs/1782487642.pdf#page=5)
