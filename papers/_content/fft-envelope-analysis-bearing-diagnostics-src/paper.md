---
title: "FFT and Envelope Analysis for Bearing Diagnostics"
author: "K Vijay Anand"
date: "January 2027"
abstract: |
  A Fast Fourier Transform (FFT) shows how much vibration exists at each frequency. An envelope spectrum shows how often bursts of high-frequency vibration repeat. A rolling element bearing with an early defect produces such bursts, so the defect appears in the envelope spectrum while the ordinary spectrum still looks normal. This paper derives both methods from first principles, works an 8-point FFT by hand, and applies both methods to one simulated bearing signal. In the simulation, an outer race fault raises the overall RMS level by only 0.3 %. Its line in the raw spectrum is 48 dB below the shaft-speed line, but in the envelope spectrum it stands 35.5 dB above the local noise floor. Moving the demodulation band well away from the resonance removes the line completely. The choice of band is therefore the most important setting in the method.
keywords: "FFT, discrete Fourier transform, envelope analysis, Hilbert transform, amplitude demodulation, rolling element bearing, BPFO, condition monitoring"
---

# Introduction

An accelerometer on a machine records one waveform that mixes every source: shaft unbalance, misalignment, gear mesh, bearing impacts and noise. The analyst has to separate them. The FFT does this by frequency, and it works well for sources that are themselves steady sine waves, such as unbalance at 1× shaft speed.

A bearing defect is a different kind of source. Each time a rolling element passes over a spall, it delivers a short impact. The impact makes the surrounding structure ring at its own natural frequency, usually several kilohertz, and the ringing dies out before the next impact [1]. The fault information is in the **spacing** of the bursts, not in the frequency of the ringing. Envelope analysis, also called the high-frequency resonance technique, recovers that spacing [2].

An envelope spectrum is not a different transform. It is the same FFT, applied to a different signal: the outline of the filtered waveform in place of the waveform itself. Sections II and III explain the FFT, Sections IV and V explain the envelope, and Section VI compares the two on the same data.

# How the FFT works

## The discrete Fourier transform: matching against sine waves

The discrete Fourier transform (DFT) tests a record of $N$ samples against a set of reference sine waves and reports how strongly each one is present:

$$X[k]=\sum_{n=0}^{N-1}x[n]\,e^{-j2\pi kn/N},\qquad k=0,1,\dots,N-1 \tag{1}$$

Each term multiplies the signal by a reference wave that completes exactly $k$ cycles in the record, and the sum adds up the products. If the signal contains that wave, the products keep the same sign and the sum grows. If it does not, positive and negative products cancel. The complex form carries a cosine test and a sine test together, so the result gives both size $|X[k]|$ and phase.

## The fast algorithm: split, solve, combine

Computed directly, $N$ outputs of $N$ products each need $N^2$ complex multiplications. Cooley and Tukey published the algorithm in 1965 that made large transforms practical [3]. Its radix-2 form splits the record into even-numbered and odd-numbered samples. Their half-length transforms, $E[k]$ and $O[k]$, combine as follows:

$$\begin{aligned}X[k]&=E[k]+W_N^{k}\,O[k]\\ X[k+N/2]&=E[k]-W_N^{k}\,O[k]\\ W_N^{k}&=e^{-j2\pi k/N},\quad k=0,\dots,N/2-1\end{aligned} \tag{2}$$

This pair is called a butterfly. One multiplication now serves two outputs, because the reference wave for bin $k+N/2$ differs from that for bin $k$ only by a sign on the odd samples. The split is repeated until each piece has one sample. That takes $\log_2 N$ stages of $N/2$ butterflies each. Table I shows the saving.

| Record length $N$ | DFT, $N^2$ multiplications | FFT, $(N/2)\log_2 N$ multiplications | Ratio |
| --- | --- | --- | --- |
| 8 | 64 | 12 | 5 |
| 1 024 | 1 048 576 | 5 120 | 205 |
| 65 536 | $4.29\times10^9$ | 524 288 | 8 192 |

Table: Multiplications needed by the DFT and the FFT

The FFT is exact. It gives the same numbers as the DFT, apart from rounding, and only the amount of work changes.

## Worked example with eight samples

Take $x[n]=2\cos(2\pi n/8)+\cos(4\pi n/8)$: a wave of amplitude 2 at one cycle per record plus a wave of amplitude 1 at two cycles per record. The samples are 3, 1.414, −1, −1.414, −1, −1.414, −1, 1.414.

