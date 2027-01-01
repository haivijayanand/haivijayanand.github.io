"""
TOOL    : fft_envelope_demo.py
FAMILY  : VIBRATION_ANALYSIS
VERSION : 1.1.0
DATE    : 2027-01-01
CHAT    : FFT and envelope analysis technical paper
CHANGES : 1.1.0 - adds the band comparison and draws Figs. 1 to 5 of the paper (--figs FOLDER)
          1.0.0 - first issue: simulated bearing signal, FFT and envelope spectrum

Run:  python fft_envelope_demo.py                  prints the tables
      python fft_envelope_demo.py --figs figures   also saves fig1.png ... fig5.png
Needs: numpy, scipy (and matplotlib for --figs)
"""
__version__ = "1.1.0"
import sys
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfiltfilt, hilbert

FS, T = 25600, 8.0                  # sampling rate (Hz), record length (s)
FR, NB, RATIO = 30.0, 9, 0.2074     # shaft speed (Hz), balls, (d/D)cos(phi)
BPFO = NB / 2 * FR * (1 - RATIO)
BPFI = NB / 2 * FR * (1 + RATIO)
BSF = FR / (2 * RATIO) * (1 - RATIO**2)
FTF = FR / 2 * (1 - RATIO)
F_RES, ZETA = 4200.0, 0.04          # structural resonance (Hz), damping ratio
BAND = (3000.0, 5400.0)             # demodulation band (Hz)
t = np.arange(int(FS * T)) / FS


def impacts(rate, amp, rng, slip=0.01, load_zone=False):
    """Ring-down at F_RES for every impact; slip = random spacing error."""
    gaps = (1 / rate) * (1 + slip * rng.standard_normal(int(T * rate) + 20))
    hits = np.cumsum(gaps)
    hits = hits[hits < T - 0.01]
    a = amp * np.ones_like(hits)
    if load_zone:                   # inner race turns through the load zone
        a = a * 0.5 * (1 + np.cos(2 * np.pi * FR * hits))
    x = np.zeros_like(t)
    w = 2 * np.pi * F_RES
    for h, ai in zip(hits, a):
        i = int(np.ceil(h * FS))
        tau = t[i:i + 400] - h
        x[i:i + 400] += ai * np.exp(-ZETA * w * tau) * np.sin(w * tau)
    return x


def machine(rng):
    """Shaft harmonics, gear mesh with sidebands and random noise (g)."""
    c = lambda f, a, p: a * np.cos(2 * np.pi * f * t + p)
    mesh = 23 * FR
    return (c(FR, 1.0, 0.3) + c(2 * FR, 0.4, 1.1) + c(3 * FR, 0.2, 2.0)
            + c(mesh, 0.6, 0.5) + c(mesh - FR, 0.15, 0.9)
            + c(mesh + FR, 0.15, 0.1) + c(2 * mesh, 0.25, 1.7)
            + 0.15 * rng.standard_normal(t.size))


def amp_spectrum(x):
    """Single-sided peak-amplitude spectrum, Hann window, mean removed."""
    w = np.hanning(x.size)
    X = np.fft.rfft((x - x.mean()) * w)
    return np.fft.rfftfreq(x.size, 1 / FS), 2 * np.abs(X) / w.sum()


def envelope(x, band=BAND):
    """Band-pass (zero phase), then magnitude of the analytic signal."""
    sos = butter(4, band, btype="bandpass", fs=FS, output="sos")
    return np.abs(hilbert(sosfiltfilt(sos, x)))


def line_db(f, A, f0, tol=0.01):
    """Peak within +/-tol of f0, in dB over the median of its surroundings."""
    near = np.abs(f - f0) <= tol * f0
    around = (np.abs(f - f0) <= 12) & ~near
    k = np.argmax(np.where(near, A, 0))
    return f[k], A[k], 20 * np.log10(A[k] / np.median(A[around]))


def band_sweep(x, width=1000):
    """BPFO line height (dB over floor) for a band moved up in frequency."""
    lows = np.arange(500, 11500, 1000)
    dB = [line_db(*amp_spectrum(envelope(x, (lo, lo + width))), BPFO)[2] for lo in lows]
    return lows + width // 2, np.array(dB)


