# 13 Física moderna

No fim do século XIX, a mecânica de Newton, a termodinâmica e o eletromagnetismo de Maxwell pareciam explicar quase tudo. Faltavam alguns pormenores: a velocidade da luz era a mesma para todos os observadores, a luz emitida por um corpo quente não seguia as previsões, a luz arrancava eletrões aos metais de uma forma estranha e os átomos emitiam só certas cores. Esses pormenores deram origem a duas revoluções no início do século XX: a relatividade e a física quântica. Neste módulo vês as ideias principais de cada uma, com as contas que se fazem no fim do secundário e no primeiro ano da universidade, e acabas no núcleo atómico e na radioatividade.

Vais precisar da cinemática (módulo 01), da energia (módulo 03), das ondas (módulo 06) e da luz como onda eletromagnética (módulo 12).

## Relatividade restrita

Em 1905, Albert Einstein partiu de dois postulados:

1. As leis da física são as mesmas em todos os referenciais inerciais (os que se movem com velocidade constante uns em relação aos outros).
2. A velocidade da luz no vazio, c, é a mesma para todos os observadores inerciais, seja qual for o movimento da fonte.

O segundo postulado contraria a intuição: se corres atrás de um raio de luz, continuas a vê-lo afastar-se a 299 792 458 m/s. Para isso ser possível, o tempo e o espaço não podem ser absolutos. As consequências dependem do fator de Lorentz:

    γ = 1 / √(1 − v²/c²)

| v | γ |
|---|---|
| 0,1·c | 1,005 |
| 0,6·c | 1,25 |
| 0,8·c | 1,67 |
| 0,99·c | 7,09 |
| 0,995·c | 10,0 |

Para as velocidades do dia a dia, γ é tão próximo de 1 que a mecânica de Newton chega. Mesmo o Alfa Pendular a 220 km/h tem γ − 1 da ordem de 10⁻¹⁴.

**Dilatação do tempo.** Um relógio que se move em relação a ti anda mais devagar. Se entre dois acontecimentos passa um tempo próprio Δt₀ no relógio que os acompanha, tu medes Δt = γ·Δt₀.

**Contração do comprimento.** Um objeto em movimento é mais curto na direção do movimento: L = L₀/γ, em que L₀ é o comprimento próprio, medido em repouso.

**Simultaneidade.** Dois acontecimentos simultâneos para um observador podem não o ser para outro que se mova em relação ao primeiro.

### Exemplo resolvido: os muões dos raios cósmicos

Os raios cósmicos criam muões a cerca de 10 km de altitude. Um muão em repouso vive, em média, 2,2 µs. Se viajar a 0,995·c, que distância percorre?

    sem relatividade: d = v·Δt₀ = 0,995 × 3,00 × 10⁸ × 2,2 × 10⁻⁶ = 656 m
    com relatividade: γ = 10,0, Δt = γ·Δt₀ = 22 µs, d = v·Δt = 6,6 km

Sem a dilatação do tempo, quase nenhum muão chegaria ao chão. Na realidade chegam muitos, e é uma das confirmações experimentais da relatividade. Do ponto de vista do muão, é a atmosfera que fica 10 vezes mais fina.

**NOTA:** os satélites do GPS precisam de correções relativistas. Pela relatividade restrita (velocidade), os relógios a bordo atrasam-se cerca de 7 µs por dia. Pela relatividade geral (gravidade mais fraca lá em cima), adiantam-se cerca de 45 µs por dia. O saldo é de cerca de 38 µs por dia. Sem correção, a posição calculada derivaria vários quilómetros por dia.

## Massa e energia

A consequência mais famosa da relatividade é que a massa é uma forma de energia. Um corpo de massa m em repouso tem uma energia de repouso:

    E₀ = m·c²

Em movimento, a energia total é E = γ·m·c², e a energia cinética é Ec = (γ − 1)·m·c². Para v muito menor do que c, esta expressão dá o ½·m·v² do módulo 03.

### Exemplo resolvido: a energia de um grama

    E₀ = m·c² = 1,0 × 10⁻³ × (3,00 × 10⁸)² = 9,0 × 10¹³ J

É a energia libertada por cerca de 21 mil toneladas de TNT (uma tonelada de TNT vale, por convenção, 4,184 × 10⁹ J). Nas reações químicas a variação de massa é tão pequena que não se mede. Nas reações nucleares é da ordem de 0,1% a 1% da massa, e por isso libertam tanta energia.

