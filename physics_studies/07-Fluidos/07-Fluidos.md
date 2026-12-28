# 07 Fluidos

Os líquidos e os gases são fluidos: não têm forma própria, escoam e tomam a forma do recipiente. Porque é que um navio de aço flutua? Porque doem os ouvidos quando mergulhas? Como é que um macaco hidráulico levanta um carro com a força de um braço, e porque é que a água sai mais depressa de uma mangueira quando apertas a ponta? Neste módulo vês a massa volúmica e a pressão, a pressão nos líquidos e na atmosfera, os princípios de Pascal e de Arquimedes e, para os fluidos em movimento, a equação da continuidade e a equação de Bernoulli.

Vais precisar das forças e das leis de Newton (módulo 02) e da conservação da energia (módulo 03): a equação de Bernoulli é a conservação da energia escrita para um fluido.

## Massa volúmica e pressão

A massa volúmica de uma substância é a massa por unidade de volume:

    ρ = m / V

ρ (a letra grega ró) mede-se em kg/m³; m é a massa (kg) e V o volume (m³). 1 g/cm³ = 1000 kg/m³. Em Portugal diz-se muitas vezes «densidade»; em rigor, a densidade relativa é ρ/ρ_água e não tem unidades.

| Substância | Massa volúmica (kg/m³) |
|---|---|
| ar (0 °C, pressão normal) | 1,29 |
| cortiça | 240 |
| gelo | 917 |
| azeite | 920 |
| água (4 °C) | 1000 |
| água do mar | 1030 |
| alumínio | 2700 |
| ferro | 7860 |
| mercúrio | 13 600 |
| ouro | 19 300 |

Valores do OpenStax, a 0 °C exceto onde se indica.

A pressão é a força perpendicular a uma superfície, por unidade de área:

    p = F / A

A unidade SI é o pascal: 1 Pa = 1 N/m². Usam-se também o bar (1 bar = 10⁵ Pa), a atmosfera (1 atm = 101 325 Pa) e o milímetro de mercúrio (1 mmHg = 133 Pa). Num fluido em repouso, a pressão atua em todas as direções e sempre perpendicularmente às superfícies que toca.

Uma pessoa de 60 kg apoiada num só salto agulha de 1,0 cm² faz no chão uma pressão de 60 × 9,8 / 1,0 × 10⁻⁴ = 5,9 × 10⁶ Pa. Com duas sapatilhas de 150 cm² cada, a pressão é 2,0 × 10⁴ Pa, 300 vezes menos. A força (o peso) é a mesma; muda a área.

## Pressão hidrostática

Num líquido em repouso, a pressão aumenta com a profundidade, porque cada camada suporta o peso do líquido que está por cima. Uma coluna de líquido de altura h e área A tem peso ρ·A·h·g, que se distribui pela área A. Somando a pressão p₀ na superfície:

    p = p₀ + ρ·g·h

h é a profundidade abaixo da superfície (m). A pressão depende só da profundidade, não da forma do recipiente nem da quantidade de líquido. É por isso que, em vasos comunicantes, a água fica ao mesmo nível em todos os ramos, e que um depósito de água no alto de um monte dá pressão às torneiras das casas mais abaixo.

### Exemplo resolvido: um mergulho a 10 m

Mergulhas no mar (ρ = 1030 kg/m³) até 10 m de profundidade. À superfície, a pressão atmosférica é 101 325 Pa. Qual é a pressão a que estás sujeito?

    ρ·g·h = 1030 × 9,8 × 10 = 1,01 × 10⁵ Pa
    p = p₀ + ρ·g·h = 1,01 × 10⁵ + 1,01 × 10⁵ = 2,02 × 10⁵ Pa ≈ 2 atm

Verificação: Pa = (kg/m³)·(m/s²)·m = N/m². Cada 10 m de água do mar acrescentam cerca de 1 atm. Os tímpanos sentem a diferença entre a pressão da água e a do ar no ouvido médio, e é por isso que os mergulhadores fazem a manobra de compensação.

**ATENÇÃO:** um mergulhador com garrafa nunca deve subir a suster a respiração. O ar nos pulmões está à pressão da profundidade e, ao subir, expande-se (a lei dos gases do módulo 08): de 10 m até à superfície, o volume quase duplica.

## Pressão atmosférica e manómetros

Vivemos no fundo de um «oceano» de ar. Ao nível do mar, a pressão atmosférica vale cerca de 101 325 Pa = 1 atm. Na experiência de Evangelista Torricelli, no século XVII, enche-se de mercúrio um tubo fechado numa ponta e vira-se ao contrário numa tina: o mercúrio desce até ficar uma coluna de cerca de 760 mm, sustentada pela pressão do ar na tina. É o barómetro de mercúrio:

    h = p_atm / (ρ·g) = 101 325 / (13 600 × 9,8) = 0,760 m

