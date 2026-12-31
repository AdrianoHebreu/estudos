### Exercício 45

Executa os comandos da secção Semgrep do módulo 12. A regra completa é:

    rules:
      - id: curso-debug-ativo
        message: A configuração da aplicação ativa o modo de depuração.
        languages:
          - python
        severity: WARNING
        pattern: $APP.config["DEBUG"] = True

O exemplo inicial contém:

    def configurar(app):
        app.config["DEBUG"] = True

A variante corrigida contém:

    def configurar(app):
        app.config["DEBUG"] = False

Excerto observado após executar:

    antes: 1 resultado, 0 erros
    lab.curso-debug-ativo, /lab/antes/configuracao.py, linha 4
    depois: 0 resultados, 0 erros

A regra corresponde a uma atribuição explícita. Um ficheiro de configuração separado pode determinar o valor efetivo. Uma verificação dinâmica de um ambiente autorizado permite observar o comportamento da aplicação quando corre com o perfil de implantação.

**Critérios:** Regra, ficheiro, linha e correção identificados, diferença entre observação estática e dinâmica e limite da regra explicados.

### Exercício 46

Executa os comandos Gitleaks do módulo com `--redact=100`. A configuração completa da regra de treino é:

    title = "Regra do token fictício do curso"

    [[rules]]
    id = "curso-token-ficticio"
    description = "Marcador de credencial fictícia para o exercício"
    regex = '''CURSO12_TOKEN_[A-Z0-9]{12}'''
    keywords = ["CURSO12_TOKEN_"]

Excerto observado:

    antes: 1 resultado, código 1
    curso-token-ficticio, /lab/antes/configuracao.txt, linha 2, REDACTED
    depois: 0 resultados, código 0

O campo Secret do relatório inicial mostrou `REDACTED`. Se fosse uma credencial real, revoga-a ou roda-a e avisa o responsável pelo serviço através do processo de incidentes. Revê histórico, imagens e relatórios distribuídos para delimitar a exposição. A análise `dir` só cobre os ficheiros presentes no âmbito indicado.

**Critérios:** Valores não reproduzidos, regra, linha e códigos corretos, duas ações iniciais e distinção entre ficheiros atuais, histórico e artefactos.

### Exercício 47

Usa a mesma cache do Trivy e os comandos da secção de dependências do módulo. Os manifestos do laboratório têm estas entradas:

    Antes: Jinja2==3.1.5
    Depois: Jinja2==3.1.6

Excerto observado:

    antes: CVE-2025-27516, Jinja2, instalada 3.1.5, corrigida 3.1.6
    depois: sem entrada para CVE-2025-27516

O aviso Pallets confirma a versão 3.1.6 para esta falha. O relatório do sistema de ficheiros neste exemplo lê o manifesto. Verifica a resolução das dependências e o artefacto distribuído de um projeto real. O Dockerfile do exercício não instala Jinja2.

**Critérios:** CVE, pacote e versões corretos, comparação com a mesma base e distinção entre declaração, resolução e instalação.

### Exercício 48

Executa a análise de configuração dos Dockerfiles e constrói apenas a variante `depois`, conforme a aula. O Dockerfile inicial é:

    FROM python:3.13-slim
    WORKDIR /app
    COPY configuracao.py .
    CMD ["python", "-c", "import configuracao"]

O Dockerfile corrigido é:

    FROM python:3.13-slim
    WORKDIR /app
    COPY configuracao.py .
    USER 10001:10001
    CMD ["python", "-c", "import configuracao"]

Excerto observado:

    antes: DS-0002 Image user should not be 'root'
    antes: DS-0026 No HEALTHCHECK defined
    depois: DS-0026 No HEALTHCHECK defined
    UID em execução: 10001
    Artefacto analisado: container_image, Debian 13.8
    os-pkgs / debian: 255 entradas
    lang-pkgs / python-pkg: 8 entradas

Na execução de referência, o identificador local da imagem foi `sha256:495f9949f4899ea446fc02fb1dd2aac02a559bc49318248964b49d750ca83dca`. Obtém o teu com `docker image inspect`. O identificador, as versões e as contagens podem mudar quando mudam a base, a plataforma ou a base de deteção. Mantém a análise de pacotes do sistema e da linguagem depois do build e confirma o utilizador efetivo antes de distribuir.

**Critérios:** DS-0002 removido e DS-0026 reconhecido, UID verificado, imagem corretamente identificada, tipos de pacotes separados, dois controlos e âmbito documentado.
