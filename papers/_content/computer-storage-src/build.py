"""
TOOL:    build.py
FAMILY:  technical-papers / computer-storage-evolution-cost
VERSION: 1.0.1
DATE:    2026-11-29
CHAT:    Technical paper - evolution of computer storage, cost per GB, AI-driven SSD price surge
CHANGES: 1.0.1 - numbered table/figure captions and roman section numbers in HTML; 1.0.0 - reorder references by first citation, build PDF (pdflatex) and standalone HTML (pandoc)
"""
__version__ = "1.0.1"

import base64, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).parent
TEX = ROOT / "paper.tex"
SLUG = "computer-storage-evolution-cost"


def reorder_bib(src: str) -> str:
    head, rest = src.split(r"\begin{thebibliography}{99}\setlength{\itemsep}{0pt}", 1)
    bib, tail = rest.split(r"\end{thebibliography}", 1)
    entries = re.findall(r"(\\bibitem\{([^}]+)\}.*?)(?=\\bibitem\{|\Z)", bib, flags=re.S)
    emap = {k: e.strip() for e, k in entries}
    order = []
    for grp in re.findall(r"\\cite\{([^}]+)\}", head):
        for k in grp.split(","):
            k = k.strip()
            if k not in order:
                order.append(k)
    missing = [k for k in emap if k not in order]
    unknown = [k for k in order if k not in emap]
    if unknown:
        sys.exit(f"cited but not in bibliography: {unknown}")
    if missing:
        print("WARNING uncited entries kept at end:", missing)
    new_bib = "\n".join(emap[k] for k in order + missing)
    return head + r"\begin{thebibliography}{99}\setlength{\itemsep}{0pt}" + "\n" + new_bib + "\n" + r"\end{thebibliography}" + tail


def run_pdflatex():
    for _ in range(3):
        r = subprocess.run(["pdflatex", "-interaction=nonstopmode", "paper.tex"], cwd=ROOT,
                           capture_output=True, text=True)
    if "Output written" not in r.stdout:
        sys.exit(r.stdout[-3000:])
    (ROOT / f"{SLUG}.pdf").write_bytes((ROOT / "paper.pdf").read_bytes())


def html_build(src: str):
    aux = (ROOT / "paper.aux").read_text()
    cites = dict(re.findall(r"\\bibcite\{([^}]+)\}\{(\d+)\}", aux))
    labels = dict(re.findall(r"\\newlabel\{([^}]+)\}\{\{([^}]+)\}", aux))
    s = src
    s = re.sub(r"~?\\cite\{([^}]+)\}",
               lambda m: " [" + ", ".join(cites[k.strip()] for k in m.group(1).split(",")) + "]", s)
    s = re.sub(r"\\ref\{([^}]+)\}", lambda m: labels[m.group(1)], s)
    s = s.replace(r"\newcommand{\usd}{US\$}", "").replace(r"\usd", r"US\$")
    # bibliography -> numbered plain list pandoc understands
    head, rest = s.split(r"\begin{thebibliography}{99}\setlength{\itemsep}{0pt}", 1)
    bib, tail = rest.split(r"\end{thebibliography}", 1)
    items = re.split(r"\\bibitem\{[^}]+\}", bib)[1:]
    bib_tex = "\\section*{References}\n\\begin{enumerate}\n" + "\n".join(r"\item " + i.strip() for i in items) + "\n\\end{enumerate}\n"
    s = head.replace(r"\balance", "").replace(r"\footnotesize" + "\n", "") + bib_tex + tail
    # replace twocolumn title block with plain abstract
    s = re.sub(r"\\twocolumn\[\{%.*?\\vspace\{5mm\}\n\}\]", lambda m: abstract_block(m.group(0)), s, flags=re.S)
    tmp = ROOT / "_html_src.tex"
    tmp.write_text(s)
    frag = subprocess.run(["pandoc", str(tmp), "-f", "latex", "-t", "html5", "--mathml", "--number-sections",
                           "--resource-path", str(ROOT)],
                          capture_output=True, text=True, check=True).stdout
    # pandoc numbers sections 1,2..; convert to roman like the PDF
    roman = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"]
    frag = re.sub(r'class="header-section-number">(\d+)</span>',
                  lambda m: f'class="header-section-number">{roman[int(m.group(1))]}.</span>', frag)
    frag = re.sub(r'class="header-section-number">(\d+)\.(\d+)</span>',
                  lambda m: f'class="header-section-number">{chr(64 + int(m.group(2)))}.</span>', frag)
    # embed figures
    def emb(m):
        p = ROOT / m.group(1)
        return 'src="data:image/png;base64,' + base64.b64encode(p.read_bytes()).decode() + '"'
    frag = re.sub(r'src="(fig/[^"]+\.png)"', emb, frag)
    roman_t = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"]
    it_t = iter(roman_t); it_f = iter(range(1, 50))
    frag = re.sub(r"<caption>", lambda m: f"<caption>Table {next(it_t)}. ", frag)
    frag = re.sub(r"<figcaption>", lambda m: f"<figcaption><b>Fig. {next(it_f)}.</b> ", frag)
    tpl = (ROOT / "template.html").read_text()
    out = tpl.replace("{{BODY}}", frag)
    (ROOT / f"{SLUG}.html").write_text(out)


def abstract_block(block: str) -> str:
    ab = re.search(r"\\textbf\{\\textit\{Abstract\}\}---(.*?)\\\\\[2mm\]", block, re.S).group(1)
    it = re.search(r"\\textbf\{\\textit\{Index Terms\}\}---(.*?)\n\\end\{minipage\}", block, re.S).group(1)
    return ("\\begin{quote}\n\\textbf{Abstract}---" + ab.strip() + "\n\n\\textbf{Index Terms}---" + it.strip()
            + "\n\\end{quote}\n")


if __name__ == "__main__":
    src = reorder_bib(TEX.read_text())
    TEX.write_text(src)
    run_pdflatex()
    html_build(src)
    print("built", SLUG)
