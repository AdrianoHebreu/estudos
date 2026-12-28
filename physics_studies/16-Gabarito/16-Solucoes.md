# 16 Soluções e critérios

Soluções dos 56 exercícios do módulo 14, pela mesma ordem e com a mesma numeração. Todas as contas foram conferidas com Python. Há muitas vezes mais de um caminho certo: compara o raciocínio e o resultado, não as palavras. Os critérios no fim de cada solução dizem o que tem de estar certo.

## Módulo 00 · Introdução: grandezas, unidades e vetores

### Exercício 1

(a) 1 km/h = 1000 m / 3600 s, por isso divide-se por 3,6: 120 / 3,6 = 33,3 m/s. (b) 1 L = 1 dm³ = 10⁻³ m³, logo 2,5 L = 2,5 × 10⁻³ m³. (c) 1 mg = 10⁻⁶ kg, logo 750 mg = 7,5 × 10⁻⁴ kg. (d) 1 g/cm³ = 10⁻³ kg / 10⁻⁶ m³ = 10³ kg/m³, logo 1,2 g/cm³ = 1,2 × 10³ kg/m³.

**Resultados:** **33,3 m/s; 2,5 × 10⁻³ m³; 7,5 × 10⁻⁴ kg; 1,2 × 10³ kg/m³**

**Critérios:** os quatro fatores de conversão certos; a massa em quilogramas e não em gramas (o quilograma é a unidade SI de massa).

### Exercício 2

(a) A área é um produto: 12,3 × 4,5 = 55,35 cm², e o dado menos preciso (4,5) tem 2 algarismos significativos, por isso **A = 55 cm²**. O perímetro é uma soma: 2 × (12,3 + 4,5) = 33,6 cm, e na soma conta o número de casas decimais (uma, nos dois dados), por isso **P = 33,6 cm**. As regras são diferentes para produtos e para somas.

(b) 1,496 × 10¹¹ m = 1,496 × 10⁸ km. O tempo é t = d / c = 1,496 × 10¹¹ / 3,00 × 10⁸ = 499 s, ou seja, 499 / 60 = 8,3 min.

**Resultado:** **t = 499 s ≈ 8,3 min**

**Critérios:** a regra certa para o produto e para a soma; o tempo com 3 algarismos significativos em segundos.

### Exercício 3

As dimensões: T é uma força, [M·L/T²]; μ é massa por comprimento, [M/L]. Então:

    T/μ = (M·L/T²) / (M/L) = L²/T²   →  √(T/μ) tem dimensão L/T (velocidade)
    T/μ = L²/T²                       →  não é uma velocidade
    T·μ = M²/T²                       →  √(T·μ) tem dimensão M/T, não é uma velocidade

Só a fórmula (a) pode estar certa. Com μ = 5,0 g/m = 5,0 × 10⁻³ kg/m:

    v = √(80 / 5,0 × 10⁻³) = √16 000 = 126 m/s

**Resultado:** **v ≈ 1,3 × 10² m/s**

A análise dimensional não deteta constantes sem dimensões: uma fórmula v = 2·√(T/μ) teria as mesmas dimensões e estaria errada. Neste caso a fórmula (a) é a correta, como vais ver no módulo 06.

**Critérios:** as três dimensões certas; μ convertido para kg/m antes de substituir; a limitação da análise dimensional explicada.

### Exercício 4

(a) Componentes (x para leste, y para norte):

    d₁ = (300·cos 30°, 300·sen 30°) = (259,8 m; 150,0 m)
    d₂ = (0; 200 m)
    d₃ = (−150 m; 0)

(b) Soma das componentes: Rₓ = 259,8 + 0 − 150 = 109,8 m e R_y = 150,0 + 200 + 0 = 350,0 m.

    R = √(109,8² + 350,0²) = 367 m
    tg θ = 350,0 / 109,8, logo θ = 72,6° a norte de leste

(c) A distância percorrida é 300 + 200 + 150 = 650 m, quase o dobro do deslocamento (367 m), porque o caminho não foi em linha reta.

(d) Pelas componentes: d₁·d₂ = 259,8 × 0 + 150,0 × 200 = 3,00 × 10⁴ m². Pelo ângulo: d₁ faz 30° com o eixo x e d₂ faz 90°, por isso o ângulo entre eles é 60° e d₁·d₂·cos 60° = 300 × 200 × 0,5 = 3,00 × 10⁴ m². As duas formas dão o mesmo.

**Resultado:** **R = 367 m a 72,6° a norte de leste; d₁·d₂ = 3,00 × 10⁴ m²**

**Critérios:** o sinal negativo da componente de d₃; o ângulo final medido a partir do eixo certo; o ângulo de 60° entre d₁ e d₂.

## Módulo 01 · Cinemática

### Exercício 5

(a) t = distância / rapidez em cada troço:

    t₁ = 6,0 km / 18 km/h = 0,333 h = 20 min
    t₂ = 2,0 km / 8,0 km/h = 0,250 h = 15 min

(b) A rapidez média é a distância total a dividir pelo tempo total:

    rapidez média = 8,0 km / 0,583 h = 13,7 km/h = 13,7 / 3,6 = 3,8 m/s

(c) A média simples, (18 + 8,0) / 2 = 13 km/h, só estaria certa se os dois troços durassem o mesmo tempo. Não duram: passas 20 min no troço rápido e 15 min no lento. A rapidez média pesa cada rapidez pelo tempo em que a mantiveste: (18 × 20 + 8,0 × 15) / 35 = 13,7 km/h.

(d) Se voltas ao ponto de partida, o deslocamento total é zero, por isso a velocidade média é zero, embora a rapidez média não o seja.

**Resultados:** **20 min e 15 min; rapidez média = 13,7 km/h = 3,8 m/s; velocidade média da ida e volta = 0**

**Critérios:** a distância total dividida pelo tempo total (e não a média das rapidezes); a distinção entre velocidade média (deslocamento) e rapidez média (distância).

### Exercício 6

(a) Na primeira fase: v = v₀ + a·t = 0 + 2,0 × 6,0 = 12 m/s = 12 × 3,6 = 43 km/h.

(b) O gráfico v(t) é um trapézio: sobe de 0 a 12 m/s entre t = 0 e t = 6,0 s, fica em 12 m/s até t = 16 s e desce até zero em t = 19 s. As áreas:

    fase 1 (triângulo): ½ × 6,0 × 12 = 36 m
    fase 2 (retângulo): 10 × 12 = 120 m
    fase 3 (triângulo): ½ × 3,0 × 12 = 18 m
    total: 36 + 120 + 18 = 174 m

(c) a = Δv / Δt = (0 − 12) / 3,0 = −4,0 m/s² (sentido contrário ao movimento).

(d) vₘ = Δx / Δt = 174 / 19 = 9,2 m/s.

(e) x = ½·a·t² = ½ × 2,0 × 6,0² = 36 m, o mesmo que a área do primeiro triângulo.

**Resultados:** **vmáx = 12 m/s = 43 km/h; 36 m, 120 m e 18 m, total 174 m; a = −4,0 m/s²; vₘ = 9,2 m/s**

**Critérios:** o gráfico v(t) com as três fases e os instantes certos; as áreas como deslocamentos; o sinal negativo da aceleração de travagem.

### Exercício 7

Eixo y vertical, positivo para cima, com a origem na rua: y₀ = 25 m, v₀ = 12 m/s, a = −9,8 m/s².

(a) No ponto mais alto v = 0:

    t = v₀ / g = 12 / 9,8 = 1,22 s
    subida: v₀² / (2g) = 12² / (2 × 9,8) = 7,3 m, logo y máx = 25 + 7,3 = 32 m

(b) No ponto mais alto a velocidade é zero, mas a aceleração continua a ser 9,8 m/s², dirigida para baixo.

(c) A pedra chega à rua quando y = 0:

    0 = 25 + 12·t − 4,9·t²   →   4,9·t² − 12·t − 25 = 0
    t = (12 + √(12² + 4 × 4,9 × 25)) / (2 × 4,9) = (12 + 25,2) / 9,8 = 3,8 s

(A outra raiz é negativa e não tem significado físico.)

(d) Primeira maneira: v = v₀ − g·t = 12 − 9,8 × 3,79 = −25 m/s (o sinal indica que desce). Segunda maneira, sem o tempo: v² = v₀² + 2·a·Δy = 12² + 2 × 9,8 × 25 = 634, logo a rapidez é √634 = 25 m/s.

**Resultados:** **1,2 s e 32 m acima da rua; v = 0 e a = 9,8 m/s² para baixo; t = 3,8 s; v = 25 m/s, para baixo**

**Critérios:** o eixo e os sinais escolhidos de forma coerente; a equação do segundo grau resolvida e a raiz negativa rejeitada; a aceleração no ponto mais alto diferente de zero.

### Exercício 8

Eixo x horizontal e eixo y vertical para cima, com a origem ao nível do mar, na base da falésia: y₀ = 40 m.

(a) vₓ = 15 × cos 30° = 13,0 m/s; v₀y = 15 × sen 30° = 7,5 m/s.

(b) Subida acima do ponto de lançamento: 7,5² / (2 × 9,8) = 2,9 m, logo H = 40 + 2,9 = 42,9 m acima do mar.

(c) A pedra chega ao mar quando y = 0:

    0 = 40 + 7,5·t − 4,9·t²   →   t = (7,5 + √(7,5² + 4 × 4,9 × 40)) / 9,8 = (7,5 + 29,0) / 9,8 = 3,72 s

(d) x = vₓ·t = 13,0 × 3,72 = 48 m.

(e) A componente horizontal não muda: vₓ = 13,0 m/s. A vertical é v_y = 7,5 − 9,8 × 3,72 = −29,0 m/s. Então:

    v = √(13,0² + 29,0²) = 31,8 m/s
    tg α = 29,0 / 13,0, logo α = 66° abaixo da horizontal

Confirmação pela energia (módulo 03): v = √(v₀² + 2·g·h) = √(15² + 2 × 9,8 × 40) = 31,8 m/s.

(f) Lançamento horizontal: v₀y = 0, por isso t = √(2 × 40 / 9,8) = 2,86 s e x = 15 × 2,86 = 43 m. O lançamento a 30° fica mais tempo no ar (3,72 s contra 2,86 s) e vai mais longe (48 m contra 43 m), embora a componente horizontal seja menor. A fórmula R = v₀²·sen(2θ)/g só vale quando a pedra cai à mesma altura de onde partiu, e aqui cai 40 m mais abaixo.

**Resultados:** **13,0 m/s e 7,5 m/s; H = 42,9 m; t = 3,72 s; x = 48 m; v = 31,8 m/s a 66° abaixo da horizontal; horizontal: 2,86 s e 43 m**

**Critérios:** os movimentos horizontal e vertical tratados separadamente; a equação do segundo grau para o tempo de voo; a velocidade final calculada pelas componentes; a justificação de que a fórmula do alcance não se aplica.

## Módulo 02 · Dinâmica: leis de Newton

### Exercício 9

(a) No diagrama há quatro forças: o peso (para baixo), a normal (para cima), a força com que empurras (para a frente) e a resistência (para trás). P = m·g = 25 × 9,8 = 245 N. Na vertical não há aceleração, por isso N = P = 245 N.

(b) Na horizontal: ΣF = 40 − 15 = 25 N, logo a = ΣF / m = 25 / 25 = 1,0 m/s².

(c) v = v₀ + a·t = 0 + 1,0 × 3,0 = 3,0 m/s.

(d) Com velocidade constante, a = 0 e a força resultante é nula: tens de empurrar com 15 N, o mesmo que a resistência.

(e) A massa não muda: 25 kg. O peso é P = 25 × 1,62 = 41 N, cerca de um sexto do peso na Terra.

