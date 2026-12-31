# 12 Segurança de código e contentores

Nesta aula vais distinguir SAST, DAST e SCA, rever código com Semgrep, identificar um marcador de segredo com Gitleaks e analisar manifestos, Dockerfiles e imagens com Trivy. Revê os riscos de configuração e dependências no módulo 06 e a triagem de alertas no 11. Usa apenas os ficheiros de treino e a imagem local construída a partir deles.

## Escolher o controlo pelo que queres observar

| Controlo | O que observa | Exemplo de decisão |
|---|---|---|
| SAST | Código ou representação estática | Detetar uma configuração de depuração ativa |
| DAST | Comportamento de uma aplicação em execução | Verificar uma resposta do ambiente de teste autorizado |
| SCA | Componentes e versões identificados | Comparar uma dependência com um aviso do fornecedor |
| Deteção de segredos | Padrões e valores em ficheiros ou no histórico escolhido | Investigar uma credencial registada por engano |
| Análise de configuração | Declarações como Dockerfile ou manifesto de implantação | Confirmar que o processo tem um utilizador sem privilégios |

Os resultados respondem a perguntas distintas. Um manifesto pode declarar uma versão que não foi incluída na imagem distribuída. Uma imagem corrigida pode ainda estar à espera de implantação. Para encerrar um achado, liga o ficheiro, o artefacto implantado e a evidência que confirma a alteração.

## Preparar os exemplos

Em `exemplos/antes` e `exemplos/depois` tens duas versões do projeto. Há uma configuração Python, um marcador fictício numa configuração de texto, um manifesto de treino e um Dockerfile em cada uma. Usa Docker com contentores Linux e executa os comandos em PowerShell na raiz de `cybersecurity_studies`.

    $lab = (Resolve-Path '12-Codigo-e-Contentores/exemplos').Path
    $saida = Join-Path $env:TEMP 'est-curso12-resultados'
    $cache = Join-Path $env:TEMP 'est-curso12-trivy-cache'
    New-Item -ItemType Directory -Force -Path $saida, $cache | Out-Null
    $ficheiros = "type=bind,source=$lab,target=/lab,readonly"
    $relatorios = "type=bind,source=$saida,target=/out"
    $dadosTrivy = "type=bind,source=$cache,target=/cache"

As versões utilizadas foram Semgrep 1.190.0, Gitleaks 8.30.1 e Trivy 0.77.0. Na primeira utilização, o Docker obtém as imagens oficiais em falta. A base de vulnerabilidades do Trivy é obtida numa etapa própria. As análises abaixo correm sem rede e montam apenas a pasta de exemplos, os relatórios ou a cache de que precisam.

## Semgrep e a regra de depuração

A regra local `regras-semgrep.yml` procura uma atribuição Python que define `app.config["DEBUG"]` como `True`. A metavariável permite que o objeto tenha outro nome. Trata a correspondência como um pedido de revisão da configuração final e confirma se o valor chega ao ambiente em causa. Uma regra tão curta pode ficar sem reconhecer valores vindos de uma variável ou de outro ficheiro.

    foreach ($fase in 'antes', 'depois') {
        docker run --rm --network none --mount $ficheiros `
            semgrep/semgrep:1.190.0 semgrep scan --quiet `
            --disable-version-check --metrics=off --no-git-ignore `
            --config /lab/regras-semgrep.yml --json "/lab/$fase" `
            > "$saida/semgrep-$fase.json"
    }

Excerto observado nos relatórios JSON:

    antes: 1 resultado, 0 erros
    lab.curso-debug-ativo, /lab/antes/configuracao.py, linha 4
    depois: 0 resultados, 0 erros

Na versão corrigida, o valor explícito passa para `False`. Confirma também o perfil executado quando a aplicação tem várias configurações. Por omissão, `semgrep scan` pode terminar com código 0 e apresentar achados. Para transformar achados em falhas da execução, usa a opção `--error` e distingue erros da ferramenta de correspondências da regra.

## Gitleaks e o marcador fictício

