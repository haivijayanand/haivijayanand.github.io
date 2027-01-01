#!/usr/bin/env python3
"""
TOOL:    project-management/_src/build.py — builds the 30 day pages and the hub of the 30-Day Project Management Course from _src/week1-5.txt
FAMILY:  project-management
VERSION: 1.0.0
DATE:    2027-01-01
CHAT:    Project management course for engineers in GitHub
CHANGES: 1.0.0 - first version, page design from manufacturing/_src/build.py 1.1.0; sources are in a short text markup (see below)
STATUS:  working

Markup of the week files:  @@ n starts a day;  summary: / goals: a | b | c;  ## section;  ### sub-heading;  - list;  1. tick-off step;
| table | row | (first row is the heading);  ``` formula block ```;  !def / !warn / !note / !rig Title :: text;  !eg Title, then lines up to
a blank line;  !tpl, then a copyable template up to a line with !end;  !lab name :: text;  ? question | right | wrong | wrong | wrong || why
"""
import html, json, os, re
__version__ = "1.0.0"
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.dirname(HERE)
DATE = "2027-01-01"
CHAT = "Project management course for engineers in GitHub"
COURSE = "30-Day Project Management Course for Engineers"
SHORT = "Project Management Course"
WEEKS = {
    1: ("Week 1 · Starting right", "What a project is, choosing an approach, the business case, charter and stakeholders, requirements, scope and the work breakdown structure"),
    2: ("Week 2 · Planning time", "Estimating, network diagrams, the critical path, Gantt charts and baselines, schedule risk, crashing and fast-tracking"),
    3: ("Week 3 · People, money and buying", "Resource levelling, budget and S-curve, tendering, contracts, long-lead items and factory tests, team and RACI"),
    4: ("Week 4 · Risk, quality and change", "Risk register, contingency, design reviews and technology readiness, quality planning, configuration and change control, safety"),
    5: ("Week 5 · Control, lead and close", "Earned value, forecasting and recovery, reporting, leadership and ethics, commissioning and closing, final assessment"),
}
SYL = [
    (1, "what-is-a-project", "What a Project Is, and Why Projects Fail", "Life-cycle curves"),
    (1, "approaches", "Choosing an Approach: Stage-Gate, V-Model, Agile, Hybrid", "Approach selector"),
    (1, "business-case", "Feasibility, Business Case and Project Selection", "Project portfolio ranking"),
    (1, "charter-stakeholders", "Project Charter, Governance and Stakeholders", "Power–interest map"),
    (1, "requirements", "Requirements That Can Be Tested", "Requirement checker"),
    (1, "scope-wbs", "Scope and the Work Breakdown Structure", "WBS builder"),
    (2, "estimating", "Estimating Time and Cost", "Three-point estimator"),
    (2, "network", "Activities, Dependencies and the Network Diagram", "Network builder"),
    (2, "critical-path", "The Critical Path Method", "CPM solver, step by step"),
    (2, "gantt-baseline", "Gantt Charts, Milestones and the Baseline", "Gantt chart with progress"),
    (2, "schedule-risk", "PERT, Monte Carlo and Honest Dates", "Schedule simulation"),
    (2, "crashing", "Shortening a Schedule: Crashing and Fast-Tracking", "Crash-cost optimiser"),
    (3, "resources", "Resource Planning and Levelling", "Resource histogram"),
    (3, "budget-scurve", "Budget, Cash Flow and the S-Curve", "S-curve and payments"),
    (3, "procurement", "Procurement and Tendering", "Bid evaluation"),
    (3, "contracts", "Contract Types, Incentives and Damages", "Contract pay-off"),
    (3, "long-lead", "Long-Lead Items, Expediting, FAT and SAT", "Order-date planner"),
    (3, "team-raci", "Organisation, Team and RACI", "RACI checker"),
    (4, "risk-register", "Risk Identification and the Risk Register", "Risk matrix"),
    (4, "contingency", "Quantifying Risk: EMV, Decision Trees, Contingency", "Contingency simulation"),
    (4, "design-reviews", "Design Reviews, Technology Readiness and Verification", "Gate readiness check"),
    (4, "quality", "Quality Planning and Inspection", "Cost of late discovery"),
    (4, "change-control", "Configuration Management and Change Control", "Change impact calculator"),
    (4, "safety", "Safety, Environment and Legal Duties", "Permit finder"),
    (5, "earned-value", "Monitoring Progress with Earned Value", "Earned-value calculator"),
    (5, "recovery", "Forecasting, Buffers and Recovery", "Buffer fever chart"),
    (5, "reporting", "Meetings, Reports and Documents", "Status-report maker"),
    (5, "leadership", "Leadership, Negotiation, Conflict and Ethics", "Decision situations"),
    (5, "closing", "Commissioning, Acceptance and Closing", "Punch-list tracker"),
    (5, "capstone", "Capstone, Final Assessment and Certificate", "Exam + certificate"),
]
N = len(SYL)
def fn(n): return "day-%02d-%s.html" % (n, SYL[n - 1][1])
FONTS = '''<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/pm.css">'''

