# 12 Ondas eletromagnéticas e ótica

A luz do Sol, o sinal do Wi-Fi, o forno de micro-ondas e a radiografia no hospital são a mesma coisa: ondas eletromagnéticas, com comprimentos de onda diferentes. Neste módulo vês de onde vêm essas ondas (as equações de Maxwell) e como é o espetro, e depois a ótica: como a luz se reflete e se refrata, como funcionam os espelhos, as lentes, o olho e os óculos, e os fenómenos que só se explicam com ondas: a interferência, a difração e a polarização.

Vais precisar das ondas e da interferência (módulo 06), do campo elétrico (módulo 09) e do campo magnético e da indução (módulo 11). O módulo 13 parte daqui para a luz em quanta, os fotões.

## As equações de Maxwell e a luz

James Clerk Maxwell (1831–1879) reuniu tudo o que se sabia de eletricidade e magnetismo em quatro leis, as equações de Maxwell. Em palavras:

1. As cargas elétricas criam campo elétrico (lei de Gauss, módulo 09).
2. Não há polos magnéticos isolados: as linhas de campo magnético fecham-se sempre.
3. Um campo magnético que varia cria um campo elétrico (lei de Faraday, módulo 11).
4. As correntes criam campo magnético (lei de Ampère, módulo 11), e um campo elétrico que varia também.

A segunda metade da quarta lei foi o contributo de Maxwell. Com ela, um campo elétrico que varia cria um campo magnético que varia, que cria um campo elétrico, e assim por diante: a perturbação propaga-se sozinha, mesmo no vazio, como uma onda eletromagnética. As equações davam a velocidade dessa onda:

    c = 1 / √(ε₀·μ₀) = 1 / √(8,854 × 10⁻¹² × 1,257 × 10⁻⁶) = 3,00 × 10⁸ m/s

Era a velocidade da luz já medida, e a conclusão parecia inevitável: a luz é uma onda eletromagnética. Com os valores CODATA de ε₀ e μ₀, a conta dá 299 792 458 m/s, o valor fixado no SI. A partir de 1887, Heinrich Hertz produziu e detetou em laboratório ondas eletromagnéticas que não eram luz e confirmou a previsão. Numa onda eletromagnética, o campo elétrico **E** e o campo magnético **B** oscilam em fase, perpendiculares um ao outro e à direção de propagação: é uma onda transversal, com E = c·B. Transporta energia (é assim que a energia do Sol chega à Terra) e, no vazio, todas as ondas eletromagnéticas viajam à mesma velocidade c, com c = λ·f (módulo 06).

## O espetro eletromagnético

As ondas de rádio, a luz e os raios X diferem só no comprimento de onda e na frequência. As fronteiras entre as zonas são aproximadas:

| Tipo | Comprimento de onda aproximado | No dia a dia |
|---|---|---|
| ondas de rádio | mais de 1 m | rádio AM e FM (cerca de 100 MHz, λ de 3 m) |
| micro-ondas | 1 mm a 1 m | forno (2,45 GHz), Wi-Fi, telemóveis, televisão digital, radar |
| infravermelho | 750 nm a 1 mm | comando da televisão, câmaras térmicas, radiação do corpo (cerca de 9 µm) |
| visível | 400 a 750 nm | do violeta ao vermelho |
| ultravioleta | 10 a 400 nm | bronzeado e queimaduras solares, lâmpadas de desinfeção |
| raios X | 0,01 a 10 nm | radiografias, controlo de bagagens nos aeroportos |
| raios gama | menos de 0,01 nm | núcleos radioativos (módulo 13), radioterapia |

Quanto maior a frequência, maior a energia de cada fotão (módulo 13). Do ultravioleta para cima, essa energia chega para danificar moléculas: é por isso que se usa protetor solar e se limita a exposição aos raios X. A radiação do corpo humano, a 37 °C, tem o máximo perto de 9 µm, no infravermelho, que é o que as câmaras térmicas veem (módulo 08).

### Exemplo resolvido: o forno de micro-ondas

Um forno de micro-ondas funciona a 2,45 GHz. Qual é o comprimento de onda?

    λ = c / f = 3,00 × 10⁸ / 2,45 × 10⁹ = 0,122 m = 12,2 cm