1. **Split.** Even samples: 3, −1, −1, −1. Odd samples: 1.414, −1.414, −1.414, 1.414.
2. **Transform each half.** E = 0, 4, 4, 4. O = $0,\;2.828+2.828j,\;0,\;2.828-2.828j$.
3. **Multiply O by the twiddle factors** $1,\;(1-j)/\sqrt2,\;-j,\;(-1-j)/\sqrt2$. The products are 0, 4, 0, −4.
4. **Combine.** The sums give $X[0..3]$ = 0, 8, 4, 0. The differences give $X[4..7]$ = 0, 0, 4, 8.

A cosine of amplitude $A$ gives $|X[k]|=AN/2$, so bin 1 reads 8 × 2/8 = 2 and bin 2 reads 4 × 2/8 = 1. Both input amplitudes are recovered (Fig. 1a, b). Bins 6 and 7 are mirror images of bins 2 and 1, as they always are for a real signal, so only bins 0 to $N/2$ are plotted in practice.

# From FFT output to a usable spectrum

Four choices decide whether the spectrum can be trusted. Two are made before the recording starts and cannot be corrected later.

**Sampling rate $f_s$ sets the highest frequency.** Nothing above $f_s/2$ can be represented. A component above that limit does not vanish; it folds back and appears at a false lower frequency (aliasing). An analogue or oversampled anti-aliasing filter must remove it before sampling. Because real filters need room to roll off, analysers commonly use $f_s$ = 2.56 × the highest frequency of interest.

**Record length $T$ sets the resolution.** The spacing between bins is:

$$\Delta f=\frac{f_s}{N}=\frac{1}{T} \tag{3}$$

A 1 s record gives 1 Hz bins whatever the sampling rate. Padding the record with zeros draws a smoother curve but does not separate two close lines.

**The window controls leakage.** The DFT treats the record as one period of an endless repeating signal. A tone that does not complete a whole number of cycles leaves a step at the join, and its energy spreads into other bins. A Hann window tapers both ends to zero and suppresses this spread. For a tone exactly between two bins, the level about ten bins away falls from −29 dB without a window to −69 dB with a Hann window (Fig. 1c). The cost is a wider main peak. Harris compares the common windows in detail [4].

