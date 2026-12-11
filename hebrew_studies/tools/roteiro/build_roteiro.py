# -*- coding: utf-8 -*-
"""Gera Roteiro-52-Semanas/roteiro.html a partir das aulas e de tools/roteiro/plano.json.

Uso (a partir da pasta hebrew_studies):
    python tools/roteiro/build_roteiro.py

O HTML é gerado: nunca editar à mão. O roteiro lê as aulas (.md) de cada módulo:
as secções dividem-se pelos dias de estudo, o vocabulário sai das tabelas
(hebraico, transliteração, português), a autoavaliação sai do «Resumo» e os
exercícios saem do módulo 16. O plano (quantas semanas por módulo, recursos e
temas extra do módulo 19) está em plano.json.
"""
import json
import pathlib
import re
import sys

AQUI = pathlib.Path(__file__).resolve().parent
RAIZ = AQUI.parent.parent
PLANO = AQUI / "plano.json"
TEMPLATE = AQUI / "template.html"
SAIDA = RAIZ / "Roteiro-52-Semanas" / "roteiro.html"

HEB = re.compile(r"[\u05D0-\u05EA]")
LAT = re.compile(r"[A-Za-z]")
FORA = ("Resumo", "Diagnóstico", "Exercícios", "Fontes oficiais")
MAX_PALAVRAS = 6  # frases mais longas não entram no vocabulário


def limpar(t):
    t = re.sub(r"\*\*(.+?)\*\*", r"\1", t)
    t = re.sub(r"\[(.+?)\]\((.+?)\)", r"\1", t)
    return t.replace("`", "").strip()


def ler_modulo(num):
    pasta = next(RAIZ.glob(f"{num}-*"))
    md = next(f for f in pasta.glob("*.md") if f.name != "README.md")
    texto = md.read_text(encoding="utf-8")
    titulo = re.search(r"^# (.+)$", texto, re.M).group(1).strip()
    partes = re.split(r"^## ", texto, flags=re.M)
    intro = [p for p in partes[0].split("\n\n")[1:] if p.strip() and not p.startswith(("**", "|", "#"))]
    seccoes, resumo = [], []
    for p in partes[1:]:
        cab, _, corpo = p.partition("\n")
        cab = cab.strip()
        if cab == "Resumo":
            resumo = [limpar(l[2:]) for l in corpo.splitlines() if l.startswith("- ")]
            continue
        if cab in FORA:
            continue
        seccoes.append({"titulo": cab, "vocab": vocab_de(corpo)})
    return {"num": num, "titulo": titulo, "intro": limpar(intro[0]) if intro else "", "seccoes": seccoes, "resumo": resumo}


def vocab_de(corpo):
    out = []
    for linha in corpo.splitlines():
        if not linha.startswith("|") or re.match(r"^\|[-| ]+\|$", linha):
            continue
        cel = [limpar(c) for c in linha.strip().strip("|").split("|")]
        for i, c in enumerate(cel):
            if HEB.search(c) and not LAT.search(c):
                if i + 2 < len(cel) and LAT.search(cel[i + 1]) and not HEB.search(cel[i + 1]) and cel[i + 2] and not HEB.search(cel[i + 2]):
                    he, tr, pt = c, cel[i + 1], cel[i + 2]
                    teclas = re.fullmatch(r"(?:[A-ZÇ,.]|espaço)(?: (?:[A-ZÇ,.]|espaço))+", tr)
                    if len(he.split()) <= MAX_PALAVRAS and not tr.startswith("(") and not teclas:
                        out.append({"he": he, "tr": tr, "pt": pt})
                break
    return out


def exercicios_por_modulo():
    t = (RAIZ / "16-Exercicios-Praticos" / "16-Exercicios-Praticos.md").read_text(encoding="utf-8")
    res, mod = {}, None
    for linha in t.splitlines():
        m = re.match(r"^## Módulo (\d\d) ", linha)
        if m:
            mod = m.group(1)
        m = re.match(r"^### Exercício (\d+) · (.+)$", linha)
        if m and mod:
            res.setdefault(mod, []).append(int(m.group(1)))
    return res


def repartir(lista, n):
    """Divide a lista em n partes seguidas, o mais iguais possível."""
    k, r = divmod(len(lista), n)
    out, i = [], 0
    for j in range(n):
        tam = k + (1 if j < r else 0)
        out.append(lista[i:i + tam])
        i += tam
    return out


def intervalo(nums):
    if not nums:
        return ""
    return f"{nums[0]}" if len(nums) == 1 else f"{nums[0]} a {nums[-1]}"