Dentro do forno, as ondas refletem-se nas paredes metálicas e formam ondas estacionárias (módulo 06), com pontos de aquecimento máximo separados de meio comprimento de onda, 6,1 cm. É por isso que o prato roda. Um comprimento de onda de centímetros é coerente com uma caixa de algumas dezenas de centímetros. O Wi-Fi a 2,4 GHz usa ondas quase iguais (12,5 cm), e a 5 GHz, de 6,0 cm.

## Reflexão e refração

Quando a luz chega à fronteira entre dois meios, uma parte reflete-se e outra parte entra no segundo meio e muda de direção: refrata-se. Os ângulos medem-se sempre a partir da normal, a reta perpendicular à superfície. Na reflexão, o ângulo de reflexão é igual ao ângulo de incidência. Num meio transparente, a luz anda mais devagar do que no vazio. O índice de refração mede quanto: n = c / v, sem unidades e sempre maior ou igual a 1. Valores típicos: ar 1,0003 (na prática 1,00), água 1,33, vidro comum cerca de 1,5, diamante 2,42. A refração segue a lei de Snell:

    n₁·sen θ₁ = n₂·sen θ₂

θ₁ é o ângulo de incidência no meio 1 e θ₂ o ângulo de refração no meio 2. Ao passar para um meio com n maior, a luz aproxima-se da normal; ao passar para um meio com n menor, afasta-se. A frequência não muda na refração (é a fonte que a impõe); mudam a velocidade e o comprimento de onda, que fica λ/n. Por causa da refração, o fundo de uma piscina com 2,0 m parece, visto de cima, estar a cerca de 2,0 / 1,33 = 1,5 m.

### Exemplo resolvido: um raio de sol a entrar na água

Um raio de luz laranja, com λ = 600 nm no ar, entra na água de um lago com 40° de incidência. Qual é o ângulo de refração, a velocidade e o comprimento de onda na água?

    sen θ₂ = n₁·sen θ₁ / n₂ = 1,00 × sen 40° / 1,33 = 0,483, logo θ₂ = 28,9°
    v = c / n = 3,00 × 10⁸ / 1,33 = 2,26 × 10⁸ m/s
    λ na água = 600 / 1,33 = 451 nm

O ângulo diminui, como deve ao entrar num meio com n maior. A cor depende da frequência, que não muda: debaixo de água a luz continua laranja, embora o comprimento de onda seja o de uma luz azul no ar.

## Reflexão total, fibra ótica e dispersão

Quando a luz passa de um meio com n maior para um com n menor (da água para o ar, por exemplo), afasta-se da normal. Para um certo ângulo de incidência, o ângulo crítico θ_c, o raio refratado sai rasante à superfície (90°); acima dele não sai luz nenhuma e toda a luz se reflete. É a reflexão total:

    sen θ_c = n₂ / n₁        (só existe se n₁ for maior do que n₂)

Da água para o ar, θ_c = 48,8°; do vidro (1,50) para o ar, 41,8°; do diamante para o ar, 24,4°. O ângulo crítico pequeno do diamante faz a luz refletir-se muitas vezes lá dentro antes de sair, e é por isso que brilha tanto. Uma fibra ótica é um fio de vidro com um núcleo de índice um pouco maior do que o do revestimento à volta, por exemplo 1,48 e 1,46. O ângulo crítico é sen θ_c = 1,46 / 1,48, ou seja, θ_c = 80,6°: a luz que bate na parede quase rasante fica presa e percorre quilómetros com poucas perdas. É assim que viajam a internet, o telefone e a televisão, e é o princípio dos endoscópios dos hospitais.

### Exemplo resolvido: de Sines a Fortaleza pela fibra

O cabo submarino EllaLink, em funcionamento desde 2021, liga Sines, em Portugal, a Fortaleza, no Brasil, com cerca de 5900 km de fibra. Com um índice de cerca de 1,47 no vidro da fibra (valor típico), quanto tempo demora um sinal?

    v = c / n = 3,00 × 10⁸ / 1,47 = 2,04 × 10⁸ m/s
    t = L / v = 5,9 × 10⁶ / 2,04 × 10⁸ = 2,9 × 10⁻² s, ou 58 ms ida e volta

A Wikipédia indica menos de 60 ms de ida e volta, coerente com a conta (que ignora o equipamento e os percursos em terra). A luz na fibra vai a cerca de dois terços da velocidade da luz no vazio.

