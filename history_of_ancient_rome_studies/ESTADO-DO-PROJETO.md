# Estado do projeto: Mini-Curso de Roma Antiga

**Ler este ficheiro primeiro ao retomar o trabalho.**

**Estado (2026-12-30): curso completo (módulos 00 a 19), gerado, com lint a zero e links verificados. Falta uma revisão por um historiador da Antiguidade e mapas (o curso não tem figuras).**

## 1. Resumo

- Pasta: `C:\temp\Sites\studies\history_of_ancient_rome_studies`. Aulas em Markdown, uma por módulo; `.docx` e `.pptx` gerados por `tools/build_course_artifacts.py`, copiado do curso de física e adaptado (título, nomes dos módulos, secção «Fontes e leituras», que o gerador filtra dos objetivos). Nunca editar ficheiros gerados.
- Público: leitor de português europeu («tu»), sem latim nem grego. Âmbito: de 753 a.C. a 1453, com dois módulos sobre o Império do Oriente.
- Fio condutor: o «caderno do historiador» (linha do tempo, mapa e ficha de fonte com cinco perguntas, apresentados no módulo 00) e as ligações a Portugal sempre que são verdadeiras (Viriato, Bruto Galaico, Sertório, Lusitânia e Galécia, Conímbriga, Vipasca, suevos, Orósio e Idácio).
- Cada aula: abertura, secções de conteúdo, pelo menos duas caixas «Fonte em análise» (tradução própria de 15 a 70 palavras, «O que nos diz» e «O que devemos pôr em dúvida»), cronologia do módulo, mitos e erros comuns, laboratório, PRATICAR e «Fontes e leituras».
- Regras de escrita para quem acrescentar aulas: `tools/BRIEFING-AULAS.md` (fronteiras entre módulos, formas dos nomes, datas, rigor das citações, sites que funcionam a partir desta rede, limites do gerador, formato dos blocos de exercícios).
- Escrito numa sessão: 00 e 18 pelo coordenador; 01 a 05, 06 a 11 e 12 a 16 por três agentes em paralelo. O coordenador reviu cada bloco (lint, links, leitura das aulas, factos conferidos por amostragem) e harmonizou as datas entre aulas.

## 2. Módulos

| Módulo | Tema | Linhas |
|---|---|---|
| 00 | Fontes, ficha de fonte, citação dos autores antigos, datas romanas e Era de César, geografia, nomes romanos | 232 |
| 01 | Lácio e povos da Itália, lendas da fundação, arqueologia, Lapis Niger, os sete reis, 509 a.C. | 147 |
| 02 | Instituições da República, conflito das ordens, saque gaulês, guerras samnitas, Pirro, governo da Itália | 163 |
| 03 | Cartago, as três Guerras Púnicas, Aníbal, Cipião na Hispânia | 150 |
| 04 | Macedónia e Antíoco III, as duas Hispânias, bronze de Lascuta, Galba, Viriato, Bruto Galaico, Numância | 136 |
| 05 | Gracos, optimates e populares, Jugurta, Mário, Guerra Social, Sula, Sertório, Espártaco | 153 |
| 06 | Pompeu e Cícero, César na Hispânia Ulterior, Gália, Rubicão, idos de março, Áccio | 146 |
| 07 | Augusto: acordo de 27 a.C., poderes, exército, Ara Pacis, guerras cantábricas, Lusitânia e Emerita | 134 |
| 08 | Júlio-Cláudios, 69, Flávios, Vesúvio, direito latino na Hispânia | 135 |
| 09 | Antoninos e Severos, Trajano e Adriano, Constituição Antonina, economia | 139 |
| 10 | Estatutos, família, escravatura, casa, trigo, espetáculos, escola, moeda, Pompeia | 142 |
| 11 | Religião, culto imperial, judeus, literatura, direito, cristãos até 313 | 132 |
| 12 | Exército, limes, engenharia, Lusitânia (conventos, cidades, minas, vilas, deuses), Ponte de Trajano | 154 |
| 13 | Crise do século III, tetrarquia, Constantino, Juliano, Adrianópolis, Teodósio | 134 |
| 14 | 395 a 480, saques de 410 e 455, suevos na Galécia, Átila, 476, o debate sobre a queda | 142 |
| 15 | O Oriente até Heráclio: Justiniano e Teodora, Santa Sofia, reconquista, peste, os árabes | 141 |
| 16 | O Oriente até 1453: ícones, 1054, Manzikert, Comnenos, 1204, otomanos, herança de Roma | 136 |
| 17 | Exercícios práticos (68, quatro por módulo, níveis Iniciante, Intermédio e Avançado) | 738 |
| 18 | Consulta rápida: períodos, cronologia, magistraturas, imperadores, batalhas, províncias, sítios romanos em Portugal, autores, abreviaturas, glossário, contas com datas | 281 |
| 19 | Soluções e critérios (mesma numeração do 17) | 626 |

Numeração dos exercícios: o módulo NN tem os exercícios 4·NN + 1 a 4·NN + 4 (00 = 1 a 4, …, 16 = 65 a 68).

