# 09 Eletrostática

Esfregas um balão na camisola e ele fica colado à parede; sais do carro num dia seco e levas um pequeno choque ao tocar na porta; uma trovoada ilumina o céu. Tudo isto é eletricidade com as cargas paradas, ou quase: a eletrostática. Neste módulo vês a carga elétrica e as suas propriedades, a força entre cargas (lei de Coulomb), o campo elétrico e a lei de Gauss, o potencial e a energia potencial elétrica, o comportamento dos condutores e, por fim, os condensadores, que guardam carga e energia e estão em todos os aparelhos eletrónicos.

Vais precisar dos vetores (módulo 00), das forças e da força centrípeta (módulo 02), do trabalho e da energia potencial (módulo 03) e da lei da gravitação (módulo 05), porque a lei de Coulomb tem a mesma forma.

## Carga elétrica

A carga elétrica é uma propriedade das partículas, como a massa, mas existe em duas espécies: positiva e negativa. Cargas do mesmo sinal repelem-se e cargas de sinais opostos atraem-se. Num átomo, os protões do núcleo têm carga positiva, os eletrões têm carga negativa e os neutrões não têm carga. A unidade SI de carga é o coulomb (C).

**Quantização.** Toda a carga que se observa num corpo é um múltiplo inteiro da carga elementar e. O protão tem carga +e e o eletrão −e:

    q = n·e, com n inteiro e e = 1,602 × 10⁻¹⁹ C
    exemplo: −1,0 µC são 1,0 × 10⁻⁶ / 1,602 × 10⁻¹⁹ = 6,2 × 10¹² eletrões a mais

**Conservação.** Num sistema isolado, a carga total mantém-se. Quando esfregas um balão no cabelo não crias carga: passas eletrões de um corpo para o outro, e um fica negativo enquanto o outro fica positivo, com a mesma carga em módulo.

**Condutores e isoladores.** Nos metais, alguns eletrões de cada átomo movem-se livremente pelo material: são condutores. No vidro, no plástico, na borracha ou no ar seco, os eletrões ficam presos aos átomos: são isoladores. A água da torneira conduz por causa dos iões dissolvidos, e o corpo humano também conduz. Os semicondutores, como o silício, ficam no meio e são a base da eletrónica.

| Eletrização | Como acontece | Exemplo |
|---|---|---|
| por atrito | dois materiais diferentes trocam eletrões quando são esfregados | balão esfregado no cabelo |
| por contacto | um corpo carregado partilha a sua carga com o condutor em que toca | tocar com uma régua carregada numa esfera metálica |
| por indução | um corpo carregado aproxima-se de um condutor, sem lhe tocar, e separa as cargas dele | uma régua carregada atrai uma lata de alumínio vazia |

Na indução, se ligares o condutor à terra enquanto o corpo carregado está perto e depois cortares essa ligação, o condutor fica com carga de sinal oposto ao do indutor: a terra funciona como um reservatório enorme de carga. Os isoladores também são atraídos, por polarização: as moléculas deformam-se e ficam com o lado de sinal oposto virado para o corpo carregado. É por isso que o balão atrai pedacinhos de papel e fica colado à parede.

## Lei de Coulomb e sobreposição

A força entre duas cargas pontuais é proporcional ao produto das cargas e inversamente proporcional ao quadrado da distância entre elas. É a lei de Coulomb, com o nome do físico francês Charles-Augustin de Coulomb:

    F = k·q₁·q₂ / r²   (em módulo)
    k = 1 / (4π·ε₀) = 8,99 × 10⁹ N·m²/C²

F é a força (N), q₁ e q₂ são as cargas (C), r é a distância entre elas (m) e ε₀ = 8,85 × 10⁻¹² C²/(N·m²) é a permitividade do vazio. A força tem a direção da reta que une as cargas: é repulsiva se as cargas têm o mesmo sinal e atrativa se têm sinais opostos, e cada carga sente uma força igual e oposta à que exerce na outra (terceira lei de Newton). A semelhança com a gravitação, F = G·m₁·m₂/r², é grande, mas a carga tem dois sinais, por isso a força elétrica pode atrair ou repelir, e é muitíssimo mais forte. Quando há várias cargas, vale a sobreposição: a força sobre uma delas é a soma vetorial das forças que cada uma das outras exerceria sozinha (decompõe-nas em componentes, como no módulo 00, e soma as componentes).

