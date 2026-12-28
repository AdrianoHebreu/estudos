# 00 Introdução: grandezas, unidades e vetores

A física procura as regras que explicam como as coisas se movem, aquecem, brilham e se atraem, e escreve-as em equações que permitem prever resultados. Este curso vai das grandezas e unidades até à física moderna, em 14 aulas, e foi pensado para quem acabou o secundário ou está no início da universidade. Neste módulo 00 preparas as ferramentas que vais usar em todos os outros: o Sistema Internacional de unidades, os prefixos e a notação científica, os algarismos significativos, as estimativas, a análise dimensional, os vetores e um método para resolver problemas.

Só precisas de álgebra, trigonometria (seno, cosseno e tangente) e gráficos. O cálculo diferencial aparece em notas para quem já o conhece; nenhum exercício obrigatório depende dele.

## O mapa do curso

| Módulo | Tema | Pergunta principal |
|---|---|---|
| 00 | Introdução | como se medem e escrevem as grandezas? |
| 01 | Cinemática | como se descreve um movimento? |
| 02 | Dinâmica: leis de Newton | porque é que os corpos aceleram? |
| 03 | Trabalho e energia | o que se conserva quando algo se move? |
| 04 | Momento linear e colisões | o que acontece num choque ou numa explosão? |
| 05 | Rotação, equilíbrio e gravitação | como rodam os corpos e porque orbitam os planetas? |
| 06 | Oscilações e ondas | como se propagam o som e as vibrações? |
| 07 | Fluidos | porque flutua um barco e voa um avião? |
| 08 | Termodinâmica | o que são o calor e a temperatura? |
| 09 | Eletrostática | como se atraem e repelem as cargas? |
| 10 | Corrente elétrica e circuitos | como funciona um circuito de casa? |
| 11 | Magnetismo e indução | como se produz a eletricidade da rede? |
| 12 | Ondas eletromagnéticas e ótica | o que é a luz e como formam imagens as lentes? |
| 13 | Física moderna | o que mudou com a relatividade e a física quântica? |
| 14 | Exercícios | 56 exercícios, quatro por módulo |
| 15 | Consulta rápida | fórmulas e constantes |
| 16 | Soluções | resoluções e critérios |

## Grandezas e o Sistema Internacional

Uma grandeza física é algo que se pode medir: um comprimento, uma massa, um intervalo de tempo. Cada medição tem um número e uma unidade, e uma sem a outra não serve: dizer que uma mesa mede «2» não diz nada. O Sistema Internacional (SI) define sete unidades de base, e todas as outras escrevem-se a partir delas.

| Grandeza de base | Unidade | Símbolo |
|---|---|---|
| tempo | segundo | s |
| comprimento | metro | m |
| massa | quilograma | kg |
| corrente elétrica | ampere | A |
| temperatura termodinâmica | kelvin | K |
| quantidade de matéria | mole | mol |
| intensidade luminosa | candela | cd |

Desde 2019, todas as unidades do SI são definidas fixando o valor exato de sete constantes da natureza. Por exemplo, a velocidade da luz no vazio vale exatamente c = 299 792 458 m/s, e é isso que define o metro: a distância que a luz percorre em 1/299 792 458 de segundo. O quilograma deixou de ser um cilindro de metal guardado em França e passou a ser definido pela constante de Planck, h = 6,626 070 15 × 10⁻³⁴ J·s. Em Portugal, o Instituto Português da Qualidade (IPQ) é o organismo nacional de metrologia.

As unidades derivadas combinam as de base. As que vais usar mais:

| Grandeza | Unidade | Em unidades de base |
|---|---|---|
| força | newton (N) | kg·m/s² |
| energia e trabalho | joule (J) | N·m = kg·m²/s² |
| potência | watt (W) | J/s |
| pressão | pascal (Pa) | N/m² |
| frequência | hertz (Hz) | 1/s |
| carga elétrica | coulomb (C) | A·s |
| diferença de potencial | volt (V) | J/C |
| resistência elétrica | ohm (Ω) | V/A |

