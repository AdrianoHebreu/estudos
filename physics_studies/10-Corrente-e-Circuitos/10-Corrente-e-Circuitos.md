# 10 Corrente elétrica e circuitos

Quando carregas no interruptor, a lâmpada acende quase no mesmo instante; a chaleira aquece a água e o telemóvel carrega. Em todos estes casos há cargas em movimento: uma corrente elétrica. Neste módulo vês o que é a corrente e a que velocidade andam de facto os eletrões, a resistência e a lei de Ohm, a potência e a energia que pagas na fatura da luz, as pilhas e baterias reais, as associações de resistências, as leis de Kirchhoff para circuitos com várias malhas, o circuito RC e, no fim, a segurança da instalação elétrica de uma casa.

Vais precisar da diferença de potencial e dos condensadores (módulo 09), da energia e da potência (módulo 03) e do calor (módulo 08), porque uma resistência transforma energia elétrica em energia térmica.

## Corrente elétrica e velocidade de deriva

A corrente elétrica é a quantidade de carga que atravessa uma secção de um condutor por unidade de tempo, I = ΔQ/Δt, em amperes (1 A = 1 C/s). Por convenção, o sentido da corrente é o do movimento das cargas positivas: por fora do gerador, do potencial mais alto para o mais baixo. Nos metais, quem se move são os eletrões, no sentido contrário, mas o efeito é o mesmo. Uma corrente contínua mantém sempre o mesmo sentido (pilhas, baterias); uma corrente alterna inverte o sentido muitas vezes por segundo (a rede elétrica).

Sem diferença de potencial, os eletrões livres de um metal movem-se ao acaso, muito depressa, mas em média não saem do sítio. Com uma diferença de potencial aparece um campo no fio, e a esse movimento ao acaso junta-se um avanço lento, com a velocidade de deriva v_d. Se n é o número de eletrões livres por metro cúbico (no cobre, cerca de 8,5 × 10²⁸, perto de um por átomo) e A a secção do fio:

    I = n·e·A·v_d

### Exemplo resolvido: os eletrões num fio de 2,5 mm²

Um fio de cobre com 2,5 mm² de secção leva uma corrente de 10 A. A que velocidade avançam os eletrões?

    A = 2,5 mm² = 2,5 × 10⁻⁶ m²
    v_d = I / (n·e·A) = 10 / (8,5 × 10²⁸ × 1,602 × 10⁻¹⁹ × 2,5 × 10⁻⁶) = 2,9 × 10⁻⁴ m/s

Menos de 0,3 mm por segundo: um eletrão demora quase uma hora (3,4 × 10³ s) a avançar um metro. A lâmpada acende logo porque o que se propaga depressa, quase à velocidade da luz, é o campo elétrico ao longo do fio, que põe em movimento ao mesmo tempo os eletrões que já lá estão, como a água num cano cheio. Verificação: (C/s) / (m⁻³ × C × m²) = m/s.

## Resistência, lei de Ohm e resistividade

Quando aplicas uma diferença de potencial V a um componente e passa uma corrente I, a resistência é R = V/I, em ohms (1 Ω = 1 V/A). Nos condutores óhmicos, como os metais a temperatura constante, R não depende de V nem de I, e a corrente é proporcional à tensão. É a lei de Ohm, V = R·I, e o gráfico de I em função de V é uma reta. Nem tudo é óhmico: num díodo ou num LED a corrente quase só passa num sentido, e no filamento de uma lâmpada de incandescência a resistência aumenta muito quando ele aquece.

A resistência de um fio depende do material, do comprimento L e da secção A. Um fio mais comprido resiste mais e um fio mais grosso resiste menos, como um cano de água mais largo:

    R = ρ·L / A

ρ é a resistividade do material, em Ω·m. Nos metais, a resistividade aumenta com a temperatura, porque os iões vibram mais e atrapalham mais o avanço dos eletrões: ρ = ρ₀·[1 + α·(T − T₀)], em que α é o coeficiente de temperatura (°C⁻¹) e ρ₀ a resistividade à temperatura T₀, em geral 20 °C. A mesma expressão vale para R.

