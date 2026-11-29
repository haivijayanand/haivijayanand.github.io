"""
TOOL:    make_figures.py
FAMILY:  technical-papers / computer-storage-evolution-cost
VERSION: 1.0.1
DATE:    2026-11-29
CHAT:    Technical paper - evolution of computer storage, cost per GB, AI-driven SSD price surge
CHANGES: 1.0.1 - fixed overlapping annotations, legend and tick labels; 1.0.0 first build
"""
__version__ = "1.0.1"

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.ticker import LogLocator

# Okabe-Ito based palette: blue / orange / black / sky blue / vermillion-free (no red-green pairs)
BLUE, ORANGE, BLACK, SKY, GREY = "#0072B2", "#E69F00", "#222222", "#56B4E9", "#888888"
plt.rcParams.update({
    "font.family": "serif", "font.serif": ["TeX Gyre Termes", "Liberation Serif", "DejaVu Serif"],
    "font.size": 9, "axes.titlesize": 9, "axes.labelsize": 9, "legend.fontsize": 8,
    "xtick.labelsize": 8, "ytick.labelsize": 8, "axes.linewidth": 0.7,
    "savefig.dpi": 300, "savefig.bbox": "tight",
})
OUT = "fig/"

# ---------------- Fig 1: $/GB 1956-2026 (nominal US$) ----------------
hdd = [(1956, 9.2e6), (1980, 1.93e5), (1985, 7.1e4), (1990, 9.0e3), (1995, 8.5e2),
       (2000, 1.0e1), (2005, 7.5e-1), (2009, 0.11), (2012, 6.0e-2), (2015, 3.0e-2), (2017, 2.8e-2),
       (2022, 1.4e-2), (2025, 1.3e-2), (2026.6, 2.8e-2)]
dram = [(1957, 4.11e11), (1960, 5.24e9), (1965, 2.64e9), (1970, 7.34e8), (1975, 4.99e7), (1980, 6.48e6),
        (1985, 3.0e5), (1990, 4.6e4), (1995, 3.06e4), (2000, 7.0e2), (2005, 1.16e2), (2010, 12.2),
        (2015, 3.7), (2020, 2.7), (2023, 1.28), (2024, 1.53), (2025, 1.50), (2026.2, 4.72)]
nand = [(2010, 2.5), (2012, 1.0), (2014, 0.55), (2016, 0.30), (2019, 0.12), (2021, 0.09),
        (2023, 0.045), (2025, 0.055), (2026.6, 0.105)]

fig, ax = plt.subplots(figsize=(3.5, 2.6))
for data, lab, c, m, ls in [(dram, "DRAM", BLACK, "s", "-"), (hdd, "Hard disk", BLUE, "o", "-"),
                            (nand, "NAND flash SSD", ORANGE, "^", "--")]:
    x, y = zip(*data)
    ax.plot(x, y, ls, color=c, marker=m, ms=3.2, lw=1.2, label=lab)
ax.set_yscale("log")
ax.set_xlim(1953, 2029)
ax.set_ylim(1e-3, 1e12)
ax.yaxis.set_major_locator(LogLocator(base=10, numticks=8))
ax.set_xlabel("Year")
ax.set_ylabel("Price, US\\$ per GB (nominal, log)")
ax.grid(True, which="major", lw=0.3, color="#cccccc")
ax.legend(frameon=False, loc="upper right")
ax.annotate("2026 AI-driven\nreversal", xy=(2026.6, 0.105), xytext=(1976, 2.5e-3),
            fontsize=7, arrowprops=dict(arrowstyle="->", lw=0.6, color=BLACK))
ax.annotate("IBM 350 RAMAC\n(1956)", xy=(1956, 9.2e6), xytext=(1959, 2e3), fontsize=7,
            arrowprops=dict(arrowstyle="->", lw=0.6, color=BLUE))
fig.savefig(OUT + "fig1_cost_per_gb.png")
plt.close(fig)

# ---------------- Fig 2: maximum single-drive capacity ----------------
hdd_main = [(1956, 3.75e-3), (1962, 2.8e-2), (1973, 7.0e-2), (1980, 2.52)]
hdd_cap = [(1980, 5e-3), (1991, 1.0), (1997, 16.8), (2005, 500), (2007, 1000), (2013, 6000),
           (2016, 10000), (2019, 16000), (2023, 24000), (2024, 30000), (2026, 44000)]
ssd_cap = [(2008, 64), (2012, 1000), (2016, 15360), (2018, 30720), (2023, 61440), (2024, 122880),
           (2025, 245760), (2026, 256000)]
fig, ax = plt.subplots(figsize=(3.5, 2.4))
x, y = zip(*hdd_main)
ax.plot(x, y, ":", color=GREY, marker="D", ms=3.0, lw=1.0, label="Mainframe disk units")
x, y = zip(*hdd_cap)
ax.plot(x, y, "-", color=BLUE, marker="o", ms=3.2, lw=1.2, label="Largest commodity hard disk")
x, y = zip(*ssd_cap)
ax.plot(x, y, "--", color=ORANGE, marker="^", ms=3.5, lw=1.2, label="Largest SSD")
ax.set_yscale("log")
ax.set_xlabel("Year")
ax.set_ylabel("Capacity per drive, GB (log)")
ax.grid(True, which="major", lw=0.3, color="#cccccc")
ax.legend(frameon=False, loc="center left", bbox_to_anchor=(0.0, 0.55), fontsize=7)
ax.annotate("44 TB HAMR", xy=(2026, 44000), xytext=(2011, 6e0), fontsize=7,
            arrowprops=dict(arrowstyle="->", lw=0.6, color=BLUE))