**Resultados:** **P = N = 245 N; a = 1,0 m/s²; v = 3,0 m/s; 15 N; na Lua 25 kg e 41 N**

**Critérios:** a força resultante (e não só a força aplicada) na segunda lei; a distinção entre massa e peso; a primeira lei na alínea (d).

### Exercício 10

Eixo vertical positivo para cima. Sobre a pessoa atuam o peso (para baixo) e a normal (para cima): N − m·g = m·a, logo N = m·(g + a).

(a) a = 0: N = 70 × 9,8 = 686 N; leitura 686 / 9,8 = 70 kg.

(b) a = +1,2 m/s²: N = 70 × (9,8 + 1,2) = 770 N; leitura 770 / 9,8 = 78,6 kg.

(c) A subir mas a travar, a aceleração aponta para baixo: a = −1,2 m/s². N = 70 × (9,8 − 1,2) = 602 N; leitura 602 / 9,8 = 61,4 kg.

(d) Em queda livre, a = −9,8 m/s²: N = 70 × 0 = 0; leitura 0 kg. A pessoa e a balança caem juntas e não se empurram (imponderabilidade).

(e) A pessoa sente-se mais pesada quando a aceleração aponta para cima: ao arrancar para cima ou ao travar quando desce. O que se sente é a normal, e não o peso, que é sempre 686 N.

**Resultados:** **686 N e 70 kg; 770 N e 78,6 kg; 602 N e 61,4 kg; 0 N e 0 kg**

**Critérios:** a segunda lei escrita com o sinal certo da aceleração; a ideia de que o peso não muda e a balança mede a normal; o caso da alínea (c) (a subir, aceleração para baixo).

### Exercício 11

Eixo x ao longo da rampa, eixo y perpendicular. N = m·g·cos θ.

(a) A 20°: tg 20° = 0,36, menor do que μs = 0,45, por isso a caixa fica parada. O atrito estático equilibra a componente do peso ao longo da rampa:

    fs = m·g·sen 20° = 12 × 9,8 × 0,342 = 40 N
    fs,máx = μs·m·g·cos 20° = 0,45 × 12 × 9,8 × 0,940 = 50 N

O atrito que atua (40 N) é menor do que o máximo (50 N): há folga.

(b) A caixa começa a deslizar quando tg θ = μs: θ = arctg 0,45 = 24°.

(c) A subir com velocidade constante, a resultante é nula. O atrito, agora cinético, aponta para baixo da rampa, tal como a componente do peso:

    F = m·g·sen θ + μk·m·g·cos θ = 12 × 9,8 × (0,342 + 0,35 × 0,940) = 40,2 + 38,7 = 79 N

(d) A 30° a caixa desliza (tg 30° = 0,58 > 0,45) e o atrito é cinético:

    a = g·(sen 30° − μk·cos 30°) = 9,8 × (0,500 − 0,35 × 0,866) = 1,9 m/s²

**Resultados:** **fica parada, fs = 40 N contra fs,máx = 50 N; θ = 24°; F = 79 N; a = 1,9 m/s²**

**Critérios:** a normal igual a m·g·cos θ (e não m·g); o atrito estático igual ao necessário e não ao máximo; o sentido do atrito contrário ao movimento em cada caso.

### Exercício 12

(a) Na curva plana, o atrito estático é a força centrípeta: μs·m·g ≥ m·v²/r.

    v_máx = √(μs·g·r) = √(0,60 × 9,8 × 80) = 21,7 m/s = 78 km/h

A 60 km/h (16,7 m/s): f = m·v²/r = 1200 × 16,7² / 80 = 4,2 × 10³ N. O máximo é μs·m·g = 0,60 × 1200 × 9,8 = 7,1 × 10³ N; sobram cerca de 2,9 × 10³ N (o carro usa 59% do atrito disponível).

(b) Sem atrito, atuam só o peso (vertical) e a normal (perpendicular à estrada, inclinada 12° em relação à vertical). A componente horizontal da normal aponta para o centro da curva e é ela a força centrípeta:

    vertical:    N·cos θ = m·g
    horizontal:  N·sen θ = m·v²/r
    dividindo:   tg θ = v² / (g·r)   →   v = √(g·r·tg θ) = √(9,8 × 80 × 0,213) = 12,9 m/s = 46 km/h

(c) À velocidade máxima, o carro tende a escorregar para fora e o atrito aponta para baixo, ao longo da estrada, com o valor máximo μs·N:

    vertical:    N·cos θ − μs·N·sen θ = m·g
    horizontal:  N·sen θ + μs·N·cos θ = m·v²/r
    dividindo:   v² = g·r·(sen θ + μs·cos θ) / (cos θ − μs·sen θ)
    v² = 9,8 × 80 × (0,208 + 0,60 × 0,978) / (0,978 − 0,60 × 0,208) = 730
    v_máx = 27,0 m/s = 97 km/h

A sobrelevação sobe o limite de 78 km/h para 97 km/h.

(d) Em todas as expressões a massa aparece nos dois lados (no peso, na normal e em m·v²/r) e simplifica-se: os resultados dependem só de g, r, θ e μs.

**Resultados:** **78 km/h; 4,2 × 10³ N, com 2,9 × 10³ N de folga; 46 km/h sem atrito; 97 km/h com atrito e sobrelevação**

**Critérios:** a força centrípeta identificada como o atrito (curva plana) e como a componente horizontal da normal (curva inclinada); a decomposição nos eixos vertical e horizontal, e não ao longo do plano; o sentido do atrito à velocidade máxima.

## Módulo 03 · Trabalho e energia

### Exercício 13

(a) Ec = ½·m·v² = ½ × 0,45 × 20² = 90 J.

(b) Pelo teorema da energia cinética, o trabalho do pé é a variação da energia cinética: W = 90 − 0 = 90 J.

(c) W = F·d, logo F = W / d = 90 / 0,15 = 6,0 × 10² N.

(d) O guarda-redes tira à bola os 90 J: W = −F·d = −90 J, logo F = 90 / 0,30 = 3,0 × 10² N. Uma distância de travagem maior dá uma força menor (é por isso que o guarda-redes recua as mãos ao agarrar).

(e) Ec é proporcional a v². Com o dobro da velocidade, a energia fica 2² = 4 vezes maior: 360 J.

**Resultados:** **Ec = 90 J; W = 90 J; F = 6,0 × 10² N; 3,0 × 10² N; quatro vezes (360 J)**

**Critérios:** o teorema da energia cinética aplicado ao pé e ao guarda-redes; o v² na energia cinética.

### Exercício 14

(a) Ep elástica = ½·k·x² = ½ × 500 × 0,080² = 1,6 J.

(b) Sem atrito, toda a energia elástica passa a energia cinética:

    ½·m·v² = 1,6 J   →   v = √(2 × 1,6 / 0,20) = 4,0 m/s

(c) No ponto mais alto a velocidade é zero e toda a energia é potencial gravítica:

    m·g·h = 1,6 J   →   h = 1,6 / (0,20 × 9,8) = 0,82 m

(d) A 0,40 m de altura: ½·m·v² = 1,6 − 0,20 × 9,8 × 0,40 = 1,6 − 0,784 = 0,816 J, logo v = √(2 × 0,816 / 0,20) = 2,9 m/s.

(e) A energia elástica é proporcional a x². Com o dobro da compressão, a energia fica quatro vezes maior (6,4 J), e a altura também: h = 4 × 0,82 m = 3,3 m.

**Resultados:** **1,6 J; 4,0 m/s; h = 0,82 m; 2,9 m/s; 3,3 m**

**Critérios:** a deformação em metros (0,080 m); a conservação da energia mecânica entre as várias posições; o fator 4 da alínea (e).

### Exercício 15

(a) O desnível é h = L·sen θ = 40 × sen 20° = 13,7 m. Ep perdida = m·g·h = 35 × 9,8 × 13,7 = 4,69 × 10³ J.

(b) Ec = ½ × 35 × 9,0² = 1,42 × 10³ J.

(c) Energia dissipada = 4692 − 1418 = 3,3 × 10³ J, ou seja, 70% da energia potencial inicial.

(d) O trabalho do atrito é W = −f·L = −3275 J, logo f = 3275 / 40 = 82 N.

(e) N = m·g·cos 20° = 35 × 9,8 × 0,940 = 322 N, logo μk = f / N = 82 / 322 = 0,25.

(f) Sem atrito: v = √(2·g·h) = √(2 × 9,8 × 13,7) = 16 m/s, quase o dobro do valor real.

**Resultados:** **h = 13,7 m e 4,7 × 10³ J; Ec = 1,4 × 10³ J; 3,3 × 10³ J dissipados (70%); f = 82 N; μk = 0,25; 16 m/s sem atrito**

**Critérios:** a altura calculada com o seno (e não o comprimento da encosta); W_nc = ΔEm; a normal no plano inclinado, m·g·cos θ.

### Exercício 16

(a) Altura: h = 8 × 3,0 = 24 m. Velocidade: v = 24 / 16 = 1,5 m/s.

(b) Massa a subir: 500 + 6 × 75 = 950 kg. Com velocidade constante, o motor faz uma força igual ao peso:

    W = m·g·h = 950 × 9,8 × 24 = 2,23 × 10⁵ J
    P_útil = W / t = 2,23 × 10⁵ / 16 = 1,40 × 10⁴ W = 14 kW

(c) P_elétrica = P_útil / η = 13 965 / 0,70 = 2,0 × 10⁴ W = 20 kW. Energia numa subida: E = 19 950 × 16 = 3,19 × 10⁵ J = 3,19 × 10⁵ / 3,6 × 10⁶ = 0,089 kWh.

(d) Com o contrapeso de 725 kg, quando a cabina sobe o contrapeso desce. O motor só tem de fornecer a diferença de energia potencial, que corresponde à diferença de massas, 950 − 725 = 225 kg:

    W = 225 × 9,8 × 24 = 5,29 × 10⁴ J        P_útil = 5,29 × 10⁴ / 16 = 3,3 × 10³ W
    P_elétrica = 3308 / 0,70 = 4,7 × 10³ W     E = 4725 × 16 = 7,6 × 10⁴ J = 0,021 kWh

(e) A energia potencial que a cabina ganha vem quase toda do contrapeso, que perde energia potencial ao descer; o motor só compensa o desequilíbrio, e o consumo desce para cerca de um quarto. Com a cabina vazia (500 kg), o contrapeso é 225 kg mais pesado: a subir, o sistema tenderia a acelerar sozinho e o motor tem de o travar; é a descer que o motor tem de levantar o excesso do contrapeso. O contrapeso escolhido com metade da carga máxima faz com que o desequilíbrio nunca passe de 225 kg.

**Resultados:** **v = 1,5 m/s; sem contrapeso: W = 2,23 × 10⁵ J, P_útil = 14 kW, P_elétrica = 20 kW, 0,089 kWh; com contrapeso: P_útil = 3,3 kW, P_elétrica = 4,7 kW, 0,021 kWh**

**Critérios:** P = W/t com a velocidade constante; o rendimento aplicado no sentido certo (a potência elétrica é maior do que a útil); a conversão de J para kWh; o contrapeso tratado pela diferença de massas.

## Módulo 04 · Momento linear e colisões

### Exercício 17

(a) Sentido positivo: da bola para a parede. m = 0,058 kg.

    antes: p₀ = 0,058 × 25 = 1,45 kg·m/s
    depois: p = 0,058 × (−20) = −1,16 kg·m/s

(b) Δp = p − p₀ = −1,16 − 1,45 = −2,61 kg·m/s. Em módulo é a soma dos dois valores, porque a velocidade mudou de sentido.

