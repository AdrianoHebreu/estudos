# 06 Oscilações e ondas

Um baloiço, a suspensão de um carro, a corda de uma guitarra e o ar à frente de um altifalante têm uma coisa em comum: oscilam à volta de uma posição de equilíbrio. Quando uma oscilação passa de um ponto para o seguinte, temos uma onda, que leva energia de um lado para o outro sem levar matéria. Neste módulo estudas o movimento harmónico simples (a mola e o pêndulo), a energia das oscilações, o amortecimento e a ressonância, as ondas e a sua sobreposição, as ondas estacionárias e o som, incluindo os decibéis e o efeito Doppler.

Vais precisar das leis de Newton (módulo 02), da energia (módulo 03) e da velocidade angular (módulo 05); a força elástica de uma mola (lei de Hooke) é apresentada outra vez aqui. Este módulo prepara o 12, sobre a luz e as ondas eletromagnéticas.

## Movimento harmónico simples

Puxa uma massa presa a uma mola e larga-a: a mola puxa-a sempre de volta para a posição de equilíbrio, com uma força proporcional ao afastamento, F = −k·x (lei de Hooke; k é a constante elástica, em N/m). Uma força deste tipo produz um movimento harmónico simples (MHS):

    x(t) = A·cos(ω·t + φ)

| Símbolo | Significado | Unidade SI |
|---|---|---|
| x | posição em relação ao equilíbrio (elongação) | m |
| A | amplitude: o afastamento máximo | m |
| ω | frequência angular, ω = 2π·f = 2π/T | rad/s |
| T e f | período (tempo de uma oscilação) e frequência, f = 1/T | s e Hz |
| ω·t + φ | fase; φ é a fase inicial, que fixa onde começa o movimento | rad |

Para uma massa m numa mola, ω = √(k/m) e o período é T = 2π·√(m/k): uma massa maior oscila mais devagar, uma mola mais dura mais depressa. O período não depende da amplitude. A velocidade é máxima na posição de equilíbrio, v_máx = A·ω, e a aceleração é máxima nos extremos, a_máx = A·ω². Em cada instante a = −ω²·x: aponta sempre para o equilíbrio. O MHS é a sombra de um movimento circular uniforme (módulo 05) projetada num eixo.

**NOTA:** com cálculo, a segunda lei de Newton dá m·d²x/dt² = −k·x, e x = A·cos(ω·t + φ) é solução desta equação quando ω² = k/m.

### Exemplo resolvido: uma massa numa mola

Uma massa de 0,50 kg está presa a uma mola com k = 20 N/m. Puxas a massa 0,10 m e largas.

    ω = √(k/m) = √(20 / 0,50) = 6,32 rad/s
    T = 2π / ω = 0,99 s, ou seja, f = 1,0 Hz
    v_máx = A·ω = 0,10 × 6,32 = 0,63 m/s
    a_máx = A·ω² = 0,10 × 40 = 4,0 m/s²

Verificação: k/m tem unidades de (N/m)/kg = 1/s², por isso ω sai em rad/s. Uma oscilação por segundo é o que vês com uma mola mole e meio quilo.

**O pêndulo simples.** Uma massa presa a um fio de comprimento L, afastada um ângulo pequeno, sofre uma força de restituição m·g·sen θ. Para ângulos até cerca de 15°, sen θ é praticamente igual ao ângulo em radianos (a diferença a 15° é de cerca de 1%), e o pêndulo comporta-se como uma mola:

    T = 2π·√(L/g)

O período não depende da massa nem (para ângulos pequenos) da amplitude. Um fio de 1,0 m dá T = 2,0 s, como viste no módulo 00. Um baloiço de jardim com correntes de 2,5 m tem T = 2π·√(2,5/9,8) = 3,2 s, seja qual for o peso de quem está sentado.

## Energia no movimento harmónico simples

Sem atrito, a energia mecânica de uma massa numa mola conserva-se e passa continuamente de cinética a potencial elástica e de volta:

    E = ½·m·v² + ½·k·x² = ½·k·A²

Nos extremos (x = ±A) a massa para e a energia é toda potencial; no equilíbrio (x = 0) é toda cinética, e ½·m·v_máx² = ½·k·A² dá outra vez v_máx = A·ω. Em qualquer ponto, v = ω·√(A² − x²).

No exemplo da mola, E = ½ × 20 × 0,10² = 0,10 J. A meio caminho (x = 0,05 m), v = 6,32 × √(0,10² − 0,05²) = 0,55 m/s, e três quartos da energia já são cinéticos. No pêndulo passa-se o mesmo, com a energia potencial gravítica no lugar da elástica.

