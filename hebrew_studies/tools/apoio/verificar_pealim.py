# -*- coding: utf-8 -*-
"""Confere as formas verbais escritas nas aulas com o Pealim (pealim.com).

Uso (a partir de hebrew_studies):
    python tools/apoio/verificar_pealim.py CACHE_DIR
Para cada infinitivo da lista, procura o verbo no Pealim, guarda a página em CACHE_DIR
e junta todas as formas com vogais. Depois imprime as palavras com vogais dos
módulos 06, 09, 10, 11 e 14 que não aparecem em nenhum verbo da lista, para rever à mão.
Os pedidos têm pausa de meio segundo: não carregar o site.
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
CACHE.mkdir(parents=True, exist_ok=True)
UA = {"User-Agent": "Mozilla/5.0"}

VERBOS = """לִכְתֹּב לִלְמֹד לַעֲבֹד לֶאֱכֹל לִקְרֹא לִשְׁמֹעַ לָדַעַת לִשְׁתּוֹת לִרְצוֹת לִרְאוֹת לַעֲשׂוֹת
לָלֶכֶת לָגוּר לָבוֹא לְדַבֵּר לֶאֱהֹב לוֹמַר לִהְיוֹת לָשֶׁבֶת לְחַכּוֹת לִשְׁכֹּחַ לִדְאוֹג לְהַגִּיעַ
לְהִכָּנֵס לְהִתְלַבֵּשׁ לִלְבֹּשׁ לְהַלְבִּישׁ לְהִתְרַגֵּשׁ לִפְתֹּחַ לִסְגֹּר לְהַתְחִיל לְלַמֵּד לַעֲזֹר
לִנְסֹעַ לָצֵאת לִשְׁאֹל לַחְשֹׁב לְהִפָּגֵשׁ לִשְׁלֹחַ לִקְבֹּעַ לְהַזְמִין לְהַחְלִיף לְהַכְתִּיב
לְהִתְכַּתֵּב לְהַרְגִּישׁ לְהַסְכִּים לְהִצְטַעֵר לְעַשֵּׁן לַחֲזֹר לְהָבִין לִכְאֹב לְהִפָּתֵחַ לְפַתֵּחַ
לְהִתְפַּתֵּחַ לָקַחַת לְהִכָּתֵב לִשְׂמֹחַ לְהַגִּיד""".split()


def norm(s):
    s = unicodedata.normalize("NFD", html.unescape(s))
    s = re.sub(r"[\u0591-\u05AF\u05BD\u200e\u200f!?\s]", "", s)
    out, cur = [], ""
    for ch in s:
        if "\u05B0" <= ch <= "\u05C7" and ch != "\u05BE":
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
    return re.sub(r"[\u0591-\u05C7]", "", unicodedata.normalize("NFC", s))


def get(url, path):
    if path.exists():
        return path.read_text(encoding="utf-8")
    time.sleep(0.5)
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        t = r.read().decode("utf-8", "replace")
    path.write_text(t, encoding="utf-8")
    return t


def pagina_verbo(inf):
    q = urllib.parse.quote(sem_nikud(inf).replace("\u05BE", ""))
    t = get(f"https://www.pealim.com/search/?q={q}", CACHE / f"s_{q}.html")
    cands = []
    for m in re.finditer(r'href="(/dict/\d+-[^"/]+/)"', t):
        seg = t[m.end():m.end() + 600]
        h = re.search(r'<span class="menukad">(.*?)</span>', seg, re.S)
        cands.append((m.group(1), norm(re.sub("<[^>]+>", "", h.group(1))) if h else ""))
    alvo = norm(inf)
    iguais = sorted({href for href, h in cands if h == alvo}, key=lambda x: int(re.search(r"/dict/(\d+)", x).group(1)))
    if iguais:
        return iguais[0]  # o id mais baixo costuma ser o verbo mais comum
    return cands[0][0] if cands else None


def formas(href):
    t = get("https://www.pealim.com" + href, CACHE / (href.strip("/").replace("/", "_") + ".html"))
    res = {}
    for m in re.finditer(r'id="([A-Z]+-[A-Za-z0-9]+)"', t):
        seg = t[m.end():m.end() + 900]
        h = re.search(r'<span class="menukad">(.*?)</span>', seg, re.S)
        if h:
            res[m.group(1)] = re.sub("<[^>]+>", "", html.unescape(h.group(1)))
    return res


def main():
    todas = set()
    for inf in VERBOS:
        href = pagina_verbo(inf)
        if not href:
            print("SEM PÁGINA:", inf)
            continue
        f = formas(href)
        print(f"{inf} -> {href} ({len(f)} formas)")
        for v in f.values():
            todas.add(norm(v))
        for part in re.split(r"[ /,]", " ".join(f.values())):
            todas.add(norm(part))
    print("formas conhecidas:", len(todas))
    pals = {}
    for mod in ("06", "09", "10", "11", "14"):
        for f in ROOT.glob(f"{mod}-*/*.md"):
            for tok in re.findall(r"[\u05B0-\u05C7\u05D0-\u05EA\u05F3\u05F4]+", f.read_text(encoding="utf-8")):
                if re.search(r"[\u05B0-\u05C7]", tok):
                    pals.setdefault(norm(tok), (tok, set()))[1].add(mod)
    ausentes = [(t, sorted(m)) for n, (t, m) in pals.items() if n not in todas]
    print("palavras com vogais fora da lista:", len(ausentes))
    for t, m in ausentes:
        print(t, ",".join(m))


if __name__ == "__main__":
    main()
