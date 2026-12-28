# 04 Momento linear e colisões

Numa colisão ou numa explosão atuam forças enormes durante tempos muito curtos, e quase nunca sabes quanto valem em cada instante. Mesmo assim consegues prever o que acontece, graças a uma grandeza que se conserva: o momento linear. Neste módulo aprendes o que é o momento linear e o impulso, porque é que os airbags e os capacetes salvam vidas, como se conserva o momento num sistema isolado, como se classificam as colisões (a uma e a duas dimensões) e o que é o centro de massa.

Precisas das leis de Newton, sobretudo da segunda e da terceira (módulo 02), da energia cinética (módulo 03) e da soma de vetores por componentes (módulo 00).

## Momento linear

O momento linear (também chamado quantidade de movimento) de um corpo é o produto da massa pela velocidade:

    p = m·v

p é o momento linear (kg·m/s), m a massa (kg) e v a velocidade (m/s). É um vetor, com a direção e o sentido da velocidade. Uma bola de futebol de 0,45 kg a 20 m/s tem p = 9,0 kg·m/s; um carro de 1200 kg a 25 m/s tem p = 3,0 × 10⁴ kg·m/s. Para parar o carro é preciso tirar-lhe muito mais momento linear do que à bola.

Newton escreveu a segunda lei em termos do momento linear: a força resultante é igual à rapidez com que o momento linear varia.

    ΣF = Δp / Δt

Quando a massa é constante, Δp = m·Δv e esta forma dá a conhecida ΣF = m·a. A forma com Δp é mais geral e serve também quando a massa muda, como num foguete.

**NOTA:** em cálculo escreve-se ΣF = dp/dt.

## Impulso e teorema do impulso

O impulso de uma força é o produto da força (média) pelo intervalo de tempo em que atua:

    I = F·Δt

I é o impulso (N·s, que é o mesmo que kg·m/s), F a força média (N) e Δt o intervalo de tempo (s). Multiplicando por Δt a segunda lei, obtém-se o teorema do impulso: o impulso da força resultante é igual à variação do momento linear.

    I = Δp = m·v − m·v₀

Este teorema explica muitos dispositivos de segurança. Para parar um corpo, a variação do momento linear é sempre a mesma; o que se pode mudar é o tempo. Se o tempo de paragem aumenta, a força média diminui na mesma proporção. Os airbags, os cintos de segurança, a espuma dos capacetes, as zonas de deformação dos carros e os joelhos que dobras ao saltar para o chão fazem todos o mesmo: alongam o tempo da paragem.

**NOTA:** o impulso é a área debaixo do gráfico da força em função do tempo, F(t). Em cálculo, I = ∫ F dt.

### Exemplo resolvido: o airbag

Um condutor de 70 kg segue a 50 km/h (o limite geral dentro das localidades) e o carro choca contra um muro. Com o cinto e o airbag, o condutor para em cerca de 0,10 s; sem eles, bate no volante e para em cerca de 0,010 s (valores típicos aproximados). Qual é a força média em cada caso?

    v₀ = 50 / 3,6 = 13,9 m/s
    Δp = m·Δv = 70 × (0 − 13,9) = −972 kg·m/s (em módulo, 972 kg·m/s)
    com airbag: F = 972 / 0,10 = 9,7 × 10³ N
    sem airbag: F = 972 / 0,010 = 9,7 × 10⁴ N

Verificação: o impulso é o mesmo nos dois casos, mas a força é dez vezes menor com o airbag. Em acelerações, são cerca de 14 g contra 140 g. Com desaceleração constante, o condutor percorre 69 cm a parar no airbag e só 7 cm contra o volante.

## Conservação do momento linear

Considera um sistema de dois corpos que interagem, por exemplo duas bolas que chocam. Pela terceira lei, a força que cada uma faz na outra tem o mesmo módulo e sentidos opostos, e atua durante o mesmo tempo. Os impulsos são simétricos, por isso o que uma ganha de momento linear a outra perde. Se a resultante das forças exteriores for nula (sistema isolado), o momento linear total conserva-se:

    p total = m₁·v₁ + m₂·v₂ + ... = constante

Mesmo quando há forças exteriores, como o peso e o atrito, a conservação vale com boa aproximação durante uma colisão ou uma explosão, porque as forças internas são muito maiores e o tempo é muito curto.

### Exemplo resolvido: saltar de um barco

Um pescador de 70 kg está num pequeno barco de 150 kg, parado junto ao cais, e salta para terra com uma velocidade horizontal de 2,5 m/s. Com que velocidade recua o barco? Despreza o atrito da água.

    antes: p total = 0
    depois: 70 × 2,5 + 150 × v_barco = 0   →   v_barco = −175 / 150 = −1,2 m/s

Verificação: o sinal menos indica que o barco recua, em sentido contrário ao do salto. Como o barco tem mais massa, recua mais devagar. É por isso que saltar de um barco pequeno é traiçoeiro: o barco foge e o salto fica mais curto do que esperavas.

