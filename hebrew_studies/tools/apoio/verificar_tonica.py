# -*- coding: utf-8 -*-
"""Confere a sílaba tónica das transliterações com a transcrição do Pealim.

Uso (a partir de hebrew_studies):
    python tools/apoio/verificar_tonica.py CACHE_DIR [SAIDA.tsv]

Lê as linhas de tabela «| hebraico | transliteração | ... |» das aulas. Quando o número
de palavras das duas colunas coincide, emparelha-as e, para cada palavra com vogais, procura
no Pealim a mesma forma vocalizada. O Pealim marca a vogal tónica a negrito; aqui a tónica é
a sílaba em maiúsculas. Compara-se a posição contada a partir do fim da palavra.
Usa a mesma cache de verificar_vocalizacao.py.
"""
import html
import re
import sys
import time
import unicodedata
import urllib.parse
import urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from verificar_vocalizacao import norm, sem_nikud  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
CACHE = Path(sys.argv[1])
SAIDA = Path(sys.argv[2]) if len(sys.argv) > 2 else CACHE / "tonica.tsv"
VOG = re.compile(r"[aeiouAEIOU]+")


def pesquisa(palavra):
    q = urllib.parse.quote(palavra)
    p = CACHE / f"s_{q}.html"
    if not p.exists():
        time.sleep(0.6)
        req = urllib.request.Request(f"https://www.pealim.com/search/?q={q}", headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=30) as r:
            p.write_text(r.read().decode("utf-8", "replace"), encoding="utf-8")
    return p.read_text(encoding="utf-8")


def tonica_pealim(tok):
    t = pesquisa(sem_nikud(tok))
    alvo = norm(tok)
    for heb, tr in re.findall(r'<span class="menukad">(.*?)</span>\s*</a>\s*<span class="transcription">(.*?)</span>', t, re.S):
        if norm(re.sub("<[^>]+>", "", heb)) == alvo:
            m = re.search(r"<b>(.*?)</b>", tr)
            if not m:
                return None
            antes, depois = tr[:m.start()], tr[m.end():]
            depois = re.sub("<[^>]+>", "", html.unescape(depois))
            return len(VOG.findall(depois.replace("-", ""))), re.sub("<b>(.*?)</b>", lambda x: x.group(1).upper(), tr)
    return None


def tonica_minha(tr):
    grupos = list(VOG.finditer(tr))
    for i, g in enumerate(grupos):
        if g.group(0).isupper():
            return len(grupos) - 1 - i
    return None


def main():
    linhas, vistos = [], set()
    fontes = [f for f in ROOT.glob("[012]*/*.md") if not f.name.startswith(("16-", "18-"))]
    for f in sorted(fontes):
        for linha in f.read_text(encoding="utf-8").splitlines():
            cel = [c.strip() for c in linha.strip().strip("|").split("|")]
            if len(cel) < 2 or not re.search(r"[א-ת]", cel[0]) or re.search(r"[א-ת]", cel[1]):
                continue
            for heb_alt, tr_alt in zip(cel[0].split("/"), cel[1].split("/")):
                hw = [w for w in re.findall(r"[ְ-ׇא-ת]+", heb_alt)]
                tw = re.findall(r"[A-Za-z']+", tr_alt)
                if len(hw) != len(tw):
                    continue
                for h, t in zip(hw, tw):
                    if (h, t) in vistos or not re.search(r"[ְ-ּ]", h) or len(VOG.findall(t)) < 2:
                        continue
                    vistos.add((h, t))
                    p = tonica_pealim(h)
                    m = tonica_minha(t)
                    if p and m is not None and p[0] != m:
                        linhas.append(f"{h}\t{t}\t{p[1]}\t{f.name[:2]}")
    SAIDA.write_text("hebraico\tcurso\tPealim\tmódulo\n" + "\n".join(linhas) + "\n", encoding="utf-8")
    print("pares conferidos:", len(vistos), "| tónica diferente:", len(linhas), "->", SAIDA)


if __name__ == "__main__":
    main()
