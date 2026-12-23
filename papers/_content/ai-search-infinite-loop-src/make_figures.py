"""
TOOL:    make_figures.py
FAMILY:  technical-papers / ai-search-infinite-loop
VERSION: 1.0.0
DATE:    2026-12-23
CHAT:    Will AI search forever for what does not exist (article)
CHANGES: 1.0.0 - four figures (PNG + PDF), deutan-safe blue / orange / grey, thick lines, direct labels
"""
__version__ = "1.0.0"
import numpy as np, matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from pathlib import Path
OUT = Path(__file__).parent / "fig"; OUT.mkdir(exist_ok=True)
BLUE, ORANGE, INK, SKY = "#1F5FA8", "#E08A00", "#333333", "#6CB4E4"
plt.rcParams.update({"font.family": "DejaVu Sans", "font.size": 9, "axes.spines.top": False,
                     "axes.spines.right": False, "axes.edgecolor": "#666666", "savefig.dpi": 220})

def save(f, n):
    for e in ("png", "pdf"): f.savefig(OUT / f"{n}.{e}", bbox_inches="tight")
    plt.close(f)

# 1 waits
d = [("Mendel's laws", 34), ("Higgs boson", 48), ("Continental drift", 55), ("Gravitational waves", 99)]
f, a = plt.subplots(figsize=(5, 2.3))
a.barh([x[0] for x in d], [x[1] for x in d], color=BLUE, height=.55)
for i, x in enumerate(d): a.text((x[1] if x[1] > 40 else 41) + 1.5, i, f"{'about ' if x[1]==55 else ''}{x[1]} years", va="center", color=INK)
a.axvline(40, color=ORANGE, lw=2, ls="--"); a.text(40, 3.55, "a 40-year career", ha="center", color=INK)
a.set_xlim(0, 122); a.set_xlabel("Years from idea to confirmation"); a.tick_params(axis="y", length=0)
save(f, "fig1_wait")

# 2 belief
n = np.arange(0, 41)
f, a = plt.subplots(figsize=(5, 3))
for q, c, ls in ((.02, SKY, "-"), (.05, BLUE, "-"), (.10, ORANGE, "--")):
    y = 100 * (1-q)**n / ((1-q)**n + 1)
    a.plot(n, y, color=c, lw=2.6, ls=ls); a.text(40.8, y[-1], f"{q:.0%} a year", va="center", color=INK)
y30 = 100 * .95**30 / (.95**30 + 1)
a.plot(30, y30, "o", ms=8, color=BLUE, mec="white", mew=1.5)
a.annotate(f"30 empty years: {y30:.0f}%", (30, y30), (24.5, 41), color=INK, arrowprops=dict(arrowstyle="-", color="#666666"))
a.set(xlim=(0, 40), ylim=(0, 55), xlabel="Years of searching without success", ylabel="Belief that it exists (%)")
a.grid(axis="y", color="#E3E3E3", lw=.7); a.set_axisbelow(True)
save(f, "fig2_belief")

# 3 checks
T, F = [100*.8**k for k in (1,2,3)], [9900*.05**k for k in (1,2,3)]
print([(round(t,1), round(x,1), round(100*t/(t+x),1)) for t, x in zip(T, F)], y30)
f, a = plt.subplots(figsize=(5, 2.7)); yy = np.array([2,1,0])
a.barh(yy, T, color=BLUE, height=.55, label="Real", edgecolor="white", lw=1.5)
a.barh(yy, F, left=T, color=ORANGE, height=.55, label="False", hatch="//", edgecolor="white", lw=1.5)
for y, t, x in zip(yy, T, F): a.text(t+x+8, y, f"{t:.0f} real, {x:.0f} false\n({100*t/(t+x):.0f}% real)", va="center", color=INK, fontsize=8.5)
a.set_yticks(yy, ["1 test", "2 tests", "3 tests"]); a.set_xlim(0, 760); a.set_xlabel("Ideas still called a discovery")
a.tick_params(axis="y", length=0); a.legend(frameon=False, loc="lower right")
save(f, "fig3_checks")

# 4 loop / spiral
f, ax = plt.subplots(1, 2, figsize=(5.4, 2.8)); t = np.linspace(0, 2*np.pi, 200)
ax[0].plot(np.cos(t), np.sin(t), color=ORANGE, lw=3)
ax[0].annotate("", (np.cos(1.5), np.sin(1.5)), (np.cos(1.62), np.sin(1.62)), arrowprops=dict(arrowstyle="-|>", color=ORANGE, lw=3, mutation_scale=20))
for ang, s in ((90,"Guess"),(0,"Test"),(270,"Fail"),(180,"Repeat")):
    r=np.radians(ang); ax[0].text(.62*np.cos(r), .72*np.sin(r), s, ha="center", va="center", color=INK)
ax[0].set_title("Loop: learns nothing", fontsize=9.5, color=INK)
t = np.linspace(0, 6*np.pi, 600); r = .1 + .9*t/t[-1]
ax[1].plot(r*np.cos(t), r*np.sin(t), color=BLUE, lw=3)
ax[1].annotate("", (1.0, .12), (r[-8]*np.cos(t[-8]), r[-8]*np.sin(t[-8])), arrowprops=dict(arrowstyle="-|>", color=BLUE, lw=3, mutation_scale=20))
ax[1].set_title("Spiral: each test corrects it", fontsize=9.5, color=INK)
for a in ax: a.set_aspect("equal"); a.axis("off"); a.set_xlim(-1.15, 1.15); a.set_ylim(-1.15, 1.2)
save(f, "fig4_spiral")
