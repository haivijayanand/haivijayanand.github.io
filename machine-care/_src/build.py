#!/usr/bin/env python3
"""
TOOL:    machine-care/_src/build.py — builds the web edition (hub, 13 chapters, toolbox) and the A4 PDF of the book "Care Before Repair" from _src/*.txt
FAMILY:  machine-care
VERSION: 1.0.1
DATE:    2027-01-02
CHAT:    Book on operator care and plant reliability for GitHub
CHANGES: 1.0.1 - first published edition; PDF link in the toolbar
         1.0.0 - first version, text markup and page design from project-management/_src/build.py 1.0.0; adds figures, problems with answers, toolbox page and print edition
STATUS:  working

Run:  python3 _src/build.py          web edition
      python3 _src/build.py --pdf    web edition and care-before-repair.pdf (needs playwright with Chromium, and pypdf)
Markup:  @@ n starts a chapter;  summary: / goals: a | b;  ## section;  - list;  1. tick-off step;  | table |;  ``` formula ```;
!def / !warn / !note / !rig Title :: text;  !eg Title, lines up to a blank line;  !tpl ... !end;  !fig name :: caption;  !lab name :: text;
!prob question || answer;  ? question | right | wrong | wrong | wrong || why;  [Ch n] links to a chapter;  *italic*  **bold**
"""
import html, json, os, re, sys
__version__ = "1.0.1"
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.dirname(HERE); sys.path.insert(0, HERE); sys.dont_write_bytecode = True
import figs
DATE, CHAT = "2027-01-02", "Book on operator care and plant reliability for GitHub"
BOOK, SUB = "Care Before Repair", "Operator Care, Diagnosis and Plant Reliability"
PARTS = {1: ("Part 1 · See", "What a small fault costs, how machines deteriorate, and how to notice in time"), 2: ("Part 2 · Care", "Safe isolation, the basic conditions, and operators who look after their own machine"), 3: ("Part 3 · Understand", "Honest numbers, causes proven by evidence, and reliability without fear"), 4: ("Part 4 · Decide", "The right task, the right instrument, the right spare part, and a 90-day programme")}
SYL = [(1, "small-faults", "What a Small Fault Costs", "Early or late repair"), (1, "deterioration", "How Machines Wear Out", "Inspection interval"), (1, "normal-visible", "Making Normal Visible", "Sort the tags"),
       (2, "safe-to-touch", "Safe to Touch", "Isolate the press"), (2, "clean-lubricate-tighten", "Clean, Lubricate, Tighten", "Grease and torque"), (2, "operator-care", "Operators Who Own Their Machine", "Step audit"),
       (3, "numbers", "Numbers You Can Trust", "Loss waterfall"), (3, "evidence", "Let the Evidence Vote", "Evidence table"), (3, "reliability", "Reliability Without Fear", "Weibull and redundancy"),
       (4, "right-task", "Choosing the Right Task", "Best replacement age"), (4, "instruments", "Listening With Instruments", "Spectrum reader"), (4, "planning-spares", "Planning, Spares and Records", "Spare-parts level"), (4, "ninety-days", "Three Cases and Ninety Days", "90-day plan, exam, certificate")]
