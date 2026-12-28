# Consulta rápida

Esta página serve para consultar enquanto resolves exercícios: tem as constantes, as unidades e as fórmulas de cada módulo, com o significado de cada letra. Não te ensina a matéria. Antes de aplicares uma fórmula, confirma na aula em que condições ela vale (aceleração constante, sem atrito, gás ideal, ângulos pequenos). Os valores das constantes seguem o CODATA 2022 publicado pelo NIST: c, h, e, k_B e N_A são exatos desde a redefinição do SI em 2019. Nas tabelas, as grandezas vetoriais aparecem sem negrito; uma igualdade entre vetores vale para cada componente.

## Constantes físicas

| Constante | Símbolo | Valor |
|---|---|---|
| Velocidade da luz no vácuo | c | 299 792 458 m/s (exata), cerca de 3,00 × 10⁸ m/s |
| Constante de Planck | h | 6,626 070 15 × 10⁻³⁴ J·s (exata) |
| Carga elementar | e | 1,602 176 634 × 10⁻¹⁹ C (exata) |
| Constante de Boltzmann | k_B | 1,380 649 × 10⁻²³ J/K (exata) |
| Constante de Avogadro | N_A | 6,022 140 76 × 10²³ mol⁻¹ (exata) |
| Constante dos gases ideais | R | 8,314 J/(mol·K) |
| Constante da gravitação | G | 6,674 × 10⁻¹¹ N·m²/kg² |
| Permitividade do vácuo | ε₀ | 8,854 × 10⁻¹² F/m |
| Constante de Coulomb | k = 1/(4π·ε₀) | 8,988 × 10⁹ N·m²/C² |
| Permeabilidade do vácuo | μ₀ | 1,257 × 10⁻⁶ N/A² (praticamente 4π × 10⁻⁷) |
| Massa do eletrão | mₑ | 9,109 × 10⁻³¹ kg |
| Massa do protão | mₚ | 1,673 × 10⁻²⁷ kg |
| Massa do neutrão | mₙ | 1,675 × 10⁻²⁷ kg |
| Unidade de massa atómica | u | 1,661 × 10⁻²⁷ kg, equivalente a 931,5 MeV |
| Constante de Stefan-Boltzmann | σ | 5,670 × 10⁻⁸ W/(m²·K⁴) |
| Produto h·c | h·c | 1240 eV·nm |

## Valores de referência

| Grandeza | Valor usado no curso |
|---|---|
| Aceleração da gravidade à superfície | g = 9,8 m/s² (varia entre 9,78 e 9,83 m/s²) |
| Massa da Terra | 5,97 × 10²⁴ kg |
| Raio médio da Terra | 6371 km |
| Distância média Terra–Lua | 384 400 km |
| Distância média Terra–Sol | 1,496 × 10¹¹ m (uma unidade astronómica) |
| Massa do Sol | 1,99 × 10³⁰ kg |
| g na Lua | 1,62 m/s² |
| Pressão atmosférica normal | 1 atm = 101 325 Pa, cerca de 1,0 × 10⁵ Pa |
| Massa volúmica da água | 1000 kg/m³ (1,00 g/cm³) |
| Massa volúmica do ar ao nível do mar | cerca de 1,2 kg/m³ |
| Velocidade do som no ar a 20 °C | cerca de 343 m/s |
| Capacidade térmica mássica da água | 4186 J/(kg·K) |
| Zero absoluto | 0 K = −273,15 °C |
| Rede elétrica em Portugal | 230 V eficazes, 50 Hz |

## Unidades e conversões

| Conversão | Valor |
|---|---|
| km/h para m/s | divide por 3,6 |
| 1 L | 1 dm³ = 10⁻³ m³ |
| 1 g/cm³ | 1000 kg/m³ |
| 1 kWh | 3,6 × 10⁶ J |
| 1 eV | 1,602 × 10⁻¹⁹ J |
| 1 cal | 4,186 J |
| 1 bar | 10⁵ Pa |
| 1 ano | cerca de 3,156 × 10⁷ s |
| T em kelvin | T(K) = θ(°C) + 273,15 |
| 1 rad | 57,3° (360° = 2π rad) |

| Prefixo | Símbolo | Fator |
|---|---|---|
| giga | G | 10⁹ |
| mega | M | 10⁶ |
| quilo | k | 10³ |
| centi | c | 10⁻² |
| mili | m | 10⁻³ |
| micro | µ | 10⁻⁶ |
| nano | n | 10⁻⁹ |
| pico | p | 10⁻¹² |

## Introdução: vetores (módulo 00)

