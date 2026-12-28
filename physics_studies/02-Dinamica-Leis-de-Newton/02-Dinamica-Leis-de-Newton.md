# 02 Dinâmica: leis de Newton

No módulo 01 descreveste movimentos sem perguntar porque acontecem. A dinâmica responde a essa pergunta: os corpos aceleram porque atuam sobre eles forças. Neste módulo estudas as três leis de Newton, a diferença entre massa e peso, os diagramas de corpo livre e as forças que vais encontrar em quase todos os problemas (normal, tensão, força elástica e atrito). Depois aplicas tudo ao plano inclinado, a sistemas de corpos ligados por fios e às curvas de estrada.

Precisas dos vetores e das componentes (módulo 00) e das equações do movimento com aceleração constante e da aceleração centrípeta (módulo 01).

## As três leis de Newton

Uma força é uma interação entre dois corpos, que pode mudar o estado de movimento de cada um. É um vetor e mede-se em newtons (N). Isaac Newton publicou as três leis do movimento em 1687.

**Primeira lei (lei da inércia).** Se a força resultante sobre um corpo é nula, o corpo mantém a velocidade: fica em repouso se estava parado, ou continua em movimento retilíneo uniforme. A tendência de um corpo para manter a velocidade chama-se inércia. Os referenciais onde esta lei vale chamam-se referenciais inerciais; para a maioria dos problemas, o chão serve.

**Segunda lei (lei fundamental da dinâmica).** A força resultante sobre um corpo é igual à massa vezes a aceleração:

    ΣF = m·a

ΣF é a soma vetorial de todas as forças que atuam no corpo (N), m a massa (kg) e a a aceleração (m/s²). A aceleração tem a direção e o sentido da força resultante. Um newton é a força que dá a uma massa de 1 kg uma aceleração de 1 m/s²: 1 N = 1 kg·m/s². Para um carro de 1200 kg passar de 0 a 100 km/h em 10 s (a = 2,78 m/s²), a força resultante média tem de ser 1200 × 2,78 = 3,3 × 10³ N.

**Terceira lei (ação e reação).** Quando um corpo A exerce uma força sobre um corpo B, o corpo B exerce sobre A uma força com o mesmo módulo e a mesma direção, mas de sentido oposto. As duas forças do par são da mesma natureza e atuam em corpos diferentes. Quando andas, empurras o chão para trás e o chão empurra-te para a frente.

**ATENÇÃO:** as forças de um par ação-reação nunca se anulam, porque atuam em corpos diferentes. Uma maçã de 0,10 kg é atraída pela Terra com 0,98 N e atrai a Terra com 0,98 N. A maçã acelera a 9,8 m/s²; a Terra, com 5,97 × 10²⁴ kg, acelera 1,6 × 10⁻²⁵ m/s², um valor que nenhum instrumento deteta.

## Massa e peso

A massa mede a inércia de um corpo, a sua resistência a mudar de velocidade. Mede-se em quilogramas e é a mesma em qualquer lugar. O peso é a força com que a Terra (ou outro astro) atrai o corpo:

    P = m·g

P é o peso (N), m a massa (kg) e g a aceleração da gravidade no local (m/s²). Uma pessoa de 60 kg pesa 60 × 9,8 = 588 N na Terra. Na Lua, onde g = 1,62 m/s², pesaria 97 N, mas a massa continuaria a ser 60 kg.

**NOTA:** no dia a dia diz-se «peso 60 quilos», mas o quilograma é unidade de massa. As balanças de casa medem a força com que as empurras e dividem por g para mostrar quilogramas. Num elevador a acelerar, a leitura muda, como vais ver no exercício 10.

## Diagramas de corpo livre e forças comuns

Antes de aplicar a segunda lei, desenha o diagrama de corpo livre: isola o corpo que estudas e desenha só as forças que atuam nele, cada uma como uma seta a partir do corpo. Depois escolhe os eixos (de preferência um deles na direção da aceleração) e escreve ΣF = m·a para cada eixo.

| Força | Direção e sentido | Valor |
|---|---|---|
| peso P | vertical, para baixo | m·g |
| normal N | perpendicular à superfície de apoio, a afastar-se dela | o necessário para o corpo não atravessar a superfície |
| tensão T | ao longo do fio, a puxar o corpo | igual em todo o fio, se o fio e a roldana forem ideais |
| força elástica F | ao longo da mola, contrária à deformação | k·x (lei de Hooke) |
| atrito f | paralela à superfície, contrária ao deslizamento ou à tendência para deslizar | até μs·N (estático) ou μk·N (cinético) |