N = len(SYL); PRINT = False; answers = []
def fn(n): return "ch-%02d-%s.html" % (n, SYL[n - 1][1])
def inline(s):
    s = re.sub(r"&(?!#?\w+;)", "&amp;", s); s = re.sub(r"<(?![a-zA-Z/])", "&lt;", s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", s); s = re.sub(r"(?<!\*)\*([^*\n]+?)\*(?!\*)", r"<i>\1</i>", s)
    return re.sub(r"\[Ch (\d+)\]", lambda m: '<a href="%s">Chapter %s</a>' % ("#ch" + m[1] if PRINT else fn(int(m[1])), m[1]), s)

def body(lines, ch=0):
    out, quiz, i, opened = [], [], 0, False
    def block(pred):
        nonlocal i
        b = []
        while i < len(lines) and pred(lines[i]): b.append(lines[i]); i += 1
        return b
    while i < len(lines):
        s = lines[i]
        if not s.strip(): i += 1; continue
        if s.startswith("## "):
            if opened: out.append("</section>")
            out.append("<section><h2>%s</h2>" % inline(s[3:])); opened = True; i += 1
        elif s.startswith("- "): out.append("<ul>" + "".join("<li>%s</li>" % inline(x[2:]) for x in block(lambda x: x.startswith("- "))) + "</ul>")
        elif re.match(r"\d+\. ", s): out.append('<ol class="steps">' + "".join("<li>%s</li>" % inline(x.split(". ", 1)[1]) for x in block(lambda x: re.match(r"\d+\. ", x))) + "</ol>")
        elif s.startswith("|"):
            rows = [[c.strip() for c in re.sub(r"^\||\|$", "", x.strip()).split("|")] for x in block(lambda x: x.startswith("|"))]
            assert len({len(r) for r in rows}) == 1, rows
            out.append('<div class="tw"><table>' + "".join(("<thead>" if k == 0 else "") + "<tr>" + "".join("<%s>%s</%s>" % (t, inline(c), t) for c in r) + "</tr>" + ("</thead>" if k == 0 else "") for k, r in enumerate(rows) for t in ["th" if k == 0 else "td"]) + "</table></div>")
        elif s.startswith("```"):
            i += 1; b = block(lambda x: not x.startswith("```")); i += 1; out.append('<div class="fx" style="white-space:pre">%s</div>' % "\n".join(map(inline, b)))
        elif s.startswith("!eg "):
            i += 1; b = block(lambda x: x.strip()); out.append('<div class="eg"><b>%s</b><span class="mono">%s</span></div>' % (inline(s[4:]), "\n".join(map(inline, b))))
        elif s.startswith("!tpl"):
            i += 1; b = block(lambda x: x.strip() != "!end"); i += 1; out.append('<pre class="tpl">%s</pre>' % html.escape("\n".join(b)))
        elif s.startswith("!fig "):
            nm, t = s[5:].split(" :: ", 1); out.append('<figure class="fig">%s<figcaption>%s</figcaption></figure>' % (figs.fig(nm.strip()), inline(t))); i += 1
        elif s.startswith("!prob "):
            q, a = s[6:].split(" || "); k = "%d.%d" % (ch, 1 + sum(1 for x in answers if x[0].startswith("%d." % ch))); answers.append((k, a))
            out.append('<div class="pr"><b class="p">Problem %s</b> %s%s</div>' % (k, inline(q), "" if PRINT else "<details><summary>Answer</summary>%s</details>" % inline(a))); i += 1
        elif s.startswith("!exam"): out.append("%%EXAM%%"); i += 1
        elif s.startswith("!cert"): out.append("" if PRINT else '<h3>Certificate</h3><div class="widget" data-w="cert" data-from="1" data-to="%d" data-key="exam"></div>' % N); i += 1
        elif s.startswith("!lab "):
            nm, t = s[5:].split(" :: ", 1)
            out.append('<div class="note"><b>On the web edition.</b> %s</div>' % inline(t) if PRINT else '<p>%s</p><div class="widget" data-w="%s"></div>' % (inline(t), nm.strip())); i += 1
        elif s.startswith("!"):
            kind, rest = s[1:].split(" ", 1); ti, tx = rest.split(" :: ", 1); cls = {"def": "def", "warn": "warn", "note": "note", "rig": "pk"}[kind]
            out.append('<div class="%s"><b>%s</b> %s</div>' % (cls, inline(ti) + ("" if ti[-1] in ".?!" else "."), inline(tx))); i += 1
        elif s.startswith("? "):
            q, why = s[2:].split(" || "); p = [x.strip() for x in q.split(" | ")]; assert len(p) == 5, s
            quiz.append({"q": inline(p[0]), "o": [inline(x) for x in p[1:]], "a": 0, "e": inline(why)}); i += 1
        else: out.append("<p>%s</p>" % inline(s)); i += 1
    if opened: out.append("</section>")
    return "\n".join(out), quiz

def load():
    ch = {}; answers.clear()
    for w in range(1, 5):
        for part in re.split(r"(?m)^@@ ", open(os.path.join(HERE, "part%d.txt" % w), encoding="utf-8").read())[1:]:
            n, rest = part.split("\n", 1); ls = rest.split("\n"); d = {}
            while ls and not ls[0].startswith("## "):
                if ":" in ls[0]: k, v = ls[0].split(":", 1); d[k] = v.strip()
                ls.pop(0)
            d["html"], d["quiz"] = body(ls, int(n)); ch[int(n)] = d
    assert sorted(ch) == list(range(1, N + 1)); assert all(len(d["quiz"]) >= 5 for d in ch.values())
    return ch
def toolbox():
    t = open(os.path.join(HERE, "toolbox.txt"), encoding="utf-8").read(); rows = []
    for m, d, a in (("M8", 8, 36.6), ("M10", 10, 58.0), ("M12", 12, 84.3), ("M16", 16, 157)):
        f = .75 * 580 * a; rows.append("| %s | %g | %.1f | %.0f | %.0f |" % (m, a, f / 1000, .2 * f * d / 1000, .15 * f * d / 1000))
    return body(t.replace("%%BOLTS%%", "\n".join(rows)).replace("%%ANSWERS%%", "| Problem | Answer |\n" + "\n".join("| %s | %s |" % a for a in answers)).split("\n"))[0]

E = html.escape
def head(file, what, title, desc):
    return f'''<!DOCTYPE html>
<!--
TOOL:    machine-care/{file} — {E(what)}
FAMILY:  machine-care
VERSION: {__version__}
DATE:    {DATE}
CHAT:    {CHAT}
CHANGES: {__version__} - first published edition, generated by _src/build.py
STATUS:  working
-->
<html lang="en" data-theme="light">
<head>
<script src="/assets/js/site-theme.js"></script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{E(title)} — K Vijay Anand</title>
<meta name="description" content="{E(desc)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/cb.css">
<script type="module" src="/assets/js/site-progress.js"></script>
</head>'''
def bar(extra=""): return f'''<div class="toolbar"><a href="index.html">← Contents</a><button id="sbBtn" title="Show / hide sidebar (M)">☰ Sidebar</button><button id="themeBtn" title="Light / dark (T)">◐ Theme</button><button id="fsBtn" title="Full screen (F)">⤢ Full screen</button><a href="toolbox.html">🧰 Toolbox</a><a href="care-before-repair.pdf">📄 PDF</a><span class="sp"></span><span class="prog"></span>{extra}</div>'''
def foot(): return f'<footer>{BOOK} · K Vijay Anand · <a href="/">haivijayanand.github.io</a> · The plant, people and figures are invented. For learning only: your site\'s safety rules, the machine maker\'s manual and the law come first.</footer><script>window.SW_DAYS={json.dumps([[fn(i + 1), s[2]] for i, s in enumerate(SYL)], ensure_ascii=False)};</script><script src="assets/cb.js"></script>'
def page(n, d):
    w, slug, title, lab = SYL[n - 1]; k = [1]
    def num(m): k[0] += 1; return '<h2><span class="n">%d</span>' % k[0]
    c = re.sub("<h2>", num, d["html"]); ex = n == N; J = json.dumps(d["quiz"], ensure_ascii=False)
    c = c.replace("%%EXAM%%", '<p>%d questions. Click an answer to see the explanation.</p><script type="application/json" id="exam-data">%s</script><div class="widget" data-w="exam" data-src="exam-data" data-key="exam"></div>' % (len(d["quiz"]), J))
    quiz = "" if ex else '<section id="quiz"><h2><span class="n">%d</span>Quick quiz</h2><p>%d questions. Click an answer to see the explanation.</p><div class="quizbox" data-src="quiz-data"></div><script type="application/json" id="quiz-data">%s</script></section>' % (k[0] + 1, len(d["quiz"]), J)
    pv = (fn(n - 1), "← Chapter %d" % (n - 1), SYL[n - 2][2]) if n > 1 else ("index.html", "← Book", "Contents"); nx = (fn(n + 1), "Chapter %d →" % (n + 1), SYL[n][2]) if n < N else ("toolbox.html", "Toolbox →", "Formulas, templates, answers")
    nav = "".join('<a href="%s">%s</a>' % x for x in ([(fn(n - 1), "◀ Ch %d" % (n - 1))] if n > 1 else []) + ([(fn(n + 1), "Ch %d ▶" % (n + 1))] if n < N else []))
    return head(fn(n), f"{BOOK}, Chapter {n}: {title}", f"Chapter {n}: {title} — {BOOK}", d["summary"]) + f'''
<body data-day="{n}">
{bar(nav)}
<header class="hero"><div class="series">{BOOK} · {PARTS[w][0]} · Chapter {n}</div><h1>{E(title)}</h1><p>{inline(d["summary"])}</p><div class="meta"><span>🧪 Lab: {E(lab)}</span><span>{"🎓 %d-question final assessment" % len(d["quiz"]) if ex else "❓ %d-question quiz" % len(d["quiz"])}</span></div></header>
<div class="wrap"><aside id="toc"></aside><main>
<section id="goals"><h2><span class="n">1</span>After this chapter you can</h2><ul class="goals">{"".join("<li>%s</li>" % inline(g.strip()) for g in d["goals"].split("|"))}</ul></section>
{c}
{quiz}
<div class="donebar"><button>Mark Chapter {n} as complete</button><span class="hint">Progress is kept in this browser.</span></div>
<div class="pager"><a class="pv" href="{pv[0]}"><small>{pv[1]}</small>{E(pv[2])}</a><a class="nx" href="{nx[0]}"><small>{nx[1]}</small>{E(nx[2])}</a></div>
</main></div>
{foot()}
</body></html>
'''
def hub(ch):
    nq = sum(len(ch[n]["quiz"]) for n in range(1, N)); cards = ""
    for w in PARTS: cards += f'<div class="week"><h2>{PARTS[w][0]}</h2><p>{PARTS[w][1]}</p><div class="dgrid">' + "".join(f'<a class="dcard" data-day="{i + 1}" href="{fn(i + 1)}"><div class="no">Chapter {i + 1}</div><b>{E(s[2])}</b><span>{E(ch[i + 1]["summary"])}</span></a>' for i, s in enumerate(SYL) if s[0] == w) + "</div></div>"
    return head("index.html", f"{BOOK}: cover page, contents and progress", f"{BOOK}: {SUB}", "A free book on operator care, root-cause diagnosis, reliability and maintenance planning, in plain language, with 13 chapters, live labs, worked examples and a PDF edition.") + f'''
<body>
{bar()}
<header class="hero"><div class="series">A free book in 13 chapters</div><h1>{BOOK}</h1><p style="font-size:22px">{SUB}</p><p style="margin-top:12px">Machines rarely fail without notice. This book is about noticing, and then doing the right thing in time. It is written in plain language for operators, technicians, planners, engineers and students, and follows one invented packaging plant from a leak nobody wrote down to a 90-day programme that can be measured.</p><div class="meta"><span>K Vijay Anand</span><span>13 live labs</span><span>{len(answers)} problems with answers</span><span>{nq} quiz questions + {len(ch[N]["quiz"])}-question assessment</span><span>First edition, January 2027</span></div></header>
<div class="hubw"><div id="hubprog"></div>
<div class="cols" style="margin-top:18px">
<div class="box"><b class="t">Operators and technicians</b>Start with Chapters 1 to 6, then 8. Each ends with something to try at your own machine this week.</div>
<div class="box"><b class="t">Engineers and planners</b>Read straight through. Chapters 7 to 12 carry the arithmetic, with every step shown.</div>
<div class="box"><b class="t">Students</b>Work the problems before opening the answers, and use the labs to see how each result moves.</div>
<div class="box"><b class="t">To print or read offline</b><a href="care-before-repair.pdf">A4 PDF edition</a> · <a href="toolbox.html">Toolbox: formulas, templates, answers, glossary</a></div>
</div>
{cards}
<p class="hint" style="margin-top:26px">Keyboard: <kbd>M</kbd> sidebar · <kbd>F</kbd> full screen · <kbd>T</kbd> light/dark · <kbd>P</kbd> play · <kbd>S</kbd> step · <kbd>X</kbd> pause · <kbd>[</kbd> <kbd>]</kbd> previous / next chapter. <button class="btn" onclick="SW.resetProgress()">Reset my progress</button></p>
</div>
{foot()}
</body></html>
'''
def toolpage(t):
    k = [0]
    def num(m): k[0] += 1; return '<h2><span class="n">%d</span>' % k[0]
    return head("toolbox.html", f"{BOOK}: formulas, templates, tables, answers, glossary and sources", f"Toolbox — {BOOK}", "Formulas, templates, quick tables, answers, glossary and sources for the book Care Before Repair.") + f'''
<body>{bar()}
<header class="hero"><div class="series">{BOOK}</div><h1>Toolbox</h1><p>Everything you may want to find again: formulas, templates to copy, quick tables, answers, glossary and sources.</p></header>
<div class="wrap"><aside id="toc"></aside><main>{re.sub("<h2>", num, t)}</main></div>{foot()}</body></html>
'''
PCSS = '''@page{size:A4;margin:15mm 17mm 16mm}@page cover{margin:0}
body{background:#fff;font-size:10.3pt;line-height:1.46}main p,main li,p,li{max-width:none}
section{border:0;padding:0;margin:0 0 10pt;border-radius:0}section h2{font-size:15pt;margin:14pt 0 5pt;break-after:avoid;display:block}
h1,h2,h3{break-after:avoid}p{margin:5pt 0;orphans:3;widows:3}li{margin:2pt 0}
.cover{page:cover;height:296mm;padding:50mm 24mm;background:linear-gradient(150deg,#0b2447,#1f5fbf 62%,#d9822b);color:#fff;-webkit-print-color-adjust:exact}
.cover h1{font-size:46pt;margin:0 0 6mm}.cover .sb{font-size:18pt}.cover .au{margin-top:120mm;font-size:15pt}
.ch{break-before:page}.ch .no{letter-spacing:.14em;text-transform:uppercase;color:#566173;font-size:9.5pt}.ch h1{font-size:25pt;margin:2pt 0 6pt;color:#0e3a7a}.ch .sm{font-size:12pt;color:#566173;border-bottom:2pt solid #d9822b;padding-bottom:8pt}
table{font-size:9.3pt;margin:6pt 0}th,td{padding:3pt 6pt}tr{break-inside:avoid}thead{display:table-header-group}
.def,.warn,.note,.pk,.eg,.pr,figure.fig,.fx,pre.tpl{break-inside:avoid}.def,.warn,.note,.pk,.eg,.fx{padding-top:5pt;padding-bottom:5pt;margin:7pt 0}.pr{padding:4pt 9pt;margin:5pt 0}.eg .mono{font-size:8.4pt;white-space:pre-wrap}.fx{font-size:8.3pt;white-space:pre-wrap!important}.tw{overflow:visible}thead{break-after:avoid}thead+tr,thead+tbody>tr:first-child{break-before:avoid}pre.tpl{font-size:7.9pt;max-height:none;overflow:visible;white-space:pre}
ol.steps li{background:none;border:0;padding:2pt 0 2pt 24pt;margin:1pt 0;border-radius:0}ol.steps li::before{width:15pt;height:15pt;font-size:8.5pt;left:0;top:3pt;border-width:1pt}
.key{font-size:8.4pt}.key td,.key th{padding:1pt 6pt}
figure.fig{padding:6pt;margin:8pt 0}figure.fig svg{max-width:150mm}figure.fig figcaption{font-size:9pt}a{color:inherit;text-decoration:none}
.toc td{border:0;border-bottom:.5pt dotted #aab}.toc td:last-child{text-align:right;width:14mm}.toc .pt td{font-weight:700;color:#0e3a7a;padding-top:8pt}
.qz{font-size:9pt;line-height:1.36}.qz>div{break-inside:avoid;margin:3.5pt 0}.qz span{display:inline-block;margin-right:12pt}'''
def order(ch, q): import random; o = list(range(4)); random.Random(ch * 100 + q).shuffle(o); return o
def qprint(n, d):
    return '<section class="qz">%s%s</section>' % ("" if n == N else "<h2>Quick quiz</h2>", "".join("<div><b>%d.</b> %s<br>%s</div>" % (j + 1, q["q"], "".join("<span>(%s) %s</span>" % ("abcd"[a], q["o"][k]) for a, k in enumerate(order(n, j)))) for j, q in enumerate(d["quiz"])))
def printed(ch, tb, pg):
    row = lambda a, b, k: "<tr><td>%s</td><td>%s</td><td>%s</td></tr>" % (a, b, pg.get(k, "")); toc = ""
    for w in PARTS: toc += '<tr class="pt"><td colspan="3">%s</td></tr>' % PARTS[w][0] + "".join(row(i + 1, E(s[2]), i + 1) for i, s in enumerate(SYL) if s[0] == w)
    toc += '<tr class="pt"><td colspan="3">Reference</td></tr>' + row("", "Toolbox: formulas, templates, answers, glossary, sources", "T")
    key = '<section><h2>Key to the quizzes</h2><table class="key"><tr><th>Chapter</th><th>Answers</th></tr>' + "".join("<tr><td>%d</td><td>%s</td></tr>" % (n, " · ".join("%d %s" % (j + 1, "abcd"[order(n, j).index(0)]) for j in range(len(ch[n]["quiz"])))) for n in ch) + "</table></section>"
    b = ""
    for n, d in ch.items():
        w, _, t, _ = SYL[n - 1]; h = d["html"].replace("%%EXAM%%", "<p>The questions follow. The key is at the end of the Toolbox.</p>") if n == N else d["html"]
        b += f'<div class="ch" id="ch{n}"><div class="no">{PARTS[w][0]} · Chapter {n}</div><h1>{E(t)}</h1><p class="sm">{inline(d["summary"])}</p>{h}{qprint(n, d)}</div>'
    css = open(os.path.join(OUT, "assets/cb.css"), encoding="utf-8").read()
    return f'''<!DOCTYPE html><html lang="en" data-theme="light"><head><meta charset="UTF-8"><title>{BOOK}: {SUB}</title><style>{css}
{PCSS}</style></head><body><div class="cover"><h1>{BOOK}</h1><div class="sb">{SUB}</div><div class="au">K Vijay Anand<br><span style="font-size:11pt">First edition · January 2027 · haivijayanand.github.io</span></div></div>
<div class="ch"><h1>Contents</h1><table class="toc">{toc}</table><p style="margin-top:14pt"><b>Please note.</b> The plant, the people and all figures about them are invented for teaching. This book explains principles and does not replace your site's safety procedures, the machine maker's manual, authorised training or the law that applies to you.</p></div>
<main>{b}<div class="ch" id="tb"><div class="no">Reference</div><h1>Toolbox</h1>{tb}{key}</div></main></body></html>'''
def pdf():
    global PRINT
    from playwright.sync_api import sync_playwright; from pypdf import PdfReader
    PRINT = True; ch = load(); tb = toolbox(); pg = {}; dst = os.path.join(OUT, "care-before-repair.pdf")
    with sync_playwright() as p:
        b = p.chromium.launch(); q = b.new_page()
        for _ in range(2):
            q.set_content(printed(ch, tb, pg), wait_until="load")
            q.pdf(path=dst, prefer_css_page_size=True, print_background=True, outline=True, tagged=True, display_header_footer=True, header_template="<span></span>", footer_template=f'<div style="width:100%;font:8px sans-serif;color:#566173;padding:0 17mm;display:flex;justify-content:space-between"><span>{BOOK} · K Vijay Anand</span><span class="pageNumber"></span></div>')
            for i, x in enumerate(PdfReader(dst).pages):
                t = re.sub(r"\s+", " ", x.extract_text()[:200]); m = re.match(r"\s*(?:.{0,40}?)PART \d · .{3,12}? · CHAPTER (\d+)", t, re.I)
                if m: pg[int(m[1])] = i + 1
                elif re.match(r"\s*(?:Care Before Repair · K Vijay Anand ?\d* ?)?REFERENCE Toolbox", t, re.I): pg["T"] = i + 1
        b.close()
    PRINT = False; print("pdf pages", len(PdfReader(dst).pages), pg); assert len(pg) == N + 1, pg
if __name__ == "__main__":
    ch = load(); tb = toolbox(); W = lambda f, s: open(os.path.join(OUT, f), "w", encoding="utf-8").write(s)
    for n in ch: W(fn(n), page(n, ch[n]))
    W("index.html", hub(ch)); W("toolbox.html", toolpage(tb)); print("built", N, "chapters,", len(answers), "problems,", sum(len(d["quiz"]) for d in ch.values()), "questions")
    if "--pdf" in sys.argv: pdf()
