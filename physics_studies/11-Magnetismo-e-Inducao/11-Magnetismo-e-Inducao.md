# 11 Magnetismo e indução

Um íman de frigorífico, a bússola de quem caminha na Serra da Estrela, o motor de uma trotinete elétrica e o transformador que leva a eletricidade até tua casa funcionam com a mesma física: as cargas em movimento criam campos magnéticos, e os campos magnéticos exercem forças sobre cargas em movimento. Neste módulo vês essas forças, os campos criados pelas correntes e a descoberta que mudou o século XIX: um campo magnético que varia produz uma corrente elétrica. É a indução, que está por trás dos geradores das centrais e do transporte da eletricidade.

Vais precisar do movimento circular (módulos 01 e 05), das leis de Newton (módulo 02), do campo elétrico e do potencial (módulo 09) e da corrente, da resistência e da potência elétrica (módulo 10). Este módulo prepara o 12, em que os campos elétrico e magnético se juntam numa onda: a luz.

## Ímanes e campo magnético

Um íman tem dois polos, norte e sul. Polos iguais repelem-se e polos diferentes atraem-se. Se partires um íman ao meio, ficas com dois ímanes, cada um com os seus dois polos: nunca se encontrou um polo magnético isolado. À volta de um íman existe um campo magnético **B**, que se representa com linhas de campo: por fora do íman saem do polo norte e entram no polo sul, nunca se cruzam e, onde estão mais apertadas, o campo é mais forte. Uma bússola é um pequeno íman que roda livremente e se alinha com o campo, com o seu polo norte a apontar no sentido de **B**. A unidade SI de campo magnético é o tesla: 1 T = 1 N/(A·m). É uma unidade grande, e ainda se usa o gauss (1 G = 10⁻⁴ T):

| Fonte | Campo magnético típico |
|---|---|
| a Terra, em Lisboa | 44 µT |
| íman de frigorífico | 1 a 10 mT |
| íman de neodímio do tamanho de uma moeda | cerca de 0,1 T |
| aparelho de ressonância magnética de um hospital | 1,5 a 7 T |

Em 1820, o físico dinamarquês Hans Christian Oersted anunciou que uma corrente elétrica desvia a agulha de uma bússola: foi a primeira prova de que a eletricidade e o magnetismo estão ligados. Hoje sabe-se que todos os campos magnéticos vêm de cargas em movimento. Num íman permanente, são os eletrões dos átomos de ferro, níquel ou cobalto, que se comportam como pequenos ímanes e se alinham em regiões chamadas domínios.

## A força magnética sobre uma carga em movimento

Uma carga q que se move com velocidade **v** num campo **B** sente uma força, a parte magnética da força de Lorentz:

    F = q·v·B·sen θ

q é a carga (C), v a velocidade (m/s), B o campo (T) e θ o ângulo entre **v** e **B**. Como vetor, **F** = q·**v** × **B**, o produto vetorial do módulo 00; se houver também um campo elétrico, a força total é **F** = q·(**E** + **v** × **B**). Uma carga parada, ou que se move ao longo das linhas de campo (θ = 0°), não sente força nenhuma. A força é perpendicular à velocidade e ao campo: para uma carga positiva, aponta os dedos da mão direita no sentido de **v** e dobra-os para o sentido de **B**, e o polegar dá o sentido de **F**; para uma carga negativa, como o eletrão, a força tem o sentido oposto. Como é sempre perpendicular ao movimento, a força magnética não realiza trabalho: muda a direção da velocidade, mas não o seu módulo nem a energia cinética.

**Movimento circular.** Se **v** é perpendicular a um campo uniforme, a força magnética faz de força centrípeta (módulo 05) e a partícula descreve uma circunferência:

    q·v·B = m·v²/r, logo r = m·v / (q·B)
    T = 2π·r / v = 2π·m / (q·B)

O período não depende da velocidade: as partículas mais rápidas descrevem circunferências maiores no mesmo tempo. É o princípio do ciclotrão, um acelerador de partículas. O raio depende da massa: num espectrómetro de massa, iões com a mesma carga e a mesma velocidade separam-se pela massa, e é assim que se distinguem isótopos (módulo 13). Se a velocidade não for perpendicular ao campo, a partícula descreve uma hélice à volta das linhas de campo.