A lei de Hooke diz que uma mola esticada ou comprimida de x exerce uma força proporcional a x:

    F = −k·x

F é a força elástica (N), k a constante elástica da mola (N/m) e x a deformação, medida a partir do comprimento natural (m). O sinal menos indica que a força se opõe à deformação. A lei vale enquanto a mola não for deformada em excesso.

### Exemplo resolvido: a balança de gancho do mercado

Numa balança de gancho, a mola estica 3,0 cm quando se pendura um saco de fruta de 1,5 kg. Qual é a constante elástica, e quanto estica com um saco de 2,4 kg?

    em equilíbrio: k·x = m·g   →   k = 1,5 × 9,8 / 0,030 = 4,9 × 10² N/m
    com 2,4 kg: x = m·g / k = 2,4 × 9,8 / 490 = 0,048 m = 4,8 cm

Verificação: a deformação é proporcional à massa (2,4 / 1,5 = 1,6, e 3,0 cm × 1,6 = 4,8 cm). É por isso que a escala de uma balança de mola tem divisões igualmente espaçadas.

## Atrito estático e cinético

O atrito aparece quando duas superfícies estão em contacto e uma desliza, ou tende a deslizar, sobre a outra. Enquanto não há deslizamento atua o atrito estático, que se ajusta ao que for preciso até um valor máximo. Quando há deslizamento atua o atrito cinético, praticamente constante:

    fs ≤ μs·N        fk = μk·N

fs e fk são as forças de atrito estático e cinético (N), μs e μk os coeficientes de atrito estático e cinético (sem unidades) e N a força normal (N). Em geral μk é menor do que μs: custa mais pôr um móvel a deslizar do que mantê-lo a deslizar.

| Superfícies | μs | μk |
|---|---|---|
| borracha em betão seco | 1,0 | 0,7 |
| borracha em betão molhado | 0,5 a 0,7 | 0,3 a 0,5 |
| madeira em madeira | 0,5 | 0,3 |
| aço em aço, seco | 0,6 | 0,3 |
| sapatos em gelo | 0,1 | 0,05 |

Os valores são aproximados (tabela 6.1 do OpenStax) e variam muito com o estado das superfícies.

**DICA:** fs = μs·N não é «o» atrito estático, é o seu valor máximo. Um livro parado numa mesa horizontal, sem ninguém a empurrá-lo, tem atrito estático nulo.

## Plano inclinado

Num plano inclinado de um ângulo θ, escolhe o eixo x ao longo do plano e o eixo y perpendicular a ele. O peso decompõe-se em duas componentes:

    Pₓ = m·g·sen θ   (ao longo do plano, para baixo)
    P_y = m·g·cos θ   (perpendicular ao plano)

Como o corpo não salta do plano, N = m·g·cos θ. Sem atrito, a aceleração ao longo do plano é a = g·sen θ. Com atrito cinético, a descer:

    a = g·(sen θ − μk·cos θ)

Um corpo parado começa a deslizar quando a componente do peso ao longo do plano ultrapassa o atrito estático máximo, ou seja, quando tg θ > μs.

### Exemplo resolvido: uma caixa numa rampa de descarga

Uma caixa de 20 kg está numa rampa de madeira inclinada a 30°, com μs = 0,50 e μk = 0,30. Fica parada? Se não, com que aceleração desce?

    tg 30° = 0,58, maior do que μs = 0,50: a caixa desliza
    N = m·g·cos θ = 20 × 9,8 × cos 30° = 170 N
    Pₓ = m·g·sen θ = 20 × 9,8 × sen 30° = 98 N
    fk = μk·N = 0,30 × 170 = 51 N
    a = (98 − 51) / 20 = 2,4 m/s²

Verificação: a fórmula a = g·(sen θ − μk·cos θ) = 9,8 × (0,50 − 0,30 × 0,866) dá os mesmos 2,4 m/s², menos do que os 4,9 m/s² que teria sem atrito. A massa não entra no resultado final.

## Sistemas ligados

