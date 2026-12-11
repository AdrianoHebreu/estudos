# Estado do projeto: Mini-Curso de Hebraico (do zero ao avançado)

**Ler este ficheiro primeiro ao retomar o trabalho.**

**Estado (2026-12-11): curso completo. Módulos 00 a 18 (parte 1 a 7) e parte 8: verificação automática com o Pealim, verificação visual no Word e no PowerPoint, módulos complementares 19 a 22 e roteiro interativo de 52 semanas. Falta só a revisão por um falante nativo.**

## 1. Resumo

- Pasta: `C:\temp\Sites\studies\hebrew_studies`. Aulas em Markdown (uma por módulo); `.docx` e `.pptx` gerados por `tools/build_course_artifacts.py` (copiado do curso de inglês). Nunca editar os ficheiros gerados.
- Público: pessoa de língua portuguesa (pt-PT, «tu») que parte do zero. Meta: ler, escrever frases, conversar e perceber hebraico falado e escrito (nível avançado). Hebraico moderno (ivrit); o bíblico tem só uma introdução no módulo 21.
- Pedido do utilizador: explicações claras, da alfabetização à criação de frases, leitura e conversação, com referências de sites para ouvir e praticar. Execução por partes para poupar tokens.

## 2. Módulos (plano) e estado