### Exemplo resolvido: um eletrão num campo uniforme

Num tubo de feixe de eletrões de laboratório, os eletrões partem do repouso, são acelerados por uma diferença de potencial de 200 V e entram perpendicularmente num campo uniforme de 1,0 mT. Calcula a velocidade, o raio da trajetória e o período. Pela energia (módulo 09), e·V = ½·mₑ·v²:

    v = √(2·e·V / mₑ) = √(2 × 1,602 × 10⁻¹⁹ × 200 / 9,11 × 10⁻³¹) = 8,39 × 10⁶ m/s
    r = mₑ·v / (e·B) = 9,11 × 10⁻³¹ × 8,39 × 10⁶ / (1,602 × 10⁻¹⁹ × 1,0 × 10⁻³) = 4,8 × 10⁻² m
    T = 2π·mₑ / (e·B) = 2π × 9,11 × 10⁻³¹ / (1,602 × 10⁻¹⁹ × 1,0 × 10⁻³) = 3,6 × 10⁻⁸ s

Um raio de 4,8 cm cabe num tubo de vidro de laboratório, e a velocidade é menos de 3% da velocidade da luz, por isso a mecânica de Newton chega (módulo 13). Medindo r, V e B, este tipo de montagem dá a razão e/mₑ.

## Força sobre um fio e o motor elétrico

Uma corrente é um conjunto de cargas em movimento, por isso um fio com corrente dentro de um campo magnético também sente uma força F = I·L·B·sen θ. I é a corrente (A), L o comprimento do fio dentro do campo (m) e θ o ângulo entre o fio, no sentido da corrente, e **B**. O sentido dá-se com a mesma regra da mão direita, com os dedos no sentido da corrente.

### Exemplo resolvido: o fio do elétrico 28 no campo da Terra

Os elétricos de Lisboa, como o 28, recebem corrente contínua a 600 V por um fio aéreo. Supõe que o fio leva 200 A (valor ilustrativo) e está na direção leste-oeste. O campo da Terra em Lisboa, com 44,0 µT, aponta para norte e para baixo; as duas componentes são perpendiculares a um fio leste-oeste, por isso θ = 90°. Força por metro de fio:

    F/L = I·B = 200 × 44,0 × 10⁻⁶ = 8,8 × 10⁻³ N/m

Um fio de cobre com 1 cm de diâmetro tem uma massa por metro de 8960 × π × 0,005² = 0,70 kg/m, ou seja, um peso de 6,9 N/m, cerca de 800 vezes maior. A força magnética da Terra existe, mas não se nota. Para forças úteis são precisos campos muito mais fortes, como o de um íman.

**O motor elétrico.** Numa espira com corrente dentro de um campo, os dois lados que cortam as linhas de campo sentem forças em sentidos opostos, que formam um binário (módulo 05) e fazem rodar a espira: τ = N·I·A·B·sen θ, com N o número de espiras da bobina, A a área de cada espira (m²) e θ o ângulo entre **B** e a perpendicular ao plano da espira. Num motor de corrente contínua, um comutador inverte o sentido da corrente em cada meia volta, para o binário puxar sempre para o mesmo lado. Uma bobina de 100 espiras de 2 cm × 2 cm, com 0,50 A num campo de 0,20 T, tem um binário máximo de 100 × 0,50 × 4,0 × 10⁻⁴ × 0,20 = 4,0 × 10⁻³ N·m, o de um motor de brinquedo. Os motores de uma trotinete, de uma máquina de lavar ou de um comboio usam a mesma ideia, com mais espiras, correntes maiores e ímanes ou eletroímanes mais fortes.

## Campos criados por correntes

Uma corrente cria um campo magnético à sua volta. Para um fio retilíneo comprido, as linhas de campo são circunferências centradas no fio, e o sentido dá-se por outra regra da mão direita: com o polegar no sentido da corrente, os dedos dobrados dão o sentido de **B**.

    fio retilíneo:          B = μ₀·I / (2π·r)
    centro de uma espira:   B = μ₀·I / (2R)        (com N espiras, N vezes mais)
    dentro de um solenoide: B = μ₀·n·I             (n = N/L, espiras por metro)

