# Briefing para escrever as aulas do Mini-Curso de Roma Antiga

Este ficheiro é o guia de quem escreve as aulas (pessoas ou agentes). Lê-o inteiro antes de começar. Lê também o `CLAUDE.md` da raiz do repositório (`C:\temp\Sites\studies\CLAUDE.md`) e a aula `00-Introducao/00-Introducao.md`, que serve de modelo de tom e de formato.

## O curso

- Pasta: `C:\temp\Sites\studies\history_of_ancient_rome_studies`. Cada módulo é uma pasta com uma aula em Markdown; o Word e o PowerPoint são gerados por `tools/build_course_artifacts.py` (nunca se editam à mão).
- Público: adulto que lê português europeu, com a história do secundário e sem latim. Quer perceber Roma com rigor: o que aconteceu, porquê, e como é que o sabemos.
- Período: da fundação lendária (753 a.C.) à queda de Constantinopla (1453). As aulas 01 a 14 vão até 476 no Ocidente; as aulas 15 e 16 seguem o Império do Oriente.
- Língua: português europeu, forma «tu», nunca «você». Ortografia do Acordo de 1990, como nos outros cursos (ação, ótimo, atual), mas com as formas de Portugal: facto, contacto, receção. Frases curtas e claras.
- Fio condutor: o caderno do historiador. Em cada aula, o leitor lê pelo menos duas fontes antigas («Fonte em análise»), acrescenta datas à sua linha do tempo e lugares ao seu mapa. Sempre que for verdadeiro e relevante, liga a aula ao território que hoje é Portugal (Viriato, Sertório, César na Hispânia Ulterior, a província da Lusitânia, Olisipo, Ebora, Conímbriga, Bracara Augusta, os suevos, a Spania bizantina). Não forces a ligação quando ela não existe.

## Módulos

| Pasta | Título | Período | Exercícios |
|---|---|---|---|
| 00-Introducao | Introdução: fontes, datas e geografia | | 1 a 4 |
| 01-Origens-e-Monarquia | Origens e Monarquia | até 509 a.C. | 5 a 8 |
| 02-Republica-e-Conquista-da-Italia | A República e a conquista da Itália | 509 a 264 a.C. | 9 a 12 |
| 03-Guerras-Punicas | As Guerras Púnicas | 264 a 146 a.C. | 13 a 16 |
| 04-Mediterraneo-e-Hispania | O Mediterrâneo e a Hispânia | 200 a 133 a.C. | 17 a 20 |
| 05-Crise-da-Republica | A crise da República | 133 a 70 a.C. | 21 a 24 |
| 06-Cesar-e-o-Fim-da-Republica | César e o fim da República | 70 a 30 a.C. | 25 a 28 |
| 07-Augusto-e-o-Principado | Augusto e o Principado | 27 a.C. a 14 d.C. | 29 a 32 |
| 08-Julio-Claudios-e-Flavios | Júlio-Cláudios e Flávios | 14 a 96 | 33 a 36 |
| 09-Antoninos-e-Severos | Antoninos e Severos | 96 a 235 | 37 a 40 |
| 10-Sociedade-e-Vida-Quotidiana | Sociedade e vida quotidiana | temático | 41 a 44 |
| 11-Religiao-Cultura-e-Cristianismo | Religião, cultura e cristianismo | temático, até 313 | 45 a 48 |
| 12-Exercito-Engenharia-e-Lusitania | Exército, engenharia e Lusitânia romana | temático | 49 a 52 |
| 13-Crise-do-Seculo-III-e-Imperio-Tardio | A crise do século III e o Império tardio | 235 a 395 | 53 a 56 |
| 14-Queda-do-Ocidente | A queda do Ocidente | 395 a 476 | 57 a 60 |
| 15-Imperio-do-Oriente-ate-Heraclio | O Império do Oriente até Heráclio | 395 a 641 | 61 a 64 |
| 16-Imperio-do-Oriente-ate-1453 | O Império do Oriente até 1453 | 641 a 1453 | 65 a 68 |
| 17-Exercicios-Praticos | Exercícios (montado a partir dos blocos) | | |
| 18-Cheat-Sheet | Consulta rápida | | |
| 19-Gabarito | Soluções (montado a partir dos blocos) | | |

O nome do ficheiro da aula é o da pasta com `.md` (por exemplo `03-Guerras-Punicas/03-Guerras-Punicas.md`).