**NOTA:** o símbolo de uma unidade escreve-se em minúsculas, exceto quando vem de um nome próprio (N de Newton, J de Joule, W de Watt). Entre o número e a unidade fica um espaço: 9,8 m/s², e não 9,8m/s². O nome da unidade, por extenso, escreve-se sempre em minúsculas: newton, joule, watt.

## Prefixos e notação científica

Os números da física vão do tamanho de um protão (cerca de 10⁻¹⁵ m) ao raio do Universo observável (cerca de 4 × 10²⁶ m). Por isso escreve-se em notação científica, um número entre 1 e 10 vezes uma potência de 10: 0,000 25 m = 2,5 × 10⁻⁴ m. Os prefixos são atalhos para as potências mais usadas:

| Prefixo | Símbolo | Fator |
|---|---|---|
| giga | G | 10⁹ |
| mega | M | 10⁶ |
| quilo | k | 10³ |
| centi | c | 10⁻² |
| mili | m | 10⁻³ |
| micro | µ | 10⁻⁶ |
| nano | n | 10⁻⁹ |

Para converter, multiplica por fatores que valem 1. Por exemplo, 1 km/h = 1000 m / 3600 s, por isso basta dividir por 3,6 para passar de km/h a m/s.

### Exemplo resolvido: o Alfa Pendular em m/s

O Alfa Pendular da CP tem uma velocidade máxima de 220 km/h. Quanto é em metros por segundo?

    v = 220 km/h = 220 × 1000 m / 3600 s = 61,1 m/s

Verificação: 61 m/s quer dizer que o comboio percorre, num segundo, pouco mais de metade do comprimento de um campo de futebol, o que é plausível para um comboio rápido.

**ATENÇÃO:** antes de substituir numa fórmula, passa todos os dados para unidades SI (metros, quilogramas, segundos). Misturar km/h com metros e segundos é a fonte de erro mais comum nos exercícios.

## Algarismos significativos e incerteza

Nenhuma medição é exata. Uma régua graduada em milímetros não permite afirmar que um lápis mede 14,327 cm; o mais honesto é 14,3 cm. Os algarismos significativos são os algarismos de que tens confiança, mais o último, que é estimado.

| Valor | Algarismos significativos | Porquê |
|---|---|---|
| 14,3 cm | 3 | todos os algarismos contam |
| 0,0052 kg | 2 | os zeros à esquerda só marcam a posição da vírgula |
| 2,50 m | 3 | o zero no fim depois da vírgula indica precisão |
| 3,0 × 10⁸ m/s | 2 | a notação científica mostra a precisão sem ambiguidade |

Regras práticas para os resultados:

- numa multiplicação ou divisão, o resultado fica com o número de algarismos significativos do dado menos preciso;
- numa soma ou subtração, o resultado fica com as casas decimais do dado com menos casas;
- arredonda só no fim, nunca a meio das contas.

### Exemplo resolvido: a área de uma folha

Uma folha mede 12,3 cm por 4,5 cm. A calculadora dá 12,3 × 4,5 = 55,35 cm². Como 4,5 tem só 2 algarismos significativos, o resultado é 55 cm². Escrever 55,35 cm² seria dizer que sabes a área ao centésimo de centímetro quadrado, o que a régua não permite.

## Ordens de grandeza e estimativas

Muitas vezes não precisas de um valor exato, mas de saber se uma coisa vale 10, 1000 ou um milhão. A ordem de grandeza é a potência de 10 mais próxima. Estimar assim (os físicos chamam-lhe um problema de Fermi) serve para verificar resultados e para decidir se vale a pena fazer contas mais finas.

### Exemplo resolvido: quantas vezes bate um coração numa vida?

