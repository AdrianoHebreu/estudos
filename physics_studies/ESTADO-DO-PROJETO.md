# Estado do projeto: Mini-Curso de Física

**Ler este ficheiro primeiro ao retomar o trabalho.**

**Estado (2026-12-28): curso completo (módulos 00 a 16), gerado, com lint a zero e links verificados. Falta uma revisão por um professor de física e figuras (o curso não tem diagramas).**

## 1. Resumo

- Pasta: `C:\temp\Sites\studies\physics_studies`. Aulas em Markdown (uma por módulo); `.docx` e `.pptx` gerados por `tools/build_course_artifacts.py`, copiado do curso de estoicismo e adaptado (título, nomes dos módulos, secção «Fontes e leituras», que o gerador filtra dos objetivos). Nunca editar ficheiros gerados.
- Público: estudante de português europeu («tu») com a matemática do secundário; nível do secundário ao início da universidade. Derivadas e integrais só em notas.
- Cada aula: conceitos, exemplos resolvidos com contextos portugueses, resumo das fórmulas, erros comuns, uma experiência (casa ou PhET), exercícios (PRATICAR) e fontes.
- Regras de escrita para quem acrescentar aulas: `tools/BRIEFING-AULAS.md` (notação, limites do gerador, formato dos blocos de exercícios, fontes permitidas).
- Escrito numa sessão: 00, 13 e 15 pelo coordenador; 01 a 04, 05 a 08, 09 e 10, 11 e 12 por agentes (no máximo 3 ao mesmo tempo), com as contas conferidas por amostragem pelo coordenador.

## 2. Módulos

| Módulo | Tema | Linhas |
|---|---|---|
| 00 | Grandezas, SI, prefixos, algarismos significativos, ordens de grandeza, análise dimensional, vetores | 223 |
| 01 | Cinemática: MRU, MRUA, gráficos, queda livre, projéteis, movimento circular, velocidade relativa | 220 |
| 02 | Leis de Newton, peso, Hooke, atrito, plano inclinado, sistemas ligados, movimento circular | 194 |
| 03 | Trabalho, energia cinética e potencial, conservação, forças dissipativas, potência | 191 |
| 04 | Momento linear, impulso, colisões a uma e duas dimensões, centro de massa | 178 |
| 05 | Rotação, momento de inércia, binário, momento angular, rolamento, equilíbrio, gravitação, órbitas | 266 |
| 06 | MHS, ressonância, ondas, ondas estacionárias, som, decibéis, Doppler | 229 |
| 07 | Pressão, hidrostática, Pascal, Arquimedes, continuidade, Bernoulli | 200 |
| 08 | Temperatura, dilatação, calor, mudanças de estado, transferência de calor, gás ideal, 1.ª e 2.ª leis, Carnot, bomba de calor | 288 |
| 09 | Carga, Coulomb, campo, Gauss, potencial, condutores, condensadores | 218 |
| 10 | Corrente, Ohm, resistividade, potência e fatura, gerador real, Kirchhoff, RC, segurança em casa | 218 |
| 11 | Força de Lorentz, motor, campos de correntes, Faraday e Lenz, gerador, transformador, campo da Terra | 217 |
| 12 | Maxwell, espetro, Snell, fibra ótica, espelhos, lentes, olho e óculos, Young, redes, polarização | 218 |
| 13 | Relatividade restrita, fotões, de Broglie, Bohr, núcleo, radioatividade, fissão e fusão | 207 |
| 14 | Exercícios práticos (56, quatro por módulo, níveis Iniciante, Intermédio e Avançado) | 375 |
| 15 | Consulta rápida: constantes CODATA 2022, valores de referência, conversões e fórmulas por módulo | 314 |
| 16 | Soluções e critérios (mesma numeração do 14) | 1132 |

Numeração dos exercícios: módulo NN tem os exercícios 4·NN + 1 a 4·NN + 4 (00 = 1 a 4, …, 13 = 53 a 56).

## 3. Comandos

    export PYTHONIOENCODING=utf-8
    python tools/montar_exercicios.py          # monta 14 e 16 a partir de tools/exercicios/ex_NN.md e sol_NN.md
    python tools/build_course_artifacts.py      # gera tudo; --only 05,06 para alguns módulos
    rm -rf tools/__pycache__

Lint (a partir de `C:\temp\Sites\studies`): `python physics_studies/tools/apoio/lint.py physics_studies/<pasta>`.

Ao mudar um exercício, muda o bloco `ex_NN.md` e `sol_NN.md`, corre o montar e regenera 14 e 16. Nunca escrevas diretamente em 14 nem em 16.

## 4. Verificações feitas

- Lint a zero nos 17 módulos; sem caracteres de controlo nem combinados.
- Glifos: todos os caracteres existem no Calibri (texto) e no Consolas (blocos de código), conferido com fontTools. O Consolas não tem ₘ, ₙ, ₜ nem ₚ: não os usar em blocos indentados.
- Office gerado sem `**`, acentos graves nem links Markdown por converter.
- Os cerca de 180 links das aulas responderam 200 (curl), e os títulos foram conferidos pelos agentes e pelo coordenador. As páginas `/details/` do OpenStax são soft 404: usar as páginas de capítulo `/pages/N-introduction`.
- Contas conferidas por amostragem em Python pelo coordenador em todos os módulos (um arredondamento corrigido no raio geoestacionário).

## 5. Limites e próximos passos possíveis

- Não há figuras nem diagramas (o gerador não os produz a partir do Markdown); os exemplos descrevem os esquemas em texto.
- Valores do mundo real confirmados em fontes públicas (NASA, Wikipédia, OpenStax, IGRF-14 do BGS, ERSE, REN); os supostos estão assinalados no texto como aproximados ou de exemplo (preços do kWh, por exemplo).
- Falta revisão por um professor de física.
- Ideias, só se o utilizador pedir: um roteiro de estudo, figuras, mais exercícios por módulo.
