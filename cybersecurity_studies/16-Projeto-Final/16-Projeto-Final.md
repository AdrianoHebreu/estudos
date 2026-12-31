# 16 Projeto final de auditoria defensiva

Neste projeto vais definir e documentar o âmbito de uma auditoria ao laboratório, recolher evidência de configuração, confirmar achados, escrever um relatório e retestar as correções. Revê o laboratório do módulo 00, a triagem do módulo 11, as comparações do 12, o relatório do 14 e a correlação de registos do 15. O percurso de referência analisa ficheiros do curso e dados fictícios com autorização escrita e dentro do âmbito estabelecido.

## Preparar a entrega e a autorização

Começa com uma cópia da folha de autorização do módulo 14 e do `exemplos/dossier-auditoria.md`. Regista o titular do ambiente, o responsável pela aprovação, a janela em UTC e quem pode pedir uma paragem. Se algum ativo observado não constar da aprovação, interrompe essa parte e confirma o âmbito antes de a retomar.

| Campo | Âmbito de referência |
|---|---|
| Referência | LAB-AUT-16 e aprovação escrita do responsável |
| Infraestrutura | Modelo Compose do laboratório do módulo 00 |
| Código e imagem | Exemplos antes e depois do módulo 12 |
| Registos | Amostra inteiramente fictícia do módulo 15 |
| Métodos | Inventário estático, análise local e comparação de variantes |
| Exclusões | Sistemas terceiros, produção, outros contentores e dados reais |
| Paragem | Dado imprevisto, ativo fora do âmbito ou impacto observado |

As aplicações deliberadamente vulneráveis do laboratório têm finalidade didática. Identifica-as no inventário e decide que controlos de isolamento seriam necessários se fossem usadas. Nesta entrega, verifica a configuração declarada e os artefactos de treino. Classifica como pendentes as conclusões que dependem de telemetria ou de um serviço em execução que não foi verificado.

## Definir a matriz de verificações

Para cada teste escreve o controlo em causa, o artefacto, o resultado esperado e a evidência que vais recolher. Faz também um teste de controlo positivo ou de cobertura. Por exemplo, no reteste estático, confirma que a ferramenta ainda leu o ficheiro alterado.

| ID | Verificação | Evidência |
|---|---|---|
| EV-16-01 | Redes e exposição declarada do laboratório | Resumo do modelo Compose |
| EV-16-02 | Configuração de depuração no projeto de treino | Regra Semgrep, caminho e linha |
| EV-16-03 | Utilizador declarado no Dockerfile de treino | Regra Trivy, ficheiro e condição |
| EV-16-04 | Deteção do marcador de segredo do exercício | Regra Gitleaks e relatório redigido |
| EV-16-05 | Correlacionar sinais de autenticação e IDS | Saída do programa sobre registos fictícios |

Guarda hora, versão da ferramenta, variante e opções. Se a ferramenta omitir um ficheiro ou terminar com erro, regista a limitação e volta a verificar a cobertura. Mantém identificadores estáveis para relacionar o relatório, a correção e o reteste.

## Inventariar o laboratório sem o iniciar

Na raiz de `cybersecurity_studies`, usa PowerShell e Python. O comando Compose renderiza o modelo para aplicar ao Docker. O programa lê esse JSON e imprime só dados de rede e de serviços, sem reproduzir variáveis de ambiente. Evita guardar ou partilhar o modelo integral quando contém valores de configuração sensíveis.

    $composeLab = '00-Introducao/laboratorio/docker-compose.yml'
    $modelo = docker compose -p est-lab -f $composeLab config --no-env-resolution --format json
    if ($LASTEXITCODE -ne 0) { throw 'Não foi possível renderizar o modelo Compose.' }
    $modelo | python -B 16-Projeto-Final/exemplos/inspecionar_compose.py