r é a distância ao fio (m), R o raio da espira (m), e μ₀ = 1,257 × 10⁻⁶ N/A² é a permeabilidade magnética do vazio, praticamente igual a 4π × 10⁻⁷ N/A². Um solenoide é uma bobina comprida: por dentro o campo é quase uniforme, por fora é quase nulo, e as linhas de campo saem por uma ponta e entram pela outra, como num íman de barra. Com um núcleo de ferro, o campo pode aumentar centenas ou milhares de vezes: é um eletroíman, que se liga e desliga com a corrente (gruas de sucata, campainhas, fechaduras elétricas, relés).

**A lei de Ampère.** Estas fórmulas saem de uma lei geral. Percorre um caminho fechado, divide-o em pedaços Δl e soma, em cada pedaço, a componente de **B** ao longo do caminho vezes Δl: a lei de Ampère diz que a soma é igual a μ₀ vezes a corrente total que atravessa o caminho, Σ B·Δl = μ₀·I. Para um fio, escolhe uma circunferência de raio r centrada nele: B tem o mesmo valor em todos os pontos e é paralelo ao caminho, logo B·2π·r = μ₀·I, que é a fórmula do fio. Para um solenoide, escolhe um retângulo com um lado de comprimento L por dentro e o resto por fora, onde o campo é quase nulo: B·L = μ₀·N·I, ou seja, B = μ₀·n·I. Com cálculo, a soma passa a ser o integral de linha de **B** ao longo do caminho fechado. Para fios de forma qualquer usa-se a lei de Biot-Savart, que integra a contribuição de cada pedaço do fio; é assim que se obtém o campo no centro da espira.

### Exemplo resolvido: um solenoide e um cabo de extensão

Um solenoide tem 400 espiras distribuídas por 20 cm e é percorrido por 3,0 A. Compara o campo no interior com o de um fio com 10 A, a 1 cm do fio.

    solenoide: n = 400 / 0,20 = 2000 por metro, B = 1,257 × 10⁻⁶ × 2000 × 3,0 = 7,5 × 10⁻³ T
    fio:       B = μ₀·I / (2π·r) = 1,257 × 10⁻⁶ × 10 / (2π × 0,01) = 2,0 × 10⁻⁴ T

O solenoide dá 7,5 mT, cerca de 170 vezes o campo da Terra em Lisboa e da ordem do de um íman de frigorífico (o resultado não depende da área, só das espiras por metro e da corrente). O fio dá 4,5 vezes o campo da Terra, mas num cabo de extensão os fios de fase e de neutro levam correntes opostas a poucos milímetros um do outro e os campos quase se anulam; além disso, a corrente é alterna e o campo muda de sentido 100 vezes por segundo. Por isso uma bússola encostada a um cabo não mexe.

**Força entre fios paralelos.** Cada fio está no campo do outro. Para dois fios paralelos à distância d, com correntes I₁ e I₂, a força por metro de fio é F/L = μ₀·I₁·I₂ / (2π·d). Correntes no mesmo sentido atraem-se e em sentidos opostos repelem-se. Com 1 A em cada fio e 1 m de distância, F/L = 2,0 × 10⁻⁷ N/m. Até 2019, era assim que se definia o ampere; desde então, define-se fixando o valor da carga elementar e, e μ₀ passou a ser medido: 1,256 637 061 27 × 10⁻⁶ N/A² (CODATA 2022), quase igual a 4π × 10⁻⁷.

## Fluxo magnético, lei de Faraday e lei de Lenz

O fluxo magnético mede quantas linhas de campo atravessam uma superfície. Para uma espira plana de área A num campo uniforme, Φ = B·A·cos θ, em que θ é o ângulo entre **B** e a perpendicular ao plano da espira. A unidade é o weber: 1 Wb = 1 T·m². O fluxo é máximo com o campo perpendicular à espira (θ = 0°) e nulo com o campo paralelo ao plano da espira (θ = 90°). Em 1831, Michael Faraday descobriu que, quando o fluxo através de um circuito varia, aparece nele uma força eletromotriz ε e, se o circuito estiver fechado, uma corrente. É a indução eletromagnética. Para uma bobina de N espiras, a f.e.m. média é:

    ε = −N·ΔΦ / Δt