## Amortecimento e ressonância

Nas oscilações reais há atrito e resistência do ar, e a amplitude vai diminuindo: a oscilação é amortecida. Com amortecimento fraco, o corpo oscila muitas vezes com amplitude cada vez menor e quase o mesmo período. Com amortecimento crítico, volta ao equilíbrio o mais depressa possível sem oscilar: é o que procuram os amortecedores de um carro, para que ele não fique a saltar depois de um buraco.

Se uma força exterior periódica atuar sobre um oscilador, ele acaba por oscilar com a frequência dessa força (oscilação forçada). A amplitude é máxima quando a frequência da força fica perto da frequência própria do oscilador, f₀: é a ressonância. Quanto menor o amortecimento, mais alto e estreito é o pico. É por isso que um baloiço sobe com pequenos empurrões, desde que dados uma vez por período (de 3,2 em 3,2 s, no baloiço da secção anterior).

A ressonância pode ser um problema. A ponte pedonal do Milénio, em Londres, abriu a 10 de junho de 2000 e fechou dois dias depois: abanava para os lados porque as pessoas, sem darem por isso, acertavam o passo com a oscilação da ponte e reforçavam-na. Só reabriu em 2002, depois de lhe instalarem amortecedores.

## Ondas

Uma onda mecânica é uma perturbação que se propaga num meio (uma corda, o ar, a água) e transporta energia sem transportar matéria: a rolha num lago sobe e desce quando a onda passa, mas não viaja com ela. As ondas eletromagnéticas (módulo 12) não precisam de meio.

| Tipo | O meio oscila | Exemplos |
|---|---|---|
| transversal | perpendicularmente à direção de propagação | uma corda, a «ola» num estádio |
| longitudinal | na direção de propagação | o som, uma mola esticada empurrada numa ponta |

Numa onda periódica, cada ponto faz um MHS. O comprimento de onda λ é a distância entre duas cristas seguidas (m), o período T é o tempo de uma oscilação e a frequência f = 1/T. Em cada período a onda avança um comprimento de onda, por isso:

    v = λ·f = λ/T

A frequência é imposta pela fonte; a velocidade depende do meio. Numa corda esticada, v = √(T/μ), em que aqui T é a tensão da corda (N), e não o período, e μ é a massa por unidade de comprimento (kg/m). Uma corda com μ = 5,0 g/m e uma tensão de 80 N transmite ondas a √(80 / 0,0050) = 126 m/s (é a fórmula que confirmaste por análise dimensional no exercício 3, do módulo 00).

**NOTA:** uma onda que avança no sentido positivo de x escreve-se y(x, t) = A·sen(k·x − ω·t), com o número de onda k = 2π/λ. Como v = ω/k, voltas a ter v = λ·f.

### As ondas da Nazaré

As ondas do mar não são nem transversais nem longitudinais: a água descreve aproximadamente círculos. Quando a profundidade h é muito menor do que o comprimento de onda, a velocidade é aproximadamente v ≈ √(g·h): uma onda abranda quando chega a água pouco funda (com h = 50 m, cerca de 22 m/s; com h = 10 m, cerca de 9,9 m/s). Em água muito funda, a velocidade já não depende da profundidade, mas do comprimento de onda.

Em frente à Nazaré começa, a menos de 1 km da costa, o canhão da Nazaré, um vale submarino com cerca de 211 km de comprimento que chega a perto de 5000 m de profundidade. Numa explicação simplificada, a parte de cada onda que passa sobre o canhão mantém a velocidade de água funda, enquanto a parte que passa sobre a plataforma ao lado abranda. A frente de onda curva-se (refração) e a energia concentra-se na Praia do Norte, onde as várias partes da onda se sobrepõem. O resultado são ondas que passam dos 20 m de altura nos dias de grande ondulação. Em 2011, o surfista Garrett McNamara surfou ali uma onda de cerca de 24 m (78 pés), que entrou no livro de recordes do Guinness.

## Sobreposição e interferência

Quando duas ondas se encontram no mesmo ponto, o deslocamento é a soma dos deslocamentos de cada uma (princípio da sobreposição), e depois cada onda segue o seu caminho como se nada fosse. Se as ondas chegam em fase (crista com crista), as amplitudes somam-se: interferência construtiva. Se chegam em oposição de fase (crista com vale), anulam-se: interferência destrutiva.

Para duas fontes em fase, a diferença de caminhos Δd = d₂ − d₁ até um ponto decide o resultado:

    construtiva:  Δd = n·λ          (n = 0, 1, 2, ...)
    destrutiva:   Δd = (n + ½)·λ