ax.annotate("245.76 TB QLC", xy=(2025, 245760), xytext=(1975, 4e6), fontsize=7,
            arrowprops=dict(arrowstyle="->", lw=0.6, color=ORANGE))
ax.set_ylim(1e-3, 3e7)
fig.savefig(OUT + "fig2_capacity.png")
plt.close(fig)

# ---------------- Fig 3: before / after prices (US$) ----------------
items = [
    ("256 GB TLC SSD, contract\n(Q3-25 to Q3-26)", 33.30, 134.20),
    ("Samsung 870 Evo 1 TB SATA\n(Nov-25 to Jan-26)", 99.99, 149.99),
    ("Samsung 990 Pro 1 TB\n(Nov-25 to Jan-26)", 109.99, 199.99),
    ("WD SN700 1 TB\n(Nov-25 to Jan-26)", 129.99, 299.99),
    ("Samsung 990 Evo Plus 2 TB\n(12-month change, 2026)", 113.00, 363.49),
    ("WD Black SN850X 2 TB\n(2024 to Apr-26)", 173.00, 649.00),
]
fig, ax = plt.subplots(figsize=(3.5, 3.2))
import numpy as np
yy = np.arange(len(items))[::-1]
before = [i[1] for i in items]
after = [i[2] for i in items]
ax.barh(yy + 0.19, before, height=0.36, color=SKY, edgecolor=BLACK, lw=0.4, label="Before")
ax.barh(yy - 0.19, after, height=0.36, color=ORANGE, edgecolor=BLACK, lw=0.4, hatch="////", label="After")
for y_, b, a in zip(yy, before, after):
    ax.text(a + 8, y_ - 0.19, f"+{(a / b - 1) * 100:.0f}%", va="center", fontsize=7)
ax.set_yticks(yy)
ax.set_yticklabels([i[0] for i in items], fontsize=6.6)
ax.set_xlabel("Price, US\\$")
ax.set_xlim(0, 790)
ax.grid(True, axis="x", lw=0.3, color="#cccccc")
ax.legend(frameon=False, loc="upper right")
fig.savefig(OUT + "fig3_price_shock.png")
plt.close(fig)

# ---------------- Fig 4: data created vs storage installed ----------------
yrs = ["2018", "2020", "2025", "2026", "2030 (F)"]
created = [33, 64.2, 181, 274.4, 718.5]
fig, ax = plt.subplots(figsize=(3.5, 2.3))
xs = np.arange(len(yrs))
ax.bar(xs - 0.2, created, width=0.4, color=BLUE, edgecolor=BLACK, lw=0.4, label="Data created / replicated (ZB)")
inst_x = [3 + 0.2, 4 + 0.2]
ax.bar(inst_x, [13, 26], width=0.4, color=ORANGE, edgecolor=BLACK, lw=0.4, hatch="////",
       label="Installed storage capacity (ZB)")
for xv, v in zip(xs - 0.2, created):
    ax.text(xv, v + 12, f"{v:g}", ha="center", fontsize=7)
for xv, v in zip(inst_x, [13, 26]):
    ax.text(xv, v + 12, f"{v}", ha="center", fontsize=7)
ax.set_xticks(xs)
ax.set_xticklabels(yrs)
ax.set_ylabel("Zettabytes")
ax.set_ylim(0, 800)
ax.grid(True, axis="y", lw=0.3, color="#cccccc")
ax.legend(frameon=False, loc="upper left")
fig.savefig(OUT + "fig4_datasphere.png")
plt.close(fig)

# ---------------- Fig 5: worked 5-year cost of keeping 100 TB ----------------
labels = ["Tape\nLTO-9", "Nearline\nHDD", "NVMe SSD\n(2025)", "NVMe SSD\n(2026)", "Cloud\nobject"]
media = [1000 + 5000, 7000, 13750, 26250, 41700]
power = [0, 788, 657, 657, 0]
fig, ax = plt.subplots(figsize=(3.5, 2.4))
xs = np.arange(len(labels))
ax.bar(xs, media, color=[SKY, BLUE, SKY, ORANGE, GREY], edgecolor=BLACK, lw=0.4, label="Media / service")
ax.bar(xs, power, bottom=media, color="white", edgecolor=BLACK, lw=0.4, hatch="....", label="Electricity")
for xv, m, p in zip(xs, media, power):
    ax.text(xv, m + p + 800, f"\\${(m + p) / 1000:.1f}k", ha="center", fontsize=7)
ax.set_xticks(xs)
ax.set_xticklabels(labels, fontsize=7)
ax.set_ylabel("5-year cost, US\\$")
ax.set_ylim(0, 47000)
ax.grid(True, axis="y", lw=0.3, color="#cccccc")
ax.legend(frameon=False, loc="upper left")
fig.savefig(OUT + "fig5_tco.png")
plt.close(fig)
print("figures written")
