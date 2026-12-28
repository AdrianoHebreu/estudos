# 08 Termodinâmica

A termodinâmica estuda a temperatura, o calor e as transformações de energia que eles permitem: o café que arrefece, a ponte que cresce no verão, o gelo que derrete, o motor de um carro, o frigorífico da cozinha e a bomba de calor que aquece uma casa. Neste módulo vês a temperatura e as escalas, a dilatação, o calor e as mudanças de estado, as formas de transferir calor, o gás ideal e a sua interpretação microscópica, a primeira lei (a conservação da energia com calor) e a segunda lei, que explica porque é que nenhuma máquina térmica pode aproveitar todo o calor que recebe.

Vais precisar da energia e da potência (módulo 03) e da pressão (módulo 07). Para a teoria cinética, das ideias de momento linear (módulo 04).

## Temperatura, equilíbrio térmico e escalas

A temperatura mede o grau de agitação das partículas de um corpo: num gás, é proporcional à energia cinética média das moléculas. Dois corpos a temperaturas diferentes, postos em contacto, trocam energia até ficarem à mesma temperatura: atingem o equilíbrio térmico. A lei zero da termodinâmica diz que, se A e B estão ambos em equilíbrio térmico com C, então A e B estão em equilíbrio entre si. É por isso que um termómetro funciona: entra em equilíbrio com o corpo e mostra a sua própria temperatura.

Na escala Celsius, 0 °C e 100 °C correspondem à fusão do gelo e à ebulição da água à pressão normal. A escala absoluta, em kelvin, começa no zero absoluto, a temperatura mais baixa possível:

    T (K) = θ (°C) + 273,15

| Situação | Kelvin | Graus Celsius |
|---|---|---|
| zero absoluto | 0 K | −273,15 °C |
| ebulição do azoto líquido | 77 K | −196 °C |
| fusão do gelo | 273,15 K | 0 °C |
| corpo humano | 310 K | 37 °C |
| ebulição da água (1 atm) | 373,15 K | 100 °C |

Uma diferença de 1 K é igual a uma diferença de 1 °C, por isso ΔT tem o mesmo valor nas duas escalas. Desde 2019, o kelvin é definido fixando o valor exato da constante de Boltzmann, k_B = 1,380 649 × 10⁻²³ J/K.

**ATENÇÃO:** nas fórmulas dos gases e das máquinas térmicas usa sempre a temperatura em kelvin. Só nas diferenças de temperatura (ΔT) podes usar graus Celsius.

## Dilatação térmica

Quase todos os materiais aumentam de tamanho quando aquecem, porque as partículas vibram mais e afastam-se em média umas das outras. Para variações de temperatura moderadas, a variação do comprimento é proporcional ao comprimento inicial e à variação de temperatura:

    ΔL = α·L₀·ΔT          ΔV = β·V₀·ΔT

α é o coeficiente de dilatação linear e β o volumétrico (1/K); num sólido, β ≈ 3α.

| Material | α (× 10⁻⁶ /K) |
|---|---|
| alumínio | 25 |
| cobre | 17 |
| aço e ferro | 12 |
| betão e tijolo (aproximado) | 12 |
| vidro comum | 9 |
| vidro Pyrex | 3 |

Valores do OpenStax. O betão armado funciona porque o aço e o betão dilatam quase o mesmo. Um vidro comum pode partir com um choque térmico (uma parte dilata e a outra não); o Pyrex dilata três vezes menos e aguenta melhor. A água é uma exceção: entre 0 °C e 4 °C contrai quando aquece, e é mais densa a 4 °C. Por isso os lagos gelam de cima para baixo e a água do fundo fica líquida.

### Exemplo resolvido: a dilatação de uma ponte

A Ponte 25 de Abril tem 2277 m de comprimento. Se um tabuleiro de aço com esse comprimento passasse de uma noite de inverno para uma tarde de verão, com uma variação de 30 °C (valor plausível), quanto cresceria?

    ΔL = α·L₀·ΔT = 12 × 10⁻⁶ × 2277 × 30 = 0,82 m

Verificação: quase um metro numa estrutura de mais de dois quilómetros, cerca de 0,04%. É por isso que as pontes têm juntas de dilatação, que deixam o tabuleiro crescer e encolher sem se deformar.

