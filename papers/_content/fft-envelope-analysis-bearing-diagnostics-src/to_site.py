"""
TOOL:    to_site.py
FAMILY:  technical-papers / fft-envelope-analysis-bearing-diagnostics
VERSION: 1.1.0
DATE:    2027-01-01
CHAT:    FFT and envelope analysis technical paper
CHANGES: 1.1.0 - FFT paper; aligned equations keep their number outside the block; 1.0.0 - convert paper.md (pandoc source) into papers/_content/<slug>.md for the site build
         (arabic section/table numbers, numbered figures, eqn paragraphs), copy figures and the IEEE PDF
"""
__version__ = "1.1.0"

import re, shutil, subprocess
from pathlib import Path
from bs4 import BeautifulSoup

SRC = Path(__file__).resolve().parent
SITE = SRC.parent.parent            # papers/
SLUG = "fft-envelope-analysis-bearing-diagnostics"
ROMAN = ["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI","XXII","XXIII","XXIV","XXV","XXVI"]
ROM = {r: i + 1 for i, r in enumerate(ROMAN)}

md = (SRC / "paper.md").read_text()
front, body = md.split("\n---\n", 1)
abstract = re.search(r"abstract: \|\n(.*?)\nkeywords:", front, re.S).group(1).strip()
keywords = re.search(r'keywords: "(.*?)"', front).group(1)


def roman_refs(s):
    s = re.sub(r"Sections ([IVX]+)–([IVX]+)", lambda m: f"Sections {ROM[m.group(1)]}–{ROM[m.group(2)]}", s)
    s = re.sub(r"Sections ([IVX]+) and ([IVX]+)", lambda m: f"Sections {ROM[m.group(1)]} and {ROM[m.group(2)]}", s)
    s = re.sub(r"Section ([IVX]+)-([A-H])\b", lambda m: f"Section {ROM[m.group(1)]}.{ord(m.group(2)) - 64}", s)
    s = re.sub(r"Section ([IVX]+)\b", lambda m: f"Section {ROM[m.group(1)]}", s)
    s = re.sub(r"Table ([IVX]+)\b", lambda m: f"Table {ROM[m.group(1)]}", s)
    return s


body = roman_refs(body)
# equation numbers: \tag{n} is shown as (n) inside the MathML (browsers ignore \tag)
eqnums = re.findall(r"\\tag\{(\d+)\}", body)
# aligned blocks: number goes after the whole block
body = re.sub(r"\\tag\{(\d+)\}", r"\\qquad\\qquad (\1)", body)
tmp = SRC / "_site_src.md"
tmp.write_text(body)
html = subprocess.run(["pandoc", str(tmp), "-f", "markdown", "-t", "html5", "--mathml", "--wrap=none",
                       "--default-image-extension=png"], capture_output=True, text=True, check=True).stdout
tmp.unlink()
soup = BeautifulSoup(html, "html.parser")

out = ["""<style>
.tcap{font-family:Inter,system-ui,sans-serif;font-size:13.5px;color:var(--ink-soft);margin:22px auto 6px}
.eqn{text-align:center;font-size:1.05em;margin:14px 0;overflow-x:auto}
</style>
""", "## Abstract\n", f"<p>{abstract}</p>\n", f"<p><b>Index Terms</b>—{keywords[0].upper() + keywords[1:]}.</p>\n"]
sec = sub = fig_n = tab_n = 0


def inner(tag):
    return "".join(str(c) for c in tag.contents).strip()


for el in soup.children:
    if not getattr(el, "name", None):
        continue
    if el.name == "h1":
        title = el.get_text(" ", strip=True)
        if "unnumbered" in (el.get("class") or []):
            out.append(f"## {title}\n")
        else:
            sec += 1; sub = 0
            out.append(f"## {sec}. {title}\n")
    elif el.name == "h2":
        sub += 1
        out.append(f"### {sec}.{sub} {el.get_text(' ', strip=True)}\n")
    elif el.name == "p" and el.find("math", attrs={"display": "block"}) and len(el.get_text(strip=True)) < 900 \
            and len(el.find_all("math")) == 1:
        out.append(f'<p class="eqn">{el.find("math")}</p>\n')
    elif el.name == "figure":
        fig_n += 1
        img = el.find("img")
        src = Path(img["src"]).name
        cap = inner(el.find("figcaption"))
        alt = el.find("figcaption").get_text(" ", strip=True)[:150].replace('"', "'")
        mw = "100%" if "wide" in (img.get("class") or []) else "720px"
        out.append(f'<div class="figrow one"><figure id="fig-{fig_n}"><a class="zoom" href="img/{SLUG}/{src}" '
                   f'target="_blank" rel="noopener"><img src="img/{SLUG}/{src}" alt="{alt}" '
                   f'loading="lazy" style="background:#fff;width:100%;max-width:{mw}"></a><figcaption><b>Figure {fig_n}.</b> '
                   f'{cap}<span class="credit">Chart by the author</span></figcaption></figure></div>\n')
    elif el.name == "table":
        tab_n += 1
        cap = el.find("caption")
        cap_txt = inner(cap) if cap else ""
        if cap:
            cap.decompose()
        for c in el.find_all("colgroup"):
            c.decompose()
        out.append(f'<div class="tcap"><b>Table {tab_n}.</b> {cap_txt}</div>\n\n{el}\n')
    elif el.name == "div" and "refs" in (el.get("class") or []):
        for p in el.find_all("p"):
            t = inner(p)
            m = re.match(r"\[(\d+)\]\s*(.*)", t, re.S)
            out.append(f"{m.group(1)}. {m.group(2)}")
        out.append("")
    else:
        out.append(str(el) + "\n")

md_out = "\n".join(out)
(SITE / "_content" / f"{SLUG}.md").write_text(md_out)
imgdir = SITE / "img" / SLUG
imgdir.mkdir(parents=True, exist_ok=True)
for f in (SRC / "fig").glob("*.png"):
    shutil.copy(f, imgdir / f.name)
shutil.copy(SRC / f"{SLUG}.pdf", SITE / "pdf" / f"{SLUG}.pdf")
print("sections", sec, "figures", fig_n, "tables", tab_n, "numbered equations", len(eqnums))