def inline(s):
    s = re.sub(r"&(?!#?\w+;)", "&amp;", s)
    s = re.sub(r"<(?![a-zA-Z/])", "&lt;", s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", s)
    return re.sub(r"\[Day (\d+)\]", lambda m: '<a href="%s">Day %s</a>' % (fn(int(m.group(1))), m.group(1)), s)

def body(lines):
    """Markup lines -> (html, quiz)"""
    out, quiz, i, opened = [], [], 0, False
    def block(pred):
        nonlocal i
        b = []
        while i < len(lines) and pred(lines[i]): b.append(lines[i]); i += 1
        return b
    while i < len(lines):
        L = lines[i]
        if not L.strip(): i += 1; continue
        if L.startswith("## "):
            if opened: out.append("</section>")
            out.append("<section><h2>%s</h2>" % inline(L[3:])); opened = True; i += 1
        elif L.startswith("### "): out.append("<h3>%s</h3>" % inline(L[4:])); i += 1
        elif L.startswith("- "): out.append("<ul>" + "".join("<li>%s</li>" % inline(x[2:]) for x in block(lambda x: x.startswith("- "))) + "</ul>")
        elif re.match(r"\d+\. ", L): out.append('<ol class="steps">' + "".join("<li>%s</li>" % inline(x.split(". ", 1)[1]) for x in block(lambda x: re.match(r"\d+\. ", x))) + "</ol>")
        elif L.startswith("|"):
            rows = [[c.strip() for c in x.strip().strip("|").split("|")] for x in block(lambda x: x.startswith("|"))]
            assert len({len(r) for r in rows}) == 1, rows
            out.append('<div class="tw"><table>' + "".join("<tr>" + "".join("<%s>%s</%s>" % (t, inline(c), t) for c in r) + "</tr>" for k, r in enumerate(rows) for t in ["th" if k == 0 else "td"]) + "</table></div>")
        elif L.startswith("```"):
            i += 1; b = block(lambda x: not x.startswith("```")); i += 1
            out.append('<div class="fx" style="white-space:pre">%s</div>' % "\n".join(map(inline, b)))
        elif L.startswith("!eg "):
            i += 1; b = block(lambda x: x.strip()); out.append('<div class="eg"><b>%s</b><span class="mono">%s</span></div>' % (inline(L[4:]), "\n".join(map(inline, b))))
        elif L.startswith("!tpl"):
            i += 1; b = block(lambda x: x.strip() != "!end"); i += 1; out.append('<pre class="tpl">%s</pre>' % html.escape("\n".join(b)))
        elif L.startswith("!exam"): out.append('<script type="application/json" id="exam-data">%%EXAM%%</script><div class="widget" data-w="exam" data-src="exam-data" data-key="exam"></div>'); i += 1
        elif L.startswith("!lab "):
            nm, t = L[5:].split(" :: ", 1); out.append('<p>%s</p><div class="widget" data-w="%s"></div>' % (inline(t), nm.strip())); i += 1
        elif L.startswith("!"):
            kind, rest = L[1:].split(" ", 1); ti, tx = rest.split(" :: ", 1); cls = {"def": "def", "warn": "warn", "note": "note", "rig": "pk"}[kind]
            out.append('<div class="%s"><b>%s</b> %s</div>' % (cls, inline(ti) + ("" if cls == "pk" else "."), inline(tx))); i += 1
        elif L.startswith("? "):
            q, why = L[2:].split(" || "); p = [x.strip() for x in q.split(" | ")]; assert len(p) == 5, L
            quiz.append({"q": inline(p[0]), "o": [inline(x) for x in p[1:]], "a": 0, "e": inline(why)}); i += 1
        else: out.append("<p>%s</p>" % inline(L)); i += 1
    if opened: out.append("</section>")
    return "\n".join(out), quiz

def load_days():
    days = {}
    for w in range(1, 6):
        src = open(os.path.join(HERE, "week%d.txt" % w), encoding="utf-8").read()
        for part in re.split(r"(?m)^@@ ", src)[1:]:
            n, rest = part.split("\n", 1); ls = rest.split("\n"); d = {}
            while ls and not ls[0].startswith("## "):
                if ":" in ls[0]: k, v = ls[0].split(":", 1); d[k] = v.strip()
                ls.pop(0)
            d["html"], d["quiz"] = body(ls); days[int(n)] = d
    return days

def header(file, what):
    return f'''<!DOCTYPE html>
<!--
TOOL:    project-management/{file} — {html.escape(what)}
FAMILY:  project-management
VERSION: {__version__}
DATE:    {DATE}
CHAT:    {CHAT}
CHANGES: {__version__} - generated by _src/build.py from the week sources
STATUS:  working
-->'''
TOOLBAR = '''<div class="toolbar">
  <a href="./">← All days</a>
  <button id="sbBtn" title="Show / hide contents (M)">☰ Contents</button>
  <button id="themeBtn" title="Light / dark (T)">◐ Theme</button>
  <button id="fsBtn" title="Full screen (F)">⤢ Full screen</button>
  <span class="sp"></span><span class="prog"></span>{extra}
</div>'''
DAYS_JS = "<script>window.SW_DAYS=" + json.dumps([[fn(i + 1), s[2]] for i, s in enumerate(SYL)], ensure_ascii=False) + ";</script>"
FOOT = '<footer>' + COURSE + ' · K Vijay Anand · <a href="/">haivijayanand.github.io</a> · The running example and all its figures are invented. A learning resource, not legal or financial advice: follow your own organisation\'s rules and the law that applies to you.</footer>'

def page(n, d):
    wk, slug, title, labname = SYL[n - 1]; E = html.escape
    k = [1]
    def num(m): k[0] += 1; return '<h2><span class="n">%d</span>' % k[0]
    content = re.sub("<h2>", num, d["html"])
    exam = n == N
    if exam: content = content.replace("%%EXAM%%", json.dumps(d["quiz"], ensure_ascii=False))
    prev_ = '<a class="pv" href="%s"><small>← Day %d</small>%s</a>' % (fn(n - 1), n - 1, E(SYL[n - 2][2])) if n > 1 else '<a class="pv" href="./"><small>← Course home</small>All days</a>'
    next_ = '<a class="nx" href="%s"><small>Day %d →</small>%s</a>' % (fn(n + 1), n + 1, E(SYL[n][2])) if n < N else '<a class="nx" href="./"><small>Course home →</small>All days</a>'
    nav = ('<a href="%s" title="Previous day ([)">◀ Day %d</a>' % (fn(n - 1), n - 1) if n > 1 else '') + ('<a href="%s" title="Next day (])">Day %d ▶</a>' % (fn(n + 1), n + 1) if n < N else '')
    quiz = '' if exam else '<section id="quiz"><h2><span class="n">%d</span>Quick quiz</h2><p>%d questions. Click an answer — you get the explanation straight away.</p><div class="quizbox" data-src="quiz-data"></div><script type="application/json" id="quiz-data">%s</script></section>' % (k[0] + 1, len(d["quiz"]), json.dumps(d["quiz"], ensure_ascii=False))
    return header(fn(n), "%s, Day %02d: %s" % (SHORT, n, title)) + f'''
<html lang="en" data-theme="light">
<head>
<script src="/assets/js/site-theme.js"></script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Day {n}: {E(title)} — {SHORT} — K Vijay Anand</title>
<meta name="description" content="{E(d['summary'])}">
{FONTS}
  <script type="module" src="/assets/js/site-progress.js"></script>
</head>
<body data-day="{n}">
{TOOLBAR.format(extra=nav)}
<header class="hero">
  <div class="series">{COURSE} · {WEEKS[wk][0].split(' · ')[0]} · Day {n:02d}</div>
  <h1>{E(title)}</h1>
  <p>{inline(d['summary'])}</p>
  <div class="meta"><span>⏱ about 1½–2 hours</span><span>🧪 Lab: {E(labname)}</span><span>{'🎓 ' + str(len(d['quiz'])) + '-question final assessment' if exam else '❓ ' + str(len(d['quiz'])) + '-question quiz'}</span></div>
</header>
<div class="wrap">
<aside id="toc"></aside>
<main>
<section id="goals"><h2><span class="n">1</span>Today's goals</h2><ul class="goals">{''.join('<li>%s</li>' % inline(g.strip()) for g in d['goals'].split('|'))}</ul></section>
{content}
{quiz}
<div class="donebar"><button>Mark Day {n} as complete</button><span class="hint">Progress is kept in this browser (and in your account when signed in).</span></div>
<div class="pager">{prev_}{next_}</div>
</main>
</div>
{FOOT}
{DAYS_JS}
<script src="assets/pm.js"></script>
</body>
</html>
'''

def hub(days):
    weeks = ''
    for w in range(1, 6):
        cards = ''.join(f'<a class="dcard" data-day="{i + 1}" href="{fn(i + 1)}"><div class="no">Day {i + 1:02d}</div><b>{html.escape(s[2])}</b><span>🧪 {html.escape(s[3])}</span></a>' for i, s in enumerate(SYL) if s[0] == w)
        weeks += f'<div class="week"><h2>{WEEKS[w][0]}</h2><p>{WEEKS[w][1]}</p><div class="dgrid">{cards}</div></div>'
    nq = sum(len(days[n]["quiz"]) for n in range(1, N)); nx = len(days[N]["quiz"])
    return header("index.html", COURSE + ": hub page with schedule and progress") + f'''
<html lang="en" data-theme="light">
<head>
<script src="/assets/js/site-theme.js"></script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{COURSE} — interactive — K Vijay Anand</title>
<meta name="description" content="A free project management course in 30 days for engineers: business case, WBS, critical path, Gantt, PERT and Monte Carlo, crashing, resources, budget, tendering, contracts, risk, design reviews, change control, earned value and closing, with a live lab and quiz every day.">
{FONTS}
  <script type="module" src="/assets/js/site-progress.js"></script>
</head>
<body>
{TOOLBAR.format(extra='')}
<header class="hero">
  <div class="series">Free · interactive · five weeks</div>
  <h1>{COURSE}</h1>
  <p>Engineers are trained to design machines, then asked to run projects. This course closes that gap. It follows one project, a 150 kW gearbox test bench, from the first idea to the signed acceptance certificate. Each day explains one method, works it through with numbers, and lets you try it in a live lab. Day 30 is a capstone, a final assessment and a certificate.</p>
  <div class="meta"><span>30 days · ≈ 1½–2 h each</span><span>29 interactive labs</span><span>{nq} quiz questions + {nx}-question final exam</span><span>For engineers in any industry</span></div>
</header>
<div class="hubw">
<div id="hubprog"></div>
<div class="cols" style="margin-top:18px">
<div class="box"><b class="t">How each day works</b>1 Read the idea · 2 Learn the method · 3 See it on the test bench · 4 Follow the worked example · 5 Experiment in the lab · 6 Apply it to a project of your own · 7 Take the quiz and mark the day complete.</div>
<div class="box"><b class="t">Who it is for</b>Design, test, production and maintenance engineers who have been given a project, or soon will be, and team leaders who want a common language for plans, risks and money. Only school arithmetic is needed.</div>
<div class="box"><b class="t">The running example</b>GTB-150 is a fictional gearbox test bench built by a fictional firm, Kaveri Gears. It has 12 activities, lasts 32 weeks and costs ₹ 270 lakh. The same numbers return in the schedule, budget, risk and earned-value days, so you can see how the methods fit together.</div>
<div class="box"><b class="t">Keyboard</b><kbd>M</kbd> contents · <kbd>F</kbd> full screen · <kbd>T</kbd> light/dark · <kbd>P</kbd> play · <kbd>S</kbd> step · <kbd>X</kbd> pause · <kbd>[</kbd> <kbd>]</kbd> previous / next day.</div>
</div>
{weeks}
<p class="hint" style="margin-top:26px">This is an independent course. It is not affiliated with or endorsed by the Project Management Institute or any other body, and it does not award their credentials.</p>
<p class="hint">Your progress, ticks and quiz scores are stored in this browser. <button class="btn" onclick="SW.resetProgress()">Reset my progress</button></p>
</div>
{FOOT}
{DAYS_JS}
<script src="assets/pm.js"></script>
</body>
</html>
'''

if __name__ == "__main__":
    days = load_days()
    assert sorted(days) == list(range(1, N + 1)), sorted(days)
    for n in range(1, N + 1):
        assert len(days[n]["quiz"]) >= 5, n
        open(os.path.join(OUT, fn(n)), "w", encoding="utf-8").write(page(n, days[n]))
    open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(hub(days))
    print("built %d days + index, %d quiz questions + %d exam" % (N, sum(len(days[n]["quiz"]) for n in range(1, N)), len(days[N]["quiz"])))