Com água, a coluna teria 10,3 m. Por isso uma bomba que aspira de cima não consegue elevar água mais de cerca de 10 m: quem empurra a água para cima é a atmosfera. A pressão diminui com a altitude: no alto da Torre, na Serra da Estrela (1993 m), a atmosfera-padrão dá cerca de 80 kPa, uns 79% do valor ao nível do mar (o valor real muda com o tempo que faz).

Os manómetros medem quase sempre a pressão manométrica, a diferença em relação à atmosfera: p_man = p − p_atm. Quando a bomba da estação de serviço diz que o pneu tem 2,2 bar, a pressão absoluta lá dentro é cerca de 3,2 bar. Num manómetro de tubo em U com um líquido, a diferença de níveis dá a diferença de pressões: p − p₀ = ρ·g·Δh. Se sopras num tubo em U com água e a diferença de níveis chega a 15 cm, sopraste com 1000 × 9,8 × 0,15 = 1,5 kPa acima da pressão atmosférica. A tensão arterial também é uma pressão manométrica: 120 mmHg são 16 kPa.

## Princípio de Pascal

Uma variação de pressão aplicada num ponto de um fluido em repouso, num recipiente fechado, transmite-se integralmente a todos os pontos do fluido. É o princípio de Pascal, e é a base da prensa e do macaco hidráulicos, dos travões dos carros e das máquinas escavadoras. Com dois êmbolos de áreas A₁ e A₂ ligados por óleo, a pressão é a mesma nos dois:

    F₁ / A₁ = F₂ / A₂,   logo   F₂ = F₁ · A₂ / A₁

A força é multiplicada pela razão das áreas, mas não há energia de graça: o volume de óleo que sai de um lado entra no outro (A₁·d₁ = A₂·d₂), por isso o êmbolo pequeno percorre uma distância muito maior e o trabalho é o mesmo dos dois lados (F₁·d₁ = F₂·d₂).

### Exemplo resolvido: o macaco hidráulico

Os êmbolos de um macaco hidráulico têm 2,0 cm e 20 cm de diâmetro. Que força é preciso fazer no êmbolo pequeno para levantar um carro de 1200 kg? Quanto desce esse êmbolo para o carro subir 10 cm?

    A₂ / A₁ = (20 / 2,0)² = 100
    F₁ = m·g · A₁ / A₂ = 1200 × 9,8 / 100 = 118 N
    d₁ = d₂ · A₂ / A₁ = 0,10 × 100 = 10 m
    pressão no óleo: p = F₂ / A₂ = 11 760 / (π × 0,10²) = 3,7 × 10⁵ Pa ≈ 3,7 bar

Verificação: 118 N é o peso de 12 kg, uma força que se faz com um braço. Os 10 m não se fazem de uma vez: o macaco tem uma válvula e bombeia-se muitas vezes um curso curto.

## Impulsão e princípio de Arquimedes

Um corpo mergulhado num fluido sofre mais pressão em baixo do que em cima, porque a parte de baixo está mais funda. A soma de todas estas forças é uma força vertical para cima, a impulsão. O princípio de Arquimedes diz quanto vale: a impulsão é igual ao peso do fluido deslocado.

    I = ρ_fluido · V_imerso · g

ρ_fluido é a massa volúmica do fluido (não a do corpo) e V_imerso o volume da parte do corpo que está dentro do fluido. Se o peso do corpo for maior do que a impulsão máxima (com o corpo todo submerso), afunda; se for menor, sobe e fica a flutuar com uma parte de fora, de modo que I = P. Para um corpo que flutua:

    V_imerso / V = ρ_corpo / ρ_fluido

Um icebergue tem 917 / 1030 = 89% do volume debaixo de água: daí a expressão «a ponta do icebergue». Um navio de aço flutua porque a sua massa volúmica média (aço mais o ar lá dentro) é menor do que a da água; um submarino e os peixes com bexiga natatória controlam essa média. Um corpo mergulhado parece mais leve: o seu peso aparente é P − I.

### Exemplo resolvido: a pulseira é de ouro?

Uma pulseira tem 50,0 g. Pões um copo com água em cima de uma balança de cozinha e carregas na tara. Mergulhas a pulseira, pendurada por um fio, sem tocar no copo: a balança passa a marcar 2,6 g. Porquê, e de que é feita a pulseira?

A água empurra a pulseira para cima com a impulsão; pela terceira lei de Newton, a pulseira empurra a água para baixo com a mesma força, e a balança mede-a. A leitura em gramas é a massa da água deslocada, e como 1 g de água ocupa 1 cm³:

    V = 2,6 cm³
    ρ = m / V = 50,0 / 2,6 = 19 g/cm³ = 1,9 × 10⁴ kg/m³

