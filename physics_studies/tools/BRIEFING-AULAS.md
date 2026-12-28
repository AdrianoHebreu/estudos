# Briefing para escrever as aulas do Mini-Curso de Física

Este ficheiro é o guia de quem escreve as aulas (pessoas ou agentes). Lê-o inteiro antes de começar. Lê também o `CLAUDE.md` da raiz do repositório (`C:\temp\Sites\studies\CLAUDE.md`).

## O curso

- Pasta: `C:\temp\Sites\studies\physics_studies`. Cada módulo é uma pasta com uma aula em Markdown; o Word e o PowerPoint são gerados por `tools/build_course_artifacts.py` (nunca se editam à mão).
- Público: quem acabou o secundário ou está no início da universidade e quer rever ou aprender física com rigor. Matemática pedida: álgebra, trigonometria, vetores e gráficos. O cálculo (derivadas e integrais) aparece só em caixas **NOTA:** para quem já o conhece; nenhum exercício obrigatório depende dele.
- Língua: português europeu, forma «tu», nunca «você». Frases curtas e claras. Termos portugueses de Portugal: comboio, autocarro, ecrã, telemóvel, frigorífico, travar, metro (unidade e transporte), quilograma, binário (momento de uma força), rendimento, corrente alterna.
- Fio condutor: situações portuguesas reais e verificáveis (o comboio Alfa Pendular entre Lisboa e Porto, a Ponte 25 de Abril, o elétrico 28, a Serra da Estrela, as ondas da Nazaré, a central do Alqueva, uma bicicleta em Lisboa, um frigorífico de casa). Os números destas situações têm de ser plausíveis; se usares um valor real (por exemplo a altura de uma torre), confirma-o ou diz que é aproximado.

## Módulos

| Pasta | Título | Exercícios |
|---|---|---|
| 00-Introducao | Introdução: grandezas, unidades e vetores | 1 a 4 |
| 01-Cinematica | Cinemática | 5 a 8 |
| 02-Dinamica-Leis-de-Newton | Dinâmica: leis de Newton | 9 a 12 |
| 03-Trabalho-e-Energia | Trabalho e energia | 13 a 16 |
| 04-Momento-Linear-e-Colisoes | Momento linear e colisões | 17 a 20 |
| 05-Rotacao-e-Gravitacao | Rotação, equilíbrio e gravitação | 21 a 24 |
| 06-Oscilacoes-e-Ondas | Oscilações e ondas (inclui o som) | 25 a 28 |
| 07-Fluidos | Fluidos | 29 a 32 |
| 08-Termodinamica | Termodinâmica | 33 a 36 |
| 09-Eletrostatica | Eletrostática | 37 a 40 |
| 10-Corrente-e-Circuitos | Corrente elétrica e circuitos | 41 a 44 |
| 11-Magnetismo-e-Inducao | Magnetismo e indução | 45 a 48 |
| 12-Ondas-Eletromagneticas-e-Otica | Ondas eletromagnéticas e ótica | 49 a 52 |
| 13-Fisica-Moderna | Física moderna | 53 a 56 |
| 14-Exercicios-Praticos | Exercícios (montado a partir dos blocos) | |
| 15-Cheat-Sheet | Consulta rápida | |
| 16-Gabarito | Soluções (montado a partir dos blocos) | |

O nome do ficheiro da aula é o da pasta com `.md` (por exemplo `01-Cinematica/01-Cinematica.md`).

## Estrutura de cada aula (120 a 170 linhas)

1. `# NN Título` e um parágrafo de abertura: o que vais aprender e o que precisas dos módulos anteriores.
2. Entre 5 e 8 secções `## ...` com os conceitos, por ordem. Cada conceito: ideia em palavras, depois a fórmula, depois o significado de cada símbolo com a unidade SI.
3. Pelo menos três **exemplos resolvidos** (`### Exemplo resolvido: ...`), com os dados, o que se pede, a fórmula, as contas com unidades e uma frase de verificação (ordem de grandeza ou unidade). Pelo menos um com uma situação portuguesa.
4. Uma tabela de fórmulas do módulo (`## Resumo das fórmulas`: fórmula, significado, unidades).
5. `## Erros comuns`: tabela com o erro, porque acontece e como evitar.
6. `## Experiência`: uma experiência simples e segura em casa (régua, telemóvel, garrafa, balança de cozinha) ou uma simulação PhET, com o que medir e o que esperar.
7. `## Exercícios`: uma linha **PRATICAR:** com os números dos exercícios do módulo (estão no módulo 14; soluções no 16).
8. `## Fontes e leituras`: lista de links verificados (ver abaixo). Este título é obrigatório e tem de ser o último.

Callouts disponíveis: `**DICA:**`, `**ATENÇÃO:**`, `**NOTA:**`, `**PRATICAR:**` no início do parágrafo.

## Notação e escrita das fórmulas

- Fórmulas em texto corrido com Unicode: v = v₀ + a·t, x = x₀ + v₀·t + ½·a·t², F = m·a, Ec = ½·m·v², ε₀, μ₀, Δx, ω = 2π/T. Índices e expoentes com os caracteres Unicode (₀₁₂₃, ², ³, ⁻¹, ⁻³). Já foi testado: Calibri e Consolas mostram-nos bem no Word e no PowerPoint.
- Multiplicação com «·»; notação científica com «×»: 3,0 × 10⁸ m/s. Sinal de menos «−» nas fórmulas.
- **Vírgula decimal** (9,8 m/s², 1,5 kg), com espaço entre o número e a unidade. Ângulos em graus com «°».
- g = 9,8 m/s² salvo indicação contrária (diz quando arredondas para 10).
- Vetores em negrito no texto (**F**, **v**) e o módulo sem negrito (F, v). Nunca uses caracteres combinados (seta por cima, barra por cima): não aparecem bem.
- Resultados com 2 ou 3 algarismos significativos, coerentes com os dados.
- Contas mais longas podem ir num bloco indentado com 4 espaços (aparece em letra monoespaçada), uma linha por passo.

