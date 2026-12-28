# 05 Rotação, equilíbrio e gravitação

Até aqui trataste os corpos como pontos: um carro, uma bola, um comboio. Mas as rodas rodam, as portas abrem-se à volta das dobradiças, uma patinadora gira cada vez mais depressa e a Lua dá voltas à Terra. Neste módulo aprendes a descrever e a explicar a rotação, a saber quando um corpo fica em equilíbrio (uma escada, uma alavanca) e a usar a lei da gravitação universal para calcular órbitas de satélites e a velocidade de escape.

Vais precisar da cinemática (módulo 01), das leis de Newton (módulo 02), da energia (módulo 03) e do momento linear (módulo 04). Quase todas as ideias desta aula são a versão «de rotação» de uma ideia que já conheces: o ângulo faz o papel da posição, a velocidade angular o da velocidade, o momento de inércia o da massa e o binário o da força.

## Cinemática de rotação

Num corpo que roda à volta de um eixo fixo, todos os pontos descrevem círculos e rodam o mesmo ângulo no mesmo tempo. Por isso descreve-se a rotação com grandezas angulares. O ângulo mede-se em radianos: θ = s/r, em que s é o comprimento do arco e r o raio. Uma volta completa vale 2π rad = 360°, e 1 rad vale cerca de 57,3°.

A velocidade angular ω = Δθ/Δt diz quantos radianos roda o corpo por segundo (rad/s). Liga-se à frequência f (voltas por segundo, em hertz) e ao período T (tempo de uma volta) por ω = 2π·f = 2π/T. A aceleração angular α = Δω/Δt diz quanto muda ω por segundo (rad/s²). Um ponto a uma distância r do eixo tem:

| Grandeza do ponto | Relação com as grandezas angulares |
|---|---|
| arco percorrido | s = r·θ |
| velocidade | v = r·ω |
| aceleração tangencial | aₜ = r·α |
| aceleração centrípeta | a_c = v²/r = r·ω² |

Com α constante, as equações são as do movimento uniformemente acelerado do módulo 01, trocando x por θ, v por ω e a por α:

    ω = ω₀ + α·t
    θ = θ₀ + ω₀·t + ½·α·t²
    ω² = ω₀² + 2·α·Δθ

**ATENÇÃO:** as relações v = r·ω e aₜ = r·α só valem com os ângulos em radianos. Se te derem rotações por minuto (rpm), multiplica por 2π e divide por 60 para obter rad/s.

### Exemplo resolvido: a roda de uma bicicleta em Lisboa

Pedalas junto ao Tejo a 18 km/h. A roda tem um raio de 0,34 m (valor típico de uma bicicleta de adulto). Qual é a velocidade angular da roda?

    v = 18 km/h = 18 / 3,6 = 5,0 m/s
    ω = v / r = 5,0 / 0,34 = 14,7 rad/s
    f = ω / (2π) = 2,34 voltas por segundo ≈ 140 rpm

Verificação: (m/s)/m dá 1/s, ou seja rad/s; pouco mais de duas voltas por segundo é o que vês numa roda de bicicleta a andar depressa.

**NOTA:** a Terra também roda: uma volta em relação às estrelas demora 86 164 s (o dia sideral), por isso ω = 2π / 86 164 = 7,29 × 10⁻⁵ rad/s. Em Lisboa (latitude de cerca de 38,7°), estás a R·cos 38,7° do eixo e moves-te a cerca de 363 m/s sem dares por isso.

## Energia cinética de rotação e momento de inércia

Num corpo que roda, cada pedaço de massa m a uma distância r do eixo tem velocidade v = r·ω. Somando as energias cinéticas ½·m·v² de todos os pedaços:

    Ec = ½·I·ω²,   com   I = Σ m·r²