(c) Pelo teorema do impulso: F = Δp / Δt = −2,61 / 0,0050 = −522 N. A força média da parede tem 5,2 × 10² N e aponta para fora da parede.

(d) O peso da bola é 0,058 × 9,8 = 0,57 N. A força da parede é cerca de 900 vezes maior, por isso o peso é desprezável durante o choque.

(e) Pela terceira lei, a bola exerce na parede uma força média com o mesmo módulo, 5,2 × 10² N, dirigida para dentro da parede.

**Resultados:** **p₀ = 1,45 kg·m/s e p = −1,16 kg·m/s; Δp = −2,61 kg·m/s; F = 5,2 × 10² N; cerca de 900 vezes o peso**

**Critérios:** o sinal negativo da velocidade depois do ressalto; o tempo em segundos (5,0 ms = 0,0050 s); a terceira lei na alínea (e).

### Exercício 18

(a) I = Δp = m·(0 − v) = 5,0 × (0 − 6,0) = −30 kg·m/s; em módulo, 30 N·s. O impulso é o mesmo com e sem capacete, porque a cabeça passa sempre de 6,0 m/s a zero.

(b) Força média F = Δp / Δt e aceleração média a = Δv / Δt:

    sem capacete: F = 30 / 0,0015 = 2,0 × 10⁴ N      a = 6,0 / 0,0015 = 4,0 × 10³ m/s² ≈ 410 g
    com capacete: F = 30 / 0,0060 = 5,0 × 10³ N      a = 6,0 / 0,0060 = 1,0 × 10³ m/s² ≈ 100 g

(c) Com desaceleração constante, a distância é d = ½·v·Δt (a área do triângulo debaixo de v(t)):

    sem capacete: d = ½ × 6,0 × 0,0015 = 4,5 × 10⁻³ m = 4,5 mm
    com capacete: d = ½ × 6,0 × 0,0060 = 1,8 × 10⁻² m = 18 mm

Os 18 mm são da ordem da espessura da espuma de um capacete (alguns centímetros): é precisamente essa espuma, ao esmagar-se, que dá à cabeça espaço e tempo para parar.

(d) A energia cinética, ½ × 5,0 × 6,0² = 90 J, é absorvida pela deformação da espuma (e, sem capacete, pelos tecidos da cabeça). Para chegar ao chão a 6,0 m/s, a cabeça teria de cair h = v² / (2g) = 6,0² / (2 × 9,8) = 1,8 m, mais ou menos a altura a que está a cabeça de um ciclista.

**Resultados:** **I = 30 N·s nos dois casos; sem capacete 2,0 × 10⁴ N e cerca de 410 g; com capacete 5,0 × 10³ N e cerca de 100 g; 4,5 mm e 18 mm; 90 J; h = 1,8 m**

**Critérios:** a ideia de que o impulso é o mesmo e o tempo é que muda; os milissegundos convertidos em segundos; a distância calculada pela área de v(t).

### Exercício 19

(a) Colisão perfeitamente inelástica:

    v = mA·vA / (mA + mB) = 0,50 × 2,0 / 0,80 = 1,25 m/s
    Ec antes = ½ × 0,50 × 2,0² = 1,00 J        Ec depois = ½ × 0,80 × 1,25² = 0,625 J

Perde-se 0,375 J, ou seja, 37,5% da energia cinética.

(b) Colisão elástica com B parado:

    vA' = (mA − mB)·vA / (mA + mB) = 0,20 × 2,0 / 0,80 = 0,50 m/s
    vB' = 2·mA·vA / (mA + mB) = 1,00 × 2,0 / 0,80 = 2,5 m/s

Momento: 0,50 × 0,50 + 0,30 × 2,5 = 0,25 + 0,75 = 1,00 kg·m/s, igual ao inicial. Energia: ½ × 0,50 × 0,50² + ½ × 0,30 × 2,5² = 0,0625 + 0,9375 = 1,00 J, igual à inicial.

(c) Pela conservação do momento: 0,50 × 2,0 = 0,50 × 0,80 + 0,30 × vB', logo vB' = (1,00 − 0,40) / 0,30 = 2,0 m/s.

    e = (vB' − vA') / (vA − vB) = (2,0 − 0,80) / (2,0 − 0) = 0,60
    Ec depois = ½ × 0,50 × 0,80² + ½ × 0,30 × 2,0² = 0,16 + 0,60 = 0,76 J

Perdem-se 0,24 J (24%). Como 0 < e < 1, a colisão é inelástica, entre os dois casos anteriores.

(d) v_cm = p total / M = 1,00 / 0,80 = 1,25 m/s. O sistema é isolado na direção da calha, por isso o momento total, e com ele a velocidade do centro de massa, é o mesmo antes e depois, seja qual for o tipo de colisão. Na alínea (a), os carrinhos presos seguem precisamente à velocidade do centro de massa.

**Resultados:** **(a) 1,25 m/s, perde-se 37,5%; (b) vA' = 0,50 m/s e vB' = 2,5 m/s; (c) vB' = 2,0 m/s, e = 0,60, perdem-se 0,24 J; (d) v_cm = 1,25 m/s**

**Critérios:** a conservação do momento em todos os casos e a da energia só no caso elástico; as verificações numéricas da alínea (b); a interpretação de e.

### Exercício 20

(a) Massas iguais (m), por isso a massa simplifica-se. Com a bola branca a sair a 30° acima do eixo x e a outra a 60° abaixo:

    eixo x:  2,0 = v₁·cos 30° + v₂·cos 60°
    eixo y:  0 = v₁·sen 30° − v₂·sen 60°

(b) Da equação do eixo y: v₁ = v₂·sen 60° / sen 30° = 1,732·v₂. Substituindo na do eixo x:

    2,0 = 1,732·v₂ × 0,866 + 0,5·v₂ = 2,0·v₂   →   v₂ = 1,0 m/s e v₁ = 1,73 m/s

(c) Ec antes = ½ × 0,17 × 2,0² = 0,34 J. Ec depois = ½ × 0,17 × (1,73² + 1,0²) = ½ × 0,17 × 4,0 = 0,34 J. A energia cinética conserva-se: a colisão é elástica.

(d) O ângulo entre as velocidades finais é 30° + 60° = 90°. Em geral, com massas iguais e a bola 2 parada, a conservação do momento dá **v₀** = **v₁** + **v₂**, e a conservação da energia dá v₀² = v₁² + v₂². Os três vetores formam um triângulo (**v₀** é a soma de **v₁** com **v₂**) cujos lados verificam o teorema de Pitágoras, por isso é um triângulo retângulo, com o ângulo reto entre **v₁** e **v₂**. Os jogadores de bilhar conhecem bem esta regra: depois de um choque não frontal, as duas bolas saem em ângulo reto.

(e) Antes: v_cm = (m × 2,0 + m × 0) / (2m) = 1,0 m/s, ao longo do eixo x. Depois: componente x = (1,73 × cos 30° + 1,0 × cos 60°) / 2 = (1,5 + 0,5) / 2 = 1,0 m/s; componente y = (1,73 × sen 30° − 1,0 × sen 60°) / 2 = 0. O centro de massa continua a 1,0 m/s ao longo do eixo x.

**Resultados:** **v₁ = 1,73 m/s e v₂ = 1,0 m/s; colisão elástica (0,34 J antes e depois); ângulo de 90°; v_cm = 1,0 m/s ao longo de x, antes e depois**

**Critérios:** uma equação de conservação para cada eixo, com os sinais certos na componente y; a verificação da energia; o argumento do triângulo retângulo na alínea (d).

## Módulo 05 · Rotação, equilíbrio e gravitação

### Exercício 21

(a) f = 1200 / 60 = 20 Hz e ω = 2π·f = 2π × 20 = 126 rad/s.

(b) A velocidade de um ponto da parede é v = r·ω = 0,25 × 125,7 = 31,4 m/s (cerca de 113 km/h). A aceleração centrípeta é:

    a_c = r·ω² = 0,25 × 125,7² = 3,95 × 10³ m/s²
    a_c / g = 3950 / 9,8 ≈ 403

A parede do tambor empurra a roupa com uma força cerca de 400 vezes o peso dela. A água passa pelos furos do tambor, a roupa não: é assim que a centrifugação a seca.

(c) Com α constante, de ω₀ = 125,7 rad/s até 0 em 10 s:

    α = (0 − 125,7) / 10 = −12,6 rad/s²
    Δθ = (ω₀ + ω)/2 · t = 125,7 / 2 × 10 = 628 rad
    número de voltas = 628 / (2π) = 100 voltas

**Resultados:** **f = 20 Hz; ω = 126 rad/s; v = 31,4 m/s; a_c ≈ 3,95 × 10³ m/s² ≈ 400·g; α = −12,6 rad/s²; 100 voltas**

**Critérios:** a conversão de rpm para rad/s; a aceleração centrípeta com ω em rad/s; o sinal negativo da aceleração angular; o ângulo convertido em voltas.

### Exercício 22

(a) Na barra atuam: o peso da barra (39,2 N, no meio, a 0,60 m da parede), o peso da tabuleta (98 N, a 0,90 m), a tensão **T** do cabo na ponta (a 1,2 m, a fazer 30° com a barra, para cima e para a parede) e a força **H** da dobradiça.

(b) Binários em relação à dobradiça (a força **H** não faz binário). Só a componente vertical da tensão, T·sen 30°, tem braço:

    T·sen 30° × 1,2 = 4,0 × 9,8 × 0,60 + 10 × 9,8 × 0,90
    T × 0,60 = 23,5 + 88,2 = 111,7 N·m
    T = 186 N

(c) Equilíbrio das forças:

    horizontal:  Hₓ = T·cos 30° = 186,2 × 0,866 = 161 N (para fora da parede)
    vertical:    H_y = (4,0 + 10) × 9,8 − T·sen 30° = 137,2 − 93,1 = 44 N (para cima)
    módulo:      H = √(161² + 44²) = 167 N

(d) Com a tabuleta na ponta, o seu braço passa de 0,90 m a 1,2 m e o binário que o cabo tem de equilibrar aumenta:

    T × 0,60 = 23,5 + 10 × 9,8 × 1,2 = 141,1 N·m,  logo  T = 235 N

**Resultados:** **T = 186 N; H = 167 N (Hₓ = 161 N, H_y = 44 N); com a tabuleta na ponta, T = 235 N**

**Critérios:** os binários calculados em relação à dobradiça; só a componente perpendicular da tensão no binário; o sentido certo das componentes da força da dobradiça.

### Exercício 23

(a) Disco: I_d = ½·M·R² = ½ × 200 × 1,5² = 225 kg·m². Criança na borda: I_c = m·R² = 30 × 1,5² = 67,5 kg·m².

(b) Durante o salto, as forças entre a criança e o disco são interiores ao sistema, e o eixo não faz binário. A criança corria na direção do centro, por isso o seu momento angular em relação ao eixo era nulo. O momento angular total conserva-se:

    I_d·f₁ = (I_d + I_c)·f₂
    f₂ = 225 × 0,25 / (225 + 67,5) = 0,192 voltas por segundo (11,5 rpm)

(c) Ec = ½·I·ω², com ω = 2π·f:

    antes:   Ec₁ = ½ × 225 × (2π × 0,25)² = 278 J
    depois:  Ec₂ = ½ × 292,5 × (2π × 0,192)² = 214 J

A energia cinética não se conserva: perdem-se 64 J (23%), que passam a energia térmica e a deformação quando a criança se agarra ao disco. É uma «colisão» perfeitamente inelástica em rotação, como as do módulo 04.

(d) No centro, a criança está a r = 0 e o seu momento de inércia é nulo. O momento de inércia volta a 225 kg·m² e o momento angular é o mesmo, por isso a frequência volta a **0,25 voltas por segundo**.