def main():
    plano = json.loads(PLANO.read_text(encoding="utf-8"))
    recursos = plano["recursos"]
    ex = exercicios_por_modulo()
    temas19 = [s for s in ler_modulo("19")["seccoes"] if s["vocab"] and s["titulo"] != "Como estudar estas listas"]
    extra = {int(k): v for k, v in plano["temas_19"].items()}
    vistos = set()
    semanas, n = [], 0
    for bloco in plano["blocos"]:
        mod = ler_modulo(bloco["modulo"])
        nsem = bloco["semanas"]
        partes_sec = repartir(mod["seccoes"], nsem)
        partes_ex = repartir(ex.get(mod["num"], []), nsem)
        for j in range(nsem):
            n += 1
            secs = partes_sec[j] or mod["seccoes"][-1:]
            nome = mod["titulo"] + (f" ({j + 1}/{nsem})" if nsem > 1 else "")
            vocab = []
            for s in secs:
                for v in s["vocab"]:
                    if v["he"] not in vistos:
                        vistos.add(v["he"])
                        vocab.append(v)
            if n in extra:
                tema = next((t for t in temas19 if t["titulo"] == extra[n]), None)
                if tema:
                    for v in tema["vocab"]:
                        if v["he"] not in vistos:
                            vistos.add(v["he"])
                            vocab.append(dict(v, extra=extra[n]))
            rec = [recursos[k] for k in bloco["recursos"]]
            semanas.append(semana(n, mod, nome, secs, vocab, partes_ex[j], rec, j == nsem - 1, bloco.get("bloco", ""), extra.get(n)))
    texto = json.dumps(semanas, ensure_ascii=False, separators=(",", ":"))
    texto = texto.replace("</", "<\\/").replace("\u2028", "\\u2028").replace("\u2029", "\\u2029")
    html = TEMPLATE.read_text(encoding="utf-8")
    if "/*DADOS*/" not in html:
        sys.exit("template sem marcador /*DADOS*/")
    SAIDA.parent.mkdir(parents=True, exist_ok=True)
    SAIDA.write_text(html.replace("/*DADOS*/", texto), encoding="utf-8")
    total_vocab = sum(len(s["vocab"]) for s in semanas)
    print("OK", SAIDA, "| semanas:", len(semanas), "| vocabulário:", total_vocab, "| tamanho:", SAIDA.stat().st_size, "bytes")


def semana(n, mod, nome, secs, vocab, exs, rec, ultima, bloco, tema_extra):
    titulos = [s["titulo"] for s in secs]
    estudo = repartir(titulos, 3) if len(titulos) >= 3 else [titulos[:1], titulos[1:2] or titulos[:1], titulos[2:3] or titulos[-1:]]
    ouvir, falar = rec[0], rec[-1]
    dias = []
    for d in range(3):
        alvo = estudo[d] or titulos[-1:]
        dias.append({
            "day": d + 1,
            "title": "Aula: " + "; ".join(alvo),
            "minutes": 40,
            "resource": f"Módulo {mod['num']} (Word ou PowerPoint)",
            "steps_pt": [
                "Lê a(s) secção(ões) indicada(s) da aula com calma.",
                "Lê em voz alta todas as palavras e frases em hebraico, três vezes cada.",
                "Ouve as palavras novas no Pealim (clica em «ouvir» na tabela de vocabulário abaixo).",
                "Passa as palavras novas para o Anki (botão «Exportar para o Anki»).",
            ],
        })
    passos_ex = [f"Faz os exercícios {intervalo(exs)} do módulo 16." if exs else "Refaz à mão os exemplos das tabelas da aula, sem olhar para a transliteração.",
                 "Confere as soluções no módulo 18 e marca o que falhaste.",
                 "Escreve à mão as palavras que falhaste, três vezes cada."]
    dias.append({"day": 4, "title": "Exercícios", "minutes": 40, "resource": "Módulos 16 e 18", "steps_pt": passos_ex})
    dias.append({"day": 5, "title": "Ouvir", "minutes": 30, "resource": ouvir["name"], "steps_pt": [
        ouvir["use_pt"], "Repete em voz alta o que ouviste, imitando a entoação.", "Anota três palavras novas e procura-as no Pealim."]})
    dias.append({"day": 6, "title": "Falar e escrever", "minutes": 30, "resource": falar["name"], "steps_pt": [
        "Escreve cinco frases sobre ti com o que aprendeste esta semana.",
        "Lê-as em voz alta e grava-te no telemóvel.",
        falar["use_pt"]],
        "ai_prompt": (f"Estou a aprender hebraico moderno e estou no módulo {mod['num']} ({mod['titulo']}). "
                      f"Faz-me 8 perguntas curtas em hebraico com vogais (nikud) e transliteração sobre: {', '.join(titulos[:3])}. "
                      "Espera pela minha resposta a cada pergunta e corrige-a em português europeu, explicando o erro.")})
    teste = (["Consigo: " + r for r in mod["resumo"]] if ultima and mod["resumo"] else ["Consigo explicar e dar um exemplo de: " + t for t in titulos if t != "Laboratório"] or ["Consigo fazer o laboratório da aula sem ajuda."])
    dias.append({"day": 7, "title": "Revisão e autoavaliação", "minutes": 30, "resource": "Anki e esta página", "steps_pt": [
        "Revê no Anki todos os cartões pendentes.",
        "Responde em voz alta à autoavaliação desta semana (abaixo).",
        "Se falhares mais de um ponto, repete o dia correspondente antes de avançar."]})
    return {
        "week": n,
        "module": mod["num"],
        "bloco": bloco,
        "title": nome,
        "goal_pt": mod["intro"],
        "days": dias,
        "grammar": {"topic": "Secções da aula desta semana", "explain_pt": "Estuda-as nos dias 1 a 3. As palavras das tabelas estão no vocabulário abaixo.", "examples": titulos},
        "week_test_pt": teste,
        "resources": rec,
        "habits_pt": [
            "Muda o teclado do telemóvel para hebraico e escreve a lista de compras em hebraico.",
            "Diz em voz alta, em hebraico, o que estás a fazer (por exemplo, אֲנִי שׁוֹתֶה קָפֶה).",
            "Cinco minutos de Anki em pausas curtas (fila, transportes).",
        ] + ([f"Vocabulário extra desta semana: {tema_extra} (módulo 19)."] if tema_extra else []),
        "vocab": vocab,
    }


if __name__ == "__main__":
    main()
