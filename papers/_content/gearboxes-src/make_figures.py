"""
TOOL:    make_figures.py
FAMILY:  technical-papers / gearboxes-history-applications-future
VERSION: 1.0.2
DATE:    2026-11-29
CHAT:    Technical paper on gearboxes - history, applications, trends, future
CHANGES: 1.0.0 - first release: seven figures (PNG for HTML, PDF for LaTeX),
         deutan-safe blue/orange/grey palette
         1.0.1 - timeline ordinal layout; label overlaps fixed in Figs 2, 6, 7
         1.0.2 - market chart mean shown as legend entry
"""
__version__ = "1.0.2"

import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Circle, FancyBboxPatch
from pathlib import Path

OUT = Path(__file__).parent / "fig"
OUT.mkdir(exist_ok=True)

# Deutan-safe palette: blue / orange / navy / grey / sky (no red-green pairs)
BLUE, ORANGE, NAVY, GREY, SKY, GOLD = "#1F5FA8", "#E08A00", "#0A1F4E", "#7A7A7A", "#6CB4E4", "#C9A227"

plt.rcParams.update({
    "font.family": "DejaVu Sans", "font.size": 8.5, "axes.titlesize": 9,
    "axes.labelsize": 8.5, "legend.fontsize": 7.5, "xtick.labelsize": 7.5,
    "ytick.labelsize": 7.5, "axes.spines.top": False, "axes.spines.right": False,
    "axes.edgecolor": "#444444", "axes.grid": True, "grid.color": "#DDDDDD",
    "grid.linewidth": 0.6, "savefig.dpi": 220,
})


def save(fig, name):
    fig.savefig(OUT / f"{name}.png", bbox_inches="tight")
    fig.savefig(OUT / f"{name}.pdf", bbox_inches="tight")
    plt.close(fig)