**Resultados:** **I_d = 225 kg·m²; I_c = 67,5 kg·m²; f₂ = 0,192 voltas/s; Ec passa de 278 J a 214 J; no centro, 0,25 voltas/s**

**Critérios:** o momento angular inicial da criança nulo e justificado; a conservação do momento angular e não da energia; a interpretação da energia perdida.

### Exercício 24

(a) r = R + h = 6,37 × 10⁶ + 7,0 × 10⁵ = 7,07 × 10⁶ m e G·M = 3,98 × 10¹⁴ m³/s².

    v = √(G·M / r) = √(3,98 × 10¹⁴ / 7,07 × 10⁶) = 7,50 × 10³ m/s
    T = 2π·r / v = 2π × 7,07 × 10⁶ / 7505 = 5,92 × 10³ s ≈ 98,7 min

(b) A energia no chão (parado, ignorando a rotação da Terra) é só potencial; em órbita é E = −G·M·m/(2r):

    E_chão = −G·M·m / R = −3,98 × 10¹⁴ × 1000 / 6,37 × 10⁶ = −6,25 × 10¹⁰ J
    E_órbita = −G·M·m / (2r) = −2,82 × 10¹⁰ J
    ΔE = −2,82 × 10¹⁰ − (−6,25 × 10¹⁰) = 3,44 × 10¹⁰ J

Desta energia, 2,82 × 10¹⁰ J são energia cinética em órbita e ΔEp = G·M·m·(1/R − 1/r) = 6,19 × 10⁹ J é energia potencial. O valor de m·g·h = 1000 × 9,8 × 7,0 × 10⁵ = 6,86 × 10⁹ J é 11% maior, porque supõe g constante e a 700 km g já é menor do que à superfície. A maior parte da energia vai para a velocidade, não para a altura.

(c) Pela terceira lei de Kepler, r³ é proporcional a T²:

    r_geo = r·(T_geo / T)^(2/3) = 7,07 × 10⁶ × (86 164 / 5919)^(2/3) = 4,22 × 10⁷ m

ou seja, cerca de 35 800 km de altitude, como no exemplo resolvido da aula.

(d) A partir da órbita, v_esc = √(2·G·M / r) = √(2 × 3,98 × 10¹⁴ / 7,07 × 10⁶) = 1,06 × 10⁴ m/s. A razão v_esc / v = √(2·G·M/r) / √(G·M/r) = √2 = 1,41, por isso o satélite precisaria de mais 3,1 km/s para escapar.

**Resultados:** **v = 7,50 km/s; T ≈ 98,7 min; ΔE = 3,44 × 10¹⁰ J; r_geo = 4,22 × 10⁷ m; v_esc = 10,6 km/s = √2 × v**

**Critérios:** a distância ao centro (R + h) e não a altitude; o sinal das energias potenciais; a explicação da diferença em relação a m·g·h; a terceira lei usada como razão.

## Módulo 06 · Oscilações e ondas

### Exercício 25

(a) De T = 2π·√(L/g), tira-se L = g·T² / (4π²):

    L = 9,8 × 2,00² / (4π²) = 0,993 m

(b) Na Lua, com o mesmo comprimento:

    T = 2π·√(0,993 / 1,62) = 4,92 s

ou seja, √(9,8 / 1,62) = 2,46 vezes mais lento: um relógio de pêndulo atrasar-se-ia muito.

(c) De T = 2π·√(m/k), tira-se k = 4π²·m / T²:

    k = 4π² × 0,25 / 0,50² = 39,5 N/m
    f = 1 / T = 2,0 Hz

(d) O período é proporcional a √m: com uma massa 4 vezes maior, o período duplica, T = 2 × 0,50 = 1,0 s. Confirmação: 2π·√(1,0 / 39,5) = 1,00 s.

**Resultados:** **L = 0,993 m; T na Lua = 4,92 s; k = 39,5 N/m e f = 2,0 Hz; com 1,0 kg, T = 1,0 s**

**Critérios:** a fórmula do pêndulo resolvida em ordem a L; o mesmo comprimento usado na Lua; o raciocínio de proporcionalidade com √m na alínea (d).

### Exercício 26

(a) Na fundamental, λ₁ = 2L, por isso:

    v = 2·L·f₁ = 2 × 0,648 × 330 = 428 m/s
    T = μ·v² = 0,40 × 10⁻³ × 427,7² = 73 N

(cerca do peso de 7,5 kg, uma tensão plausível para uma corda fina de aço).

(b) Na corda, λ₁ = 2L = 1,30 m. No ar, λ = v_som / f = 343 / 330 = 1,04 m. A frequência é a mesma (a corda faz vibrar o ar ao mesmo ritmo), mas as velocidades são diferentes (428 m/s na corda, 343 m/s no ar), e λ = v/f.

(c) f₂ = 2 × 330 = 660 Hz e f₃ = 3 × 330 = 990 Hz.

(d) A tensão e μ não mudam, por isso v também não. Para f = 440 Hz:

    L' = v / (2·f) = 427,7 / (2 × 440) = 0,486 m

A parte que vibra vai do dedo (no traste) até à ponte, por isso carregas a 0,648 − 0,486 = 0,162 m da pestana, ou seja, a cerca de 16 cm.

**Resultados:** **v = 428 m/s; T = 73 N; λ na corda = 1,30 m e no ar = 1,04 m; 660 Hz e 990 Hz; carregar a 16 cm da pestana**

**Critérios:** μ convertido para kg/m; a distinção entre o comprimento de onda na corda e no ar; a velocidade mantida constante na alínea (d).

### Exercício 27

(a) I = P / (4π·r²) e β = 10·log₁₀(I / 10⁻¹²):

    r = 10 m:   I = 2,0 / (4π × 10²) = 1,6 × 10⁻³ W/m²,  β = 92 dB
    r = 100 m:  I = 2,0 / (4π × 100²) = 1,6 × 10⁻⁵ W/m², β = 72 dB

Dez vezes a distância dá uma intensidade 100 vezes menor e menos 20 dB.

(b) Mais 10 dB corresponde a uma intensidade 10 vezes maior: são precisas 10 sirenes iguais.

(c) v_f = 72 / 3,6 = 20 m/s e o observador está parado:

    aproximação:  f' = 900 × 343 / (343 − 20) = 956 Hz
    afastamento:  f' = 900 × 343 / (343 + 20) = 850 Hz

(d) A 35 °C, v = 331 × √(308 / 273) = 352 m/s, e na aproximação f' = 900 × 352 / (352 − 20) = 954 Hz. A diferença em relação aos 956 Hz é de cerca de 1,4 Hz (0,15%), muito menor do que a descida de 105 Hz quando o carro passa: na prática não se nota.

**Resultados:** **92 dB a 10 m e 72 dB a 100 m; 10 sirenes; 956 Hz a aproximar-se e 850 Hz a afastar-se; a 35 °C, 954 Hz**

**Critérios:** a área da esfera 4π·r²; o logaritmo de base 10 no nível sonoro; os sinais certos na fórmula de Doppler; a comparação da ordem de grandeza na alínea (d).

### Exercício 28

(a) Num tubo fechado numa ponta, as ressonâncias ocorrem para L = λ/4, 3λ/4, 5λ/4, ... Duas ressonâncias seguidas diferem de λ/2, porque a superfície da água tem de ficar sempre num nodo e os nodos estão separados de meio comprimento de onda:

    λ/2 = 50,0 − 16,5 = 33,5 cm,  logo  λ = 67,0 cm = 0,670 m

(b) v = λ·f = 0,670 × 512 = 343 m/s.

(c) λ/4 = 16,75 cm, e a primeira ressonância foi medida a 16,5 cm: a diferença é 0,25 cm = 2,5 mm. O ventre de deslocamento (o ponto onde o ar oscila mais) não fica exatamente na boca do tubo, mas um pouco acima dela: a coluna que vibra é ligeiramente mais comprida do que o tubo. Usar a diferença entre duas ressonâncias elimina esta correção, e é por isso que o método é bom.

(d) De v = 331·√(T/273), tira-se T = 273 × (v / 331)²:

    T = 273 × (343,0 / 331)² = 293 K, ou seja, cerca de 20 °C

(e) A ressonância seguinte é meio comprimento de onda mais abaixo: 50,0 + 33,5 = 83,5 cm.

**Resultados:** **λ = 0,670 m; v = 343 m/s; correção de extremidade ≈ 2,5 mm; T ≈ 293 K ≈ 20 °C; próxima ressonância a 83,5 cm**

**Critérios:** a diferença entre ressonâncias igual a λ/2 e não a λ/4; a temperatura calculada em kelvin e só depois passada a graus Celsius; a explicação da correção de extremidade.

## Módulo 07 · Fluidos

### Exercício 29

(a) A pressão manométrica é a parte devida à água:

    p_man = ρ·g·h = 1030 × 9,8 × 25 = 2,52 × 10⁵ Pa
    p = p₀ + p_man = 101 325 + 252 350 = 3,54 × 10⁵ Pa
    em atmosferas: 3,54 × 10⁵ / 101 325 = 3,5 atm

(b) Lá dentro, o ar está a p₀; fora, a água está a p₀ + p_man. A força resultante sobre a janela vem só da diferença, a pressão manométrica:

    F = p_man · A = 2,52 × 10⁵ × 80 × 10⁻⁴ = 2,0 × 10³ N

É o peso de 2018 / 9,8 = 206 kg: a caixa tem de ser bem robusta.

(c) p = 3 atm quer dizer p_man = 2 atm = 2 × 101 325 Pa:

    h = 2 × 101 325 / (1030 × 9,8) = 20 m

**Resultados:** **p_man = 2,52 × 10⁵ Pa; p = 3,54 × 10⁵ Pa ≈ 3,5 atm; F = 2,0 × 10³ N (cerca de 206 kg); 3 atm a 20 m**

**Critérios:** a distinção entre pressão absoluta e manométrica; a área em m²; só a diferença de pressões na força sobre a janela.

### Exercício 30

(a) Para um corpo que flutua, V_imerso / V = ρ_corpo / ρ_fluido = 240 / 1030 = 0,233. Ficam debaixo de água 23% do volume, ou seja, 0,233 × 2,0 = 0,47 L.

(b) No limite, a boia fica toda submersa. O peso total (boia mais chumbo) é igual à impulsão total, sobre a boia e sobre o chumbo, com V_pb = m / ρ_pb:

    (ρ_c·V_c + m)·g = ρ_água·(V_c + m/ρ_pb)·g
    m·(1 − ρ_água/ρ_pb) = (ρ_água − ρ_c)·V_c
    m = (1030 − 240) × 2,0 × 10⁻³ / (1 − 1030/11 300) = 1,58 / 0,909 = 1,74 kg

(c) O chumbo tem um volume de 1,738 / 11 300 = 1,54 × 10⁻⁴ m³ (154 cm³). Peso no ar: 1,738 × 9,8 = 17,0 N. Impulsão: 1030 × 1,54 × 10⁻⁴ × 9,8 = 1,6 N. Peso aparente: 17,0 − 1,6 = 15,5 N, cerca de 9% menos.

(d) Ignorando o volume do chumbo, m = (1030 − 240) × 2,0 × 10⁻³ = 1,58 kg, cerca de 9% abaixo do valor certo. O erro é pequeno porque o chumbo é muito mais denso do que a água, mas não é desprezável.

**Resultados:** **23% (0,47 L) imerso; m máx = 1,74 kg; peso aparente 15,5 N contra 17,0 N no ar; 1,58 kg ignorando o volume do chumbo**

**Critérios:** a massa volúmica do fluido na impulsão; a impulsão sobre o chumbo incluída na alínea (b); a comparação final com o erro relativo.