Saída real no modelo analisado:

    Serviços declarados: 4
    Redes declaradas: 1
    Rede est-lab: internal=true
    est-atacante: redes=est-lab; entradas de portas publicadas=0
    est-dvwa: redes=est-lab; entradas de portas publicadas=0
    est-dvwa-db: redes=est-lab; entradas de portas publicadas=0
    est-juice: redes=est-lab; entradas de portas publicadas=0
    Total de entradas de portas publicadas declaradas: 0

O resultado confirma quatro serviços no modelo, uma rede declarada como interna e nenhuma entrada de publicação de portas. Os serviços partilham a mesma rede. O resultado sustenta uma conclusão sobre o manifesto renderizado. O estado atual dos contentores, as regras efetivas no host e a separação de tráfego entre serviços exigem evidência própria.

**NOTA:** Uma rede interna limita a conectividade externa normal do segmento. A verificação estática não mede todos os percursos efetivos do ambiente. Mantém a distinção entre desenho e aplicação da política no relatório.

## Rever código e configuração sem executar o alvo

Usa nas duas variantes os comandos e as versões do módulo 12. Monta só a pasta de treino em leitura e executa as análises locais. Mantém o relatório redigido e separado dos dados originais. Guarda os resultados iniciais de Semgrep, Trivy e Gitleaks com os identificadores da matriz.

| Evidência inicial | Observação de referência | Tratamento |
|---|---|---|
| EV-16-02 | Semgrep assinala a regra curso-debug-ativo na linha 4 | Confirmar a atribuição e registar o achado do exemplo |
| EV-16-03 | Trivy assinala DS-0002 e DS-0026 no Dockerfile inicial | Abrir achado para o utilizador e registar DS-0026 separadamente |
| EV-16-04 | Gitleaks encontra o marcador fictício na linha 2 | Controlo positivo de treino com valor redigido |

No Semgrep, confirma que a atribuição a `DEBUG` ocorre na variante inicial. O caso demonstra uma configuração insegura para uma entrega que exige depuração desligada. O impacto sobre uma aplicação real depende de esse perfil ser carregado. No Trivy, consulta o Dockerfile e distingue o utilizador do contentor do utilizador do host. Guarda a versão e o conjunto de verificações usados.

**DICA:** Uma observação de ferramenta pode ser válida sem constituir um incidente. O Gitleaks encontrou o marcador para o qual a regra de treino foi escrita. Regista-o como controlo positivo, sem o apresentar como credencial exposta.

## Triar um sinal de deteção

Executa o script do módulo 15 com os dados do curso:

    python -B 15-Defesa-Deteccao-e-Resposta/exemplos/correlacionar_incidente.py

A execução de referência recebeu 11 entradas e conservou 10 eventos únicos. EV-04 foi sinalizado para investigação com três falhas e um alerta IDS na janela. EV-07 ficou abaixo do limiar. Regista EV-16-05 como verificação da regra sobre dados fictícios. Conserva a hipótese e diz que dados de identidade, serviço ou MFA procurarias para a confirmar num incidente real autorizado.

## Escrever os achados e o relatório

Escreve um resumo executivo curto, a página de âmbito e os achados técnicos. Usa `exemplos/relatorio-referencia.md` para comparar o nível de detalhe. Cada achado deve ter um título com efeito concreto, condição observada, impacto, limitação, prioridade justificada, responsável e critério de reteste.

| ID sugerido | Condição | Evidência e ação |
|---|---|---|
| P16-01 | Depuração ativa na configuração inicial | EV-16-02, desativar no perfil de entrega |
| P16-02 | Dockerfile inicial sem utilizador não privilegiado explícito | EV-16-03, definir USER e confirmar permissões |

Inclui no relatório as observações que não são achados, como EV-16-01 e EV-16-04, e o resultado de triagem simulado EV-16-05. Se usares CVSS, justifica as premissas, o vetor e o valor como no módulo 14. Para uma decisão de política de configuração, documenta a prioridade operacional mesmo quando não atribuis uma pontuação.

## Aplicar a correção didática e retestar

Usa `12-Codigo-e-Contentores/exemplos/depois` como variante corrigida. Repete as mesmas regras de Semgrep e Trivy usadas na variante inicial. Confirma os ficheiros analisados e guarda a saída de reteste. Liga cada nova evidência à configuração revista e à condição original.