## Fronteiras entre módulos (para não repetir)

- 00: tipos de fontes, como citar, datas (a.C., d.C., ano da fundação, consulados), geografia geral, nomes romanos, vocabulário de base. As outras aulas não voltam a explicar isto; remetem para o 00.
- 01: geografia do Lácio, povos da Itália (latinos, sabinos, etruscos, gregos), lendas (Eneias, Rómulo e Remo), arqueologia das origens, os sete reis, a queda da Monarquia. Termina em 509 a.C.
- 02: as instituições da República (magistraturas, Senado, assembleias, tribunos, cursus honorum), o conflito das ordens até à lei Hortênsia (287 a.C.), a conquista da Itália até 264 a.C. (Veios, o saque gaulês, a guerra latina, as guerras samnitas, Pirro), alianças, colónias, a via Ápia. A análise de Políbio sobre a constituição mista (livro 6) fica aqui.
- 03: Cartago e as três Guerras Púnicas, incluindo a Hispânia dos Barca e as campanhas de Cipião na Hispânia. Termina na destruição de Cartago (146 a.C.).
- 04: o Oriente grego (guerras macedónicas, Antíoco III, Corinto em 146 a.C., a província da Ásia em 133 a.C.) e a Hispânia de 197 a 133 a.C. (as duas províncias, Galba, Viriato, Décimo Júnio Bruto, Numância), e as consequências da expansão (escravatura em massa, riqueza, helenização, Catão, o Velho).
- 05: os Gracos, Jugurta, Mário e o exército, cimbros e teutões, a Guerra Social, Sula, Sertório na Hispânia, Espártaco, o consulado de Pompeu e Crasso (70 a.C.).
- 06: Pompeu no Oriente, Cícero e Catilina, César na Hispânia Ulterior, os triunviratos, a Gália, a guerra civil, a ditadura, os Idos de março, Filipos, Áccio e o Egito (30 a.C.). César como autor.
- 07: o acordo de 27 a.C., os poderes e títulos de Augusto, as Res Gestae, as reformas (exército profissional, pretorianos, administração), a propaganda (Ara Pacis, moedas), as fronteiras (Teutoburgo), as guerras cantábricas e a divisão da Hispânia em três províncias (criação da Lusitânia, fundação de Emerita Augusta), a sucessão. A arqueologia da Lusitânia fica para o 12; a literatura augustana para o 11.
- 08: de Tibério a Domiciano, o ano dos quatro imperadores (Galba e Otão vinham da Hispânia), a revolta judaica, o Vesúvio, o Coliseu, o direito latino de Vespasiano na Hispânia; Tácito e Suetónio como fontes. O incêndio de 64 é narrado aqui; a análise do cristianismo fica para o 11.
- 09: de Nerva a Alexandre Severo: as adoções, Trajano (de Itálica, na Bética), Adriano, Antonino Pio, Marco Aurélio (remete para o curso de estoicismo), Cómodo, os Severos, a Constituição Antonina (212). A «pax romana» e a economia do império.
- 10: ordens sociais e estatutos jurídicos, patronos e clientes, família, mulheres, escravatura e libertos, a cidade e a casa, alimentação, espetáculos, educação, moeda e preços, Pompeia como fonte. Sem narrativa política.
- 11: religião cívica e doméstica, sacerdócios, culto imperial, cultos de mistério, o judaísmo no império, literatura latina (de Plauto a Juvenal), direito e jurisconsultos, filosofia em Roma, arte e retrato; o cristianismo das origens ao Edito de Milão (313): Paulo, as perseguições, Plínio e Trajano. O reinado de Constantino e a cristianização do império ficam para o 13.
- 12: o exército (legião, auxiliares, carreira, acampamentos, limes), a engenharia (estradas, pontes, aquedutos, betão) e a Lusitânia romana e o atual território português: a província e as suas capitais de convento, as cidades, as estradas, as minas, as vilas, o garum, os deuses locais (Endovélico), o latim e o português, os museus. Atenção: o norte de Portugal (a norte do Douro, incluindo Bracara Augusta) pertencia à Galécia, não à Lusitânia.
- 13: a crise do século III (235 a 284), Diocleciano e a tetrarquia, o Edito dos Preços, a Grande Perseguição, Constantino (Ponte Mílvia, Niceia, Constantinopla, o soldo), Juliano, Adrianópolis (378), Teodósio e a divisão de 395.
- 14: de 395 a 476 no Ocidente: Estilicão, a travessia do Reno (406), suevos, vândalos e alanos na Hispânia (409), o reino suevo da Galécia (Braga), Alarico e o saque de 410, os visigodos, os vândalos em África, Átila, o saque de 455, Ricímero, Odoacro e Rómulo Augústulo (476), Júlio Nepos (480); o debate historiográfico sobre a «queda» (Gibbon, Pirenne, Brown, Heather, Ward-Perkins).
- 15: o Império do Oriente de 395 a 641: Constantinopla e as muralhas de Teodósio II, o Código Teodosiano, os concílios, Justiniano e Teodora (Nika, Corpus Iuris Civilis, Santa Sofia, Belisário, a reconquista de África e de Itália, a Spania no sul da Hispânia, a peste), Procópio como fonte, Heráclio, a guerra persa e as conquistas árabes. O nome «bizantino» é moderno: os habitantes chamavam-se romanos.
- 16: de 641 a 1453: os cercos árabes e o fogo grego, o iconoclasmo, Carlos Magno e a questão dos dois impérios, a dinastia macedónia, Cirilo e Metódio, Basílio II, o cisma de 1054, Manzikert (1071), Aleixo I e as cruzadas (Ana Comnena), 1204, Niceia e a recuperação de 1261, os otomanos, o cerco e a queda de 29 de maio de 1453; o legado (direito, ortodoxia, manuscritos gregos e Renascimento, «Terceira Roma»). Fecha o curso.

