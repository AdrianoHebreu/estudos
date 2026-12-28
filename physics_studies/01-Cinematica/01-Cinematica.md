# 01 Cinemática

A cinemática descreve o movimento sem perguntar pelas causas: onde está um corpo, com que rapidez se move e como muda essa rapidez. Neste módulo aprendes a distinguir posição, deslocamento e distância percorrida, velocidade e aceleração, a ler gráficos x(t) e v(t), a usar as equações do movimento com aceleração constante, e a aplicá-las à queda livre, aos projéteis, ao movimento circular e à velocidade relativa. As causas do movimento (as forças) ficam para o módulo 02.

Precisas do módulo 00: unidades SI, a conversão de km/h para m/s, vetores e as suas componentes.

## Posição, deslocamento e velocidade

Para descrever um movimento escolhes primeiro um referencial: uma origem, um eixo (ou dois) com um sentido positivo e um relógio. A posição x é a coordenada do corpo nesse eixo, em metros. O deslocamento é a variação da posição:

    Δx = x − x₀

x₀ é a posição inicial e x a final, ambas em metros (m). O deslocamento pode ser positivo, negativo ou zero, conforme o sentido. A distância percorrida soma todos os bocados do caminho e nunca é negativa. Se vais à padaria e voltas a casa, percorreste talvez 800 m, mas o teu deslocamento é zero.

A velocidade média é o deslocamento a dividir pelo intervalo de tempo em que aconteceu:

vₘ = Δx / Δt

vₘ é a velocidade média (m/s), Δx o deslocamento (m) e Δt o intervalo de tempo (s). A rapidez média é outra grandeza: a distância percorrida a dividir por Δt, sempre positiva. Na ida e volta à padaria, a velocidade média é zero e a rapidez média não.

A velocidade instantânea é a velocidade média num intervalo de tempo muito curto, à volta de um instante. É o que o velocímetro de um carro mostra (em módulo). Em duas ou três dimensões a velocidade é um vetor **v**, sempre tangente à trajetória.

**NOTA:** para quem conhece cálculo, a velocidade instantânea é a derivada da posição, v = dx/dt, e a aceleração é a derivada da velocidade, a = dv/dt.

## Aceleração

A aceleração mede a rapidez com que a velocidade muda. A aceleração média é:

aₘ = Δv / Δt

aₘ em m/s², Δv a variação da velocidade (m/s) e Δt o intervalo de tempo (s). Um carro que passa de 0 a 100 km/h em 10 s tem uma aceleração média de (100/3,6) / 10 = 2,78 m/s²: a velocidade aumenta 2,78 m/s em cada segundo.

O sinal da aceleração não diz, sozinho, se o corpo acelera ou trava. Quando a e v têm o mesmo sinal, a rapidez aumenta; quando têm sinais contrários, diminui. Travar é acelerar no sentido oposto ao movimento.

**ATENÇÃO:** aceleração negativa não quer dizer «travar». Um corpo que se move no sentido negativo e tem aceleração negativa está a andar cada vez mais depressa.

## Gráficos do movimento

Os gráficos mostram de relance como o movimento evolui. Há duas regras para os ler:

- num gráfico x(t), o declive (a inclinação) da curva num instante é a velocidade nesse instante;
- num gráfico v(t), o declive é a aceleração, e a área entre a curva e o eixo do tempo é o deslocamento (a área abaixo do eixo conta como negativa).

| Movimento | Gráfico x(t) | Gráfico v(t) | Gráfico a(t) |
|---|---|---|---|
| repouso | reta horizontal | v = 0 | a = 0 |
| uniforme | reta inclinada | reta horizontal | a = 0 |
| uniformemente acelerado | parábola | reta inclinada | reta horizontal |

**ATENÇÃO:** um gráfico x(t) não é o desenho da trajetória. Um carro numa estrada cheia de curvas pode ter um gráfico x(t) que é uma reta, se andar sempre com a mesma rapidez ao longo da estrada.

**NOTA:** em cálculo, a área debaixo de v(t) é o integral Δx = ∫ v dt. Para os movimentos deste curso chega somar áreas de retângulos e triângulos.

### Exemplo resolvido: a travagem do Alfa Pendular