Com dois altifalantes a emitir em fase o mesmo som de 343 Hz (λ = 1,0 m no ar), num ponto 0,50 m mais longe de um do que do outro o som quase desaparece. Os auscultadores com cancelamento de ruído usam esta ideia: um microfone capta o ruído e o altifalante emite a onda oposta.

Duas ondas de frequências próximas, f₁ e f₂, produzem batimentos: o som fica mais forte e mais fraco com a frequência f_bat = f₁ − f₂ (a maior menos a menor). Duas cordas de guitarra a 440 Hz e a 444 Hz dão 4 batimentos por segundo; quem afina vai ajustando a corda até os batimentos desaparecerem.

## Ondas estacionárias numa corda e num tubo

Numa corda presa nas duas pontas, as ondas refletem-se nas extremidades e sobrepõem-se às que chegam. Para certos comprimentos de onda forma-se uma onda estacionária: há pontos que nunca se mexem (nodos) e pontos que oscilam com amplitude máxima (ventres). As pontas presas são nodos, por isso o comprimento da corda tem de conter um número inteiro de meios comprimentos de onda: L = n·λ/2.

| Sistema | Comprimentos de onda permitidos | Frequências | Harmónicos presentes |
|---|---|---|---|
| corda presa nas duas pontas | λₙ = 2L/n | fₙ = n·v/(2L) | todos: n = 1, 2, 3, ... |
| tubo aberto nas duas pontas | λₙ = 2L/n | fₙ = n·v/(2L) | todos: n = 1, 2, 3, ... |
| tubo fechado numa ponta | λₙ = 4L/n | fₙ = n·v/(4L) | só os ímpares: n = 1, 3, 5, ... |

A frequência mais baixa, f₁, é a fundamental, e as outras (os harmónicos) são múltiplos dela. Num tubo, quem vibra é o ar: uma ponta fechada é um nodo, uma ponta aberta é um ventre. Um tubo de 0,50 m fechado numa ponta tem f₁ = 343 / (4 × 0,50) = 172 Hz; aberto nas duas, 343 Hz.

### Exemplo resolvido: a corda Lá de uma guitarra

A parte que vibra de uma corda de guitarra mede 0,65 m. A corda Lá tem a frequência fundamental de 110 Hz e uma massa por unidade de comprimento de cerca de 5,0 g/m (valor aproximado). Qual é a tensão da corda?

    v = λ₁·f₁ = 2·L·f₁ = 2 × 0,65 × 110 = 143 m/s
    T = μ·v² = 5,0 × 10⁻³ × 143² = 102 N
    harmónicos: f₂ = 220 Hz, f₃ = 330 Hz

Verificação: 102 N é o peso de cerca de 10 kg, uma tensão plausível para uma corda de guitarra. Quando carregas num traste, L diminui e a frequência sobe. O som no ar tem a mesma frequência, 110 Hz, mas outro comprimento de onda: 343 / 110 = 3,1 m.

## O som

O som é uma onda mecânica longitudinal: zonas de ar comprimido (compressões) e de ar menos denso (rarefações) que avançam, ou seja, uma oscilação de pressão. O ouvido humano ouve, em média, de 20 Hz a 20 000 Hz, o que no ar corresponde a comprimentos de onda de 17 m a 1,7 cm. Abaixo fica o infrassom; acima, os ultrassons das ecografias e dos morcegos.

A velocidade do som depende do meio: 331 m/s no ar a 0 °C, 1480 m/s na água doce, 1540 m/s na água do mar e cerca de 5960 m/s no aço (valores do OpenStax). No ar, cresce com a temperatura absoluta:

    v = 331 m/s × √(T / 273 K)

T é a temperatura em kelvin. A 20 °C (293 K) dá 343 m/s, o valor que usamos; num dia de 35 °C no Alentejo, 352 m/s. Numa trovoada, a luz do relâmpago chega quase instantaneamente e o som do trovão leva cerca de 3 s por quilómetro: se contares 3 s, o relâmpago caiu a cerca de 1 km.

**Intensidade e nível sonoro.** A intensidade é a potência que atravessa cada metro quadrado, I = P/A (W/m²). Uma fonte que emite igualmente em todas as direções espalha a potência por esferas cada vez maiores: I = P/(4π·r²), e no dobro da distância a intensidade é quatro vezes menor. O ouvido responde a intensidades de I₀ = 10⁻¹² W/m² (o limiar de audição) até cerca de 1 W/m² (o limiar da dor). Para lidar com esta gama enorme usa-se uma escala logarítmica, o nível sonoro em decibéis:

    β = 10·log₁₀(I / I₀)   (dB)