O ficheiro `regras-gitleaks.toml` define um padrão exclusivo do laboratório. A versão inicial tem um marcador que se parece com uma credencial de treino. A versão corrigida documenta que o valor deve chegar por um mecanismo externo. O texto do laboratório não é uma credencial funcional.

    foreach ($fase in 'antes', 'depois') {
        docker run --rm --network none --mount $ficheiros --mount $relatorios `
            ghcr.io/gitleaks/gitleaks:v8.30.1 dir `
            --config /lab/regras-gitleaks.toml --redact=100 --no-banner --no-color `
            --report-format json --report-path "/out/gitleaks-$fase.json" `
            "/lab/$fase"
        Write-Output "Gitleaks $fase código $LASTEXITCODE"
    }

Excerto observado:

    antes: 1 resultado, código 1
    curso-token-ficticio, /lab/antes/configuracao.txt, linha 2, REDACTED
    depois: 0 resultados, código 0

O subcomando `dir` analisou ficheiros presentes nas pastas. Uma revisão de histórico é uma avaliação separada e depende do repositório, da referência e do alcance escolhidos. A regra didática cobre apenas o marcador do curso. Para um repositório real, seleciona um conjunto de regras apropriado e protege o acesso ao relatório.

**ATENÇÃO:** Se uma credencial real foi exposta, revoga-a ou roda-a, revê onde foi usada e retira-a do código e dos artefactos conforme o processo de resposta. Apagar a linha atual é só uma parte da correção.

## Trivy e dependências declaradas

O `requirements.txt` foi preparado para mostrar uma diferença de versões. O caso conhecido do Jinja2 é CVE-2025-27516. O aviso do fornecedor indica 3.1.6 como a versão corrigida para essa falha. O manifesto desta aula serve para a análise estática de dependências. O Dockerfile não o instala.

    docker run --rm --mount $dadosTrivy aquasec/trivy:0.77.0 `
        image --cache-dir /cache --download-db-only

    foreach ($fase in 'antes', 'depois') {
        docker run --rm --network none --mount $ficheiros --mount $dadosTrivy `
            aquasec/trivy:0.77.0 fs --cache-dir /cache --scanners vuln `
            --skip-db-update --skip-java-db-update --offline-scan --format json `
            "/lab/$fase" > "$saida/trivy-fs-$fase.json"
    }

Excerto observado nos relatórios:

    antes: CVE-2025-27516, Jinja2, instalada 3.1.5, corrigida 3.1.6
    depois: sem entrada para CVE-2025-27516

No campo `InstalledVersion` deste relatório, Trivy apresenta a versão que encontrou no manifesto. A versão pode diferir do que está num ambiente executado. Para um projeto real, conserva um ficheiro de dependências resolvidas e verifica também a composição do artefacto produzido. Regista a versão e data da base de vulnerabilidades para comparar duas execuções.

## Trivy e configuração do Dockerfile

O Dockerfile inicial deixa o utilizador por definir. Na versão corrigida, a instrução `USER 10001:10001` define um utilizador e grupo sem privilégios para o processo. Confirma que o programa ainda consegue ler os ficheiros e que as pastas para as quais precisa de escrever têm permissões adequadas.

    foreach ($fase in 'antes', 'depois') {
        docker run --rm --network none --mount $ficheiros `
            aquasec/trivy:0.77.0 config --skip-check-update --format json `
            "/lab/$fase" > "$saida/trivy-config-$fase.json"
    }

Excerto observado com as verificações incorporadas:

    antes: DS-0002 Image user should not be 'root'
    antes: DS-0026 No HEALTHCHECK defined
    depois: DS-0026 No HEALTHCHECK defined

A regra referente a root deixa de aparecer. A de saúde permanece e merece a sua própria decisão. A imagem de treino apenas importa um módulo e termina. Num serviço duradouro, avalia uma verificação de saúde adequada ao que o processo deve fazer.

## Trivy e a imagem produzida