### Exercício 31

(a) A razão das áreas é (30 / 5,0)² = 36. A força no êmbolo grande é o peso do carro e da plataforma, F₂ = 1500 × 9,8 = 14 700 N:

    F₁ = F₂ · A₁ / A₂ = 14 700 / 36 = 408 N

(b) p = F₂ / A₂ = 14 700 / (π × 0,15²) = 2,08 × 10⁵ Pa = 2,1 bar. (O mesmo valor sai de F₁ / A₁.)

(c) O volume de óleo é o mesmo dos dois lados:

    V = A₂ · d₂ = π × 0,15² × 1,8 = 0,127 m³ = 127 L
    d₁ = d₂ · A₂ / A₁ = 1,8 × 36 = 64,8 m

É por isso que a bomba trabalha em muitos cursos curtos (ou é elétrica e trabalha continuamente).

(d) No êmbolo pequeno: W₁ = F₁·d₁ = 408,3 × 64,8 = 2,65 × 10⁴ J. Sobre o carro e a plataforma: W₂ = F₂·d₂ = 14 700 × 1,8 = 2,65 × 10⁴ J. São iguais (sem atrito): a prensa multiplica a força, não a energia. Os 26,5 kJ são a energia potencial ganha, m·g·h = 1500 × 9,8 × 1,8.

**Resultados:** **F₁ = 408 N; p = 2,08 × 10⁵ Pa ≈ 2,1 bar; d₁ = 64,8 m e 127 L de óleo; W₁ = W₂ = 2,65 × 10⁴ J**

**Critérios:** a razão das áreas pelo quadrado dos diâmetros; o volume de óleo conservado; a conclusão sobre a energia.

### Exercício 32

(a) A₁ = π × 0,0125² = 4,91 × 10⁻⁴ m², e Q = A₁·v₁ = 4,91 × 10⁻⁴ × 1,5 = 7,4 × 10⁻⁴ m³/s = 0,74 L/s ≈ 44 L/min.

(b) O diâmetro passa a metade, por isso a área fica 4 vezes menor: v₂ = 1,5 × 4 = 6,0 m/s.

(c) Bernoulli entre a rua (h = 0) e o andar (h = 12 m), com pressões manométricas (a pressão atmosférica soma-se dos dois lados e cancela):

    p₂ = p₁ + ½·ρ·(v₁² − v₂²) − ρ·g·h
    p₂ = 3,0 × 10⁵ + ½ × 1000 × (1,5² − 6,0²) − 1000 × 9,8 × 12
    p₂ = 300 000 − 16 875 − 117 600 = 1,66 × 10⁵ Pa ≈ 1,7 bar

A subida de 12 m tira 1,18 bar e o aumento de velocidade tira 0,17 bar: a altura pesa sete vezes mais.

(d) Sem caudal (v = 0), toda a pressão serve para elevar a água: h = p₁ / (ρ·g) = 3,0 × 10⁵ / 9800 = 30,6 m, cerca de 10 andares. Com este caudal e o cano fino, a pressão chega a zero quando ρ·g·h = p₁ + ½·ρ·(v₁² − v₂²) = 283 125 Pa, ou seja, h = 28,9 m. Num prédio alto, é preciso um grupo de bombagem para os andares de cima.

**Resultados:** **Q = 0,74 L/s ≈ 44 L/min; v₂ = 6,0 m/s; p₂ ≈ 1,66 × 10⁵ Pa ≈ 1,7 bar; 30,6 m sem caudal e 28,9 m com caudal**

**Critérios:** a continuidade com áreas (fator 4 e não 2); as três parcelas da equação de Bernoulli com os sinais certos; a pressão atmosférica tratada de forma coerente.

## Módulo 08 · Termodinâmica

### Exercício 33

(a) T = θ + 273,15: 37,0 °C = 310,15 K e −18 °C = 255,15 K. A diferença é 310,15 − 255,15 = 55 K, que é também 37 − (−18) = 55 °C: as diferenças são iguais nas duas escalas.

(b) ΔL = α·L₀·ΔT = 12 × 10⁻⁶ × 25 × 40 = 0,012 m = 12 mm. É por isso que os carris tradicionais tinham folgas entre troços.

(c) 150 L de água têm 150 kg:

    Q = m·c·ΔT = 150 × 4186 × 45 = 2,83 × 10⁷ J
    em kWh: 2,83 × 10⁷ / 3,6 × 10⁶ = 7,85 kWh
    t = Q / P = 2,83 × 10⁷ / 1500 = 1,88 × 10⁴ s ≈ 5,2 h

**Resultados:** **310,15 K e 255,15 K (diferença de 55 K = 55 °C); ΔL = 12 mm; Q = 2,83 × 10⁷ J = 7,85 kWh; t ≈ 5,2 h**

**Critérios:** a soma de 273,15; a mesma diferença nas duas escalas; o volume de água convertido em massa; a conversão para kWh.

### Exercício 34

(a) Energia que a limonada cede até 0 °C: 0,30 × 4186 × 25 = 3,14 × 10⁴ J. Energia para fundir o gelo: 0,050 × 334 000 = 1,67 × 10⁴ J. Como a limonada pode ceder mais do que o necessário, todo o gelo derrete e a temperatura final fica acima de 0 °C.

(b) A limonada arrefece de 25 °C até θ; o gelo funde e a água que dele resulta aquece de 0 °C até θ:

    0,30 × 4186 × (25 − θ) = 0,050 × 334 000 + 0,050 × 4186 × θ
    31 395 − 1255,8·θ = 16 700 + 209,3·θ
    θ = 14 695 / 1465,1 = 10,0 °C

Confirmação: a limonada cede 0,30 × 4186 × 15,0 = 1,88 × 10⁴ J e o gelo recebe 1,67 × 10⁴ + 0,050 × 4186 × 10,0 = 1,88 × 10⁴ J.

(c) Agora o gelo tem primeiro de aquecer de −18 °C até 0 °C, o que exige mais 0,050 × 2090 × 18 = 1,88 × 10³ J:

    0,30 × 4186 × (25 − θ) = 1881 + 16 700 + 0,050 × 4186 × θ
    θ = (31 395 − 18 581) / 1465,1 = 8,7 °C

(d) Para acabar exatamente a 0 °C, a energia que a limonada cede até 0 °C funde todo o gelo: m = 31 395 / 334 000 = 0,094 kg = 94 g.

**Resultados:** **todo o gelo derrete; θ = 10,0 °C; com gelo a −18 °C, θ = 8,7 °C; 94 g de gelo para acabar a 0 °C**

**Critérios:** a verificação de que o gelo derrete todo antes de escrever a equação; a água de fusão aquecida até à temperatura final; ΣQ = 0 com os sinais coerentes.

### Exercício 35

(a) V₁ = n·R·T₁ / p = 2,0 × 8,314 × 300 / 1,00 × 10⁵ = 4,99 × 10⁻² m³ ≈ 49,9 L.

(b) A pressão constante, V é proporcional a T: V₂ = V₁ × 450 / 300 = 7,48 × 10⁻² m³ ≈ 74,8 L.

    W = p·ΔV = n·R·ΔT = 2,0 × 8,314 × 150 = 2,49 × 10³ J
    ΔU = (3/2)·n·R·ΔT = 1,5 × 2,0 × 8,314 × 150 = 3,74 × 10³ J
    Q = ΔU + W = 6,24 × 10³ J

Confirmação: Q = n·C_p·ΔT = n·(5/2)·R·ΔT = 6,24 × 10³ J.

(c) W / Q = 2494 / 6236 = 0,40: 40% do calor sai como trabalho e 60% fica como energia interna.

(d) v_rms = √(3·R·T / M), com M = 0,0040 kg/mol:

    300 K:  v_rms = √(3 × 8,314 × 300 / 0,0040) = 1,37 × 10³ m/s
    450 K:  v_rms = √(3 × 8,314 × 450 / 0,0040) = 1,68 × 10³ m/s

A razão é 1675 / 1368 = 1,22 = √(450/300) = √1,5: a velocidade é proporcional à raiz da temperatura absoluta.

**Resultados:** **V₁ = 49,9 L; V₂ = 74,8 L; W = 2,49 kJ; ΔU = 3,74 kJ; Q = 6,24 kJ; 40%; v_rms = 1,37 km/s e 1,68 km/s**

**Critérios:** a temperatura em kelvin; ΔU com (3/2)·n·R para um gás monoatómico; a primeira lei com o sinal do trabalho coerente; M em kg/mol.

### Exercício 36

(a) Com T_q = 293,15 K e T_f = 278,15 K:

    COP máx = T_q / (T_q − T_f) = 293,15 / 15 = 19,5

(b) W = Q_q / COP = 6,0 / 3,5 = 1,71 kW. O ar exterior fornece Q_f = Q_q − W = 6,0 − 1,71 = 4,29 kW.

(c) Em 8 h, a bomba de calor gasta 1,714 × 8 = 13,7 kWh, que custam 13,7 × 0,20 = 2,74 €. O aquecedor de resistência (COP = 1) gasta 6,0 × 8 = 48 kWh, que custam 9,60 €. A bomba de calor poupa cerca de 6,86 € por noite, gastando 3,5 vezes menos eletricidade.

(d) A primeira lei exige Q_q = Q_f + W, e é o que acontece: 6,0 kW = 4,29 kW + 1,71 kW. A bomba de calor não cria energia; usa a eletricidade para transportar calor do ar exterior, mais frio, para dentro de casa.

(e) Por segundo, o ar exterior perde 4286 J a 278,15 K e a casa recebe 6000 J a 293,15 K:

    ar exterior:  ΔS = −4286 / 278,15 = −15,4 J/K
    casa:         ΔS = +6000 / 293,15 = +20,5 J/K
    total:        ΔS = +5,1 J/K por segundo

A entropia total aumenta, como manda a segunda lei. Com a bomba de Carnot (COP = 19,5), W = 6,0 / 19,5 = 0,31 kW e Q_f = 5,69 kW, e então ΔS_ar = −5693 / 278,15 = −20,5 J/K, que anula exatamente os +20,5 J/K da casa: a variação total é zero, o limite de um processo reversível. Na prática, uma bomba de calor entrega o calor a uma temperatura mais alta do que a da sala (35 °C num piso radiante dá COP máx = 10,3), e tem perdas, por isso o COP real fica bem abaixo de 19,5.

**Resultados:** **COP máx = 19,5; W = 1,71 kW e Q_f = 4,29 kW; 13,7 kWh (2,74 €) contra 48 kWh (9,60 €); ΔS total = +5,1 J/K por segundo (zero com Carnot)**

**Critérios:** as temperaturas em kelvin; Q_q = Q_f + W; a interpretação correta do COP maior do que 1; o sinal de cada variação de entropia.

## Módulo 09 · Eletrostática

### Exercício 37

(a) n = q / e = 80 × 10⁻⁹ / 1,602 × 10⁻¹⁹ = 5,0 × 10¹¹ eletrões. A massa ganha é 5,0 × 10¹¹ × 9,11 × 10⁻³¹ = 4,5 × 10⁻¹⁹ kg, nada que uma balança consiga medir.

(b) As duas cargas são negativas, por isso a força é repulsiva:

    F = k·q₁·q₂ / r² = 8,99 × 10⁹ × (80 × 10⁻⁹)² / 0,30² = 6,4 × 10⁻⁴ N

(c) P = m·g = 0,0030 × 9,8 = 0,029 N. F / P = 6,4 × 10⁻⁴ / 0,029 = 0,022: a força elétrica é cerca de 2% do peso, e os fios dos balões quase não se afastam da vertical.