**Dispersão.** O índice de refração depende um pouco do comprimento de onda: no vidro crown vai de 1,512 para o vermelho (660 nm) a 1,530 para o violeta (410 nm), e na água de 1,331 a 1,342. O violeta desvia-se mais do que o vermelho, por isso um prisma separa a luz branca nas suas cores. Por exemplo, com 40° de incidência na água, o vermelho refrata-se a 28,9° e o violeta a 28,6°: a diferença é pequena, mas chega para separar as cores.

**O arco-íris.** A luz do Sol entra numa gota de chuva, refrata-se, reflete-se uma vez no fundo da gota e volta a refratar-se ao sair. Por causa da dispersão, cada cor sai num ângulo ligeiramente diferente: o arco principal forma-se entre cerca de 40° e 42° do ponto antissolar (o ponto oposto ao Sol, onde está a sombra da tua cabeça), com o vermelho por fora e o violeta por dentro. O arco secundário, com duas reflexões dentro da gota, fica cerca de 10° mais para fora, é mais fraco e tem as cores trocadas. Para o veres, o Sol tem de estar atrás de ti e baixo: a meio do dia, no verão, o círculo de 42° fica todo abaixo do horizonte.

## Espelhos planos e esféricos

Num espelho plano, a imagem é virtual (a luz não passa por ela), direita, do mesmo tamanho e tão longe atrás do espelho como o objeto está à frente. Um espelho esférico é uma calote de esfera de raio R. No espelho côncavo (a superfície refletora por dentro), os raios paralelos ao eixo convergem num foco, à distância focal f = R/2; no espelho convexo (por fora), divergem como se viessem de um foco atrás do espelho.

    1/f = 1/dₒ + 1/dᵢ        m = −dᵢ / dₒ = hᵢ / hₒ

dₒ é a distância do objeto ao espelho, dᵢ a da imagem, hₒ e hᵢ as alturas e m a ampliação. A convenção deste curso: f > 0 num espelho côncavo e f < 0 num convexo; dᵢ > 0 numa imagem real, à frente do espelho, e dᵢ < 0 numa imagem virtual, atrás dele; m > 0 numa imagem direita e m < 0 numa invertida. Um espelho de maquilhagem é côncavo: com f = 20 cm e a cara a 10 cm, 1/dᵢ = 1/20 − 1/10 dá dᵢ = −20 cm e m = +2,0, uma imagem virtual, direita e duas vezes maior. Os faróis dos carros também usam espelhos côncavos; os retrovisores laterais e os espelhos das esquinas são convexos, porque mostram um campo de visão maior.

### Exemplo resolvido: o espelho convexo de uma esquina

Um espelho convexo numa saída de garagem tem f = −0,40 m. Um carro com 1,5 m de altura está a 10 m. Onde está a imagem e que tamanho tem?

    1/dᵢ = 1/f − 1/dₒ = 1/(−0,40) − 1/10 = −2,60 m⁻¹, logo dᵢ = −0,385 m
    m = −dᵢ / dₒ = 0,385 / 10 = 0,038, logo hᵢ = 0,038 × 1,5 = 0,058 m

A imagem é virtual (dᵢ < 0), direita (m > 0) e 26 vezes menor: um carro de 5,8 cm, a cerca de 38 cm atrás do espelho. Um espelho convexo dá sempre imagens assim, e é por isso que os carros parecem mais longe do que estão.

## Lentes delgadas, o olho e os óculos

Uma lente convergente, mais grossa no centro, junta os raios paralelos num foco do outro lado (f > 0); uma lente divergente, mais fina no centro, afasta-os (f < 0). Para uma lente delgada valem as mesmas fórmulas do espelho, 1/f = 1/dₒ + 1/dᵢ e m = −dᵢ / dₒ, agora com dᵢ > 0 numa imagem real, do outro lado da lente, e dᵢ < 0 numa imagem virtual, do lado do objeto. A vergência V = 1/f, com f em metros, mede-se em dioptrias (D): positiva nas lentes convergentes e negativa nas divergentes. Para lentes finas encostadas, as vergências somam-se.

| Objeto, numa lente convergente | Imagem | Exemplo |
|---|---|---|
| a mais de 2f | real, invertida e menor | máquina fotográfica, olho |
| entre f e 2f | real, invertida e maior | projetor |
| a menos de f | virtual, direita e maior | lupa |