### Exemplo resolvido: o átomo de hidrogénio

No modelo de Bohr do átomo de hidrogénio, o eletrão está a 5,29 × 10⁻¹¹ m do protão (o raio de Bohr). Compara a força elétrica com a força gravítica entre os dois.

    Fe = k·e² / r² = 8,99 × 10⁹ × (1,602 × 10⁻¹⁹)² / (5,29 × 10⁻¹¹)² = 8,24 × 10⁻⁸ N
    Fg = G·me·mp / r² = 6,67 × 10⁻¹¹ × 9,11 × 10⁻³¹ × 1,67 × 10⁻²⁷ / (5,29 × 10⁻¹¹)² = 3,63 × 10⁻⁴⁷ N
    Fe / Fg = 2,27 × 10³⁹

A razão não depende da distância, porque as duas forças variam com 1/r². Nos átomos e nas moléculas, a gravidade não conta para nada: é a força elétrica que mantém a matéria unida. A gravidade só domina à escala dos planetas porque os corpos grandes são praticamente neutros, e as atrações e repulsões elétricas anulam-se.

## Campo elétrico

Uma carga altera o espaço à sua volta: cria um campo elétrico **E**. Outra carga q colocada num ponto desse espaço sente a força **F** = q·**E**, por isso o campo é a força por unidade de carga, E = F/q, em N/C (ou V/m, como vais ver adiante). Numa carga positiva, **F** tem o sentido de **E**; numa negativa, o sentido oposto. Com várias cargas, os campos somam-se como vetores. Uma carga pontual Q cria, à distância r, um campo dirigido para fora se Q é positiva e para a carga se Q é negativa, com o módulo:

    E = k·Q / r²

**Linhas de campo.** Desenham-se de modo que o campo é tangente a elas em cada ponto. Saem das cargas positivas e entram nas negativas, nunca se cruzam e ficam mais juntas onde o campo é mais intenso. Entre duas placas paralelas com cargas opostas, as linhas são retas, paralelas e igualmente espaçadas: o campo é uniforme, com o mesmo módulo, direção e sentido em todos os pontos (exceto perto das bordas).

### Exemplo resolvido: o campo entre duas cargas opostas

Uma carga de +2,0 nC e outra de −2,0 nC estão a 10 cm uma da outra. Qual é o campo no ponto médio, e que força sente lá um protão?

Cada carga está a 5,0 cm do ponto médio. O campo da carga positiva aponta para longe dela, isto é, para a negativa; o da carga negativa aponta para ela. Os dois têm o mesmo sentido e somam-se:

    E₁ = E₂ = k·q / d² = 8,99 × 10⁹ × 2,0 × 10⁻⁹ / 0,050² = 7,19 × 10³ N/C
    E = E₁ + E₂ = 1,44 × 10⁴ N/C, da carga positiva para a negativa
    F = e·E = 1,602 × 10⁻¹⁹ × 1,44 × 10⁴ = 2,30 × 10⁻¹⁵ N

Verificação: N·m²/C² × C / m² = N/C. Se as duas cargas fossem positivas, os campos teriam sentidos opostos e o campo no ponto médio seria zero.

## Fluxo elétrico e lei de Gauss

O fluxo elétrico mede quantas linhas de campo atravessam uma superfície. Para um campo uniforme que atravessa uma superfície plana de área A, cuja perpendicular faz um ângulo θ com o campo, Φ = E·A·cos θ, em N·m²/C. A lei de Gauss diz que o fluxo total através de qualquer superfície fechada é igual à carga que ela contém dividida por ε₀:

    Φ(superfície fechada) = Q(interior) / ε₀

As cargas que ficam fora da superfície não contam: as suas linhas de campo entram e voltam a sair. A lei vale sempre, mas só serve para calcular o campo quando há simetria, porque então se escolhe uma superfície (a superfície de Gauss) em que o campo tem o mesmo módulo e faz o mesmo ângulo com ela em toda a parte.