| Verificação de reteste | Antes | Depois na execução de referência |
|---|---|---|
| RT-16-01 Semgrep | Uma correspondência em configuracao.py | Zero correspondências, ficheiro analisado e zero erros |
| RT-16-02 Trivy | DS-0002 e DS-0026 | DS-0002 ausente, DS-0026 continua no Dockerfile |
| RT-16-03 Cobertura | Ficheiro Python e Dockerfile observados | Mesmos tipos de ficheiro e critérios na variante corrigida |

Dá cada conclusão pela evidência obtida. A configuração revista em código confirma a remoção da atribuição explícita a `True`. A revisão do Dockerfile confirma a existência de `USER 10001:10001` e a ausência do achado DS-0002. O aviso DS-0026 segue separado. Uma execução funcional, quando necessária e autorizada, confirma ainda o UID efetivo e o funcionamento da aplicação. Para a imagem de treino, o módulo 12 mostra como obter o UID. A execução de referência deste projeto confirma o reteste estático.

## Entregar o dossier

Entrega a autorização preenchida, a matriz com evidência, o resumo executivo, dois achados, as observações de triagem e o registo de reteste. Usa uma pasta própria para a tua entrega. Revê o que os leitores podem concluir e retira dados desnecessários antes de partilhar.

| Critério | O que demonstra uma entrega completa |
|---|---|
| Âmbito | Aprovação, ativos, método, exclusões, janela e paragem explícitos |
| Inventário | Alcance declarado e limites da verificação registados |
| Evidência | Artefacto, versão, cobertura, ID e saída saneada |
| Achados | Dois registos distintos, com impacto proporcional e responsáveis |
| Deteção | Hipótese separada de incidente confirmado |
| Reteste | Comparação antes e depois, cobertura preservada e risco residual |

Usa dois pontos por critério verificável, um por critério parcial e zero quando falta. Corrige as lacunas na autorização e na evidência antes de usar a nota para aceitar a entrega.

## Resumo

| Etapa | Produto do projeto |
|---|---|
| Definir âmbito | Autorização e matriz de testes |
| Recolher e validar | Inventário, resultados e limitações |
| Relatar | Resumo, achados e plano com responsáveis |
| Retestar | Evidência comparável e estados atualizados |
| Entregar | Dossier saneado e verificável |

## Erros comuns

| Erro | Correção |
|---|---|
| Alargar o âmbito ao reconhecer outro ativo | Interromper e registar a aprovação |
| Tratar o Compose estático como prova de isolamento efetivo | Indicar a fonte e o limite da conclusão |
| Tratar o marcador fictício como um incidente | Conservar a classificação e a evidência do controlo positivo |
| Dar a variante por corrigida sem confirmar cobertura | Verificar regra, ficheiro e conclusão comparáveis |
| Encerrar todos os avisos com uma única mudança | Atualizar cada condição e o seu risco residual |

## Exercícios

**PRATICAR:** Conclui o dossier do projeto, do âmbito ao relatório e ao reteste. Usa os exercícios do módulo 17 para rever a triagem e o fecho se precisares.

## Fontes oficiais

- [NIST SP 800-115 avaliação técnica de segurança](https://csrc.nist.gov/pubs/sp/800/115/final)
- [OWASP WSTG estrutura do relatório](https://wstg.owasp.org/latest/18-Reporting/01-Reporting_Structure/)
- [Docker Compose referência do comando config](https://docs.docker.com/reference/cli/docker/compose/config)
- [Docker Compose configuração de redes](https://docs.docker.com/reference/compose-file/networks/)
- [Semgrep regras locais e resultados](https://docs.semgrep.dev/customize-semgrep-ce)
- [Gitleaks configuração e relatórios](https://github.com/gitleaks/gitleaks)
- [Trivy configuração das verificações](https://trivy.dev/docs/latest/scanner/misconfiguration/config/config/)