| Operação | Fórmula |
|---|---|
| Componentes de um vetor de módulo A e ângulo θ com o eixo x | Aₓ = A·cos θ e A_y = A·sen θ |
| Módulo a partir das componentes | A = √(Aₓ² + A_y²) |
| Direção | tg θ = A_y / Aₓ (confirma o quadrante) |
| Produto escalar dos vetores A e B | A·B·cos θ = Aₓ·Bₓ + A_y·B_y |
| Módulo do produto vetorial | A·B·sen θ, perpendicular aos dois vetores |

## Cinemática (módulo 01)

| Situação | Fórmula |
|---|---|
| Velocidade média | vₘ = Δx / Δt |
| Aceleração média | aₘ = Δv / Δt |
| Movimento uniforme | x = x₀ + v·t |
| Aceleração constante | v = v₀ + a·t |
| Aceleração constante | x = x₀ + v₀·t + ½·a·t² |
| Aceleração constante, sem o tempo | v² = v₀² + 2·a·Δx |
| Queda livre (eixo para cima) | a = −g |
| Projétil | x = v₀·cos θ·t e y = v₀·sen θ·t − ½·g·t² |
| Alcance, mesma altura de partida e de chegada | R = v₀²·sen(2θ) / g |
| Movimento circular uniforme | v = 2π·r / T e a_c = v² / r |
| Velocidade relativa | v(A em relação a C) = v(A em relação a B) + v(B em relação a C) |

**NOTA:** num gráfico v(t), a área entre a curva e o eixo do tempo é o deslocamento; num gráfico x(t), o declive é a velocidade.

## Dinâmica (módulo 02)

| Lei ou força | Fórmula |
|---|---|
| Segunda lei de Newton | ΣF = m·a |
| Terceira lei | F(A sobre B) = −F(B sobre A) |
| Peso | P = m·g |
| Lei de Hooke | F = k·Δx (contrária à deformação) |
| Atrito estático | fₛ ≤ μₛ·N |
| Atrito cinético | f_k = μ_k·N |
| Plano inclinado sem atrito | a = g·sen θ e N = m·g·cos θ |
| Força centrípeta | F_c = m·v² / r |

## Trabalho e energia (módulo 03)

| Grandeza | Fórmula |
|---|---|
| Trabalho de uma força constante | W = F·d·cos θ |
| Energia cinética | Ec = ½·m·v² |
| Teorema da energia cinética | W(total) = ΔEc |
| Energia potencial gravítica, perto da superfície | Ep = m·g·h |
| Energia potencial elástica | Ep = ½·k·x² |
| Conservação da energia mecânica (sem atrito) | Ec + Ep = constante |
| Com forças dissipativas | W(não conservativas) = ΔEm |
| Potência | P = W / Δt = F·v |
| Rendimento | η = energia útil / energia fornecida |

## Momento linear e colisões (módulo 04)

| Grandeza | Fórmula |
|---|---|
| Momento linear | p = m·v |
| Impulso | I = F·Δt = Δp |
| Conservação do momento linear (sistema isolado) | Σp antes = Σp depois |
| Colisão perfeitamente inelástica | m₁·v₁ + m₂·v₂ = (m₁ + m₂)·v |
| Colisão elástica | conservam-se o momento linear e a energia cinética |
| Coeficiente de restituição | e = velocidade relativa de afastamento / velocidade relativa de aproximação |
| Centro de massa | x_cm = Σ(mᵢ·xᵢ) / Σmᵢ |

## Rotação, equilíbrio e gravitação (módulo 05)

| Grandeza | Fórmula |
|---|---|
| Relação com as grandezas lineares | s = r·θ, v = r·ω, a_t = r·α |
| Rotação com α constante | ω = ω₀ + α·t e θ = ω₀·t + ½·α·t² |
| Momento de uma força | τ = r·F·sen θ |
| Segunda lei para a rotação | Στ = I·α |
| Energia cinética de rotação | Ec = ½·I·ω² |
| Momento angular | L = I·ω, constante se Στ = 0 |
| Momento de inércia: anel ou casca cilíndrica, cilindro maciço, esfera maciça | m·r², ½·m·r², (2/5)·m·r² |
| Rolamento sem deslizar | v_cm = r·ω |
| Equilíbrio estático | ΣF = 0 e Στ = 0 |
| Gravitação universal | F = G·m₁·m₂ / r² |
| Campo gravítico | g = G·M / r² |
| Órbita circular | v = √(G·M / r) e T² = 4π²·r³ / (G·M) |
| Velocidade de escape | v_esc = √(2·G·M / R), 11,2 km/s na Terra |
| Energia potencial gravítica (geral) | Ep = −G·M·m / r |

## Oscilações e ondas (módulo 06)