| Distribuição de carga | Superfície de Gauss | Campo |
|---|---|---|
| carga pontual, ou esfera com carga Q, vista de fora | esfera de raio r | E = k·Q / r² |
| fio retilíneo longo com λ coulombs por metro | cilindro de raio r à volta do fio | E = λ / (2π·ε₀·r) |
| plano grande com σ coulombs por metro quadrado | cilindro que atravessa o plano | E = σ / (2ε₀) |
| duas placas grandes com +σ e −σ, entre elas | cilindro com uma base dentro de uma placa | E = σ / ε₀ |
| interior de um condutor em equilíbrio | qualquer superfície dentro do metal | E = 0 |

A primeira linha mostra que uma esfera carregada, vista de fora, se comporta como se toda a carga estivesse no centro, tal como na gravitação. A quarta mostra porque é que o campo entre as placas é uniforme: não depende da distância a cada placa.

**NOTA:** para quem conhece integrais, a lei de Gauss escreve-se ∫ **E**·d**A** = Q(interior)/ε₀, com o integral feito sobre toda a superfície fechada. É uma das quatro equações de Maxwell.

## Potencial elétrico e energia potencial

A força elétrica é conservativa, como a gravidade: o trabalho que faz entre dois pontos não depende do caminho. Por isso tem uma energia potencial associada (módulo 03). Para duas cargas pontuais à distância r, com as cargas com o seu sinal:

    Ep = k·q₁·q₂ / r

Ep é nula quando as cargas estão infinitamente afastadas. Se as cargas têm o mesmo sinal, Ep é positiva e diminui quando se afastam (repelem-se); se têm sinais opostos, Ep é negativa.

O potencial elétrico V num ponto é a energia potencial por unidade de carga: uma carga q nesse ponto tem Ep = q·V. A unidade é o volt (1 V = 1 J/C), e uma carga pontual Q cria à distância r o potencial V = k·Q/r. O potencial é um escalar: com várias cargas, os potenciais somam-se como números, com o sinal, o que é muito mais simples do que somar campos. O que tem significado físico é a diferença de potencial ΔV entre dois pontos, a «tensão» das pilhas e das tomadas. Quando uma carga q passa de A para B, o trabalho feito pela força elétrica é:

    W(campo) = −ΔEp = −q·ΔV = q·(V_A − V_B)

As cargas positivas, deixadas a si próprias, vão para potenciais mais baixos; os eletrões vão para potenciais mais altos. Em ambos os casos a energia potencial diminui e transforma-se em energia cinética. Um eletrão (ou um protão) acelerado por uma diferença de potencial de 1 V ganha a energia de 1 eV = 1,602 × 10⁻¹⁹ J, o eletrão-volt, a unidade de energia da física atómica.

No átomo de hidrogénio do exemplo anterior, o protão cria no lugar do eletrão o potencial V = k·e/r = 27,2 V, e o eletrão tem Ep = −e·V = −4,36 × 10⁻¹⁸ J = −27,2 eV. Como a força elétrica faz de força centrípeta, mₑ·v²/r = k·e²/r², a energia cinética é metade de Ep em módulo, 13,6 eV, e a energia total é −13,6 eV: o nível fundamental do hidrogénio que vais encontrar no modelo de Bohr (módulo 13).

**Campo uniforme.** Entre duas placas paralelas à distância d, com uma diferença de potencial ΔV, o campo é uniforme e vale E = ΔV/d. É por isso que o campo também se mede em V/m (1 V/m = 1 N/C). O campo aponta no sentido em que o potencial diminui. As superfícies equipotenciais (os pontos com o mesmo potencial) são perpendiculares às linhas de campo: entre as placas são planos paralelos a elas; à volta de uma carga pontual são esferas. Deslocar uma carga sobre uma equipotencial não custa trabalho.

## Condutores em equilíbrio eletrostático