## Estrutura de cada aula (130 a 180 linhas)

1. `# NN Título` e um parágrafo de abertura: o período, o que vais aprender e o que precisas das aulas anteriores.
2. Se for útil, um **NOTA:** sobre as datas ou as fontes do período.
3. Entre 5 e 8 secções `## ...` com a matéria, por ordem cronológica (ou temática nos módulos 10 a 12). Usa tabelas para personagens, instituições, batalhas e comparações.
4. Pelo menos duas caixas `### Fonte em análise: Autor, Obra referência` (por exemplo `### Fonte em análise: Tácito, Anais 15.44`). Cada uma tem: quem escreveu, quando e a que distância dos factos; a passagem numa tradução tua, entre «», com 15 a 70 palavras; o que a passagem nos diz; o que devemos pôr em dúvida (viés, distância, objetivo do autor, o que falta). Pode haver uma terceira com uma fonte material (inscrição, moeda, edifício, achado arqueológico), descrita sem citação.
5. `## Cronologia do módulo`: tabela Data e Acontecimento, com 8 a 15 linhas.
6. `## Mitos e erros comuns`: tabela Erro e Correção, com 4 a 7 linhas. Só correções que confirmaste.
7. `## Laboratório`: uma atividade com objetivo, resultado esperado e passos numerados (linha do tempo, mapa no ORBIS, comparar duas fontes, ler uma inscrição ou uma moeda, planear a visita a um sítio arqueológico português, escrever um parágrafo de historiador).
8. `## Exercícios`: uma linha **PRATICAR:** com os números dos exercícios do módulo, por exemplo «faz os exercícios 13 a 16 no módulo 17 e confere as soluções no módulo 19.»
9. `## Fontes e leituras`: lista de 5 a 10 links verificados (ver abaixo). Este título é obrigatório e tem de ser o último.

Callouts disponíveis, no início do parágrafo: `**DICA:**`, `**ATENÇÃO:**`, `**NOTA:**`, `**PRATICAR:**`.

## Nomes, datas e números

