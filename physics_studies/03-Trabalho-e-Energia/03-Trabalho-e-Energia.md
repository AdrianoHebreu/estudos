# 03 Trabalho e energia

As leis de Newton resolvem qualquer problema de mecânica, mas às vezes obrigam a contas longas, porque é preciso conhecer as forças em cada instante. A energia dá um atalho: em vez de seguires o movimento passo a passo, comparas o início com o fim. Neste módulo aprendes o que é o trabalho de uma força, as energias cinética e potencial, quando se conserva a energia mecânica, para onde vai a energia que se «perde» no atrito, e o que são a potência e o rendimento.

Precisas do produto escalar (módulo 00), das equações do movimento (módulo 01) e das forças do módulo 02: peso, normal, força elástica e atrito.

## Trabalho de uma força constante

Uma força realiza trabalho quando o seu ponto de aplicação se desloca e a força tem uma componente na direção do deslocamento. Para uma força constante **F** e um deslocamento retilíneo **d**, o trabalho é o produto escalar dos dois vetores:

    W = F·d·cos θ

W é o trabalho (J), F o módulo da força (N), d o módulo do deslocamento (m) e θ o ângulo entre a força e o deslocamento. Um joule é o trabalho de uma força de 1 N ao longo de 1 m: 1 J = 1 N·m.

| Ângulo θ | Sinal do trabalho | Exemplo |
|---|---|---|
| 0° a 90° | positivo (força motora) | o motor de um carro a acelerar |
| 90° | zero | a normal num chão horizontal; a força centrípeta |
| 90° a 180° | negativo (força resistente) | o atrito; os travões |

O trabalho total sobre um corpo é a soma dos trabalhos de todas as forças, e é igual ao trabalho da força resultante.

**ATENÇÃO:** segurar uma mala pesada parado cansa, mas a força que fazes não realiza trabalho sobre a mala, porque não há deslocamento. O cansaço vem do trabalho interno dos músculos, não do trabalho mecânico sobre a mala.

### Exemplo resolvido: empurrar um carrinho de supermercado

Empurras um carrinho com uma força de 60 N, dirigida 25° abaixo da horizontal, ao longo de 15 m de corredor. As resistências somam 45 N. Calcula o trabalho de cada força e o trabalho total.

    força aplicada: W = 60 × 15 × cos 25° = 816 J
    resistências (θ = 180°): W = 45 × 15 × cos 180° = −675 J
    peso e normal (θ = 90°): W = 0
    trabalho total: 816 − 675 = 1,4 × 10² J

Verificação: as unidades são N·m = J. O trabalho total é positivo, por isso o carrinho ganha velocidade, como vais ver na secção da energia cinética. Só a componente horizontal da força (60 × cos 25° = 54 N) trabalha; a vertical carrega o carrinho contra o chão.

## Trabalho de uma força variável

Quando a força muda ao longo do caminho, o trabalho é a área entre o gráfico F(x) e o eixo x, tal como o deslocamento era a área debaixo de v(t) no módulo 01. Para esticar ou comprimir uma mola tens de fazer uma força F = k·x, que cresce de zero até k·x. O gráfico é uma reta e a área é um triângulo:

    W = ½·k·x²

k é a constante elástica (N/m) e x a deformação final (m). Para comprimir 0,10 m uma mola com k = 400 N/m, a força vai de 0 a 40 N e o trabalho é ½ × 0,10 × 40 = 2,0 J. Repara que não é 40 × 0,10 = 4,0 J: a força só vale 40 N no fim.

**NOTA:** em cálculo, o trabalho de uma força variável é o integral W = ∫ F dx, e para a mola dá ½·k·x².

## Energia cinética e teorema da energia cinética

Um corpo em movimento tem energia cinética:

    Ec = ½·m·v²

Ec em joules, m a massa (kg) e v a velocidade (m/s). O teorema da energia cinética liga o trabalho à variação desta energia:

    W_total = ΔEc = ½·m·v² − ½·m·v₀²

Se o trabalho total é positivo, o corpo ganha velocidade; se é negativo, perde. No carrinho do exemplo anterior, os 141 J de trabalho total transformam-se em energia cinética.

### Exemplo resolvido: a distância de travagem

Um carro de 1200 kg segue a 90 km/h e trava a fundo. Supõe que a força de travagem é constante e vale 6000 N. Que distância percorre a travar?

    v₀ = 90 / 3,6 = 25 m/s
    Ec inicial = ½ × 1200 × 25² = 3,75 × 10⁵ J
    W dos travões = −F·d = −Ec inicial   →   d = 3,75 × 10⁵ / 6000 = 62,5 m

| Velocidade | Energia cinética | Distância de travagem |
|---|---|---|
| 50 km/h | 1,16 × 10⁵ J | 19 m |
| 90 km/h | 3,75 × 10⁵ J | 62,5 m |
| 120 km/h | 6,67 × 10⁵ J | 111 m |