Num condutor, os eletrões livres movem-se enquanto houver campo dentro do metal. Muito depressa chegam ao equilíbrio, e então o campo no interior do metal é zero; a carga em excesso fica toda na superfície exterior; o campo junto à superfície é perpendicular a ela e todo o condutor está ao mesmo potencial; e a carga concentra-se onde a superfície é mais curva, por isso o campo é mais intenso nas pontas.

**A gaiola de Faraday.** Se o condutor for oco, o campo na cavidade também é zero, por mais carga que haja por fora e por mais intenso que seja o campo exterior. Uma caixa metálica, ou mesmo uma rede, protege o interior dos campos elétricos de fora. A porta de um forno de micro-ondas tem uma rede metálica que deixa ver a comida mas não deixa sair as micro-ondas, e o telemóvel perde muitas vezes a rede dentro de um elevador metálico. Num carro atingido por um raio, é a carroçaria metálica que conduz a corrente por fora e protege os ocupantes, não os pneus.

**O poder das pontas e o para-raios.** A rigidez dielétrica do ar seco, o campo a partir do qual o ar deixa de isolar e salta uma faísca, é cerca de 3,0 × 10⁶ V/m, e junto a uma ponta o campo chega facilmente a esse valor. Um para-raios é uma haste metálica pontiaguda, ligada à terra e colocada no ponto mais alto de um edifício. Quando passa por cima uma nuvem carregada, o campo na ponta ioniza o ar e deixa escoar carga, o que reduz o campo à volta; se mesmo assim cair um raio, a haste e o cabo de terra levam a corrente para o chão sem passar pela estrutura.

### Exemplo resolvido: a esfera de um gerador de Van de Graaff

Um gerador de Van de Graaff de demonstração tem uma esfera metálica com 15 cm de raio. Até que potencial a podes carregar, no ar seco, e com que carga?

Fora da esfera, o campo e o potencial são os de uma carga pontual no centro (lei de Gauss). À superfície, E = k·Q/R² e V = k·Q/R, logo V = E·R. O campo à superfície não pode passar a rigidez dielétrica do ar:

    V_máx = E_rutura·R = 3,0 × 10⁶ × 0,15 = 4,5 × 10⁵ V
    Q_máx = E_rutura·R² / k = 3,0 × 10⁶ × 0,15² / 8,99 × 10⁹ = 7,5 × 10⁻⁶ C
    U = ½·Q·V = 0,5 × 7,5 × 10⁻⁶ × 4,5 × 10⁵ = 1,7 J

São 450 mil volts com só 7,5 µC. Uma esfera maior aguenta um potencial maior, e é por isso que os geradores mais potentes têm esferas grandes. A 30 cm do centro (o dobro do raio), o campo já é quatro vezes menor e o potencial é metade. Verificação: V/m × m = V.

## Condensadores

Um condensador são dois condutores próximos, isolados um do outro (as armaduras), com cargas +Q e −Q. Quando o ligas a uma pilha, a carga Q que guarda é proporcional à diferença de potencial V entre as armaduras, e a constante de proporcionalidade é a capacidade, C = Q/V, em farads (1 F = 1 C/V). Para duas placas paralelas de área A à distância d, com vazio (ou ar) entre elas:

    C = ε₀·A / d

O farad é uma unidade enorme: duas placas de 1 m² a 1 mm uma da outra têm só C = 8,85 × 10⁻⁹ F = 8,85 nF. Nos circuitos usam-se µF, nF e pF.

**Energia.** Para carregar o condensador é preciso trabalho, porque cada nova carga é empurrada contra a repulsão das que já lá estão. Essa energia fica guardada no campo entre as armaduras:

    U = ½·Q·V = ½·C·V² = Q² / (2C)

O ½ aparece porque a tensão sobe de 0 até V durante a carga. A pilha fornece Q·V, o dobro da energia guardada: a outra metade dissipa-se nos fios e nas resistências do circuito (módulo 10).

| Associação | O que é igual em todos | Capacidade equivalente |
|---|---|---|
| em paralelo | a diferença de potencial | C = C₁ + C₂ + … |
| em série | a carga | 1/C = 1/C₁ + 1/C₂ + … |