- Nomes na forma portuguesa habitual: Rómulo, Numa Pompílio, Tarquínio, o Soberbo, Sérvio Túlio, Aníbal, Cipião Africano, Catão, o Velho, Tibério e Caio Graco, Mário, Sula, Pompeu, Crasso, Cícero, Júlio César, Marco António, Octaviano (Augusto depois de 27 a.C.), Tibério, Calígula, Cláudio, Nero, Vespasiano, Tito, Domiciano, Trajano, Adriano, Marco Aurélio, Cómodo, Sétimo Severo, Caracala, Diocleciano, Constantino, Juliano, Teodósio, Estilicão, Alarico, Átila, Odoacro, Rómulo Augústulo, Justiniano, Teodora, Belisário, Heráclio, Basílio II, Aleixo Comneno, Ana Comnena, Maomé II, Constantino XI. Lugares: Cartago, Canas, Zama, Numância, Alésia, Rubicão, Farsália, Áccio, Teutoburgo, Adrianópolis, Ravena, Constantinopla. Na primeira ocorrência de um termo latino, dá a forma latina em itálico e a explicação (por exemplo *cursus honorum*, a sequência das magistraturas); depois usa o termo sem itálico se for comum.
- Datas: «753 a.C.», «14 d.C.» (o «d.C.» só quando houver ambiguidade; depois do ano 100 normalmente não é preciso), «c. 390 a.C.» para datas aproximadas, «século III a.C.» com numeração romana. Intervalos: «218 a 201 a.C.» no texto e «218–201 a.C.» nas tabelas. Para a Monarquia e o início da República, as datas são as da cronologia tradicional (de Varrão) e devem ser apresentadas como tal.
- Números: espaço como separador de milhares (50 000), vírgula decimal. Efetivos de exércitos, mortos e populações antigas só com a origem: «segundo Políbio» ou «as estimativas modernas variam entre X e Y». Não inventes números.

## Rigor e citações (obrigatório)

- As citações são traduções tuas para português, feitas a partir de uma tradução inglesa em domínio público e, quando possível, conferidas com o original latino ou grego. Antes de escreveres uma citação, vai buscar o texto com curl e confirma que a passagem está lá, com a referência certa (livro e capítulo). Se não a conseguires confirmar, não ponhas aspas: resume a ideia e cita a referência, ou escolhe outra passagem.
- Nunca copies traduções modernas com direitos de autor, nem frases de historiadores modernos. Podes resumir as ideias deles e citar o livro sem link.
- Referências por divisões fixas: Lívio 1.7; Políbio 6.11; Tácito, Anais 15.44; Tácito, Histórias 1.4; Suetónio, César 82; Plutarco, César 66; Apiano, Guerras Ibéricas 60; Díon Cássio 53.12; Res Gestae 34; Plínio, o Jovem, Cartas 10.96; Plínio, o Velho, História Natural 3.30; Amiano Marcelino 31.13; Procópio, Guerras 1.24; Procópio, História Secreta 9; Ana Comnena, Alexíada 10.5. Na primeira vez que um autor aparece numa aula, diz quem é e quando escreveu.
- Datas e factos: confirma-os na Wikipédia (portuguesa ou inglesa), na LacusCurtius ou no Livius.org; quando as fontes divergem, diz «c.» ou apresenta as alternativas. Os mitos e erros comuns também têm de ser confirmados.
- No relatório final, faz a lista das passagens citadas entre aspas, dizendo para cada uma onde a conferiste (site e página); e a lista do que não conseguiste conferir.

## Onde encontrar os textos (testado a partir desta rede, dezembro de 2026)

- LacusCurtius (Bill Thayer, Universidade de Chicago): traduções Loeb antigas, em domínio público, de Políbio, Plutarco, Suetónio, Díon Cássio, Apiano, Amiano Marcelino, das Res Gestae e de muitos outros. **Só funciona por http** (o https falha nesta rede): `http://penelope.uchicago.edu/Thayer/E/Roman/Texts/Polybius/6*.html`. Nos links Markdown, escreve o asterisco como `%2A` (`.../Polybius/6%2A.html`), que o servidor aceita, porque o asterisco confunde o gerador. A LacusCurtius não tem Lívio. Índice: `http://penelope.uchicago.edu/Thayer/E/Roman/Texts/home.html`.
- Wikisource em inglês: Lívio na tradução de Roberts (`https://en.wikisource.org/wiki/From_the_Founding_of_the_City`), Tácito (`https://en.wikisource.org/wiki/The_Annals_%28Tacitus%29/Book_15`), Suetónio (`The_Lives_of_the_Twelve_Caesars`), Plutarco (`Plutarch%27s_Lives_%28Clough%29`) e outros. Para procurar: `https://en.wikisource.org/w/api.php?action=query&list=search&srsearch=...&format=json`.
- The Latin Library (textos latinos): `https://www.thelatinlibrary.com/livy/liv.1.shtml`, `https://www.thelatinlibrary.com/tacitus/tac.ann15.shtml`. **Atenção:** uma página que não existe responde 200 com o texto «Pagina amissa»: confirma o conteúdo, não só o código. Os índices por autor estão em `https://www.thelatinlibrary.com/liv.html`, `.../tac.html` e semelhantes.
- Perseus (Tufts): textos gregos e latinos e traduções, `https://www.perseus.tufts.edu/hopper/`.
- Internet History Sourcebooks (Universidade Fordham): excertos de fontes antigas e bizantinas, `https://sourcebooks.fordham.edu/ancient/asbook09.asp` e `https://sourcebooks.fordham.edu/byzantium/`.
- Wikipédia em português e em inglês; Livius.org (`https://www.livius.org/`, algumas páginas dão 404); ORBIS, o modelo de viagens no mundo romano (`https://orbis.stanford.edu/`); Dumbarton Oaks (`https://www.doaks.org/`); Museu Nacional de Arqueologia (`https://www.museunacionalarqueologia.gov.pt/`).
- Bloqueados a partir desta rede (Cloudflare ou outra proteção): UNESCO (whc.unesco.org), World History Encyclopedia, Smarthistory, Metropolitan Museum, Britannica, Património Cultural (patrimoniocultural.gov.pt), conimbriga.gov.pt, De Imperatoribus Romanis (roman-emperors.sites.luc.edu), Pleiades, DARE, Project Gutenberg. Podes recomendá-los como leitura, mas sem link. Para um sítio arqueológico português, usa a página da Wikipédia em português.