## Calor e capacidade térmica mássica

Calor é energia transferida de um corpo para outro por causa de uma diferença de temperatura. Um corpo não «tem» calor: tem energia interna, U, a soma das energias das suas partículas. O calor (Q, em joules) é energia em trânsito. Para aquecer um corpo sem mudar de estado:

    Q = m·c·ΔT

c é a capacidade térmica mássica (J/(kg·K)): a energia para aquecer 1 kg em 1 K.

| Substância | c (J/(kg·K)) |
|---|---|
| água (líquida) | 4186 |
| gelo | 2090 |
| alumínio | 900 |
| vidro | 840 |
| ferro e aço | 452 |
| cobre | 387 |

A água tem uma capacidade térmica mássica muito alta: aquece e arrefece devagar. Por isso o mar suaviza o clima das zonas costeiras, com invernos mais amenos e verões mais frescos do que no interior. A caloria, uma unidade antiga, vale cerca de 4,19 J; as «calorias» dos rótulos dos alimentos são quilocalorias.

Num sistema isolado, a energia que uns corpos perdem é a que os outros ganham: ΣQ = 0, com Q positivo para quem recebe e negativo para quem cede. É o princípio da calorimetria.

### Exemplo resolvido: a chaleira elétrica

Queres aquecer 1,5 L de água (1,5 kg) de 15 °C até 100 °C numa chaleira de 2000 W. Quanta energia é precisa e quanto tempo demora, se não houver perdas?

    Q = m·c·ΔT = 1,5 × 4186 × 85 = 5,34 × 10⁵ J
    t = Q / P = 5,34 × 10⁵ / 2000 = 267 s ≈ 4,4 min

Verificação: J / (J/s) = s. Na prática demora um pouco mais, porque parte da energia aquece a própria chaleira e o ar.

## Mudanças de estado e calor latente

Quando um corpo muda de estado (fusão, solidificação, vaporização, condensação), a temperatura fica constante enquanto a mudança decorre: a energia recebida serve para quebrar ligações entre as partículas, não para as agitar mais. A energia por quilograma é o calor latente L:

    Q = m·L

Para a água, o calor latente de fusão é L_f = 334 kJ/kg e o de vaporização L_v = 2256 kJ/kg (valores do OpenStax). Vaporizar água gasta quase sete vezes mais energia do que derretê-la. A evaporação arrefece: o suor tira energia à pele quando evapora.

A temperatura de ebulição depende da pressão. No alto da Torre, na Serra da Estrela, a pressão atmosférica é cerca de 80 kPa e a água ferve a cerca de 93 °C (estimativa com a atmosfera-padrão). Numa panela de pressão acontece o contrário: a pressão maior faz a água ferver acima de 100 °C e a comida coze mais depressa.

### Exemplo resolvido: do congelador ao copo

Que energia é precisa para transformar 0,50 kg de gelo a −10 °C em água a 20 °C?

    aquecer o gelo até 0 °C:    Q₁ = 0,50 × 2090 × 10 = 1,05 × 10⁴ J
    fundir o gelo a 0 °C:       Q₂ = 0,50 × 334 000 = 1,67 × 10⁵ J
    aquecer a água até 20 °C:   Q₃ = 0,50 × 4186 × 20 = 4,19 × 10⁴ J
    total:                      Q = 2,19 × 10⁵ J

Verificação: a fusão é a parcela maior, três quartos do total. Para vaporizar o mesmo meio quilograma de água a 100 °C seriam precisos 1,13 × 10⁶ J, cinco vezes mais do que todo este processo.

## Transferência de calor

O calor passa de um corpo quente para um frio por três mecanismos.

**Condução.** As partículas mais agitadas passam energia às vizinhas, sem se deslocarem. Numa parede de área A e espessura d, com uma diferença de temperatura ΔT entre as faces, a potência transferida é:

    P = k·A·ΔT / d

k é a condutividade térmica (W/(m·K)). Os metais conduzem muito bem; o ar parado conduz muito mal, e por isso os isolantes (lã de vidro, poliestireno expandido, cortiça) são materiais cheios de pequenas bolsas de ar.