def figures(cases, folder):
    """Figs. 1 to 5 of the paper."""
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    folder = Path(folder); folder.mkdir(parents=True, exist_ok=True)
    plt.rcParams.update({"font.size": 9, "axes.titlesize": 10, "axes.labelsize": 10, "axes.titlelocation": "left",
                         "xtick.labelsize": 8.5, "ytick.labelsize": 8.5, "legend.frameon": False,
                         "axes.spines.top": False, "axes.spines.right": False, "savefig.dpi": 300})
    BLUE, ORANGE, GREY, PALE = "#0072B2", "#D55E00", "#6B6B6B", "#8FBBD9"
    healthy, outer, inner = cases["healthy"], cases["outer race"], cases["inner race"]

    def save(fig, name):
        fig.savefig(folder / name, bbox_inches="tight"); plt.close(fig)

    def letters(axes, dx):
        for a, c in zip(axes, "abc"):
            a.text(dx, 1.03, c, transform=a.transAxes, fontsize=11, fontweight="bold")

    # Fig. 1: eight-sample example and leakage
    fig, ax = plt.subplots(1, 3, figsize=(7.1, 2.9), layout="constrained")
    wave = lambda u: 2 * np.cos(2 * np.pi * u / 8) + np.cos(4 * np.pi * u / 8)
    n, u = np.arange(8), np.linspace(0, 8, 400)
    ax[0].plot(u, wave(u), color=GREY, lw=1); ax[0].plot(n, wave(n), "o", color=BLUE, ms=6)
    ax[0].set(xlabel="Sample number n", ylabel="Amplitude", title="Eight samples", xticks=range(0, 9, 2))
    mag = np.abs(np.fft.fft(wave(n)))
    ax[1].vlines(n, 0, mag, color=BLUE, lw=2.5); ax[1].plot(n, mag, "o", color=BLUE, ms=6)
    ax[1].set(xlabel="Bin number k", ylabel="|X[k]|", title="Their DFT", xticks=range(8), ylim=(-.4, 9))
    m = np.arange(4096)
    for w, name, c, ls, mk in ((np.ones(4096), "No window", ORANGE, "--", "s"),
                               (np.hanning(4097)[:-1], "Hann window", BLUE, "-", "o")):
        X = 2 * np.abs(np.fft.rfft(w * np.cos(2 * np.pi * 100.5 * m / 4096))) / w.sum()
        ax[2].plot(np.arange(85, 117), 20 * np.log10(X[85:117]), ls, color=c, marker=mk, ms=3, lw=1.6, label=name)
    ax[2].set(xlabel="Bin number k", ylabel="Amplitude (dB)", title="Tone between two bins",
              ylim=(-100, 48), yticks=range(-100, 1, 20))
    ax[2].legend(loc="upper left"); letters(ax, -.2); save(fig, "fig1.png")

    # Fig. 2: raw waveform and spectrum
    fig, ax = plt.subplots(3, 1, figsize=(7.1, 6.3), layout="constrained")
    s = t < 0.1
    ax[0].plot(t[s] * 1e3, outer[s], color=BLUE, lw=.8); ax[0].margins(x=.01)
    ax[0].set(xlabel="Time (ms)", ylabel="Acceleration (g)", title="Raw waveform with an outer race fault")
    f, A = amp_spectrum(outer)
    ax[1].semilogy(f[8:], A[8:], color=BLUE, lw=.6); ax[1].axvspan(*BAND, color=ORANGE, alpha=.18)
    ax[1].text(F_RES, .02, "resonance\nexcited by\nimpacts", ha="center")
    ax[1].set(xlabel="Frequency (Hz)", ylabel="Amplitude (g)", title="Raw spectrum: the fault is a low hump near 4200 Hz",
              xlim=(-100, 12800), ylim=(1e-5, 4))
    z = (f > 2) & (f < 350)
    ax[2].plot(f[z], A[z], color=BLUE, lw=1.2)
    ax[2].annotate("BPFO 107 Hz\n(0.004 g)", (107, .01), (135, .45), arrowprops=dict(arrowstyle="->", color=ORANGE, lw=1.5))
    ax[2].text(36, .9, "1\u00d7 shaft"); ax[2].text(66, .38, "2\u00d7")
    ax[2].set(xlabel="Frequency (Hz)", ylabel="Amplitude (g)", xlim=(-5, 352), ylim=(-.03, 1.1),
              title="Same spectrum, 0 to 350 Hz, linear scale: no visible line at BPFO")
    letters(ax, -.09); save(fig, "fig2.png")

    # Fig. 3: filtering and envelope
    band = sosfiltfilt(butter(4, BAND, btype="bandpass", fs=FS, output="sos"), outer)
    s = (t >= 1) & (t < 1.06); ms = (t[s] - 1) * 1e3
    fig, ax = plt.subplots(2, 1, figsize=(7.1, 4.2), layout="constrained", sharex=True)
    ax[0].plot(ms, outer[s], color=BLUE, lw=.8)
    ax[0].set(ylabel="Acceleration (g)", title="Before filtering: shaft and gear mesh dominate")
    ax[1].plot(ms, band[s], color=PALE, lw=.8, label="Band-passed 3000\u20135400 Hz")
    ax[1].plot(ms, envelope(outer)[s], color=ORANGE, lw=2, label="Envelope")
    ax[1].set(xlabel="Time (ms)", ylabel="Acceleration (g)", title="After filtering: one burst every 9.3 ms", ylim=(-.6, .95))
    ax[1].legend(loc="upper right", ncols=2); letters(ax, -.09); save(fig, "fig3.png")

    # Fig. 4: envelope spectra
    fig, ax = plt.subplots(3, 1, figsize=(7.1, 6.1), layout="constrained", sharex=True, sharey=True)
    for a, x, title in zip(ax, (healthy, outer, inner), ("Healthy: no lines", "Outer race fault: BPFO and its harmonics",
                                                         "Inner race fault: BPFI with sidebands at shaft speed")):
        f, A = amp_spectrum(envelope(x)); z = (f > 2) & (f < 500)
        a.plot(f[z], A[z] * 1e3, color=BLUE, lw=1.2)
        a.set(title=title, ylabel="Envelope (mg)", ylim=(-2, 68), xlim=(-5, 505))
    for a, x, y, s in ((1, 107, 49, "BPFO"), (1, 214, 34, "2\u00d7"), (1, 321, 18, "3\u00d7"), (1, 428, 16, "4\u00d7"),
                       (2, 163, 55, "BPFI"), (2, 125, 37, "\u221230 Hz"), (2, 203, 33, "+30 Hz"),
                       (2, 326, 40, "2\u00d7 BPFI"), (2, 30, 42, "1\u00d7 shaft")):
        ax[a].text(x, y, s, ha="center")
    ax[2].set_xlabel("Frequency (Hz)"); letters(ax, -.09); save(fig, "fig4.png")

    # Fig. 5: effect of the demodulation band
    fig, ax = plt.subplots(figsize=(7.1, 2.9), layout="constrained")
    for x, name, c, ls, mk in ((outer, "Outer race fault", ORANGE, "-", "o"), (healthy, "Healthy", GREY, "--", "s")):
        centre, dB = band_sweep(x)
        ax.plot(centre, dB, ls, marker=mk, color=c, lw=2, ms=6, label=name)
    ax.set(xlabel="Centre of 1000 Hz demodulation band (Hz)", ylabel="BPFO line above\nlocal floor (dB)",
           xticks=range(1000, 11001, 1000), ylim=(-1, 41),
           title="The BPFO line is clear only when the band covers the 4200 Hz resonance")
    ax.legend(); save(fig, "fig5.png")