| Nível sonoro | Intensidade | Exemplo |
|---|---|---|
| 0 dB | 10⁻¹² W/m² | limiar de audição a 1000 Hz |
| 30 dB | 10⁻⁹ W/m² | casa sossegada |
| 60 dB | 10⁻⁶ W/m² | conversa normal |
| 90 dB | 10⁻³ W/m² | dentro de um camião pesado; exposição prolongada danifica o ouvido |
| 120 dB | 1 W/m² | concerto de rock muito forte; limiar da dor |

Cada 10 dB a mais é uma intensidade 10 vezes maior; o dobro da intensidade dá só mais 3 dB.

### Exemplo resolvido: um altifalante numa festa

Um altifalante emite 0,10 W de potência sonora, igualmente em todas as direções. Qual é o nível sonoro a 5,0 m?

    I = P / (4π·r²) = 0,10 / (4π × 5,0²) = 3,2 × 10⁻⁴ W/m²
    β = 10·log₁₀(3,2 × 10⁻⁴ / 10⁻¹²) = 85 dB

Verificação: 85 dB é som forte, entre um rádio muito alto (80 dB) e o interior de um camião pesado (90 dB), como se espera perto de uma coluna numa festa. A 10 m, a intensidade é quatro vezes menor e o nível desce 6 dB, para 79 dB. Com dois altifalantes iguais, sobe 3 dB, para 88 dB.

## O efeito Doppler

Quando uma fonte de som se aproxima de ti, as cristas chegam mais juntas e ouves uma frequência mais alta; quando se afasta, mais baixa. O mesmo acontece se fores tu a mover-te. Com f a frequência emitida, v a velocidade do som, v_o a velocidade do observador e v_f a da fonte (as duas medidas em relação ao ar, em módulo):

    a aproximarem-se:  f' = f · (v + v_o) / (v − v_f)
    a afastarem-se:    f' = f · (v − v_o) / (v + v_f)

Se só um dos dois se move, a velocidade do outro é zero. O efeito Doppler usa-se nas ecografias Doppler para medir a velocidade do sangue, nos radares de velocidade (com ondas eletromagnéticas) e na astronomia, para saber se uma estrela se aproxima ou se afasta.

### Exemplo resolvido: a buzina do Alfa Pendular

O Alfa Pendular passa sem parar numa estação a 220 km/h (61,1 m/s) e apita com uma buzina de 400 Hz (frequência suposta). Que frequência ouves na plataforma, a 20 °C?

    a aproximar-se:  f' = 400 × 343 / (343 − 61,1) = 487 Hz
    a afastar-se:    f' = 400 × 343 / (343 + 61,1) = 340 Hz

Verificação: a frequência desce quase 150 Hz no momento em que o comboio passa por ti, o «iiiiiuuuu» típico. Com velocidade constante, a frequência ouvida não sobe à medida que o comboio se aproxima: mantém-se em 487 Hz e cai de repente para 340 Hz quando ele passa.

**NOTA:** se a fonte for mais rápida do que o som (v_f maior do que v), as cristas acumulam-se num cone e forma-se uma onda de choque: é o estrondo sónico de um avião supersónico.

## Resumo das fórmulas

| Fórmula | Significado | Unidades |
|---|---|---|
| x = A·cos(ω·t + φ) | movimento harmónico simples | m |
| ω = 2π·f = 2π/T | frequência angular | rad/s |
| T = 2π·√(m/k) | período de uma massa numa mola | s |
| T = 2π·√(L/g) | período do pêndulo simples (ângulos pequenos) | s |
| v_máx = A·ω e a_máx = A·ω² | velocidade e aceleração máximas no MHS | m/s e m/s² |
| E = ½·k·A² | energia do MHS | J |
| v = λ·f | velocidade de uma onda | m/s |
| v = √(T/μ) | velocidade numa corda (T é a tensão) | m/s |
| fₙ = n·v/(2L) | corda presa ou tubo aberto nas duas pontas | Hz |
| fₙ = n·v/(4L), n ímpar | tubo fechado numa ponta | Hz |
| v = 331·√(T/273) | velocidade do som no ar (T em kelvin) | m/s |
| I = P/(4π·r²) | intensidade de uma fonte pontual | W/m² |
| β = 10·log₁₀(I/I₀) | nível sonoro, com I₀ = 10⁻¹² W/m² | dB |
| f' = f·(v + v_o)/(v − v_f) | efeito Doppler a aproximarem-se (sinais trocados a afastarem-se) | Hz |

