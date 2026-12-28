### Exercício 41

(a) I = P / V = 2200 / 230 = 9,57 A e R = V² / P = 230² / 2200 = 24,0 Ω. Confirmação: V / R = 230 / 24,0 ≈ 9,6 A.

(b) 5 min = 5/60 h, por isso:

    E = P·Δt = 2,2 kW × (5/60 h × 30) = 5,5 kWh
    custo = 5,5 × 0,16 = 0,88 €

(c) Os aparelhos ligados ao mesmo circuito ficam em paralelo e as correntes somam-se. A potência máxima é P = V·I = 230 × 16 = 3680 W.

(d) Chaleira e micro-ondas: 2200 + 1200 = 3400 W, ou seja 3400 / 230 = 14,8 A, menos de 16 A: podes. Chaleira e aquecedor: 2200 + 2000 = 4200 W, ou seja 4200 / 230 = 18,3 A, mais de 16 A: o disjuntor dispara, e faz bem, porque protege os fios do sobreaquecimento.

**Resultados:** **I = 9,57 A, R = 24,0 Ω; 5,5 kWh e 0,88 €; 3680 W; 14,8 A (pode) e 18,3 A (o disjuntor dispara)**

**Critérios:** os minutos convertidos em horas; kW × h para obter kWh; as correntes somadas porque os aparelhos estão em paralelo; a comparação com os 16 A do disjuntor.

### Exercício 42

(a) R₂ e R₃ em paralelo: R₂₃ = 12 × 4,0 / (12 + 4,0) = 3,0 Ω. Em série com R₁ e com a resistência interna: R(total) = 6,0 + 3,0 + 1,0 = 10 Ω.

(b) I = ε / R(total) = 12 / 10 = 1,2 A. A tensão aos terminais é V = ε − r·I = 12 − 1,0 × 1,2 = 10,8 V.

(c) Pela R₁ passa toda a corrente:

    V₁ = R₁·I = 6,0 × 1,2 = 7,2 V
    V₂₃ = R₂₃·I = 3,0 × 1,2 = 3,6 V, a mesma tensão em R₂ e em R₃
    I₂ = 3,6 / 12 = 0,30 A e I₃ = 3,6 / 4,0 = 0,90 A

Confirmações: 7,2 + 3,6 = 10,8 V, a tensão aos terminais; 0,30 + 0,90 = 1,2 A (lei dos nós).

(d) P₁ = 6,0 × 1,2² = 8,64 W; P₂ = 3,6² / 12 = 1,08 W; P₃ = 3,6² / 4,0 = 3,24 W; dentro da bateria, r·I² = 1,0 × 1,2² = 1,44 W. A soma é 8,64 + 1,08 + 3,24 + 1,44 = 14,4 W, igual a ε·I = 12 × 1,2 = 14,4 W: a energia conserva-se.

**Resultados:** **R₂₃ = 3,0 Ω, R(total) = 10 Ω; I = 1,2 A, V = 10,8 V; 7,2 V e 1,2 A em R₁; 3,6 V em R₂ e R₃, com 0,30 A e 0,90 A; potências 8,64 W, 1,08 W, 3,24 W e 1,44 W, total 14,4 W**

**Critérios:** a resistência interna incluída na resistência total; a mesma tensão nas resistências em paralelo; a verificação pela lei dos nós; o balanço de potências.

### Exercício 43

(a) Lei dos nós em A: I₁ + I₂ = I₃. Percorrendo cada malha a partir de B, a subir pelo ramo da bateria e a descer pelo ramo 3:

    malha dos ramos 1 e 3: 12 − 2,0·I₁ − 6,0·I₃ = 0, logo I₁ = 6,0 − 3,0·I₃
    malha dos ramos 2 e 3: 6,0 − 4,0·I₂ − 6,0·I₃ = 0, logo I₂ = 1,5 − 1,5·I₃