if __name__ == "__main__":
    rng = np.random.default_rng(1)
    base = machine(rng)
    cases = {"healthy": base,
             "outer race": base + impacts(BPFO, 0.5, rng),
             "inner race": base + impacts(BPFI, 0.7, rng, load_zone=True)}
    print(f"BPFO {BPFO:.1f}  BPFI {BPFI:.1f}  BSF {BSF:.1f}  FTF {FTF:.1f} Hz")
    for name, x in cases.items():
        print(f"\n{name}: RMS {np.sqrt(np.mean(x**2)):.3f} g")
        for f0 in (BPFO, 2 * BPFO, 3 * BPFO, BPFI - FR, BPFI, BPFI + FR):
            r = line_db(*amp_spectrum(x), f0)
            e = line_db(*amp_spectrum(envelope(x)), f0)
            print(f"  {f0:6.1f} Hz  raw {r[1]:.5f} g {r[2]:5.1f} dB"
                  f"   envelope {e[1]:.5f} g {e[2]:5.1f} dB")
    print("\nBPFO line (dB over floor) against band centre")
    for c, o, h in zip(*band_sweep(cases["outer race"]), band_sweep(cases["healthy"])[1]):
        print(f"  {c:6d} Hz   outer race {o:5.1f}   healthy {h:5.1f}")
    if "--figs" in sys.argv:
        figures(cases, sys.argv[sys.argv.index("--figs") + 1])