## Erros comuns

| Erro | Porque acontece | Como evitar |
|---|---|---|
| achar que o período de um pêndulo depende da massa | a intuição diz que o mais pesado cai mais depressa | T = 2π·√(L/g) só tem L e g |
| usar T = 2π·√(L/g) com ângulos grandes | a fórmula parece geral | só vale até cerca de 15° |
| confundir a tensão T com o período T | usam a mesma letra | diz por palavras o que é cada T antes de substituir |
| achar que a frequência muda quando a onda passa para outro meio | a velocidade muda | a frequência é a da fonte; muda o comprimento de onda |
| somar decibéis como se fossem intensidades | dois altifalantes parecem dar o dobro dos dB | soma as intensidades; o dobro da intensidade dá mais 3 dB |
| trocar os sinais na fórmula de Doppler | há quatro combinações | confirma o resultado: aproximação tem de dar frequência mais alta |

## Experiência

Faz um pêndulo com um fio e uma porca (ou umas chaves). Para comprimentos de 0,25 m, 0,50 m e 1,00 m, cronometra 10 oscilações com o telemóvel, com um afastamento pequeno, e divide por 10. Deves obter cerca de 1,0 s, 1,4 s e 2,0 s: quatro vezes o comprimento dá o dobro do período. Troca a porca por uma mais pesada e confirma que o período não muda.

Tapa com o dedo a ponta de baixo de uma palhinha de 15 cm e sopra de raspão pela ponta de cima, como numa flauta de Pã: é um tubo fechado numa ponta. Com uma aplicação de afinador no telemóvel, mede a frequência e compara com f₁ = v/(4L) = 343 / (4 × 0,15) = 572 Hz (o valor medido fica um pouco abaixo, porque a onda se estende um pouco para fora da ponta aberta). Corta a palhinha mais curta e o som fica mais agudo. Com uma garrafa também resulta (junta água e o som sobe), mas a conta é outra, porque a garrafa não é um tubo direito.

Na simulação PhET «Simulador de Onda numa Corda» mudas a frequência, a amplitude e a tensão e, com a ponta presa, vês as ondas estacionárias a formar-se; em «Intro das Ondas» comparas ondas na água, no som e na luz; em «Massas e Molas: Básico» e «Laboratório do Pêndulo» medes períodos.

## Exercícios

**PRATICAR:** exercícios 25 a 28 do módulo 14 (pêndulo e mola, a corda de uma guitarra, nível sonoro e efeito Doppler de uma sirene, e a velocidade do som num tubo de ressonância). As soluções estão no módulo 16.

## Fontes e leituras

- OpenStax, University Physics, volume 1, capítulo 15 (oscilações): https://openstax.org/books/university-physics-volume-1/pages/15-introduction
- OpenStax, University Physics, volume 1, capítulo 16 (ondas): https://openstax.org/books/university-physics-volume-1/pages/16-introduction
- OpenStax, University Physics, volume 1, capítulo 17 (som): https://openstax.org/books/university-physics-volume-1/pages/17-introduction
- HyperPhysics, movimento harmónico simples: http://hyperphysics.phy-astr.gsu.edu/hbase/shm.html
- HyperPhysics, oscilador amortecido: http://hyperphysics.phy-astr.gsu.edu/hbase/oscda.html
- HyperPhysics, ondas estacionárias: http://hyperphysics.phy-astr.gsu.edu/hbase/Waves/standw.html
- HyperPhysics, velocidade do som: http://hyperphysics.phy-astr.gsu.edu/hbase/Sound/souspe.html
- HyperPhysics, intensidade sonora: http://hyperphysics.phy-astr.gsu.edu/hbase/Sound/intens.html
- HyperPhysics, efeito Doppler: http://hyperphysics.phy-astr.gsu.edu/hbase/Sound/dopp.html
- Wikipédia, Canhão da Nazaré: https://pt.wikipedia.org/wiki/Canh%C3%A3o_da_Nazar%C3%A9
- Wikipedia (em inglês), Millennium Bridge, London: https://en.wikipedia.org/wiki/Millennium_Bridge,_London
- Simulação PhET «Simulador de Onda numa Corda»: https://phet.colorado.edu/pt/simulations/wave-on-a-string
- Simulação PhET «Intro das Ondas»: https://phet.colorado.edu/pt/simulations/waves-intro
- Simulação PhET «Massas e Molas: Básico»: https://phet.colorado.edu/pt/simulations/masses-and-springs-basics
- Simulação PhET «Laboratório do Pêndulo»: https://phet.colorado.edu/pt/simulations/pendulum-lab