O Alfa Pendular circula a 220 km/h, a sua velocidade máxima. Supõe que trava com uma aceleração constante de 0,50 m/s² (um valor plausível para uma travagem normal, não de emergência). Quanto tempo demora a parar e que distância percorre?

    v₀ = 220 / 3,6 = 61,1 m/s
    t = v₀ / a = 61,1 / 0,50 = 122 s
    Δx = área do triângulo debaixo de v(t) = ½ × 61,1 × 122 = 3,7 × 10³ m

O gráfico v(t) é uma reta que desce de 61,1 m/s até zero em 122 s, e a área por baixo dela é um triângulo. Verificação: a área tem unidades de (m/s) × s = m, como um deslocamento deve ter. Um comboio rápido precisa de alguns quilómetros para parar, por isso não consegue evitar um obstáculo que o maquinista só veja a poucas centenas de metros.

## Movimento retilíneo uniforme e uniformemente acelerado

No movimento retilíneo uniforme (MRU) a velocidade é constante e a posição muda a um ritmo fixo:

    x = x₀ + v·t

No movimento retilíneo uniformemente acelerado (MRUA) a aceleração é constante. Há três equações principais:

    v = v₀ + a·t
    x = x₀ + v₀·t + ½·a·t²
    v² = v₀² + 2·a·Δx

x₀ e x são as posições inicial e final (m), v₀ e v as velocidades inicial e final (m/s), a a aceleração (m/s²) e t o tempo decorrido (s). A terceira não tem o tempo e é muito útil quando não o conheces.

| Equação | Grandeza que não aparece |
|---|---|
| v = v₀ + a·t | deslocamento |
| x = x₀ + v₀·t + ½·a·t² | velocidade final |
| v² = v₀² + 2·a·Δx | tempo |
| Δx = ½·(v₀ + v)·t | aceleração |

**DICA:** escreve os dados e a incógnita e vê qual é a grandeza que não te dão nem te pedem: a equação que não a tem é a que resolve o problema num só passo. No Alfa Pendular, por exemplo, v² = v₀² + 2·a·Δx com v = 0 dá Δx = 61,1² / (2 × 0,50) = 3,7 × 10³ m, o mesmo que a área do gráfico.

## Queda livre

Perto da superfície da Terra, e se a resistência do ar for desprezável, todos os corpos caem com a mesma aceleração, dirigida para baixo: g = 9,8 m/s². Não depende da massa: uma pedra pequena e uma grande, largadas juntas, chegam juntas ao chão. Com um eixo y vertical, positivo para cima, a aceleração é a = −g e as equações do MRUA ficam:

    v = v₀ − g·t
    y = y₀ + v₀·t − ½·g·t²

Um corpo largado do repouso cai 4,9 m no primeiro segundo, 19,6 m ao fim de dois segundos e 44,1 m ao fim de três: a distância cresce com o quadrado do tempo.

### Exemplo resolvido: uma pedra da Ponte 25 de Abril

O tabuleiro da Ponte 25 de Abril fica cerca de 70 m acima do Tejo. Se uma pedra caísse do tabuleiro, quanto tempo demoraria a chegar à água e com que velocidade chegaria? Despreza a resistência do ar.

    y₀ = 70 m, v₀ = 0, y = 0
    0 = 70 − ½ × 9,8 × t²   →   t = √(2 × 70 / 9,8) = 3,8 s
    v = g·t = 9,8 × 3,78 = 37 m/s (cerca de 133 km/h)

Verificação: a mesma velocidade sai de v² = 2·g·h = 2 × 9,8 × 70, com v = 37 m/s. Na realidade a resistência do ar reduz um pouco este valor.

**NOTA:** g varia ligeiramente com a latitude e a altitude: cerca de 9,78 m/s² no equador e 9,83 m/s² nos polos, ao nível do mar. Em Lisboa vale 9,80 m/s².

## Lançamento de projéteis

Uma bola chutada, um jato de água ou uma pedra atirada descrevem uma parábola. A chave para os estudar é tratar separadamente as duas direções: na horizontal não há aceleração (MRU) e na vertical há a aceleração da gravidade (MRUA). Os dois movimentos acontecem ao mesmo tempo e só partilham o relógio.

