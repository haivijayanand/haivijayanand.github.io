"""
TOOL:    machine-care/_src/figs.py — the 13 drawn figures (inline SVG) of the book "Care Before Repair"
FAMILY:  machine-care
VERSION: 1.0.1
DATE:    2027-01-02
CHAT:    Book on operator care and plant reliability for GitHub
CHANGES: 1.0.1 - first published edition, no functional change
         1.0.0 - first version
STATUS:  working
"""
import math
__version__ = "1.0.1"
def T(x, y, s, c="", a="start"): return f'<text x="{x:.0f}" y="{y:.0f}" class="{c}" text-anchor="{a}">{s}</text>'
def L(x1, y1, x2, y2, c="ax"): return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" class="{c}"/>'
def R(x, y, w, h, c="fb", r=3): return f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{r}" class="{c}"/>'
def P(pts, c="b"): return f'<polyline points="{" ".join("%.1f,%.1f" % p for p in pts)}" class="{c}"/>'
def A(x1, y1, x2, y2):
    a = math.atan2(y2 - y1, x2 - x1); q = lambda s: f"{x2 - 9 * math.cos(a + s):.1f},{y2 - 9 * math.sin(a + s):.1f}"
    return L(x1, y1, x2, y2, "ink") + f'<polygon points="{x2:.1f},{y2:.1f} {q(.42)} {q(-.42)}" style="fill:var(--ink)"/>'
def box(x, y, w, h, lines, c="fl", tc=""):
    n = len(lines); return R(x, y, w, h, c, 8) + "".join(T(x + w / 2, y + h / 2 + 5 + (i - (n - 1) / 2) * 17, s, tc, "middle") for i, s in enumerate(lines))
HO = '<defs><pattern id="ho" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" style="fill:var(--hi)"/><line x1="0" y1="0" x2="0" y2="8" style="stroke:var(--acc);stroke-width:3"/></pattern></defs>'

def cost():
    s = T(10, 22, "Repaired in week 1", "w") + R(10, 32, 720 * 8 / 184, 34) + T(52, 54, "₹ 8,000")
    s += T(10, 104, "Repaired after failure", "w"); x = 10
    for v, n, c in ((126, "lost production 1,26,000", "fo"), (38, "parts 38,000", "fb"), (9, "", "fl"), (11, "", "fh")):
        w = 720 * v / 184; s += R(x, 114, w, 44, c, 0) + (T(x + w / 2, 141, n, "wh" if c == "fb" else "w", "middle") if n else ""); x += w
    return 760, 190, s + T(730, 180, "labour 9,000 · scrap 11,000", "s", "end")
def pf():
    X = lambda t: 60 + t * 6.4; Y = lambda c: 230 - c * 1.9; P0, F0 = 40, 100
    cv = [(X(t), Y(100 if t < P0 else 100 * (1 - ((t - P0) / 60) ** 2.2))) for t in range(0, 101)]
    s = R(X(82), 30, X(100) - X(82), 200, "fh", 0) + L(60, 230, 730, 230) + L(60, 230, 60, 25) + P(cv)
    s += f'<circle cx="{X(40)}" cy="{Y(100)}" r="6" class="fo"/><circle cx="{X(100)}" cy="{Y(0)}" r="6" class="fo"/>' + T(X(40), 30, "P  first sign", "w", "middle") + T(X(100) + 9, 222, "F", "w")
    for k in range(8): s += L(X(10 + k * 12), 230, X(10 + k * 12), 216, "ink")
    s += T(64, 210, "inspections", "s") + L(X(40), 252, X(82), 252, "b") + T(X(61), 270, "net interval: time to find it", "", "middle") + L(X(82), 252, X(100), 252, "o") + T(X(91), 270, "time to prepare", "", "middle")
    return 760, 290, s + T(30, 130, "condition", "s", "middle") + T(X(18), 270, "time →", "s", "middle")
