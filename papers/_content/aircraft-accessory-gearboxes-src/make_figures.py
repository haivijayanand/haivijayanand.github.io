"""
TOOL:    make_figures.py
FAMILY:  technical-papers / aircraft-accessory-gearboxes
VERSION: 1.3.0
DATE:    2026-11-29
CHAT:    Technical paper on aircraft mounted accessory gearboxes - aspects and arrangements
CHANGES: 1.0.0 - first release: 14 figures (PNG for HTML, PDF for LaTeX), deutan-safe palette
         1.3.0 - added Fig 19 (public AGB power and speed data)
         1.2.0 - added Fig 18 (CSD trim speed)
         1.1.0 - added Figs 15-17 (torsional Campbell, test rig, development V)
         1.0.1 - layout fixes (labels, box widths, gear train geometry, start torque curve)
"""
__version__ = "1.3.0"

import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, Circle, FancyArrowPatch, Rectangle
from pathlib import Path

OUT = Path(__file__).parent / "fig"
OUT.mkdir(exist_ok=True)
BLUE, ORANGE, NAVY, GREY, SKY, GOLD = "#1F5FA8", "#E08A00", "#0A1F4E", "#7A7A7A", "#6CB4E4", "#C9A227"
LIGHT = "#E8EEF6"
plt.rcParams.update({
    "font.family": "DejaVu Sans", "font.size": 8.5, "axes.titlesize": 9, "axes.labelsize": 8.5,
    "legend.fontsize": 7.5, "xtick.labelsize": 7.5, "ytick.labelsize": 7.5,
    "axes.spines.top": False, "axes.spines.right": False, "axes.edgecolor": "#444444",
    "axes.grid": True, "grid.color": "#DDDDDD", "grid.linewidth": 0.6, "savefig.dpi": 220,
})


def save(fig, name):
    fig.savefig(OUT / f"{name}.png", bbox_inches="tight")
    fig.savefig(OUT / f"{name}.pdf", bbox_inches="tight")
    plt.close(fig)


def box(ax, x, y, w, h, text, fc=LIGHT, ec=NAVY, fs=7, tc=NAVY, bold=False, lw=1.0):
    ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0.02,rounding_size=0.08",
                                fc=fc, ec=ec, lw=lw))
    ax.text(x + w / 2, y + h / 2, text, ha="center", va="center", fontsize=fs, color=tc,
            weight="bold" if bold else "normal")


def arrow(ax, x1, y1, x2, y2, c=NAVY, lw=1.2, ls="-"):
    ax.add_patch(FancyArrowPatch((x1, y1), (x2, y2), arrowstyle="-|>", mutation_scale=9,
                                 color=c, lw=lw, linestyle=ls))


# ------------------------------------------------------------ Fig 1 secondary power system
def fig_sps():
    fig, ax = plt.subplots(figsize=(7.2, 3.3))
    ax.set_xlim(0, 10.3); ax.set_ylim(0, 5.2); ax.axis("off")
    box(ax, 0.1, 1.8, 1.5, 1.0, "Gas turbine\nHP spool", fc=NAVY, tc="white", bold=True, fs=7.5)
    box(ax, 0.1, 0.2, 1.5, 0.9, "APU / JFS /\nground air", fs=7)
    box(ax, 2.1, 1.8, 1.6, 1.0, "Bevel take-off\n(IGB) + radial\nshaft / PTO", fs=6.8)
    box(ax, 4.2, 1.5, 1.7, 1.6, "Accessory\ngearbox\n(AGB / AMAD)", fc=ORANGE, tc="white", bold=True, fs=8)
    arrow(ax, 1.6, 2.3, 2.1, 2.3); arrow(ax, 3.7, 2.3, 4.2, 2.3)
    arrow(ax, 1.6, 0.65, 4.6, 1.5, c=GREY, ls="--")
    ax.text(2.6, 0.75, "start air / power", fontsize=6.2, color=GREY, rotation=14)
    loads = [("Generator(s)\nIDG / VFG / VFSG", 4.0, "Electrical"),
             ("Hydraulic pump(s)", 3.25, "Hydraulic"),
             ("Fuel pump +\nfuel control", 2.5, "Engine"),
             ("Lube & scavenge\npumps, breather", 1.75, "Engine"),
             ("Starter (ATS /\nstarter-generator)", 1.0, "Start"),
             ("PMA / tacho /\nalternator", 0.25, "Engine")]
    for t, y, kind in loads:
        fc = SKY if kind in ("Electrical", "Hydraulic") else LIGHT
        box(ax, 6.6, y, 1.7, 0.6, t, fc=fc, fs=6.4)
        if kind == "Start":
            arrow(ax, 6.6, y + 0.3, 5.9, 2.0, c=GREY, ls="--")
        else:
            arrow(ax, 5.9, 2.3, 6.6, y + 0.3)
    for t, y in [("Aircraft AC/DC buses", 4.0), ("Flight controls, gear,\nbrakes, utility", 3.25),
                 ("Combustor", 2.5)]:
        box(ax, 8.6, y, 1.6, 0.6, t, fc="white", fs=6.0)
        arrow(ax, 8.3, y + 0.3, 8.6, y + 0.3, c=GREY)
    ax.text(0.1, 4.95, "Power flows from the engine core to the gearbox and out to accessories; "
            "at start the flow reverses.", fontsize=6.8, color=NAVY)
    save(fig, "fig01_sps")