| Material | k (W/(m·K)) |
|---|---|
| cobre | 390 |
| aço | 80 |
| vidro | 0,84 |
| betão e tijolo | 0,84 |
| água | 0,6 |
| madeira | 0,08 a 0,16 |
| cortiça e lã de vidro | 0,042 |
| poliestireno expandido | 0,035 |
| ar parado | 0,023 |

**Convecção.** Num fluido, a parte aquecida fica menos densa, sobe e é substituída por fluido mais frio. É assim que um radiador aquece uma sala, que a água ferve numa panela e que se forma a brisa do mar.

**Radiação.** Todos os corpos emitem radiação eletromagnética (módulo 12), mesmo no vazio: é assim que nos chega a energia do Sol. A potência emitida é P = e·σ·A·T⁴ (lei de Stefan-Boltzmann), com σ = 5,67 × 10⁻⁸ W/(m²·K⁴), T em kelvin e a emissividade e entre 0 e 1. Um corpo à temperatura T num ambiente a T_amb troca em termos líquidos P = e·σ·A·(T⁴ − T_amb⁴). O corpo humano (pele a cerca de 33 °C, 1,8 m², e ≈ 0,97) perde assim cerca de 140 W para uma sala a 20 °C (valores aproximados). Uma garrafa-termo combate os três mecanismos: vácuo entre as paredes (sem condução nem convecção) e paredes espelhadas (pouca radiação).

### Exemplo resolvido: a parede de uma casa no inverno

Uma parede de tijolo com 10 m² e 20 cm de espessura separa uma sala a 20 °C do exterior a 5 °C. Que potência se perde por condução? E se a parede tiver também 5 cm de poliestireno expandido?

    só tijolo:   P = k·A·ΔT / d = 0,84 × 10 × 15 / 0,20 = 630 W
    com isolamento, as resistências d/k somam-se (por m²):
                 d₁/k₁ + d₂/k₂ = 0,20/0,84 + 0,05/0,035 = 0,238 + 1,43 = 1,67 m²·K/W
                 P = A·ΔT / 1,67 = 10 × 15 / 1,67 = 90 W

Verificação: 5 cm de isolante dividem as perdas por 7. As contas ignoram as camadas de ar junto às faces da parede, que também isolam, por isso os valores reais são menores; mas a comparação mantém-se. Pela mesma razão, uma janela de vidro duplo, com uma camada de ar entre os vidros, perde muito menos do que uma de vidro simples.

## Gás ideal e teoria cinética

Um gás a baixa pressão comporta-se aproximadamente como um gás ideal, que obedece a:

    p·V = n·R·T   ou   p·V = N·k_B·T

p é a pressão (Pa), V o volume (m³), n a quantidade de matéria (mol, n = m/M, com M a massa molar), R = 8,314 J/(mol·K), T a temperatura em kelvin, N o número de moléculas e k_B = R/N_A a constante de Boltzmann. Uma mole de gás a 0 °C e 1 atm ocupa 22,4 L. Com n constante, p·V/T não muda: a temperatura constante, p·V é constante (lei de Boyle); a pressão constante, V é proporcional a T; a volume constante, p é proporcional a T.

**Teoria cinética.** Um gás é um enorme número de moléculas em movimento desordenado, que chocam elasticamente com as paredes. Cada choque transfere momento linear (módulo 04) à parede, e a soma de todos dá a pressão. Combinando isto com p·V = N·k_B·T, obtém-se a interpretação microscópica da temperatura:

    Ec média = (3/2)·k_B·T          v_rms = √(3·R·T / M)

A energia cinética média de translação de cada molécula é proporcional à temperatura absoluta. v_rms é a raiz da velocidade quadrática média. Para o azoto do ar (M = 0,028 kg/mol) a 20 °C, v_rms = √(3 × 8,314 × 293 / 0,028) = 511 m/s, mais do que a velocidade do som; o hélio, mais leve, anda a cerca de 1350 m/s.

### Exemplo resolvido: um pneu ao sol

Um pneu tem ar a 3,0 bar de pressão absoluta (cerca de 2,0 bar no manómetro) a 20 °C. Depois de uma viagem ao sol, o ar está a 50 °C. Supõe que o volume não muda. Qual é a nova pressão?

    p₂ = p₁ · T₂ / T₁ = 3,0 × 323,15 / 293,15 = 3,3 bar (absoluta)