Para um lançamento com velocidade v₀ que faz um ângulo θ com a horizontal:

    x = v₀·cos θ·t
    y = y₀ + v₀·sen θ·t − ½·g·t²
    vₓ = v₀·cos θ (constante)   e   v_y = v₀·sen θ − g·t

Quando o projétil volta à altura de onde partiu, o alcance horizontal e a altura máxima são:

    R = v₀²·sen(2θ) / g        H = (v₀·sen θ)² / (2g)

O alcance é máximo para θ = 45° e é igual para ângulos complementares (35° e 55°, por exemplo).

### Exemplo resolvido: um pontapé de baliza

Uma bola sai do relvado a 20 m/s, com um ângulo de 35° acima da horizontal. Despreza a resistência do ar.

    vₓ = 20 × cos 35° = 16,4 m/s        v_y = 20 × sen 35° = 11,5 m/s
    tempo de subida: v_y = 0  →  t = 11,5 / 9,8 = 1,17 s
    tempo de voo: 2 × 1,17 = 2,34 s
    altura máxima: H = 11,5² / (2 × 9,8) = 6,7 m
    alcance: R = 16,4 × 2,34 = 38 m

Verificação: a fórmula R = 20² × sen 70° / 9,8 dá os mesmos 38 m. A 45° a bola iria a 41 m, e a 55° outra vez a 38 m.

## Movimento circular uniforme

No movimento circular uniforme a rapidez é constante, mas a direção da velocidade muda a cada instante. Por isso há aceleração, dirigida para o centro da circunferência: a aceleração centrípeta.

    a_c = v² / r = ω²·r        v = 2π·r / T = ω·r        ω = 2π / T = 2π·f

a_c é a aceleração centrípeta (m/s²), v a rapidez (m/s), r o raio (m), T o período, o tempo de uma volta (s), f a frequência, o número de voltas por segundo (Hz), e ω a velocidade angular (rad/s).

### Exemplo resolvido: o elétrico 28 numa curva

Supõe que o elétrico 28 faz uma curva de Lisboa com 25 m de raio a 18 km/h (valores ilustrativos). Qual é a aceleração centrípeta?

    v = 18 / 3,6 = 5,0 m/s
    a_c = v² / r = 5,0² / 25 = 1,0 m/s²

Verificação: 1,0 m/s² é cerca de um décimo de g, o suficiente para os passageiros de pé terem de se agarrar. Se a rapidez duplicasse, a aceleração ficaria quatro vezes maior.

## Velocidade relativa

A velocidade depende do referencial. Se dois comboios se cruzam, um a 200 km/h e outro a 140 km/h em sentidos opostos, cada passageiro vê o outro comboio passar a 340 km/h; se seguissem no mesmo sentido, veria o outro a 60 km/h. Em geral, as velocidades relativas somam-se como vetores:

    v_BM = v_BA + v_AM

Lê-se: a velocidade do barco em relação à margem (**v**_BM) é a soma da velocidade do barco em relação à água (**v**_BA) com a velocidade da água em relação à margem (**v**_AM). A soma é vetorial, feita por componentes como no módulo 00.

### Exemplo resolvido: atravessar um rio

Um barco atravessa um rio com 600 m de largura. Em relação à água move-se a 4,0 m/s, apontado perpendicularmente às margens. A corrente vai a 1,5 m/s.

    v_BM = √(4,0² + 1,5²) = 4,3 m/s
    ângulo com a perpendicular: tg α = 1,5 / 4,0, logo α = 21° para jusante
    tempo de travessia: t = 600 / 4,0 = 150 s
    arrastamento para jusante: 1,5 × 150 = 225 m

Verificação: o tempo depende só da componente perpendicular às margens. Para chegar ao ponto em frente, o barco teria de apontar 22° para montante (sen α = 1,5 / 4,0): avançaria a √(4,0² − 1,5²) = 3,7 m/s e demoraria 162 s.

## Resumo das fórmulas