**NOTA:** um foguete funciona pelo mesmo princípio. Expele gases para trás a grande velocidade u (em relação ao foguete) e ganha momento linear para a frente; não precisa de ar para se apoiar, por isso funciona no vazio. A força de propulsão é F = u·(Δm/Δt), em que Δm/Δt é a massa de gás expelida por segundo. Com u = 2500 m/s e 100 kg/s, F = 2,5 × 10⁵ N. Quando o foguete passa de uma massa inicial m₀ para uma massa final m, ganha Δv = u·ln(m₀/m) (equação de Tsiolkovsky, que se deduz com cálculo); se m₀/m = 4, Δv = 2500 × ln 4 = 3,5 km/s.

## Colisões a uma dimensão

Em todas as colisões de um sistema isolado o momento linear total conserva-se. A energia cinética nem sempre: parte dela pode transformar-se em energia interna, em som ou em deformação permanente.

| Tipo de colisão | Momento linear | Energia cinética | Exemplo |
|---|---|---|---|
| elástica | conserva-se | conserva-se | bolas de bilhar (quase) |
| inelástica | conserva-se | diminui | uma bola que ressalta mais baixo |
| perfeitamente inelástica | conserva-se | diminui o máximo possível | dois carros que ficam presos |

Na colisão perfeitamente inelástica os corpos ficam juntos e seguem com a mesma velocidade:

    v = (m₁·v₁ + m₂·v₂) / (m₁ + m₂)

Na colisão elástica, se o corpo 2 estiver parado, conservar o momento e a energia cinética dá:

    v₁' = (m₁ − m₂)·v₁ / (m₁ + m₂)        v₂' = 2·m₁·v₁ / (m₁ + m₂)

Os casos particulares ajudam a perceber: com massas iguais, os corpos trocam de velocidade (a bola branca para e a outra segue); um corpo leve que bate num pesado ressalta para trás quase com a mesma rapidez (0,10 kg a 2,0 m/s contra 1,0 kg: volta a 1,6 m/s); um corpo pesado que bate num leve quase não abranda e lança o leve a quase o dobro da sua velocidade (1,0 kg a 2,0 m/s contra 0,10 kg: o leve sai a 3,6 m/s).

### Exemplo resolvido: um choque por trás

Um carro de 1200 kg a 15 m/s bate por trás num carro de 900 kg parado num semáforo, e os dois ficam presos. Com que velocidade seguem juntos logo após o choque, e quanta energia cinética se perde?

    v = 1200 × 15 / (1200 + 900) = 8,6 m/s
    Ec antes = ½ × 1200 × 15² = 1,35 × 10⁵ J
    Ec depois = ½ × 2100 × 8,57² = 7,7 × 10⁴ J
    perda = 5,8 × 10⁴ J (43% da energia inicial)

Verificação: a velocidade final está entre 0 e 15 m/s, como deve. A energia perdida foi para a deformação das chapas, para o aquecimento e para o som.

**NOTA:** o coeficiente de restituição, e = (v₂' − v₁') / (v₁ − v₂), compara a rapidez com que os corpos se afastam depois do choque com a rapidez com que se aproximavam antes. Vale 1 numa colisão elástica e 0 numa perfeitamente inelástica. Para uma bola largada de uma altura h que ressalta até h', e = √(h'/h): se cair de 1,00 m e subir a 0,64 m, e = 0,80.

## Colisões a duas dimensões

Quando os corpos não se movem sobre a mesma reta, o momento linear conserva-se como vetor: conserva-se separadamente a componente x e a componente y. Escreve uma equação para cada eixo.

### Exemplo resolvido: um choque num cruzamento

Num cruzamento, um carro A de 1000 kg segue para leste a 20 m/s e um carro B de 1500 kg segue para norte a 12 m/s. Chocam e ficam presos. Com que velocidade e em que direção se movem logo depois?

    pₓ = 1000 × 20 = 2,0 × 10⁴ kg·m/s        p_y = 1500 × 12 = 1,8 × 10⁴ kg·m/s
    v = √(pₓ² + p_y²) / (m_A + m_B) = 2,69 × 10⁴ / 2500 = 10,8 m/s
    tg θ = p_y / pₓ = 0,90, logo θ = 42° a norte da direção leste

Verificação: a energia cinética passa de 3,08 × 10⁵ J para 1,45 × 10⁵ J; perde-se 53%, o que é típico de um choque em que os carros ficam presos. Os peritos fazem estas contas ao contrário: a partir da direção e do comprimento das marcas de travagem depois do choque, calculam a velocidade de cada carro antes dele.

## Centro de massa

O centro de massa de um sistema é o ponto que se move como se toda a massa estivesse lá concentrada e todas as forças exteriores atuassem nele. Para corpos pontuais sobre um eixo:

    x_cm = (m₁·x₁ + m₂·x₂ + ...) / (m₁ + m₂ + ...)

e o mesmo para y. O momento linear total é p = M·v_cm, em que M é a massa total. Por isso, se o sistema for isolado, o centro de massa move-se com velocidade constante, aconteça o que acontecer lá dentro. Quando um foguete de fogo de artifício rebenta no ar, os fragmentos espalham-se, mas o seu centro de massa continua a mesma parábola, até o primeiro fragmento bater no chão. No exemplo do barco, o centro de massa do pescador e do barco fica onde estava.