Verificação: a temperatura em kelvin subiu 10%, e a pressão também. É por isso que a pressão dos pneus se mede a frio. Se usasses graus Celsius, a pressão subiria 150%, o que é absurdo.

## Primeira lei da termodinâmica e processos

A energia interna de um sistema pode mudar de duas formas: recebendo calor ou trocando trabalho. A primeira lei é a conservação da energia:

    ΔU = Q − W

Q é o calor recebido pelo sistema (positivo se entra) e W o trabalho realizado pelo sistema (positivo quando o gás se expande e empurra o exterior). Num gás ideal, U só depende da temperatura: U = (3/2)·n·R·T para um gás monoatómico (hélio, árgon) e U = (5/2)·n·R·T para um diatómico como o ar, à temperatura ambiente.

**NOTA:** no secundário, em Portugal, escreve-se muitas vezes ΔU = W + Q, com W o trabalho recebido pelo sistema. É a mesma lei com outra convenção de sinal para o trabalho: confirma sempre qual está a ser usada.

A pressão constante, o trabalho do gás é W = p·ΔV. Em geral, W é a área debaixo da curva do processo num diagrama p-V. Com as capacidades térmicas molares C_v (a volume constante: (3/2)·R num gás monoatómico, (5/2)·R num diatómico) e C_p = C_v + R:

| Processo | Condição | Trabalho do gás | Calor recebido | Variação de U |
|---|---|---|---|---|
| isobárico | pressão constante | p·ΔV = n·R·ΔT | n·C_p·ΔT | n·C_v·ΔT |
| isocórico | volume constante | 0 | n·C_v·ΔT | igual a Q |
| isotérmico | temperatura constante | n·R·T·ln(V₂/V₁) | igual a W | 0 |
| adiabático | sem trocas de calor | igual a −ΔU | 0 | n·C_v·ΔT |

### Exemplo resolvido: ar aquecido a pressão constante

Um cilindro com um êmbolo livre contém 0,50 mol de ar, que é aquecido de 20 °C até 80 °C a pressão constante. Calcula o trabalho, a variação de energia interna e o calor.

    W = n·R·ΔT = 0,50 × 8,314 × 60 = 249 J
    ΔU = n·(5/2)·R·ΔT = 0,50 × 2,5 × 8,314 × 60 = 624 J
    Q = ΔU + W = 873 J

Verificação: Q = n·(7/2)·R·ΔT = 873 J, o mesmo. Só 29% do calor recebido saiu como trabalho; o resto ficou no gás como energia interna.

Num processo adiabático rápido, como a compressão do ar numa bomba de bicicleta, o trabalho recebido aquece o gás: a bomba fica quente. Para o ar, p·V^γ é constante, com γ = C_p/C_v = 1,4. Comprimir ar a 20 °C para metade do volume, sem trocas de calor, leva-o a 293 × 2^0,4 = 387 K, ou seja, 114 °C. Os motores a gasóleo usam este efeito: o combustível inflama-se sozinho no ar muito comprimido.

## Segunda lei, máquinas térmicas e entropia

A primeira lei não proíbe que o calor passe sozinho de um corpo frio para um quente, nem que uma máquina transforme todo o calor em trabalho. Quem o proíbe é a segunda lei, que se pode enunciar de duas formas equivalentes:

- o calor não passa espontaneamente de um corpo frio para um corpo quente (Clausius);
- nenhuma máquina que funcione em ciclo pode transformar integralmente em trabalho o calor que recebe de uma fonte (Kelvin e Planck).

**Máquinas térmicas.** Um motor recebe o calor Q_q de uma fonte quente, realiza o trabalho W e rejeita o calor Q_f para uma fonte fria (o ar, um rio). Por ciclo, W = Q_q − Q_f, e o rendimento é:

    η = W / Q_q = 1 − Q_f / Q_q

Em 1824, Sadi Carnot propôs um ciclo ideal e reversível, hoje chamado ciclo de Carnot, com o maior rendimento possível para uma máquina que trabalhe entre duas temperaturas:

    η_Carnot = 1 − T_f / T_q   (temperaturas em kelvin)

Numa central térmica com vapor a 550 °C e o condensador a 30 °C, η_Carnot = 1 − 303 / 823 = 63%; as centrais reais ficam bem abaixo deste limite.