![The DFT recovers the waves in a record, and a window limits leakage. (a) The eight samples of Section II-C; the line is the underlying waveform. (b) Magnitude of their DFT. (c) Spectrum of a unit-amplitude tone at bin 100.5, $N=4096$.](fig/fig1.png){#fig:1 .wide width=100%}

**Scaling turns bins into engineering units.** For a windowed record with window $w[n]$, the single-sided peak amplitude is:

$$A[k]=\frac{2\,|X[k]|}{\sum_{n}w[n]} \tag{4}$$

Divide by $\sqrt2$ for RMS. A tone midway between bins still reads low, by up to 36 % with no window and 15 % with a Hann window. Two instruments with different windows or line spacing can therefore show different peak heights for the same vibration.

# Why the ordinary spectrum misses an early bearing fault

The simplest model of a repeating burst is a high-frequency carrier $f_c$ whose amplitude rises and falls at the fault frequency $f_d$, with modulation depth $m$:

$$x(t)=\left[1+m\cos 2\pi f_d t\right]\cos 2\pi f_c t \tag{5}$$

Expanding the product shows what the FFT will find:

$$\begin{aligned}x(t)={}&\cos 2\pi f_c t+\frac{m}{2}\cos 2\pi (f_c-f_d)t\\ &+\frac{m}{2}\cos 2\pi (f_c+f_d)t\end{aligned} \tag{6}$$

There are lines at $f_c$ and at $f_c\pm f_d$, but **no line at** $f_d$. The eye sees a pattern repeating $f_d$ times a second, yet no sine wave of that frequency is present. The FFT is not failing; it is answering a different question.

Real bearing impacts add three difficulties:

- **The energy is spread.** A train of short impacts produces many lines spaced $f_d$ apart across the whole resonance, so each one is small.
- **Slip smears the lines.** Rolling elements slip slightly, so impact spacing varies at random by a per cent or so [1]. The error matters more at high harmonic numbers. At 4 kHz the lines merge into a hump and their spacing can no longer be read.
- **The low-frequency region is crowded.** Whatever weak component does exist at $f_d$ sits beside shaft harmonics that are far larger.

# How envelope analysis works

Envelope analysis discards the carrier and keeps its outline. It has five steps [2], [6].

**Step 1. Record the raw waveform.** The sampling rate must cover the resonance, not only the fault frequency. Overall RMS values or a stored low-frequency spectrum cannot be used, because the ringing has already been lost.

**Step 2. Band-pass filter around a resonance.** This removes shaft and gear components, which are strong at low frequency, and keeps a region where the impacts stand out from the noise. It does most of the work.

**Step 3. Extract the envelope.** The Hilbert transform $\mathcal{H}[\cdot]$ shifts every component of the filtered signal $x_b$ by 90°. Combining the two gives the analytic signal, whose magnitude is the envelope:

$$\begin{aligned}z(t)&=x_b(t)+j\,\mathcal{H}[x_b(t)]\\ e(t)&=|z(t)|=\sqrt{x_b^2(t)+\mathcal{H}[x_b(t)]^2}\end{aligned} \tag{7}$$

The idea is the same as $\sin^2+\cos^2=1$. Wherever the carrier is in its cycle, the signal and its 90° copy together give the full amplitude, so the fast oscillation disappears. In software this step itself uses the FFT: transform, set the negative-frequency bins to zero, double the positive ones, and transform back.

For the signal of Section IV, with $m$ below 1, the envelope is:

$$e(t)=1+m\cos 2\pi f_d t \tag{8}$$

The fault frequency that was missing from $x(t)$ is now an ordinary sine wave.

Older analogue instruments rectified the signal and smoothed it. Rectification approximates the envelope but leaves residue at twice the carrier frequency, so it needs the low-pass filter of Step 4. Many modern programs use the squared envelope $e^2(t)$, which avoids the distortion that the square root adds.

**Step 4. Low-pass filter and reduce the data rate.** Only frequencies up to a few harmonics of the fault are needed, typically below 1 kHz. Filtering first prevents aliasing when samples are dropped.

**Step 5. Remove the mean and take the FFT.** The mean carries no repetition information and would leave a large line at 0 Hz. The result is the envelope spectrum. Its resolution is still $1/T$, so the record must be long enough to separate the fault line from nearby shaft harmonics.

## How a 3000 to 5400 Hz band yields a 107 Hz line

The fault frequency is present in the band as the **spacing** between lines, not as a line of its own. In the example of Section VI, impacts repeat 107 times a second and excite a resonance at 4200 Hz. With perfectly regular impacts, the spectrum near the resonance has lines at multiples of 107 Hz (Table II).

| Multiple of 107 Hz | Frequency (Hz) | Gap from previous line (Hz) |
| --- | --- | --- |
| 38 | 4066 | – |
| 39 | 4173 | 107 |
| 40 | 4280 | 107 |
| 41 | 4387 | 107 |

Table: Spectral lines inside the band for impacts at 107 Hz

Filtering only selects these lines; it cannot create a new frequency. The envelope step can, because it is nonlinear. Squaring shows this most simply. For two neighbouring lines with phases $a=2\pi(4280)t$ and $b=2\pi(4173)t$:

$$\begin{aligned}(\cos a+\cos b)^2={}&1+\tfrac{1}{2}\cos 2a+\tfrac{1}{2}\cos 2b\\ &+\cos(a+b)+\cos(a-b)\end{aligned} \tag{9}$$

The last term oscillates at 4280 − 4173 = 107 Hz and is kept. The double and sum terms lie near 8400 Hz and are removed by the low-pass filter, or cancelled when the Hilbert transform is used. The constant is the mean, which Step 5 subtracts.

Every neighbouring pair in the band contributes at the same 107 Hz, so together they build one strong line. Pairs two and three lines apart give 214 Hz and 321 Hz, the second and third harmonics of BPFO. The envelope is the square root of the squared envelope, so its lines fall at the same frequencies, with different heights. Slip blurs the individual lines in the raw spectrum, but the average impact rate survives in the envelope.

# Simulated demonstration

## The test signal

The signal is synthetic, so the right answer is known in advance. It is not measured data. An 8 s record was generated at 25 600 samples per second with the contents of Table III. The 107 Hz fault frequency and 30 Hz shaft speed match the example in [6].

| Component | Setting |
| --- | --- |
| Shaft, 1× / 2× / 3× of 30 Hz | 1.0 / 0.4 / 0.2 g |
| Gear mesh at 690 Hz, with sidebands and second harmonic | 0.6 g, 0.15 g, 0.25 g |
| Random noise | 0.15 g RMS |
| Bearing | 9 balls, $(d/D)\cos\varphi=0.2074$ |
| Resonance excited by each impact | 4200 Hz, 4 % damping |
| Outer race impacts | 0.5 g initial amplitude, 107.0 Hz, 1 % random slip |
| Inner race impacts | 0.7 g peak, 163.0 Hz, 1 % slip, strength varying once per turn |

Table: Contents of the simulated signal

## What the raw spectrum shows

The outer race fault changes the overall level from 0.926 g to 0.929 g RMS, which no alarm would notice. The waveform looks like shaft and gear vibration (Fig. 2a). The spectrum has a low hump near 4200 Hz, which says that something is exciting a resonance but not what (Fig. 2b). The BPFO line is 0.004 g beside a shaft line of 1.0 g, a difference of 48 dB (Fig. 2c).

The line is not absent. It stands 16 dB above its local floor in this clean 8 s record, and a log scale would reveal it to someone who knew where to look. The healthy record, however, has noise peaks 9 dB above the floor at the same place, so the margin is small.

![The raw signal hides the outer race fault. (a) First 100 ms of the waveform. (b) Full spectrum, log scale; the shaded area is the demodulation band used later. (c) Low-frequency region, linear scale. Simulated data, 8 s record, Hann window.](fig/fig2.png){#fig:2 .wide width=100%}

## What the envelope shows

After filtering from 3000 to 5400 Hz, one burst appears every 9.3 ms, which is 1/107 s (Fig. 3). The envelope spectrum then shows BPFO and its harmonics, and the healthy signal shows nothing (Fig. 4a, b). Table IV gives the line heights.

![Band-pass filtering uncovers the impacts, and the envelope traces them. (a) A 60 ms section of the raw signal. (b) The same section after filtering, with its envelope. Simulated outer race fault.](fig/fig3.png){#fig:3 .wide width=100%}

![Envelope spectra separate the three conditions. (a) Healthy. (b) Outer race fault. (c) Inner race fault. Same band (3000 to 5400 Hz) and same scale in all panels; simulated data.](fig/fig4.png){#fig:4 .wide width=100%}

| Signal and line | Raw spectrum, dB above local floor | Envelope spectrum, dB above local floor |
| --- | --- | --- |
| Healthy, at 107 Hz | 9.2 | 5.6 |
| Outer race, BPFO 107 Hz | 16.4 | 35.5 |
| Outer race, 2× BPFO | 10.8 | 31.1 |
| Outer race, 3× BPFO | 9.6 | 23.9 |
| Inner race, BPFI 163 Hz | 15.0 | 36.2 |
| Inner race, BPFI − 30 Hz | 11.0 | 33.3 |
| Inner race, BPFI + 30 Hz | 10.8 | 32.1 |

Table: Line heights in the two spectra

In Table IV, the local floor is the median level within 12 Hz of the line. The BPFO line in the envelope is 40 times its healthy value (0.046 g against 0.0011 g).

The higher BPFO harmonics are lower and wider than the first. This is the effect of slip described in Section IV. The inner race signal has sidebands at shaft speed and a line at 1× shaft, because the defect turns with the shaft and is struck hardest once per turn, in the load zone (Fig. 4c).

## What happens when the band is wrong

The same faulty signal was analysed again with a 1000 Hz band moved from 1000 to 11 000 Hz. The BPFO line is 36 dB above the floor with the band at 4000 Hz. From 7000 Hz upward it cannot be told from the healthy signal (Fig. 5). A clean envelope spectrum from an unsuitable band therefore proves nothing about the bearing.

![Height of the BPFO line above the local floor against the centre of the demodulation band. One simulated record per condition; the healthy curve shows what noise alone gives.](fig/fig5.png){#fig:5 .wide width=86%}

# Choosing settings and reading the result

## Settings

| Setting | Guidance | Reason |
| --- | --- | --- |
| Sampling rate | At least 2.56 × the top of the demodulation band | Twice the resonance frequency is only the theoretical limit and leaves no room for the filter |
| Band centre | On a resonance excited by the impacts; compare several bands | Section VI-D |
| Bandwidth | Wider than the highest envelope frequency wanted, e.g. above 3 × BPFI for three harmonics | An envelope line at $F$ comes from pairs of components $F$ apart, and both must be inside the band |
| Record length | At least $1/\Delta f$; 10 s or more when 0.1 Hz resolution is needed | Close lines at low speed |
| Sensor mounting | Stud or thin adhesive for bands of several kHz | A soft mount filters out the ringing |

Table: Settings for envelope analysis

Table V summarises the settings. The resonance can be found from a bump test, from a hump in the raw spectrum, or by computation. The fast kurtogram searches combinations of centre frequency and bandwidth for the one with the highest kurtosis, which is a measure of impulsiveness [5]. It can also lock on to a single random knock, so its choice should be checked.

## Fault frequencies

For $n$ rolling elements of diameter $d$ on pitch diameter $D$, contact angle $\varphi$, a fixed outer race and shaft speed $f_r$:

$$\begin{aligned}\mathrm{BPFO}&=\tfrac{n}{2}f_r\left(1-\tfrac{d}{D}\cos\varphi\right)\\ \mathrm{BPFI}&=\tfrac{n}{2}f_r\left(1+\tfrac{d}{D}\cos\varphi\right)\\ \mathrm{FTF}&=\tfrac{1}{2}f_r\left(1-\tfrac{d}{D}\cos\varphi\right)\\ \mathrm{BSF}&=\tfrac{D}{2d}f_r\left[1-\left(\tfrac{d}{D}\cos\varphi\right)^2\right]\end{aligned} \tag{10}$$

A useful check is BPFO + BPFI = $n f_r$. In the simulation, 107 + 163 = 9 × 30 = 270 Hz. These formulas assume pure rolling, so a real line can sit a per cent or so away. Table VI lists the pattern expected for each defect.

| Defect | Main line | Typical companions |
| --- | --- | --- |
| Outer race, fixed | BPFO | Harmonics; few or no sidebands when the load is steady |
| Inner race, rotating | BPFI | Harmonics, each with sidebands at $\pm f_r$ |
| Rolling element | BSF, often stronger at 2 × BSF | Sidebands at ± FTF |
| Cage | FTF | Low-frequency lines; often seen as modulation of other lines |

Table: Typical envelope-spectrum patterns

## A working sequence

Commercial tools follow the same logic. The ThingsBoard Trendz Analyzer, for example, offers the waveform, its spectrum and its envelope spectrum as three views of one sample, with markers for BPFO, BPFI, BSF and FTF [7]. In any such tool:

1. Check the waveform for clipping, dropouts or a loose sensor.
2. Confirm shaft speed from the 1× line. If speed is wrong, every fault marker is wrong.
3. Read the ordinary spectrum for unbalance, misalignment, looseness and gear faults.
4. Open the envelope spectrum and compare it with one fault frequency at a time.
5. Require harmonics, and the expected sidebands, before naming a defect.
6. Trend the line over several samples taken at the same speed, load and band.

# Limitations and common errors

- **Not every envelope line is a bearing fault.** Gear impacts, rubbing seals, loose parts and cavitation also repeat. The line must match the calculated geometry.
- **Gears can fill the band.** In a gearbox, mesh harmonics may reach the resonance region. Removing the shaft-synchronous part of the signal before demodulation helps, because bearing impacts slip and gear mesh does not [1].
- **Changing speed smears the lines.** The record should be resampled to equal shaft angles (order tracking) when speed drifts by more than about one bin during the record.
- **Very high speed weakens the method.** Each burst must decay before the next one arrives. In the simulation the ringing falls to 37 % in about 0.9 ms against a spacing of 9.3 ms. When the two times become similar, the bursts merge and the envelope flattens.
- **Amplitude is not defect size.** The line height depends on band, sensor path, load and speed. As damage spreads, impacts become less regular and the line may even fall.
- **The early-warning period is uncertain.** One vendor article puts the gain over ordinary spectra at 2 to 6 months [6], but gives no supporting data. Lead time should be established from the history of the machine concerned.
- **This demonstration is idealised.** It has one resonance, steady speed and steady noise. Real margins will usually be smaller than those in Section VI.

# Conclusions

1. The FFT is an exact and fast way to compute the DFT. It matches the record against sine waves, and by splitting the record repeatedly it cuts $N^2$ multiplications to $(N/2)\log_2 N$.
2. A repeating burst of high-frequency vibration puts its energy at the carrier and its sidebands. The repetition rate itself need not appear in the ordinary spectrum.
3. Envelope analysis filters around a resonance, takes the outline of the signal, and applies the same FFT to it. The repetition rate then appears directly.
4. In the simulation, the BPFO line rose from 16 dB above the local floor in the raw spectrum to 35.5 dB in the envelope spectrum, while overall RMS changed by 0.3 %.
5. The result depends on the demodulation band. With an unsuitable band, a faulty bearing looked healthy.
6. The two spectra answer different questions and should be used together: the ordinary spectrum for shaft and gear faults, the envelope spectrum for repeating impacts.

# Acknowledgement {.unnumbered}

The author acknowledges the assistance of Claude, a large language model by Anthropic, in drafting the text and preparing the simulation and figures.

# References {.unnumbered}

::: {.refs}
&#91;1] R. B. Randall and J. Antoni, “Rolling element bearing diagnostics—A tutorial,” *Mechanical Systems and Signal Processing*, vol. 25, no. 2, pp. 485–520, 2011. Online: <https://typeset.io/papers/rolling-element-bearing-diagnostics-a-tutorial-5ekh08mjq0>

&#91;2] P. D. McFadden and J. D. Smith, “Vibration monitoring of rolling element bearings by the high-frequency resonance technique — a review,” *Tribology International*, vol. 17, no. 1, pp. 3–10, 1984. Online: <https://scilit.net/publications/8621c37f074df4ac4554def78715849b>

&#91;3] J. W. Cooley and J. W. Tukey, “An algorithm for the machine calculation of complex Fourier series,” *Mathematics of Computation*, vol. 19, pp. 297–301, 1965. [doi:10.1090/S0025-5718-1965-0178586-1](https://doi.org/10.1090/S0025-5718-1965-0178586-1)

&#91;4] F. J. Harris, “On the use of windows for harmonic analysis with the discrete Fourier transform,” *Proceedings of the IEEE*, vol. 66, no. 1, pp. 51–83, 1978. [doi:10.1109/PROC.1978.10837](https://doi.org/10.1109/PROC.1978.10837)

&#91;5] J. Antoni, “Fast computation of the kurtogram for the detection of transient faults,” *Mechanical Systems and Signal Processing*, vol. 21, no. 1, pp. 108–124, 2007. [doi:10.1016/j.ymssp.2005.12.002](https://doi.org/10.1016/j.ymssp.2005.12.002)

&#91;6] IoT Bearings, “Envelope analysis in bearing diagnostics: How it works and why it matters,” Fault Ledger, 2026. Online: <https://iotbearings.com/envelope-analysis-bearing-diagnostics-how-it-works/>, accessed 1 January 2027.

&#91;7] ThingsBoard, “Vibration Analyzer: Waveform, FFT & Envelope,” Trendz Analytics documentation, 2026. Online: <https://thingsboard.io/docs/trendz/vibration/interface/analyzer-tab/>, accessed 1 January 2027.
:::

# Appendix: core Python code {.unnumbered}

These two functions perform the whole analysis. They need NumPy and SciPy, and are taken from `fft_envelope_demo.py`, version 1.1.0. The full script generates the test signals, prints the values in Section VI and draws Figs. 1 to 5. It can be downloaded from the online version of this paper.

```python
import numpy as np
from scipy.signal import butter, sosfiltfilt, hilbert

FS = 25600           # sampling rate, Hz
BAND = (3000.0, 5400.0)  # demodulation band, Hz

def amp_spectrum(x):
    """Single-sided peak-amplitude spectrum, Hann window, mean removed."""
    w = np.hanning(x.size)
    X = np.fft.rfft((x - x.mean()) * w)
    return np.fft.rfftfreq(x.size, 1 / FS), 2 * np.abs(X) / w.sum()

def envelope(x, band=BAND):
    """Band-pass (zero phase), then magnitude of the analytic signal."""
    sos = butter(4, band, btype="bandpass", fs=FS, output="sos")
    return np.abs(hilbert(sosfiltfilt(sos, x)))

# f, raw = amp_spectrum(x)             ordinary spectrum
# f, env = amp_spectrum(envelope(x))   envelope spectrum
```

Step 4 of Section V is omitted here because the data rate is not reduced, so no aliasing can occur.
