# 07 Proxies de interceção: Burp Suite e OWASP ZAP

O navegador só te mostra o ecrã; um proxy de interceção mostra-te os pedidos. Coloca-se entre o navegador e o servidor, guarda tudo o que passa e deixa-te repetir ou alterar cada pedido. É a ferramenta central de qualquer teste a uma aplicação web. Nesta aula conheces o OWASP ZAP e o Burp Suite, percebes porque o HTTPS exige um certificado próprio, defines o âmbito, repetes um pedido alterado contra uma loja de treino e corres uma análise passiva ao Juice Shop, lendo o relatório com espírito crítico. Do módulo 02 trazes o HTTP; do 05, a leitura de conversas; do 06, as categorias do OWASP.

**ATENÇÃO:** um proxy com scanner ativo envia centenas de pedidos em poucos minutos. Usa-o só no laboratório ou dentro de um âmbito autorizado por escrito (módulo 00), e define esse âmbito na ferramenta antes de começar.

## Como funciona

Sem proxy, o navegador fala diretamente com o servidor. Com proxy, há duas ligações: do navegador ao proxy e do proxy ao servidor. O proxy vê tudo em claro, mesmo quando o site usa HTTPS, porque termina a cifra de um lado e volta a cifrar do outro.

Para isso, apresenta ao navegador um certificado criado por si. O navegador só o aceita se confiar na autoridade certificadora do proxy, que tens de instalar. Duas regras de higiene:

- Instala esse certificado num perfil de navegador só para testes, nunca no teu perfil do dia a dia.
- Remove-o quando acabares. Quem tiver a chave dessa autoridade pode fazer-se passar por qualquer site perante o teu navegador.

**NOTA:** tanto o ZAP como o Burp trazem um navegador já configurado para o proxy. É a forma mais simples e segura de começar, porque não mexe no teu.

## ZAP ou Burp

| Aspeto | OWASP ZAP | Burp Suite Community |
|---|---|---|
| Preço | Gratuito e de código aberto | Gratuito; a edição Professional é paga |
| Interceção e histórico | Sim | Sim |
| Repetir pedidos | Requester | Repeater |
| Scanner automático | Sim, passivo e ativo | Só na edição Professional |
| Automação | Planos YAML, API e linha de comandos | Limitada na edição gratuita |
| Onde brilha | Integração contínua e uso sem custo | Trabalho manual; muito usado por profissionais |

Aprende os conceitos e não os botões: o que fazes num faz-se no outro. O laboratório traz o ZAP, porque corre também sem ambiente gráfico.

## As peças de um proxy

| Peça | Para que serve |
|---|---|
| Âmbito (scope) | Os endereços em que a ferramenta pode tocar |
| Histórico | Todos os pedidos e respostas, pesquisáveis |
| Interceção | Para um pedido a meio do caminho, para o leres ou alterares |
| Repetição | Reenvia um pedido as vezes que quiseres, com alterações |
| Spider | Segue as ligações para descobrir páginas |
| Análise passiva | Examina as respostas que já passaram, sem enviar nada de novo |
| Análise ativa | Envia pedidos de ataque para confirmar falhas |

A diferença entre as duas análises é a mais importante. A passiva só lê: podes usá-la com pouco risco. A ativa altera dados, enche registos e pode derrubar um serviço frágil: precisa de autorização expressa, de janela marcada e, de preferência, de um ambiente de testes.

## O primeiro pedido através do proxy

Dentro de est-atacante, o ZAP pode correr sem janela. Este comando deixa-o à escuta só na própria máquina:

    zaproxy -daemon -host 127.0.0.1 -port 8080 -config api.disablekey=true

**ATENÇÃO:** a opção api.disablekey desliga a chave da API do ZAP. Só é aceitável aqui, porque o ZAP escuta em 127.0.0.1 dentro de um contentor isolado. Na tua máquina, mantém a chave.

Noutro terminal do mesmo contentor, o curl envia o login do módulo 05 através do proxy, com a opção -x:

    $ curl -x http://127.0.0.1:8080 -H 'Content-Type: application/json' \
        -d '{"email":"ana@exemplo.pt","password":"treino-123"}' http://est-juice:3000/rest/user/login