I é o momento de inércia (kg·m²). Faz na rotação o papel que a massa faz na translação: mede a resistência do corpo a mudar de velocidade angular. Não depende só da massa, mas de como ela está distribuída: a mesma massa longe do eixo dá um I maior. Por isso depende também do eixo escolhido.

| Corpo (massa M) | Eixo | Momento de inércia |
|---|---|---|
| ponto material | um eixo a uma distância r | M·r² |
| aro ou anel fino de raio R | pelo centro, perpendicular ao aro | M·R² |
| disco ou cilindro maciço de raio R | pelo eixo do cilindro | ½·M·R² |
| esfera maciça de raio R | por um diâmetro | (2/5)·M·R² |
| esfera oca de parede fina | por um diâmetro | (2/3)·M·R² |
| barra fina de comprimento L | pelo centro, perpendicular à barra | (1/12)·M·L² |
| barra fina de comprimento L | por uma ponta, perpendicular à barra | (1/3)·M·L² |

**NOTA:** com cálculo, I = ∫ r² dm. O teorema dos eixos paralelos dá o momento de inércia em relação a um eixo paralelo a outro que passa pelo centro de massa, a uma distância d: I = I_cm + M·d². Para a barra: (1/12)·M·L² + M·(L/2)² = (1/3)·M·L², como na tabela.

## Binário e segunda lei de Newton para a rotação

Para abrir uma porta empurras longe das dobradiças e perpendicularmente à porta. Se empurrares junto às dobradiças, ou na direção da própria porta, ela quase não roda. O que faz rodar não é só a força, é o binário, também chamado momento de uma força:

    τ = r·F·sen θ

r é a distância do eixo ao ponto onde a força atua (m), F o módulo da força (N) e θ o ângulo entre **r** e **F**. O produto r·sen θ é o braço da força: a distância do eixo à linha de ação da força. A unidade é o N·m, que não se chama joule, porque o binário não é uma energia. Como vetor, **τ** = **r** × **F** (o produto vetorial do módulo 00), perpendicular ao plano da rotação; neste curso basta o sinal: positivo se faz rodar no sentido anti-horário, negativo no sentido horário.

A segunda lei de Newton para a rotação em torno de um eixo fixo é Στ = I·α: a soma dos binários das forças exteriores é igual ao momento de inércia vezes a aceleração angular. É o par de ΣF = m·a.

### Exemplo resolvido: o balde de um poço

Um balde de 2,0 kg está pendurado numa corda enrolada num cilindro maciço de 4,0 kg e raio 0,10 m, que roda sem atrito. Largas o balde. Qual é a sua aceleração e a tensão da corda?

    balde (para baixo positivo):  m·g − T = m·a
    cilindro:                     T·R = I·α = ½·M·R² · (a/R),  logo  T = ½·M·a
    somando as duas equações:     a = m·g / (m + M/2) = 2,0 × 9,8 / (2,0 + 2,0) = 4,9 m/s²
    tensão:                       T = ½ × 4,0 × 4,9 = 9,8 N

Verificação: a é menor do que g (sem cilindro, o balde cairia em queda livre) e T é menor do que o peso do balde (19,6 N), como tem de ser para o balde acelerar para baixo. Pela energia: ao fim de 3,0 m, m·g·h = 58,8 J, divididos em 29,4 J de energia cinética do balde e 29,4 J de energia cinética de rotação do cilindro.

## Momento angular e a sua conservação

O momento angular é o par de rotação do momento linear do módulo 04. Para um corpo que roda em torno de um eixo fixo, L = I·ω (kg·m²/s). Para uma partícula, L = r·m·v·sen θ, que dá m·v·r num movimento circular. (Não confundas este L com o comprimento L de uma barra.) A segunda lei escreve-se Στ = ΔL/Δt, tal como ΣF = Δp/Δt.

Daqui sai uma lei de conservação: se a soma dos binários exteriores for nula, o momento angular não muda.

    I₁·ω₁ = I₂·ω₂

