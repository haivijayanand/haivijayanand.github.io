"""
TOOL:    autocad/_src/drawings.py — original practice drawings and board tasks of the 28-Day AutoCAD Course: one geometry definition gives the dimensioned SVG, the DXF file and the target the board checks against
FAMILY:  autocad
VERSION: 1.0.0
DATE:    2026-12-31
CHAT:    AutoCAD tutorial for GitHub
CHANGES: 1.0.0 - first version: 21 board drawings, 12 practice sheets, 20 board tasks with worked solutions
STATUS:  working
"""
__version__ = "1.0.0"
import html, math, os
from math import cos, sin, radians as rad, degrees as deg, atan2, hypot, acos, sqrt, tan

Q = tan(math.pi / 8)          # bulge of a 90 degree arc
def polar(c, r, a): return (c[0] + r * cos(rad(a)), c[1] + r * sin(rad(a)))
def rrect(x0, y0, x1, y1, r):
    return [[x0 + r, y0, 0], [x1 - r, y0, Q], [x1, y0 + r, 0], [x1, y1 - r, Q], [x1 - r, y1, 0], [x0 + r, y1, Q], [x0, y1 - r, 0], [x0, y0 + r, Q]]
def outer_tangent(c1, r1, c2, r2, s):
    d = hypot(c2[0] - c1[0], c2[1] - c1[1]); f = deg(atan2(c2[1] - c1[1], c2[0] - c1[0])); a = deg(acos((r1 - r2) / d))
    return polar(c1, r1, f + s * a), polar(c2, r2, f + s * a)
def point_tangent(p, c, r, s):
    d = hypot(p[0] - c[0], p[1] - c[1]); return polar(c, r, deg(atan2(p[1] - c[1], p[0] - c[0])) + s * deg(acos(r / d)))

class D:
    def __init__(s, id, title, note="", W=720, H=430):
        s.id, s.title, s.note, s.W, s.H = id, title, note, W, H; s.e, s.dm, s.ht = [], [], []
    def L(s, x1, y1, x2, y2, y="OUTLINE"): s.e.append(["L", x1, y1, x2, y2, y]); return s
    def poly(s, p, close=True, y="OUTLINE"):
        for i in range(len(p) - (0 if close else 1)): a, b = p[i], p[(i + 1) % len(p)]; s.L(a[0], a[1], b[0], b[1], y)
        return s
    def C(s, x, y, r, l="OUTLINE"): s.e.append(["C", x, y, r, l]); return s
    def A(s, x, y, r, a, b, l="OUTLINE"): s.e.append(["A", x, y, r, a, b, l]); return s
    def E(s, x, y, mx, my, q, l="OUTLINE"): s.e.append(["E", x, y, mx, my, q, l]); return s
    def P(s, v, close=True, l="OUTLINE"): s.e.append(["P", v, 1 if close else 0, l]); return s
    def cl(s, x, y, r, v=True, h=True):
        if h: s.L(x - r, y, x + r, y, "CENTRE")
        if v: s.L(x, y - r, x, y + r, "CENTRE")
        return s
    def hatch(s, *loops): s.ht += [list(l) for l in loops]; return s
    def h(s, x1, x2, ye, lvl, txt=None, y1=None, y2=None): s.dm.append(("h", x1, x2, ye, lvl, txt, y1, y2)); return s
    def v(s, y1, y2, xe, lvl, txt=None, x1=None, x2=None): s.dm.append(("v", y1, y2, xe, lvl, txt, x1, x2)); return s
    def al(s, p, q, lvl, txt=None): s.dm.append(("al", p, q, lvl, txt)); return s
    def r(s, x, y, r, a, txt=None, k=30): s.dm.append(("r", x, y, r, a, txt or "R%g" % r, k)); return s
    def d(s, x, y, r, a, txt=None, k=30): s.dm.append(("d", x, y, r, a, txt or "Ø%g" % (2 * r), k)); return s
    def an(s, x, y, k, a, b, txt=None): s.dm.append(("an", x, y, k, a, b, txt or "%g°" % (b - a))); return s
    def ld(s, x, y, a, txt, k=34): s.dm.append(("ld", x, y, a, txt, k)); return s
    def tx(s, x, y, txt, anchor="middle"): s.dm.append(("tx", x, y, txt, anchor)); return s
    # ---- extents of the geometry
    def box(s):
        X, Y = [], []
        for e in s.e:
            if e[0] == "L": X += [e[1], e[3]]; Y += [e[2], e[4]]
            elif e[0] in "C": X += [e[1] - e[3], e[1] + e[3]]; Y += [e[2] - e[3], e[2] + e[3]]
            elif e[0] == "A":
                a, b = e[4], e[5]
                while b <= a: b += 360
                for k in range(61): p = polar((e[1], e[2]), e[3], a + (b - a) * k / 60); X.append(p[0]); Y.append(p[1])
            elif e[0] == "E": m = hypot(e[3], e[4]); X += [e[1] - m, e[1] + m]; Y += [e[2] - m, e[2] + m]
            elif e[0] == "P":
                for v in flat(e[1], e[2]): X.append(v[0]); Y.append(v[1])
        return min(X), min(Y), max(X), max(Y)
    def target(s, layers=False):
        keep = ("OUTLINE", "HIDDEN", "CENTRE") if layers else ("OUTLINE",)
        def rd(z): return [rd(i) for i in z] if isinstance(z, list) else (round(z, 7) if isinstance(z, float) else z)
        return [rd(e) for e in s.e if e[-1] in keep]

def barc(p, q, b):
    d = hypot(q[0] - p[0], q[1] - p[1]); u = ((q[0] - p[0]) / d, (q[1] - p[1]) / d); h = d / 2 * (1 - b * b) / (2 * b)
    c = ((p[0] + q[0]) / 2 - u[1] * h, (p[1] + q[1]) / 2 + u[0] * h); return c, d * (1 + b * b) / (4 * abs(b))
def flat(v, close):
    o = []; n = len(v)
    for i in range(n if close else n - 1):
        p, q = v[i], v[(i + 1) % n]; b = p[2] if len(p) > 2 else 0; o.append(p[:2])
        if b:
            c, r = barc(p, q, b); a0 = atan2(p[1] - c[1], p[0] - c[0]); th = 4 * math.atan(b)
            for k in range(1, 16): o.append([c[0] + r * cos(a0 + th * k / 16), c[1] + r * sin(a0 + th * k / 16)])
    if not close: o.append(v[-1][:2])
    return o