## Limitações do gerador (obrigatório)

- Nenhum carácter `|` dentro de células de tabela (parte a célula). Para o valor absoluto escreve «em módulo» ou usa o nome da grandeza.
- Sem itálico em títulos nem dentro de negrito; sem acento grave (código) dentro de negrito; sem três acentos graves; sem acentos graves soltos.
- Tabelas Markdown simples, com o mesmo número de células em todas as linhas; sem formatação dentro das células.
- Nenhum carácter de controlo.
- Verificação: `python tools/apoio/lint.py physics_studies/<pasta do módulo>` (caminho relativo a `C:\temp\Sites\studies`, ou absoluto) tem de dar «problemas: 0».

## Exercícios e soluções (blocos)

Cada módulo tem dois ficheiros em `physics_studies/tools/exercicios/`: `ex_NN.md` e `sol_NN.md` (NN = número do módulo com dois dígitos). Não escrevas nos módulos 14 e 16: o coordenador monta-os com `python tools/montar_exercicios.py`.

Formato de `ex_NN.md` (quatro exercícios, numeração global da tabela acima, do mais fácil ao mais difícil):

    ### Exercício 5 · Título curto

    **Nível:** Iniciante

    Enunciado com todos os dados e unidades.

Níveis: Iniciante, Intermédio, Avançado (pelo menos um de cada por módulo). Formato de `sol_NN.md`:

    ### Exercício 5

    Resolução passo a passo, com as contas e as unidades, e o resultado final em negrito no fim (por exemplo **v = 25 m/s**).

    **Critérios:** o que tem de estar certo para considerar o exercício resolvido.

## Rigor (obrigatório)

- **Todas as contas** (exemplos resolvidos e soluções) são feitas com Python antes de as escreveres, por exemplo `python -c "import math; print(0.5*1200*25**2)"`. Confere também as unidades e a ordem de grandeza.
- Constantes: usa os valores do CODATA 2022 (NIST) e do SI de 2019 (BIPM), com os algarismos que precisares: c = 299 792 458 m/s (exato), h = 6,626 070 15 × 10⁻³⁴ J·s (exato), e = 1,602 176 634 × 10⁻¹⁹ C (exato), k_B = 1,380 649 × 10⁻²³ J/K (exato), N_A = 6,022 140 76 × 10²³ mol⁻¹ (exato), G = 6,674 30 × 10⁻¹¹ N·m²/kg², ε₀ = 8,854 187 8188 × 10⁻¹² F/m, mₑ = 9,109 383 7139 × 10⁻³¹ kg, mₚ = 1,672 621 925 95 × 10⁻²⁷ kg, R = 8,314 462 618 J/(mol·K). Na prática usa 3 algarismos (G = 6,67 × 10⁻¹¹).
- Não afirmes factos históricos ou números do mundo real sem os confirmar; se não puderes confirmar, não os uses ou diz que são aproximados.
- Não inventes links: só os que confirmaste com curl (título certo, não só o código 200).

## Fontes e links

A extensão do Chrome está desativada: usa `curl -sL -A "Mozilla/5.0" -o <ficheiro> -w "%{http_code}" <url>` e confirma o `<title>`.

- OpenStax University Physics (livre, CC BY 4.0), volumes 1, 2 e 3. As páginas dos capítulos têm a forma `https://openstax.org/books/university-physics-volume-1/pages/3-introduction` (título «Ch. 3 Introduction - University Physics Volume 1 | OpenStax»). Volume 1: mecânica, gravitação, fluidos, oscilações, ondas e som. Volume 2: termodinâmica e eletromagnetismo. Volume 3: ótica e física moderna. Confirma o número do capítulo pelo título. Não uses as páginas `openstax.org/details/books/...`: respondem 200 com o título genérico «OpenStax» mesmo quando o livro não existe, por isso não se conseguem verificar. As páginas de capítulos dão 404 quando não existem.
- HyperPhysics (Georgia State University): `http://hyperphysics.phy-astr.gsu.edu/hbase/...` (o título vem vazio no curl; confirma o conteúdo da página).
- Simulações PhET em português: `https://phet.colorado.edu/pt/` e páginas de simulações (`https://phet.colorado.edu/pt/simulations/<nome>`), confirmadas pelo conteúdo.
- Constantes: `https://physics.nist.gov/cuu/Constants/index.html`; SI: `https://www.bipm.org/en/measurement-units`.
- As Feynman Lectures (Caltech) estão bloqueadas por Cloudflare a partir desta rede: podes citá-las como leitura, sem link.

## Execução

- Usa `python` com `export PYTHONIOENCODING=utf-8`.
- Não geres os .docx/.pptx (o coordenador gera tudo no fim) e não toques em módulos que não são teus, nem nos ficheiros do curso de Bun.
- Ficheiros temporários só na tua pasta de trabalho (indicada no pedido); apaga-a no fim. Não deixes `__pycache__`.