**Frigoríficos e bombas de calor.** São máquinas térmicas a funcionar ao contrário: gastam trabalho W para tirar calor Q_f de um sítio frio e entregar Q_q = Q_f + W num sítio quente. Mede-se a eficácia pelo coeficiente de desempenho (COP):

    frigorífico:      COP = Q_f / W     no máximo T_f / (T_q − T_f)
    bomba de calor:   COP = Q_q / W     no máximo T_q / (T_q − T_f)

### Exemplo resolvido: o frigorífico e a bomba de calor

O interior de um frigorífico está a 4 °C e a cozinha a 22 °C. Uma bomba de calor aquece uma casa com piso radiante a 35 °C, tirando calor ao ar exterior a 7 °C.

    frigorífico:     COP máx = 277,15 / (295,15 − 277,15) = 15,4
    bomba de calor:  COP máx = 308,15 / (308,15 − 280,15) = 11,0

Os aparelhos reais ficam muito abaixo destes limites. Uma bomba de calor com COP = 3,5 (um valor típico, aproximado) que entregue 7,0 kW de calor à casa gasta só 7,0 / 3,5 = 2,0 kW de eletricidade; os outros 5,0 kW vêm do ar exterior. Um aquecedor elétrico de resistência tem COP = 1: para os mesmos 7,0 kW gastaria 7,0 kW. Não há violação da conservação da energia: a bomba de calor não cria energia, transporta-a.

**Entropia.** A segunda lei tem uma forma geral com uma grandeza nova, a entropia S. Quando um corpo recebe reversivelmente um calor Q a uma temperatura T constante, a sua entropia aumenta ΔS = Q/T (J/K). Fundir 1 kg de gelo a 0 °C aumenta a entropia da água em 334 000 / 273,15 = 1,22 × 10³ J/K. Quando 1000 J passam de um corpo a 300 K para outro a 280 K, o primeiro perde 1000/300 = 3,33 J/K e o segundo ganha 1000/280 = 3,57 J/K: a entropia total aumenta. A segunda lei diz que a entropia total de um sistema isolado nunca diminui. Microscopicamente, a entropia mede o número de maneiras de arrumar as partículas com a mesma energia: os processos espontâneos vão de estados arrumados para estados mais desarrumados, e é isso que dá um sentido ao tempo (o café arrefece, nunca aquece sozinho).

## Resumo das fórmulas

| Fórmula | Significado | Unidades |
|---|---|---|
| T = θ + 273,15 | temperatura absoluta | K |
| ΔL = α·L₀·ΔT | dilatação linear | m |
| Q = m·c·ΔT | calor para mudar a temperatura | J |
| Q = m·L | calor latente (mudança de estado) | J |
| P = k·A·ΔT/d | condução | W |
| P = e·σ·A·T⁴ | radiação (Stefan-Boltzmann) | W |
| p·V = n·R·T | gás ideal | Pa·m³ = J |
| Ec média = (3/2)·k_B·T | energia cinética média de uma molécula | J |
| v_rms = √(3·R·T/M) | velocidade quadrática média | m/s |
| ΔU = Q − W | primeira lei (W feito pelo sistema) | J |
| W = p·ΔV | trabalho a pressão constante | J |
| η = W/Q_q = 1 − Q_f/Q_q | rendimento de uma máquina térmica | sem unidades |
| η_Carnot = 1 − T_f/T_q | rendimento máximo | sem unidades |
| COP = Q_f/W e COP = Q_q/W | frigorífico e bomba de calor | sem unidades |
| ΔS = Q/T | variação de entropia (T constante, processo reversível) | J/K |

## Erros comuns

| Erro | Porque acontece | Como evitar |
|---|---|---|
| usar graus Celsius em p·V = n·R·T ou no rendimento de Carnot | o termómetro mostra °C | passa sempre para kelvin; só ΔT pode ficar em °C |
| dizer que um corpo «tem calor» | a linguagem do dia a dia | um corpo tem energia interna; calor é energia em trânsito |
| esquecer a mudança de estado nas contas de calorimetria | só se usa Q = m·c·ΔT | durante a fusão ou a ebulição a temperatura não muda: usa Q = m·L |
| trocar o sinal do trabalho na primeira lei | há duas convenções | diz se W é feito pelo sistema (ΔU = Q − W) ou recebido (ΔU = W + Q) |
| achar que um COP maior do que 1 viola a conservação da energia | parece sair mais energia do que entra | a bomba de calor transporta calor do exterior; a energia total conserva-se |
| achar que uma máquina melhor pode chegar a 100% de rendimento | é só uma questão de engenharia | a segunda lei limita-o a 1 − T_f/T_q |