def visual():
    s = T(130, 24, "Gauge with a band", "w", "middle")
    arc = lambda a, b, r: " ".join(f"{130 + r * math.cos(math.radians(t)):.1f},{135 - r * math.sin(math.radians(t)):.1f}" for t in range(a, b - 1, -3))
    s += f'<circle cx="130" cy="135" r="88" class="ink"/><polyline points="{arc(225, 135, 72)}" class="ax"/><polyline points="{arc(135, 48, 72)}" style="fill:none;stroke:var(--pri);stroke-width:14"/><polyline points="{arc(45, -45, 72)}" style="fill:none;stroke:var(--acc);stroke-width:14;stroke-dasharray:5 4"/>'
    s += A(130, 135, 130 + 56 * math.cos(math.radians(80)), 135 - 56 * math.sin(math.radians(80))) + T(130, 245, "needle inside the solid band", "s", "middle")
    s += T(390, 24, "Match mark on a bolt", "w", "middle")
    hexa = lambda cx, rot: " ".join(f"{cx + 38 * math.cos(math.radians(60 * i + rot)):.1f},{125 + 38 * math.sin(math.radians(60 * i + rot)):.1f}" for i in range(6))
    for cx, rot, t in ((335, 0, "tight"), (450, 24, "turned")):
        s += f'<polygon points="{hexa(cx, rot)}" class="ink"/>'; a = math.radians(-90 + rot)
        s += f'<line x1="{cx}" y1="125" x2="{cx + 36 * math.cos(a):.1f}" y2="{125 + 36 * math.sin(a):.1f}" class="{"o" if rot else "b"}" style="stroke-width:7"/><line x1="{cx}" y1="86" x2="{cx}" y2="62" class="{"o" if rot else "b"}" style="stroke-width:7"/>' + T(cx, 190, t, "", "middle")
    s += T(390, 245, "a broken line shows from a distance", "s", "middle") + T(640, 24, "Sight glass", "w", "middle")
    s += R(615, 50, 50, 160, "fl", 8) + '<rect x="615" y="128" width="50" height="82" rx="8" style="fill:#1f5fbf;fill-opacity:.35"/>' + L(600, 104, 680, 104, "b") + L(600, 150, 680, 150, "b") + T(688, 108, "max", "s") + T(688, 154, "min", "s")
    return 760, 262, s + T(640, 245, "level between two marks", "s", "middle")
def loto():
    N = [["1", "Prepare"], ["2", "Tell"], ["3", "Stop"], ["4", "Isolate"], ["5", "Lock + tag"], ["6", "Release"], ["7", "PROVE DEAD"], ["8", "Work"]]; s = ""
    for i, n in enumerate(N):
        r = i // 4; x = 20 + (i % 4) * 185; y = 20 + r * 100; s += box(x, y, 145, 60, n, "fo" if i == 6 else "fb" if i == 7 else "fl", "wh" if i == 7 else "w")
        if i % 4 < 3: s += A(x + 147, y + 30, x + 183, y + 30)
    return 760, 200, s + P([(648, 82), (648, 100), (92, 100), (92, 108)], "ink") + A(92, 104, 92, 118)
def bolt():
    s = T(10, 22, "Preload as a share of proof load, torque 88 N·m in both cases", "w")
    for y, v, n, c in ((40, 75, "dry, K = 0.20", "fb"), (90, 100, "oiled, K = 0.15", "fo")): s += T(135, y + 23, n, "", "end") + R(145, y, 5 * v, 34, c) + T(145 + 5 * v + 8, y + 23, f"{v} %", "w")
    return 760, 160, s + L(645, 32, 645, 135, "ink da") + T(645, 152, "proof load", "s", "middle")
def steps():
    N = ["Clean and inspect", "Remove dirt sources", "Set the standard", "Learn inspection", "Inspect ourselves", "Workplace in order", "Run and improve"]; s = ""
    for i, n in enumerate(N):
        x, h = 15 + i * 104, 42 + i * 30; a, b = (n.rsplit(" ", 1) if len(n) > 12 else (n, "")); s += R(x, 270 - h, 100, h, "fb" if i < 3 else "fo" if i < 5 else "fl", 4) + T(x + 50, 262, str(i + 1), "wh" if i < 3 else "w", "middle") + T(x + 50, 270 - h - 22, a, "s", "middle") + T(x + 50, 270 - h - 7, b, "s", "middle")
    return 760, 300, s + T(165, 292, "restore the machine", "s", "middle") + T(425, 292, "build skill", "s", "middle") + T(635, 292, "make it last", "s", "middle")
def oee():
    s, x = "", 190
    D = [("Planned time", 450, 450, "fl"), ("Recorded stops", 54, 450, "fo"), ("Slow running, short stops", 63.5, 396, "fo"), ("Rejects", 10, 332.5, "fo"), ("Good production", 322.5, 322.5, "fb")]
    for i, (n, v, top, c) in enumerate(D):
        y = 14 + i * 42; s += T(x - 8, y + 21, n, "", "end") + R(x + 1.1 * (top - v), y, 1.1 * v, 30, c) + T(x + 1.1 * top + 8, y + 21, f"{v:g} min", "w")
    return 760, 226, s
def pareto():
    M = [("Web break", 310, 14), ("Blade change", 264, 22), ("Register loss", 225, 9), ("Dryer trip", 180, 3), ("Sensor fault", 93, 31), ("Other", 128, 11)]; s = ""
    for k, (ti, ix, x0) in enumerate((("By minutes lost", 1, 110), ("By number of stops", 2, 490))):
        rows = sorted(M[:5], key=lambda r: -r[ix]) + [M[5]]; mx = rows[0][ix]; s += T(x0, 22, ti, "w")
        for i, r in enumerate(rows): y = 34 + i * 32; w = 190 * r[ix] / mx; s += T(x0 - 8, y + 17, r[0], "s", "end") + R(x0, y, w, 24, "fl" if r[0] == "Other" else "fo" if r[0] == "Sensor fault" else "fb") + T(x0 + w + 6, y + 17, str(r[ix]), "w")
    return 760, 236, s