## A luz em quanta: o fotão

Em 1900, Max Planck explicou a radiação dos corpos quentes supondo que a energia é trocada em pacotes. Em 1905, Einstein foi mais longe: a própria luz é feita de partículas, os fotões, cada um com energia proporcional à frequência:

    E = h·f = h·c/λ

h é a constante de Planck (6,626 × 10⁻³⁴ J·s). Nas contas atómicas usa-se o eletrão-volt, 1 eV = 1,602 × 10⁻¹⁹ J, e uma combinação muito útil: h·c = 1240 eV·nm.

| Luz | λ | Energia do fotão |
|---|---|---|
| vermelha (linha do hidrogénio) | 656 nm | 1,89 eV |
| verde | 500 nm | 2,48 eV |
| violeta | 400 nm | 3,10 eV |

**O efeito fotoelétrico.** A luz que incide num metal pode arrancar eletrões. A física clássica previa que uma luz mais intensa daria eletrões mais rápidos. Não é o que acontece: abaixo de uma certa frequência não sai nenhum eletrão, por mais intensa que seja a luz, e acima dela a energia dos eletrões depende só da frequência. Einstein explicou-o com os fotões: cada fotão dá a sua energia a um eletrão, que gasta uma parte, a função trabalho W do metal, para sair.

    Ec,máx = h·f − W

A intensidade da luz muda o número de fotões, logo o número de eletrões, mas não a energia de cada um. Foi por este trabalho que Einstein recebeu o Prémio Nobel da Física de 1921.

### Exemplo resolvido: luz violeta no sódio

A função trabalho do sódio é cerca de 2,28 eV. Ilumina-se o sódio com luz de 400 nm.

    E = h·c/λ = 1240 eV·nm / 400 nm = 3,10 eV
    Ec,máx = 3,10 − 2,28 = 0,82 eV

O comprimento de onda limite é λ = 1240 / 2,28 = 544 nm: luz verde, azul ou violeta (λ menor do que 544 nm) arranca eletrões ao sódio, e luz amarela ou vermelha, por mais forte que seja, não arranca nenhum.

## Ondas de matéria

Se a luz, que parecia uma onda, se comporta como partícula, as partículas comportar-se-ão como ondas? Em 1924, Louis de Broglie propôs que sim, com um comprimento de onda dado pelo momento linear p = m·v:

    λ = h/p

Em 1927, experiências com eletrões a refletir num cristal de níquel mostraram figuras de difração, a assinatura de uma onda. Hoje os microscópios eletrónicos usam esse comprimento de onda curto para ver detalhes muito mais pequenos do que os que a luz visível mostra.

### Exemplo resolvido: um eletrão e uma bola

Um eletrão acelerado por uma diferença de potencial de 100 V ganha uma energia cinética de 100 eV. Como Ec = p²/(2m), o seu momento é p = √(2·m·e·V):

    λ = h / √(2·m·e·V) = 6,63 × 10⁻³⁴ / √(2 × 9,11 × 10⁻³¹ × 1,60 × 10⁻¹⁹ × 100) = 1,2 × 10⁻¹⁰ m

São 0,12 nm, da ordem do espaçamento entre átomos num cristal, por isso os eletrões difratam. Uma bola de 145 g a 40 m/s tem λ = h/(m·v) = 1,1 × 10⁻³⁴ m, um valor tão pequeno que nenhuma experiência o deteta. É por isso que não vês bolas a difratar.

**O princípio da incerteza.** Werner Heisenberg mostrou em 1927 que não se pode conhecer ao mesmo tempo, com precisão arbitrária, a posição e o momento de uma partícula: Δx·Δp ≥ ħ/2, com ħ = h/(2π). Não é uma limitação dos aparelhos, é uma propriedade das ondas de matéria. Um eletrão confinado numa região de 0,1 nm (o tamanho de um átomo) tem uma incerteza de velocidade de pelo menos cerca de 6 × 10⁵ m/s.

## O átomo e os espetros

Em 1911, Ernest Rutherford concluiu, a partir de partículas alfa a atravessar uma folha de ouro, que o átomo tem um núcleo minúsculo e positivo, com quase toda a massa, rodeado por eletrões. Mas um eletrão a rodar devia emitir radiação e cair no núcleo. Em 1913, Niels Bohr propôs um modelo para o hidrogénio com órbitas permitidas, em que o eletrão não emite:

Eₙ = −13,6 eV / n², com n = 1, 2, 3, ...

Quando o eletrão passa de um nível para outro de menor energia, emite um fotão com a diferença de energia: h·f = E_inicial − E_final. Por isso cada elemento emite só certas cores, o seu espetro de riscas, que funciona como uma impressão digital (é assim que se sabe de que são feitas as estrelas).

### Exemplo resolvido: a risca vermelha do hidrogénio

Na transição de n = 3 para n = 2:

    ΔE = 13,6 × (1/2² − 1/3²) = 1,89 eV
    λ = 1240 eV·nm / 1,89 eV = 656 nm

É a risca vermelha do espetro do hidrogénio, medida com este valor muito antes do modelo de Bohr. A transição de n = 2 para n = 1 dá 10,2 eV e 122 nm, no ultravioleta.

**NOTA:** o modelo de Bohr acerta nas energias do hidrogénio, mas falha nos outros átomos. A mecânica quântica de Schrödinger e Heisenberg (1925 e 1926) substituiu as órbitas por orbitais, regiões onde é provável encontrar o eletrão. Com o princípio de exclusão de Pauli (dois eletrões não podem ter o mesmo estado quântico), explica a tabela periódica.

## O núcleo e a radioatividade

O núcleo tem Z protões (o número atómico, que define o elemento) e N neutrões. O número de massa é A = Z + N. Isótopos do mesmo elemento têm o mesmo Z e A diferente: o carbono-12 tem 6 neutrões e o carbono-14 tem 8. Os protões repelem-se, mas a força nuclear forte, de curto alcance, mantém o núcleo unido.

A massa de um núcleo é menor do que a soma das massas dos protões e neutrões separados. Essa diferença, o defeito de massa, corresponde pela relação E = m·c² à energia de ligação. No hélio-4 (2 protões e 2 neutrões) é de 28,3 MeV, cerca de 7 MeV por partícula, milhões de vezes mais do que a energia de uma ligação química (alguns eV).

Alguns núcleos são instáveis e transformam-se sozinhos, emitindo radiação:

| Decaimento | O que sai | O que muda no núcleo |
|---|---|---|
| alfa | um núcleo de hélio-4 | Z diminui 2, A diminui 4 |
| beta menos | um eletrão e um antineutrino | um neutrão passa a protão: Z aumenta 1 |
| beta mais | um positrão e um neutrino | um protão passa a neutrão: Z diminui 1 |
| gama | um fotão de alta energia | só baixa a energia do núcleo |

O decaimento é aleatório para cada núcleo, mas previsível para muitos. O período de semidesintegração T½ é o tempo ao fim do qual metade dos núcleos decaiu:

    N = N₀ · (1/2)^(t / T½)

### Exemplo resolvido: datação pelo carbono-14

Os seres vivos trocam carbono com o ambiente e mantêm a mesma proporção de carbono-14. Quando morrem, essa proporção começa a descer, com T½ = 5730 anos. Um pedaço de madeira de um sítio arqueológico tem 25% do carbono-14 de uma madeira atual. Como 25% = (1/2)², passaram dois períodos:

    t = 2 × 5730 = 1,15 × 10⁴ anos

Se restassem 10%, seria t = T½ × log(10) / log(2) = 1,9 × 10⁴ anos.

**Fissão e fusão.** Na fissão, um núcleo pesado (como o urânio-235) parte-se em dois mais leves e liberta cerca de 200 MeV. É o que acontece nas centrais nucleares (Portugal não tem nenhuma central nuclear de produção de eletricidade). Na fusão, núcleos leves juntam-se: no Sol, hidrogénio transforma-se em hélio, e a massa que desaparece é a energia que nos chega como luz.

**ATENÇÃO:** a radioatividade também é natural. O radão é um gás radioativo que sai de rochas como o granito e se pode acumular em casas mal ventiladas, por exemplo em muitas zonas graníticas do Norte e do Centro de Portugal. Arejar a casa reduz a exposição.

## Partículas elementares

Os protões e os neutrões são feitos de quarks. Hoje, o Modelo Padrão descreve a matéria com seis quarks e seis leptões (o eletrão é um deles) e as forças com partículas mediadoras: o fotão (eletromagnética), os gluões (forte) e os bosões W e Z (fraca). O bosão de Higgs, a última peça prevista, foi descoberto em 2012 no CERN, o laboratório europeu de física de partículas, de que Portugal é Estado-membro. A gravidade ainda não cabe nesta descrição.

