"""
TOOL:    make_figures.py
FAMILY:  technical-papers / fixed-wing-aircraft-in-rotorcraft-age
VERSION: 1.0.1
DATE:    2026-12-08
CHAT:    Technical paper on the relevance of fixed-wing aircraft in the age of rotorcraft
CHANGES: 1.0.1 - fig03 legend moved and point labels offset so they do not overlap
         1.0.0 - seven figures (fleet mix, power and equivalent L/D vs speed, rotor speed limit,
                 altitude, mission map, eVTOL energy) as PDF for LaTeX and PNG for the site;
                 blue/orange/grey palette with thick lines and markers (no red-green pairs)
"""
__version__ = "1.0.1"

import math
from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.ticker

OUT = Path(__file__).resolve().parent / "fig"
OUT.mkdir(exist_ok=True)
BLUE, ORANGE, GREY, NAVY, SKY = "#1d4e89", "#e08a00", "#6b6b6b", "#0a1f4e", "#7fb0ea"
plt.rcParams.update({"font.family": "DejaVu Serif", "font.size": 9, "axes.titlesize": 9.5,
                     "axes.grid": True, "grid.alpha": .3, "lines.linewidth": 2.2,
                     "axes.spines.top": False, "axes.spines.right": False})
g, RHO0 = 9.81, 1.225


def save(fig, name):
    fig.tight_layout()
    fig.savefig(OUT / f"{name}.pdf")
    fig.savefig(OUT / f"{name}.png", dpi=200)
    plt.close(fig)


def isa_sigma(h):
    return (1 - 2.25577e-5 * h) ** 4.2559


# ---- models shared with the worked examples (Section III) ----
HELI = dict(m=11000, D=21.3, tip=215.0, sol=0.09, cd0=0.011, f=2.5, k=1.15, eta=0.85)
FW = dict(m=23000, S=59.0, b=25.8, e=0.8, cd0=0.028, eta=0.82)


def p_heli(V, sigma=1.0, h=HELI):
    W = h["m"] * g; rho = RHO0 * sigma; A = math.pi * h["D"] ** 2 / 4
    vh = math.sqrt(W / (2 * rho * A)); vi = vh
    for _ in range(300):
        vi = vh ** 2 / math.sqrt(V ** 2 + vi ** 2)
    mu = V / h["tip"]
    p0 = rho * A * h["tip"] ** 3 * h["sol"] * h["cd0"] / 8 * (1 + 4.65 * mu ** 2)
    return (h["k"] * W * vi + p0 + 0.5 * rho * V ** 3 * h["f"]) / h["eta"]


def p_fw(V, sigma=1.0, a=FW):
    W = a["m"] * g; rho = RHO0 * sigma; q = .5 * rho * V * V
    AR = a["b"] ** 2 / a["S"]; CL = W / (q * a["S"])
    return q * a["S"] * (a["cd0"] + CL ** 2 / (math.pi * AR * a["e"])) * V / a["eta"]


# Fig 1 - fleet mix
fig, ax = plt.subplots(1, 2, figsize=(7.2, 2.8), gridspec_kw={"width_ratios": [1, 1.7]})
ax[0].bar(["Airplanes", "Helicopters"], [266463, 15124], color=[BLUE, ORANGE], width=.6)
for i, v in enumerate([266463, 15124]):
    ax[0].text(i, v + 5000, f"{v:,}", ha="center", fontsize=8.5)
ax[0].set_title("(a) US register, crewed aircraft")
ax[0].set_ylabel("Aircraft (thousands)"); ax[0].set_ylim(0, 300000)
ax[0].yaxis.set_major_formatter(matplotlib.ticker.FuncFormatter(lambda v, _: f"{v/1000:.0f}"))
roles = ["Helicopters &\ntiltrotors", "Combat", "Trainers", "Transports", "Special\nmission", "Tankers"]
vals = [5567, 2718, 2610, 917, 611, 610]
cols = [ORANGE] + [BLUE] * 5
ax[1].barh(roles[::-1], vals[::-1], color=cols[::-1])
for y, v in enumerate(vals[::-1]):
    ax[1].text(v + 80, y, f"{v:,}", va="center", fontsize=8.5)
ax[1].set_title("(b) US military fleet by role (World Air Forces 2026)")
ax[1].set_xlim(0, 6800); ax[1].set_xlabel("Aircraft")
save(fig, "fig01_fleet")