| Material, a 20 °C | ρ (Ω·m) | α (°C⁻¹) |
|---|---|---|
| prata | 1,59 × 10⁻⁸ | 0,0038 |
| cobre | 1,68 × 10⁻⁸ | 0,0039 |
| alumínio | 2,65 × 10⁻⁸ | 0,0039 |
| tungsténio | 5,60 × 10⁻⁸ | 0,0045 |
| nicrómio | 1,00 × 10⁻⁶ | 0,0004 |
| vidro | 10⁹ a 10¹⁴ | não se aplica |

Os valores são do OpenStax (secção 9.3). O cobre tem a resistividade mais baixa de todos os metais não preciosos, e é por isso o metal dos fios elétricos. O nicrómio, com resistividade alta e quase constante com a temperatura, usa-se em resistências de aquecimento.

### Exemplo resolvido: uma extensão de 10 m

Uma extensão de 10 m tem dois condutores de cobre com 1,5 mm² de secção. A corrente vai por um e volta pelo outro, por isso percorre 20 m de fio. Que resistência tem a extensão, que tensão se perde nela e que potência se dissipa, quando alimenta um aparelho que puxa 10 A? E se os fios aquecerem até 60 °C?

    R = ρ·L / A = 1,68 × 10⁻⁸ × 20 / 1,5 × 10⁻⁶ = 0,224 Ω
    ΔV = R·I = 0,224 × 10 = 2,24 V   (cerca de 1% de 230 V)
    P = R·I² = 0,224 × 10² = 22,4 W
    a 60 °C: R = 0,224 × [1 + 0,0039 × (60 − 20)] = 0,259 Ω   (mais 16%)

Os 22 W aquecem o cabo. Numa extensão de enrolar que fica enrolada, esse calor não escapa e o cabo pode aquecer muito: desenrola-a sempre antes de ligares aparelhos potentes. Verificação: Ω·m × m / m² = Ω.

## Potência e energia elétrica

Quando uma carga Q atravessa uma diferença de potencial V, a energia transferida é Q·V. Por unidade de tempo, isso dá a potência, em watts (1 W = 1 V·A):

    P = V·I = R·I² = V² / R

Numa resistência, toda essa energia se transforma em energia térmica: é o efeito Joule, que aquece a chaleira, o ferro de engomar e o termoacumulador (módulo 08), e também os fios, onde é uma perda. Num motor, a maior parte passa a energia mecânica. A energia é E = P·Δt, e na fatura da eletricidade conta-se em quilowatts-hora (módulo 03): 1 kWh = 1000 W × 3600 s = 3,6 × 10⁶ J.

O elétrico 28, em Lisboa, recebe energia de uma linha aérea a 600 V de corrente contínua. Se numa subida os motores pedirem 60 kW (um valor ilustrativo), a corrente é I = P/V = 60 000 / 600 = 100 A. Para a mesma potência, uma tensão mais alta exige menos corrente e dá menos perdas nos fios, que crescem com R·I².

### Exemplo resolvido: um aquecedor e a fatura da luz

Um aquecedor de 2000 W ligado a 230 V funciona 3 h por dia durante 30 dias. Que corrente puxa, qual é a sua resistência, quanta energia gasta e quanto custa, a um preço de 0,16 € por kWh?

    I = P / V = 2000 / 230 = 8,70 A
    R = V² / P = 230² / 2000 = 26,5 Ω
    E = P·Δt = 2,0 kW × (3 h × 30) = 180 kWh = 6,5 × 10⁸ J
    custo = 180 × 0,16 = 28,80 €

O preço de 0,16 €/kWh é só um exemplo: o teu vem na fatura e depende do tarifário. A fatura real tem ainda uma parte fixa por dia, que depende da potência contratada, e impostos e taxas. Verificação: kW × h = kWh.

