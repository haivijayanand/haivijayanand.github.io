"""
TOOL:    make_figures.py
FAMILY:  technical-papers / lever-to-learning-machine
VERSION: 1.0.0
DATE:    2026-12-23
CHAT:    Evolution of today's AI - from levers to learning machines (article)
CHANGES: 1.0.0 - three figures (PNG + PDF): loop, index by developer, score against cost; blue / grey, direct labels
"""
__version__ = "1.0.0"
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch
from pathlib import Path
OUT = Path(__file__).parent / "fig"; OUT.mkdir(exist_ok=True)
BLUE, GREY, INK, PALE = "#1F5FA8", "#A9ADB3", "#333333", "#DCE8F5"
plt.rcParams.update({"font.family": "DejaVu Sans", "font.size": 9, "axes.spines.top": False,
                     "axes.spines.right": False, "axes.edgecolor": "#666666", "savefig.dpi": 220})

def save(f, n):
    for e in ("png", "pdf"): f.savefig(OUT / f"{n}.{e}", bbox_inches="tight")
    plt.close(f)

# 1 loop (2 x 2 so that it reads in one column)
f, a = plt.subplots(figsize=(5, 3.0)); a.axis("off"); a.set_xlim(0, 10); a.set_ylim(0, 6)
def box(x, y, name, who, main=False):
    a.add_patch(FancyBboxPatch((x-1.65, y-.6), 3.3, 1.2, boxstyle="round,pad=0,rounding_size=.18",
                fc=PALE if main else "white", ec=BLUE if main else "#666666", lw=2.2 if main else 1.2))
    a.text(x, y+.2, name, ha="center", va="center", color=INK, weight="bold", fontsize=8.3); a.text(x, y-.25, who, ha="center", va="center", color=INK, fontsize=8)
def arr(p, q, rad=0): a.annotate("", q, p, arrowprops=dict(arrowstyle="-|>", color="#555555", lw=1.6, mutation_scale=13, shrinkA=0, shrinkB=0, connectionstyle=f"arc3,rad={rad}"))
box(1.7, 4.6, "Set the goal", "people", True); box(7.4, 4.6, "Propose a change", "AI model")
box(7.4, 1.2, "Test and score", "automatic check"); box(1.7, 1.2, "Keep the gain", "new starting point")
arr((3.35, 4.6), (5.75, 4.6)); arr((7.0, 4.0), (7.0, 1.8)); arr((8.2, 1.8), (8.2, 4.0)); arr((5.75, 1.2), (3.35, 1.2)); arr((3.0, 1.8), (6.1, 4.0))
a.text(8.35, 2.9, "no gain:\ntry another", va="center", fontsize=8, color=INK); a.text(4.55, 1.35, "gain", ha="center", va="bottom", fontsize=8, color=INK)
a.text(3.95, 3.05, "next round starts\nfrom the better version", ha="right", va="center", fontsize=8, color=INK)
save(f, "fig1_loop")

# 2 best model per developer (Artificial Analysis, read 23 Dec 2026)
d = [("Anthropic: Claude Opus 5.6", 65), ("OpenAI: GPT-6.3 Astra", 61), ("Google: Gemini 4 Neon", 59), ("Meta: Muse Wonder Full", 46),
     ("Moonshot AI: Kimi K3.1 Pro", 43), ("MiniMax: MiniMax-M4", 43), ("Alibaba: Qwen4 Max", 39), ("DeepSeek: V4.1 Flash", 38),
     ("Z.ai: GLM-5.4", 37), ("Mistral: Mistral 5 Flash", 37), ("Amazon: Ergo", 35), ("xAI: Grok 4.7", 34)][::-1]
f, a = plt.subplots(figsize=(5, 3.5))
a.barh([x[0] for x in d], [x[1] for x in d], color=[BLUE if x[1] > 50 else GREY for x in d], height=.66)
for i, x in enumerate(d): a.text(x[1]+1, i, x[1], va="center", color=INK, weight="bold" if x[1] > 50 else "normal")
a.set_xlim(0, 72); a.set_xlabel("Artificial Analysis Intelligence Index"); a.tick_params(axis="y", length=0)
save(f, "fig2_index")

# 3 score against cost of running the index, same page
p = [("Claude Opus 5.6",11.56,65,"a"),("Claude Fable 5.2",32.63,62,"b"),("GPT-6.3 Astra",8.06,61,"l"),("",7.89,59,""),("",7.52,59,""),
     ("",8.80,55,""),("Gemini Helium",3.80,55,"b"),("GPT-6.2 Sol",1.14,54,"b"),("",3.61,50,""),("",1.08,47,""),("Kimi K3.1 Pro",4.59,43,"r"),
     ("",1.54,43,""),("",1.91,43,""),("Qwen4 Max",3.72,39,"b"),("DeepSeek",.97,38,"r"),("",6.62,37,""),("",.99,37,""),("Grok 4.7",14.89,34,"r")]
hi = {"Claude Fable 5.2", "GPT-6.3 Astra", "GPT-6.2 Sol"}
f, a = plt.subplots(figsize=(5, 3.4))
for n, c, s, w in p:
    a.plot(c, s, "o", ms=8, color=BLUE if n in hi else GREY, mec="white", mew=1, zorder=3 if n in hi else 2)
    if n:
        dx, dy, ha = {"r": (7, 0, "left"), "l": (-7, 3, "right"), "a": (0, 7, "center"), "b": (0, -8, "center")}[w]
        a.annotate(n + (f"\n\\${c:.2f}" if n in hi else ""), (c, s), (dx, dy), textcoords="offset points", ha=ha,
                   va={"a": "bottom", "b": "top"}.get(w, "center"), fontsize=8, color=INK, weight="bold" if n in hi else "normal")
a.set_xscale("log"); a.set_xlim(.7, 70); a.set_ylim(30, 72); a.set_xticks([1, 3, 10, 30], ["$1", "$3", "$10", "$30"]); a.minorticks_off()
a.set_xlabel("Average cost per index task (US$, log scale)"); a.set_ylabel("Intelligence Index"); a.grid(color="#E6E6E6", lw=.7); a.set_axisbelow(True)
save(f, "fig3_cost")