# Fig 2 - specific power vs speed
V = np.linspace(1, 100, 200)
ph = np.array([p_heli(v) for v in V]) / 1e3 / (HELI["m"] / 1e3)
Vf = np.linspace(55, 160, 200)
pf0 = np.array([p_fw(v) for v in Vf]) / 1e3 / (FW["m"] / 1e3)
pf6 = np.array([p_fw(v, isa_sigma(6000)) for v in Vf]) / 1e3 / (FW["m"] / 1e3)
fig, ax = plt.subplots(figsize=(3.5, 2.8))
ax.plot(V * 3.6, ph, color=ORANGE, label="11 t helicopter, sea level")
ax.plot(Vf * 3.6, pf0, color=BLUE, label="23 t turboprop, sea level")
ax.plot(Vf * 3.6, pf6, color=BLUE, ls="--", label="23 t turboprop, 6 000 m")
ax.set_xlabel("True airspeed (km/h)"); ax.set_ylabel("Shaft power per tonne (kW/t)")
ax.set_ylim(0, 260); ax.legend(fontsize=7.5, loc="upper left")
save(fig, "fig02_power")

# Fig 3 - equivalent L/D vs speed
fig, ax = plt.subplots(figsize=(3.5, 2.9))
Vh = np.linspace(15, 95, 100)
ax.plot(Vh * 3.6, [HELI["m"] * g * v / p_heli(v) for v in Vh], color=ORANGE, label="Helicopter model")
Vt = np.linspace(80, 160, 100)
ax.plot(Vt * 3.6, [FW["m"] * g * v / p_fw(v, isa_sigma(6000)) for v in Vt], color=BLUE, label="Turboprop model, 6 000 m")
pts = [("Glider", 95, 40, "s"), ("Light piston", 260, 9, "o"), ("Jet airliner", 850, 17, "^"),
       ("Tiltrotor", 450, 7, "D"), ("Compound", 400, 5.5, "v"), ("Multirotor", 80, 2.5, "X")]
for n, v, l, mk in pts:
    ax.plot(v, l, mk, color=NAVY if n not in ("Tiltrotor", "Compound", "Multirotor") else GREY, ms=7, ls="none")
    off = {"Compound": (-8, -12), "Tiltrotor": (6, 4), "Light piston": (-62, 4), "Multirotor": (6, 3)}.get(n, (6, 3))
    ax.annotate(n, (v, l), textcoords="offset points", xytext=off, fontsize=7.5)
ax.set_xscale("log"); ax.set_xlim(50, 1500); ax.set_ylim(0, 45)
ax.set_xlabel("Cruise speed (km/h, log scale)"); ax.set_ylabel("Equivalent L/D = WV/P")
ax.legend(fontsize=7.5, loc="center right")
save(fig, "fig03_lde")

# Fig 4 - rotor speed limit
Vk = np.linspace(0, 500, 200)
v = Vk / 3.6
fig, ax = plt.subplots(figsize=(3.5, 2.8))
ax.plot(Vk, (HELI["tip"] + v) / 340.3, color=BLUE, label="Advancing tip Mach (ΩR = 215 m/s)")
ax.plot(Vk, v / HELI["tip"], color=ORANGE, ls="--", label="Advance ratio μ")
ax.axhline(0.92, color=GREY, lw=1.2, ls=":"); ax.text(10, 0.94, "Drag-divergence region", fontsize=7.5, color=GREY)
ax.axhline(0.5, color=GREY, lw=1.2, ls=":"); ax.text(10, 0.52, "μ ≈ 0.5: practical limit", fontsize=7.5, color=GREY)
for lab, s, yy, ha, dx in [("Lynx record\n401 km/h", 400.87, 0.10, "right", -6), ("X3\ncompound\n472 km/h", 472, 0.22, "right", -6)]:
    ax.axvline(s, color=NAVY, lw=1, ls="-.")
for lab, s, yy in [("Lynx record 401 km/h", 400.87, 0.06), ("X3 compound 472 km/h", 472, 0.16)]:
    ax.text(s - 6, yy, lab, fontsize=7, ha="right", color=NAVY, bbox=dict(fc="white", ec="none", pad=1))