(d) A distância passa para metade, logo a força fica 2² = 4 vezes maior: F = 4 × 6,4 × 10⁻⁴ = 2,6 × 10⁻³ N.

(e) Encostado à parede, o balão polariza-a e as cargas induzidas na superfície da parede ficam a uma distância muito menor, da ordem do milímetro. Como a força varia com 1/r², a atração cresce enormemente, e o atrito com a parede ajuda a segurar o balão.

**Resultados:** **5,0 × 10¹¹ eletrões e 4,5 × 10⁻¹⁹ kg; F = 6,4 × 10⁻⁴ N, repulsiva; cerca de 2% do peso; 2,6 × 10⁻³ N a 15 cm**

**Critérios:** as unidades convertidas (nC para C, cm para m, g para kg); o sentido da força pelos sinais; o fator 4 ao reduzir a distância para metade; a explicação com a polarização e a dependência em 1/r².

### Exercício 38

(a) r = √(0,20² + 0,15²) = 0,25 m.

(b) E₁ = E₂ = k·q / r² = 8,99 × 10⁹ × 3,0 × 10⁻⁹ / 0,25² = 432 N/C.

(c) Cada campo aponta para longe da sua carga. O ângulo com o eixo dos x tem cos θ = 0,20 / 0,25 = 0,80 e sen θ = 0,15 / 0,25 = 0,60. As componentes em y são iguais e opostas e anulam-se; as componentes em x somam-se:

    Ex = 2 × 432 × 0,80 = 690 N/C
    Ey = 432 × 0,60 − 432 × 0,60 = 0

O campo em P vale 690 N/C e aponta ao longo do eixo dos x, a afastar-se das cargas.

(d) F = e·E = 1,602 × 10⁻¹⁹ × 690 = 1,11 × 10⁻¹⁶ N. Como o eletrão é negativo, a força tem o sentido oposto ao do campo: aponta para a origem, para o meio das duas cargas.

(e) Os potenciais somam-se como números:

    V = 2 × k·q / r = 2 × 8,99 × 10⁹ × 3,0 × 10⁻⁹ / 0,25 = 216 V
    Ep = (−e)·V = −1,602 × 10⁻¹⁹ × 216 = −3,46 × 10⁻¹⁷ J = −216 eV

O trabalho da força elétrica é W = −ΔEp = −(−3,46 × 10⁻¹⁷ − 0) = +3,46 × 10⁻¹⁷ J. É positivo porque o eletrão é atraído pelas cargas positivas.

**Resultados:** **r = 0,25 m; 432 N/C cada; E = 690 N/C ao longo do eixo dos x; F = 1,11 × 10⁻¹⁶ N para a origem; V = 216 V, Ep = −3,46 × 10⁻¹⁷ J; W = +3,46 × 10⁻¹⁷ J**

**Critérios:** a soma do campo por componentes, com o cancelamento em y; o sentido da força oposto ao campo para o eletrão; o potencial somado como escalar; o sinal do trabalho coerente com a atração.

### Exercício 39

(a) E = ΔV / d = 500 / 0,020 = 2,5 × 10⁴ V/m.

(b) F = e·E = 1,602 × 10⁻¹⁹ × 2,5 × 10⁴ = 4,0 × 10⁻¹⁵ N e a = F / mₑ = 4,0 × 10⁻¹⁵ / 9,11 × 10⁻³¹ = 4,4 × 10¹⁵ m/s². É cerca de 4,5 × 10¹⁴ vezes g, por isso o peso é completamente desprezável.

(c) A força elétrica faz o trabalho e·ΔV, que passa a energia cinética:

    Ec = e·ΔV = 500 eV = 500 × 1,602 × 10⁻¹⁹ = 8,0 × 10⁻¹⁷ J
    v = √(2·Ec / mₑ) = √(2 × 8,0 × 10⁻¹⁷ / 9,11 × 10⁻³¹) = 1,33 × 10⁷ m/s

É cerca de 4% da velocidade da luz, por isso a mecânica de Newton ainda serve.

(d) Com aceleração constante a partir do repouso, d = ½·a·t², logo t = √(2d / a) = √(2 × 0,020 / 4,4 × 10¹⁵) = 3,0 × 10⁻⁹ s = 3,0 ns. Confirmação: v = a·t = 4,4 × 10¹⁵ × 3,0 × 10⁻⁹ = 1,3 × 10⁷ m/s.

(e) Entre duas placas, E = σ / ε₀, logo σ = ε₀·E = 8,85 × 10⁻¹² × 2,5 × 10⁴ = 2,2 × 10⁻⁷ C/m².

**Resultados:** **E = 2,5 × 10⁴ V/m; F = 4,0 × 10⁻¹⁵ N, a = 4,4 × 10¹⁵ m/s²; Ec = 500 eV = 8,0 × 10⁻¹⁷ J, v = 1,33 × 10⁷ m/s; t = 3,0 ns; σ = 2,2 × 10⁻⁷ C/m²**

**Critérios:** a distância em metros; a justificação para desprezar o peso; a energia pela diferença de potencial (e não por cinemática apenas); a conversão entre eV e J; a confirmação da velocidade por dois caminhos.

### Exercício 40

(a) A = 200 cm² = 2,0 × 10⁻² m² e d = 0,50 × 10⁻³ m:

    C₀ = ε₀·A / d = 8,85 × 10⁻¹² × 2,0 × 10⁻² / 0,50 × 10⁻³ = 3,54 × 10⁻¹⁰ F = 354 pF

(b) Q = C₀·V = 3,54 × 10⁻¹⁰ × 12 = 4,25 × 10⁻⁹ C. U = ½·C₀·V² = 0,5 × 3,54 × 10⁻¹⁰ × 12² = 2,55 × 10⁻⁸ J. E = V / d = 12 / 0,50 × 10⁻³ = 2,4 × 10⁴ V/m.

(c) Em série, os dois condensadores têm a mesma carga:

    1/C = 1/354 pF + 1/100 pF, logo C = 78,0 pF
    Q = 78,0 × 10⁻¹² × 12 = 9,36 × 10⁻¹⁰ C em cada um
    V₁ = Q / C₀ = 9,36 × 10⁻¹⁰ / 3,54 × 10⁻¹⁰ = 2,64 V
    V₂ = Q / C₂ = 9,36 × 10⁻¹⁰ / 100 × 10⁻¹² = 9,36 V

Confirmação: 2,64 + 9,36 = 12,0 V. O condensador mais pequeno fica com a maior parte da tensão. Em paralelo, C = 354 + 100 = 454 pF.

(d) C = κ·C₀ = 3,7 × 354 pF = 1,31 × 10⁻⁹ F. Q = 1,31 × 10⁻⁹ × 12 = 1,57 × 10⁻⁸ C e U = 0,5 × 1,31 × 10⁻⁹ × 12² = 9,4 × 10⁻⁸ J: com a mesma tensão, tudo fica 3,7 vezes maior.

(e) V_máx = E_rutura·d. Com ar: 3,0 × 10⁶ × 0,50 × 10⁻³ = 1,5 × 10³ V. Com papel: 16 × 10⁶ × 0,50 × 10⁻³ = 8,0 × 10³ V. O papel aumenta a capacidade e também a tensão que o condensador aguenta.

**Resultados:** **C₀ = 354 pF; Q = 4,25 nC, U = 2,55 × 10⁻⁸ J, E = 2,4 × 10⁴ V/m; série: 78,0 pF, 0,936 nC, 2,64 V e 9,36 V; paralelo: 454 pF; com papel: 1,31 nF, 15,7 nC, 9,4 × 10⁻⁸ J; 1,5 kV com ar e 8,0 kV com papel**

**Critérios:** a área convertida de cm² para m²; a carga igual em série e a soma das tensões igual à da bateria; a soma direta em paralelo; o fator κ na capacidade; a tensão máxima pelo produto da rigidez dielétrica pela distância.

## Módulo 10 · Corrente elétrica e circuitos

### Exercício 41

(a) I = P / V = 2200 / 230 = 9,57 A e R = V² / P = 230² / 2200 = 24,0 Ω. Confirmação: V / R = 230 / 24,0 ≈ 9,6 A.

(b) 5 min = 5/60 h, por isso:

    E = P·Δt = 2,2 kW × (5/60 h × 30) = 5,5 kWh
    custo = 5,5 × 0,16 = 0,88 €

(c) Os aparelhos ligados ao mesmo circuito ficam em paralelo e as correntes somam-se. A potência máxima é P = V·I = 230 × 16 = 3680 W.

(d) Chaleira e micro-ondas: 2200 + 1200 = 3400 W, ou seja 3400 / 230 = 14,8 A, menos de 16 A: podes. Chaleira e aquecedor: 2200 + 2000 = 4200 W, ou seja 4200 / 230 = 18,3 A, mais de 16 A: o disjuntor dispara, e faz bem, porque protege os fios do sobreaquecimento.

**Resultados:** **I = 9,57 A, R = 24,0 Ω; 5,5 kWh e 0,88 €; 3680 W; 14,8 A (pode) e 18,3 A (o disjuntor dispara)**

**Critérios:** os minutos convertidos em horas; kW × h para obter kWh; as correntes somadas porque os aparelhos estão em paralelo; a comparação com os 16 A do disjuntor.

### Exercício 42

(a) R₂ e R₃ em paralelo: R₂₃ = 12 × 4,0 / (12 + 4,0) = 3,0 Ω. Em série com R₁ e com a resistência interna: R(total) = 6,0 + 3,0 + 1,0 = 10 Ω.

(b) I = ε / R(total) = 12 / 10 = 1,2 A. A tensão aos terminais é V = ε − r·I = 12 − 1,0 × 1,2 = 10,8 V.

(c) Pela R₁ passa toda a corrente:

    V₁ = R₁·I = 6,0 × 1,2 = 7,2 V
    V₂₃ = R₂₃·I = 3,0 × 1,2 = 3,6 V, a mesma tensão em R₂ e em R₃
    I₂ = 3,6 / 12 = 0,30 A e I₃ = 3,6 / 4,0 = 0,90 A

Confirmações: 7,2 + 3,6 = 10,8 V, a tensão aos terminais; 0,30 + 0,90 = 1,2 A (lei dos nós).

(d) P₁ = 6,0 × 1,2² = 8,64 W; P₂ = 3,6² / 12 = 1,08 W; P₃ = 3,6² / 4,0 = 3,24 W; dentro da bateria, r·I² = 1,0 × 1,2² = 1,44 W. A soma é 8,64 + 1,08 + 3,24 + 1,44 = 14,4 W, igual a ε·I = 12 × 1,2 = 14,4 W: a energia conserva-se.

**Resultados:** **R₂₃ = 3,0 Ω, R(total) = 10 Ω; I = 1,2 A, V = 10,8 V; 7,2 V e 1,2 A em R₁; 3,6 V em R₂ e R₃, com 0,30 A e 0,90 A; potências 8,64 W, 1,08 W, 3,24 W e 1,44 W, total 14,4 W**

**Critérios:** a resistência interna incluída na resistência total; a mesma tensão nas resistências em paralelo; a verificação pela lei dos nós; o balanço de potências.

### Exercício 43

(a) Lei dos nós em A: I₁ + I₂ = I₃. Percorrendo cada malha a partir de B, a subir pelo ramo da bateria e a descer pelo ramo 3:

    malha dos ramos 1 e 3: 12 − 2,0·I₁ − 6,0·I₃ = 0, logo I₁ = 6,0 − 3,0·I₃
    malha dos ramos 2 e 3: 6,0 − 4,0·I₂ − 6,0·I₃ = 0, logo I₂ = 1,5 − 1,5·I₃