# ------------------------------------------------------------ Fig 2 timeline
def fig_timeline():
    ev = [("1920s-40s", "Piston engines:\naccessory section\nat rear of crankcase"),
          ("1940s-50s", "Early jets: radial\ntower shaft to\ncore-mounted AGB"),
          ("1946-60s", "Constant-speed\ndrives give\n400 Hz AC"),
          ("1970s", "Fighter AMADs:\nPTO shaft to\nairframe gearbox"),
          ("1970s-80s", "IDG: CSD and\ngenerator in\none case"),
          ("1990s", "VSCF and VF\ngeneration in\nservice"),
          ("2007", "A380: four\n150 kVA VF\ngenerators"),
          ("2011", "B787: bleedless,\n4 x 250 kVA\nVFSG"),
          ("2016", "LEAP / GTF:\ncompact, higher\noff-take AGBs"),
          ("2022", "AM accessory\ngearbox case\n(M88)"),
          ("2026", "Hybrid-electric\npower-extraction\nground tests")]
    fig, ax = plt.subplots(figsize=(7.2, 2.4))
    n = len(ev)
    ax.axhline(0, color=NAVY, lw=2)
    for k, (yr, lab) in enumerate(ev):
        s = 1 if k % 2 == 0 else -1
        ax.plot([k, k], [0, 0.45 * s], color=GREY, lw=0.8)
        ax.plot(k, 0, "o", color=ORANGE if k < 5 else BLUE, ms=5, zorder=3)
        ax.text(k, 0.5 * s, f"{yr}\n{lab}" if s > 0 else f"{lab}\n{yr}", ha="center",
                va="bottom" if s > 0 else "top", fontsize=5.9, color=NAVY)
    ax.set_xlim(-0.7, n - 0.3); ax.set_ylim(-1.55, 1.55); ax.axis("off")
    save(fig, "fig02_timeline")


# ------------------------------------------------------------ Fig 3 generation capacity
def fig_power():
    ac = ["B727\n3 x 40", "B777\n2 x 120\n+ APU 120", "A380\n4 x 150\n+ APU 2 x 120",
          "B787\n4 x 250\n+ APU 2 x 225"]
    eng = [120, 240, 600, 1000]
    apu = [0, 120, 240, 450]
    fig, ax = plt.subplots(figsize=(3.45, 2.6))
    x = np.arange(4)
    ax.bar(x, eng, color=BLUE, width=0.6, label="Engine-driven (via AGB)")
    ax.bar(x, apu, bottom=eng, color=GREY, width=0.6, label="APU-driven", hatch="///", edgecolor="white")
    for k in range(4):
        ax.text(k, eng[k] + apu[k] + 25, f"{eng[k] + apu[k]}", ha="center", fontsize=7, color=NAVY)
    ax.set_xticks(x); ax.set_xticklabels(ac, fontsize=5.8)
    ax.set_ylabel("Installed generation, kVA"); ax.set_ylim(0, 1650)
    ax.legend(frameon=False, loc="upper left"); ax.grid(axis="x", visible=False)
    save(fig, "fig03_power")