## Experiência

Mede a capacidade térmica mássica da água com uma chaleira elétrica e uma balança de cozinha. Lê a potência na etiqueta da chaleira (por exemplo 2000 W), pesa 1,0 kg de água, mede a temperatura inicial com um termómetro de cozinha e cronometra o tempo até chegar a perto de 90 °C (antes de ferver). Calcula c = P·t / (m·ΔT). Deves obter um valor um pouco acima de 4186 J/(kg·K), porque parte da energia aquece a chaleira e se perde para o ar. Cuidado com a água quente.

Para o calor latente, põe a mesma massa de gelo e de água fria em dois copos iguais, numa sala quente, e regista a temperatura de cada um de 5 em 5 minutos: o copo com gelo fica a 0 °C até o gelo derreter todo, enquanto o outro aquece logo.

Nas simulações PhET «Introdução aos Gases» e «Gas Properties» (título em inglês na página portuguesa) mudas o volume, a temperatura e o número de partículas e vês a pressão; em «Estado da Matéria» vês o que acontece às partículas numa mudança de estado; em «Formas e transformações de energia» segues a energia num aquecimento.

## Exercícios

**PRATICAR:** exercícios 33 a 36 do módulo 14 (escalas, dilatação e um termoacumulador; calorimetria com gelo; um gás num cilindro e a primeira lei; e uma bomba de calor com a segunda lei). As soluções estão no módulo 16.

## Fontes e leituras

- OpenStax, University Physics, volume 2, capítulo 1 (temperatura e calor): https://openstax.org/books/university-physics-volume-2/pages/1-introduction
- OpenStax, University Physics, volume 2, capítulo 2 (teoria cinética dos gases): https://openstax.org/books/university-physics-volume-2/pages/2-introduction
- OpenStax, University Physics, volume 2, capítulo 3 (primeira lei da termodinâmica): https://openstax.org/books/university-physics-volume-2/pages/3-introduction
- OpenStax, University Physics, volume 2, capítulo 4 (segunda lei da termodinâmica): https://openstax.org/books/university-physics-volume-2/pages/4-introduction
- OpenStax, University Physics, volume 2, secção 1.6 (mecanismos de transferência de calor, com a tabela de condutividades): https://openstax.org/books/university-physics-volume-2/pages/1-6-mechanisms-of-heat-transfer
- HyperPhysics, dilatação térmica: http://hyperphysics.phy-astr.gsu.edu/hbase/thermo/thexp.html
- HyperPhysics, capacidade térmica mássica: http://hyperphysics.phy-astr.gsu.edu/hbase/thermo/spht.html
- HyperPhysics, transferência de calor: http://hyperphysics.phy-astr.gsu.edu/hbase/thermo/heatra.html
- HyperPhysics, lei dos gases ideais: http://hyperphysics.phy-astr.gsu.edu/hbase/Kinetic/idegas.html
- HyperPhysics, primeira lei da termodinâmica: http://hyperphysics.phy-astr.gsu.edu/hbase/thermo/firlaw.html
- HyperPhysics, ciclo de Carnot: http://hyperphysics.phy-astr.gsu.edu/hbase/thermo/carnot.html
- HyperPhysics, bomba de calor: http://hyperphysics.phy-astr.gsu.edu/hbase/thermo/heatpump.html
- Simulação PhET «Introdução aos Gases»: https://phet.colorado.edu/pt/simulations/gases-intro
- Simulação PhET «Gas Properties»: https://phet.colorado.edu/pt/simulations/gas-properties
- Simulação PhET «Estado da Matéria»: https://phet.colorado.edu/pt/simulations/states-of-matter
- Simulação PhET «Formas e transformações de energia»: https://phet.colorado.edu/pt/simulations/energy-forms-and-changes