def bath():
    s = ""
    for k, (ti, f, t2) in enumerate((("Early failures, β < 1", lambda t: .16 + .75 * math.exp(-4.5 * t), "fit better, run in"), ("Random, β = 1", lambda t: .3, "remove causes, monitor"), ("Wear-out, β > 1", lambda t: .14 + .76 * t ** 3, "replace in time"))):
        x = 40 + k * 245; s += T(x + 100, 22, ti, "w", "middle") + L(x, 180, x + 205, 180) + L(x, 180, x, 35) + P([(x + 200 * t / 40, 180 - 140 * f(t / 40)) for t in range(41)], "o" if k == 2 else "b") + T(x + 100, 198, "age →", "s", "middle") + T(x + 100, 220, t2, "", "middle")
    return 760, 232, s + f'<text transform="rotate(-90 22 110)" x="22" y="110" class="s" text-anchor="middle">failure rate</text>'
def tree():
    Q = [(["Is there a useful warning?", "(net P–F interval long enough)"], "Watch the condition"), (["Does it wear out at a", "known age, and does it pay?"], "Replace on time"), (["Would the failure stay hidden?"], "Test on schedule"), (["Is the consequence", "unacceptable?"], "Redesign")]; s = ""
    for i, (q, a) in enumerate(Q):
        y = 12 + i * 78; s += box(40, y, 290, 52, q) + A(332, y + 26, 440, y + 26) + T(386, y + 18, "yes", "s", "middle") + box(444, y, 220, 52, [a], "fb", "wh") + A(185, y + 53, 185, y + 76) + T(196, y + 70, "no", "s")
    return 760, 388, s + box(40, 324, 290, 52, ["Run to failure, on purpose,", "with the part in stock"], "fo", "w")
def spec():
    fr = 24.667; O = 88.42; X = lambda f: 60 + f * 1.68; s = ""
    for k, (ti, ln) in enumerate((("Unbalance", [(fr, 1), (2 * fr, .16), (3 * fr, .08)]), ("Outer-ring fault", [(fr, .28), (2 * fr, .1), (O, .85), (2 * O, .55), (3 * O, .4), (4 * O, .3)]))):
        y0 = 130 + k * 150; s += L(60, y0, 720, y0) + L(60, y0, 60, y0 - 108) + T(710, y0 - 92, ti, "w", "end")
        for f, a in ln: s += L(X(f), y0, X(f), y0 - 95 * a, "o" if k and f >= O else "b")
        s += T(X(fr) + 5, y0 - (82 if not k else 30), "1×", "w")
        if k: s += "".join(T(X(n * O) + 5, y0 - 95 * a + 6, t, "w") for n, a, t in ((1, .85, "BPFO 88 Hz"), (2, .55, "2×"), (3, .4, "3×"), (4, .3, "4×")))
        s += "".join(T(X(f), y0 + 16, str(f), "s", "middle") for f in range(0, 400, 50))
    return 760, 318, s + T(390, 312, "frequency, Hz", "s", "middle")
def flow():
    N = [["Tag"], ["Approved"], ["Planned"], ["Ready"], ["Scheduled"], ["Done"], ["Recorded"]]; s = ""
    for i, n in enumerate(N):
        x = 8 + i * 108; s += box(x, 30, 88, 46, n, "fo" if 2 <= i <= 3 else "fl", "w") + (A(x + 89, 53, x + 107, 53) if i < 6 else "")
    return 760, 150, s + L(224, 90, 420, 90, "o") + T(322, 110, "planner: parts, people, permits, tools", "", "middle") + P([(700, 78), (700, 132), (52, 132)], "ink da") + A(52, 132, 52, 79) + T(560, 126, "what was learnt returns to the machine", "s", "middle")
def plan():
    B = [("Baseline", 1, 10, "see"), ("Clean, tag, make normal visible", 8, 25, "see"), ("Dirt sources, care standard", 20, 45, "care"), ("Evidence tables, top two losses", 30, 60, "und"), ("Schedule review, job kits", 40, 75, "dec"), ("Condition readings, alert levels", 60, 85, "dec"), ("Compare and decide", 80, 90, "dec")]; X = lambda d: 250 + d * 5.3; s = ""
    for d in range(0, 91, 15): s += L(X(d), 20, X(d), 250, "gl") + T(X(d), 268, str(d), "s", "middle")
    for i, (n, a, b, c) in enumerate(B): y = 26 + i * 32; s += T(240, y + 17, n, "", "end") + R(X(a), y, X(b) - X(a), 24, {"see": "fl", "care": "fb", "und": "fo", "dec": "fh"}[c])
    for i, (n, c) in enumerate((("see", "fl"), ("care", "fb"), ("understand", "fo"), ("decide", "fh"))): s += R(250 + i * 115, 286, 18, 14, c, 2) + T(274 + i * 115, 298, n, "s")
    return 760, 308, s + T(735, 284, "day", "s", "end")
def fig(name):
    w, h, s = globals()[name](); return f'<svg viewBox="0 0 {w} {h}" role="img">{HO if "fh" in s else ""}{s}</svg>'