# ------------------------------------------------------------ Fig 4 arrangements
def fig_arrangements():
    fig, axs = plt.subplots(2, 2, figsize=(7.2, 5.0))
    for ax in axs.flat:
        ax.set_xlim(0, 10); ax.set_ylim(0, 6); ax.axis("off"); ax.set_aspect("equal")

    def engine(ax, x, y, w, h, label="Engine", fan=False):
        ax.add_patch(Rectangle((x, y), w, h, fc=LIGHT, ec=NAVY, lw=1))
        if fan:
            ax.add_patch(Rectangle((x - 0.5, y - 0.7), 0.5, h + 1.4, fc=SKY, ec=NAVY, lw=1))
            ax.text(x - 0.25, y + h + 0.85, "fan case", fontsize=5.8, ha="center", color=NAVY)
        ax.text(x + w / 2, y + h / 2, label, ha="center", va="center", fontsize=6.5, color=NAVY)

    # (a) fan-case mounted AGB
    ax = axs[0, 0]; ax.set_title("(a) Turbofan: AGB on fan case", fontsize=8, color=NAVY)
    engine(ax, 3.0, 2.6, 5.5, 1.4, "Core (HP spool)", fan=True)
    ax.plot([4.0, 4.0], [2.6, 2.1], color=ORANGE, lw=2.5); ax.text(4.15, 2.25, "IGB", fontsize=6, color=NAVY)
    ax.plot([4.0, 2.75], [2.1, 1.0], color=ORANGE, lw=2.5)
    ax.text(3.45, 1.35, "radial / transfer\nshafts", fontsize=5.6, color=NAVY)
    ax.add_patch(FancyBboxPatch((0.4, 0.35), 3.0, 0.65, boxstyle="round,pad=0.02", fc=ORANGE, ec=NAVY))
    ax.text(1.9, 0.67, "curved AGB + TGB", fontsize=6.3, ha="center", va="center", color="white", weight="bold")
    for k in range(4):
        ax.add_patch(Rectangle((0.6 + k * 0.7, 0.0), 0.45, 0.35, fc=SKY, ec=NAVY, lw=0.7))
    ax.text(5.2, 0.6, "accessories hang below\nthe nacelle; easy access", fontsize=5.8, color=GREY)
    # (b) core mounted
    ax = axs[0, 1]; ax.set_title("(b) Low-bypass / turboshaft: core-mounted AGB", fontsize=8, color=NAVY)
    engine(ax, 1.0, 2.8, 8.0, 1.4, "Engine (HP spool)")
    ax.plot([3.5, 3.5], [2.8, 2.0], color=ORANGE, lw=2.5)
    ax.add_patch(FancyBboxPatch((2.2, 1.1), 5.0, 0.9, boxstyle="round,pad=0.02", fc=ORANGE, ec=NAVY))
    ax.text(4.7, 1.55, "engine gearbox under core", fontsize=6.3, ha="center", va="center", color="white", weight="bold")
    for k in range(5):
        ax.add_patch(Rectangle((2.4 + k * 0.95, 0.6), 0.55, 0.5, fc=SKY, ec=NAVY, lw=0.7))
    ax.text(1.0, 0.1, "compact, hot environment, accessories on engine", fontsize=5.8, color=GREY)
    # (c) twin AMAD
    ax = axs[1, 0]; ax.set_title("(c) Twin-engine fighter: AMAD per engine", fontsize=8, color=NAVY)
    for y in (3.8, 1.2):
        engine(ax, 4.2, y, 5.3, 1.0, "Engine")
        ax.plot([4.6, 4.6], [y + 1.0 if y < 3 else y, y + 1.3 if y < 3 else y - 0.3], color=ORANGE, lw=0)
    for y, yo in ((3.8, 3.15), (1.2, 2.45)):
        ax.plot([4.5, 2.6], [y + (0 if y > 3 else 1.0), yo + 0.25], color=ORANGE, lw=2.5)
    ax.add_patch(FancyBboxPatch((0.6, 2.95), 2.0, 0.7, boxstyle="round,pad=0.02", fc=ORANGE, ec=NAVY))
    ax.text(1.6, 3.3, "AMAD L", fontsize=6.3, ha="center", va="center", color="white", weight="bold")
    ax.add_patch(FancyBboxPatch((0.6, 2.25), 2.0, 0.7, boxstyle="round,pad=0.02", fc=BLUE, ec=NAVY))
    ax.text(1.6, 2.6, "AMAD R", fontsize=6.3, ha="center", va="center", color="white", weight="bold")
    ax.text(3.0, 4.95, "PTO shafts with\nflexible couplings", fontsize=5.8, color=NAVY)
    ax.add_patch(Rectangle((0.6, 0.6), 2.0, 0.6, fc=LIGHT, ec=NAVY))
    ax.text(1.6, 0.9, "APU / JFS", fontsize=6.2, ha="center", va="center", color=NAVY)
    ax.plot([1.6, 1.6], [1.2, 2.25], color=GREY, lw=1, ls="--")
    ax.text(4.2, 0.4, "engine change without disturbing accessories", fontsize=5.8, color=GREY)
    # (d) single engine: engine gearbox + airframe gearbox
    ax = axs[1, 1]; ax.set_title("(d) Single-engine fighter: engine GB + airframe GB", fontsize=8, color=NAVY)
    engine(ax, 3.4, 3.3, 6.0, 1.3, "Engine")
    ax.add_patch(FancyBboxPatch((4.0, 2.4), 2.6, 0.7, boxstyle="round,pad=0.02", fc=SKY, ec=NAVY))
    ax.text(5.3, 2.75, "engine gearbox", fontsize=6.2, ha="center", va="center", color=NAVY)
    ax.text(6.8, 2.6, "fuel, lube, PMA", fontsize=5.8, color=GREY)
    ax.plot([4.0, 2.7], [3.3, 1.4], color=ORANGE, lw=2.5)
    ax.text(3.0, 2.7, "PTO\nshaft", fontsize=5.8, color=NAVY)
    ax.add_patch(FancyBboxPatch((0.2, 0.7), 3.0, 0.75, boxstyle="round,pad=0.02", fc=ORANGE, ec=NAVY))
    ax.text(1.7, 1.07, "airframe gearbox", fontsize=6.3, ha="center", va="center", color="white", weight="bold")
    ax.text(3.5, 0.6, "generator, hydraulic pumps,\nstarter / start power unit", fontsize=5.8, color=GREY)
    fig.tight_layout()
    save(fig, "fig04_arrangements")