Supõe 70 batimentos por minuto e uma vida de 80 anos:

    70 × 60 × 24 × 365 × 80 ≈ 2,9 × 10⁹ batimentos

A ordem de grandeza é 10⁹, ou seja, cerca de três mil milhões. Mesmo que o ritmo médio seja 60 ou 80 por minuto, a ordem de grandeza não muda. É isso que torna a estimativa útil.

**DICA:** um ano tem cerca de π × 10⁷ segundos (o valor exato de um ano de 365,25 dias é 31 557 600 s). É uma aproximação fácil de lembrar.

## Análise dimensional

Cada grandeza tem uma dimensão: comprimento [L], massa [M], tempo [T], e outras para a corrente, a temperatura e a quantidade de matéria. Uma equação só pode estar certa se os dois lados tiverem a mesma dimensão. Não se somam metros com segundos.

Confirma, por exemplo, a equação v² = v₀² + 2·a·Δx, que vais ver no módulo 01:

| Termo | Dimensão |
|---|---|
| v² e v₀² | (L/T)² = L²/T² |
| 2·a·Δx | (L/T²) × L = L²/T² |

Os três termos têm a mesma dimensão, por isso a equação pode estar certa. A análise dimensional não prova que uma equação está certa (não deteta um fator 2 em falta), mas deteta muitas erradas.

### Exemplo resolvido: o período de um pêndulo

O período T de um pêndulo simples pode depender do comprimento L do fio e da aceleração da gravidade g. Que combinação dá um tempo? L/g tem dimensão L / (L/T²) = T², por isso √(L/g) tem dimensão de tempo. A fórmula completa, que vais deduzir no módulo 06, é T = 2π·√(L/g). Para L = 1,0 m e g = 9,8 m/s²:

    T = 2π × √(1,0 / 9,8) = 2,0 s

## Vetores

Uma grandeza escalar fica definida por um número e uma unidade: a massa, a temperatura, a energia. Uma grandeza vetorial precisa também de direção e sentido: o deslocamento, a velocidade, a força. Neste curso os vetores aparecem a negrito (**F**) e o seu módulo, que é sempre positivo, sem negrito (F).

Num plano, um vetor **A** que faz um ângulo θ com o eixo x tem componentes:

| Grandeza | Fórmula |
|---|---|
| componente x | Aₓ = A·cos θ |
| componente y | A_y = A·sen θ |
| módulo | A = √(Aₓ² + A_y²) |
| ângulo com o eixo x | tg θ = A_y / Aₓ |

Para somar vetores, somam-se as componentes: se **R** = **A** + **B**, então Rₓ = Aₓ + Bₓ e R_y = A_y + B_y. O produto escalar de dois vetores dá um número: **A**·**B** = A·B·cos θ, em que θ é o ângulo entre eles. Vais usá-lo no trabalho de uma força (módulo 03). O produto vetorial dá outro vetor, perpendicular aos dois, com módulo A·B·sen θ, e aparece no binário (módulo 05) e na força magnética (módulo 11).

### Exemplo resolvido: um passeio de bicicleta

Partes de casa e pedalas 3,0 km para leste e depois 4,0 km para norte. A distância percorrida é 7,0 km, mas o deslocamento é outra coisa: é o vetor que vai do ponto de partida ao de chegada.

    R = √(3,0² + 4,0²) = 5,0 km
    tg θ = 4,0 / 3,0, logo θ = 53° a norte da direção leste

Verificação: o deslocamento (5,0 km) é menor do que a distância percorrida (7,0 km), como tem de ser. Só seriam iguais se o caminho fosse em linha reta.

### Exemplo resolvido: o produto escalar

Puxas uma mala com uma força de 50 N, inclinada 30° em relação ao chão, ao longo de 10 m. O produto escalar da força pelo deslocamento é:

    F·d·cos θ = 50 × 10 × cos 30° = 4,3 × 10² N·m

No módulo 03 vais ver que este produto é o trabalho realizado pela força, em joules.