Verificação: é compatível com o ouro (19,3 g/cm³). Uma pulseira de latão (8,44 g/cm³) com a mesma massa deslocaria 50,0 / 8,44 = 5,9 g de água, mais do dobro.

## Fluidos em movimento: a equação da continuidade

Para estudar fluidos em movimento usa-se um modelo simples, o fluido ideal: incompressível (ρ constante), sem viscosidade e com escoamento estacionário (a velocidade em cada ponto não muda com o tempo). O caudal é o volume que passa por segundo numa secção de área A:

    Q = A · v   (m³/s)

Como o fluido não se acumula nem desaparece, o caudal é o mesmo em todas as secções de um tubo:

    A₁ · v₁ = A₂ · v₂

Onde o tubo aperta, o fluido acelera. Numa mangueira com 2,0 cm de diâmetro interior e água a 1,5 m/s, o caudal é π × 0,010² × 1,5 = 4,7 × 10⁻⁴ m³/s, cerca de 0,47 L/s (um balde de 10 L enche-se em 21 s). Com uma agulheta de 1,0 cm de diâmetro na ponta, a área fica 4 vezes menor e, se o caudal se mantiver, a água sai a 6,0 m/s.

## Equação de Bernoulli

Ao longo de uma linha de corrente de um fluido ideal, a energia conserva-se. Escrita por unidade de volume, é a equação de Bernoulli:

    p + ½·ρ·v² + ρ·g·h = constante

O primeiro termo é a pressão, o segundo a energia cinética por unidade de volume e o terceiro a energia potencial gravítica por unidade de volume, com h a altura medida para cima (todos em J/m³ = Pa). Três consequências:

- com o fluido parado (v = 0), voltas a ter a pressão hidrostática, p + ρ·g·h = constante;
- à mesma altura, onde o fluido anda mais depressa a pressão é menor (efeito Venturi);
- um furo a uma profundidade h num depósito aberto deixa sair a água com v = √(2·g·h), como um corpo em queda livre (lei de Torricelli): de um furo 2,0 m abaixo da superfície, a 6,3 m/s.

### Exemplo resolvido: um tubo de Venturi

Num tubo horizontal, a água passa de uma secção de 4,0 cm² para outra de 1,0 cm². Na secção larga, a velocidade é 0,50 m/s. Qual é a diferença de pressão entre as duas secções?

    continuidade:  v₂ = v₁ · A₁ / A₂ = 0,50 × 4,0 / 1,0 = 2,0 m/s
    Bernoulli, à mesma altura:
                   p₁ − p₂ = ½·ρ·(v₂² − v₁²) = ½ × 1000 × (2,0² − 0,50²) = 1,9 × 10³ Pa

Verificação: a pressão é maior na parte larga, onde a água anda mais devagar. Dois tubinhos verticais ligados às duas secções mostrariam uma diferença de níveis de água de 1875 / (1000 × 9,8) = 0,19 m. Medindo essa diferença, sabes o caudal: é um medidor de Venturi.

**A asa de um avião.** A asa está inclinada e curvada de modo a desviar o ar para baixo; pela terceira lei de Newton, o ar empurra a asa para cima. Visto pelas pressões, é o mesmo fenómeno: o ar passa mais depressa por cima da asa do que por baixo, e a pressão por cima é menor (Bernoulli liga a velocidade e a pressão ao longo de cada linha de corrente). Um avião de médio curso com cerca de 70 t e 120 m² de asa (valores aproximados) precisa de uma diferença de pressão média de 70 000 × 9,8 / 120 = 5,7 × 10³ Pa entre baixo e cima, só cerca de 6% da pressão atmosférica.

**ATENÇÃO:** a explicação popular de que «o ar de cima tem de percorrer um caminho mais longo no mesmo tempo» está errada: não há nenhuma razão para as duas porções de ar se voltarem a encontrar no bordo de trás da asa, e de facto o ar de cima chega antes.

**NOTA:** os fluidos reais têm atrito interno, a viscosidade η, medida em Pa·s: a 20 °C, 1,0 × 10⁻³ Pa·s para a água, 0,14 Pa·s para o azeite e de 2 a 10 Pa·s para o mel (valores do OpenStax). A viscosidade faz a pressão cair ao longo de um cano, e a velocidades altas o escoamento torna-se turbulento. Nesses casos, Bernoulli é só uma aproximação.

## Resumo das fórmulas