ε é a f.e.m. induzida (V) e Δt o tempo que dura a variação (s). O que conta é a rapidez da variação: um íman parado dentro de uma bobina não induz nada, e o mesmo íman a entrar depressa induz uma f.e.m. grande. O fluxo pode variar porque muda B (aproximas um íman), porque muda a área (uma barra que desliza sobre dois carris) ou porque muda o ângulo (uma bobina que roda, como no gerador).

**A lei de Lenz** explica o sinal menos: a corrente induzida tem o sentido que cria um campo que se opõe à variação do fluxo que a produziu. Se aproximas o polo norte de um íman de uma bobina, a face da bobina virada para o íman torna-se um polo norte e repele-o; se o afastas, torna-se um polo sul e atrai-o. Em qualquer dos casos tens de fazer trabalho, e é esse trabalho que aparece como energia elétrica. A lei de Lenz é a conservação da energia: se a corrente induzida ajudasse a variação, terias energia do nada.

**Uma barra em movimento.** Uma barra condutora de comprimento L que se move com velocidade v perpendicularmente a um campo B tem uma f.e.m. ε = B·L·v entre as pontas. Um eixo do Alfa Pendular, com cerca de 1,67 m entre rodas (a bitola ibérica é de 1668 mm), a 220 km/h (61,1 m/s) no campo vertical da Terra (35,0 µT em Lisboa), tem ε = 35,0 × 10⁻⁶ × 1,668 × 61,1 = 3,6 × 10⁻³ V: real, mas inofensiva. Num bloco de metal em que o fluxo varia, as correntes induzidas, chamadas correntes de Foucault, circulam dentro do próprio metal e, pela lei de Lenz, travam o movimento que as cria. É assim que funcionam alguns travões de comboios e de camiões, e é por isso que um íman cai devagar dentro de um tubo de cobre (vê a experiência). Numa placa de indução, uma bobina com corrente alterna induz correntes no fundo do tacho, que aquece por efeito Joule (módulo 10).

### Exemplo resolvido: um íman a entrar numa bobina

Uma bobina de 200 espiras, cada uma com 10 cm² de área, está ligada a um circuito com resistência total de 2,0 Ω. Aproximas um íman e, em 0,10 s, o campo médio dentro da bobina passa de 0 para 0,20 T, perpendicular às espiras. Qual é a f.e.m. induzida e a corrente?

    ΔΦ = ΔB·A = 0,20 × 10 × 10⁻⁴ = 2,0 × 10⁻⁴ Wb (em cada espira)
    ε = N·ΔΦ / Δt = 200 × 2,0 × 10⁻⁴ / 0,10 = 0,40 V
    I = ε / R = 0,40 / 2,0 = 0,20 A

Pela lei de Lenz, a face da bobina virada para o íman comporta-se como um polo igual ao que se aproxima. Se tirares o íman com a mesma rapidez, a f.e.m. tem o mesmo valor e o sinal contrário. Décimas de volt é o que um multímetro mede bem.

## O gerador de corrente alterna

Uma bobina de N espiras, de área A, que roda com velocidade angular ω num campo uniforme B, vê o fluxo variar sem parar, porque o ângulo θ = ω·t muda:

    Φ = B·A·cos(ω·t)
    ε = N·B·A·ω·sen(ω·t), com valor máximo ε_máx = N·B·A·ω

A f.e.m. oscila como uma sinusoide (módulo 06), com a frequência da rotação: é uma tensão alterna. Na rede portuguesa, como no resto da Europa, a frequência é 50 Hz, ou seja, ω = 2π × 50 = 314 rad/s. Por exemplo, uma bobina de 100 espiras com 0,050 m² a rodar 50 vezes por segundo num campo de 0,20 T dá ε_máx = 100 × 0,20 × 0,050 × 314 = 314 V. Nas centrais, uma turbina faz rodar o rotor, um íman ou um eletroíman, dentro de bobinas fixas, o estator; o dínamo de uma bicicleta é um pequeno gerador do mesmo tipo. Um motor e um gerador são a mesma máquina a funcionar ao contrário: na travagem regenerativa, os motores de um comboio ou de um carro elétrico passam a geradores e devolvem energia. Com cálculo, ε = −N·dΦ/dt, e a derivada de cos(ω·t) dá a expressão do gerador. Os 230 V de uma tomada são um valor eficaz: o de uma tensão contínua que daria a mesma potência média numa resistência. Para uma sinusoide, V_ef = V_máx/√2, por isso a tensão da tomada oscila entre +325 V e −325 V, 50 vezes por segundo, e o gerador do exemplo dá 314/√2 = 222 V eficazes. O mesmo vale para a corrente: I_ef = I_máx/√2.