| Módulo | Tema | Estado |
|---|---|---|
| 00 | Introdução, método e recursos | feito |
| 01 | Alefbet 1: letras א a ל, direção, dagesh, vogais em prévia | feito |
| 02 | Alefbet 2: letras מ a ת, letras finais (מנצפ"ך), ש e שׂ, letras com o mesmo som, 22 letras | feito |
| 03 | Nikud e leitura: vogais, matres lectionis, shva, khataf, patach furtivo, dagesh, ditongos, acento, ler sem vogais, cursiva | feito |
| 04 | Primeiros passos: cumprimentos, pronomes, frase nominal sem verbo «ser», perguntas, números 1 a 10 | feito |
| 05 | Substantivos, género, plural (regular e irregular), artigo ה, adjetivos, demonstrativos, números com nomes | feito |
| 06 | Presente (16 verbos), negação, perguntas, advérbios, אֶת, verbo mais infinitivo | feito |
| 07 | יֵשׁ e אֵין, בְּ לְ מִ, preposições com pronome (ל e עִם), שֶׁל, família | feito |
| 08 | Dia a dia: comida, compras, direções, horas, dias, meses, cores, números 11 a 100, direções, transportes | feito |
| 09 | Passado: terminações, verbos comuns, היה (ser e ter), כבר e עוד לא, primeiras frases sem vogais | feito |
| 10 | Futuro (prefixos אית"ן), imperativo, אַל, infinitivo, יָכוֹל e צָרִיךְ | feito |
| 11 | Raízes (shorashim), prefixos מֹשֶׁה וְכָלֵב, os 7 binyanim, a mesma raiz em vários binyanim | feito |
| 12 | Smichut, comparação, conjunções, שֶׁ (completivas e relativas), אִם e כְּשֶׁ | feito |
| 13 | Conversação por situações (apresentar-se, telefone, convites, trabalho, saúde, viagem, pedir ajuda, opiniões) | feito |
| 14 | Hebraico avançado: pronomes de objeto, condicionais, discurso indireto, particípio passivo, registo formal e informal, gíria | feito |
| 15 | Ler e ouvir hebraico real: escadas de leitura e escuta, 3 textos, rotina de 30 minutos | feito |
| 16 | Exercícios práticos (139 exercícios, montados a partir de `tools/exercicios/ex_NN.md`, incluindo os módulos 19 a 22) | feito |
| 17 | Consulta rápida: alfabeto, vogais, pronomes, números, verbos nos três tempos, preposições, binyanim, smichut, frases | feito |
| 18 | Gabarito (139 soluções, montado a partir de `tools/exercicios/sol_NN.md`) | feito |
| 19 | Complementar: vocabulário por temas (casa, corpo e saúde, roupa, tempo, animais, cidade, trabalho, tecnologia, viagens, sentimentos) | feito |
| 20 | Complementar: cultura e festas (calendário, shabat, festas, saudações, dia a dia, respeito) | feito |
| 21 | Complementar: introdução ao hebraico bíblico (Génesis 1, vav consecutivo, sufixos, nome de Deus) | feito |
| 22 | Complementar: o teclado hebraico (disposição SI-1452 com teclas de teclado português, iPhone, Android, Windows, Mac, Nakdan) | feito |

Os módulos 19 a 22 vêm depois do gabarito para não renumerar o 16, o 17 e o 18 (referidos em todas as aulas). Os exercícios deles entram no 16 e no 18 como os outros.

Os nomes das pastas e os títulos dos módulos estão em `module_title_from_folder` no gerador: usar exatamente essas pastas (`02-Alefbet-2`, `03-Nikud-e-Leitura`, etc.). Ao criar o módulo 02, acertar o título para «O Alefbet (2): Restantes Letras e Letras Finais» se for preciso.

## 3. Hebraico em Word e PowerPoint (RTL)

`tools/rtl.py` corre ao gravar cada ficheiro. No Word: fonte e tamanho de escrita complexa (cs, 1,2 vezes o tamanho latino), `w:rtl` nas partes só com hebraico (as sequências mistas são divididas, para os espaços e a pontuação entre palavras hebraicas ficarem do lado certo) e `w:bidi` nos parágrafos que começam por hebraico e em que o hebraico não é minoria (uma frase portuguesa que começa por uma palavra hebraica continua da esquerda para a direita). No PowerPoint: `lang="he-IL"`, fonte cs, tamanho 15% maior nas partes hebraicas e `rtl="1"` com a mesma regra.

Verificado na parte 8: Word e PowerPoint exportados para PDF por COM e conferida a posição das palavras com PyMuPDF (as imagens EMF de página enganam a leitura da ordem; usar as coordenadas do PDF). Tabelas, frases mistas, pontuação e o bloco sem vogais do módulo 15 estão certos.

Convenção de transliteração: a sílaba acentuada vai toda em maiúsculas (taMID, shaLOM, toVIM); monossílabos todos em maiúsculas (KOL). Um script de normalização foi usado na parte 3; ao escrever, usa sempre a sílaba inteira. Em tabelas com hebraico e transliteração na mesma célula (profissões, verbos, adjetivos) o parágrafo fica RTL: confirmar a aparência no Word.

Regra de escrita nas aulas: o hebraico entra em tabelas (colunas Hebraico, Transliteração, Significado) ou no meio de frases em português. Diálogos em tabela com uma coluna por falante. Evitar linhas de código misturando hebraico e latino (a pontuação final fica do lado errado).

## 4. Exercícios

Cada módulo tem `tools/exercicios/ex_NN.md` e `sol_NN.md` com exercícios numerados a partir de 1 (formato `### Exercício N · Título` e `**Nível:** Iniciante|Intermédio|Avançado`; soluções `### Solução do exercício N`). No fim, um script monta os módulos 16 e 18 com numeração contínua, como no curso de inglês (`english_studies/16..`). Estão feitos: 00 a 15 e 19 a 22. Cada aula só tem a linha PRATICAR a apontar para o módulo 16. O script `python tools/montar_exercicios.py` junta os blocos e renumera: `--so16` monta só o módulo 16; sem opção monta também o 18 (a correr quando estiver tudo escrito). Depois de alterar um bloco, voltar a correr o script e gerar o módulo com `--only 16`.

## 5. Recursos (links)

Verificados por título: Pealim, StreetWise Hebrew, HebrewPod101, Wiktionary (Appendix:Hebrew alphabet), Wikcionário hebraico, Wikipédia hebraica, Duolingo, LingQ, italki, AnkiWeb (200 OK), ynet. Forvo, Academia da Língua Hebraica, Kan e Sefaria bloqueiam o `curl` (desafio Cloudflare, 403); na parte 8 foram confirmados pelo site oficial no Wikidata (P856) e por cópias recentes na Wayback Machine (200). A extensão do Chrome está desativada pela organização do utilizador: validar por curl. Também verificados (200): Hebcal, Mechon Mamre, Nakdan, páginas da Wikipedia citadas nos módulos 20 a 22, página de apoio da Apple sobre teclados do iPhone.

## 6. Como gerar

    export PYTHONIOENCODING=utf-8
    python tools/build_course_artifacts.py            # tudo
    python tools/build_course_artifacts.py --only 02,03
    python tools/apoio/lint.py hebrew_studies         # tem de dar 0 problemas
    python tools/montar_exercicios.py                 # depois de mexer em tools/exercicios
    python tools/roteiro/build_roteiro.py             # roteiro de 52 semanas (lê as aulas)

Verificação linguística (pedidos ao Pealim com pausa e cache; usar uma pasta de cache fora do projeto):

    python tools/apoio/verificar_pealim.py CACHE        # formas verbais
    python tools/apoio/verificar_vocalizacao.py CACHE SAIDA.tsv   # vogais de todas as palavras
    python tools/apoio/verificar_tonica.py CACHE SAIDA.tsv        # sílaba tónica da transliteração

Na parte 8 sobraram só falsos positivos (prefixos, nomes, numerais, formas bíblicas e grafias tradicionais como כִּסְאוֹת e בֶּטֶן). Depois: apagar `tools/__pycache__` e as pastas `__pycache__` de `tools/apoio` e `tools/roteiro`.

## 6b. Roteiro de 52 semanas

`Roteiro-52-Semanas/roteiro.html` é gerado (não editar). Plano em `tools/roteiro/plano.json` (semanas por módulo, recursos, temas do módulo 19 das semanas 8 a 17); modelo em `tools/roteiro/template.html` (adaptado do inglês). O gerador lê as aulas: secções repartidas pelos dias 1 a 3, exercícios do módulo 16, autoavaliação do «Resumo», vocabulário das tabelas (sem repetições; exporta TSV para o Anki), link «ouvir» para o Pealim e leitura pela voz hebraica do browser quando existe. Ao mudar uma aula, voltar a gerar o roteiro.

## 7. Regras de conteúdo

Português europeu e «tu». Callouts **DICA:**, **ATENÇÃO:**, **NOTA:**, **PRATICAR:**. Blocos de texto a copiar em 4 espaços. Sem itálico em títulos nem dentro de negrito, sem `|` em células, sem barras invertidas. Cada aula tem laboratório com resultado esperado, tabela de diagnóstico, Exercícios (linha PRATICAR) e Fontes oficiais. Transliteração simples (sh, kh, tz), acento em maiúsculas (shaLOM), pronúncia de Israel; aproximações com o português marcadas como tal. Hebraico com vogais nos primeiros módulos, sem vogais gradualmente depois do módulo 03, e sempre com transliteração até ao módulo 08. Verificar com cuidado cada palavra hebraica (letras, vogais, plural, género). Padrão do hebraico: o nikud é completo até ao módulo 03; do 04 ao 08 as frases levam vogais e transliteração; a partir do 09 passam gradualmente a texto sem vogais (com transliteração só em palavras novas). Corrigido na parte 8 com o Pealim: חַם (quente; חָם é sogro), מַה, לַמָּה (LAma), אֵיפֹה (Eifo), שִׁמְךָ, מֶלְצַר, פִּתָּה, פָלָאפֶל, בּוֹא, סַבָּא e סָבְתָא, SHTAyim, SHNAyim, SHMOne, GAra. Pontos por rever com falante nativo: o condicional irreal (módulo 14), o acento de palavras como בְּחֶבְרָה e וואטסאפ, a gíria (módulo 14),  acento e vogais dos números 13 a 19 (módulo 08, marcados no texto como aproximação), formas do passado de verbos terminados em ה e de movimento (módulo 09), formas do futuro e do imperativo dos verbos irregulares (módulo 10),  descrição das formas das letras parecidas, regra do shva inicial, pronúncia do ayin e do resh. Máximo de 3 agentes de cada vez; nunca terminar processos por nome.

## 8. Próximos passos possíveis

1. Revisão por um falante nativo (gíria, condicional irreal, números 13 a 19, pronúncia de ח, ר, ע). Nenhuma ferramenta substitui este passo.
2. Possível: áudio gerado para ditados; mais temas no módulo 19.