# ------------------------------------------------------------ Fig 5 gear train schematic
def fig_train():
    fig, ax = plt.subplots(figsize=(7.2, 3.6))
    ax.axis("off"); ax.set_aspect("equal")
    sc = 0.02
    r = {k: z * sc for k, z in dict(inp=37, st=29, fu=75, ge=49, hy=99).items()}
    P = {"inp": (0.0, 0.0)}
    P["ge"] = (r["inp"] + r["ge"], 0.0)
    P["hy"] = (P["ge"][0] + r["ge"] + r["hy"], 0.0)
    a = np.radians(130); P["st"] = ((r["inp"] + r["st"]) * np.cos(a), (r["inp"] + r["st"]) * np.sin(a))
    a = np.radians(235); P["fu"] = ((r["inp"] + r["fu"]) * np.cos(a), (r["inp"] + r["fu"]) * np.sin(a))
    lab = {"inp": "Input (PTO)\nZ = 37, 16 000 rpm", "st": "Starter pad\nZ = 29, 20 414 rpm",
           "fu": "Fuel pump pad\nZ = 75, 7 893 rpm", "ge": "Generator pad\nZ = 49, 12 082 rpm",
           "hy": "Hydraulic + lube pump pads\nZ = 99, 5 980 rpm"}
    LBL = {"inp": (1.6, 1.25), "st": (-2.6, 1.1), "fu": (-3.4, -2.6), "ge": (2.2, -1.9), "hy": (5.4, -2.4)}
    off = {"inp": (0, 0), "st": (-1.05, 0.25), "fu": (-1.95, -0.2), "ge": (0, 0), "hy": (0, 0)}
    for k in P:
        x, y = P[k]
        ax.add_patch(Circle((x, y), r[k], fc=ORANGE if k == "inp" else SKY, ec=NAVY, lw=1.0))
        ax.plot(x, y, "o", color=NAVY, ms=2.5)
        tx, ty = LBL[k]
        ax.annotate(lab[k], (x, y), xytext=(tx, ty), fontsize=6.2, color=NAVY, ha="center", va="center",
                    arrowprops=dict(arrowstyle="-", color=GREY, lw=0.6))
    ax.set_xlim(-4.4, P["hy"][0] + r["hy"] + 0.3); ax.set_ylim(-3.4, 2.6)
    ax.text(-4.3, 2.4, "Simple chain: every mesh runs at the same mesh frequency, f = 37 x 16 000 / 60 = 9 867 Hz",
            fontsize=6.8, color=NAVY)
    save(fig, "fig05_train")


# ------------------------------------------------------------ Fig 6 Campbell
def fig_campbell():
    n = np.linspace(0, 18000, 200)
    fig, ax = plt.subplots(figsize=(3.45, 2.7))
    ax.plot(n / 1000, 37 * n / 60 / 1000, color=BLUE, lw=1.6, label="Mesh (37 x input)")
    ax.plot(n / 1000, 2 * 37 * n / 60 / 1000, color=BLUE, lw=1.2, ls="--", label="2 x mesh")
    ax.plot(n / 1000, n / 60 / 1000 * 1.3255, color=GREY, lw=1, ls=":", label="Starter shaft 1x")
    for f, t in [(2.1, "case mode A"), (6.5, "gear web mode"), (11.0, "case mode B")]:
        ax.axhline(f, color=ORANGE, lw=1, ls="-.")
        ax.text(0.3, f + 0.25, t, fontsize=6, color=ORANGE)
    ax.axvspan(0.62 * 16, 1.05 * 16, color=SKY, alpha=0.18, lw=0)
    ax.text(0.62 * 16 + 0.2, 21.5, "operating range\n(idle to max)", fontsize=6, color=NAVY, va="top")
    ax.plot([6.5 / (37 / 60)], [6.5], "o", color=ORANGE, ms=5, mec=NAVY)
    ax.annotate("crossing at 10 540 rpm\n(inside range)", (6.5 / (37 / 60), 6.5), xytext=(3.0, 8.0),
                fontsize=6, color=NAVY, arrowprops=dict(arrowstyle="-", color=NAVY, lw=0.6))
    ax.set_xlabel("Input shaft speed, x1000 rpm"); ax.set_ylabel("Frequency, kHz")
    ax.set_xlim(0, 18); ax.set_ylim(0, 22); ax.legend(frameon=False, loc="upper left", fontsize=6.2)
    save(fig, "fig06_campbell")