### Exemplo resolvido: a mesma lente como objetiva e como lupa

Uma lente convergente com f = 10 cm (V = 10 D). Onde fica a imagem de um objeto a 30 cm, e de um objeto a 5,0 cm?

    a 30 cm:  1/dᵢ = 1/10 − 1/30, dᵢ = 15 cm,  m = −15/30 = −0,50
    a 5,0 cm: 1/dᵢ = 1/10 − 1/5,0, dᵢ = −10 cm, m = −(−10)/5,0 = +2,0

No primeiro caso a imagem é real, invertida e com metade do tamanho, e pode projetar-se num ecrã; no segundo é virtual, direita e duas vezes maior: a lente funciona como lupa. A verificação está na tabela acima.

**O olho.** A córnea e o cristalino formam uma imagem real e invertida na retina; a córnea dá cerca de 80% da vergência total. Para focar a diferentes distâncias, os músculos do olho mudam a curvatura do cristalino (a acomodação). Um olho normal vê nítido desde o ponto próximo, a cerca de 25 cm num adulto jovem, até ao ponto remoto, no infinito. Na miopia, o olho converge demais e o ponto remoto fica a uma distância finita: corrige-se com uma lente divergente, de vergência V = −1/PR, com PR, a distância do ponto remoto, em metros. Na hipermetropia, o ponto próximo fica longe: corrige-se com uma lente convergente. Com a idade, o cristalino perde a capacidade de acomodar (a presbiopia, ou vista cansada) e são precisos óculos de leitura convergentes. No astigmatismo, a córnea não é simétrica e usam-se lentes cilíndricas. Nas contas, desprezas a distância entre os óculos e o olho.

### Exemplo resolvido: as dioptrias dos óculos

Um míope tem o ponto remoto a 50 cm. Um hipermétrope tem o ponto próximo a 1,0 m e quer ler a 25 cm. Que lentes precisam?

    míope:       dₒ infinito, dᵢ = −0,50 m:      V = 1/f = 0 + 1/(−0,50) = −2,0 D
    hipermétrope: dₒ = 0,25 m, dᵢ = −1,0 m:      V = 1/0,25 + 1/(−1,0) = +3,0 D

A lente do míope forma, de um objeto muito longe, uma imagem virtual a 50 cm, onde o olho a vê nítida; a do hipermétrope põe a imagem de um texto a 25 cm no seu ponto próximo. Os sinais batem com as receitas: os míopes usam dioptrias negativas e os hipermétropes positivas.

## Interferência e difração

Em 1801, Thomas Young fez passar luz por duas fendas estreitas e muito próximas e viu, num ecrã, riscas claras e escuras alternadas. Só uma onda faz isto: as ondas que saem das duas fendas interferem (módulo 06). Há uma risca clara onde a diferença de caminhos é um número inteiro de comprimentos de onda:

    d·sen θ = m·λ        (m = 0, ±1, ±2, ...)
    para ângulos pequenos: y = m·λ·L / d, com riscas separadas de Δy = λ·L / d

d é a distância entre as fendas, θ o ângulo a partir do centro, L a distância das fendas ao ecrã e y a posição da risca no ecrã.

### Exemplo resolvido: Young com um ponteiro laser

Um ponteiro laser vermelho (λ = 650 nm) ilumina duas fendas separadas de 0,25 mm, e o ecrã está a 2,0 m. Qual é a distância entre riscas claras?

    Δy = λ·L / d = 650 × 10⁻⁹ × 2,0 / 0,25 × 10⁻³ = 5,2 × 10⁻³ m = 5,2 mm

O ângulo da primeira risca é 650 × 10⁻⁹ / 0,25 × 10⁻³ = 0,0026 rad (0,15°), por isso a aproximação de ângulos pequenos é ótima. Riscas de alguns milímetros veem-se bem numa parede.