## O transformador e o transporte da eletricidade

Um transformador tem duas bobinas enroladas no mesmo núcleo de ferro. A corrente alterna no primário (N₁ espiras) cria um fluxo que varia; o núcleo leva esse fluxo ao secundário (N₂ espiras), onde induz uma f.e.m. Como o fluxo em cada espira é o mesmo nas duas bobinas:

    V₂ / V₁ = N₂ / N₁

Num transformador ideal não se perde energia, logo V₁·I₁ = V₂·I₂ e I₂ / I₁ = N₁ / N₂: se a tensão sobe, a corrente desce na mesma proporção. Os transformadores reais aquecem um pouco, mas os grandes aproveitam quase toda a energia. Com corrente contínua não funcionam: o fluxo seria constante e não induziria nada no secundário. A eletricidade transporta-se em alta tensão por causa das perdas: uma linha de resistência R que leva uma potência P à tensão V tem uma corrente I = P/V e perde por efeito Joule (módulo 10) P_perdida = R·I² = R·P²/V². Para a mesma potência, multiplicar a tensão por 10 divide a corrente por 10 e as perdas por 100.

### Exemplo resolvido: 100 MW a 400 kV ou a 40 kV

Uma linha com 5,0 Ω de resistência total (valor ilustrativo) transporta 100 MW. Compara as perdas a 400 kV e a 40 kV.

    a 400 kV: I = P/V = 250 A,  P_perdida = 5,0 × 250² = 3,1 × 10⁵ W (0,31%)
    a 40 kV:  I = P/V = 2500 A, P_perdida = 5,0 × 2500² = 3,1 × 10⁷ W (31%)

A 40 kV perder-se-ia quase um terço da energia; a 400 kV perde-se uma fração pequena. Verificação: tensão 10 vezes maior, perdas 100 vezes menores.

**A rede portuguesa, de forma simplificada.** Junto às centrais, um transformador elevador sobe a tensão do gerador para a muito alta tensão (MAT) da Rede Nacional de Transporte, explorada pela REN, com muitas linhas a 400 kV e interligações com Espanha. Nas subestações, a tensão desce para as redes de distribuição, exploradas sobretudo pela E-REDES, em alta, média e baixa tensão (AT, MT e BT). Por fim, os postos de transformação dos bairros dão os 230 V eficazes entre fase e neutro (400 V entre fases, no sistema trifásico), a 50 Hz, que chegam às tomadas.

**NOTA:** uma bobina também se opõe às variações da sua própria corrente. Quando a corrente muda, muda o fluxo que ela própria cria e aparece uma f.e.m. de autoindução, ε = −L·ΔI/Δt (com cálculo, −L·dI/dt). L é a indutância, em henry (H). Numa bobina de 0,50 H, cortar 2,0 A em 0,010 s dá 100 V: é por isso que saltam faíscas quando se desliga um motor ou um relé. Uma bobina com corrente I guarda no campo magnético a energia ½·L·I².

## O campo magnético da Terra

A Terra comporta-se como um enorme íman de barra, inclinado cerca de 11° em relação ao eixo de rotação. O campo é criado por correntes elétricas no ferro líquido do núcleo exterior (o efeito dínamo) e não é fixo: muda lentamente de ano para ano e, ao longo da história geológica, inverteu-se muitas vezes, como mostram rochas de idades diferentes magnetizadas em sentidos diferentes. À superfície, vale entre cerca de 30 e 60 µT. O polo norte da agulha de uma bússola aponta para o norte geográfico; como os polos opostos se atraem, isso quer dizer que perto do polo norte geográfico está um polo sul magnético. Em Lisboa o campo não é horizontal: aponta para norte e para baixo. Valores do modelo IGRF-14 para o fim de 2026:

| Grandeza em Lisboa | Valor |
|---|---|
| intensidade total | 44,0 µT |
| componente horizontal | 26,7 µT |
| componente vertical, para baixo | 35,0 µT |
| inclinação, abaixo da horizontal | 52,6° |
| declinação | 0,9° para oeste |

### Exemplo resolvido: as componentes do campo em Lisboa

Com B = 44,0 µT e uma inclinação α = 52,6° abaixo da horizontal:

    B_h = B·cos α = 44,0 × cos 52,6° = 26,7 µT
    B_v = B·sen α = 44,0 × sen 52,6° = 34,9 µT

O modelo dá 26,7 µT e 35,0 µT; a pequena diferença vem dos arredondamentos. Só a componente horizontal orienta a agulha de uma bússola; a vertical é a que conta para a f.e.m. no eixo do Alfa Pendular. A declinação, o ângulo entre o norte magnético e o norte geográfico, é tão pequena em Lisboa que a bússola aponta quase exatamente para o norte geográfico. O campo da Terra desvia as partículas carregadas que vêm do Sol e forma a magnetosfera; as que entram junto aos polos, em hélice à volta das linhas de campo, produzem as auroras. Os telemóveis têm um magnetómetro, um sensor que mede as três componentes do campo e faz de bússola nas aplicações de mapas.

## Resumo das fórmulas

| Fórmula | Significado | Unidades |
|---|---|---|
| F = q·v·B·sen θ | força magnética sobre uma carga | N |
| r = m·v / (q·B) e T = 2π·m / (q·B) | raio e período do movimento circular | m e s |
| F = I·L·B·sen θ | força sobre um fio com corrente | N |
| τ = N·I·A·B·sen θ | binário sobre uma bobina (motor) | N·m |
| B = μ₀·I / (2π·r) | campo de um fio retilíneo | T |
| B = μ₀·I / (2R) | campo no centro de uma espira | T |
| B = μ₀·n·I | campo dentro de um solenoide | T |
| F/L = μ₀·I₁·I₂ / (2π·d) | força por metro entre fios paralelos | N/m |
| Φ = B·A·cos θ | fluxo magnético | Wb = T·m² |
| ε = −N·ΔΦ / Δt | lei de Faraday (o sinal é a lei de Lenz) | V |
| ε = B·L·v | f.e.m. numa barra em movimento | V |
| ε_máx = N·B·A·ω | f.e.m. máxima de um gerador | V |
| V_ef = V_máx / √2 | valor eficaz de uma tensão alterna | V |
| V₂ / V₁ = N₂ / N₁ = I₁ / I₂ | transformador ideal | sem unidades |
| P_perdida = R·P² / V² | perdas por efeito Joule numa linha | W |

## Erros comuns

| Erro | Porque acontece | Como evitar |
|---|---|---|
| achar que o campo magnético aumenta a rapidez de uma partícula | há uma força, logo parece que dá energia | a força é perpendicular à velocidade: muda só a direção e não realiza trabalho |
| usar a regra da mão direita num eletrão sem inverter | a regra é dada para cargas positivas | para uma carga negativa, a força tem o sentido oposto ao do polegar |
| medir o ângulo do fluxo a partir do plano da espira | o plano parece a referência natural | em Φ = B·A·cos θ, θ é medido a partir da perpendicular à espira |
| pensar que um íman parado numa bobina induz corrente | confundir campo com variação de campo | só a variação do fluxo induz; sem ΔΦ não há f.e.m. |
| achar que um transformador elevador dá mais energia | a tensão sobe | no transformador ideal a potência mantém-se: se V sobe, I desce; e com corrente contínua não funciona |
| pensar que no polo norte geográfico há um polo norte magnético | os nomes são iguais | a agulha aponta para norte porque é atraída por um polo sul magnético |

## Experiência

