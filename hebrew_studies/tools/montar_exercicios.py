# -*- coding: utf-8 -*-
"""Monta os módulos 16 (exercícios) e 18 (gabarito) a partir de tools/exercicios.

Inclui os módulos complementares 19 a 22, que vêm depois do gabarito na ordem das pastas.

Uso, a partir de hebrew_studies:
    python tools/montar_exercicios.py            # 16 e 18
    python tools/montar_exercicios.py --so16
Cada módulo NN tem ex_NN.md e sol_NN.md com numeração local a partir de 1.
Aqui renumera-se de forma contínua e junta-se por módulo.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EX = ROOT / "tools" / "exercicios"
TITULOS = {
    "00": "Introdução, método e recursos", "01": "O Alefbet (1): as primeiras letras",
    "02": "O Alefbet (2): restantes letras e letras finais", "03": "Nikud e leitura",
    "04": "Primeiros passos", "05": "Substantivos, adjetivos e números", "06": "O presente",
    "07": "Ter, preposições e possessivos", "08": "O dia a dia", "09": "O passado",
    "10": "Futuro, imperativo e infinitivo", "11": "Binyanim e raízes",
    "12": "Smichut e frases complexas", "13": "Conversação por situações",
    "14": "Hebraico avançado", "15": "Ler e ouvir hebraico real",
    "19": "Vocabulário por temas", "20": "Cultura e festas", "21": "Introdução ao hebraico bíblico", "22": "O teclado hebraico",
}
INTRO_EX = """# Exercícios práticos

Aqui estão todos os exercícios do curso, módulo a módulo e com numeração contínua. Cada exercício tem um nível: **Iniciante** consolida a aula, **Intermédio** pede que uses a matéria numa situação nova e **Avançado** junta várias coisas e obriga-te a decidir. Faz os exercícios do módulo logo a seguir à aula e só depois confere as soluções no módulo 18.

**NOTA:** o curso não traz áudio próprio. Os exercícios de leitura e de fala pedem que leias em voz alta e te gravas; o critério de correção diz o que deves conseguir fazer. Escreve as respostas à mão: ajuda a fixar as letras.

**DICA:** guarda as gravações e as respostas numa pasta com a data. Ouvir-te daqui a um mês é a melhor prova de progresso.

"""
INTRO_SOL = """# Gabarito

Soluções dos exercícios do módulo 16, com a mesma numeração. Quando a resposta é pessoal, o texto dá o critério para saberes se acertaste. Confere só depois de tentares.

**NOTA:** as formas dos verbos e dos plurais irregulares devem ser confirmadas no Pealim quando tiveres dúvida.

"""


def montar(prefixo, intro, rotulo_item, destino, pasta, titulo_mod):
    partes = [intro]
    for mod in sorted(TITULOS):
        f = EX / f"{prefixo}_{mod}.md"
        if not f.exists():
            continue
        txt = f.read_text(encoding="utf-8")

        if prefixo == "ex":
            novo = re.sub(r"^(### Exercício )\d+( · .*)$", lambda m: f"{m.group(1)}{_inc()}{m.group(2)}", txt, flags=re.M)
        else:
            novo = re.sub(r"^(### Solução do exercício )\d+$", lambda m: f"{m.group(1)}{_inc()}", txt, flags=re.M)
        partes.append(f"## Módulo {mod} · {TITULOS[mod]}\n\n{novo.strip()}\n")
    out = ROOT / pasta
    out.mkdir(exist_ok=True)
    (out / destino).write_text("\n".join(partes) + "\n", encoding="utf-8")
    return _total()


_c = {"n": 0}


def _inc():
    _c["n"] += 1
    return _c["n"]


def _total():
    return _c["n"]


def main():
    _c["n"] = 0
    t1 = montar("ex", INTRO_EX, "Exercício", "16-Exercicios-Praticos.md", "16-Exercicios-Praticos", "")
    print("exercícios:", t1)
    if "--so16" not in sys.argv:
        _c["n"] = 0
        t2 = montar("sol", INTRO_SOL, "Solução", "18-Gabarito.md", "18-Gabarito", "")
        print("soluções:", t2)


if __name__ == "__main__":
    main()