**Difração.** Uma onda que passa por uma abertura ou contorna um obstáculo com tamanho comparável ao seu comprimento de onda espalha-se. O som, com λ da ordem do metro, contorna as portas e ouves quem está no corredor; a luz, com λ de meio micrómetro, quase não contorna os objetos do dia a dia, e por isso a ótica dos raios funciona tão bem. Numa fenda de largura a, a primeira zona escura fica em a·sen θ = λ: quanto mais estreita a fenda, mais a luz se espalha. A difração também limita o pormenor que um telescópio, um microscópio ou o próprio olho conseguem ver. Uma rede de difração tem muitas fendas igualmente espaçadas, à distância d. Os máximos seguem a mesma condição, d·sen θ = m·λ, mas ficam muito mais estreitos e brilhantes, por isso uma rede separa as cores melhor do que um prisma; é o coração dos espetroscópios (módulo 13). As pistas de um CD estão a 1,6 µm umas das outras e funcionam como uma rede por reflexão. Com o laser de 650 nm, sen θ = m × 0,650 / 1,6 dá 24,0° para m = 1 e 54,3° para m = 2; para m = 3 daria sen θ = 1,22, impossível, e não há terceira ordem. Com luz branca, a primeira ordem vai de 14,5° (violeta, 400 nm) a 25,9° (vermelho, 700 nm).

## Polarização

A luz é uma onda transversal: o campo **E** oscila numa direção perpendicular à propagação. A luz do Sol ou de uma lâmpada não é polarizada: **E** oscila em todas essas direções, ao acaso. Um polaroide deixa passar só a componente de **E** paralela ao seu eixo: da luz natural passa metade da intensidade, I₀/2. Se a luz já está polarizada e faz um ângulo θ com o eixo, passa a fração dada pela lei de Malus:

    I = I₀·cos² θ

Com dois polaroides cruzados (90°) não passa nada; a 60°, da luz natural passa ½ × cos² 60° = 0,125, ou seja, 12,5%. A luz refletida na água, numa estrada ou num vidro fica parcialmente polarizada na horizontal, e totalmente polarizada no ângulo de Brewster, tan θ_B = n₂ / n₁: 53,1° na água e 56,3° no vidro. Os óculos de sol polarizados têm o eixo na vertical e cortam esse brilho. A luz do céu azul também está parcialmente polarizada, e os ecrãs de cristais líquidos (LCD) emitem luz polarizada.

## Resumo das fórmulas

| Fórmula | Significado | Unidades |
|---|---|---|
| c = 1/√(ε₀·μ₀) = λ·f | velocidade da luz no vazio | m/s |
| n = c / v | índice de refração | sem unidades |
| n₁·sen θ₁ = n₂·sen θ₂ | lei de Snell | ângulos em graus |
| sen θ_c = n₂ / n₁ | ângulo crítico da reflexão total | graus |
| f = R / 2 | distância focal de um espelho esférico | m |
| 1/f = 1/dₒ + 1/dᵢ | espelhos e lentes delgadas | m⁻¹ |
| m = −dᵢ / dₒ = hᵢ / hₒ | ampliação | sem unidades |
| V = 1/f | vergência de uma lente | dioptrias (m⁻¹) |
| d·sen θ = m·λ | máximos de Young e de uma rede | m |
| Δy = λ·L / d | distância entre riscas (ângulos pequenos) | m |
| I = I₀·cos² θ | lei de Malus | W/m² |
| tan θ_B = n₂ / n₁ | ângulo de Brewster | graus |

## Erros comuns

| Erro | Porque acontece | Como evitar |
|---|---|---|
| medir os ângulos a partir da superfície | parece o mais natural | na reflexão e na refração, os ângulos medem-se sempre a partir da normal |
| achar que a cor muda ao entrar na água | o comprimento de onda muda | a cor é dada pela frequência, que não muda na refração |
| procurar reflexão total ao passar do ar para a água | esquecer a condição | só há reflexão total de um meio com n maior para um com n menor |
| esquecer o sinal de f nos espelhos convexos e nas lentes divergentes | a equação é a mesma | f < 0 em espelhos convexos e lentes divergentes; um dᵢ negativo é uma imagem virtual |
| dar a vergência com f em centímetros | é a unidade do enunciado | V = 1/f com f em metros: 10 cm dá 10 D, não 0,1 D |
| aplicar a lei de Malus à luz natural | a fórmula parece servir sempre | o primeiro polaroide deixa passar metade; o cos² θ aplica-se à luz já polarizada |

## Experiência