## O gerador real: força eletromotriz e resistência interna

Uma pilha, uma bateria ou um gerador transforma outra forma de energia (química, mecânica) em energia elétrica e, por dentro, empurra as cargas positivas do terminal negativo para o positivo. A energia que fornece por unidade de carga é a força eletromotriz ε, em volts (apesar do nome, não é uma força). Num gerador real, as cargas também encontram por dentro uma resistência, a resistência interna r, e parte da energia perde-se aí. Quando o gerador fornece uma corrente I, a tensão entre os terminais é:

    V = ε − r·I

Sem corrente, V = ε: é o que mede um voltímetro ligado só à pilha. Quanto maior a corrente, menor a tensão aos terminais. Com uma resistência exterior R, a corrente é I = ε/(R + r). Em curto-circuito (os terminais ligados por um fio quase sem resistência), V = 0 e a corrente é a máxima, ε/r: os fios e a própria bateria podem aquecer até derreter ou pegar fogo.

### Exemplo resolvido: a bateria do carro ao arrancar

Uma bateria de carro tem ε = 12,6 V e r = 0,020 Ω (valores aproximados). Ao arrancar, o motor de arranque puxa 150 A. Qual é a tensão aos terminais, que potência recebe o motor e quanta se perde dentro da bateria?

    V = ε − r·I = 12,6 − 0,020 × 150 = 9,6 V
    P(motor) = V·I = 9,6 × 150 = 1440 W
    P(perdida) = r·I² = 0,020 × 150² = 450 W
    corrente de curto-circuito: ε / r = 12,6 / 0,020 = 630 A

Confirmação: ε·I = 12,6 × 150 = 1890 W = 1440 W + 450 W. É por isso que as luzes do carro baixam de intensidade durante o arranque, e que um curto-circuito numa bateria de carro é perigoso.

## Associação de resistências

| Associação | O que é igual em todas | Resistência equivalente |
|---|---|---|
| em série | a corrente | R = R₁ + R₂ + … |
| em paralelo | a tensão | 1/R = 1/R₁ + 1/R₂ + … |

Em série, a tensão total divide-se pelas resistências, em proporção com cada uma, e a resistência equivalente é maior do que a maior delas. Em paralelo, a corrente total divide-se pelos ramos, passa mais corrente onde a resistência é menor, e a resistência equivalente é menor do que a menor delas; para duas, R = R₁·R₂/(R₁ + R₂). É ao contrário dos condensadores (módulo 09). Um amperímetro liga-se em série, e tem uma resistência quase nula; um voltímetro liga-se em paralelo, e tem uma resistência muito grande, para não alterarem o circuito.

Numa casa, os aparelhos estão todos em paralelo: cada um recebe os 230 V, funciona de forma independente e pode ser desligado sem afetar os outros. Mas as correntes somam-se. Numa tomada múltipla com um aquecedor de 2000 W e um ferro de engomar de 2400 W, a corrente total é (2000 + 2400) / 230 = 19,1 A, mais do que os 16 A que uma tomada do tipo F aguenta.

## Leis de Kirchhoff

Muitos circuitos não se reduzem a séries e paralelos, por exemplo quando há geradores em ramos diferentes. Resolvem-se com duas leis, ambas consequência de leis de conservação. A lei dos nós (conservação da carga): num nó, a soma das correntes que entram é igual à soma das correntes que saem. A lei das malhas (conservação da energia): ao percorrer qualquer malha fechada, a soma das variações de potencial é zero. Ao percorrer uma malha, uma resistência atravessada no sentido da corrente dá uma variação −R·I, e no sentido contrário +R·I; um gerador atravessado do terminal negativo para o positivo dá +ε, e no sentido contrário −ε. Escolhe um sentido para cada corrente: se no fim alguma te sair negativa, tem o sentido contrário ao que escolheste, e as contas continuam certas.

### Exemplo resolvido: duas baterias a alimentar uma resistência