### Exemplo resolvido: o centro de massa da Terra e da Lua

A massa da Terra é 5,97 × 10²⁴ kg, a da Lua é 7,35 × 10²² kg e a distância média entre os centros é 3,84 × 10⁸ m. Onde fica o centro de massa do sistema? Põe a origem no centro da Terra.

    x_cm = (5,97 × 10²⁴ × 0 + 7,35 × 10²² × 3,84 × 10⁸) / (5,97 × 10²⁴ + 7,35 × 10²²) = 4,67 × 10⁶ m

Verificação: são 4670 km, menos do que o raio da Terra (6371 km). O centro de massa fica dentro da Terra, cerca de 1700 km abaixo da superfície, e é à volta dele que a Terra e a Lua rodam ao longo do mês.

## Resumo das fórmulas

| Fórmula | Significado | Unidades |
|---|---|---|
| p = m·v | momento linear | kg·m/s |
| ΣF = Δp / Δt | segunda lei com o momento linear | N |
| I = F·Δt | impulso de uma força (média) | N·s |
| I = Δp | teorema do impulso | kg·m/s |
| m₁·v₁ + m₂·v₂ = constante | conservação do momento linear (sistema isolado) | kg·m/s |
| v = (m₁·v₁ + m₂·v₂) / (m₁ + m₂) | colisão perfeitamente inelástica | m/s |
| v₁' = (m₁ − m₂)·v₁ / (m₁ + m₂) | colisão elástica, corpo 2 parado | m/s |
| v₂' = 2·m₁·v₁ / (m₁ + m₂) | colisão elástica, corpo 2 parado | m/s |
| e = (v₂' − v₁') / (v₁ − v₂) | coeficiente de restituição | sem unidades |
| x_cm = Σ(m·x) / Σm | posição do centro de massa | m |

## Erros comuns

| Erro | Porque acontece | Como evitar |
|---|---|---|
| esquecer o sinal da velocidade num ressalto | o módulo é parecido antes e depois | escolhe um sentido positivo: num ressalto Δp é a soma dos módulos |
| conservar a energia cinética em todas as colisões | parece tão geral como o momento | só nas elásticas; o momento conserva-se em todas |
| somar os momentos como números a duas dimensões | esquecer que p é um vetor | conserva pₓ e p_y em separado |
| achar que o airbag diminui o impulso | o choque «parece» mais suave | o impulso é o mesmo; o airbag aumenta o tempo e reduz a força |
| achar que um foguete precisa de ar para se apoiar | intuição do andar e do nadar | o foguete empurra os gases que expele, e eles empurram-no a ele |
| pensar que o centro de massa está sempre dentro do corpo | é verdade em corpos maciços | num anel ou num bumerangue fica fora do material |

## Experiência

Mede o coeficiente de restituição de várias bolas (de ténis, de pingue-pongue, de borracha). Cola uma fita métrica na vertical, junto a uma parede, larga cada bola de 1,00 m e filma em câmara lenta com o telemóvel. No vídeo, lê a altura h' do primeiro ressalto e calcula e = √(h'/h). Uma bola que sobe a 0,64 m tem e = 0,80; a fração de energia cinética que fica depois do choque é e² = 0,64. Repete em superfícies diferentes (mosaico, madeira, tapete) e vê como e muda.

Outra experiência: numa mesa lisa, põe uma moeda parada e lança contra ela, de frente, outra moeda igual. A moeda que vinha fica quase parada e a outra segue com quase toda a velocidade: é o caso das massas iguais numa colisão quase elástica.

Na simulação PhET «Laboratório de Colisões» podes escolher as massas, as velocidades e a elasticidade, a uma e a duas dimensões, e ver os vetores do momento linear e a posição do centro de massa.

## Exercícios

**PRATICAR:** exercícios 17 a 20 do módulo 14 (bola de ténis contra uma parede, capacete de ciclista, carrinhos numa calha e bilhar a duas dimensões). As soluções estão no módulo 16.

## Fontes e leituras

- OpenStax, University Physics, volume 1, capítulo 9 (momento linear e colisões): https://openstax.org/books/university-physics-volume-1/pages/9-introduction
- HyperPhysics, momento linear: http://hyperphysics.phy-astr.gsu.edu/hbase/mom.html
- HyperPhysics, impulso de uma força: http://hyperphysics.phy-astr.gsu.edu/hbase/impulse.html
- HyperPhysics, colisões elásticas e inelásticas: http://hyperphysics.phy-astr.gsu.edu/hbase/elacol.html
- HyperPhysics, colisões inelásticas: http://hyperphysics.phy-astr.gsu.edu/hbase/inecol.html
- HyperPhysics, centro de massa: http://hyperphysics.phy-astr.gsu.edu/hbase/cm.html
- HyperPhysics, propulsão de um foguete: http://hyperphysics.phy-astr.gsu.edu/hbase/rocket.html
- NASA, ficha da Lua (massas da Terra e da Lua e distância média): https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html
- Simulação PhET «Laboratório de Colisões»: https://phet.colorado.edu/pt/simulations/collision-lab
