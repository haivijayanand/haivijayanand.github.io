"""
TOOL:    to_site.py
FAMILY:  technical-papers / computer-storage-evolution-cost
VERSION: 1.0.1
DATE:    2026-11-29
CHAT:    Technical paper - evolution of computer storage, cost per GB, AI-driven SSD price surge
CHANGES: 1.0.1 - display equations split out as numbered .eqn lines, reference <p> wrappers removed; 1.0.0 - convert paper.tex into papers/_content/<slug>.md for the site build, copy figures and the IEEE PDF
"""
__version__ = "1.0.1"

import re, shutil, subprocess
from pathlib import Path
from bs4 import BeautifulSoup

SRC = Path(__file__).parent
SITE = Path("/home/claude/haivijayanand.github.io/papers")
SLUG = "computer-storage-evolution-cost"

ROMAN = {r: str(i) for i, r in enumerate(["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"]) if r}

tex = (SRC / "paper.tex").read_text()
aux = (SRC / "paper.aux").read_text()
cites = dict(re.findall(r"\\bibcite\{([^}]+)\}\{(\d+)\}", aux))
labels = dict(re.findall(r"\\newlabel\{([^}]+)\}\{\{([^}]+)\}", aux))

s = tex
s = re.sub(r"~?\\cite\{([^}]+)\}", lambda m: " [" + "], [".join(cites[k.strip()] for k in m.group(1).split(",")) + "]", s)
# section and table numbers become arabic on the web page (site convention); figures are already arabic
s = re.sub(r"\\ref\{([^}]+)\}", lambda m: ROMAN.get(labels[m.group(1)], labels[m.group(1)]), s)
s = s.replace(r"\newcommand{\usd}{US\$}", "").replace(r"\usd", r"US\$")
head, rest = s.split(r"\begin{thebibliography}{99}\setlength{\itemsep}{0pt}", 1)
bib, tail = rest.split(r"\end{thebibliography}", 1)
items = re.split(r"\\bibitem\{[^}]+\}", bib)[1:]
head = head.replace(r"\balance", "").replace(r"\footnotesize" + "\n", "")
ab = re.search(r"\\textbf\{\\textit\{Abstract\}\}---(.*?)\\\\\[2mm\]", head, re.S).group(1).strip()
it = re.search(r"\\textbf\{\\textit\{Index Terms\}\}---(.*?)\n\\end\{minipage\}", head, re.S).group(1).strip()
head = re.sub(r"\\twocolumn\[\{%.*?\\vspace\{5mm\}\n\}\]",
              lambda m: "\\section*{Abstract}\n" + ab + "\n\n\\textbf{Index Terms}---" + it + "\n", head, flags=re.S)
body_tex = head + "\\section*{References}\n\\begin{enumerate}\n" + "\n".join(r"\item " + i.strip() for i in items) + "\n\\end{enumerate}\n" + tail
tmp = SRC / "_site_src.tex"
tmp.write_text(body_tex)
html = subprocess.run(["pandoc", str(tmp), "-f", "latex", "-t", "html5", "--mathml", "--wrap=none"],
                      capture_output=True, text=True, check=True).stdout
soup = BeautifulSoup(html, "html.parser")

out = ["""<style>
.tcap{font-family:Inter,system-ui,sans-serif;font-size:13.5px;color:var(--ink-soft);margin:22px auto 6px}
.eqn{text-align:center;font-size:1.05em;margin:14px 0;overflow-x:auto}
</style>
"""]
sec = sub = 0
fig_n = tab_n = 0


def inner(tag):
    return "".join(str(c) for c in tag.contents).strip()


for el in soup.children:
    if not getattr(el, "name", None):
        continue
    if el.name == "h1":
        title = el.get_text(" ", strip=True)
        if title in ("Abstract", "Acknowledgement", "References"):
            out.append(f"## {title}\n")
        else:
            sec += 1; sub = 0
            out.append(f"## {sec}. {title}\n")
    elif el.name == "h2":
        sub += 1
        out.append(f"### {sec}.{sub} {el.get_text(' ', strip=True)}\n")
    elif el.name == "p":
        if el.find("math", attrs={"display": "block"}) and len(el.get_text(strip=True)) < 120:
            out.append(f'<p class="eqn">{inner(el)}</p>\n')
        else:
            out.append(str(el) + "\n")
    elif el.name == "figure":
        fig_n += 1
        img = el.find("img")
        src = Path(img["src"]).name
        cap = inner(el.find("figcaption"))
        out.append(f'<div class="figrow one"><figure id="fig-{fig_n}"><a class="zoom" href="img/{SLUG}/{src}" '
                   f'target="_blank" rel="noopener"><img src="img/{SLUG}/{src}" alt="{el.find("figcaption").get_text(" ", strip=True)[:150]}" '
                   f'loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure {fig_n}.</b> '
                   f'{cap}<span class="credit">Chart by the author</span></figcaption></figure></div>\n')
    elif el.name == "div" and el.find("table"):
        tab_n += 1
        t = el.find("table")
        cap = t.find("caption")
        cap_txt = inner(cap) if cap else ""
        if cap:
            cap.decompose()
        for a in ("style", "class"):
            t.attrs.pop(a, None)
        out.append(f'<div class="tcap"><b>Table {tab_n}.</b> {cap_txt}</div>\n\n{t}\n')
    elif el.name == "table":
        tab_n += 1
        cap = el.find("caption")
        cap_txt = inner(cap) if cap else ""
        if cap:
            cap.decompose()
        out.append(f'<div class="tcap"><b>Table {tab_n}.</b> {cap_txt}</div>\n\n{el}\n')
    elif el.name == "ol" and out and out[-1].startswith("## References"):
        for n, li in enumerate(el.find_all("li", recursive=False), 1):
            out.append(f"{n}. {inner(li)}")
        out.append("")
    elif el.name in ("ol", "ul", "div", "blockquote"):
        out.append(str(el) + "\n")
    else:
        out.append(str(el) + "\n")

md = "\n".join(out)
eq = [0]
def split_eq(m):
    eq[0] += 1
    return f'</p>\n\n<p class="eqn">{m.group(0)} &nbsp;&nbsp;&nbsp;({eq[0]})</p>\n\n<p>'
md = re.sub(r'<math display="block".*?</math>', split_eq, md, flags=re.S)
md = re.sub(r"<p>\s*</p>\n*", "", md)
md = re.sub(r"^(\d+\. )<p>(.*?)</p>$", r"\1\2", md, flags=re.M)
md = md.replace("<p><strong>Index Terms</strong>", "<p><b>Index Terms</b>")
(SITE / "_content" / f"{SLUG}.md").write_text(md)
imgdir = SITE / "img" / SLUG
imgdir.mkdir(parents=True, exist_ok=True)
for f in (SRC / "fig").glob("*.png"):
    shutil.copy(f, imgdir / f.name)
shutil.copy(SRC / f"{SLUG}.pdf", SITE / "pdf" / f"{SLUG}.pdf")
print("sections", sec, "figures", fig_n, "tables", tab_n)