Arranja um íman de neodímio pequeno e um tubo de cobre ou de alumínio com 30 cm ou mais e diâmetro interior um pouco maior do que o íman (há em lojas de bricolage). Deixa cair o íman dentro do tubo na vertical e mede o tempo da queda com o cronómetro do telemóvel. Em queda livre, 30 cm demoram t = √(2h/g) = √(2 × 0,30 / 9,8) = 0,25 s; dentro do tubo o íman demora muito mais, porque as correntes induzidas no tubo criam um campo que se opõe à queda (lei de Lenz). Repete com uma peça de ferro do mesmo tamanho, que não é um íman, e com um tubo de plástico: em nenhum dos casos há travagem. Cuidado: os ímanes de neodímio são muito fortes, podem entalar os dedos e são perigosos se forem engolidos; mantém-nos longe de crianças, de cartões bancários e de pacemakers.

Com uma aplicação de sensores que mostre o magnetómetro do telemóvel, mede o campo da Terra longe de objetos de ferro (em Lisboa, deve dar perto de 44 µT). Depois aproxima um íman de frigorífico e afasta-o 1 cm de cada vez: o campo diminui muito depressa com a distância. Na simulação PhET «Lei de Faraday» aproximas um íman de uma bobina e vês a lâmpada acender e o voltímetro trocar de sinal; em «Laboratório Eletromagnético de Faraday» exploras o eletroíman, o transformador e o gerador.

## Exercícios

**PRATICAR:** exercícios 45 a 48 do módulo 14 (força sobre um fio, um protão num campo magnético, a f.e.m. induzida numa bobina, e o gerador, o transformador e as perdas no transporte). As soluções estão no módulo 16.

## Fontes e leituras

- OpenStax, University Physics, volume 2, capítulo 11 (forças e campos magnéticos): https://openstax.org/books/university-physics-volume-2/pages/11-introduction
- OpenStax, University Physics, volume 2, capítulo 12 (fontes de campo magnético): https://openstax.org/books/university-physics-volume-2/pages/12-introduction
- OpenStax, University Physics, volume 2, capítulo 13 (indução eletromagnética): https://openstax.org/books/university-physics-volume-2/pages/13-introduction
- OpenStax, University Physics, volume 2, capítulo 15 (corrente alterna e transformadores): https://openstax.org/books/university-physics-volume-2/pages/15-introduction
- HyperPhysics, força magnética: http://hyperphysics.phy-astr.gsu.edu/hbase/magnetic/magfor.html
- HyperPhysics, lei de Faraday: http://hyperphysics.phy-astr.gsu.edu/hbase/electric/farlaw.html
- HyperPhysics, transformador: http://hyperphysics.phy-astr.gsu.edu/hbase/magnetic/transf.html
- HyperPhysics, campo magnético da Terra: http://hyperphysics.phy-astr.gsu.edu/hbase/magnetic/MagEarth.html
- BGS, calculadora do modelo IGRF-14 (campo em Lisboa): https://geomag.bgs.ac.uk/data_service/models_compass/igrf_calc.html
- NIST, CODATA 2022, permeabilidade magnética do vazio: https://physics.nist.gov/cgi-bin/cuu/Value?mu0
- BIPM, definição do ampere: https://www.bipm.org/en/si-base-units/ampere
- ERSE, transporte de eletricidade: https://www.erse.pt/eletricidade/funcionamento/transporte/
- ERSE, distribuição de eletricidade: https://www.erse.pt/eletricidade/funcionamento/distribuicao/
- REN, Redes Energéticas Nacionais: https://www.ren.pt
- Wikipedia (em inglês), Trams in Lisbon: https://en.wikipedia.org/wiki/Trams_in_Lisbon
- Wikipedia (em inglês), Linha do Norte: https://en.wikipedia.org/wiki/Linha_do_Norte
- Wikipedia (em inglês), Orders of magnitude (magnetic field): https://en.wikipedia.org/wiki/Orders_of_magnitude_(magnetic_field)
- Wikipedia (em inglês), Mains electricity by country: https://en.wikipedia.org/wiki/Mains_electricity_by_country
- Simulação PhET «Lei de Faraday»: https://phet.colorado.edu/pt/simulations/faradays-law
- Simulação PhET «Laboratório Eletromagnético de Faraday»: https://phet.colorado.edu/pt/simulations/faradays-electromagnetic-lab
