# -*- coding: utf-8 -*-
"""Pós-processamento para texto hebraico (escrita da direita para a esquerda).

O texto das aulas é português (esquerda para a direita) com palavras e frases
em hebraico. Este módulo corrige o que o python-docx e o python-pptx não fazem:
fonte e tamanho para escrita complexa (cs), e direção do parágrafo quando o
parágrafo começa por hebraico (pontuação do lado certo).
"""
import re

from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from pptx.oxml.ns import qn as pqn

HEB = re.compile(r"[֐-׿יִ-ﭏ]")
STRONG = re.compile(r"[A-Za-zÀ-ɏ֐-׿יִ-ﭏ]")
CS_FONT = "Arial"
HEB_SCALE = 1.2

# ordem dos filhos de w:pPr depois de w:bidi (esquema do Word)
_AFTER_BIDI = ("adjustRightInd", "snapToGrid", "spacing", "ind", "contextualSpacing",
               "mirrorIndents", "suppressOverlap", "jc", "textDirection",
               "textAlignment", "textboxTightWrap", "outlineLvl", "divId",
               "cnfStyle", "rPr", "sectPr", "pPrChange")


def starts_hebrew(text):
    """Parágrafo da direita para a esquerda: começa por hebraico e o hebraico não é minoria.

    Uma frase portuguesa que começa por uma palavra hebraica (ex.: «שָׁלוֹם serve para...»)
    continua a ser um parágrafo da esquerda para a direita.
    """
    m = STRONG.search(text)
    if not (m and HEB.match(m.group(0))):
        return False
    heb = len(re.findall(r"[\u05D0-\u05EA\uFB1D-\uFB4F]", text))
    lat = len(re.findall(r"[A-Za-z\u00C0-\u024F]", text))
    return heb >= lat


def _insert_ordered(parent, child, successors):
    for name in successors:
        found = parent.find(qn("w:" + name))
        if found is not None:
            found.addprevious(child)
            return
    parent.append(child)


def _fix_run_docx(r):
    rpr = r.find(qn("w:rPr"))
    if rpr is None:
        rpr = OxmlElement("w:rPr")
        r.insert(0, rpr)
    fonts = rpr.find(qn("w:rFonts"))
    if fonts is None:
        fonts = OxmlElement("w:rFonts")
        rstyle = rpr.find(qn("w:rStyle"))
        if rstyle is not None:
            rstyle.addnext(fonts)
        else:
            rpr.insert(0, fonts)
    fonts.set(qn("w:cs"), CS_FONT)
    sz = rpr.find(qn("w:sz"))
    if sz is not None and rpr.find(qn("w:szCs")) is None:
        szcs = OxmlElement("w:szCs")
        base = int(sz.get(qn("w:val")))
        szcs.set(qn("w:val"), str(int(round(base * HEB_SCALE / 2.0)) * 2))  # letras hebraicas parecem mais pequenas
        sz.addnext(szcs)
    i = rpr.find(qn("w:i"))
    if i is not None and rpr.find(qn("w:iCs")) is None:
        ics = OxmlElement("w:iCs")
        if i.get(qn("w:val")) is not None:
            ics.set(qn("w:val"), i.get(qn("w:val")))
        i.addnext(ics)
    b = rpr.find(qn("w:b"))
    if b is not None and rpr.find(qn("w:bCs")) is None:
        bcs = OxmlElement("w:bCs")
        val = b.get(qn("w:val"))
        if val is not None:
            bcs.set(qn("w:val"), val)
        b.addnext(bcs)


# hebraico seguido, com espaços, maqaf e pontuação entre palavras hebraicas
HEB_SEG = re.compile(r"[\u0590-\u05FF\uFB1D-\uFB4F]+(?:[\s\-.,;:!?'\"()]*[\u0590-\u05FF\uFB1D-\uFB4F]+)*")
LATIN = re.compile(r"[A-Za-z0-9\u00C0-\u024F]")
_AFTER_RTL = ("cs", "em", "lang", "eastAsianLayout", "specVanish", "oMath")


def _set_rtl(r):
    rpr = r.find(qn("w:rPr"))
    if rpr.find(qn("w:rtl")) is None:
        _insert_ordered(rpr, OxmlElement("w:rtl"), _AFTER_RTL)