Quando dois corpos estão ligados por um fio esticado, movem-se com a mesma aceleração (em módulo). Com um fio e uma roldana ideais (sem massa e sem atrito), a tensão é a mesma nas duas pontas. O método é sempre o mesmo: um diagrama de corpo livre para cada corpo, a segunda lei para cada um e a resolução do sistema de equações.

### Exemplo resolvido: um bloco puxado por um peso

Um bloco de 2,0 kg está numa mesa horizontal (μk = 0,20) e está ligado, por um fio que passa numa roldana na borda da mesa, a um corpo de 1,0 kg pendurado. Qual é a aceleração e qual é a tensão do fio?

    corpo pendurado (m₂):  m₂·g − T = m₂·a
    bloco na mesa (m₁):    T − μk·m₁·g = m₁·a
    somando:  a = (m₂·g − μk·m₁·g) / (m₁ + m₂) = (9,8 − 3,92) / 3,0 = 1,96 m/s²
    T = m₂·(g − a) = 1,0 × (9,8 − 1,96) = 7,8 N

Verificação: a tensão (7,8 N) é menor do que o peso do corpo pendurado (9,8 N), como tem de ser, porque ele acelera para baixo. Sem atrito na mesa a aceleração seria 9,8 / 3,0 = 3,3 m/s².

Na máquina de Atwood, dois corpos de massas m₁ e m₂ ficam pendurados dos dois lados de uma roldana. A aceleração e a tensão são a = (m₁ − m₂)·g / (m₁ + m₂) e T = 2·m₁·m₂·g / (m₁ + m₂). Com 3,0 kg e 2,0 kg, a = 1,96 m/s² e T = 23,5 N.

## Dinâmica do movimento circular

No módulo 01 viste que um corpo em movimento circular uniforme tem uma aceleração centrípeta v²/r. Pela segunda lei, tem de haver uma força resultante dirigida para o centro:

    ΣF (para o centro) = m·v² / r

Esta resultante não é uma força nova: é a soma das forças que já conheces. Num carro numa curva plana é o atrito estático entre os pneus e a estrada; numa pedra a rodar presa num fio é a tensão; na Lua à volta da Terra é a gravidade. Numa curva plana, o atrito máximo μs·m·g limita a velocidade:

    v_máx = √(μs·g·r)

### Exemplo resolvido: uma curva numa estrada nacional

Um carro segue a 90 km/h numa curva plana com 100 m de raio. Que coeficiente de atrito estático é preciso, e qual é a velocidade máxima com piso seco e com piso molhado?

    v = 90 / 3,6 = 25 m/s
    μs·m·g ≥ m·v²/r   →   μs ≥ v² / (g·r) = 25² / (9,8 × 100) = 0,64
    piso seco (μs ≈ 1,0): v_máx = √(1,0 × 9,8 × 100) = 31 m/s = 113 km/h
    piso molhado (μs ≈ 0,5): v_máx = √(0,5 × 9,8 × 100) = 22 m/s = 80 km/h

Verificação: com piso seco há margem; com chuva, 90 km/h já é demais para esta curva. A massa do carro não aparece: um camião e uma mota têm o mesmo limite, se os pneus forem iguais. É por isso que, à chuva, se trava antes da curva e não dentro dela. Nas curvas inclinadas (com sobrelevação), a normal também ajuda a curvar, como vais ver no exercício 12.

**NOTA:** num autocarro que trava, sentes-te empurrado para a frente. No referencial do chão nenhuma força te empurra: o teu corpo tende a manter a velocidade (primeira lei) e o autocarro abranda debaixo de ti. O autocarro a travar não é um referencial inercial. Para usar a segunda lei dentro dele é preciso juntar uma força fictícia, −m·a, que não vem de nenhum corpo; numa curva, essa força fictícia é a chamada força centrífuga. Neste curso usa sempre referenciais inerciais e a força centrífuga não aparece.

## Resumo das fórmulas