(b) Substituindo no nó: 7,5 − 4,5·I₃ = I₃, logo I₃ = 7,5 / 5,5 = 1,36 A. Então I₁ = 6,0 − 3,0 × 1,36 = 1,91 A e I₂ = 1,5 − 1,5 × 1,36 = −0,55 A. O sinal negativo quer dizer que a corrente no ramo 2 desce, ao contrário do que escolheste: entra na bateria de 6,0 V pelo terminal positivo, e essa bateria está a ser carregada pela de 12 V.

(c) V_AB = 6,0 × 1,364 = 8,2 V. Pelo ramo 1: 12 − 2,0 × 1,909 = 8,2 V. Pelo ramo 2: 6,0 − 4,0 × (−0,545) = 8,2 V. Os três dão o mesmo valor.

(d) A bateria de 12 V fornece ε₁·I₁ = 12 × 1,909 = 22,9 W. A de 6,0 V recebe ε₂ × 0,545 = 3,27 W. Nas resistências dissipam-se 2,0 × 1,909² + 4,0 × 0,545² + 6,0 × 1,364² = 7,29 + 1,19 + 11,16 = 19,6 W. Balanço: 22,9 = 3,27 + 19,6.

**Resultados:** **I₁ = 1,91 A, I₂ = −0,55 A (a bateria de 6,0 V está a carregar), I₃ = 1,36 A; V_AB = 8,2 V; 22,9 W fornecidos, 3,27 W recebidos, 19,6 W dissipados**

**Critérios:** os sinais coerentes ao percorrer as malhas; a interpretação do sinal negativo; a mesma tensão entre A e B pelos três ramos; o balanço de potências.

### Exercício 44

(a) τ = R·C = 47 × 10³ × 220 × 10⁻⁶ = 10,3 s. No instante inicial o condensador está descarregado e toda a tensão está na resistência: I₀ = ε / R = 9,0 / 47 × 10³ = 1,9 × 10⁻⁴ A = 0,19 mA.

(b) A tensão no condensador é V = ε·(1 − e^(−t/τ)):

    6,0 = 9,0 × (1 − e^(−t/τ)), logo e^(−t/τ) = 1/3
    t = τ·ln 3 = 10,3 × 1,099 = 11,4 s
    ao fim de 2τ: V = 9,0 × (1 − e⁻²) = 9,0 × 0,865 = 7,8 V

(c) Q = C·ε = 220 × 10⁻⁶ × 9,0 = 1,98 × 10⁻³ C e U = ½·C·ε² = 0,5 × 220 × 10⁻⁶ × 9,0² = 8,9 × 10⁻³ J. A pilha fez passar a carga Q através da sua força eletromotriz, e forneceu Q·ε = 1,98 × 10⁻³ × 9,0 = 1,78 × 10⁻² J. A diferença, 8,9 × 10⁻³ J, metade do total, dissipou-se na resistência como calor (efeito Joule).