| Fórmula | Significado | Unidades |
|---|---|---|
| ρ = m/V | massa volúmica | kg/m³ |
| p = F/A | pressão | Pa = N/m² |
| p = p₀ + ρ·g·h | pressão hidrostática | Pa |
| p_man = p − p_atm | pressão manométrica | Pa |
| F₁/A₁ = F₂/A₂ | princípio de Pascal (prensa hidráulica) | N/m² |
| I = ρ_fluido·V_imerso·g | impulsão (princípio de Arquimedes) | N |
| V_imerso/V = ρ_corpo/ρ_fluido | fração imersa de um corpo que flutua | sem unidades |
| Q = A·v | caudal | m³/s |
| A₁·v₁ = A₂·v₂ | equação da continuidade | m³/s |
| p + ½·ρ·v² + ρ·g·h = constante | equação de Bernoulli | Pa |
| v = √(2·g·h) | lei de Torricelli | m/s |

## Erros comuns

| Erro | Porque acontece | Como evitar |
|---|---|---|
| usar a massa volúmica do corpo na impulsão | o corpo é o que se está a estudar | a impulsão usa a do fluido e o volume imerso |
| achar que a pressão no fundo depende da quantidade de água | um lago parece «pesar» mais do que um tubo | p = p₀ + ρ·g·h só depende da profundidade |
| esquecer a pressão atmosférica | os manómetros medem a pressão manométrica | diz se o valor é absoluto ou manométrico |
| achar que a prensa hidráulica cria energia | a força sai multiplicada | o êmbolo pequeno percorre mais: F₁·d₁ = F₂·d₂ |
| usar diâmetros em vez de áreas | A₁·v₁ = A₂·v₂ tem áreas | a área é proporcional ao quadrado do diâmetro |
| explicar a asa pelo «tempo de trânsito igual» | aparece em muitos livros antigos | a asa desvia o ar para baixo; a diferença de pressão é a outra face do mesmo efeito |

## Experiência

Mede a massa volúmica de um objeto com a balança de cozinha, como no exemplo da pulseira. Pesa o objeto (uma pedra, uma colher de aço, um anel). Depois pões um copo com água na balança, carregas na tara e mergulhas o objeto pendurado por um fio, sem tocar no copo: a leitura em gramas é o volume em cm³. Divide a massa pelo volume e compara com a tabela (aço e ferro dão perto de 7,9 g/cm³; uma pedra de granito, cerca de 2,7 g/cm³). Com uma balança que só mostra o grama, usa objetos grandes, para que o erro relativo seja pequeno.

Faz três furos numa garrafa de plástico de 1,5 L, uns por cima dos outros, enche-a de água e destapa-a sobre o lava-loiça: o jacto do furo de baixo sai mais depressa, porque a pressão é maior em baixo (v = √(2·g·h)). Para o efeito Venturi, segura duas folhas de papel penduradas lado a lado, a uns 3 cm uma da outra, e sopra entre elas: em vez de se afastarem, juntam-se.

Nas simulações PhET «Sob Pressão», «Flutuabilidade» e «Densidade» mudas o líquido, a profundidade e os objetos e lês as pressões e as forças.

## Exercícios

**PRATICAR:** exercícios 29 a 32 do módulo 14 (pressão num mergulho, uma boia de cortiça, um elevador hidráulico e a água num prédio com a equação de Bernoulli). As soluções estão no módulo 16.

## Fontes e leituras

- OpenStax, University Physics, volume 1, capítulo 14 (mecânica dos fluidos): https://openstax.org/books/university-physics-volume-1/pages/14-introduction
- OpenStax, University Physics, volume 1, secção 14.1 (massa volúmica e pressão, com a tabela de valores): https://openstax.org/books/university-physics-volume-1/pages/14-1-fluids-density-and-pressure
- OpenStax, University Physics, volume 1, secção 14.7 (viscosidade e turbulência): https://openstax.org/books/university-physics-volume-1/pages/14-7-viscosity-and-turbulence
- HyperPhysics, pressão num fluido em repouso: http://hyperphysics.phy-astr.gsu.edu/hbase/pflu.html
- HyperPhysics, princípio de Pascal: http://hyperphysics.phy-astr.gsu.edu/hbase/pasc.html
- HyperPhysics, impulsão: http://hyperphysics.phy-astr.gsu.edu/hbase/pbuoy.html
- HyperPhysics, equação de Bernoulli: http://hyperphysics.phy-astr.gsu.edu/hbase/pber.html
- Simulação PhET «Sob Pressão»: https://phet.colorado.edu/pt/simulations/under-pressure
- Simulação PhET «Flutuabilidade»: https://phet.colorado.edu/pt/simulations/buoyancy
- Simulação PhET «Densidade»: https://phet.colorado.edu/pt/simulations/density
- Simulação PhET «Fluid Pressure and Flow» (título em inglês na página portuguesa): https://phet.colorado.edu/pt/simulations/fluid-pressure-and-flow
