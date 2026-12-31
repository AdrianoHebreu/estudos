### Exercício 1

| Caso | Propriedade | Medida |
|---|---|---|
| 1. Portátil roubado | Confidencialidade | Cifra do disco |
| 2. IBAN alterado | Integridade | Assinatura ou HMAC do ficheiro, e dupla aprovação |
| 3. Loja fora de serviço | Disponibilidade | Capacidade elástica, limites de pedidos, proteção contra DoS |
| 4. Email falso | Autenticidade | SPF, DKIM e DMARC, e confirmação por outro canal |
| 5. Aprovação negada | Não-repúdio | Contas individuais e registo de quem fez o quê |

**Critérios:** as cinco propriedades certas; cada medida atua sobre a causa. No caso 1, o roubo também afeta a disponibilidade, mas a fuga dos dados é o dano principal.

### Exercício 2

| Falha | Probabilidade | Impacto | Risco | Ordem |
|---|---|---|---|---|
| B: password de origem exposta | 5 | 5 | 25 | 1.ª |
| D: email sem multifator | 4 | 5 | 20 | 2.ª |
| C: versão do Apache visível | 3 | 1 | 3 | 3.ª |
| A: servidor de testes isolado | 1 | 1 | 1 | 4.ª |

A falha A é «crítica» no papel, mas ninguém lhe chega e não há nada a perder. A gravidade técnica não é o risco.

**Critérios:** B e D nos dois primeiros lugares; A atrás delas, com a explicação da diferença entre gravidade e risco. Os números podem ser outros, desde que justificados.

### Exercício 3

    $ printf 'fatura;total\n1;25,00\n' > f.csv
    $ openssl dgst -sha256 f.csv
    SHA2-256(f.csv)= fa5a8e8eeb2097998fff707088d75d0300f5908b3301930dc6c9df3c75d6cb64
    $ sed -i 's/25,00/95,00/' f.csv
    $ openssl dgst -sha256 f.csv
    SHA2-256(f.csv)= 3e014c4883d6d314496231778b2208519793ccfac29fd8172265f31ab6b4408a

Nada impede: quem altera o ficheiro calcula o hash novo e substitui-o. O hash sozinho protege contra erros, não contra pessoas. O HMAC junta uma chave secreta (aqui, `treino`), e sem ela não se calcula o valor certo:

    $ openssl dgst -sha256 -hmac treino f.csv
    HMAC-SHA2-256(f.csv)= 21d1c00afe07ac771f9ba3fc49bdcc3743221a1f55299a8bcc751fd2e3d90c2d

**Critérios:** os dois hashes diferentes; a explicação de que o hash ao lado do ficheiro não prova nada; o HMAC com uma chave guardada noutro sítio. A mesma versão do ficheiro tem de dar os valores acima.

### Exercício 4

    $ openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:2048 -out priv.pem
    $ openssl pkey -in priv.pem -pubout -out pub.pem
    $ openssl dgst -sha256 -sign priv.pem -out f.sig f.csv
    $ openssl dgst -sha256 -verify pub.pem -signature f.sig f.csv
    Verified OK
    $ echo "2;1,00" >> f.csv
    $ openssl dgst -sha256 -verify pub.pem -signature f.sig f.csv
    Verification failure

No HMAC, quem verifica tem a mesma chave de quem cria, por isso qualquer dos dois podia ter feito o valor. Na assinatura, só o dono da chave privada assina e todos podem verificar. Escolhe a assinatura quando quem verifica não deve poder criar (atualizações de software, contratos) ou quando precisas de não-repúdio; o HMAC é mais rápido e chega entre dois sistemas da mesma equipa.

**Critérios:** Verified OK antes e Verification failure depois; a diferença explicada pela posse da chave. No fim, apaga a chave privada de treino.