| Grandeza | Fórmula |
|---|---|
| Movimento harmónico simples | x = A·cos(ω·t + φ) |
| Frequência e período | f = 1/T e ω = 2π·f |
| Massa e mola | T = 2π·√(m / k) |
| Pêndulo simples (ângulos pequenos) | T = 2π·√(L / g) |
| Energia no MHS | E = ½·k·A² |
| Velocidade de uma onda | v = λ·f |
| Onda numa corda | v = √(T / μ), com μ a massa por unidade de comprimento |
| Ondas estacionárias numa corda fixa nas pontas | λₙ = 2L / n e fₙ = n·v / (2L) |
| Tubo aberto nas duas pontas | fₙ = n·v / (2L) |
| Tubo fechado numa ponta | fₙ = n·v / (4L), só n ímpar |
| Som no ar | v ≈ 331·√(T / 273 K) m/s |
| Intensidade e nível sonoro | I = P / (4π·r²) e β = 10·log(I / I₀) dB, com I₀ = 10⁻¹² W/m² |
| Efeito Doppler, fonte e observador a aproximarem-se | f' = f·(v + v_obs) / (v − v_fonte); no afastamento troca os dois sinais |

## Fluidos (módulo 07)

| Grandeza | Fórmula |
|---|---|
| Massa volúmica | ρ = m / V |
| Pressão | p = F / A (1 Pa = 1 N/m²) |
| Pressão hidrostática | p = p₀ + ρ·g·h |
| Princípio de Pascal | F₁ / A₁ = F₂ / A₂ |
| Impulsão (Arquimedes) | I = ρ(fluido)·V(imerso)·g |
| Fração imersa de um corpo a flutuar | V(imerso) / V = ρ(corpo) / ρ(fluido) |
| Caudal e continuidade | Q = A·v e A₁·v₁ = A₂·v₂ |
| Equação de Bernoulli | p + ½·ρ·v² + ρ·g·h = constante |
| Velocidade de saída por um orifício (Torricelli) | v = √(2·g·h) |

## Termodinâmica (módulo 08)

| Grandeza | Fórmula |
|---|---|
| Dilatação linear | ΔL = α·L₀·ΔT |
| Calor sem mudança de estado | Q = m·c·ΔT |
| Mudança de estado | Q = m·L |
| Condução | P = k·A·ΔT / d |
| Radiação | P = e·σ·A·T⁴ |
| Gás ideal | p·V = n·R·T = N·k_B·T |
| Energia cinética média de uma molécula | ½·m·v² média = (3/2)·k_B·T |
| Primeira lei | ΔU = Q − W (W é o trabalho feito pelo gás) |
| Trabalho a pressão constante | W = p·ΔV |
| Trabalho num processo isotérmico | W = n·R·T·ln(V₂ / V₁) |
| Adiabático | Q = 0 e p·V^γ = constante |
| Rendimento de uma máquina térmica | η = W / Q_q = 1 − Q_f / Q_q |
| Rendimento de Carnot (máximo) | η = 1 − T_f / T_q, temperaturas em kelvin |
| Coeficiente de desempenho | bomba de calor: COP = Q_q / W; frigorífico: COP = Q_f / W |

**ATENÇÃO:** nas fórmulas do gás ideal e de Carnot a temperatura vai sempre em kelvin. Numa diferença de temperaturas tanto faz, porque 1 K = 1 °C.

## Eletrostática (módulo 09)

| Grandeza | Fórmula |
|---|---|
| Lei de Coulomb | F = k·q₁·q₂ / r² |
| Campo elétrico | E = F / q |
| Campo de uma carga pontual | E = k·Q / r² |
| Lei de Gauss | fluxo através de uma superfície fechada = Q(interior) / ε₀ |
| Potencial de uma carga pontual | V = k·Q / r |
| Energia potencial de duas cargas | Ep = k·q₁·q₂ / r |
| Trabalho e diferença de potencial | W = q·ΔV (com o sinal adequado) |
| Campo uniforme | E = ΔV / d |
| Capacidade | C = Q / V |
| Condensador plano | C = ε₀·A / d (vezes κ com dielétrico) |
| Energia num condensador | U = ½·C·V² = Q² / (2C) |
| Associação em paralelo | C = C₁ + C₂ + … |
| Associação em série | 1/C = 1/C₁ + 1/C₂ + … |

## Corrente e circuitos (módulo 10)

| Grandeza | Fórmula |
|---|---|
| Corrente | I = ΔQ / Δt |
| Lei de Ohm | V = R·I |
| Resistência de um fio | R = ρ·L / A |
| Potência elétrica | P = V·I = R·I² = V² / R |
| Energia | E = P·Δt (em kWh: kW × h) |
| Gerador real | V = ε − r·I |
| Resistências em série | R = R₁ + R₂ + … |
| Resistências em paralelo | 1/R = 1/R₁ + 1/R₂ + … |
| Lei dos nós | Σ I(que entram) = Σ I(que saem) |
| Lei das malhas | Σ ΔV = 0 numa malha fechada |
| Circuito RC | τ = R·C; na carga q = Q·(1 − e^(−t/τ)) e na descarga q = Q·e^(−t/τ) |