# ------------------------------------------------------------ Fig 7 PTO shaft critical speed
def fig_pto():
    def crit(D, d, L, E, rho):
        I = np.pi / 64 * (D ** 4 - d ** 4); A = np.pi / 4 * (D ** 2 - d ** 2)
        return (np.pi ** 2 / L ** 2) * np.sqrt(E * I / (rho * A)) * 60 / (2 * np.pi)
    L = np.linspace(0.4, 1.6, 100)
    fig, ax = plt.subplots(figsize=(3.45, 2.6))
    ax.plot(L, crit(0.05, 0.046, L, 205e9, 7850) / 1000, color=BLUE, lw=1.6, label="Steel tube 50 x 2 mm")
    ax.plot(L, crit(0.05, 0.046, L, 114e9, 4430) / 1000, color=GREY, lw=1.4, ls="--", label="Titanium tube 50 x 2 mm")
    ax.plot(L, crit(0.06, 0.054, L, 130e9, 1600) / 1000, color=ORANGE, lw=1.6, ls="-.", label="CFRP tube 60 x 3 mm")
    ax.axhline(16, color=NAVY, lw=0.8); ax.text(1.55, 16.6, "max shaft speed 16 000 rpm", fontsize=6, ha="right", color=NAVY)
    ax.axhline(16 * 1.25, color=NAVY, lw=0.8, ls=":"); ax.text(1.55, 20.7, "+25 % margin", fontsize=6, ha="right", color=NAVY)
    ax.set_xlabel("Bearing span L, m"); ax.set_ylabel("1st critical speed, x1000 rpm")
    ax.set_yscale("log"); ax.set_ylim(2, 150); ax.legend(frameon=False, fontsize=6.3, loc="upper right")
    save(fig, "fig07_pto")


# ------------------------------------------------------------ Fig 8 DN
def fig_dn():
    items = [("Input bearing, 30 mm\n@ 16 000 rpm", 30 * 16000), ("Starter shaft, 25 mm\n@ 20 414 rpm", 25 * 20414),
             ("Generator pad, 35 mm\n@ 12 082 rpm", 35 * 12082), ("Hydraulic pad, 45 mm\n@ 5 980 rpm", 45 * 5980),
             ("HP spool main bearing\n(typical, for scale)", 2.2e6)]
    fig, ax = plt.subplots(figsize=(3.45, 2.6))
    for k, (t, dn) in enumerate(items):
        ax.barh(k, dn / 1e6, color=GREY if "typical" in t else BLUE, height=0.55)
        ax.text(dn / 1e6 + 0.04, k, f"{dn / 1e6:.2f} M", va="center", fontsize=6.4, color=NAVY)
    ax.axvline(0.35, color=ORANGE, ls="--", lw=1); ax.text(0.37, 4.45, "grease\n(typ.)", fontsize=6, color=ORANGE)
    ax.axvline(1.0, color=ORANGE, ls="-.", lw=1); ax.text(1.02, 4.45, "oil jet,\nAISI 52100", fontsize=6, color=ORANGE)
    ax.set_yticks(range(len(items))); ax.set_yticklabels([i[0] for i in items], fontsize=6.2)
    ax.set_xlabel("DN = bore (mm) x speed (rpm), millions"); ax.set_xlim(0, 2.6)
    ax.grid(axis="y", visible=False)
    save(fig, "fig08_dn")


# ------------------------------------------------------------ Fig 9 oil system
def fig_oil():
    fig, ax = plt.subplots(figsize=(7.2, 2.9))
    ax.set_xlim(0, 12.2); ax.set_ylim(0, 5.4); ax.axis("off")
    box(ax, 0.2, 1.7, 1.6, 1.2, "Sump /\ntank\n(deaerator)", fs=7)
    box(ax, 2.4, 1.9, 1.4, 0.8, "Pressure\npump", fs=7, fc=SKY)
    box(ax, 4.3, 1.9, 1.4, 0.8, "Filter +\nbypass, ΔP", fs=7)
    box(ax, 6.2, 1.9, 1.6, 0.8, "Oil cooler\n(fuel / air)", fs=7, fc=SKY)
    box(ax, 8.2, 1.9, 1.85, 0.8, "Oil jets to\nmeshes, bearings", fs=6.0, fc=ORANGE, tc="white", bold=True)
    box(ax, 10.3, 1.7, 1.5, 1.2, "Gearbox\ncavities", fs=7)
    for x1, x2 in ((1.8, 2.4), (3.8, 4.3), (5.7, 6.2), (7.8, 8.3), (10.05, 10.3)):
        arrow(ax, x1, 2.3, x2, 2.3)
    ax.plot([11.05, 11.05, 1.0, 1.0], [1.7, 0.6, 0.6, 1.7], color=GREY, lw=1.2, ls="--")
    arrow(ax, 1.0, 0.95, 1.0, 1.7, c=GREY, ls="--")
    box(ax, 4.9, 0.25, 3.0, 0.7, "Scavenge pumps + chip\ndetectors / debris sensor", fs=6.6, fc="white")
    ax.plot([11.05, 11.05], [2.9, 3.9], color=GREY, lw=1.0)
    box(ax, 9.9, 3.9, 2.0, 0.65, "Breather / air-oil\nseparator to vent", fs=6.4, fc="white")
    for x, t in ((3.0, "pressure, temperature\nsensors"), (5.3, "low-pressure warning,\nfilter ΔP switch")):
        ax.text(x, 3.15, t, ha="center", fontsize=5.6, color=GREY)
    ax.text(0.2, 5.05, "Own-oil AMAD (shown) or shared engine oil; must keep feeding jets in all "
            "attitudes and in negative g.", fontsize=6.8, color=NAVY)
    save(fig, "fig09_oil")