## Resumo das fórmulas

| Fórmula | Significado | Unidades |
|---|---|---|
| γ = 1 / √(1 − v²/c²) | fator de Lorentz | sem unidades |
| Δt = γ·Δt₀ | dilatação do tempo | s |
| L = L₀/γ | contração do comprimento | m |
| E₀ = m·c² | energia de repouso | J |
| E = h·f = h·c/λ | energia de um fotão | J ou eV |
| Ec,máx = h·f − W | efeito fotoelétrico | J ou eV |
| λ = h/p | comprimento de onda de de Broglie | m |
| Δx·Δp ≥ ħ/2 | princípio da incerteza | J·s |
| Eₙ = −13,6 eV / n² | níveis do hidrogénio (Bohr) | eV |
| N = N₀·(1/2)^(t/T½) | decaimento radioativo | número de núcleos |

## Erros comuns

| Erro | Porque acontece | Como evitar |
|---|---|---|
| achar que a dilatação do tempo é uma ilusão dos relógios | o efeito parece estranho | lembra os muões e o GPS: é medido |
| trocar Δt e Δt₀ | as duas parecem «o tempo» | Δt₀ é o tempo no referencial que acompanha o acontecimento, o mais curto |
| pensar que luz mais intensa dá eletrões mais rápidos | a intuição clássica | a intensidade dá mais fotões; a energia de cada um depende só da frequência |
| misturar eV com J | as duas são energias | usa h·c = 1240 eV·nm para eV e nm; multiplica por 1,602 × 10⁻¹⁹ para passar a J |
| achar que ao fim de dois períodos não resta nada | confundir com uma descida linear | ao fim de cada período resta metade do que havia: 1/2, 1/4, 1/8 |

## Experiência

Com um CD ou DVD velho fazes um espetroscópio caseiro: a superfície funciona como uma rede de difração e separa a luz nas suas cores. Olha, num ângulo rasante, para o reflexo de uma lâmpada fluorescente compacta e depois para o de uma lâmpada de incandescência ou para a luz do dia refletida numa parede (nunca olhes diretamente para o Sol). A luz contínua dá um arco-íris sem falhas; a lâmpada fluorescente mostra riscas coloridas separadas, porque tem vapor de mercúrio, que emite só certas cores, como o hidrogénio do exemplo resolvido.

Nas simulações PhET «Efeito Fotoelétrico» e «Modelos do Átomo de Hidrogénio» podes mudar a cor e a intensidade da luz e ver o que acontece aos eletrões, e comparar o modelo de Bohr com os anteriores.

## Exercícios

**PRATICAR:** exercícios 53 a 56 do módulo 14 (dilatação do tempo, efeito fotoelétrico, comprimento de onda de de Broglie e decaimento radioativo). As soluções estão no módulo 16.

## Fontes e leituras

- OpenStax, University Physics, volume 3, capítulo 5 (relatividade): https://openstax.org/books/university-physics-volume-3/pages/5-introduction
- OpenStax, University Physics, volume 3, capítulo 6 (fotões e ondas de matéria): https://openstax.org/books/university-physics-volume-3/pages/6-introduction
- OpenStax, University Physics, volume 3, capítulo 7 (mecânica quântica): https://openstax.org/books/university-physics-volume-3/pages/7-introduction
- OpenStax, University Physics, volume 3, capítulo 8 (estrutura atómica): https://openstax.org/books/university-physics-volume-3/pages/8-introduction
- OpenStax, University Physics, volume 3, capítulo 10 (física nuclear): https://openstax.org/books/university-physics-volume-3/pages/10-introduction
- HyperPhysics, dilatação do tempo e contração do comprimento: http://hyperphysics.phy-astr.gsu.edu/hbase/Relativ/tdil.html
- HyperPhysics, dualidade onda-partícula: http://hyperphysics.phy-astr.gsu.edu/hbase/mod1.html
- HyperPhysics, período de semidesintegração: http://hyperphysics.phy-astr.gsu.edu/hbase/Nuclear/halfli2.html
- Simulação PhET «Efeito Fotoelétrico»: https://phet.colorado.edu/pt/simulations/photoelectric
- Simulação PhET «Modelos do Átomo de Hidrogénio»: https://phet.colorado.edu/pt/simulations/hydrogen-atom
- CERN, Estados-membros: https://home.cern/about/who-we-are/our-governance/member-states