## Magnetismo e indução (módulo 11)

| Grandeza | Fórmula |
|---|---|
| Força sobre uma carga em movimento | F = q·v·B·sen θ |
| Raio da trajetória circular | r = m·v / (q·B) |
| Força sobre um fio | F = I·L·B·sen θ |
| Campo de um fio retilíneo | B = μ₀·I / (2π·r) |
| Campo no centro de uma espira | B = μ₀·I / (2R) |
| Campo dentro de um solenoide | B = μ₀·n·I, com n espiras por metro |
| Força por metro entre fios paralelos | F/L = μ₀·I₁·I₂ / (2π·d) |
| Fluxo magnético | Φ = B·A·cos θ (1 Wb = 1 T·m²) |
| Lei de Faraday e de Lenz | ε = −N·ΔΦ / Δt |
| Barra a deslizar num campo | ε = B·L·v |
| Transformador ideal | V₂ / V₁ = N₂ / N₁ = I₁ / I₂ |
| Corrente alterna | V_ef = V_máx / √2 |

## Ondas eletromagnéticas e ótica (módulo 12)

| Grandeza | Fórmula |
|---|---|
| Velocidade da luz | c = 1/√(ε₀·μ₀) = λ·f |
| Índice de refração | n = c / v |
| Reflexão | ângulo de incidência = ângulo de reflexão |
| Lei de Snell | n₁·sen θ₁ = n₂·sen θ₂ |
| Ângulo crítico (de n₁ para n₂ menor) | sen θ_c = n₂ / n₁ |
| Espelho esférico | f = R / 2 |
| Equação dos espelhos e das lentes delgadas | 1/f = 1/dₒ + 1/dᵢ |
| Ampliação | m = −dᵢ / dₒ = hᵢ / hₒ |
| Vergência de uma lente | V = 1/f, em dioptrias com f em metros |
| Experiência de Young | d·sen θ = m·λ (máximos) e y = m·λ·L / d |
| Rede de difração | d·sen θ = m·λ |
| Lei de Malus | I = I₀·cos² θ |

**ATENÇÃO:** usa uma convenção de sinais e mantém-na: neste curso, f > 0 numa lente convergente e num espelho côncavo, e dᵢ > 0 numa imagem real.

## Física moderna (módulo 13)

| Grandeza | Fórmula |
|---|---|
| Fator de Lorentz | γ = 1/√(1 − v²/c²) |
| Dilatação do tempo | Δt = γ·Δt₀ |
| Contração do comprimento | L = L₀ / γ |
| Energia de repouso | E₀ = m·c² |
| Energia de um fotão | E = h·f = h·c / λ |
| Efeito fotoelétrico | Ec,máx = h·f − W |
| Comprimento de onda de de Broglie | λ = h / p |
| Princípio da incerteza | Δx·Δp ≥ h / (4π) |
| Níveis do átomo de hidrogénio (Bohr) | Eₙ = −13,6 eV / n² |
| Energia de ligação | E = Δm·c² (1 u corresponde a 931,5 MeV) |
| Decaimento radioativo | N = N₀·e^(−λ·t) = N₀·(½)^(t/T½) |
| Meia-vida e constante de decaimento | T½ = ln 2 / λ |
| Atividade | A = λ·N (1 Bq = 1 decaimento por segundo) |

## Como resolver um problema

1. Lê o enunciado duas vezes e faz um esquema com os dados e o que pedem.
2. Passa tudo para unidades SI antes de fazer contas.
3. Escolhe os eixos e o sentido positivo, e mantém-nos até ao fim.
4. Escreve a lei geral antes de substituir números.
5. Confirma as dimensões do resultado e se a ordem de grandeza faz sentido.
6. Arredonda só no fim, com os algarismos significativos dos dados.

## Fontes e leituras

- [NIST: valores das constantes fundamentais (CODATA)](https://physics.nist.gov/cuu/Constants/index.html)
- [BIPM: o Sistema Internacional de Unidades](https://www.bipm.org/en/measurement-units)
- [OpenStax: University Physics, volume 1](https://openstax.org/books/university-physics-volume-1/pages/1-introduction)
- [OpenStax: University Physics, volume 2](https://openstax.org/books/university-physics-volume-2/pages/1-introduction)
- [OpenStax: University Physics, volume 3](https://openstax.org/books/university-physics-volume-3/pages/1-introduction)
- [HyperPhysics (Georgia State University)](http://hyperphysics.phy-astr.gsu.edu/hbase/index.html)