Verificação: como Ec cresce com v², a distância de travagem também. Passar de 90 para 120 km/h (mais 33%) aumenta a distância 1,78 vezes. A estas distâncias soma-se o caminho percorrido durante o tempo de reação do condutor.

## Energia potencial e forças conservativas

Algumas forças têm uma propriedade especial: o trabalho que realizam depende só das posições inicial e final, e não do caminho. Chamam-se forças conservativas. O peso e a força elástica são conservativas; o atrito e a resistência do ar não são. Para cada força conservativa define-se uma energia potencial, energia guardada na posição ou na deformação:

    Ep gravítica = m·g·h        Ep elástica = ½·k·x²

h é a altura (m) em relação a um nível de referência que escolhes, e x a deformação da mola (m). Só as diferenças de energia potencial têm significado físico, por isso o nível de referência é arbitrário. O trabalho de uma força conservativa é o simétrico da variação da sua energia potencial: W = −ΔEp. Quando um corpo desce, o peso realiza trabalho positivo e a energia potencial diminui.

Por exemplo, uma pessoa de 70 kg que sobe 1000 m de desnível na Serra da Estrela ganha 70 × 9,8 × 1000 = 6,9 × 10⁵ J de energia potencial gravítica, cerca de 0,19 kWh.

## Conservação da energia mecânica

A energia mecânica é a soma das energias cinética e potencial. Se só as forças conservativas realizam trabalho (as outras podem existir, desde que não trabalhem, como a normal), a energia mecânica conserva-se:

    Em = Ec + Ep = constante   →   ½·m·v₀² + m·g·h₀ = ½·m·v² + m·g·h

É uma das ideias mais úteis da física: não precisas de saber a forma do caminho, só as alturas inicial e final.

### Exemplo resolvido: descer uma rua de Lisboa de bicicleta

Uma rua íngreme de Lisboa tem 20 m de desnível. Partes do cimo, parado, e desces sem pedalar nem travar. Se o atrito e a resistência do ar fossem desprezáveis, com que velocidade chegarias ao fundo?

    m·g·h = ½·m·v²   →   v = √(2·g·h) = √(2 × 9,8 × 20) = 19,8 m/s = 71 km/h

Verificação: a massa simplifica-se, e o resultado não depende de a rua ser reta ou ter curvas. É o mesmo valor que darias pela queda livre de 20 m (módulo 01). Na prática ninguém chega a 71 km/h numa rua da cidade, porque trava: é o tema da secção seguinte.

## Forças não conservativas e energia dissipada

Quando há atrito, resistência do ar ou travões, a energia mecânica diminui. O trabalho das forças não conservativas é igual à variação da energia mecânica:

    W_nc = ΔEm = Em final − Em inicial

A energia mecânica que desaparece não se perde: transforma-se em energia interna, e as superfícies aquecem (os discos dos travões de um carro podem ficar muito quentes depois de uma descida longa). A energia total, contando todas as formas, conserva-se sempre. Diz-se que a energia mecânica foi dissipada.

### Exemplo resolvido: a mesma rua, com travões

Na mesma rua de 20 m de desnível, tu e a bicicleta somam 80 kg e chegas ao fundo a 8,0 m/s, porque foste travando. Quanta energia foi dissipada?

    Em inicial = m·g·h = 80 × 9,8 × 20 = 15 680 J
    Em final = ½·m·v² = ½ × 80 × 8,0² = 2560 J
    energia dissipada = 15 680 − 2560 = 1,3 × 10⁴ J

Verificação: foram dissipados 84% da energia potencial inicial, quase toda nos travões, sob a forma de energia interna (aquecimento dos travões e das jantes).

## Potência e rendimento

A potência mede a rapidez com que se realiza trabalho ou se transfere energia:

    P = W / Δt        P = F·v (força constante na direção da velocidade)

P em watts (1 W = 1 J/s), W o trabalho ou a energia transferida (J) e Δt o intervalo de tempo (s). Na fatura da eletricidade aparece outra unidade de energia, o quilowatt-hora: 1 kWh = 1000 W × 3600 s = 3,6 × 10⁶ J.

Nenhuma máquina transforma toda a energia que recebe em energia útil. O rendimento η é a fração útil:

    η = P_útil / P_fornecida = E_útil / E_fornecida

η não tem unidades e fica entre 0 e 1 (ou entre 0% e 100%). O resto da energia é dissipado, quase sempre como aquecimento.

A relação P = F·v mostra porque um veículo tem uma velocidade máxima. O Alfa Pendular tem uma potência de cerca de 4 MW. A 220 km/h (61,1 m/s), a força de tração máxima é F = P/v = 4,0 × 10⁶ / 61,1 = 6,5 × 10⁴ N; a velocidade máxima é aquela em que as resistências igualam essa força.

### Exemplo resolvido: um grupo gerador do Alqueva

