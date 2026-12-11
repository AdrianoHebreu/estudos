# -*- coding: utf-8 -*-
"""Confere a vocalização (nikud) das palavras das aulas com o Pealim (pealim.com).

Uso (a partir de hebrew_studies):
    python tools/apoio/verificar_vocalizacao.py CACHE_DIR [SAIDA.tsv]

Para cada palavra com vogais nos módulos de aulas (exceto 16 e 18) e em tools/exercicios, pesquisa a forma
sem vogais no Pealim e compara com as formas vocalizadas que o site devolve (lema e formas
flexionadas, incluindo com prefixos). Grava as palavras sem correspondência numa tabela
TSV (palavra, módulos, sugestões do Pealim) para rever à mão.

Uma palavra sem correspondência não é necessariamente um erro: nomes próprios, palavras
estrangeiras, sufixos soltos (־ִים) e grafias defetivas antigas também aparecem. Os pedidos
ficam em cache e têm uma pausa entre eles, para não carregar o site.
"""
import html
import re
import sys
import time
import unicodedata
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CACHE = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "tools" / "apoio" / "_cache"
SAIDA = Path(sys.argv[2]) if len(sys.argv) > 2 else CACHE / "vocalizacao.tsv"
CACHE.mkdir(parents=True, exist_ok=True)
UA = {"User-Agent": "Mozilla/5.0"}
PAUSA = 0.6

NIKUD = r"[ְ-ׇ]"


def norm(s):
    """Forma comparável: sem cantilação nem marcas, vogais de cada letra ordenadas."""
    s = unicodedata.normalize("NFD", html.unescape(s))
    s = re.sub(r"[֑-ֽ֯‎‏־!?\s'\"׳״]", "", s)
    out, cur = [], ""
    for ch in s:
        if "ְ" <= ch <= "ׇ":
            cur += ch
        else:
            if cur:
                out.append("".join(sorted(cur)))
                cur = ""
            out.append(ch)
    if cur:
        out.append("".join(sorted(cur)))
    return "".join(out)


def sem_nikud(s):
    return re.sub(NIKUD, "", unicodedata.normalize("NFC", s))


def pesquisa(palavra):
    q = urllib.parse.quote(palavra)
    p = CACHE / f"s_{q}.html"
    if p.exists():
        return p.read_text(encoding="utf-8")
    time.sleep(PAUSA)
    req = urllib.request.Request(f"https://www.pealim.com/search/?q={q}", headers=UA)
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            t = r.read().decode("utf-8", "replace")
    except Exception as e:  # noqa: BLE001
        print("erro", palavra, e, file=sys.stderr)
        return ""
    p.write_text(t, encoding="utf-8")
    return t


def formas_da_pesquisa(t):
    return [re.sub("<[^>]+>", "", html.unescape(m)) for m in re.findall(r'<span class="menukad">(.*?)</span>', t, re.S)]


def palavras():
    res = {}
    fontes = [f for f in ROOT.glob("[012]*/*.md") if not f.name.startswith(("16-", "18-"))]
    fontes += list((ROOT / "tools" / "exercicios").glob("*.md"))
    for f in sorted(fontes):
        etiqueta = f.name[:2] if f.parent.name != "exercicios" else f.stem
        for tok in re.findall(r"[ְ-ׇא-ת]+", f.read_text(encoding="utf-8")):
            tok = unicodedata.normalize("NFC", tok)
            if re.search(r"[ְ-ׇּׁׂ]", tok) and len(sem_nikud(tok)) > 1:
                res.setdefault(tok, set()).add(etiqueta)
    return res


def main():
    pals = palavras()
    print("palavras com vogais:", len(pals))
    linhas = []
    for i, (tok, mods) in enumerate(sorted(pals.items(), key=lambda x: sorted(x[1])[0])):
        formas = formas_da_pesquisa(pesquisa(sem_nikud(tok)))
        if norm(tok) in {norm(f) for f in formas}:
            continue
        sug = " / ".join(dict.fromkeys(formas[:6]))
        linhas.append(f"{tok}\t{','.join(sorted(mods))}\t{sug or '(sem resultados)'}")
        if (i + 1) % 100 == 0:
            print("..", i + 1, flush=True)
    SAIDA.write_text("palavra\tonde\tPealim\n" + "\n".join(linhas) + "\n", encoding="utf-8")
    print("sem correspondência:", len(linhas), "->", SAIDA)


if __name__ == "__main__":
    main()