def _split_run(r):
    """Divide uma sequência com hebraico e latim em partes; devolve as partes hebraicas.

    Sem w:rtl, o Word trata os espaços entre palavras hebraicas como texto da
    esquerda para a direita e mostra as palavras pela ordem errada.
    """
    kids = [k for k in r if k.tag != qn("w:rPr")]
    if len(kids) != 1 or kids[0].tag != qn("w:t"):
        return []
    text = kids[0].text or ""
    if not LATIN.search(text):
        return [r]
    parts, pos = [], 0
    for m in HEB_SEG.finditer(text):
        if m.start() > pos:
            parts.append((text[pos:m.start()], False))
        parts.append((m.group(0), True))
        pos = m.end()
    if pos < len(text):
        parts.append((text[pos:], False))
    import copy
    heb_runs, anchor = [], r
    for chunk, is_heb in parts:
        nr = copy.deepcopy(r)
        t = nr.find(qn("w:t"))
        t.text = chunk
        t.set("{http://www.w3.org/XML/1998/namespace}space", "preserve")
        anchor.addnext(nr)
        anchor = nr
        if is_heb:
            heb_runs.append(nr)
    r.getparent().remove(r)
    return heb_runs


def fix_docx(doc):
    body = doc.element.body
    for p in body.iter(qn("w:p")):
        text = "".join(t.text or "" for t in p.iter(qn("w:t")))
        if not HEB.search(text):
            continue
        for r in list(p.iter(qn("w:r"))):
            rtext = "".join(t.text or "" for t in r.iter(qn("w:t")))
            if HEB.search(rtext):
                _fix_run_docx(r)
                for hr in _split_run(r):
                    _set_rtl(hr)
            elif starts_hebrew(text) and rtext.strip() and not LATIN.search(rtext):
                # pontuação solta (ex.: «?» no fim) num parágrafo hebraico
                _fix_run_docx(r)
                _set_rtl(r)
        if starts_hebrew(text):
            ppr = p.find(qn("w:pPr"))
            if ppr is None:
                ppr = OxmlElement("w:pPr")
                p.insert(0, ppr)
            if ppr.find(qn("w:bidi")) is None:
                _insert_ordered(ppr, OxmlElement("w:bidi"), _AFTER_BIDI)
            in_cell = p.getparent() is not None and p.getparent().tag == qn("w:tc")
            if in_cell and ppr.find(qn("w:jc")) is None:
                jc = OxmlElement("w:jc")
                jc.set(qn("w:val"), "center")
                _insert_ordered(ppr, jc, _AFTER_BIDI[_AFTER_BIDI.index("textDirection"):])


_RPR_AFTER_CS = ("sym", "hlinkClick", "hlinkMouseOver", "rtl", "extLst")


def fix_pptx(prs):
    for slide in prs.slides:
        for p in slide._element.iter(pqn("a:p")):
            text = "".join(t.text or "" for t in p.iter(pqn("a:t")))
            if not HEB.search(text):
                continue
            for r in p.iter(pqn("a:r")):
                rpr = r.find(pqn("a:rPr"))
                t = r.find(pqn("a:t"))
                if rpr is None or t is None or not HEB.search(t.text or ""):
                    continue
                rpr.set("lang", "he-IL")
                txt = t.text or ""
                heb = len(HEB.findall(txt))
                if rpr.get("sz") and heb * 2 >= len(txt.strip()):
                    rpr.set("sz", str(int(round(int(rpr.get("sz")) * 1.15 / 50.0)) * 50))
                if rpr.find(pqn("a:cs")) is None:
                    from lxml import etree
                    cs = etree.SubElement(rpr, pqn("a:cs"))
                    cs.set("typeface", CS_FONT)
                    for name in _RPR_AFTER_CS:
                        nxt = rpr.find(pqn("a:" + name))
                        if nxt is not None:
                            nxt.addprevious(cs)
                            break
            if starts_hebrew(text):
                ppr = p.find(pqn("a:pPr"))
                if ppr is None:
                    from lxml import etree
                    ppr = etree.Element(pqn("a:pPr"))
                    p.insert(0, ppr)
                ppr.set("rtl", "1")
                ppr.set("algn", "ctr")