A barragem do Alqueva, no Guadiana, tem 96 m de altura acima da fundação e a central tem quatro grupos de 129,6 MW (cerca de 520 MW no total). Supõe, com valores aproximados, que a água desce uma altura útil de 70 m e que passam 200 m³ de água por segundo num grupo, com um rendimento de 90%. Que potência elétrica produz?

    massa de água por segundo: ρ·Q = 1000 kg/m³ × 200 m³/s = 2,0 × 10⁵ kg/s
    potência da água: P = ρ·Q·g·h = 2,0 × 10⁵ × 9,8 × 70 = 1,37 × 10⁸ W
    potência elétrica: P_útil = η·P = 0,90 × 1,37 × 10⁸ = 1,2 × 10⁸ W = 1,2 × 10² MW

Verificação: o resultado (cerca de 124 MW) é da mesma ordem dos 129,6 MW de cada grupo, por isso os valores supostos são plausíveis. Em uma hora, um grupo a 124 MW produz 124 MWh. As turbinas do Alqueva são reversíveis: quando há eletricidade a mais na rede, funcionam como bombas e devolvem água à albufeira, guardando energia potencial para mais tarde.

## Resumo das fórmulas

| Fórmula | Significado | Unidades |
|---|---|---|
| W = F·d·cos θ | trabalho de uma força constante | J |
| W = ½·k·x² | trabalho para deformar uma mola | J |
| Ec = ½·m·v² | energia cinética | J |
| W_total = ΔEc | teorema da energia cinética | J |
| Ep = m·g·h | energia potencial gravítica | J |
| Ep = ½·k·x² | energia potencial elástica | J |
| Ec + Ep = constante | conservação da energia mecânica | J |
| W_nc = ΔEm | trabalho das forças não conservativas | J |
| P = W / Δt = F·v | potência | W |
| η = P_útil / P_fornecida | rendimento | sem unidades |
| 1 kWh = 3,6 × 10⁶ J | quilowatt-hora | J |

## Erros comuns

| Erro | Porque acontece | Como evitar |
|---|---|---|
| achar que uma força faz sempre trabalho | no dia a dia «trabalho» é esforço | sem deslocamento, ou com a força perpendicular a ele, W = 0 |
| esquecer o cos θ | a força e o deslocamento parecem alinhados | desenha os dois vetores e mede o ângulo entre eles |
| usar F·x para a mola | tratar a força como constante | a força cresce com x: W = ½·k·x² |
| aplicar a conservação da energia mecânica com atrito | a fórmula é simples | com atrito usa W_nc = ΔEm |
| dizer que a energia se perdeu | a energia mecânica diminui | a energia total conserva-se; a mecânica transforma-se em energia interna |
| confundir kW com kWh | as duas aparecem na fatura | kW é potência; kWh é energia (potência × tempo) |

## Experiência

Mede a tua potência a subir escadas. Escolhe uma escada de três andares e mede a altura de um degrau com uma régua; multiplica pelo número de degraus para teres a altura total h (por exemplo 9,0 m). Sobe tão depressa quanto possas em segurança, segurando o corrimão, e cronometra com o telemóvel. A potência útil é P = m·g·h / t. Para 60 kg, 9,0 m e 12 s, P = 60 × 9,8 × 9,0 / 12 = 441 W, mais de meio cavalo-vapor. Compara com a subida a passo normal e repara que o trabalho é o mesmo e a potência não.

Na simulação PhET «Energia do Parque de Skate» um skater desce uma pista com a forma que quiseres. Vês os gráficos de barras da energia cinética, potencial e térmica, e podes ligar e desligar o atrito para ver a energia mecânica conservar-se ou ser dissipada.

## Exercícios

**PRATICAR:** exercícios 13 a 16 do módulo 14 (energia cinética de um remate, lançador de mola, trenó na Serra da Estrela e potência de um elevador). As soluções estão no módulo 16.

## Fontes e leituras

- OpenStax, University Physics, volume 1, capítulo 7 (trabalho e energia cinética): https://openstax.org/books/university-physics-volume-1/pages/7-introduction
- OpenStax, University Physics, volume 1, capítulo 8 (energia potencial e conservação da energia): https://openstax.org/books/university-physics-volume-1/pages/8-introduction
- HyperPhysics, trabalho e teorema da energia cinética: http://hyperphysics.phy-astr.gsu.edu/hbase/work.html
- HyperPhysics, energia potencial: http://hyperphysics.phy-astr.gsu.edu/hbase/pegrav.html
- HyperPhysics, energia potencial elástica: http://hyperphysics.phy-astr.gsu.edu/hbase/pespr.html
- HyperPhysics, a energia como ferramenta para resolver problemas: http://hyperphysics.phy-astr.gsu.edu/hbase/flobj.html
- HyperPhysics, potência: http://hyperphysics.phy-astr.gsu.edu/hbase/pow.html
- Simulação PhET «Energia do Parque de Skate»: https://phet.colorado.edu/pt/simulations/energy-skate-park
- Simulação PhET «Energia do Parque de Skate: Básico»: https://phet.colorado.edu/pt/simulations/energy-skate-park-basics
