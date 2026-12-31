# 08 Injeção de SQL e sqlmap

A injeção de SQL é conhecida há mais de vinte anos, corrige-se com uma linha de código e continua a causar algumas das maiores fugas de dados. Nesta aula percebes de onde vem a falha, reconheces os seus tipos, corriges os quatro casos que aparecem em código real, limitas os estragos com o menor privilégio e detetas tentativas nos registos. Conheces também o sqlmap: o que faz, quando se usa num teste autorizado e porque é uma ferramenta pesada. Do módulo 06 trazes a categoria da injeção (A05:2025); do 07, a ideia de que tudo o que vem do cliente pode ser alterado.

**ATENÇÃO:** testar injeção de SQL num site alheio é acesso ilegítimo, e a tentativa também é punível (módulo 00). Os exemplos desta aula correm numa base de dados em memória, na tua máquina, com dados fictícios. O sqlmap é explicado a partir da documentação oficial e não foi executado.

## De onde vem a falha

Uma consulta SQL mistura duas coisas: a estrutura (o que fazer) e os dados (com que valores). A falha nasce quando o programa constrói a consulta colando texto:

    sql = "SELECT nome FROM produtos WHERE nome = '" + nome + "'"

A base de dados recebe uma só frase e não sabe que parte escreveu o programador e que parte escreveu o utilizador. No módulo 06 viste que o apelido O'Neill chega para a partir: o apóstrofo termina o texto e o resto passa a ser lido como SQL. Quem fizer isso de propósito pode acrescentar condições, e a consulta passa a responder a uma pergunta diferente da que o programador escreveu.

O que está em jogo depende da consulta e das permissões da conta:

| Propriedade (módulo 01) | Impacto possível |
|---|---|
| Confidencialidade | Ler tabelas inteiras, incluindo a dos utilizadores |
| Integridade | Alterar ou apagar registos |
| Disponibilidade | Consultas muito pesadas ou tabelas eliminadas |
| Autenticação | Contornar um login que compara a password dentro do SQL |

## Os tipos

A classificação depende de como o resultado chega a quem testa, e aparece assim nos relatórios:

| Tipo | Como a informação sai |
|---|---|
| Por erro | A mensagem de erro da base de dados mostra dados |
| Por união | Os resultados de outra consulta aparecem na página |
| Cega, por condição | A página muda conforme uma condição é verdadeira ou falsa |
| Cega, por tempo | A resposta demora mais quando a condição é verdadeira |
| De segunda ordem | O texto fica guardado e só causa a falha mais tarde, noutra consulta |

As cegas ensinam uma lição de defesa: esconder as mensagens de erro ajuda, mas não corrige nada. E a de segunda ordem ensina outra: os dados que vêm da tua própria base de dados também não são de confiança.

## Um caso real: MOVEit, 2023

Em maio de 2023, um grupo de extorsão, o Cl0p, explorou uma injeção de SQL ainda desconhecida no MOVEit, um programa de transferência de ficheiros usado por grandes organizações. A Progress publicou a correção a 31 de maio, mas os dados já estavam a sair. As contagens posteriores apontam para mais de 2700 organizações e mais de 90 milhões de pessoas afetadas.

Três lições: a falha estava num produto comprado, e não em código próprio; estava exposta à internet; e quem tinha os registos guardados conseguiu saber o que saiu.

## A correção: parâmetros

Com parâmetros, a estrutura segue primeiro e os valores depois, em separado. A base de dados já sabe o que vai fazer quando recebe o texto do utilizador, e trata-o sempre como um valor:

    bd.execute("SELECT nome FROM produtos WHERE nome = ?", (nome,))

Numa aplicação real há quatro casos, e é nos três últimos que as equipas escorregam. O ficheiro `exemplos/01-parametros.py` mostra-os todos.

### Pesquisa com LIKE

O padrão inteiro vai no parâmetro. Os sinais % e _ têm significado próprio no LIKE, por isso escapam-se:

    def contem(texto):
        escapado = texto.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")
        sql = "SELECT nome FROM produtos WHERE nome LIKE ? ESCAPE '\\'"
        return bd.execute(sql, (f"%{escapado}%",)).fetchall()

### Uma lista de valores