Em paralelo, é como aumentar a área das placas; em série, é como aumentar a distância entre elas, e a capacidade equivalente fica menor do que a mais pequena. Vais ver no módulo 10 que com as resistências é ao contrário.

**NOTA:** entre as armaduras costuma pôr-se um isolador, o dielétrico. As suas moléculas polarizam-se e enfraquecem o campo, e a capacidade aumenta por um fator κ, a constante dielétrica: C = κ·ε₀·A/d. Alguns valores (tabela do OpenStax): ar seco 1,00059, papel 3,7, vidro Pyrex 5,6, mica 6,0, água 80. Um bom dielétrico também aguenta campos maiores do que o ar antes de deixar passar uma faísca (papel 16 × 10⁶ V/m, mica 118 × 10⁶ V/m), o que permite pôr as armaduras mais próximas e fazer condensadores mais pequenos.

### Exemplo resolvido: o choque ao sair do carro

Num dia seco, ao saíres do carro, o teu corpo carrega-se por atrito com o banco. Nos ensaios de descargas eletrostáticas, o chamado modelo do corpo humano representa uma pessoa por um condensador de 100 pF. Se a faísca salta quando o dedo está a 3,0 mm da porta, faz uma estimativa da tensão, da carga e da energia.

    V ≈ E_rutura·d = 3,0 × 10⁶ × 3,0 × 10⁻³ = 9,0 × 10³ V
    Q = C·V = 100 × 10⁻¹² × 9,0 × 10³ = 9,0 × 10⁻⁷ C
    U = ½·C·V² = 0,5 × 100 × 10⁻¹² × (9,0 × 10³)² = 4,1 × 10⁻³ J
    eletrões em excesso: Q / e = 9,0 × 10⁻⁷ / 1,602 × 10⁻¹⁹ = 5,6 × 10¹²

Milhares de volts, mas menos de um microcoulomb e uns milijoules: o choque assusta mas não faz mal. A estimativa é grosseira (em distâncias de milímetros, o ar aguenta um campo um pouco maior), mas dá a ordem de grandeza. Verificação: farad × volt = coulomb. Para evitar o choque, segura na parte metálica da porta enquanto te levantas do banco: a carga vai escoando e não chega a acumular-se.

## Resumo das fórmulas

| Fórmula | Significado | Unidades |
|---|---|---|
| q = n·e | quantização da carga | C |
| F = k·q₁·q₂ / r² | lei de Coulomb, em módulo | N |
| E = F / q | campo elétrico | N/C = V/m |
| E = k·Q / r² | campo de uma carga pontual | N/C |
| Φ = Q(interior) / ε₀ | lei de Gauss, numa superfície fechada | N·m²/C |
| Ep = k·q₁·q₂ / r | energia potencial de duas cargas | J |
| V = k·Q / r | potencial de uma carga pontual | V = J/C |
| W = −q·ΔV | trabalho da força elétrica | J |
| E = ΔV / d | campo uniforme entre placas | V/m |
| C = Q / V | capacidade | F = C/V |
| C = κ·ε₀·A / d | condensador plano (κ = 1 no vazio) | F |
| U = ½·C·V² = Q² / (2C) | energia num condensador | J |
| C = C₁ + C₂ e 1/C = 1/C₁ + 1/C₂ | condensadores em paralelo e em série | F |

## Erros comuns

| Erro | Porque acontece | Como evitar |
|---|---|---|
| esquecer o quadrado de r na força ou no campo | o potencial e a energia têm só r | F e E variam com 1/r²; Ep e V variam com 1/r |
| somar os campos de várias cargas como números | o potencial soma-se assim | o campo é um vetor: soma por componentes; o potencial é um escalar |
| ficar com forças negativas na lei de Coulomb | entram os sinais das cargas no produto | calcula o módulo com as cargas em módulo e decide atração ou repulsão pelos sinais |
| achar que campo zero obriga a potencial zero | as duas grandezas parecem andar juntas | no ponto médio de duas cargas iguais E = 0 e V não; no de duas opostas V = 0 e E não |
| associar condensadores como resistências | as fórmulas parecem-se | em paralelo somam-se as capacidades; em série somam-se os inversos |
| substituir cm, nC ou pF sem converter | os dados vêm assim | passa tudo a m, C e F antes de fazer as contas |