Se o corpo diminui o seu momento de inércia, roda mais depressa. Uma mergulhadora salta com o corpo esticado, encolhe-se para dar as voltas no ar e estica-se antes de entrar na água para rodar mais devagar.

### Exemplo resolvido: a patinadora

Uma patinadora roda a 1,0 volta por segundo com os braços abertos (I₁ = 3,0 kg·m²). Fecha os braços junto ao corpo (I₂ = 1,2 kg·m²). O atrito do gelo é desprezável.

    f₂ = I₁·f₁ / I₂ = 3,0 × 1,0 / 1,2 = 2,5 voltas por segundo
    Ec₁ = ½ × 3,0 × (2π × 1,0)² = 59 J
    Ec₂ = ½ × 1,2 × (2π × 2,5)² = 148 J

Verificação: podes usar f em vez de ω porque ω = 2π·f e o fator 2π aparece dos dois lados. O momento angular conserva-se, mas a energia cinética não: os 89 J a mais vêm do trabalho dos músculos ao puxar os braços para dentro.

**NOTA:** o momento angular é um vetor, ao longo do eixo de rotação (regra da mão direita). É por manter a direção desse vetor que um pião a rodar não cai e que uma bicicleta em andamento é mais fácil de equilibrar.

## Rolamento sem deslizar

Uma roda que rola sem deslizar tem o ponto de contacto com o chão parado em cada instante. Por isso o centro avança v = R·ω, e a energia cinética tem duas partes, translação e rotação:

    Ec = ½·M·v² + ½·I·ω²

Escrevendo I = k·M·R² (k = 2/5 para a esfera maciça, 1/2 para o cilindro maciço, 1 para o aro), fica Ec = ½·(1 + k)·M·v². Numa rampa de altura h, o atrito estático não realiza trabalho (o ponto de contacto não desliza), por isso a energia mecânica conserva-se e M·g·h = ½·(1 + k)·M·v²:

    v = √(2·g·h / (1 + k))

| Corpo que desce 1,0 m de altura | k | Velocidade no fundo | Fração da Ec que é de rotação |
|---|---|---|---|
| bloco a deslizar sem atrito | 0 | 4,43 m/s | 0% |
| esfera maciça (berlinde) | 2/5 | 3,74 m/s | 29% |
| cilindro maciço | 1/2 | 3,61 m/s | 33% |
| esfera oca de parede fina | 2/3 | 3,43 m/s | 40% |
| aro ou anel | 1 | 3,13 m/s | 50% |

O resultado não depende da massa nem do raio, só da forma. Numa corrida pela rampa abaixo, a esfera maciça ganha sempre ao cilindro, e o cilindro ao aro: quanto mais energia vai para a rotação, menos sobra para avançar.

## Equilíbrio estático

Um corpo rígido está em equilíbrio estático quando não acelera nem começa a rodar. São precisas duas condições:

    ΣF = 0   (em cada direção: ΣFₓ = 0 e ΣF_y = 0)
    Στ = 0   (em relação a qualquer eixo)

O peso de um corpo atua no centro de gravidade, que num corpo uniforme é o centro geométrico. Numa alavanca em equilíbrio, os binários das duas forças em relação ao ponto de apoio anulam-se: F₁·d₁ = F₂·d₂. Com um pé de cabra de 1,0 m apoiado a 0,10 m da ponta, para fazer 500 N na ponta curta basta uma força de 500 × 0,10 / 0,90 = 56 N no cabo, a 0,90 m do apoio.

**DICA:** escolhe o eixo dos binários no ponto onde atuam as forças que não conheces: o binário delas é zero e desaparecem da equação.

### Exemplo resolvido: uma escada encostada a uma parede