ax.set_xlabel("Forward speed (km/h)"); ax.set_ylabel("Mach number / advance ratio")
ax.set_ylim(0, 1.35); ax.legend(fontsize=7.2, loc="upper left")
save(fig, "fig04_tip")

# Fig 5 - altitude: hover power required vs turboshaft power available
H = np.linspace(0, 8000, 100)
req = []
for hgt in H:
    s = isa_sigma(hgt)
    req.append(p_heli(0.5, s) / p_heli(0.5, 1.0))
avail = [1.35 * isa_sigma(hgt) ** 0.85 for hgt in H]
cru = [p_fw(130 * math.sqrt(1 / isa_sigma(hgt)) ** 0 * 130 / 130, isa_sigma(hgt)) for hgt in H]
fig, ax = plt.subplots(figsize=(3.5, 2.8))
ax.plot(H / 1000, req, color=ORANGE, label="Hover power required")
ax.plot(H / 1000, avail, color=BLUE, ls="--", label="Power available (35 % margin at SL)")
cross = H[np.argmin(np.abs(np.array(req) - np.array(avail)))]
ax.axvline(cross / 1000, color=GREY, ls=":", lw=1.2)
ax.text(cross / 1000 + .1, 1.55, f"OGE hover ceiling\n≈ {cross/1000:.1f} km", fontsize=7.5)
ax.set_xlabel("ISA pressure altitude (km)"); ax.set_ylabel("Power / sea-level hover power")
ax.set_ylim(0.4, 1.9); ax.legend(fontsize=7.5, loc="lower left")
save(fig, "fig05_altitude")

# Fig 6 - mission map
fig, ax = plt.subplots(figsize=(7.2, 3.0))
ax.set_xscale("log"); ax.set_xlim(10, 10000); ax.set_ylim(0, 100)
ax.fill_between([10, 300], 50, 100, color=ORANGE, alpha=.28)
ax.fill_between([150, 1500], 25, 100, color=SKY, alpha=.35, hatch="//", edgecolor=GREY, lw=0)
ax.fill_between([10, 10000], 0, 25, color=BLUE, alpha=.22)
ax.fill_between([1500, 10000], 25, 100, color=BLUE, alpha=.22)
ax.text(18, 80, "ROTORCRAFT\nhover, winch, sling,\nunprepared sites, ships", fontsize=8.5, weight="bold", color="#7a4a00")
ax.text(320, 33, "TILTROTOR /\nCOMPOUND\n(contested)", fontsize=8, weight="bold", color=NAVY)
ax.text(40, 8, "FIXED WING — runway available or vertical access not needed", fontsize=8.5, weight="bold", color=NAVY)
ax.text(1700, 55, "FIXED WING\n+ rotorcraft for\nthe last 50–150 km\n(hub and spoke)", fontsize=8.5, weight="bold", color=NAVY)
ax.set_xlabel("Mission radius or stage length (km, log scale)")
ax.set_ylabel("Share of mission needing\nvertical access or hover (%)")
ax.grid(False)
save(fig, "fig06_mission")

# Fig 7 - eVTOL energy for a 50 km trip
labels = ["Wingless\nmultirotor\nL/De ≈ 3.5", "Lift+cruise\nwith wing\nL/De ≈ 9.6", "Electric\nSTOL wing\nL/De ≈ 12"]
hover = [23.0, 23.0, 0.0]
cruise = [207.0, 75.3, 60.2]
climb = [0, 0, 8.0]
fig, ax = plt.subplots(figsize=(3.5, 2.7))
x = np.arange(3)
ax.bar(x, hover, color=ORANGE, label="Hover (3 min)")
ax.bar(x, cruise, bottom=hover, color=BLUE, label="Cruise (30 min)")
ax.bar(x, climb, bottom=np.array(hover) + np.array(cruise), color=GREY, label="Take-off & climb")
for i in range(3):
    tot = hover[i] + cruise[i] + climb[i]
    ax.text(i, tot + 4, f"{tot:.0f} kWh", ha="center", fontsize=8)
ax.set_xticks(x); ax.set_xticklabels(labels, fontsize=7.5)
ax.set_ylabel("Battery energy (kWh)"); ax.set_ylim(0, 260); ax.legend(fontsize=7.5)
save(fig, "fig07_evtol")
print("figures written to", OUT)