(b) Substituindo no nó: 7,5 − 4,5·I₃ = I₃, logo I₃ = 7,5 / 5,5 = 1,36 A. Então I₁ = 6,0 − 3,0 × 1,36 = 1,91 A e I₂ = 1,5 − 1,5 × 1,36 = −0,55 A. O sinal negativo quer dizer que a corrente no ramo 2 desce, ao contrário do que escolheste: entra na bateria de 6,0 V pelo terminal positivo, e essa bateria está a ser carregada pela de 12 V.

(c) V_AB = 6,0 × 1,364 = 8,2 V. Pelo ramo 1: 12 − 2,0 × 1,909 = 8,2 V. Pelo ramo 2: 6,0 − 4,0 × (−0,545) = 8,2 V. Os três dão o mesmo valor.

(d) A bateria de 12 V fornece ε₁·I₁ = 12 × 1,909 = 22,9 W. A de 6,0 V recebe ε₂ × 0,545 = 3,27 W. Nas resistências dissipam-se 2,0 × 1,909² + 4,0 × 0,545² + 6,0 × 1,364² = 7,29 + 1,19 + 11,16 = 19,6 W. Balanço: 22,9 = 3,27 + 19,6.

**Resultados:** **I₁ = 1,91 A, I₂ = −0,55 A (a bateria de 6,0 V está a carregar), I₃ = 1,36 A; V_AB = 8,2 V; 22,9 W fornecidos, 3,27 W recebidos, 19,6 W dissipados**

**Critérios:** os sinais coerentes ao percorrer as malhas; a interpretação do sinal negativo; a mesma tensão entre A e B pelos três ramos; o balanço de potências.

### Exercício 44

(a) τ = R·C = 47 × 10³ × 220 × 10⁻⁶ = 10,3 s. No instante inicial o condensador está descarregado e toda a tensão está na resistência: I₀ = ε / R = 9,0 / 47 × 10³ = 1,9 × 10⁻⁴ A = 0,19 mA.

(b) A tensão no condensador é V = ε·(1 − e^(−t/τ)):

    6,0 = 9,0 × (1 − e^(−t/τ)), logo e^(−t/τ) = 1/3
    t = τ·ln 3 = 10,3 × 1,099 = 11,4 s
    ao fim de 2τ: V = 9,0 × (1 − e⁻²) = 9,0 × 0,865 = 7,8 V

(c) Q = C·ε = 220 × 10⁻⁶ × 9,0 = 1,98 × 10⁻³ C e U = ½·C·ε² = 0,5 × 220 × 10⁻⁶ × 9,0² = 8,9 × 10⁻³ J. A pilha fez passar a carga Q através da sua força eletromotriz, e forneceu Q·ε = 1,98 × 10⁻³ × 9,0 = 1,78 × 10⁻² J. A diferença, 8,9 × 10⁻³ J, metade do total, dissipou-se na resistência como calor (efeito Joule).

(d) τ' = 1,0 × 10³ × 220 × 10⁻⁶ = 0,22 s. A corrente inicial é 9,0 / 1,0 × 10³ = 9,0 × 10⁻³ A = 9,0 mA. Na descarga V = 9,0·e^(−t/τ'), e V = 10% de 9,0 V quando e^(−t/τ') = 0,10, ou seja t = τ'·ln 10 = 0,22 × 2,303 = 0,51 s. Com uma resistência menor, a descarga é muito mais rápida do que a carga.

**Resultados:** **τ = 10,3 s, I₀ = 0,19 mA; 11,4 s até 6,0 V e 7,8 V ao fim de 2τ; Q = 1,98 mC, U = 8,9 mJ, a pilha forneceu 17,8 mJ e 8,9 mJ dissiparam-se na resistência; τ' = 0,22 s, 9,0 mA e 0,51 s**

**Critérios:** os prefixos convertidos (kΩ, µF); o logaritmo usado para obter o tempo; a energia da pilha igual a Q·ε e o dobro da energia guardada; a nova constante de tempo na descarga.