Uma escada uniforme de 5,0 m e 12 kg está encostada a uma parede lisa (sem atrito) e faz 60° com o chão. Que força faz a parede e que atrito é preciso no chão?

    vertical:     N_chão = m·g = 12 × 9,8 = 118 N
    horizontal:   F_atrito = N_parede
    binários em torno do pé da escada:
                  N_parede · L·sen 60° = m·g · (L/2)·cos 60°
                  N_parede = m·g / (2·tg 60°) = 117,6 / 3,46 = 34 N
    coeficiente de atrito mínimo: μ = 34 / 118 = 0,29

Verificação: a força da parede é pequena comparada com o peso, porque a escada está bastante inclinada. Se uma pessoa de 70 kg subir até três quartos da escada (3,75 m), a mesma conta dá N_parede = 331 N e μ mínimo = 0,41: a escada escorrega mais facilmente quando estás lá em cima, e é por isso que alguém deve segurar o pé.

## Gravitação universal e campo gravítico

Newton propôs que quaisquer dois corpos se atraem com uma força proporcional ao produto das massas e inversamente proporcional ao quadrado da distância entre os centros:

    F = G·m₁·m₂ / r²

G = 6,67 × 10⁻¹¹ N·m²/kg² é a constante de gravitação universal, medida em laboratório por Henry Cavendish, um século depois de Newton, com uma balança de torção. É tão pequena que duas pessoas de 70 kg a 1,0 m se atraem com 3,3 × 10⁻⁷ N, dois mil milhões de vezes menos do que o peso de cada uma. A gravidade só se nota com massas enormes. Um corpo esférico atrai os corpos de fora como se toda a massa estivesse no centro.

O campo gravítico é a força por unidade de massa, **g** = **F**/m, e aponta para o centro do planeta. À superfície da Terra (M = 5,97 × 10²⁴ kg, R = 6,37 × 10⁶ m, dados da NASA):

    g₀ = G·M / R² = 6,67 × 10⁻¹¹ × 5,97 × 10²⁴ / (6,37 × 10⁶)² = 9,81 m/s²

A uma altitude h, a distância ao centro é R + h e o campo diminui: g = g₀·R² / (R + h)².

### Exemplo resolvido: g no alto da Serra da Estrela e na Estação Espacial

A Torre, na Serra da Estrela, está a 1993 m de altitude. A Estação Espacial Internacional (EEI) voa a cerca de 400 km.

    Torre:  g = 9,8 × (6371 / (6371 + 2,0))² = 9,8 × 0,99937 = 9,794 m/s²
    EEI:    g = 9,8 × (6371 / 6771)² = 8,68 m/s²

Na Torre, g é só 0,06% menor: uma balança de casa (que mede o peso) marcaria cerca de 44 g a menos para uma pessoa de 70 kg. Na EEI, g ainda vale 89% do valor à superfície. Os astronautas flutuam porque eles e a estação estão em queda livre à volta da Terra, não porque lá não haja gravidade.

**NOTA:** g também varia com a latitude, porque a Terra roda e é achatada: 9,780 m/s² no equador e 9,832 m/s² nos polos (NASA). Em Portugal continental anda perto de 9,80 m/s², o valor que usamos.

## Órbitas, leis de Kepler e velocidade de escape

Num satélite em órbita circular, a força gravítica é a força centrípeta: G·M·m/r² = m·v²/r. Daqui saem a velocidade e o período, que não dependem da massa do satélite:

    v = √(G·M / r)          T = 2π·r / v          T² = (4π² / (G·M))·r³

Para a EEI (r = 6,77 × 10⁶ m): v = 7,67 km/s e T = 92 min, cerca de 15,6 voltas à Terra por dia.

### Exemplo resolvido: o satélite geostacionário

Um satélite geostacionário está sobre o equador e dá uma volta no mesmo tempo que a Terra (86 164 s), por isso parece parado no céu. É para lá que apontam as antenas parabólicas de televisão, que em Portugal estão viradas, mais ou menos, para sul.

    r = (G·M·T² / (4π²))^(1/3) = (3,986 × 10¹⁴ × 86 164² / (4π²))^(1/3) = 4,22 × 10⁷ m
    altitude = r − R = 4,22 × 10⁷ − 6,37 × 10⁶ ≈ 3,58 × 10⁷ m ≈ 35 800 km
    v = 2π·r / T = 3,07 km/s