# ---------------------------------------------------------------- Fig 1 timeline
def fig_timeline():
    events = [
        (-150, "Antikythera\nmechanism", 1), (-25, "Vitruvius:\ngeared mill", -1),
        (235, "South-pointing\nchariot (Ma Jun)", 1), (1088, "Su Song's\nclock tower", -1),
        (1206, "al-Jazari:\nsegmental gears", 1), (1364, "de Dondi\nastrarium", -1),
        (1754, "Euler:\ninvolute profile", 1), (1781, "Watt's sun-and-\nplanet gear", -1),
        (1856, "Schiele:\ngear hobbing", 1), (1892, "Lewis bending\nequation", -1),
        (1908, "Ford Model T\nplanetary", 1), (1940, "Hydra-Matic\nautomatic", -1),
        (1957, "Strain-wave\n(harmonic) drive", 1), (1996, "ISO 6336\nrating std.", -1),
        (2016, "Geared turbofan\nin service", 1), (2019, "2-speed EV\n(Taycan)", -1),
    ]
    fig, ax = plt.subplots(figsize=(7.2, 2.5))
    n = len(events)
    ax.axhline(0, color=NAVY, lw=2)
    for k, (yr, lab, side) in enumerate(events):
        x = k
        h = 0.45 if (k // 2) % 2 == 0 else 0.45
        ax.plot([x, x], [0, h * side], color=GREY, lw=0.8)
        ax.plot(x, 0, "o", color=ORANGE if yr < 1700 else BLUE, ms=5, zorder=3)
        yrs = f"{-yr} BCE" if yr < 0 else (f"{yr} CE" if yr < 1000 else str(yr))
        txt = f"{yrs}\n{lab}" if side > 0 else f"{lab}\n{yrs}"
        ax.text(x, (h + 0.05) * side, txt, ha="center", va="bottom" if side > 0 else "top",
                fontsize=6.0, color=NAVY)
    ax.plot([], [], "o", color=ORANGE, label="Ancient & medieval")
    ax.plot([], [], "o", color=BLUE, label="Industrial & modern")
    ax.legend(loc="lower center", bbox_to_anchor=(0.72, -0.08), ncol=2, frameon=False, fontsize=6.5)
    ax.text(-0.6, -1.45, "(ordinal spacing - not to time scale)", ha="left", fontsize=5.8, color=GREY)
    ax.set_ylim(-1.5, 1.5); ax.set_xlim(-0.8, n - 0.2)
    ax.axis("off")
    save(fig, "fig1_timeline")


# ---------------------------------------------------------------- Fig 2 speed map
def fig_speed_map():
    # (name, source rpm, load rpm) - indicative operating points
    pts = [
        ("Wind turbine (high-speed)", 1500, 12), ("Wind turbine (medium-speed)", 450, 10),
        ("Helicopter main rotor", 6000, 300), ("Geared turbofan (fan)", 9500, 3200),
        ("Turboprop", 13000, 1050), ("EV reducer", 16000, 1500),
        ("Ship (diesel/turbine)", 3600, 120), ("Cement / ball mill", 1000, 16),
        ("Belt conveyor", 1480, 60), ("Robot joint (harmonic)", 3000, 30),
        ("Film extruder screw", 1500, 90), ("Car, ICE in 1st gear", 3000, 680),
        ("Gas-turbine generator", 7000, 3000),
    ]
    OFFS = {"Geared turbofan (fan)": (-5, 3), "Gas-turbine generator": (-5, -7),
            "Helicopter main rotor": (-5, 2), "Turboprop": (4, -6), "EV reducer": (-5, 3),
            "Wind turbine (high-speed)": (4, -5), "Wind turbine (medium-speed)": (3, -9),
            "Car, ICE in 1st gear": (-5, 2)}
    fig, ax = plt.subplots(figsize=(3.45, 3.1))
    for r, ls in [(1, "-"), (10, "--"), (100, ":")]:
        x = np.logspace(2, 4.6, 50)
        ax.plot(x, x / r, ls, color=GREY, lw=0.8)
        ax.text(x[-1] * 0.55, x[-1] * 0.55 / r * 1.25, f"i = {r}", fontsize=6.2, color=GREY, ha="right", clip_on=True)
    for k, (n, s, l) in enumerate(pts):
        c = BLUE if s / l >= 10 else ORANGE
        ax.plot(s, l, "o", color=c, ms=4.5, mec="white", mew=0.5, zorder=3)
        off = OFFS.get(n, (4, -1))
        ax.annotate(n, (s, l), xytext=off, textcoords="offset points", fontsize=5.6, color=NAVY,
                    ha="right" if off[0] < 0 else "left")
    ax.set_xscale("log"); ax.set_yscale("log")
    ax.set_xlim(100, 40000); ax.set_ylim(5, 8000)
    ax.set_xlabel("Prime-mover (input) speed, rpm")
    ax.set_ylabel("Driven-load (output) speed, rpm")
    ax.plot([], [], "o", color=BLUE, label="ratio ≥ 10"); ax.plot([], [], "o", color=ORANGE, label="ratio < 10")
    ax.legend(loc="upper left", frameon=False)
    save(fig, "fig2_speed_map")


# ---------------------------------------------------------------- Fig 3 planetary schematic
def fig_planetary():
    fig, ax = plt.subplots(figsize=(3.3, 3.3))
    ax.set_aspect("equal"); ax.axis("off")
    Rr, Rs = 3.0, 1.0
    Rp = (Rr - Rs) / 2
    ax.add_patch(Circle((0, 0), Rr + 0.35, fc="#E8EEF6", ec=NAVY, lw=1.2))
    ax.add_patch(Circle((0, 0), Rr, fc="white", ec=NAVY, lw=1.0))
    ax.add_patch(Circle((0, 0), Rs, fc=ORANGE, ec=NAVY, lw=1.0, alpha=0.9))
    for k in range(3):
        a = np.pi / 2 + k * 2 * np.pi / 3
        cx, cy = (Rs + Rp) * np.cos(a), (Rs + Rp) * np.sin(a)
        ax.add_patch(Circle((cx, cy), Rp * 0.97, fc=SKY, ec=NAVY, lw=1.0))
        ax.plot([0, cx], [0, cy], color=NAVY, lw=3, alpha=0.55, solid_capstyle="round")
        ax.plot(cx, cy, "o", color=NAVY, ms=3)
    ax.text(0, 0, "Sun\n$Z_s$", ha="center", va="center", fontsize=8, color="white", weight="bold")
    a = np.pi / 2
    ax.text((Rs + Rp) * np.cos(a), (Rs + Rp) * np.sin(a) + 0.35, "Planet $Z_p$", ha="center", fontsize=7.5, color=NAVY)
    ax.text(0, -(Rr + 0.18), "Ring $Z_r$ (fixed)", ha="center", va="center", fontsize=7.5, color=NAVY)
    ax.text(1.05, -0.35, "Carrier", fontsize=7.5, color=NAVY)
    ax.text(0, -4.05, r"$i_{s\to c} = 1 + Z_r/Z_s$   (ring fixed)", ha="center", fontsize=8.5, color=NAVY)
    ax.set_xlim(-3.6, 3.6); ax.set_ylim(-4.4, 3.6)
    save(fig, "fig3_planetary")


# ---------------------------------------------------------------- Fig 4 efficiency ranges
def fig_efficiency():
    data = [  # (type, typical single-stage ratio range text, eff low, eff high) - indicative
        ("Spur / helical stage", "1–8", 97.5, 99.5),
        ("Planetary stage", "3–12", 97.0, 99.0),
        ("Spiral bevel / hypoid", "1–6 / 2–10", 90.0, 99.0),
        ("Cycloidal (single stage)", "6–119", 85.0, 93.0),
        ("Strain-wave (harmonic)", "30–320", 65.0, 90.0),
        ("Worm (single start, steel/bronze)", "5–100", 50.0, 90.0),
    ]
    fig, ax = plt.subplots(figsize=(3.45, 2.5))
    for k, (n, r, lo, hi) in enumerate(data[::-1]):
        ax.barh(k, hi - lo, left=lo, height=0.55, color=BLUE if lo > 95 else ORANGE, alpha=0.9)
        ax.text(lo - 0.8, k, f"i ≈ {r}", va="center", ha="right", fontsize=6.2, color=NAVY)
    ax.set_yticks(range(len(data))); ax.set_yticklabels([d[0] for d in data[::-1]], fontsize=7)
    ax.set_xlim(35, 100); ax.set_xlabel("Typical mechanical efficiency at rated load, %")
    ax.grid(axis="y", visible=False)
    save(fig, "fig4_efficiency")


# ---------------------------------------------------------------- Fig 5 wind drivetrain mass
def fig_wind():
    labels = ["Direct drive\n(10 MW)", "Medium-speed\ngeared (10 MW)"]
    mass = [(350, 400), (200, 250)]
    ndfeb = [(1.5, 2.0), (0.5, 0.8)]
    fig, axs = plt.subplots(1, 2, figsize=(3.45, 2.2))
    for ax, d, t, c in [(axs[0], mass, "Generator / drivetrain mass, t", BLUE),
                        (axs[1], ndfeb, "NdFeB magnet mass, t", ORANGE)]:
        mids = [np.mean(v) for v in d]; err = [(v[1] - v[0]) / 2 for v in d]
        ax.bar([0, 1], mids, yerr=err, color=[c, GREY], capsize=4, width=0.6)
        ax.set_xticks([0, 1]); ax.set_xticklabels(labels, fontsize=6.3)
        ax.set_title(t, fontsize=7.5); ax.grid(axis="x", visible=False)
    fig.tight_layout()
    save(fig, "fig5_wind")


# ---------------------------------------------------------------- Fig 6 EV ratio
def fig_ev_ratio():
    r = 0.34  # m, dynamic tyre radius (assumed)
    n = np.linspace(10000, 32000, 100)
    fig, ax = plt.subplots(figsize=(3.45, 2.5))
    for v, c, ls in [(160, GREY, ":"), (200, BLUE, "-"), (250, ORANGE, "--")]:
        nw = v / 3.6 / (2 * np.pi * r) * 60
        ax.plot(n / 1000, n / nw, ls, color=c, lw=1.6, label=f"$v_{{max}}$ = {v} km/h")
    for name, nm in [("Typical 2015", 12000), ("Xiaomi V8s", 27200), ("ZF HRD target", 30000)]:
        ax.axvline(nm / 1000, color=NAVY, lw=0.6, alpha=0.5)
        ax.text(nm / 1000 + 0.2, 21.5, name, rotation=90, fontsize=5.8, color=NAVY, va="top")
    ax.set_xlabel("Maximum motor speed, ×1000 rpm")
    ax.set_ylabel("Required overall reduction ratio")
    ax.set_ylim(5, 22); ax.legend(frameon=False, loc="lower right")
    save(fig, "fig6_ev_ratio")


# ---------------------------------------------------------------- Fig 7 market estimates
def fig_market():
    src = ["Coherent MI", "Emergen", "Fortune BI", "IMARC", "TBRC"]
    val = [30.56, 32.00, 32.09, 32.44, 33.06]
    fig, ax = plt.subplots(figsize=(3.45, 2.1))
    ax.bar(src, val, color=[BLUE, BLUE, BLUE, BLUE, BLUE], width=0.6)
    for k, v in enumerate(val):
        ax.text(k, v + 0.4, f"{v:.1f}", ha="center", fontsize=6.8, color=NAVY)
    ax.axhline(np.mean(val), color=ORANGE, ls="--", lw=1.2, label=f"Mean of estimates: {np.mean(val):.1f}")
    ax.legend(loc="lower center", bbox_to_anchor=(0.5, 1.0), frameon=False, fontsize=6.8)
    ax.set_ylim(0, 38); ax.set_ylabel("2025 size, USD billion")
    ax.tick_params(axis="x", labelsize=6.5); ax.grid(axis="x", visible=False)
    save(fig, "fig7_market")


# ---------------------------------------------------------------- Fig 8 mesh spectrum
def fig_spectrum():
    fm = 23 * 6000 / 60       # 2300 Hz
    fr = 6000 / 60            # 100 Hz shaft
    f = np.linspace(0, 7500, 6000)
    def peak(f0, a, w=12):
        return a * np.exp(-0.5 * ((f - f0) / w) ** 2)
    healthy = 0.02 + peak(fm, 1.0) + peak(2 * fm, 0.45) + peak(3 * fm, 0.18)
    faulty = healthy.copy() + peak(fm, 0.15)
    for h, a in [(1, 1.0), (2, 0.45), (3, 0.18)]:
        for k in range(1, 4):
            faulty += peak(h * fm + k * fr, 0.30 * a / k) + peak(h * fm - k * fr, 0.30 * a / k)
    fig, axs = plt.subplots(2, 1, figsize=(3.45, 2.8), sharex=True)
    axs[0].plot(f, healthy, color=BLUE, lw=0.9); axs[0].set_title("Healthy mesh", fontsize=7.5)
    axs[1].plot(f, faulty, color=ORANGE, lw=0.9); axs[1].set_title("Local tooth damage on pinion: sidebands at $f_m \\pm k f_r$", fontsize=7.5)
    for ax in axs:
        ax.set_ylabel("Amplitude (norm.)", fontsize=7); ax.set_ylim(0, 1.45)
        for h in (1, 2, 3):
            ax.text(h * fm, 1.25, f"{h}×$f_m$", ha="center", fontsize=6.3, color=NAVY)
    axs[1].set_xlabel("Frequency, Hz")
    fig.tight_layout()
    save(fig, "fig8_spectrum")


if __name__ == "__main__":
    for fn in (fig_timeline, fig_speed_map, fig_planetary, fig_efficiency, fig_wind,
               fig_ev_ratio, fig_market, fig_spectrum):
        fn()
    print("figures written to", OUT)