Entre dois nós, A em cima e B em baixo, há três ramos. No ramo 1, uma bateria de 12 V em série com 3,0 Ω; no ramo 2, uma bateria de 9,0 V em série com 3,0 Ω; no ramo 3, uma resistência de 6,0 Ω. As duas baterias têm o terminal positivo virado para A. Que corrente passa em cada ramo?

Escolhe I₁ e I₂ a subir pelos ramos das baterias e I₃ a descer pela resistência de 6,0 Ω:

    nó A: I₁ + I₂ = I₃
    malha dos ramos 1 e 3: 12 − 3,0·I₁ − 6,0·I₃ = 0, logo I₁ = 4,0 − 2,0·I₃
    malha dos ramos 2 e 3: 9,0 − 3,0·I₂ − 6,0·I₃ = 0, logo I₂ = 3,0 − 2,0·I₃
    no nó: 7,0 − 4,0·I₃ = I₃, logo I₃ = 1,4 A, I₁ = 1,2 A e I₂ = 0,20 A

Verificação: a tensão entre A e B é a mesma pelos três ramos: 6,0 × 1,4 = 8,4 V, 12 − 3,0 × 1,2 = 8,4 V e 9,0 − 3,0 × 0,20 = 8,4 V.

## Circuito RC

Quando ligas um condensador descarregado a uma pilha através de uma resistência, ele não carrega de imediato. No início, toda a tensão da pilha está na resistência e a corrente é ε/R; à medida que a carga se acumula, a tensão no condensador sobe, a da resistência desce e a corrente diminui. O ritmo é dado pela constante de tempo τ = R·C, em segundos (Ω × F = s):

    carga:     q = Q·(1 − e^(−t/τ)), com Q = C·ε, e I = (ε/R)·e^(−t/τ)
    descarga:  q = Q·e^(−t/τ), e a corrente também cai com e^(−t/τ)

Ao fim de τ, 2τ, 3τ e 5τ, a carga chega a 63%, 86%, 95% e 99,3% de Q; na descarga restam 37%, 14%, 5,0% e 0,67%. Na prática, ao fim de 5τ o condensador está carregado (ou descarregado). Os circuitos RC usam-se em temporizadores, no flash das máquinas fotográficas e para alisar a tensão das fontes de alimentação.

**NOTA:** para quem conhece derivadas, a lei das malhas dá ε − R·dq/dt − q/C = 0, cuja solução com q = 0 em t = 0 é a expressão da carga. Também se percebe o significado de τ: se a corrente inicial ε/R se mantivesse, o condensador ficaria carregado em Q/(ε/R) = R·C.

### Exemplo resolvido: um temporizador simples

Um condensador de 10 µF carrega através de uma resistência de 100 kΩ, ligado a uma pilha de 9,0 V. Qual é a constante de tempo, qual é a corrente inicial, e quanto tempo demora a chegar a 90% da carga final?

    τ = R·C = 100 × 10³ × 10 × 10⁻⁶ = 1,0 s
    I₀ = ε / R = 9,0 / 100 × 10³ = 9,0 × 10⁻⁵ A = 90 µA
    1 − e^(−t/τ) = 0,90, logo t = τ·ln 10 = 2,3 s

Verificação: fica entre 2τ (86%) e 3τ (95%), como devia. Trocando a resistência, mudas o tempo: é assim que funcionam os temporizadores mais simples.

## Segurança elétrica em casa

Em Portugal, a rede doméstica é de corrente alterna a 230 V e 50 Hz (400 V entre as fases de uma instalação trifásica). Os 230 V são o valor eficaz: a tensão oscila entre +325 V e −325 V (230 × √2) e repete-se 50 vezes por segundo, com um período de 1/50 = 20 ms (módulo 06). Vais estudar a corrente alterna no módulo 11.