| Fórmula | Significado | Unidades |
|---|---|---|
| ΣF = m·a | segunda lei de Newton | N = kg·m/s² |
| P = m·g | peso | N |
| F = −k·x | lei de Hooke | N |
| fs ≤ μs·N | atrito estático (máximo μs·N) | N |
| fk = μk·N | atrito cinético | N |
| Pₓ = m·g·sen θ e N = m·g·cos θ | plano inclinado sem outras forças perpendiculares | N |
| a = g·(sen θ − μk·cos θ) | descida de um plano com atrito | m/s² |
| a = (m₁ − m₂)·g / (m₁ + m₂) | máquina de Atwood | m/s² |
| ΣF = m·v²/r | resultante no movimento circular | N |
| v_máx = √(μs·g·r) | velocidade máxima numa curva plana | m/s |

## Erros comuns

| Erro | Porque acontece | Como evitar |
|---|---|---|
| achar que é precisa uma força para manter a velocidade | no dia a dia há sempre atrito | sem força resultante a velocidade não muda (primeira lei) |
| tratar o peso e a normal como um par ação-reação | numa mesa são iguais e opostos | os pares atuam em corpos diferentes; a reação ao peso é a atração do corpo sobre a Terra |
| escrever sempre N = m·g | é verdade num chão horizontal sem mais forças | escreve a segunda lei na direção perpendicular à superfície |
| usar fs = μs·N quando o corpo está parado | a fórmula parece dar o atrito | μs·N é o máximo; o atrito estático vale só o necessário |
| desenhar a força centrífuga no diagrama de corpo livre | sente-se um empurrão para fora | no referencial do chão a resultante aponta para o centro |
| confundir massa com peso | no dia a dia «pesa-se» em quilos | massa em kg, peso em N, P = m·g |

## Experiência

Mede o coeficiente de atrito estático entre um telemóvel com capa (ou uma borracha) e a capa de um livro grande. Põe o objeto em cima do livro e levanta devagar uma das pontas do livro até o objeto começar a deslizar. Nesse momento, mede com uma régua a altura h da ponta levantada e a distância horizontal b até à ponta que ficou na mesa. Como o deslizamento começa quando tg θ = μs, tens μs = h/b. Se h = 12 cm e b = 30 cm, μs = 0,40 (θ = 22°). Repete cinco vezes e com outras superfícies (papel, tecido, madeira). Põe depois um peso em cima do objeto: o ângulo não muda, porque a normal e o atrito máximo crescem na mesma proporção.

Nas simulações PhET «Forças e Movimento: Noções Básicas», «Plano Inclinado: Forças e Movimento» e «Lei de Hooke» podes aplicar forças, ver os diagramas de forças e mudar o atrito, a inclinação e a constante da mola.

## Exercícios

**PRATICAR:** exercícios 9 a 12 do módulo 14 (segunda lei e peso na Lua, balança num elevador, caixa numa rampa com atrito e curvas planas e inclinadas). As soluções estão no módulo 16.

## Fontes e leituras

- OpenStax, University Physics, volume 1, capítulo 5 (leis de Newton): https://openstax.org/books/university-physics-volume-1/pages/5-introduction
- OpenStax, University Physics, volume 1, capítulo 6 (aplicações das leis de Newton): https://openstax.org/books/university-physics-volume-1/pages/6-introduction
- OpenStax, University Physics, volume 1, secção 6.2 (atrito, com a tabela de coeficientes): https://openstax.org/books/university-physics-volume-1/pages/6-2-friction
- HyperPhysics, leis de Newton: http://hyperphysics.phy-astr.gsu.edu/hbase/Newt.html
- HyperPhysics, atrito: http://hyperphysics.phy-astr.gsu.edu/hbase/frict.html
- HyperPhysics, plano inclinado: http://hyperphysics.phy-astr.gsu.edu/hbase/mincl.html
- HyperPhysics, máquina de Atwood: http://hyperphysics.phy-astr.gsu.edu/hbase/atwd.html
- HyperPhysics, curva inclinada: http://hyperphysics.phy-astr.gsu.edu/hbase/Mechanics/carbank.html
- NASA, ficha da Lua (gravidade à superfície): https://nssdc.gsfc.nasa.gov/planetary/factsheet/moonfact.html
- Simulação PhET «Forças e Movimento: Noções Básicas»: https://phet.colorado.edu/pt/simulations/forces-and-motion-basics
- Simulação PhET «Plano Inclinado: Forças e Movimento»: https://phet.colorado.edu/pt/simulations/ramp-forces-and-motion
- Simulação PhET «Lei de Hooke»: https://phet.colorado.edu/pt/simulations/hookes-law