## 3. Comandos

    export PYTHONIOENCODING=utf-8
    python tools/montar_exercicios.py          # monta 17 e 19 a partir de tools/exercicios/ex_NN.md e sol_NN.md
    python tools/build_course_artifacts.py      # gera tudo; --only 05,06 para alguns módulos
    rm -rf tools/__pycache__

Lint (a partir de `C:\temp\Sites\studies`): `python history_of_ancient_rome_studies/tools/apoio/lint.py history_of_ancient_rome_studies`.

Ao mudar um exercício, muda o bloco `ex_NN.md` e `sol_NN.md`, corre o montar e regenera 17 e 19. Nunca escrevas diretamente em 17 nem em 19.

## 4. Verificações feitas

- Lint a zero nos 20 módulos; sem caracteres de controlo, sem «você», sem acentos graves.
- Office gerado sem `**`, sem links Markdown por converter e sem `%28`, `%29` ou `%2A` à vista; 173 hiperligações nos Word. O último diapositivo de cada módulo aponta para o seguinte, e o 19 diz «Mini-Curso concluído».
- Links: 9 (00), 46 (01 a 05), 50 (06 a 11), 47 (12 a 16) e 9 (18), todos com resposta 200 e título certo (curl), sem «Pagina amissa» na Latin Library.
- Citações: cada passagem entre «» foi conferida pelo agente no texto descarregado (latim na Latin Library; inglês na Wikisource, LacusCurtius, Fordham ou Livius.org). O coordenador conferiu por amostragem Lívio 1.41, Plínio 4.117–118 (Aeminienses entre os estipendiários), o sacerdote de Conímbriga (M. Júnio Latrão, 77–78) e o triunfo de Bruto Galaico (136 a.C.).
- Harmonização entre aulas: saque gaulês c. 387 a.C. (390 na data de Varrão); ditadura de Sula 82–80 a.C.; a data da criação da Lusitânia discute-se (Díon nomeia-a em 27 a.C., muitos historiadores põem a divisão definitiva entre 25 e 20 ou entre 16 e 13 a.C.); 395 não é uma divisão do império em dois Estados.

## 5. O que não foi conferido na fonte primária

- Bronze de Lascuta (CIL II 5041): texto e data só pela Wikipédia em espanhol.
- Diodoro sobre a origem de Viriato: só pela Wikipédia em português.
- Tácito, Histórias 3.72: só em latim.
- Filoteu de Pskov («Moscovo, terceira Roma»): frase curta tirada da Wikipédia inglesa.
- Nicetas Coniates e Liutprando citados sem capítulo (as traduções não têm divisão fixa); Hidácio citado pelo ano.
- 1453: não há tradução de domínio público das testemunhas (Barbaro, Sfrantzes, Kritovoulos); a aula usa as muralhas como fonte material.
- Datas em que as fontes divergem e o texto ficou prudente: consagração de Santa Sofia («dezembro de 537»), aclamação de Avito («na Gália»), morte de Viriato (139 a.C.; a Livius dá «140?»), morte de Ulpiano (223 ou 228).

## 6. Notas técnicas desta rede

- LacusCurtius só funciona por http, e os URLs levam `%2A` em vez de `*`. Não tem Lívio: usar a Wikisource («From_the_Founding_of_the_City», tradução de Roberts).
- The Latin Library devolve 200 com «Pagina amissa» nas páginas que não existem: procurar essa frase. O prefácio de Lívio é `livy/liv.pr.shtml`.
- O gerador corta os links no primeiro `)`: escrever `(` e `)` como `%28` e `%29` nos URLs.
- Bloqueados a partir daqui: UNESCO, World History Encyclopedia, Smarthistory, Met, Britannica, Património Cultural, Conímbriga (site oficial), Pleiades, DARE, Gutenberg. O Python não abre HTTPS: descarregar com curl e ler os ficheiros com Python.
- Ao gravar listas de URLs com Python no Windows, usar `newline='\n'`, senão o `\r` no fim de cada linha faz o curl falhar.

## 7. Limites e próximos passos possíveis

- Não há mapas nem figuras; os laboratórios pedem ao leitor que desenhe o mapa no caderno e usam o ORBIS.
- Revisão por um historiador da Antiguidade, sobretudo dos números (exércitos, mortos, populações), que aparecem sempre como «segundo X» ou como estimativas modernas.
- Possíveis módulos complementares, depois do 19 para não mudar a numeração: o latim das inscrições, Roma no cinema e na literatura, um roteiro de visitas aos sítios romanos em Portugal.

## 8. Custo

Cerca de 1 milhão de tokens no total: três agentes (01 a 05: cerca de 234 mil; 06 a 11: cerca de 192 mil; 12 a 16: cerca de 300 mil) mais o coordenador (planeamento, 00, 18, briefing, revisão, montagem e geração). Os agentes demoraram entre 70 e 80 minutos cada um, a trabalhar em paralelo.