Uma tomada tem três ligações: a fase, que está a 230 V em relação à terra; o neutro (azul), que fecha o circuito; e a terra de proteção (verde e amarela), ligada às partes metálicas dos aparelhos e a um elétrodo enterrado no solo. As tomadas portuguesas são do tipo F (schuko, com os contactos de terra laterais) e aguentam até 16 A; as fichas finas de dois pinos, do tipo C, também encaixam nelas. No quadro elétrico estão as proteções:

| Proteção | O que deteta | O que protege |
|---|---|---|
| disjuntor (ou fusível) | corrente acima do valor nominal, por sobrecarga ou curto-circuito | os fios, que aqueceriam até pegar fogo |
| interruptor diferencial | diferença entre a corrente que vai pela fase e a que volta pelo neutro, acima de um limite que em casa é tipicamente 30 mA | as pessoas: essa diferença é corrente que foge, por exemplo através do teu corpo |
| ligação à terra | uma fase em contacto com a carcaça metálica de um aparelho | as pessoas: a corrente de defeito vai pelo fio de terra e o diferencial desliga |

O diferencial de 30 mA corta tipicamente em menos de 30 ms, antes de a corrente poder pôr o coração em fibrilhação. Tem um botão de teste (T), que deves carregar de vez em quando para confirmar que funciona.

O perigo de um choque depende da corrente que atravessa o corpo, e essa corrente depende da tensão e da resistência do corpo, I = V/R. Segundo o OpenStax, com a pele seca a resistência de uma pessoa pode ser de cerca de 200 kΩ; molhada, de cerca de 10 kΩ. Quanto aos efeitos (valores aproximados, do mesmo livro): 1 mA começa a sentir-se; até 5 mA é desagradável, mas em geral sem perigo; de 5 a 30 mA e mais, a corrente provoca contrações musculares mantidas e a mão pode não conseguir largar o fio; acima de 300 mA, o coração e a respiração param durante o choque.

A 230 V, com a pele seca, I = 230 / 200 000 = 1,2 mA; com a pele molhada, I = 230 / 10 000 = 23 mA, já na zona em que não consegues largar. É por isso que nunca se mexe em aparelhos elétricos com as mãos molhadas ou dentro da banheira. A maior parte das mortes por choque elétrico deve-se à fibrilhação ventricular, um batimento descoordenado do coração.

**ATENÇÃO:** antes de mexer numa tomada ou num candeeiro, desliga o disjuntor desse circuito no quadro e confirma que não há tensão. Nunca abras aparelhos ligados à rede nem fontes de alimentação: os condensadores lá dentro podem continuar carregados depois de desligados.

## Resumo das fórmulas

| Fórmula | Significado | Unidades |
|---|---|---|
| I = ΔQ / Δt | corrente | A = C/s |
| I = n·e·A·v_d | corrente e velocidade de deriva | A |
| V = R·I | lei de Ohm (R constante) | V |
| R = ρ·L / A | resistência de um fio | Ω |
| ρ = ρ₀·[1 + α·(T − T₀)] | variação com a temperatura | Ω·m |
| P = V·I = R·I² = V² / R | potência elétrica | W |
| E = P·Δt | energia (1 kWh = 3,6 × 10⁶ J) | J ou kWh |
| V = ε − r·I | tensão aos terminais de um gerador real | V |
| R = R₁ + R₂ e 1/R = 1/R₁ + 1/R₂ | resistências em série e em paralelo | Ω |
| Σ I(entram) = Σ I(saem) e Σ ΔV = 0 | leis dos nós e das malhas | A e V |
| τ = R·C | constante de tempo | s |
| q = Q·(1 − e^(−t/τ)) | carga de um condensador | C |

## Erros comuns