Verificação: r é cerca de 6,6 raios terrestres, e a velocidade é menor do que a da EEI, como manda v = √(G·M/r): quanto mais alta a órbita, mais devagar anda o satélite.

**Leis de Kepler.** No início do século XVII, Johannes Kepler resumiu as observações de Tycho Brahe em três leis, que Newton explicou mais tarde com a gravitação:

1. Os planetas descrevem elipses, com o Sol num dos focos.
2. A linha que une o Sol ao planeta varre áreas iguais em tempos iguais. É a conservação do momento angular (a força gravítica aponta para o Sol e não faz binário): a Terra anda mais depressa no periélio, no início de janeiro (30,3 km/s), do que no afélio (29,3 km/s).
3. O quadrado do período é proporcional ao cubo do semieixo maior: T²/a³ = 4π²/(G·M_Sol), o mesmo para todos os planetas.

Exemplo: o semieixo maior da órbita de Marte é 1,524 vezes o da Terra, por isso T = √(1,524³) = 1,881 anos = 687 dias, o valor medido.

**Velocidade de escape.** A energia potencial gravítica é Ep = −G·M·m/r (zero no infinito). Para que um corpo lançado da superfície se afaste para sempre, a energia mecânica tem de ser pelo menos zero: ½·m·v² − G·M·m/R = 0.

    v_esc = √(2·G·M / R) = √(2 × 3,98 × 10¹⁴ / 6,37 × 10⁶) = 11,2 km/s

Na Lua é só 2,38 km/s, uma das razões por que não segurou uma atmosfera. A velocidade de escape não depende da massa do corpo lançado e é √2 vezes a velocidade de uma órbita circular à mesma distância do centro.

**NOTA:** perto da superfície, quando sobes uma altura h pequena comparada com R, a variação de −G·M·m/r é m·g·h, a expressão do módulo 03.

## Resumo das fórmulas

| Fórmula | Significado | Unidades |
|---|---|---|
| ω = 2π·f = 2π/T | velocidade angular | rad/s |
| v = r·ω e aₜ = r·α | ligação entre grandezas lineares e angulares | m/s e m/s² |
| ω = ω₀ + α·t | rotação com α constante (como no módulo 01) | rad/s |
| I = Σ m·r² | momento de inércia | kg·m² |
| Ec = ½·I·ω² | energia cinética de rotação | J |
| τ = r·F·sen θ | binário (momento de uma força) | N·m |
| Στ = I·α | segunda lei de Newton para a rotação | N·m |
| L = I·ω e I₁·ω₁ = I₂·ω₂ | momento angular e a sua conservação | kg·m²/s |
| v = √(2·g·h/(1 + k)) | rolamento sem deslizar numa rampa | m/s |
| ΣF = 0 e Στ = 0 | equilíbrio estático | N e N·m |
| F = G·m₁·m₂/r² | gravitação universal | N |
| g = G·M/r² | campo gravítico | m/s² |
| v = √(G·M/r) e T² = 4π²·r³/(G·M) | órbita circular e terceira lei de Kepler | m/s e s |
| v_esc = √(2·G·M/R) | velocidade de escape | m/s |

## Erros comuns

| Erro | Porque acontece | Como evitar |
|---|---|---|
| usar rpm ou graus em v = r·ω | os dados vêm em rotações por minuto | passa para rad/s: multiplica por 2π e divide por 60 |
| achar que o momento de inércia só depende da massa | na translação só conta a massa | vê onde está a massa: longe do eixo, I cresce com r² |
| chamar joule ao N·m do binário | as unidades são iguais | o binário não é energia; escreve N·m |
| achar que a energia cinética se conserva quando a patinadora fecha os braços | confundir as duas leis de conservação | conserva-se L = I·ω; a energia aumenta com o trabalho dos músculos |
| esquecer a energia de rotação num corpo que rola | tratar a roda como um bloco | soma ½·I·ω² e usa v = R·ω |
| usar a altitude em vez da distância ao centro em F = G·M·m/r² | r parece a altura do satélite | r = R + h |
| achar que na EEI não há gravidade | os astronautas flutuam | lá g ainda vale 89%; estão em queda livre |