O histórico do ZAP, pedido pela API, guardou a troca:

    1 POST http://est-juice:3000/rest/user/login HTTP/1.1
      {"email":"ana@exemplo.pt","password":"treino-123"}
      HTTP/1.1 401 Unauthorized   26 ms

Com ambiente gráfico verias o mesmo no separador History. Repara que o histórico contém credenciais: o ficheiro de sessão do proxy é tão confidencial como um pcap.

## Repetir com alterações: o servidor confia no cliente?

Esta é a pergunta que mais falhas encontra. Tudo o que vem do navegador pode ser alterado: campos escondidos, preços, identificadores, listas fechadas. A validação no ecrã ajuda o utilizador honesto, mas não protege nada.

A loja de treino, em `exemplos/loja.py`, tem duas versões da mesma encomenda. A frágil usa o preço que vem no pedido:

    def encomendar_fragil(pedido):
        return 200, {"artigo": pedido["artigo"], "total_cent": pedido["preco_cent"] * pedido["quantidade"]}

A corrigida ignora-o e usa o preço que o servidor conhece:

    def encomendar(pedido):
        preco = PRECOS_CENT.get(pedido.get("artigo"))
        quantidade = pedido.get("quantidade")
        if preco is None or type(quantidade) is not int or not 1 <= quantidade <= 20:
            return 400, {"erro": "pedido inválido"}
        if pedido.get("preco_cent", preco) != preco:
            print(f"ALERTA preço alterado artigo={pedido['artigo']} recebido={pedido['preco_cent']}", flush=True)
        return 200, {"artigo": pedido["artigo"], "total_cent": preco * quantidade}

O mesmo pedido, repetido com o preço original (2490 cêntimos) e com o preço mudado para 1:

    fragil    preco=2490: {"artigo": "livro", "total_cent": 4980}
    fragil    preco=1:    {"artigo": "livro", "total_cent": 2}
    corrigida preco=2490: {"artigo": "livro", "total_cent": 4980}
    corrigida preco=1:    {"artigo": "livro", "total_cent": 4980}

E no registo do servidor:

    ALERTA preço alterado artigo=livro recebido=1

Na versão frágil, dois livros custam dois cêntimos. Na corrigida, o preço falso não tem efeito e ainda gera um alerta, porque um cliente normal nunca o enviaria. No OWASP, isto é desenho inseguro (A06:2025): o erro está em ter confiado ao cliente uma decisão do servidor.

| O que alterar num teste | O que o servidor deve fazer |
|---|---|
| Um identificador (fatura 1 para 2) | Verificar se é do utilizador (A01) |
| Um preço, desconto ou total | Calculá-lo de novo no servidor (A06) |
| Uma quantidade negativa ou enorme | Recusar fora dos limites |
| O papel do utilizador (cliente para admin) | Ignorar: o papel vem da sessão |
| Retirar o cookie de sessão | Responder 401 |

## Uma análise passiva com o ZAP

O Automation Framework do ZAP descreve o trabalho num ficheiro YAML, que podes guardar no repositório e correr sempre igual. O nosso, `exemplos/passivo.yaml`, tem três passos: percorrer o site, esperar pela análise passiva e escrever o relatório (excerto):

    env:
      contexts:
        - name: laboratorio
          urls: ["http://est-juice:3000"]
          includePaths: ["http://est-juice:3000.*"]   # o âmbito: nada fora daqui
    jobs:
      - type: spider
      - type: passiveScan-wait
      - type: report

Não tem o passo activeScan, por isso não envia ataques. Para o correr:

    $ docker cp 07-Proxies-Burp-e-ZAP/exemplos est-atacante:/root/zap
    $ docker exec est-atacante zaproxy -cmd -autorun /root/zap/passivo.yaml
    Job spider found 77 URLs
    Job spider finished, time taken: 00:00:18
    Job passiveScan-wait finished, time taken: 00:00:02
    Job report generated report /tmp/zap/relatorio.json
    Automation plan succeeded!

## Ler o relatório com espírito crítico

O ZAP 2.17.1 encontrou seis alertas:

| Alerta | Risco | Confiança | Ocorrências |
|---|---|---|---|
| Vulnerable JS Library | Alto | Média | 1 |
| Content Security Policy (CSP) Header Not Set | Médio | Alta | 5 |
| Cross-Domain Misconfiguration | Médio | Média | 5 |
| Cross-Domain JavaScript Source File Inclusion | Baixo | Média | 5 |
| Timestamp Disclosure - Unix | Baixo | Baixa | 5 |
| Modern Web Application | Informativo | Média | 5 |

Risco e confiança são coisas diferentes: o risco diz quão grave seria, a confiança diz se a ferramenta tem a certeza. Um alerta é uma hipótese, e o teu trabalho é confirmá-la:

- **Biblioteca vulnerável:** plausível, porque o whatweb já tinha visto o jQuery 2.2.4 (módulo 03). Falta ver se a aplicação usa a função afetada.
- **CSP em falta:** confirma-se com um curl -I. É uma defesa adicional em falta, não uma falha explorável por si só.
- **Timestamp Disclosure:** risco baixo e confiança baixa. É quase sempre um número qualquer que parece uma data.

Vê também o que não está na lista. O Juice Shop tem dezenas de falhas propositadas, e a análise passiva quase não lhes toca: não entrou com uma conta, não percebe que uma fatura é de outra pessoa e não sabe quanto devia custar um livro. As falhas de lógica e de acessos encontram-se à mão.

## O proxy na integração contínua

Como o plano é um ficheiro, uma equipa pode corrê-lo a cada publicação no ambiente de testes e falhar o processo quando aparece um alerta novo de risco alto. É o que se chama DAST (análise dinâmica), e junta-se à análise do código do módulo 12. Começa só com a análise passiva e com poucas regras: um processo que falha todos os dias por alertas sem importância acaba desligado.

## Como se deteta e se dificulta

| Sinal nos registos | O que sugere |
|---|---|
| Dezenas de páginas por segundo da mesma sessão | Um spider |
| O mesmo pedido repetido com pequenas variações | Alguém a usar a repetição |
| Valores que o ecrã nunca permitiria | Pedidos alterados à mão |
| Muitos 400, 403 e 404 seguidos | Exploração da aplicação |

Não consegues impedir que alguém use um proxy no seu próprio navegador. A defesa é o servidor validar tudo, registar o que é impossível em uso normal e limitar o ritmo dos pedidos.

## Resumo

| Ideia | Em poucas palavras |
|---|---|
| Proxy de interceção | Fica entre o navegador e o servidor, vê e altera pedidos |
| Certificado do proxy | Necessário para o HTTPS; só num perfil de testes |
| Âmbito | Define-se na ferramenta antes do primeiro pedido |
| Repetição | A melhor forma de saber se o servidor confia no cliente |
| Análise passiva | Só lê as respostas |
| Análise ativa | Envia ataques; precisa de autorização expressa |
| Alerta | Uma hipótese a confirmar, com risco e confiança |

## Erros comuns

| Erro | Porquê é grave | Como evitar |
|---|---|---|
| Não definir o âmbito | O spider segue ligações para sites de terceiros | Define o contexto antes de começar |
| Deixar o certificado do proxy instalado | Fragiliza todas as tuas ligações HTTPS | Perfil de testes, e remover no fim |
| Lançar a análise ativa em produção | Altera dados e pode derrubar o serviço | Ambiente de testes e janela marcada |
| Copiar os alertas para o relatório | Leva falsos positivos ao cliente | Confirma cada um à mão |
| Confiar na validação do ecrã | Qualquer pedido pode ser alterado | Valida e calcula no servidor |

## Exercícios

**PRATICAR:** faz os exercícios 25 a 28 no módulo 17 e confere as soluções no módulo 19.

## Fontes oficiais

- [Documentação do ZAP](https://www.zaproxy.org/docs/)
- [ZAP, Automation Framework](https://www.zaproxy.org/docs/automate/automation-framework/)
- [ZAP, análise passiva em contentor (baseline scan)](https://www.zaproxy.org/docs/docker/baseline-scan/)
- [Documentação do Burp Suite](https://portswigger.net/burp/documentation/desktop)
- [OWASP: cabeçalhos HTTP de segurança](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html)