Cria-se um ponto de interrogação por elemento. O texto colado depende só do tamanho da lista, nunca do conteúdo:

    marcas = ", ".join("?" for _ in ids)
    bd.execute(f"SELECT nome FROM produtos WHERE id IN ({marcas})", ids)

### Nomes de colunas e ordenação

Um nome de coluna não pode ser parâmetro. Escolhe-se de uma lista fixa, escrita por ti:

    ORDENS = {"nome": "nome", "preco": "preco_cent"}
    coluna = ORDENS.get(campo)
    if coluna is None:
        raise ValueError(f"ordem desconhecida: {campo}")

A execução dos quatro casos:

    $ python exemplos/01-parametros.py
    valor:  [("Copo d'água",)]
    like:   [('Saco 100% algodão',)]
    lista:  [('Caneca',), ('Livro',)]
    ordem:  ["Copo d'água", 'Saco 100% algodão', 'Caneca', 'Livro']
    recusa: ordem desconhecida: tamanho

**NOTA:** um ORM usa parâmetros por ti, mas quase todos têm uma porta para SQL escrito à mão (raw, text, literal). É aí que a falha volta a entrar. Numa revisão de código, começa por procurar essas funções.

## O que não chega

| Medida | Porque não resolve |
|---|---|
| Apagar apóstrofos | Estraga nomes reais, e um valor numérico nem precisa deles |
| Lista de palavras proibidas | Há sempre outra forma de escrever o mesmo |
| Esconder os erros | A injeção cega continua possível |
| Validar só no navegador | O pedido altera-se com um proxy (módulo 07) |
| Uma firewall de aplicação (WAF) | Trava tentativas comuns e dá tempo, mas a falha continua lá |

Validar a entrada continua a ser boa prática: se um campo é um número, recusa o que não for. Mas é uma segunda camada, não a correção.

## Limitar os estragos: menor privilégio

Mesmo com tudo parametrizado, conta com o dia em que alguém se esquece. A conta que a aplicação usa na base de dados deve poder fazer só o que a aplicação precisa. Em `exemplos/02-menor-privilegio.py`, a ligação da pesquisa só pode ler a tabela dos produtos:

    $ python exemplos/02-menor-privilegio.py
    permitido: SELECT nome FROM produtos WHERE id = 1 -> [('Caneca',)]
    recusado:  SELECT email FROM clientes -> access to clientes.email is prohibited
    recusado:  DELETE FROM produtos -> not authorized

O exemplo usa o autorizador do SQLite. Num servidor como o PostgreSQL ou o MariaDB, faz-se com contas e permissões:

    CREATE USER 'pesquisa'@'est-dvwa' IDENTIFIED BY '...';
    GRANT SELECT ON loja.produtos TO 'pesquisa'@'est-dvwa';

A mesma injeção que revelaria a tabela dos clientes passa a receber uma recusa. E, tão importante como isso, a recusa fica registada.

## Detetar tentativas

Quem procura injeções provoca erros de SQL, e numa aplicação saudável esses erros são raros. O ficheiro `exemplos/03-detetar.py` conta-os por origem, num registo fictício em que os valores enviados foram substituídos por números:

    2026-12-31T09:00:04 172.19.0.7 GET /produtos?nome=[1] 500 erro_sql="syntax error"
    2026-12-31T09:00:05 172.19.0.7 GET /produtos?nome=[2] 500 erro_sql="syntax error"

    $ python exemplos/03-detetar.py
    ALERTA 172.19.0.7 4 erros de SQL
    rever  172.19.0.8 1 erros de SQL

Um erro isolado também merece uma visita: pode ser um cliente com apóstrofo no nome, e nesse caso o registo acabou de te mostrar uma falha antes de um atacante a encontrar.

| Sinal | Onde se vê |
|---|---|
| Vários erros de sintaxe SQL da mesma origem | Registo da aplicação |
| Pedidos ao mesmo parâmetro, sempre com valores diferentes | Registo do servidor web |
| Respostas com demoras muito regulares | Monitorização de tempos |
| Uma consulta que devolve milhares de linhas em vez de dez | Auditoria da base de dados |
| O agente de utilizador sqlmap | Registo do servidor web, se não foi alterado |

## O sqlmap