## Como resolver problemas de física

1. Lê o enunciado duas vezes e diz por palavras tuas o que acontece.
2. Faz um esquema com os eixos, os vetores e os dados.
3. Escreve os dados em unidades SI e o que se pede, com o símbolo.
4. Escolhe o princípio ou a lei que liga os dados ao que se pede.
5. Resolve primeiro com letras e só no fim substitui os números.
6. Verifica as unidades, o sinal e a ordem de grandeza do resultado.

**DICA:** resolver com letras até ao fim tem duas vantagens: vês logo se a unidade está certa, e percebes de que dados depende o resultado (no pêndulo, o período não depende da massa).

## Resumo das fórmulas

| Fórmula | Significado | Unidades |
|---|---|---|
| v(m/s) = v(km/h) / 3,6 | conversão de km/h para m/s | m/s |
| Aₓ = A·cos θ e A_y = A·sen θ | componentes de um vetor | as do vetor |
| A = √(Aₓ² + A_y²) | módulo de um vetor | as do vetor |
| Rₓ = Aₓ + Bₓ e R_y = A_y + B_y | soma de vetores | as dos vetores |
| A·B·cos θ | produto escalar | produto das unidades |
| A·B·sen θ | módulo do produto vetorial | produto das unidades |

## Erros comuns

| Erro | Porque acontece | Como evitar |
|---|---|---|
| substituir km/h numa fórmula com metros e segundos | os dados vêm em unidades do dia a dia | passa tudo para SI antes de substituir |
| escrever o resultado com todos os algarismos da calculadora | parece mais rigoroso | arredonda ao número de algarismos significativos dos dados |
| somar os módulos de dois vetores | confundir vetores com escalares | soma as componentes, depois calcula o módulo |
| usar o ângulo errado no seno e no cosseno | o ângulo foi medido a partir do eixo y | confirma no esquema a partir de que eixo está o ângulo |
| calculadora em radianos | a configuração por omissão varia | confirma que está em graus (DEG) quando os ângulos vêm em graus |

## Experiência

Mede a espessura de uma folha de papel com uma régua comum. Uma folha sozinha é demasiado fina para a régua, por isso mede a espessura de um bloco de 100 folhas (por exemplo, 1,0 cm) e divide por 100: cada folha tem 0,10 mm = 1,0 × 10⁻⁴ m. Repete com 200 folhas e compara. Este truque (medir muitas vezes e dividir) usa-se para medir o período de um pêndulo: cronometra 10 oscilações com o telemóvel e divide por 10. Para um fio de 1,0 m deves obter perto de 2,0 s, e o erro do teu dedo no cronómetro fica dez vezes mais pequeno.

Na simulação PhET «Adição de Vetores» podes somar vetores e ver as componentes a mudar quando rodas cada um.

## Exercícios

**PRATICAR:** exercícios 1 a 4 do módulo 14 (conversões de unidades, algarismos significativos, análise dimensional e soma de vetores). As soluções estão no módulo 16.

## Fontes e leituras

- OpenStax, University Physics, volume 1, capítulo 1 (unidades e medição): https://openstax.org/books/university-physics-volume-1/pages/1-introduction
- OpenStax, University Physics, volume 1, capítulo 2 (vetores): https://openstax.org/books/university-physics-volume-1/pages/2-introduction
- BIPM, o Sistema Internacional de unidades: https://www.bipm.org/en/measurement-units
- BIPM, a brochura do SI: https://www.bipm.org/en/publications/si-brochure
- NIST, valores das constantes físicas (CODATA): https://physics.nist.gov/cuu/Constants/index.html
- Instituto Português da Qualidade: https://www.ipq.pt/
- Simulação PhET «Adição de Vetores»: https://phet.colorado.edu/pt/simulations/vector-addition
- Simulação PhET «Laboratório do Pêndulo»: https://phet.colorado.edu/pt/simulations/pendulum-lab