## Experiência

Esfrega um balão no cabelo seco ou numa camisola de lã. Aproxima-o de pedacinhos de papel, de uma lata de alumínio vazia deitada na mesa (rola atrás do balão) e de um fio fino de água da torneira (o fio desvia-se), e encosta-o à parede. Repete num dia húmido: funciona pior, porque a humidade do ar ajuda a carga a escoar.

Para veres uma gaiola de Faraday, põe o telemóvel dentro de uma lata de biscoitos metálica bem fechada e liga-lhe de outro telefone. Muitas vezes a chamada não chega; com uma caixa de cartão chega sempre. Se a lata tiver frestas grandes ou tampa de plástico, o sinal pode passar.

Nas simulações PhET «Balões e Eletricidade Estática», «Lei de Coulomb», «Cargas e Campos» e «Laboratório do Capacitor: Básico» podes ver a transferência de carga, confirmar que a força fica quatro vezes menor quando duplicas a distância, desenhar linhas de campo e equipotenciais, e mudar a área e a distância das placas para confirmar C = ε₀·A/d.

## Exercícios

**PRATICAR:** exercícios 37 a 40 do módulo 14 (a carga e a força entre dois balões; o campo e o potencial de duas cargas; um eletrão acelerado entre duas placas; e um condensador plano, com associações e um dielétrico). As soluções estão no módulo 16.

## Fontes e leituras

- OpenStax, University Physics, volume 2, capítulo 5 (cargas e campos elétricos): https://openstax.org/books/university-physics-volume-2/pages/5-introduction
- OpenStax, University Physics, volume 2, capítulo 6 (lei de Gauss): https://openstax.org/books/university-physics-volume-2/pages/6-introduction
- OpenStax, University Physics, volume 2, capítulo 7 (potencial elétrico): https://openstax.org/books/university-physics-volume-2/pages/7-introduction
- OpenStax, University Physics, volume 2, capítulo 8 (capacidade): https://openstax.org/books/university-physics-volume-2/pages/8-introduction
- OpenStax, University Physics, volume 2, secção 7.5 (equipotenciais, condutores e para-raios): https://openstax.org/books/university-physics-volume-2/pages/7-5-equipotential-surfaces-and-conductors
- OpenStax, University Physics, volume 2, secção 8.5 (tabela de constantes dielétricas e de rigidez dielétrica): https://openstax.org/books/university-physics-volume-2/pages/8-5-molecular-model-of-a-dielectric
- HyperPhysics, lei de Coulomb: http://hyperphysics.phy-astr.gsu.edu/hbase/electric/elefor.html
- HyperPhysics, campo elétrico: http://hyperphysics.phy-astr.gsu.edu/hbase/electric/elefie.html
- HyperPhysics, lei de Gauss: http://hyperphysics.phy-astr.gsu.edu/hbase/electric/gaulaw.html
- HyperPhysics, capacidade: http://hyperphysics.phy-astr.gsu.edu/hbase/electric/capac.html
- NIST, permitividade do vazio (CODATA 2022): https://physics.nist.gov/cgi-bin/cuu/Value?ep0
- NIST, raio de Bohr (CODATA 2022): https://physics.nist.gov/cgi-bin/cuu/Value?bohrrada0
- Wikipédia (em inglês), modelo do corpo humano para descargas eletrostáticas: https://en.wikipedia.org/wiki/Human-body_model
- Simulação PhET «Balões e Eletricidade Estática»: https://phet.colorado.edu/pt/simulations/balloons-and-static-electricity
- Simulação PhET «Lei de Coulomb»: https://phet.colorado.edu/pt/simulations/coulombs-law
- Simulação PhET «Cargas e Campos»: https://phet.colorado.edu/pt/simulations/charges-and-fields
- Simulação PhET «Laboratório do Capacitor: Básico»: https://phet.colorado.edu/pt/simulations/capacitor-lab-basics