| Fórmula | Significado | Unidades |
|---|---|---|
| Δx = x − x₀ | deslocamento | m |
| vₘ = Δx / Δt | velocidade média | m/s |
| aₘ = Δv / Δt | aceleração média | m/s² |
| x = x₀ + v·t | movimento uniforme | m |
| v = v₀ + a·t | velocidade com aceleração constante | m/s |
| x = x₀ + v₀·t + ½·a·t² | posição com aceleração constante | m |
| v² = v₀² + 2·a·Δx | equação sem o tempo | m²/s² |
| R = v₀²·sen(2θ) / g | alcance (mesma altura) | m |
| H = (v₀·sen θ)² / (2g) | altura máxima de um projétil | m |
| a_c = v² / r = ω²·r | aceleração centrípeta | m/s² |
| v = 2π·r / T | rapidez no movimento circular | m/s |
| v_BM = v_BA + v_AM | velocidade relativa (soma vetorial) | m/s |

## Erros comuns

| Erro | Porque acontece | Como evitar |
|---|---|---|
| calcular a rapidez média como a média das velocidades | parece natural | divide a distância total pelo tempo total |
| dizer que no ponto mais alto a aceleração é zero | a velocidade vertical é zero | a aceleração continua a ser g, para baixo |
| usar g positivo com o eixo y para cima | esquecer o sentido do eixo | escolhe o eixo e escreve a = −g se y for para cima |
| confundir o gráfico x(t) com a trajetória | os dois são curvas | lembra que o eixo horizontal de x(t) é o tempo |
| usar R = v₀²·sen(2θ)/g quando o projétil cai mais abaixo | a fórmula parece geral | só vale para a mesma altura de partida e chegada |
| achar que no movimento circular uniforme não há aceleração | a rapidez é constante | a direção da velocidade muda: há aceleração centrípeta |

## Experiência

Mede o teu tempo de reação com uma régua de 30 cm. Um colega segura a régua na vertical, pelo cimo, com o zero entre o teu polegar e o teu indicador, sem lhe tocares. Sem aviso, larga-a e tu apanha-a o mais depressa que conseguires. Lê a distância d que a régua caiu. Como a régua cai em queda livre a partir do repouso, o tempo de reação é t = √(2d/g). Se a régua cair 20 cm, t = √(2 × 0,20 / 9,8) = 0,20 s; se cair 10 cm, t = 0,14 s. Repete dez vezes e faz a média. Experimenta depois com o telemóvel numa mão, a ler uma mensagem: o tempo de reação aumenta, e é por isso que é perigoso usar o telemóvel ao volante.

Na simulação PhET «Movimento do Projétil» podes lançar objetos com vários ângulos e velocidades e confirmar que o alcance máximo é a 45° e que ângulos complementares dão o mesmo alcance (sem resistência do ar). Na simulação «Movimento em 2D da Ladybug» pões uma joaninha a andar em círculo e vês o vetor velocidade, tangente à trajetória, e o vetor aceleração, apontado para o centro.

## Exercícios

**PRATICAR:** exercícios 5 a 8 do módulo 14 (rapidez média, gráfico v(t) de um carro entre semáforos, lançamento vertical e lançamento de uma falésia). As soluções estão no módulo 16.

## Fontes e leituras

- OpenStax, University Physics, volume 1, capítulo 3 (movimento retilíneo): https://openstax.org/books/university-physics-volume-1/pages/3-introduction
- OpenStax, University Physics, volume 1, capítulo 4 (movimento a duas e três dimensões): https://openstax.org/books/university-physics-volume-1/pages/4-introduction
- HyperPhysics, descrição do movimento a uma dimensão: http://hyperphysics.phy-astr.gsu.edu/hbase/mot.html
- HyperPhysics, movimento com aceleração constante: http://hyperphysics.phy-astr.gsu.edu/hbase/acons.html
- HyperPhysics, queda livre e trajetórias: http://hyperphysics.phy-astr.gsu.edu/hbase/traj.html
- HyperPhysics, movimento circular: http://hyperphysics.phy-astr.gsu.edu/hbase/circ.html
- HyperPhysics, movimento relativo: http://hyperphysics.phy-astr.gsu.edu/hbase/relmot.html
- Simulação PhET «Movimento do Projétil»: https://phet.colorado.edu/pt/simulations/projectile-motion
- Simulação PhET «Movimento em 2D da Ladybug»: https://phet.colorado.edu/pt/simulations/ladybug-motion-2d