(d) τ' = 1,0 × 10³ × 220 × 10⁻⁶ = 0,22 s. A corrente inicial é 9,0 / 1,0 × 10³ = 9,0 × 10⁻³ A = 9,0 mA. Na descarga V = 9,0·e^(−t/τ'), e V = 10% de 9,0 V quando e^(−t/τ') = 0,10, ou seja t = τ'·ln 10 = 0,22 × 2,303 = 0,51 s. Com uma resistência menor, a descarga é muito mais rápida do que a carga.

**Resultados:** **τ = 10,3 s, I₀ = 0,19 mA; 11,4 s até 6,0 V e 7,8 V ao fim de 2τ; Q = 1,98 mC, U = 8,9 mJ, a pilha forneceu 17,8 mJ e 8,9 mJ dissiparam-se na resistência; τ' = 0,22 s, 9,0 mA e 0,51 s**

**Critérios:** os prefixos convertidos (kΩ, µF); o logaritmo usado para obter o tempo; a energia da pilha igual a Q·ε e o dobro da energia guardada; a nova constante de tempo na descarga.

## Módulo 11 · Magnetismo e indução

### Exercício 45

(a) Com o fio perpendicular ao campo, sen 90° = 1: F = I·L·B = 8,0 × 0,40 × 0,25 = 0,80 N, perpendicular ao fio e ao campo (regra da mão direita).

(b) F = I·L·B·sen 30° = 0,80 × 0,50 = 0,40 N.

(c) A força é nula quando sen θ = 0, ou seja, com o fio paralelo ao campo (θ = 0° ou 180°).

(d) F = 8,0 × 0,40 × 44,0 × 10⁻⁶ = 1,4 × 10⁻⁴ N, cerca de 5700 vezes menos do que na alínea (a), a mesma razão entre os campos (0,25 T / 44,0 µT). Num aparelho com ímanes, o campo da Terra quase não conta.

**Resultados:** **0,80 N; 0,40 N; nula com o fio paralelo ao campo; 1,4 × 10⁻⁴ N**

**Critérios:** o ângulo entre o fio e o campo usado no seno; a conversão de µT para T; a força nula identificada com o fio paralelo ao campo.

### Exercício 46

(a) F = q·v·B = 1,602 × 10⁻¹⁹ × 2,0 × 10⁶ × 0,50 = 1,6 × 10⁻¹³ N.

(b) A força magnética é a força centrípeta: r = m·v / (q·B) = 1,673 × 10⁻²⁷ × 2,0 × 10⁶ / (1,602 × 10⁻¹⁹ × 0,50) = 4,2 × 10⁻² m, cerca de 4,2 cm.

(c) T = 2π·m / (q·B) = 2π × 1,673 × 10⁻²⁷ / (1,602 × 10⁻¹⁹ × 0,50) = 1,3 × 10⁻⁷ s e f = 1/T = 7,6 × 10⁶ Hz. A velocidade não aparece na fórmula: um protão mais rápido descreve uma circunferência maior (r é proporcional a v), mas percorre-a no mesmo tempo. É o princípio do ciclotrão.

(d) Ec = ½·m·v² = 0,5 × 1,673 × 10⁻²⁷ × (2,0 × 10⁶)² = 3,3 × 10⁻¹⁵ J. Em eletrões-volt: 3,346 × 10⁻¹⁵ / 1,602 × 10⁻¹⁹ = 2,1 × 10⁴ eV = 21 keV. O campo não altera esta energia: a força é perpendicular à velocidade e não realiza trabalho.

(e) r = mₑ·v / (q·B) = 9,11 × 10⁻³¹ × 2,0 × 10⁶ / (1,602 × 10⁻¹⁹ × 0,50) = 2,3 × 10⁻⁵ m, cerca de 23 µm, 1836 vezes menor (a razão entre as massas). Como a carga do eletrão é negativa, a força tem o sentido oposto e o eletrão roda no sentido contrário ao do protão.

**Resultados:** **F = 1,6 × 10⁻¹³ N; r = 4,2 cm; T = 1,3 × 10⁻⁷ s e f = 7,6 MHz; Ec = 3,3 × 10⁻¹⁵ J = 21 keV; r do eletrão = 23 µm, em sentido contrário**

**Critérios:** a igualdade entre a força magnética e a força centrípeta; a justificação de que o período não depende de v; a energia constante porque a força não realiza trabalho; o sentido de rotação invertido para a carga negativa.

### Exercício 47

(a) A área é 40 cm² = 4,0 × 10⁻³ m². Com o campo perpendicular às espiras, θ = 0° e Φ = B·A: no início Φ₀ = 0,20 × 4,0 × 10⁻³ = 8,0 × 10⁻⁴ Wb; no fim Φ₁ = 0,80 × 4,0 × 10⁻³ = 3,2 × 10⁻³ Wb.

(b) ΔΦ = 3,2 × 10⁻³ − 8,0 × 10⁻⁴ = 2,4 × 10⁻³ Wb. Em módulo, ε = N·ΔΦ / Δt = 150 × 2,4 × 10⁻³ / 0,050 = 7,2 V, e I = ε / R = 7,2 / 3,0 = 2,4 A.

(c) Q = I·Δt = 2,4 × 0,050 = 0,12 C. Substituindo, Q = (N·ΔΦ / Δt) / R × Δt = N·ΔΦ / R = 150 × 2,4 × 10⁻³ / 3,0 = 0,12 C: o tempo cancela. Uma variação mais rápida dá uma corrente maior durante menos tempo, com a mesma carga.

(d) O fluxo está a aumentar, por isso a corrente induzida cria, dentro da bobina, um campo com o sentido oposto ao do campo exterior, que se opõe ao aumento.

(e) O fluxo passa de Φ = 0,80 × 4,0 × 10⁻³ = 3,2 × 10⁻³ Wb (θ = 0°) para zero (θ = 90°). Em módulo, ε = 150 × 3,2 × 10⁻³ / 0,020 = 24 V.

**Resultados:** **Φ₀ = 8,0 × 10⁻⁴ Wb e Φ₁ = 3,2 × 10⁻³ Wb; ε = 7,2 V e I = 2,4 A; Q = 0,12 C; campo induzido oposto ao exterior; 24 V ao rodar**

**Critérios:** a área convertida para m²; o número de espiras na lei de Faraday; o sentido do campo induzido justificado pela lei de Lenz; o fluxo nulo com o campo paralelo ao plano da bobina.

### Exercício 48

(a) V_máx = V_ef × √2 = 15 × 10³ × 1,414 = 2,1 × 10⁴ V, cerca de 21 kV.

(b) N₂/N₁ = V₂/V₁ = 400 / 15 = 26,7. No transformador ideal a potência mantém-se: I₁ = P / V₁ = 60 × 10⁶ / 15 × 10³ = 4000 A no primário e I₂ = P / V₂ = 60 × 10⁶ / 400 × 10³ = 150 A no secundário (26,7 vezes menos).

(c) A 15 kV: P_perdida = R·I² = 0,50 × 4000² = 8,0 × 10⁶ W, ou seja, 8,0 MW, 13% dos 60 MW. A 400 kV: P_perdida = 0,50 × 150² = 1,1 × 10⁴ W, ou seja, 11 kW, 0,019% dos 60 MW.

(d) 8,0 × 10⁶ / 1,125 × 10⁴ = 711. Como P_perdida = R·P² / V², para a mesma potência e a mesma linha as perdas são inversamente proporcionais ao quadrado da tensão: (400 / 15)² = 26,7² = 711.

(e) O transformador precisa de um fluxo que varie para induzir uma f.e.m. no secundário. Com corrente contínua, o fluxo no núcleo seria constante e o secundário não teria tensão nenhuma.

**Resultados:** **21 kV; N₂/N₁ = 26,7, I₁ = 4000 A e I₂ = 150 A; perdas de 8,0 MW (13%) a 15 kV e 11 kW (0,019%) a 400 kV; fator 711 = (400/15)²**

**Critérios:** o valor máximo obtido com √2; a conservação da potência no transformador ideal; as perdas calculadas com a corrente da linha (R·I²) e não com V²/R da tensão total; a ligação do fator ao quadrado da razão das tensões.

## Módulo 12 · Ondas eletromagnéticas e ótica

### Exercício 49

(a) λ = c / f. Rádio FM: λ = 3,00 × 10⁸ / 98,0 × 10⁶ = 3,06 m. Micro-ondas: λ = 3,00 × 10⁸ / 2,45 × 10⁹ = 0,122 m, ou seja, 12,2 cm.

(b) f = c / λ. Luz verde: f = 3,00 × 10⁸ / 530 × 10⁻⁹ = 5,66 × 10¹⁴ Hz. Raios X: f = 3,00 × 10⁸ / 0,10 × 10⁻⁹ = 3,0 × 10¹⁸ Hz.

(c) Da menor para a maior frequência: rádio FM (9,80 × 10⁷ Hz), micro-ondas (2,45 × 10⁹ Hz), luz verde e raios X. Como a energia de um fotão é proporcional à frequência (E = h·f, módulo 13), os fotões dos raios X são os de maior energia, cerca de 3 × 10¹⁰ vezes mais do que os da rádio FM.

(d) t = d / c = 1,496 × 10¹¹ / 3,00 × 10⁸ = 499 s, ou seja, cerca de 8,3 minutos.

**Resultados:** **3,06 m e 12,2 cm; 5,66 × 10¹⁴ Hz e 3,0 × 10¹⁸ Hz; FM, micro-ondas, verde, raios X; 499 s, cerca de 8,3 min**

**Critérios:** as frequências em hertz e os comprimentos de onda em metros (prefixos convertidos); c = λ·f usado nos dois sentidos; a ordem por frequência ligada à energia do fotão.

### Exercício 50

(a) Lei de Snell: sen θ₂ = 1,00 × sen 50° / 1,33 = 0,576, logo θ₂ = 35,2°.

(b) v = c / n = 3,00 × 10⁸ / 1,33 = 2,26 × 10⁸ m/s. λ na água = 633 / 1,33 = 476 nm. f = c / λ no ar = 3,00 × 10⁸ / 633 × 10⁻⁹ = 4,74 × 10¹⁴ Hz. A frequência é a mesma no ar e na água; a velocidade e o comprimento de onda diminuem na mesma proporção.

(c) sen θ_c = 1,00 / 1,33 = 0,752, logo θ_c = 48,8°. O raio chega à superfície com 60°, mais do que o ângulo crítico: há reflexão total e o raio não sai para o ar, volta para dentro da piscina.

(d) sen θ_c = 1,46 / 1,48 = 0,986, logo θ_c = 80,6°: só os raios quase paralelos ao eixo da fibra, que batem na parede com mais de 80,6°, ficam presos. Na fibra, v = 3,00 × 10⁸ / 1,48 = 2,03 × 10⁸ m/s e t = 100 × 10³ / 2,03 × 10⁸ = 4,9 × 10⁻⁴ s, cerca de meio milissegundo.

**Resultados:** **θ₂ = 35,2°; v = 2,26 × 10⁸ m/s, λ = 476 nm, f = 4,74 × 10¹⁴ Hz (a que não muda); θ_c = 48,8° e reflexão total; θ_c = 80,6° na fibra e 0,49 ms**

**Critérios:** os ângulos medidos a partir da normal; a frequência identificada como a grandeza que se conserva; a condição de reflexão total (de n maior para n menor e ângulo acima do crítico).

### Exercício 51

(a) 1/dᵢ = 1/f − 1/dₒ = 1/15 − 1/45, logo dᵢ = 22,5 cm. m = −dᵢ / dₒ = −22,5 / 45 = −0,50. A imagem é real (dᵢ > 0, do outro lado da lente), invertida (m < 0) e menor, com hᵢ = −0,50 × 2,0 = −1,0 cm, ou seja, 1,0 cm de altura, de pernas para o ar.

(b) 1/dᵢ = 1/15 − 1/10, logo dᵢ = −30 cm. m = −(−30) / 10 = +3,0. A imagem é virtual (do mesmo lado do objeto), direita e três vezes maior, com 6,0 cm. O objeto está a menos da distância focal: a lente funciona como lupa.

(c) V = 1/f = 1 / 0,15 m = 6,7 D.

(d) A lente tem de formar, de um objeto muito longe, uma imagem virtual no ponto remoto: dᵢ = −0,40 m e V = 1/f = 0 + 1/(−0,40) = −2,5 D, uma lente divergente.

(e) Com dₒ = 0,25 m, a imagem tem de ficar no ponto próximo: dᵢ = −0,75 m. V = 1/0,25 + 1/(−0,75) = 4,0 − 1,33 = +2,7 D, uma lente convergente.

**Resultados:** **(a) dᵢ = 22,5 cm, m = −0,50, real, invertida, 1,0 cm; (b) dᵢ = −30 cm, m = +3,0, virtual, direita, 6,0 cm (lupa); 6,7 D; −2,5 D; +2,7 D**

**Critérios:** a convenção de sinais (f > 0 na lente convergente, dᵢ < 0 numa imagem virtual) aplicada com coerência; as distâncias em metros no cálculo das dioptrias; a imagem dos óculos colocada no ponto remoto ou no ponto próximo, com dᵢ negativo.

### Exercício 52

(a) Da primeira à quinta risca clara há 4 intervalos: Δy = 18 / 4 = 4,5 mm. Como Δy = λ·L / d, λ = Δy·d / L = 4,5 × 10⁻³ × 0,20 × 10⁻³ / 1,5 = 6,0 × 10⁻⁷ m = 600 nm, luz cor de laranja.

(b) sen θ = m·λ / d = m × 0,600 / 1,6 = m × 0,375. Para m = 1, θ = 22,0°; para m = 2, sen θ = 0,750 e θ = 48,6°; para m = 3, sen θ = 1,125, impossível. Como d/λ = 2,67, só há duas ordens de cada lado do máximo central.

(c) O primeiro polaroide deixa passar metade da luz natural, I₀/2, polarizada segundo o seu eixo. No segundo aplica-se a lei de Malus: I = (I₀/2)·cos² 30° = 0,5 × 0,750 × I₀ = 0,375·I₀, ou seja, 37,5%. Com os eixos a 90°, cos² 90° = 0 e não passa nada.

(d) Depois do primeiro, I₀/2; depois do segundo, a 45°: (I₀/2)·cos² 45° = I₀/4; depois do terceiro, mais 45°: (I₀/4)·cos² 45° = I₀/8 = 0,125·I₀. Passa 12,5%, quando sem o polaroide do meio não passava nada. Cada polaroide não se limita a cortar luz: deixa passar a componente paralela ao seu eixo e roda a polarização para essa direção. O do meio dá à luz uma direção a 45° que o último já consegue deixar passar em parte.

(e) tan θ_B = n₂ / n₁ = 1,50 / 1,00, logo θ_B = 56,3°.

**Resultados:** **λ = 600 nm; 22,0° e 48,6°, duas ordens de cada lado; 37,5% e 0; 12,5%; θ_B = 56,3°**

**Critérios:** o número de intervalos (4) entre a primeira e a quinta risca; sen θ maior do que 1 reconhecido como impossível; o fator 1/2 do primeiro polaroide para a luz natural; a explicação do terceiro polaroide pela rotação da polarização.

## Módulo 13 · Física moderna

### Exercício 53

(a) γ = 1 / √(1 − 0,80²) = 1 / √0,36 = 1 / 0,60 = 1,67.

(b) Na Terra: t = d / v = 8,0 anos-luz / 0,80·c = 10 anos.

(c) Os relógios da nave acompanham a viagem, por isso medem o tempo próprio: Δt₀ = Δt / γ = 10 / 1,67 = 6,0 anos.

(d) Para a tripulação, a distância Terra-estrela está em movimento e contrai-se: L = L₀ / γ = 8,0 / 1,67 = 4,8 anos-luz. A essa distância, a 0,80·c, a viagem dura 4,8 / 0,80 = 6,0 anos, o mesmo resultado da alínea (c): os dois observadores concordam no que medem os relógios da nave.

**Resultados:** **γ = 1,67; 10 anos na Terra; 6,0 anos na nave; 4,8 anos-luz para a tripulação**

**Critérios:** o tempo próprio identificado como o da nave; a contração aplicada à distância e não ao tempo; a verificação da coerência.

### Exercício 54

(a) E = h·c / λ = 1240 / 250 = 4,96 eV. Ec,máx = E − W = 4,96 − 4,3 = 0,66 eV.

(b) Ec = 0,66 × 1,602 × 10⁻¹⁹ = 1,06 × 10⁻¹⁹ J, e v = √(2·Ec / mₑ) = √(2 × 1,06 × 10⁻¹⁹ / 9,11 × 10⁻³¹) = 4,8 × 10⁵ m/s.

(c) No limite, Ec = 0: λ = h·c / W = 1240 / 4,3 = 288 nm. Só a luz ultravioleta com λ menor do que 288 nm arranca eletrões ao zinco.

(d) Com o dobro da intensidade chegam o dobro dos fotões por segundo: saem o dobro dos eletrões, mas cada um com a mesma energia cinética máxima (0,66 eV). Com luz de 400 nm, cada fotão tem 1240 / 400 = 3,1 eV, menos do que os 4,3 eV da função trabalho: não sai nenhum eletrão, por mais intensa que seja a luz.

**Resultados:** **4,96 eV; 0,66 eV; 4,8 × 10⁵ m/s; λ limite = 288 nm**

**Critérios:** a conversão de eV para J antes de calcular a velocidade; a distinção entre intensidade (número de fotões) e frequência (energia de cada fotão).

### Exercício 55

(a) A energia cinética é 1,0 keV, muito menor do que os 511 keV da energia de repouso (cerca de 0,2%), por isso a aproximação não relativista é boa. Então p = √(2·m·e·V) e:

    λ = h / √(2·mₑ·e·V) = 6,63 × 10⁻³⁴ / √(2 × 9,11 × 10⁻³¹ × 1,602 × 10⁻¹⁹ × 1000) = 3,9 × 10⁻¹¹ m

(b) λ = h / (mₙ·v) = 6,63 × 10⁻³⁴ / (1,675 × 10⁻²⁷ × 2200) = 1,8 × 10⁻¹⁰ m = 0,18 nm.

(c) Para haver difração, o comprimento de onda tem de ser comparável ao espaçamento da estrutura. Os dois valores (0,039 nm e 0,18 nm) estão nessa ordem de grandeza (centésimas a décimas de nanómetro), por isso eletrões e neutrões difratam nos cristais e mostram a posição dos átomos. A luz visível (400 a 700 nm) tem um comprimento de onda milhares de vezes maior e não serve.

**Resultados:** **λ eletrão = 0,039 nm; λ neutrão = 0,18 nm**

**Critérios:** a justificação da aproximação não relativista; as unidades SI na substituição; a ligação entre comprimento de onda e difração.

### Exercício 56

(a) Fração: (1/2)^(30 / 8,02) = 0,0748, ou seja, cerca de 7,5%. Atividade: 4,0 × 10⁸ × 0,0748 = 3,0 × 10⁷ Bq.

(b) (1/2)^(t / T½) = 0,01, logo t / T½ = log₂ 100 = 6,64 e t = 6,64 × 8,02 = 53 dias.

(c) λ = ln 2 / (8,02 × 86 400 s) = 1,00 × 10⁻⁶ s⁻¹. N₀ = A₀ / λ = 4,0 × 10⁸ / 1,00 × 10⁻⁶ = 4,0 × 10¹⁴ núcleos. A massa é 4,0 × 10¹⁴ × 131 × 1,661 × 10⁻²⁷ = 8,7 × 10⁻¹¹ kg, ou seja, cerca de 87 nanogramas.

Uma massa de iodo invisível a olho nu chega para uma atividade de centenas de milhões de desintegrações por segundo. É por isso que as fontes radioativas se descrevem pela atividade e não pela massa, e que pequenas quantidades exigem cuidados.

**Resultados:** **7,5% e 3,0 × 10⁷ Bq; 53 dias; 4,0 × 10¹⁴ núcleos, 87 ng**

**Critérios:** T½ convertido para segundos antes de calcular λ; o uso do logaritmo na alínea (b); a interpretação da massa.

## Fontes e leituras

- OpenStax, University Physics, volume 1: https://openstax.org/books/university-physics-volume-1/pages/1-introduction
- OpenStax, University Physics, volume 2: https://openstax.org/books/university-physics-volume-2/pages/1-introduction
- OpenStax, University Physics, volume 3: https://openstax.org/books/university-physics-volume-3/pages/1-introduction