# ------------------------------------------------------------ Fig 10 start torque
def fig_start():
    s = np.linspace(0, 0.6, 200)  # fraction of max HP speed
    drag = 18 + 90 * (s / 0.6) ** 2
    comb = np.where(s > 0.2, drag - 320 * np.clip(s - 0.2, 0, None) ** 1.3, drag)
    ats = 160 * (1 - s / 0.62)
    el = np.minimum(110, 110 * 0.18 / np.maximum(s, 1e-3))
    fig, ax = plt.subplots(figsize=(3.45, 2.6))
    ax.plot(s * 100, ats, color=BLUE, lw=1.6, label="Air turbine starter")
    ax.plot(s * 100, el, color=ORANGE, lw=1.6, ls="--", label="Electric starter-generator")
    ax.plot(s * 100, comb, color=NAVY, lw=1.4, ls="-.", label="Engine resisting torque (net)")
    ax.axvline(20, color=GREY, lw=0.7, ls=":"); ax.text(20.5, 150, "light-off", fontsize=6, color=GREY)
    ax.axvline(50, color=GREY, lw=0.7, ls=":"); ax.text(50.5, 150, "cut-out /\nself-sustain", fontsize=6, color=GREY, va="top")
    ax.set_xlabel("HP spool speed, % of max"); ax.set_ylabel("Torque at starter pad, N m (illustrative)")
    ax.set_ylim(-30, 170); ax.axhline(0, color="#444", lw=0.6); ax.legend(frameon=False, fontsize=6.2, loc="upper right",
                                                                       bbox_to_anchor=(1.0, 0.82))
    save(fig, "fig10_start")


# ------------------------------------------------------------ Fig 11 generator frequency
def fig_freq():
    pct = np.linspace(45, 100, 100)
    n_gen = 24000 * pct / 100  # 4-pole VFG at 24 000 rpm max -> 800 Hz
    f_vf = 4 * n_gen / 120
    fig, ax = plt.subplots(figsize=(3.45, 2.5))
    ax.plot(pct, f_vf, color=BLUE, lw=1.6, label="VF generator on AGB (4-pole)")
    ax.plot(pct, np.full_like(pct, 400), color=ORANGE, lw=1.6, ls="--", label="IDG / CSD output (400 Hz)")
    ax.axhspan(360, 800, color=SKY, alpha=0.15, lw=0); ax.text(51, 770, "typical VF band 360-800 Hz", fontsize=6, color=NAVY)
    ax.set_xlabel("HP spool speed, % of max"); ax.set_ylabel("Electrical frequency, Hz")
    ax.set_ylim(300, 900); ax.legend(frameon=False, fontsize=6.3, loc="lower right")
    save(fig, "fig11_freq")


# ------------------------------------------------------------ Fig 12 debris trend
def fig_debris():
    rng = np.random.default_rng(3)
    h = np.arange(0, 1200, 10)
    rate = np.where(h < 800, 0.6, 0.6 + 0.02 * (h - 800))
    counts = np.cumsum(rng.poisson(rate))
    fig, ax = plt.subplots(figsize=(3.45, 2.5))
    ax.plot(h, counts, color=BLUE, lw=1.6, label="Cumulative ferrous particles > 250 µm")
    ax.plot(h[:-5], np.convolve(np.diff(counts, prepend=0), np.ones(6) / 6, "same")[:-5] * 10, color=ORANGE,
            lw=1.2, ls="--", label="Rate per 100 h (moving avg.)")
    ax.axhline(120, color=NAVY, lw=0.8, ls=":"); ax.text(420, 125, "caution limit", fontsize=6, color=NAVY)
    ax.axhline(200, color=NAVY, lw=0.8, ls="-."); ax.text(420, 205, "removal limit", fontsize=6, color=NAVY)
    ax.axvline(800, color=GREY, lw=0.7, ls=":"); ax.text(805, 15, "spall\ninitiates", fontsize=6, color=GREY)
    ax.set_xlabel("Operating hours"); ax.set_ylabel("Count"); ax.legend(frameon=False, fontsize=6.2, loc="upper left")
    save(fig, "fig12_debris")


