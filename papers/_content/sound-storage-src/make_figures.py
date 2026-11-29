"""
TOOL:    make_figures.py
FAMILY:  technical-papers / sound-music-storage-future
VERSION: 1.0.1
DATE:    2026-11-29
CHAT:    Technical paper - what is sound, historical storage of sound and music, trends and future
CHANGES: 1.0.1 - Fig. 1 label moved clear of the bars; Fig. 5 shows stereo formats only; 1.0.0 - six figures (plucked string, overtone ratios, storage timeline, format quality, MB per hour, AI uploads); colour-blind-safe palette
"""
__version__ = "1.0.1"
import json, numpy as np, matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

BLUE, ORANGE, BLACK, SKY, GREY, YEL = "#0072B2", "#E69F00", "#222222", "#56B4E9", "#888888", "#F0E442"
plt.rcParams.update({"font.family": "serif", "font.serif": ["TeX Gyre Termes", "Liberation Serif", "DejaVu Serif"],
    "font.size": 9, "axes.labelsize": 9, "legend.fontsize": 7.5, "xtick.labelsize": 8, "ytick.labelsize": 8,
    "axes.linewidth": 0.7, "savefig.dpi": 300, "savefig.bbox": "tight"})
R = json.load(open("calc_results.json"))
OUT = "fig/"

# Fig 1: plucked string, pluck at L/5 -> waveform and spectrum
f0, fs = 196.0, 48000
t = np.arange(0, 0.03, 1/fs)
N = np.arange(1, 21)
a = np.abs(np.sin(N*np.pi/5))/N**2
a /= a.max()
y = sum(an*np.sin(2*np.pi*n*f0*t)*np.exp(-n*2.0*t*10) for n, an in zip(N, a))
fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(3.5, 3.4))
ax1.plot(t*1000, y/np.abs(y).max(), color=BLUE, lw=1.1)
ax1.set_xlabel("Time (ms)"); ax1.set_ylabel("Pressure (norm.)")
ax1.set_xlim(0, 30); ax1.grid(lw=0.3, color="#cccccc")
ax2.vlines(N*f0, 0, 20*np.log10(np.maximum(a, 1e-4)) + 60, color=BLACK, lw=1.4)
ax2.plot(N*f0, 20*np.log10(np.maximum(a, 1e-4)) + 60, "o", color=ORANGE, ms=3.5)
for n in (5, 10, 15, 20):
    ax2.annotate("", xy=(n*f0, 4), xytext=(n*f0, 16), arrowprops=dict(arrowstyle="->", lw=0.7, color=BLUE))
ax2.text(2300, 48, "arrows: missing 5th, 10th,\n15th, 20th (pluck at L/5)", fontsize=7, color=BLUE)
ax2.set_xlabel("Frequency (Hz)"); ax2.set_ylabel("Level (dB rel.)")
ax2.set_ylim(0, 65); ax2.set_xlim(0, 21*f0); ax2.grid(lw=0.3, color="#cccccc")
fig.tight_layout(); fig.savefig(OUT + "fig1_plucked_string.png"); plt.close(fig)

# Fig 2: overtone ratios of vibrators
rows = [("Ideal string /\nopen pipe", [1, 2, 3, 4, 5, 6, 7, 8], BLUE),
        ("Closed pipe\n(clarinet-like)", [1, 3, 5, 7], SKY),
        ("Tabla / mridangam\n(loaded head, Raman)", [1, 2, 3, 4, 5], ORANGE),
        ("Circular membrane\n(ideal drum)", [1, 1.594, 2.136, 2.296, 2.653, 2.918, 3.156, 3.501, 3.600, 3.652, 4.060, 4.154], BLACK),
        ("Free bar\n(xylophone, unturned)", [1, 2.756, 5.404], GREY)]
fig, ax = plt.subplots(figsize=(3.5, 2.7))
for i, (lab, r, col) in enumerate(rows):
    yv = len(rows) - 1 - i
    ax.vlines(r, yv - 0.32, yv + 0.32, color=col, lw=2.0)
ax.set_yticks(range(len(rows))); ax.set_yticklabels([r[0] for r in rows][::-1], fontsize=7)
ax.set_xlim(0.5, 8.5); ax.set_xlabel("Mode frequency / fundamental")
ax.set_xticks(range(1, 9)); ax.grid(axis="x", lw=0.3, color="#cccccc")
fig.tight_layout(); fig.savefig(OUT + "fig2_overtones.png"); plt.close(fig)

# Fig 3: timeline of storage media (approx. years of mainstream use)
media = [("Notation (staff)", 1025, 2026, GREY), ("Pinned cylinder / music box", 850, 1930, GREY),
         ("Piano roll", 1896, 1935, GREY), ("Phonautograph (no playback)", 1857, 1870, SKY),
         ("Cylinder", 1877, 1929, SKY), ("Shellac 78 r/min disc", 1895, 1960, SKY),
         ("Optical film sound", 1927, 2026, SKY), ("Wire / steel tape", 1898, 1955, BLUE),
         ("Reel-to-reel tape", 1935, 1995, BLUE), ("Vinyl LP / 45", 1948, 2026, ORANGE),
         ("Compact cassette", 1963, 2026, BLUE), ("CD", 1982, 2026, BLACK), ("DAT / MiniDisc", 1987, 2013, BLACK),
         ("MP3 / downloads", 1995, 2026, BLACK), ("Streaming", 2008, 2026, ORANGE)]