Constrói a variante de treino corrigida e confirma o utilizador efetivo. Exporta uma cópia local da imagem para que o Trivy possa lê-la como ficheiro.

    $tag = 'est-curso12-seguranca:exemplo'
    docker build --pull=false --network none --tag $tag "$lab/depois"
    docker run --rm --network none $tag python -c "import os; print(os.getuid())"
    docker image save --output "$saida/imagem-curso12.tar" $tag

    docker run --rm --network none --mount $dadosTrivy --mount $relatorios `
        aquasec/trivy:0.77.0 image --cache-dir /cache --scanners vuln `
        --skip-db-update --skip-java-db-update --offline-scan `
        --input /out/imagem-curso12.tar --format json > "$saida/trivy-imagem.json"

A execução real indicou UID `10001` e o relatório identificou um artefacto do tipo `container_image` com Debian 13.8. A imagem analisada tinha 255 entradas associadas ao sistema operativo e oito associadas aos pacotes Python, com a base de dados de 31 de dezembro de 2026 às 07:08 UTC. São contagens de entradas para aquele artefacto e aquela base, que podem variar. Uma imagem sem root continua a precisar de revisão das dependências e da base.

| Na imagem ou na implantação | Verifica |
|---|---|
| Imagem de base | Origem, digest efetivo e política de atualizações |
| Processos | Utilizador efetivo e permissões após a implantação |
| Conteúdo | Pacotes do sistema e dependências da aplicação |
| Segredos | Ausência de valores em ficheiros, camadas e variáveis de compilação |
| Relatório | Identidade do artefacto, base de deteção e alterações aprovadas |

**DICA:** Numa entrega real, referencia o digest da imagem que foi analisada. Se fixares o digest da base, planeia a sua atualização. Para valores necessários durante o build, usa o mecanismo de segredos da ferramenta de build em vez de os guardar em ARG ou ENV.

## Integrar a revisão na entrega

Começa com regras relevantes e indica o responsável por cada classe de achado. Usa SAST, SCA e deteção de segredos em alterações de código. Analisa a imagem completa depois do build. Se aplicares DAST, usa um ambiente de teste previsto e autorizado. Regista quando a execução falhou, o âmbito que foi analisado e a aprovação de quaisquer exceções.

Uma regra nova pode justificar um período de observação antes de bloquear entregas. Mantém o histórico de falsos positivos e riscos aceites. Para aceitar uma exceção, identifica o artefacto, a evidência, o responsável e a data de revisão.

## Resumo

| Ferramenta ou controlo | Resultado a ler |
|---|---|
| Semgrep | Regra, linha, contexto e erros |
| Gitleaks | Identificador da regra, local e estado da revisão |
| Trivy no manifesto | Pacote, versão analisada, CVE e versão corrigida |
| Trivy no Dockerfile | Regra de configuração e estado antes e depois |
| Trivy na imagem | Identidade do artefacto e pacotes observados |

## Erros comuns

| Erro | Correção |
|---|---|
| Tomar ausência de achados por cobertura completa | Verificar regras, ficheiros e erros |
| Copiar uma credencial para o relatório | Redigir valores e limitar acesso |
| Confundir manifesto com imagem instalada | Analisar o artefacto efetivamente entregue |
| Dar a imagem por corrigida após definir USER | Confirmar o UID e rever as restantes classes de achados |
| Comparar resultados com bases diferentes | Registar datas, versões e cobertura das execuções |

## Exercícios

**PRATICAR:** Faz os exercícios 45 a 48 no módulo 17.

## Fontes oficiais

- [OWASP DevSecOps Guideline](https://owasp.org/projects/devsecops-guideline)
- [Semgrep configuração de regras e códigos de saída](https://docs.semgrep.dev/customize-semgrep-ce)
- [Gitleaks documentação oficial](https://github.com/gitleaks/gitleaks)
- [Trivy configuração e verificações de Dockerfile](https://trivy.dev/docs/latest/scanner/misconfiguration/config/config/)
- [Trivy análise de dependências Python](https://trivy.dev/docs/latest/guide/coverage/language/python/)
- [Trivy base de dados e cache](https://trivy.dev/docs/latest/guide/configuration/db/)
- [Trivy análise de imagens e arquivos TAR](https://trivy.dev/docs/v0.77/guide/references/configuration/cli/trivy_image/)
- [Pallets aviso CVE-2025-27516 do Jinja2](https://github.com/pallets/jinja/security/advisories/GHSA-cpwx-vrp4-4pq7)
- [Docker segredos no build](https://docs.docker.com/build/building/secrets/)