# ------------------------------------------------------------ Fig 13 attitude envelope
def fig_attitude():
    fig, ax = plt.subplots(figsize=(3.45, 2.8))
    ax.add_patch(Rectangle((-45, -30), 90, 60, fc=SKY, ec=BLUE, alpha=0.35, lw=1.2))
    ax.add_patch(Rectangle((-90, -60), 180, 120, fc="none", ec=ORANGE, lw=1.4, ls="--"))
    ax.add_patch(Rectangle((-180, -90), 360, 180, fc="none", ec=GREY, lw=1.0, ls=":"))
    ax.text(0, 0, "continuous", ha="center", va="center", fontsize=6.8, color=NAVY)
    ax.text(0, 45, "transient (s to tens of s)", ha="center", fontsize=6.5, color=ORANGE)
    ax.text(0, 75, "momentary / inverted, negative g (s)", ha="center", fontsize=6.2, color=GREY)
    ax.set_xlim(-190, 190); ax.set_ylim(-100, 100)
    ax.set_xlabel("Roll angle, deg"); ax.set_ylabel("Pitch angle, deg")
    ax.set_title("Illustrative attitude test envelope (not from any specification)", fontsize=6.8)
    save(fig, "fig13_attitude")


# ------------------------------------------------------------ Fig 14 F-35 PTMS cooling
def fig_ptms():
    lab = ["Fielded\n(2024)", "P40 upgrade\n(target 2029-30)", "Demonstrated\npath"]
    val = [32, 40, 80]
    fig, ax = plt.subplots(figsize=(3.45, 2.3))
    ax.bar(range(3), val, color=[GREY, BLUE, ORANGE], width=0.55)
    for k, v in enumerate(val):
        ax.text(k, v + 2, f"{v} kW", ha="center", fontsize=7, color=NAVY)
    ax.axhspan(62, 80, color=SKY, alpha=0.2, lw=0); ax.text(-0.35, 70, "JPO post-Block 4 need\n62-80 kW", fontsize=6, color=NAVY)
    ax.set_xticks(range(3)); ax.set_xticklabels(lab, fontsize=6.5); ax.set_ylabel("Cooling capacity, kW")
    ax.set_ylim(0, 95); ax.grid(axis="x", visible=False)
    save(fig, "fig14_ptms")


# ------------------------------------------------------------ Fig 15 torsional Campbell
def fig_torsion():
    n = np.linspace(0, 17000, 200)
    fig, ax = plt.subplots(figsize=(3.45, 2.7))
    lines = [(1, "1x input", BLUE, "-"), (2, "2x input", BLUE, "--"),
             (37 / 49, "1x generator", GREY, "-."), (2 * 37 / 99, "2x hydraulic pump", ORANGE, ":")]
    for k, lab, c, ls in lines:
        ax.plot(n / 1000, k * n / 60, color=c, ls=ls, lw=1.5, label=lab)
    for f, lab in [(69, "mode 1: generator on quill"), (135, "mode 2: hydraulic pump on quill"),
                   (439, "mode 3: input gear vs PTO shaft")]:
        ax.axhline(f, color=NAVY, lw=0.8)
        ax.text(0.2, f + 8, lab, fontsize=5.8, color=NAVY)
    ax.axvspan(0.62 * 16, 1.05 * 16, color=SKY, alpha=0.18, lw=0)
    ax.set_xlabel("Input shaft speed, x1000 rpm"); ax.set_ylabel("Frequency, Hz")
    ax.set_xlim(0, 17); ax.set_ylim(0, 600); ax.legend(frameon=False, fontsize=6, loc="lower center",
                                                     bbox_to_anchor=(0.5, 1.0), ncol=2)
    save(fig, "fig15_torsion")


# ------------------------------------------------------------ Fig 16 test rig
def fig_rig():
    fig, ax = plt.subplots(figsize=(7.2, 3.0))
    ax.set_xlim(0, 12.4); ax.set_ylim(0, 5.2); ax.axis("off")
    box(ax, 0.1, 2.0, 1.5, 1.0, "Drive motor\n+ VFD", fc=NAVY, tc="white", bold=True)
    box(ax, 2.0, 2.15, 1.3, 0.7, "Torque /\nspeed meter", fs=6.6)
    box(ax, 3.7, 2.15, 1.5, 0.7, "PTO shaft +\ncouplings", fs=6.6, fc=SKY)
    ax.add_patch(Rectangle((5.6, 1.3), 2.6, 2.4, fc="#F7F7F7", ec=GREY, lw=1, ls="--"))
    ax.text(6.9, 3.85, "tilting table (pitch / roll)", ha="center", fontsize=6.2, color=GREY)
    box(ax, 5.9, 1.7, 2.0, 1.6, "Gearbox\nunder test", fc=ORANGE, tc="white", bold=True, fs=8)
    for k, (t, y) in enumerate([("Generator load\n(dyno or real + load bank)", 4.0),
                                ("Hydraulic pad\n(pump + load valve)", 2.85),
                                ("Fuel / other pads\n(dynos)", 1.7), ("Starter pad\n(motoring / clutch)", 0.55)]):
        box(ax, 9.0, y, 3.2, 0.8, t, fs=6.0)
        arrow(ax, 7.9, 2.5, 9.0, y + 0.4)
    for x1, x2 in ((1.6, 2.0), (3.3, 3.7), (5.2, 5.9)):
        arrow(ax, x1, 2.5, x2, 2.5)
    box(ax, 2.0, 0.3, 3.0, 0.8, "Oil console: supply, scavenge,\ncooling, debris sensor", fs=6.2)
    ax.plot([5.0, 6.4], [0.7, 1.7], color=GREY, lw=1, ls="--")
    box(ax, 0.1, 4.0, 4.6, 0.85, "DAQ: torque, speed, temperatures, pressures, flows,\nvibration (tens of kS/s), debris counts, attitude", fs=6.2, fc="white")
    ax.plot([2.4, 6.9], [4.0, 3.3], color=GREY, lw=1, ls=":")
    save(fig, "fig16_rig")