## Experiência

Faz uma corrida numa rampa: inclina um tabuleiro ou uma tábua com uns livros e larga ao mesmo tempo, da mesma altura, um berlinde (esfera maciça), uma pilha AA (cilindro maciço) e um rolo de fita-cola (quase um aro). Antes de largar, escreve a ordem de chegada que a tabela do rolamento prevê: berlinde, pilha, rolo. Repete com dois berlindes de tamanhos diferentes: chegam juntos, porque a velocidade não depende da massa nem do raio.

Para o momento angular, senta-te numa cadeira de escritório giratória com uma garrafa de água cheia em cada mão e os braços abertos. Pede a alguém que te dê um impulso suave e encolhe os braços: rodas mais depressa. Abre-os de novo e abrandas. Faz isto com cuidado, longe de móveis.

Na simulação PhET «Balancing Act» (título em inglês na página portuguesa) pões massas numa prancha e confirmas F₁·d₁ = F₂·d₂. Em «Gravidade e Órbitas» e «O Meu Sistema Solar» mudas massas e velocidades e vês as órbitas a fechar, a abrir ou a escapar.

## Exercícios

**PRATICAR:** exercícios 21 a 24 do módulo 14 (cinemática de rotação numa máquina de lavar, equilíbrio de uma tabuleta, conservação do momento angular num carrossel e órbita de um satélite). As soluções estão no módulo 16.

## Fontes e leituras

- OpenStax, University Physics, volume 1, capítulo 10 (rotação em torno de um eixo fixo): https://openstax.org/books/university-physics-volume-1/pages/10-introduction
- OpenStax, University Physics, volume 1, capítulo 11 (momento angular e rolamento): https://openstax.org/books/university-physics-volume-1/pages/11-introduction
- OpenStax, University Physics, volume 1, capítulo 12 (equilíbrio estático): https://openstax.org/books/university-physics-volume-1/pages/12-introduction
- OpenStax, University Physics, volume 1, capítulo 13 (gravitação): https://openstax.org/books/university-physics-volume-1/pages/13-introduction
- HyperPhysics, momento de inércia: http://hyperphysics.phy-astr.gsu.edu/hbase/mi.html
- HyperPhysics, binário e equilíbrio: http://hyperphysics.phy-astr.gsu.edu/hbase/torq.html
- HyperPhysics, momento angular: http://hyperphysics.phy-astr.gsu.edu/hbase/amom.html
- HyperPhysics, órbitas à volta da Terra: http://hyperphysics.phy-astr.gsu.edu/hbase/orbv.html
- HyperPhysics, leis de Kepler: http://hyperphysics.phy-astr.gsu.edu/hbase/kepler.html
- HyperPhysics, velocidade de escape: http://hyperphysics.phy-astr.gsu.edu/hbase/vesc.html
- NASA, ficha de dados da Terra: https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html
- NASA, ficha de dados de Marte: https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html
- Wikipédia, Torre (Serra da Estrela): https://pt.wikipedia.org/wiki/Torre_%28Serra_da_Estrela%29
- Simulação PhET «Balancing Act»: https://phet.colorado.edu/pt/simulations/balancing-act
- Simulação PhET «Gravidade e Órbitas»: https://phet.colorado.edu/pt/simulations/gravity-and-orbits
- Simulação PhET «O Meu Sistema Solar»: https://phet.colorado.edu/pt/simulations/my-solar-system