**Medir a velocidade da luz com chocolate.** Tira o prato giratório e o suporte com rodinhas de um micro-ondas, põe no fundo um prato com uma tablete de chocolate (ou fatias de queijo) e aquece 15 a 20 s na potência máxima, só até começar a derreter. Como o prato não roda, o chocolate derrete em pontos separados de meio comprimento de onda. Mede essa distância (deve dar cerca de 6 cm) e calcula c = 2·d·f, com a frequência da etiqueta do forno, normalmente 2450 MHz: com d = 6,1 cm dá 2 × 0,061 × 2,45 × 10⁹ = 3,0 × 10⁸ m/s. Nunca ligues o forno vazio nem com metal lá dentro.

**Óculos polarizados e ecrãs.** Olha para o ecrã de um computador ou de um telemóvel através de uns óculos de sol polarizados e roda-os: a certa altura o ecrã escurece, porque emite luz polarizada (com alguns ecrãs, o efeito é fraco). Olha também para o reflexo do sol na água ou numa montra e repara que o brilho diminui quando os óculos estão direitos. Nas simulações PhET «Curvatura da Luz», «Ótica Geométrica» e «Wave Interference» mudas os índices de refração e os ângulos, desenhas os raios de lentes e espelhos e vês as riscas de interferência de duas fendas.

## Exercícios

**PRATICAR:** exercícios 49 a 52 do módulo 14 (o espetro no dia a dia, a refração e a fibra ótica, as lentes e os óculos, e a experiência de Young, um CD e a polarização). As soluções estão no módulo 16.

## Fontes e leituras

- OpenStax, University Physics, volume 2, capítulo 16 (ondas eletromagnéticas): https://openstax.org/books/university-physics-volume-2/pages/16-introduction
- OpenStax, University Physics, volume 2, secção 16.1 (Maxwell, Hertz e Young): https://openstax.org/books/university-physics-volume-2/pages/16-1-maxwells-equations-and-electromagnetic-waves
- OpenStax, University Physics, volume 2, secção 16.5 (o espetro eletromagnético): https://openstax.org/books/university-physics-volume-2/pages/16-5-the-electromagnetic-spectrum
- OpenStax, University Physics, volume 3, secção 1.5 (dispersão): https://openstax.org/books/university-physics-volume-3/pages/1-5-dispersion
- OpenStax, University Physics, volume 3, capítulo 2 (ótica geométrica e formação de imagens): https://openstax.org/books/university-physics-volume-3/pages/2-introduction
- OpenStax, University Physics, volume 3, secção 2.5 (o olho): https://openstax.org/books/university-physics-volume-3/pages/2-5-the-eye
- OpenStax, University Physics, volume 3, capítulo 3 (interferência): https://openstax.org/books/university-physics-volume-3/pages/3-introduction
- OpenStax, University Physics, volume 3, capítulo 4 (difração): https://openstax.org/books/university-physics-volume-3/pages/4-introduction
- HyperPhysics, equações de Maxwell: http://hyperphysics.phy-astr.gsu.edu/hbase/electric/maxeq.html
- HyperPhysics, reflexão total: http://hyperphysics.phy-astr.gsu.edu/hbase/phyopt/totint.html
- HyperPhysics, arco-íris: http://hyperphysics.phy-astr.gsu.edu/hbase/atmos/rbowpri.html
- HyperPhysics, a córnea: http://hyperphysics.phy-astr.gsu.edu/hbase/vision/eyescal.html
- HyperPhysics, defeitos da visão: http://hyperphysics.phy-astr.gsu.edu/hbase/vision/eyedef.html
- HyperPhysics, redes de difração: http://hyperphysics.phy-astr.gsu.edu/hbase/phyopt/grating.html
- NIST, CODATA 2022, permitividade elétrica do vazio: https://physics.nist.gov/cgi-bin/cuu/Value?ep0
- Wikipedia (em inglês), EllaLink: https://en.wikipedia.org/wiki/EllaLink
- Wikipedia (em inglês), Compact disc: https://en.wikipedia.org/wiki/Compact_disc
- Simulação PhET «Curvatura da Luz»: https://phet.colorado.edu/pt/simulations/bending-light
- Simulação PhET «Ótica Geométrica»: https://phet.colorado.edu/pt/simulations/geometric-optics
- Simulação PhET «Wave Interference»: https://phet.colorado.edu/pt/simulations/wave-interference