O sqlmap é uma ferramenta de código aberto que automatiza a deteção e a exploração de injeções de SQL. Recebe um endereço ou um pedido guardado, experimenta cada parâmetro com as técnicas da tabela dos tipos e identifica a base de dados. Num pentest serve para confirmar depressa uma suspeita e para medir o impacto.

| Opção | Para que serve, segundo a documentação |
|---|---|
| -u e -r | O alvo: um endereço, ou um pedido guardado num ficheiro |
| -p | Testar só o parâmetro indicado |
| --level | Quantidade de testes, de 1 a 5 (por omissão, 1) |
| --risk | Risco dos testes, de 1 a 3 (por omissão, 1) |
| --technique | Limitar as técnicas usadas |
| --batch | Não fazer perguntas, usar as respostas por omissão |
| --output-dir | Onde guardar os resultados |

O que um profissional tem em conta antes de o usar:

- **É ruidoso:** envia muitos pedidos por parâmetro. Combina a janela com o cliente e avisa a equipa de operações.
- **O risco é real:** nos níveis mais altos de --risk há testes que podem alterar dados, se o parâmetro cair numa consulta de atualização. Em produção, fica no valor por omissão.
- **Provar não é extrair:** para o relatório basta mostrar que a falha existe, por exemplo com a versão da base de dados. Copiar a tabela dos clientes viola o RGPD e quase sempre o âmbito.
- **Os resultados ficam no disco:** são dados do cliente. Protege-os e apaga-os no fim.

**DICA:** se tens acesso ao código, procurar consultas construídas com texto é mais rápido e mais completo do que qualquer ferramenta externa. O Semgrep faz essa procura (módulo 12).

## Como relatar

| Campo | Exemplo |
|---|---|
| Título | Injeção de SQL no parâmetro nome da pesquisa de produtos |
| Classificação | CWE-89, OWASP A05:2025 |
| Prova | O pedido, a resposta e a versão da base de dados; sem dados de clientes |
| Impacto | Leitura de todas as tabelas acessíveis à conta da aplicação |
| Correção | Consulta parametrizada; conta só com leitura dos produtos |
| Verificação | Repetir o pedido da prova depois da correção |

## Resumo

| Ideia | Em poucas palavras |
|---|---|
| Causa | Dados do utilizador colados à estrutura da consulta |
| Correção | Parâmetros, sempre |
| Colunas e ordenação | Escolher de uma lista fixa |
| Menor privilégio | A conta só pode o que a aplicação precisa |
| Deteção | Erros de SQL por origem, valores sempre diferentes, demoras regulares |
| sqlmap | Confirma e mede; ruidoso, só com autorização e com pouco risco |
| Prova | O mínimo que demonstra a falha |

## Erros comuns

| Erro | Porquê é grave | Como evitar |
|---|---|---|
| Parametrizar tudo menos o ORDER BY | Basta uma consulta frágil | Lista fixa de colunas |
| Confiar no ORM sem rever o SQL manual | A falha entra pelas funções raw | Procura-as na revisão de código |
| A aplicação ligar-se como administrador | Uma injeção dá acesso a tudo | Uma conta por função, com o mínimo |
| Subir o --risk do sqlmap em produção | Pode alterar dados do cliente | Valor por omissão, ou ambiente de testes |
| Extrair dados reais como prova | Viola o RGPD e o âmbito | Mostra só a versão da base de dados |

## Exercícios

**PRATICAR:** faz os exercícios 29 a 32 no módulo 17 e confere as soluções no módulo 19.

## Fontes oficiais

- [OWASP: injeção de SQL](https://owasp.org/www-community/attacks/SQL_Injection)
- [OWASP: prevenção de injeção de SQL](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)
- [OWASP: consultas parametrizadas por linguagem](https://cheatsheetseries.owasp.org/cheatsheets/Query_Parameterization_Cheat_Sheet.html)
- [CWE-89](https://cwe.mitre.org/data/definitions/89.html)
- [sqlmap, opções de utilização](https://github.com/sqlmapproject/sqlmap/wiki/Usage)
- [Fuga de dados do MOVEit (Wikipédia em inglês)](https://en.wikipedia.org/wiki/2023_MOVEit_data_breach)