| Erro | Porque acontece | Como evitar |
|---|---|---|
| confundir potência (kW) com energia (kWh) | aparecem juntas na fatura | kW é o ritmo; kWh é potência vezes tempo |
| pensar que os eletrões andam depressa nos fios | a lâmpada acende logo | o que se propaga depressa é o campo; os eletrões avançam décimas de milímetro por segundo |
| achar que a corrente se gasta ao passar numa lâmpada | gasta-se energia | a corrente que entra é a que sai (lei dos nós); o que diminui é o potencial |
| esquecer a resistência interna | nos exercícios a pilha costuma ser ideal | a tensão aos terminais desce com a corrente: V = ε − r·I |
| somar diretamente resistências em paralelo | em série é assim | em paralelo somam-se os inversos, e o resultado é menor do que a menor |
| achar que 230 V é sempre mortal, ou nunca | o perigo depende das condições | o que conta é a corrente: pele seca ou molhada, caminho pelo corpo, diferencial |

## Experiência

Lê a etiqueta de potência de três aparelhos de casa (por exemplo a chaleira, o carregador do telemóvel e o micro-ondas) e calcula a corrente que cada um puxa a 230 V. Depois lê o contador de eletricidade (os contadores inteligentes mostram a energia em kWh), põe a chaleira a ferver água durante 6 minutos e lê-o de novo: uma chaleira de 2000 W gasta 2,0 kW × 0,10 h = 0,20 kWh, a que se soma o que os outros aparelhos ligados gastaram entretanto. Com um medidor de consumo de tomada, a medida fica mais limpa.

Na simulação PhET «Kit de Construção de Circuitos: DC» monta resistências em série e em paralelo, mede correntes e tensões com o amperímetro e o voltímetro virtuais e confirma as leis de Kirchhoff. As simulações «Lei de Ohm» e «Resistência num condutor» mostram V = R·I e R = ρ·L/A.

## Exercícios

**PRATICAR:** exercícios 41 a 44 do módulo 14 (uma chaleira, o disjuntor e a fatura; um circuito misto com uma bateria real; duas baterias e as leis de Kirchhoff; e a carga e a descarga de um condensador). As soluções estão no módulo 16.

## Fontes e leituras

- OpenStax, University Physics, volume 2, capítulo 9 (corrente e resistência): https://openstax.org/books/university-physics-volume-2/pages/9-introduction
- OpenStax, University Physics, volume 2, capítulo 10 (circuitos de corrente contínua): https://openstax.org/books/university-physics-volume-2/pages/10-introduction
- OpenStax, University Physics, volume 2, secção 9.3 (resistividade e resistência, com a tabela de materiais): https://openstax.org/books/university-physics-volume-2/pages/9-3-resistivity-and-resistance
- OpenStax, University Physics, volume 2, secção 10.6 (instalação doméstica e segurança elétrica): https://openstax.org/books/university-physics-volume-2/pages/10-6-household-wiring-and-electrical-safety
- HyperPhysics, visão microscópica da corrente: http://hyperphysics.phy-astr.gsu.edu/hbase/electric/miccur.html
- HyperPhysics, lei de Ohm e leis das malhas e dos nós: http://hyperphysics.phy-astr.gsu.edu/hbase/electric/ohmlaw.html
- HyperPhysics, resistência e resistividade: http://hyperphysics.phy-astr.gsu.edu/hbase/electric/resis.html
- HyperPhysics, carga de um condensador: http://hyperphysics.phy-astr.gsu.edu/hbase/electric/capchg.html
- Wikipédia (em inglês), tensão, frequência e tomadas por país: https://en.wikipedia.org/wiki/Mains_electricity_by_country
- Wikipédia (em inglês), interruptor diferencial: https://en.wikipedia.org/wiki/Residual-current_device
- Wikipédia (em inglês), elétricos de Lisboa: https://en.wikipedia.org/wiki/Trams_in_Lisbon
- Simulação PhET «Kit de Construção de Circuitos: DC»: https://phet.colorado.edu/pt/simulations/circuit-construction-kit-dc
- Simulação PhET «Lei de Ohm»: https://phet.colorado.edu/pt/simulations/ohms-law
- Simulação PhET «Resistência num condutor»: https://phet.colorado.edu/pt/simulations/resistance-in-a-wire