# ------------------------------------------------------------ Fig 17 development V
def fig_vee():
    fig, ax = plt.subplots(figsize=(7.2, 2.9))
    ax.set_xlim(0, 12); ax.set_ylim(0, 5); ax.axis("off")
    left = ["Aircraft / engine power\nand thermal requirements", "Gearbox specification:\npads, spectra, envelope",
            "Architecture and\ngear-train layout", "Detail design: gears,\nbearings, oil, case"]
    right = ["Aircraft / engine\nflight test", "Gearbox qualification:\nendurance, attitude, LoL",
             "Sub-system tests:\noil system, shafts, rigs", "Component tests:\ngears, bearings, splines"]
    for k, t in enumerate(left):
        box(ax, 0.1 + k * 1.05, 4.0 - k * 1.0, 2.6, 0.8, t, fs=6.0, fc=SKY if k < 2 else LIGHT)
    for k, t in enumerate(right):
        box(ax, 9.3 - k * 1.05, 4.0 - k * 1.0, 2.6, 0.8, t, fs=6.0, fc=ORANGE if k < 2 else LIGHT,
            tc="white" if k < 2 else NAVY)
    box(ax, 4.6, 0.1, 2.8, 0.8, "Manufacture, inspection,\nacceptance test", fs=6.4, fc=NAVY, tc="white")
    for k in range(4):
        ax.plot([2.7 + k * 1.05, 9.3 - k * 1.05], [4.4 - k * 1.0, 4.4 - k * 1.0], color=GREY, lw=0.7, ls=":")
    ax.text(6.0, 4.55, "verification links", ha="center", fontsize=6.2, color=GREY)
    save(fig, "fig17_vee")


# ------------------------------------------------------------ Fig 18 CSD trim
def fig_csd():
    n_in = np.linspace(4200, 9200, 100)       # pad speed range
    k = 12000 / 6600                          # straight-through at 6 600 rpm
    trim = 12000 - k * n_in                   # generator speed contribution needed from hydraulic unit
    fig, ax = plt.subplots(figsize=(3.45, 2.5))
    ax.plot(n_in, trim, color=BLUE, lw=1.6)
    ax.axhline(0, color="#444", lw=0.7)
    ax.axvline(6600, color=GREY, lw=0.7, ls=":")
    ax.fill_between(n_in, trim, 0, where=trim > 0, color=ORANGE, alpha=0.25, lw=0)
    ax.fill_between(n_in, trim, 0, where=trim < 0, color=SKY, alpha=0.35, lw=0)
    ax.text(4400, 1800, "overdrive: hydraulic unit\nadds speed", fontsize=6.2, color=NAVY)
    ax.text(7000, -3600, "underdrive: hydraulic\nunit subtracts speed", fontsize=6.2, color=NAVY)
    ax.text(6650, 3700, "straight-through\n(6 600 rpm)", fontsize=6, color=GREY)
    ax.set_xlabel("CSD input (pad) speed, rpm"); ax.set_ylabel("Trim speed at generator, rpm")
    save(fig, "fig18_csd")


# ------------------------------------------------------------ Fig 19 public AGB data
def fig_public():
    d = [("LEAP-1A", 20500, 310, 310), ("LEAP-1B", 22000, 310, 450), ("Pearl 15", 22362, 115, 115),
         ("TP400", 18000, 190, 190)]
    fig, ax = plt.subplots(figsize=(3.45, 2.5))
    for name, n, lo, hi in d:
        if hi > lo:
            ax.plot([n / 1000, n / 1000], [lo, hi], color=BLUE, lw=3, solid_capstyle="round")
        ax.plot(n / 1000, hi, "o", color=ORANGE if name.startswith("LEAP") else BLUE, ms=6, mec=NAVY)
        ax.annotate(name, (n / 1000, hi), xytext=(6, 2), textcoords="offset points", fontsize=6.5, color=NAVY)
    ax.set_xlabel("Input shaft speed, x1000 rpm"); ax.set_ylabel("Transmitted power, kW")
    ax.set_xlim(17, 23.5); ax.set_ylim(0, 520)
    save(fig, "fig19_public")


if __name__ == "__main__":
    for f in (fig_sps, fig_timeline, fig_power, fig_arrangements, fig_train, fig_campbell, fig_pto,
              fig_dn, fig_oil, fig_start, fig_freq, fig_debris, fig_attitude, fig_ptms,
              fig_torsion, fig_rig, fig_vee, fig_csd, fig_public):
        f()
    print("ok")