STY = {"OUTLINE": "k", "HIDDEN": "hd", "CENTRE": "cl", "CONSTRUCTION": "d"}
def svg(d):
    x0, y0, x1, y1 = d.box(); mL = mR = mT = mB = 26
    for m in d.dm:
        if m[0] == "h":
            o = 26 + (abs(m[4]) - 1) * 24 + 22
            if m[4] > 0: mT = max(mT, o)
            else: mB = max(mB, o)
        if m[0] == "v":
            o = 26 + (abs(m[4]) - 1) * 26 + 24
            if m[4] > 0: mR = max(mR, o)
            else: mL = max(mL, o)
        if m[0] in ("r", "d", "ld"): mL = max(mL, 62); mR = max(mR, 74); mT = max(mT, 40); mB = max(mB, 40)
    w, h = x1 - x0, y1 - y0; sc = min((d.W - mL - mR) / w, (d.H - mT - mB) / h, 6.5); W = w * sc + mL + mR; H = h * sc + mT + mB
    X = lambda x: mL + (x - x0) * sc
    Y = lambda y: mT + (y1 - y) * sc
    f = lambda z: ("%.2f" % z).rstrip("0").rstrip(".")
    d.sc = sc; o = []
    if d.ht:
        o.append('<defs><pattern id="h-%s" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="9" class="hl"/></pattern></defs>' % d.id)
        for l in d.ht: o.append('<polygon points="%s" fill="url(#h-%s)" stroke="none"/>' % (" ".join(f(X(p[0])) + "," + f(Y(p[1])) for p in l), d.id))
    for e in d.e:
        c = STY[e[-1]]
        if e[0] == "L": o.append('<line class="%s" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (c, f(X(e[1])), f(Y(e[2])), f(X(e[3])), f(Y(e[4]))))
        elif e[0] == "C": o.append('<circle class="%s" cx="%s" cy="%s" r="%s"/>' % (c, f(X(e[1])), f(Y(e[2])), f(e[3] * sc)))
        elif e[0] == "A":
            a, b = e[4], e[5]
            while b <= a: b += 360
            p, q = polar((e[1], e[2]), e[3], a), polar((e[1], e[2]), e[3], b); o.append('<path class="%s" d="M%s %sA%s %s 0 %d 0 %s %s"/>' % (c, f(X(p[0])), f(Y(p[1])), f(e[3] * sc), f(e[3] * sc), b - a > 180, f(X(q[0])), f(Y(q[1]))))
        elif e[0] == "E": m = hypot(e[3], e[4]); o.append('<ellipse class="%s" cx="%s" cy="%s" rx="%s" ry="%s" transform="rotate(%s %s %s)"/>' % (c, f(X(e[1])), f(Y(e[2])), f(m * sc), f(m * e[5] * sc), f(-deg(atan2(e[4], e[3]))), f(X(e[1])), f(Y(e[2]))))
        elif e[0] == "P":
            v = e[1]; n = len(v); s = "M%s %s" % (f(X(v[0][0])), f(Y(v[0][1])))
            for i in range(n if e[2] else n - 1):
                p, q = v[i], v[(i + 1) % n]; b = p[2] if len(p) > 2 else 0
                if b: r = barc(p, q, b)[1] * sc; s += "A%s %s 0 %d %d %s %s" % (f(r), f(r), abs(b) > 1, 0 if b > 0 else 1, f(X(q[0])), f(Y(q[1])))
                else: s += "L%s %s" % (f(X(q[0])), f(Y(q[1])))
            o.append('<path class="%s" d="%s%s"/>' % (c, s, "Z" if e[2] else ""))
    def ar(x, y, a, s=9): return '<polygon class="ar" points="%s"/>' % " ".join(f(x + i * cos(a) - j * sin(a)) + "," + f(y + i * sin(a) + j * cos(a)) for i, j in ((0, 0), (-s, -s / 3), (-s, s / 3)))
    def tw(t): return 7.6 * len(t) + 4
    def dimline(A, B, t):
        L = hypot(B[0] - A[0], B[1] - A[1]); a = atan2(B[1] - A[1], B[0] - A[0]); u = (cos(a), sin(a)); r = deg(a)
        if r > 89.9: r -= 180
        elif r < -90.1: r += 180
        s = ""
        if L >= tw(t) + 8 or L > 24 and L >= tw(t) - 2:
            s += '<line class="dl" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (f(A[0]), f(A[1]), f(B[0]), f(B[1])) + (ar(B[0], B[1], a) + ar(A[0], A[1], a + math.pi) if L > 24 else ar(B[0], B[1], a + math.pi) + ar(A[0], A[1], a)); m = ((A[0] + B[0]) / 2, (A[1] + B[1]) / 2)
        else:
            k = tw(t) + 14; s += '<line class="dl" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (f(A[0] - 16 * u[0]), f(A[1] - 16 * u[1]), f(B[0] + k * u[0]), f(B[1] + k * u[1])) + ar(B[0], B[1], a + math.pi) + ar(A[0], A[1], a); m = (B[0] + (k + 10) / 2 * u[0], B[1] + (k + 10) / 2 * u[1])
        return s + '<text x="%s" y="%s" text-anchor="middle" transform="rotate(%s %s %s)" dy="-5">%s</text>' % (f(m[0]), f(m[1]), f(r), f(m[0]), f(m[1]), html.escape(t))
    def ext(p, q):
        L = hypot(q[0] - p[0], q[1] - p[1])
        if L < 5: return ""
        u = ((q[0] - p[0]) / L, (q[1] - p[1]) / L); return '<line class="dl" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (f(p[0] + 4 * u[0]), f(p[1] + 4 * u[1]), f(q[0] + 5 * u[0]), f(q[1] + 5 * u[1]))
    for m in d.dm:
        k = m[0]
        if k == "h":
            _, a, b, ye, lv, t, ya, yb = m; y = Y(ye) - (26 + (abs(lv) - 1) * 24) * (1 if lv > 0 else -1); o.append(ext((X(a), Y(ye if ya is None else ya)), (X(a), y)) + ext((X(b), Y(ye if yb is None else yb)), (X(b), y)) + dimline((X(a), y), (X(b), y), t or "%g" % round(abs(b - a), 2)))
        elif k == "v":
            _, a, b, xe, lv, t, xa, xb = m; x = X(xe) + (26 + (abs(lv) - 1) * 26) * (1 if lv > 0 else -1); o.append(ext((X(xe if xa is None else xa), Y(a)), (x, Y(a))) + ext((X(xe if xb is None else xb), Y(b)), (x, Y(b))) + dimline((x, Y(a)), (x, Y(b)), t or "%g" % round(abs(b - a), 2)))
        elif k == "al":
            _, p, q, lv, t = m; A, B = (X(p[0]), Y(p[1])), (X(q[0]), Y(q[1])); L = hypot(B[0] - A[0], B[1] - A[1]); n = ((B[1] - A[1]) / L, -(B[0] - A[0]) / L); z = (24 + (abs(lv) - 1) * 24) * (1 if lv > 0 else -1); A2, B2 = (A[0] + n[0] * z, A[1] + n[1] * z), (B[0] + n[0] * z, B[1] + n[1] * z); o.append(ext(A, A2) + ext(B, B2) + dimline(A2, B2, t or "%g" % round(hypot(q[0] - p[0], q[1] - p[1]), 2)))
        elif k in "rd" or k == "ld":
            if k == "ld": _, x, y, a, t, kk = m; px, py = X(x), Y(y)
            else: _, x, y, r, a, t, kk = m; px, py = X(x) + r * sc * cos(rad(a)), Y(y) - r * sc * sin(rad(a))
            qx, qy = px + kk * cos(rad(a)), py - kk * sin(rad(a)); s = 1 if kk * cos(rad(a)) >= -1e-9 else -1
            o.append('<polyline class="dl" points="%s,%s %s,%s %s,%s"/>' % (f(px), f(py), f(qx), f(qy), f(qx + 10 * s), f(qy)) + ar(px, py, (math.pi if kk > 0 else 0) - rad(a)) + '<text x="%s" y="%s" text-anchor="%s">%s</text>' % (f(qx + 14 * s), f(qy + 4.5), "start" if s > 0 else "end", html.escape(t)))
        elif k == "an":
            _, x, y, r, a, b, t = m; cx, cy = X(x), Y(y); p, q = (cx + r * cos(rad(a)), cy - r * sin(rad(a))), (cx + r * cos(rad(b)), cy - r * sin(rad(b))); mm = rad((a + b) / 2)
            o.append('<path class="dl" d="M%s %sA%s %s 0 %d 0 %s %s"/>' % (f(p[0]), f(p[1]), f(r), f(r), b - a > 180, f(q[0]), f(q[1])) + ar(p[0], p[1], math.pi / 2 - rad(a)) + ar(q[0], q[1], -math.pi / 2 - rad(b)) + '<text x="%s" y="%s" text-anchor="middle">%s</text>' % (f(cx + (r + 18) * cos(mm)), f(cy - (r + 16) * sin(mm) + 5), html.escape(t)))
        elif k == "tx": o.append('<text x="%s" y="%s" text-anchor="%s" class="n">%s</text>' % (f(X(m[1])), f(Y(m[2])), m[4], html.escape(m[3])))
    import re
    bx = [0, 0, W, H]; body = "".join(o)
    for m in re.finditer(r'<text x="([-\d.]+)" y="([-\d.]+)" text-anchor="(\w+)"[^>]*>([^<]*)<', body):
        x, y, a, n = float(m[1]), float(m[2]), m[3], 8.2 * len(html.unescape(m[4])) + 6
        if "rotate(" in m[0]: continue
        l = x - (n if a == "end" else n / 2 if a == "middle" else 0); bx = [min(bx[0], l), min(bx[1], y - 18), max(bx[2], l + n), max(bx[3], y + 10)]
    return '<svg viewBox="%s %s %s %s" role="img" aria-label="Dimensioned drawing: %s" style="max-width:%dpx">%s</svg>' % (f(bx[0]), f(bx[1]), f(bx[2] - bx[0]), f(bx[3] - bx[1]), html.escape(d.title), (bx[2] - bx[0]) * 1.25, body)

def dxf(d, path):
    import ezdxf
    from ezdxf.enums import TextEntityAlignment as TA
    if not hasattr(d, "sc"): svg(d)
    doc = ezdxf.new("R2010"); doc.units = 4; doc.header["$MEASUREMENT"] = 1; doc.header["$LTSCALE"] = 1
    for n, p in (("HIDDEN", [4.5, 3, -1.5]), ("CENTER", [16, 10, -2, 2, -2])): doc.linetypes.add(n, p, description=n.title())
    for n, c, lt, lw in (("OUTLINE", 7, "Continuous", 50), ("HIDDEN", 2, "HIDDEN", 25), ("CENTRE", 4, "CENTER", 18), ("DIMS", 5, "Continuous", 18), ("HATCH", 8, "Continuous", 13)): doc.layers.add(n, color=c, linetype=lt, lineweight=lw)
    ms = doc.modelspace(); th = max(1.8, 13 / d.sc * .8); st = doc.dimstyles.new("ISO-COURSE"); st.dxf.dimtxt = th; st.dxf.dimasz = th * .9; st.dxf.dimexo = th * .3; st.dxf.dimexe = th * .5; st.dxf.dimgap = th * .3; st.dxf.dimtad = 1; st.dxf.dimtih = 0; st.dxf.dimtoh = 0; st.dxf.dimdec = 2; st.dxf.dimzin = 8; st.dxf.dimdsep = 46
    for e in d.e:
        at = {"layer": e[-1] if e[-1] != "CONSTRUCTION" else "CENTRE"}
        if e[0] == "L": ms.add_line((e[1], e[2]), (e[3], e[4]), at)
        elif e[0] == "C": ms.add_circle((e[1], e[2]), e[3], at)
        elif e[0] == "A": ms.add_arc((e[1], e[2]), e[3], e[4], e[5], dxfattribs=at)
        elif e[0] == "E": ms.add_ellipse((e[1], e[2]), (e[3], e[4]), e[5], dxfattribs=at)
        elif e[0] == "P": ms.add_lwpolyline([(v[0], v[1], v[2] if len(v) > 2 else 0) for v in e[1]], format="xyb", close=bool(e[2]), dxfattribs=at)
    for l in d.ht:
        h = ms.add_hatch(color=256, dxfattribs={"layer": "HATCH"}); h.set_pattern_fill("ANSI31", scale=max(.5, 2.8 / d.sc)); h.paths.add_polyline_path([tuple(p[:2]) for p in l], is_closed=True)
    A = {"layer": "DIMS"}; px = 1 / d.sc
    def ov(t, val): return "<>" if t is None or t == "%g" % round(val, 2) else t.replace("Ø", "%%c").replace("°", "%%d")
    for m in d.dm:
        k = m[0]
        if k == "h": _, a, b, ye, lv, t, ya, yb = m; ms.add_linear_dim(base=(a, ye + (26 + (abs(lv) - 1) * 24) * px * (1 if lv > 0 else -1)), p1=(a, ye if ya is None else ya), p2=(b, ye if yb is None else yb), dimstyle="ISO-COURSE", text=ov(t, abs(b - a)), dxfattribs=A).render()
        elif k == "v": _, a, b, xe, lv, t, xa, xb = m; ms.add_linear_dim(base=(xe + (26 + (abs(lv) - 1) * 26) * px * (1 if lv > 0 else -1), a), p1=(xe if xa is None else xa, a), p2=(xe if xb is None else xb, b), angle=90, dimstyle="ISO-COURSE", text=ov(t, abs(b - a)), dxfattribs=A).render()
        elif k == "al": _, p, q, lv, t = m; ms.add_aligned_dim(p1=p, p2=q, distance=(24 + (abs(lv) - 1) * 24) * px * (1 if lv > 0 else -1), dimstyle="ISO-COURSE", text=ov(t, -1), dxfattribs=A).render()
        elif k == "an": _, x, y, r, a, b, t = m; R = r * px; ms.add_angular_dim_cra(center=(x, y), radius=R, start_angle=a, end_angle=b, distance=0, dimstyle="ISO-COURSE", dxfattribs=A).render()
        elif k in "rd" or k == "ld":
            if k == "ld": _, x, y, a, t, kk = m; p = (x, y)
            else: _, x, y, r, a, t, kk = m; p = polar((x, y), r, a)
            q = polar(p, kk * px, a); s = 1 if kk * cos(rad(a)) >= -1e-9 else -1; e = (q[0] + 10 * px * s, q[1]); ms.add_leader([p, q, e], dimstyle="ISO-COURSE", dxfattribs=A); ms.add_text(t.replace("Ø", "%%c").replace("°", "%%d").replace("×", "x"), height=th, dxfattribs=A).set_placement((e[0] + 3 * px * s, e[1]), align=TA.MIDDLE_LEFT if s > 0 else TA.MIDDLE_RIGHT)
        elif k == "tx": ms.add_text(m[3].replace("Ø", "%%c").replace("×", "x"), height=th, dxfattribs=A).set_placement((m[1], m[2]), align=TA.CENTER if m[4] == "middle" else TA.LEFT)
    x0, y0, x1, y1 = d.box(); doc.set_modelspace_vport(height=(y1 - y0) * 1.7 + 20, center=((x0 + x1) / 2, (y0 + y1) / 2)); doc.saveas(path)

G = {}
def new(*a, **k): d = D(*a, **k); G[d.id] = d; return d

# ================= drawings used by the board tasks =================
new("stepped-plate", "Stepped plate").poly([(0, 0), (120, 0), (120, 30), (90, 30), (90, 70), (40, 70), (40, 50), (0, 50)]).h(0, 120, 0, -1).v(0, 30, 120, 1).v(0, 70, 120, 2, None, 120, 90).v(0, 50, 0, -1).h(0, 40, 70, 1, None, 50, 70).h(40, 90, 70, 1)
_p = (100 - 60 * cos(rad(30)), 60)
new("gusset", "Gusset plate").poly([(0, 0), (100, 0), (100, 30), _p, (0, 60)]).h(0, 100, 0, -1).v(0, 30, 100, 1).al((100, 30), _p, -1, "60").L(100, 30, 122, 30, "CONSTRUCTION").an(100, 30, 34, 0, 150).v(0, 60, 0, -1)
new("hex-nut", "M20 hexagon nut, plan view").P([[*polar((50, 50), 15 / cos(rad(30)), -120 + 60 * i), 0] for i in range(6)]).C(50, 50, 15).C(50, 50, 8.65).cl(50, 50, 20).v(35, 65, 50 + 15 / cos(rad(30)), 1, "30 A/F", 50 + 7.5, 50 + 7.5).d(50, 50, 8.65, 205, "Ø17.3", 90)
new("inspection-cover", "Inspection cover").P(rrect(0, 0, 120, 80, 12)).E(60, 40, 35, 0, 20 / 35)
for x, y in ((12, 12), (108, 12), (108, 68), (12, 68)): G["inspection-cover"].C(x, y, 4.5).cl(x, y, 7)
G["inspection-cover"].cl(60, 40, 26, h=False).L(20, 40, 100, 40, "CENTRE").h(0, 120, 0, -2).h(12, 108, 0, -1, None, 12, 12).v(0, 80, 0, -2).v(12, 68, 0, -1, None, 12, 12).h(25, 95, 80, 1, None, 40, 40).v(20, 60, 120, 1, None, 60, 60).r(108, 12, 12, -20, "R12 (4×)", 40).d(108, 68, 4.5, 40, "4 × Ø9", 34)
new("medians", "Medians of a triangle").poly([(0, 0), (100, 0), (30, 80)]).L(0, 0, 65, 40).L(100, 0, 15, 40).L(30, 80, 50, 0).C(130 / 3, 80 / 3, 12).h(0, 100, 0, -1).h(0, 30, 80, 1, None, 0, 80).v(0, 80, 0, -1, None, 0, 30).r(130 / 3, 80 / 3, 12, 20, "R12", 90)
_t1, _t2 = outer_tangent((0, 0), 25, (90, 0), 15, 1); _t3, _t4 = outer_tangent((0, 0), 25, (90, 0), 15, -1)
new("link", "Link with tangent sides").C(0, 0, 25).C(0, 0, 12).C(90, 0, 15).C(90, 0, 7).L(*_t1, *_t2).L(*_t3, *_t4).cl(0, 0, 31).cl(90, 0, 21).h(0, 90, -25, -1, None, -25, -15).r(0, 0, 25, 150).r(90, 0, 15, 35).d(0, 0, 12, 215, "Ø24", 70).d(90, 0, 7, -40, "Ø14", 60)
_h = 20 * sin(rad(60))
new("dovetail", "Dovetail slide").poly([(0, 0), (100, 0), (100, 25), (70, 25), (80, 25 + _h), (20, 25 + _h), (30, 25), (0, 25)]).h(0, 100, 0, -1).v(0, 25, 100, 1).h(20, 80, 25 + _h, 1).h(70, 100, 25, -1).al((20, 25 + _h), (30, 25), -1, "20").an(70, 25, 34, 0, 60).tx(50, 9, "symmetrical")
_q = 20 / sqrt(2)
new("nose-plate", "Nose plate").poly([(0, 0), (80, 0), (80 + _q, _q), (80 + _q, _q + 30), (80, 2 * _q + 30), (0, 2 * _q + 30)]).h(0, 80, 0, -1).v(_q, _q + 30, 80 + _q, 1).al((80 + _q, _q + 30), (80, 2 * _q + 30), -1, "20").L(80, 0, 104, 0, "CONSTRUCTION").an(80, 0, 44, 0, 45).tx(40, 27, "symmetrical")
new("flanged-bush", "Flanged bush on three layers").poly([(0, -30), (10, -30), (10, 30), (0, 30)]).poly([(10, 20), (60, 20), (60, -20), (10, -20)], False).L(0, 12, 60, 12, "HIDDEN").L(0, -12, 60, -12, "HIDDEN").L(-5, 0, 65, 0, "CENTRE").h(0, 60, -30, -2, None, -30, -20).h(0, 10, -30, -1).v(-20, 20, 60, 1, "Ø40").v(-12, 12, 60, 2, "Ø24").v(-30, 30, 0, -1, "Ø60")
def _hang(d, m):
    f = (lambda x: 120 - x) if m else (lambda x: x)
    return d.poly([(60, 0), (f(0), 0), (f(0), 20), (f(25), 20), (f(25), 70), (60, 70)], False).C(f(42), 48, 7).C(f(12), 10, 4)
_hang(_hang(new("hanger", "Symmetrical hanger"), 0), 1).L(60, -6, 60, 76, "CENTRE").cl(42, 48, 10).cl(78, 48, 10).cl(12, 10, 6).cl(108, 10, 6).h(0, 120, 0, -2).h(12, 108, 0, -1, None, 10, 10).v(0, 20, 0, -1).v(0, 70, 120, 2, None, 120, 95).v(0, 48, 0, -2, None, 0, 42).h(25, 95, 70, 2).h(42, 78, 70, 1, None, 48, 48).d(78, 48, 7, 12, "2 × Ø14", 78).d(108, 10, 4, 72, "2 × Ø8", 58)
_R = lambda x, y: (x * cos(rad(30)) - y * sin(rad(30)), x * sin(rad(30)) + y * cos(rad(30)))
_d = new("tilted-plate", "Tilted plate").poly([_R(0, 0), _R(80, 0), _R(80, 50), _R(0, 50)])
for x, y in ((12, 12), (68, 12), (12, 38), (68, 38)): _d.C(*_R(x, y), 5)
_d.L(0, 0, 34, 0, "CONSTRUCTION").an(0, 0, 80, 0, 30).al(_R(0, 0), _R(80, 0), -2, "80").al(_R(80, 0), _R(80, 50), -1, "50").al(_R(12, 50), _R(68, 50), 1, "56").al(_R(0, 50), _R(12, 50), 1, "12").al(_R(0, 12), _R(0, 38), 1, "26").al(_R(0, 0), _R(0, 12), 1, "12").d(*_R(12, 38), 5, -18, "4 × Ø10", 34)
_a = deg(atan2(24, 7))
new("keyway-hub", "Hub with keyway").C(0, 0, 40).A(0, 0, 25, 180 - _a, _a + 360).L(-7, 24, -7, 28.8).L(-7, 28.8, 7, 28.8).L(7, 28.8, 7, 24).cl(0, 0, 45).h(-7, 7, 40, 1, "14", 28.8, 28.8).v(-25, 28.8, 40, 1, "53.8", 0, 7).d(0, 0, 40, 150, "Ø80").d(0, 0, 25, 215, "Ø50", 90)
new("slot", "Slotted link outline").L(0, 15, 60, 15).L(0, -15, 60, -15).A(0, 0, 15, 90, 270).A(60, 0, 15, 270, 450).cl(0, 0, 20).cl(60, 0, 20).h(0, 60, -15, -1).r(60, 0, 15, 40, "R15 (2×)")
new("frame", "Gasket frame").P(rrect(0, 0, 140, 90, 15)).P(rrect(10, 10, 130, 80, 5)).h(0, 140, 0, -1).v(0, 90, 0, -1).h(130, 140, 90, 1, "10", 40, 40).r(125, 15, 15, -20, "R15 (4×)", 30).tx(70, 43, "even width 10 all round")
_d = new("angle-section", "Rolled angle section 80 × 80 × 10")
_d.L(0, 0, 80, 0).L(80, 0, 80, 5).A(75, 5, 5, 0, 90).L(75, 10, 20, 10).A(20, 20, 10, 180, 270).L(10, 20, 10, 75).A(5, 75, 5, 0, 90).L(5, 80, 0, 80).L(0, 80, 0, 0).h(0, 80, 0, -1).v(0, 80, 0, -1).h(0, 10, 80, 1, None, 80, 75).v(0, 10, 80, 1, None, 80, 75).r(20, 20, 10, 225, "R10", -60).r(75, 5, 5, 50, "R5", 34).r(5, 75, 5, 30, "R5", 40)
new("shaft-end", "Shaft end with chamfers").poly([(0, 0), (57, 0), (60, 3), (60, 27), (57, 30), (0, 30)]).L(57, 0, 57, 30).L(-5, 15, 65, 15, "CENTRE").h(0, 60, 0, -1, None, 0, 3).v(0, 30, 0, -1, "Ø30").ld(58.5, 28.5, 45, "3 × 45° (2×)")
_d = new("flange", "Flange, 6 holes").C(0, 0, 60).C(0, 0, 25).C(0, 0, 45, "CENTRE").cl(0, 0, 65)
for i in range(6): _d.C(*polar((0, 0), 45, 60 * i), 5.5)
_d.d(0, 0, 60, 145, "Ø120", 24).d(0, 0, 25, 200, "Ø50", 160).ld(*polar((0, 0), 45, 28), 28, "PCD 90", 110).ld(*polar(polar((0, 0), 45, 60), 5.5, 45), 45, "6 × Ø11 equally spaced", 74)
_d = new("perforated-plate", "Perforated plate, 5 × 3 holes").poly([(0, 0), (130, 0), (130, 80), (0, 80)])
for i in range(5):
    for j in range(3): _d.C(15 + 25 * i, 15 + 25 * j, 5)
_d.h(0, 130, 0, -2).h(0, 15, 0, -1, None, 0, 15).h(15, 115, 0, -1, "4 × 25 = 100", 15, 15).v(0, 80, 0, -2).v(0, 15, 0, -1, None, 0, 15).v(15, 65, 0, -1, "2 × 25 = 50", 15, 15).d(115, 65, 5, 40, "15 × Ø10", 60)
new("long-link", "Link stretched to 120").poly([(0, 0), (120, 0), (120, 30), (0, 30)]).C(15, 15, 6).C(105, 15, 6).cl(15, 15, 10).cl(105, 15, 10).h(0, 120, 0, -2).h(15, 105, 0, -1, None, 15, 15).h(0, 15, 30, 1, None, 30, 15).v(0, 30, 120, 1).v(0, 15, 0, -1, None, 0, 15).d(105, 15, 6, 100, "2 × Ø12", 84)
new("scaled-cover", "Cover brought to its true size").poly([(0, 0), (100, 0), (100, 60), (0, 60)]).C(50, 30, 18).C(12, 30, 5).C(88, 30, 5).cl(50, 30, 22).cl(12, 30, 8).cl(88, 30, 8).h(0, 100, 0, -1, "100 (known size)")
new("tag", "Machine tag").P([[0, 0, 0], [60, 0, 1], [60, 30, 0], [0, 30, 1]]).C(0, 15, 5).cl(0, 15, 8).h(0, 60, 0, -1).v(0, 30, -15, -1, None, 0, 0).r(60, 15, 15, 30, "R15 (2×)", 40).d(0, 15, 5, 20, "Ø10", 50)
_H = sqrt(75 ** 2 - 60 ** 2)
new("arch", "Arched opening").L(0, 0, 120, 0).L(120, 0, 120, 40).L(0, 0, 0, 40).A(60, 40 - _H, 75, deg(atan2(_H, 60)), 180 - deg(atan2(_H, 60))).h(0, 120, 0, -1).v(0, 40, 120, 1).r(60, 40 - _H, 75, 70, "R75")
_d = new("three-views", "Step block, three views in first angle", H=500)
_d.poly([(0, 0), (60, 0), (60, 15), (25, 15), (25, 40), (0, 40)]).L(35, 0, 35, 15, "HIDDEN").L(49, 0, 49, 15, "HIDDEN").poly([(0, -60), (60, -60), (60, -20), (0, -20)]).L(25, -60, 25, -20).C(42, -40, 7).poly([(80, 0), (120, 0), (120, 40), (80, 40)]).L(80, 15, 120, 15, "HIDDEN").L(93, 0, 93, 15, "HIDDEN").L(107, 0, 107, 15, "HIDDEN")
_d.tx(30, 45, "FRONT VIEW").tx(100, 45, "LEFT-SIDE VIEW").tx(30, -68, "TOP VIEW").v(0, 40, 0, -1).h(0, 60, 0, -1).h(80, 120, 0, -1).v(-60, -20, 0, -1).v(0, 15, 120, 1).d(42, -40, 7, 20, "Ø14", 70)
_d = new("corner-plate", "Corner plate").L(0, 0, 100, 0).L(100, 0, 100, 45).L(100, 45, 80, 65).L(80, 65, 15, 65).A(15, 50, 15, 90, 180).L(0, 50, 0, 0).C(40, 30, 12).cl(40, 30, 16).r(15, 50, 15, 135).d(40, 30, 12, 30, "Ø24", 60).an(100, 45, 34, 135, 270).h(0, 100, 0, -1)
_n = [polar((0, 0), 40, 72 * i) for i in range(5)]
_d = new("star", "Five-pointed star from DIVIDE").C(0, 0, 40)
for a, b in ((0, 2), (2, 4), (4, 1), (1, 3), (3, 0)): _d.L(*_n[a], *_n[b])
_d.d(0, 0, 40, 35, "Ø80").ld(*_n[0], 0, "first node at 0°", 20)
_tl, _tr = point_tangent((40, 18), (80, 60), 35, -1), point_tangent((120, 18), (80, 60), 35, 1)
_al, _ar = deg(atan2(_tl[1] - 60, _tl[0] - 80)), deg(atan2(_tr[1] - 60, _tr[0] - 80))
def pillow(d): return d.poly([(0, 0), (160, 0), (160, 18), (0, 18)]).C(80, 60, 20).A(80, 60, 35, _ar, _al).L(40, 18, *_tl).L(120, 18, *_tr)
pillow(new("pillow-front", "Pillow block, front view")).cl(80, 60, 41).h(0, 160, 0, -2).h(40, 120, 0, -1, None, 18, 18).v(0, 18, 0, -1).v(0, 60, 160, 1, None, 160, 80).r(80, 60, 35, 125, "R35").d(80, 60, 20, 35, "Ø40 H7", 80)
new("pillow-plan", "Pillow block, plan of the base").poly([(0, 0), (160, 0), (160, 50), (0, 50)]).P([[17, 18, 0], [27, 18, 1], [27, 32, 0], [17, 32, 1]]).P([[133, 18, 0], [143, 18, 1], [143, 32, 0], [133, 32, 1]]).L(40, 0, 40, 50).L(120, 0, 120, 50).L(-5, 25, 165, 25, "CENTRE").h(0, 160, 0, -2).h(40, 120, 0, -1).h(17, 27, 50, 1, "10", 32, 32).h(0, 17, 50, 2, None, 50, 25).h(133, 143, 50, 1, "10", 32, 32).v(0, 50, 160, 1).v(18, 32, 0, -1, "14", 17, 17)

# ================= practice sheets (draw these in AutoCAD) =================
new("t-slot", "Machine table with T-slot").poly([(0, 0), (100, 0), (100, 50), (57, 50), (57, 35), (62, 35), (62, 25), (38, 25), (38, 35), (43, 35), (43, 50), (0, 50)]).h(0, 100, 0, -1).v(0, 50, 0, -1).h(43, 57, 50, 1).h(38, 62, 25, -1).v(35, 50, 100, 1, None, 57, 100).v(25, 35, 100, 1, None, 62, 62).v(0, 25, 100, 2, None, 100, 62)
_d = new("motor-face", "Motor mounting face").P(rrect(0, 0, 100, 100, 14)).C(50, 50, 40).P([[*polar((50, 50), 24, 30 + 60 * i), 0] for i in range(6)]).C(50, 50, 14).cl(50, 50, 56)
for x, y in ((14, 14), (86, 14), (86, 86), (14, 86)): _d.C(x, y, 4.5)
_d.h(0, 100, 0, -2).h(14, 86, 0, -1, None, 14, 14).v(0, 100, 0, -2).v(14, 86, 0, -1, None, 14, 14).r(86, 14, 14, -20, "R14 (4×)", 34).d(86, 86, 4.5, 40, "4 × Ø9", 34).d(50, 50, 40, 32, "Ø80", 70).d(50, 50, 14, 6, "Ø28", 190).ld(*polar((50, 50), 24, -30), -8, "hexagon in Ø48 circle", 150)
_s1, _s2 = outer_tangent((0, 0), 30, (100, 40), 18, 1); _s3, _s4 = outer_tangent((0, 0), 30, (100, 40), 18, -1)
new("tensioner", "Belt tensioner arm").C(0, 0, 30).C(0, 0, 16).C(100, 40, 18).C(100, 40, 8).L(*_s1, *_s2).L(*_s3, *_s4).cl(0, 0, 36).cl(100, 40, 24).h(0, 100, -30, -1, None, -30, 22).v(0, 40, 118, 1, None, 30, 118).r(0, 0, 30, 160).r(100, 40, 18, 60).d(0, 0, 16, 215, "Ø32", 70).d(100, 40, 8, 15, "Ø16", 60)
new("v-block", "V-block").poly([(0, 0), (90, 0), (90, 55), (75, 55), (47, 27), (47, 20), (43, 20), (43, 27), (15, 55), (0, 55)]).h(0, 90, 0, -1).v(0, 55, 0, -1).h(0, 15, 55, 1).h(75, 90, 55, 1).v(0, 20, 90, 1, None, 90, 47).h(43, 47, 20, -1, "4").an(45, 25, 74, 45, 135)
_d = new("stepped-shaft", "Stepped shaft with cross hole").poly([(0, -12), (30, -12), (30, 12), (0, 12)]).poly([(30, -18), (85, -18), (85, 18), (30, 18)]).poly([(85, -10), (118, -10), (120, -8), (120, 8), (118, 10), (85, 10)]).L(118, -10, 118, 10).C(102, 0, 3).L(-6, 0, 126, 0, "CENTRE").L(102, -14, 102, 14, "CENTRE").L(45, -5, 75, -5, "HIDDEN").L(45, 5, 75, 5, "HIDDEN").L(45, -5, 45, 5, "HIDDEN").L(75, -5, 75, 5, "HIDDEN")
_d.h(0, 120, -18, -2, None, -12, -8).h(0, 30, -18, -1, None, -12, -18).h(30, 85, -18, -1).h(45, 75, 18, 1, None, 5, 5).h(85, 102, 18, 1, None, 18, 14).v(-12, 12, 0, -1, "Ø24").v(-10, 10, 120, 1, "Ø20", 118, 118).v(-18, 18, 0, -2, "Ø36", 30, 30).h(30, 45, 18, 1, None, 18, 5).tx(57, -13, "keyway 10 wide, far side").ld(119, 9, 35, "2 × 45°", 40).ld(102, 3, 70, "Ø6 through", 110)
_d = new("cross-slot", "Cross-slotted cover").P(rrect(0, 0, 100, 100, 20)).L(30, 42, 42, 42).L(42, 42, 42, 30).L(58, 30, 58, 42).L(58, 42, 70, 42).L(70, 58, 58, 58).L(58, 58, 58, 70).L(42, 70, 42, 58).L(42, 58, 30, 58).A(30, 50, 8, 90, 270).A(70, 50, 8, 270, 450).A(50, 30, 8, 180, 360).A(50, 70, 8, 0, 180)
for x, y in ((20, 20), (80, 20), (80, 80), (20, 80)): _d.C(x, y, 6)
_d.L(-5, 50, 105, 50, "CENTRE").L(50, -5, 50, 105, "CENTRE").h(0, 100, 0, -2).h(20, 80, 0, -1, None, 20, 20).v(0, 100, 0, -2).v(20, 80, 0, -1, None, 20, 20).h(30, 70, 100, 1, None, 50, 50).v(30, 70, 100, 1, None, 50, 50).r(50, 70, 8, 60, "R8 (4×)", 130).r(80, 20, 20, -20, "R20 (4×)", 34).d(80, 80, 6, 20, "4 × Ø12", 90)
_d = new("pipe-clamp", "Pipe clamp half").L(-70, 0, -70, 8).L(-70, 8, -46, 8)
_x = sqrt(38 ** 2 - 8 ** 2) if False else None
_yf = 14; _xf = sqrt((38 + 6) ** 2 - _yf ** 2); _u = (_xf * 38 / 44, _yf * 38 / 44); _af = deg(atan2(_yf, _xf))
_d.e = []; _d.L(-70, 0, -30, 0).L(-70, 0, -70, 8).L(-70, 8, -_xf, 8).A(-_xf, 14, 6, 270, 360 - _af).A(0, 0, 38, _af, 180 - _af).A(_xf, 14, 6, 180 + _af, 270).L(_xf, 8, 70, 8).L(70, 8, 70, 0).L(70, 0, 30, 0).A(0, 0, 30, 0, 180).L(-57, 0, -57, 8, "HIDDEN").L(-51, 0, -51, 8, "HIDDEN").L(51, 0, 51, 8, "HIDDEN").L(57, 0, 57, 8, "HIDDEN").L(0, -5, 0, 44, "CENTRE").L(-54, -4, -54, 13, "CENTRE").L(54, -4, 54, 13, "CENTRE")
_d.h(-70, 70, 0, -2).h(-54, 54, 0, -1).v(0, 8, 70, 1).r(0, 0, 38, 50).r(0, 0, 30, 110, "R30", -70).r(-_xf, 14, 6, 300, "R6", -40).ld(51, 6, 60, "2 × Ø6", 70)
_d = new("slotted-hub", "Hub with six slots").C(0, 0, 55).C(0, 0, 15)
for i in range(6):
    a = 60 * i + 30; n = a + 90; c1, c2 = polar((0, 0), 28, a), polar((0, 0), 42, a)
    _d.L(*polar(c1, 5, n), *polar(c2, 5, n)).L(*polar(c1, 5, n + 180), *polar(c2, 5, n + 180)).A(*c1, 5, n, n + 180).A(*c2, 5, n - 180, n)
_d.cl(0, 0, 60).L(0, 0, *polar((0, 0), 60, 30), "CENTRE").d(0, 0, 55, 150, "Ø110", 24).d(0, 0, 15, 200, "Ø30", 170).v(0, 28, 55, 1, None, 0, 0).v(0, 42, 55, 2, None, 0, 0).ld(*polar(polar((0, 0), 42, -30), 5, -30), -30, "6 slots R5, 60° apart", 70)
_d = new("cable-hook", "Cable hook").P([[0, 0, 0], [70, 0, 1], [70, 40, 0], [45, 40, 1], [45, 28, 0], [70, 28, -1], [70, 12, 0], [0, 12, 0]]).C(12, 6, 2.5).C(38, 6, 2.5).h(0, 70, 0, -2).h(12, 38, 0, -1, None, 6, 6).h(0, 12, 0, -1, None, 0, 6).v(0, 12, 0, -1).v(12, 28, 0, -1, None, 12, 45).h(45, 70, 40, 1).r(70, 20, 20, 30).r(70, 20, 8, 0, "R8", -100).d(38, 6, 2.5, 60, "2 × Ø5", 60).r(45, 34, 6, 160, "R6", 40)
_sec = lambda s: [(0, 12 * s), (60, 12 * s), (60, 20 * s), (12, 20 * s), (12, 40 * s), (0, 40 * s)]
_d = new("bush-section", "Flanged bush, full section").poly(_sec(1)).poly(_sec(-1)).L(0, -12, 0, 12).L(60, -12, 60, 12).L(-6, 0, 66, 0, "CENTRE").L(-4, 30, 16, 30, "CENTRE").L(-4, -30, 16, -30, "CENTRE")
_d.e = [e for e in _d.e]
for s in (1, -1):
    _d.L(0, 27 * s, 12, 27 * s).L(0, 33 * s, 12, 33 * s); _d.hatch([(0, 12 * s), (60, 12 * s), (60, 20 * s), (12, 20 * s), (12, 27 * s), (0, 27 * s)], [(0, 33 * s), (12, 33 * s), (12, 40 * s), (0, 40 * s)])
_d.h(0, 60, -40, -2, None, -40, -20).h(0, 12, -40, -1).v(-12, 12, 60, 1, "Ø24 H7").v(-20, 20, 60, 2, "Ø40").v(-30, 30, 0, -1, "PCD 60").v(-40, 40, 0, -2, "Ø80").ld(12, 30, 30, "4 × Ø6 through", 40)
_d = new("angle-bracket", "Angle bracket, three views in first angle", H=560)
_d.poly([(0, 0), (70, 0), (70, 10), (22, 10)], False).A(22, 22, 12, 180, 270).L(10, 22, 10, 60).L(10, 60, 0, 60).L(0, 60, 0, 0)
_d.L(0, 34, 10, 34, "HIDDEN").L(0, 50, 10, 50, "HIDDEN").L(41, 0, 41, 10, "HIDDEN").L(53, 0, 53, 10, "HIDDEN")
_d.poly([(0, -80), (70, -80), (70, -30), (0, -30)]).L(10, -80, 10, -30).C(47, -55, 6).cl(47, -55, 9)
_d.poly([(95, 0), (145, 0), (145, 60), (95, 60)]).L(95, 10, 145, 10, "HIDDEN").C(120, 42, 8).cl(120, 42, 11).L(114, 0, 114, 10, "HIDDEN").L(126, 0, 126, 10, "HIDDEN")
_d.h(0, 70, -80, -1).h(0, 10, 60, 1).v(0, 60, 0, -2).v(0, 42, 0, -1, None, 0, 0).v(0, 10, 70, 1).r(22, 22, 12, 225, "R12", -46).v(-80, -30, 0, -1).h(0, 47, -30, 1, None, -30, -46).h(95, 145, 0, -1).d(120, 42, 8, 25, "Ø16", 66).d(47, -55, 6, 25, "Ø12", 60).tx(120, 66, "LEFT-SIDE VIEW").tx(35, -102, "TOP VIEW")
_d = new("pillow-sheet", "Pillow block, two views", H=560); pillow(_d)
for x in (17, 27, 133, 143): pass
_d.cl(80, 60, 41).L(10, 0, 10, 18, "HIDDEN").L(34, 0, 34, 18, "HIDDEN").L(126, 0, 126, 18, "HIDDEN").L(150, 0, 150, 18, "HIDDEN").L(22, -4, 22, 24, "CENTRE").L(138, -4, 138, 24, "CENTRE")
_o = -85
_d.poly([(0, _o), (160, _o), (160, _o + 50), (0, _o + 50)]).P([[17, _o + 18, 0], [27, _o + 18, 1], [27, _o + 32, 0], [17, _o + 32, 1]]).P([[133, _o + 18, 0], [143, _o + 18, 1], [143, _o + 32, 0], [133, _o + 32, 1]]).L(40, _o, 40, _o + 50).L(120, _o, 120, _o + 50).L(60, _o, 60, _o + 50, "HIDDEN").L(100, _o, 100, _o + 50, "HIDDEN").L(-5, _o + 25, 165, _o + 25, "CENTRE")
_d.h(0, 160, _o, -2).h(22, 138, _o, -1, None, _o + 18, _o + 18).v(0, 60, 0, -1, None, 0, 60).v(0, 18, 160, 1).r(80, 60, 35, 125, "R35").d(80, 60, 20, 35, "Ø40 H7", 74).h(40, 120, 0, -1, None, 18, 18).v(_o, _o + 50, 0, -1).v(_o + 18, _o + 32, 160, 1, "14", 143, 143).h(17, 27, _o + 50, 1, "10", _o + 32, _o + 32)

# ================= board tasks =================
def g(i): return G[i]
_med0 = [["L", 0, 0, 100, 0], ["L", 100, 0, 30, 80], ["L", 30, 80, 0, 0]]
_half = [e for e in g("hanger").target() if (e[0] == "L" and max(e[1], e[3]) <= 60) or (e[0] == "C" and e[1] < 60)]
K = {}
def task(id, title, dwg, brief, demo, **k): K[id] = dict(id=id, title=title, dwg=dwg, brief=brief, demo=[list(x) if isinstance(x, tuple) else [x, ""] for x in demo], **k)
E = ""
task("d02a", "Stepped plate", "stepped-plate", "Draw the outline with one <code>LINE</code> command. Start at 0,0 and go round anticlockwise with relative coordinates.",
     [("L", "Start LINE"), ("0,0", "First corner, absolute"), ("@120,0", "120 to the right of the last point"), ("@0,30", "30 up"), ("@-30,0", "30 to the left"), ("@0,40", "40 up"), ("@-50,0", "50 left"), ("@0,-20", "20 down"), ("@-40,0", "40 left"), ("C", "Close back to the first point")])
task("d02b", "Gusset plate", "gusset", "The sloping edge is 60 long at 150° from the positive X axis. Polar input does it in one entry.",
     [("L", "Start LINE"), ("0,0", "First corner"), ("@100<0", "100 at 0°"), ("@30<90", "30 at 90°, straight up"), ("@60<150", "60 at 150°"), ("0,60", "Absolute point on the left edge"), ("C", "Close")])
task("d03a", "Hexagon nut", "hex-nut", "Draw an M20 nut in plan: hexagon 30 across flats, a chamfer circle that touches the flats, and the Ø17.3 bore.",
     [("C", "Start CIRCLE"), ("50,50", "Centre"), ("15", "Radius 15 gives 30 across flats"), ("POL", "Start POLYGON"), ("6", "Six sides"), ("50,50", "Same centre"), ("C", "Circumscribed: the circle touches the flats"), ("15", "Radius to the flat"), ("C", "CIRCLE again"), ("50,50", "Same centre"), ("D", "Enter a diameter instead"), ("17.3", "Bore diameter")])
task("d03b", "Inspection cover", "inspection-cover", "Rounded rectangle, elliptical window and four holes. Use the Fillet option of <code>RECTANG</code>.",
     [("REC", "Start RECTANG"), ("F", "Fillet option"), ("12", "Corner radius"), ("0,0", "First corner"), ("120,80", "Opposite corner"), ("EL", "Start ELLIPSE"), ("C", "By centre"), ("60,40", "Centre of the window"), ("@35,0", "Half the long axis"), ("20", "Half the short axis"), ("C", "First hole"), ("12,12", "Centre"), ("D", "Diameter"), ("9", "Ø9"), ("C", "Second hole"), ("108,12", "Centre"), (E, "Enter accepts the last radius"), ("C", "Third hole"), ("108,68", "Centre"), (E, "Same size"), ("C", "Fourth hole"), ("12,68", "Centre"), (E, "Same size")])
task("d04a", "Medians by object snap", "medians", "The triangle is given. Join each corner to the middle of the opposite side with END and MID snaps, then put an R12 circle on the crossing point. Type no coordinates.",
     [("L", "Start LINE"), ("end>0,0", "END of the lower left corner"), ("mid>65,40", "MID of the opposite side"), (E, "Finish the line"), ("L", "Next median"), ("end>100,0", "END"), ("mid>15,40", "MID"), (E, "Finish"), ("L", "Third median"), ("end>30,80", "END"), ("mid>50,0", "MID"), (E, "Finish"), ("C", "Start CIRCLE"), ("int>43.3333,26.6667", "INT of the medians"), ("12", "Radius")], start=_med0)
task("d04b", "Link with tangents", "link", "Four circles, then two lines that are tangent at both ends. Type <code>TAN</code> before each click on a circle.",
     [("C", "Left boss"), ("0,0", "Centre"), ("25", "R25"), ("C", "Left hole"), ("cen>0,0", "CEN of the boss"), ("12", "R12"), ("C", "Right boss"), ("90,0", "Centre"), ("15", "R15"), ("C", "Right hole"), ("cen>90,0", "CEN of the right boss"), ("7", "R7"), ("L", "Upper side"), ("tan>3,25", "TAN near the top of the large circle"), ("tan>91,15", "TAN near the top of the small circle"), (E, "Finish"), ("L", "Lower side"), ("tan>3,-25", "TAN near the bottom"), ("tan>91,-15", "TAN near the bottom"), (E, "Finish")])
task("d05a", "Dovetail slide", "dovetail", "Set the polar angle to 30°. Point in the direction, wait for the dotted guide, type the length. No coordinates are needed after the first corner.",
     [("L", "Start LINE"), ("0,0", "First corner"), ("^50,0", "Point right"), ("100", "Length"), ("^100,20", "Point up"), ("25", "Length"), ("^80,25", "Point left"), ("30", "Length"), ("^80,42.3", "Point along 60°"), ("20", "Length"), ("^50,42.3", "Point left"), ("60", "Length"), ("^30,25", "Point along 300°"), ("20", "Length"), ("^10,25", "Point left"), ("30", "Length"), ("C", "Close")], inc=30)
task("d05b", "Nose plate", "nose-plate", "Same method with the polar angle at 45°.",
     [("L", "Start LINE"), ("0,0", "First corner"), ("^50,0", "Point right"), ("80", "Length"), ("^95,15", "Point along 45°"), ("20", "Length"), ("^94.14,40", "Point up"), ("30", "Length"), ("^80,58.28", "Point along 135°"), ("20", "Length"), ("^30,58.28", "Point left"), ("80", "Length"), ("C", "Close")], inc=45)
task("d07a", "Bush on three layers", "flanged-bush", "Put each line on its layer: OUTLINE for visible edges, HIDDEN for the bore, CENTRE for the axis. The check looks at the layer too. The axis runs 5 past each end.",
     [("REC", "Flange"), ("0,-30", "Corner"), ("10,30", "Opposite corner"), ("L", "Body"), ("10,20", ""), ("60,20", ""), ("60,-20", ""), ("10,-20", ""), (E, "Finish"), ("LAYER=HIDDEN", "Make HIDDEN current"), ("L", "Upper bore line"), ("0,12", ""), ("60,12", ""), (E, "Finish"), ("L", "Lower bore line"), ("0,-12", ""), ("60,-12", ""), (E, "Finish"), ("LAYER=CENTRE", "Make CENTRE current"), ("L", "Axis"), ("-5,0", ""), ("65,0", ""), (E, "Finish")], layers=1)
task("d08a", "Mirror the hanger", "hanger", "Half the hanger is drawn. Finish it with <code>MIRROR</code>.",
     [("MI", "Start MIRROR"), ("ALL", "Select everything"), (E, "End selection"), ("60,0", "First point on the axis"), ("60,70", "Second point on the axis"), ("N", "Keep the original half")], start=_half)
task("d08b", "Copy, then rotate", "tilted-plate", "The plate has one hole. Copy it to the other three corners, then rotate the whole plate 30° about 0,0.",
     [("CO", "Start COPY"), ("17,12", "Pick the hole"), (E, "End selection"), ("cen>12,12", "Base point: its centre"), ("@56,0", "56 to the right"), ("@0,26", "26 up from the base point"), ("@56,26", "Diagonal corner"), (E, "Finish"), ("RO", "Start ROTATE"), ("ALL", "Everything"), (E, "End selection"), ("0,0", "Base point"), ("30", "30° anticlockwise")], start=[["P", [[0, 0], [80, 0], [80, 50], [0, 50]], 1], ["C", 12, 12, 5]])
task("d09a", "Hub with keyway", "keyway-hub", "The construction is done. Trim away the top of the bore and the parts of the keyway sides inside it.",
     [("TR", "Start TRIM"), ("0,25", "Bore between the keyway sides"), ("-7,10", "Left side, inside the bore"), ("7,10", "Right side, inside the bore"), (E, "Finish")], start=[["C", 0, 0, 40], ["C", 0, 0, 25], ["L", -7, 0, -7, 28.8], ["L", 7, 0, 7, 28.8], ["L", -7, 28.8, 7, 28.8]])
task("d09b", "Slot: extend and trim", "slot", "The top line is too long and the bottom line is too short. Extend, then trim, to leave a clean slot.",
     [("EX", "Start EXTEND"), ("12,-15", "Left end of the bottom line"), ("48,-15", "Right end"), (E, "Finish"), ("TR", "Start TRIM"), ("-20,15", "Overhang on the left"), ("80,15", "Overhang on the right"), ("15,0", "Inner half of the left circle"), ("45,0", "Inner half of the right circle"), (E, "Finish")], start=[["C", 0, 0, 15], ["C", 60, 0, 15], ["L", -25, 15, 85, 15], ["L", 10, -15, 50, -15]])
task("d10a", "Gasket frame", "frame", "One rounded rectangle and one <code>OFFSET</code>. See what the offset does to the corner radius.",
     [("REC", "Start RECTANG"), ("F", "Fillet"), ("15", "R15"), ("0,0", "Corner"), ("140,90", "Opposite corner"), ("O", "Start OFFSET"), ("10", "Distance"), ("70,0", "Pick the rectangle"), ("70,45", "Side: inside"), (E, "Finish")])
task("d10b", "Angle section", "angle-section", "Draw the L shape with sharp corners first. Then fillet the root R10 and the two toes R5.",
     [("L", "Start LINE"), ("0,0", ""), ("80,0", ""), ("80,10", ""), ("10,10", ""), ("10,80", ""), ("0,80", ""), ("C", "Close"), ("F", "Start FILLET"), ("R", "Radius"), ("10", "Root radius"), ("40,10", "Pick one leg"), ("10,40", "Pick the other"), ("F", "FILLET again"), ("R", "Radius"), ("5", "Toe radius"), ("60,10", "Inside face"), ("80,3", "End face"), ("F", "FILLET keeps R5"), ("10,60", "Inside face"), ("3,80", "End face")])
task("d10c", "Shaft end", "shaft-end", "A Ø30 shaft end, 60 long, with 3 × 45° chamfers. Add the edge line where the chamfer starts.",
     [("L", "Start LINE"), ("0,0", ""), ("60,0", ""), ("60,30", ""), ("0,30", ""), ("C", "Close"), ("CHA", "Start CHAMFER"), ("D", "Distance"), ("3", "First"), ("3", "Second"), ("40,0", "Bottom line"), ("60,10", "End line"), ("CHA", "CHAMFER again"), ("60,20", "End line"), ("40,30", "Top line"), ("L", "Edge line"), ("end>57,0", "END"), ("end>57,30", "END"), (E, "Finish")])
task("d11a", "Flange with 6 holes", "flange", "Draw one Ø11 hole on the 90 pitch circle and array it.",
     [("C", "Outside"), ("0,0", "Centre"), ("60", "R60"), ("C", "Bore"), ("0,0", "Centre"), ("25", "R25"), ("C", "First hole"), ("45,0", "On the pitch circle"), ("5.5", "R5.5"), ("AR", "Start ARRAY"), ("50.5,0", "Pick the hole"), (E, "End selection"), ("PO", "Polar"), ("0,0", "Centre of the array"), ("6", "Items"), ("360", "Full circle")])
task("d11b", "Perforated plate", "perforated-plate", "Fifteen holes from one: five columns and three rows at 25 pitch.",
     [("REC", "Plate"), ("0,0", ""), ("130,80", ""), ("C", "First hole"), ("15,15", "Centre"), ("5", "R5"), ("AR", "Start ARRAY"), ("20,15", "Pick the hole"), (E, "End selection"), ("R", "Rectangular"), ("5", "Columns"), ("3", "Rows"), ("25", "Column distance"), ("25", "Row distance")])
task("d12a", "Stretch a link", "long-link", "The link is 80 long and must be 120. Stretch it: the hole keeps its distance from the end.",
     [("S", "Start STRETCH"), ("100,40", "First corner, on the right"), ("50,-10", "Second corner, to the left: a crossing window"), (E, "End selection"), ("0,0", "Any base point"), ("@40,0", "40 to the right")], start=[["L", 0, 0, 80, 0], ["L", 80, 0, 80, 30], ["L", 80, 30, 0, 30], ["L", 0, 30, 0, 0], ["C", 15, 15, 6], ["C", 65, 15, 6]])
_f = .73
task("d12b", "Scale by reference", "scaled-cover", "This cover was traced from a PDF. Its width measures 73, but the real part is 100 wide. Scale it by <b>Reference</b>.",
     [("SC", "Start SCALE"), ("ALL", "Everything"), (E, "End selection"), ("0,0", "Base point"), ("R", "Reference"), ("73", "Length now"), ("100", "Length wanted")], start=[["P", [[0, 0], [100 * _f, 0], [100 * _f, 60 * _f], [0, 60 * _f]], 1], ["C", 50 * _f, 30 * _f, 18 * _f], ["C", 12 * _f, 30 * _f, 5 * _f], ["C", 88 * _f, 30 * _f, 5 * _f]])
task("d13a", "Tag as one polyline", "tag", "Draw the outline as a single polyline that switches between Line and Arc. Then add the hole.",
     [("PL", "Start PLINE"), ("0,0", ""), ("60,0", "Lower edge"), ("A", "Switch to Arc"), ("60,30", "Half circle, tangent to the last line"), ("L", "Back to Line"), ("0,30", "Upper edge"), ("A", "Arc again"), ("CL", "Close with an arc"), ("C", "Hole"), ("0,15", "Centre"), ("5", "R5")])
task("d13b", "Arched opening", "arch", "Three lines and an arc given by its ends and radius. AutoCAD draws arcs anticlockwise, so start at the right.",
     [("L", "Sides and base"), ("0,40", ""), ("0,0", ""), ("120,0", ""), ("120,40", ""), (E, "Finish"), ("A", "Start ARC"), ("120,40", "Start on the right"), ("E", "End point next"), ("0,40", "End on the left"), ("R", "Radius"), ("75", "R75")])
_tv = g("three-views").target(True)
task("d15a", "Add the side view", "three-views", "Front and top views are given. Draw the left-side view at 80 to 120 in X. The step and the hole are hidden from the left, so use the HIDDEN layer for them.",
     [("REC", "Outline of the view"), ("80,0", ""), ("120,40", ""), ("LAYER=HIDDEN", "Make HIDDEN current"), ("L", "Step edge"), ("80,15", ""), ("120,15", ""), (E, "Finish"), ("L", "Hole side"), ("93,0", ""), ("93,15", ""), (E, "Finish"), ("L", "Hole side"), ("107,0", ""), ("107,15", ""), (E, "Finish")], start=[e for e in _tv if (max(e[1], e[3]) if e[0] == "L" else e[1]) <= 60], layers=1)
task("d17a", "Dimension the plate", "stepped-plate", "Add linear dimensions: 120 overall width, 70 overall height, 30 right step, 50 left height and 50 top width.",
     [("DLI", "Start DIMLINEAR"), ("0,0", "First origin"), ("120,0", "Second origin"), ("60,-12", "Below the part"), ("DLI", "Right step"), ("120,0", ""), ("120,30", ""), ("132,15", "To the right"), ("DLI", "Overall height"), ("120,0", ""), ("90,70", ""), ("146,35", "Outside the 30"), ("DLI", "Left height"), ("0,0", ""), ("0,50", ""), ("-12,25", "To the left"), ("DLI", "Top width"), ("40,70", ""), ("90,70", ""), ("65,82", "Above")], start=g("stepped-plate").target(), dims=[["len", 120], ["len", 70], ["len", 30], ["len", 50], ["len", 50]], view=[-20, -20, 155, 90])
task("d18a", "Radius, diameter, angle", "corner-plate", "Dimension the R15 corner, the Ø24 hole and the 135° angle between the sloping edge and the right side.",
     [("DRA", "Start DIMRADIUS"), ("4.3934,60.6066", "Pick the corner arc"), ("-6,72", "Text position"), ("DDI", "Start DIMDIAMETER"), ("52,30", "Pick the hole"), ("68,44", "Text position"), ("DAN", "Start DIMANGULAR"), ("90,55", "Sloping edge"), ("100,20", "Right side"), ("92,30", "Inside the part")], start=g("corner-plate").target(), dims=[["r", 15], ["dia", 24], ["ang", 135]], view=[-20, -8, 115, 82])
task("d21a", "Star from DIVIDE", "star", "Mark five equal parts on the circle with <code>DIVIDE</code>, then join every second point with the NOD snap.",
     [("C", "Circle"), ("0,0", ""), ("40", "R40"), ("DIV", "Start DIVIDE"), ("40,0", "Pick the circle"), ("5", "Segments"), ("L", "Start LINE"), ("nod>40,0", "First node"), ("nod>-32.3607,23.5114", "Skip one"), ("nod>12.3607,-38.0423", "Skip one"), ("nod>12.3607,38.0423", "Skip one"), ("nod>-32.3607,-23.5114", "Skip one"), ("C", "Close")])
task("d28a", "Pillow block, front", "pillow-front", "The main view of the capstone. The web sides start at 40 and 120 on the base and are tangent to the R35 housing.",
     [("REC", "Base"), ("0,0", ""), ("160,18", ""), ("C", "Bore"), ("80,60", ""), ("20", "R20"), ("C", "Housing"), ("cen>80,60", "Same centre"), ("35", "R35"), ("L", "Left side"), ("40,18", ""), ("tan>%.4f,%.4f" % _tl, "TAN to the housing"), (E, "Finish"), ("L", "Right side"), ("120,18", ""), ("tan>%.4f,%.4f" % _tr, "TAN to the housing"), (E, "Finish"), ("TR", "Start TRIM"), ("80,25", "Lower part of the housing circle"), (E, "Finish")])
task("d28b", "Pillow block, plan", "pillow-plan", "Base 160 × 50 with two slots. Draw one slot as a polyline and mirror it.",
     [("REC", "Base"), ("0,0", ""), ("160,50", ""), ("L", "Web side"), ("40,0", ""), ("40,50", ""), (E, "Finish"), ("PL", "Slot"), ("17,18", ""), ("27,18", ""), ("A", "Arc"), ("27,32", ""), ("L", "Line"), ("17,32", ""), ("A", "Arc"), ("CL", "Close"), ("MI", "Start MIRROR"), ("17,18.0", "Pick the slot"), ("40,25", "Pick the web line"), (E, "End selection"), ("80,0", "Axis"), ("80,50", ""), ("N", "Keep the originals")])

def board_task(k):
    t = dict(K[k]); d = G[t.pop("dwg")]
    if "dims" not in t: t["target"] = d.target(bool(t.get("layers")))
    return t
if __name__ == "__main__":
    print(len(G), "drawings", len(K), "tasks")