Para verificar um link: `curl -sL -m 30 -A "Mozilla/5.0" -o pagina.html -w "%{http_code}" "<url>"` e depois confirma o título com `grep -i -A2 "<title" pagina.html` (há títulos noutra linha) e, se o título for vago, um bocado do conteúdo. O Python não consegue abrir ligações HTTPS nesta rede: descarrega com curl e lê o ficheiro com Python, com `PYTHONIOENCODING=utf-8`. Não inventes links: só os que confirmaste.

## Limitações do gerador (obrigatório)

- Nenhum carácter `|` dentro de células de tabela (parte a célula).
- Sem itálico em títulos nem dentro de negrito; sem acento grave (código) dentro de negrito; sem três acentos graves; sem acentos graves soltos. Esta aula não tem código: evita os acentos graves.
- Asteriscos só para negrito e itálico, sempre aos pares; nos links, `%2A` em vez de `*`.
- Nos URLs dos links, nada de parênteses: o gerador corta o link no primeiro `)`. Escreve `%28` e `%29` (por exemplo `https://en.wikisource.org/wiki/The_Annals_%28Tacitus%29/Book_15`, testado).
- Tabelas Markdown simples, com o mesmo número de células em todas as linhas; sem formatação dentro das células.
- Nenhum carácter de controlo.
- Verificação: `python tools/apoio/lint.py history_of_ancient_rome_studies/<pasta do módulo>` (correr a partir de `C:\temp\Sites\studies`, ou com caminho absoluto) tem de dar «problemas: 0».

## Exercícios e soluções (blocos)

Cada módulo tem dois ficheiros em `history_of_ancient_rome_studies/tools/exercicios/`: `ex_NN.md` e `sol_NN.md` (NN = número do módulo com dois dígitos). Não escrevas nos módulos 17 e 19: o coordenador monta-os com `python tools/montar_exercicios.py`.

Formato de `ex_NN.md` (quatro exercícios, numeração global da tabela acima, do mais fácil ao mais difícil):

    ### Exercício 13 · Título curto

    **Nível:** Iniciante

    Enunciado completo. Se o exercício usar uma fonte, cita a passagem no enunciado (tradução tua, conferida) com a referência.

Níveis: Iniciante, Intermédio, Avançado (pelo menos um de cada por módulo). Tipos a variar: ordenar acontecimentos, ligar personagens e factos, analisar uma fonte (quem, quando, para quê, o que se pode e não se pode concluir), comparar duas fontes ou dois períodos, raciocinar com um mapa ou com distâncias, escrever um parágrafo de argumentação (Avançado). Formato de `sol_NN.md`:

    ### Exercício 13

    Resposta completa, com as datas e as razões.

    **Critérios:** o que tem de estar presente para considerar o exercício resolvido.

## Execução

- Usa `python` com `export PYTHONIOENCODING=utf-8`.
- Não geres os .docx/.pptx (o coordenador gera tudo no fim) e não toques em módulos que não são teus, nem noutros cursos.
- Ficheiros temporários só na tua pasta de trabalho (indicada no pedido); apaga-a no fim. Não deixes `__pycache__` nem ficheiros `.md` fora das pastas dos módulos.