fig, ax = plt.subplots(figsize=(3.5, 3.6))
for i, (lab, a0, a1, col) in enumerate(media):
    yv = len(media) - 1 - i
    ax.barh(yv, a1 - a0, left=a0, color=col, height=0.62, edgecolor="none")
ax.set_yticks(range(len(media))); ax.set_yticklabels([m[0] for m in media][::-1], fontsize=7)
ax.set_xlim(1840, 2030); ax.set_xlabel("Year (bars start 1840 where use began earlier)")
ax.grid(axis="x", lw=0.3, color="#cccccc")
fig.tight_layout(); fig.savefig(OUT + "fig3_timeline.png"); plt.close(fig)

# Fig 4: dynamic range and bandwidth (indicative)
fmts = [("Acoustic 78 / cylinder", 35, 3.5), ("Electrical 78", 45, 7), ("AM radio", 50, 5),
        ("Cassette (no NR)", 57, 14), ("Cassette + Dolby B", 66, 14), ("FM stereo", 65, 15),
        ("Vinyl LP", 68, 20), ("Studio tape 38 cm/s", 72, 22), ("Studio tape + Dolby SR", 88, 22),
        ("CD 16-bit", 96, 20), ("24-bit PCM (converter)", 120, 45)]
fig, (a1, a2) = plt.subplots(1, 2, figsize=(3.5, 3.0), sharey=True)
yy = np.arange(len(fmts))[::-1]
a1.barh(yy, [f[1] for f in fmts], color=BLUE, height=0.65)
a2.barh(yy, [f[2] for f in fmts], color=ORANGE, height=0.65)
a1.set_yticks(yy); a1.set_yticklabels([f[0] for f in fmts], fontsize=6.8)
a1.set_xlabel("Dynamic range (dB)"); a2.set_xlabel("Upper freq. (kHz)")
a1.axvline(R["snr16"], color=BLACK, lw=0.6, ls="--")
for a in (a1, a2): a.grid(axis="x", lw=0.3, color="#cccccc")
fig.tight_layout(); fig.savefig(OUT + "fig4_quality.png"); plt.close(fig)

# Fig 5: MB per hour of stereo music
mb = R["MB_per_hour"]
order = sorted([kv for kv in mb.items() if "Atmos" not in kv[0]], key=lambda kv: kv[1])
fig, ax = plt.subplots(figsize=(3.5, 2.9))
cols = [ORANGE if "Neural" in k or "LC3" in k else (BLACK if "PCM" in k else BLUE) for k, _ in order]
ax.barh(range(len(order)), [v for _, v in order], color=cols, height=0.65)
for i, (_, v) in enumerate(order):
    ax.text(v*1.15, i, f"{v:,.0f}" if v >= 10 else f"{v:.1f}", va="center", fontsize=6.5)
ax.set_xscale("log"); ax.set_xlim(0.3, 3e4)
ax.set_yticks(range(len(order))); ax.set_yticklabels([k for k, _ in order], fontsize=6.6)
ax.set_xlabel("Megabytes per hour of stereo audio (log)")
ax.grid(axis="x", which="major", lw=0.3, color="#cccccc")
fig.tight_layout(); fig.savefig(OUT + "fig5_mb_per_hour.png"); plt.close(fig)

# Fig 6: Deezer AI uploads (company statements)
pts = [("Jan 25", 10, 10), ("Apr 25", 20, 18), ("Sep 25", 30, 28), ("Nov 25", 50, 34),
       ("Jan 26", 60, 39), ("Apr 26", 75, 44), ("Jun 26", 90, 50)]
x = np.arange(len(pts))
fig, ax = plt.subplots(figsize=(3.5, 2.3))
ax.bar(x, [p[1] for p in pts], color=BLUE, width=0.6, label="AI tracks per day ('000)")
ax.set_ylabel("AI tracks per day ('000)"); ax.set_xticks(x); ax.set_xticklabels([p[0] for p in pts], fontsize=7)
ax2 = ax.twinx()
ax2.plot(x, [p[2] for p in pts], "o-", color=ORANGE, lw=1.6, ms=4, label="Share of daily uploads (%)")
ax2.set_ylabel("Share of uploads (%)"); ax2.set_ylim(0, 60); ax.set_ylim(0, 100)
h1, l1 = ax.get_legend_handles_labels(); h2, l2 = ax2.get_legend_handles_labels()
ax.legend(h1 + h2, l1 + l2, frameon=False, loc="upper left", fontsize=7)
ax.grid(axis="y", lw=0.3, color="#cccccc")
fig.tight_layout(); fig.savefig(OUT + "fig6_ai_uploads.png"); plt.close(fig)
print("figures done")
