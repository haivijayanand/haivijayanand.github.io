<style>
.tcap{font-family:Inter,system-ui,sans-serif;font-size:13.5px;color:var(--ink-soft);margin:22px auto 6px}
.eqn{text-align:center;font-size:1.05em;margin:14px 0;overflow-x:auto}
</style>

## Abstract

<p>A Fast Fourier Transform (FFT) shows how much vibration exists at each frequency. An envelope spectrum shows how often bursts of high-frequency vibration repeat. A rolling element bearing with an early defect produces such bursts, so the defect appears in the envelope spectrum while the ordinary spectrum still looks normal. This paper derives both methods from first principles, works an 8-point FFT by hand, and applies both methods to one simulated bearing signal. In the simulation, an outer race fault raises the overall RMS level by only 0.3 %. Its line in the raw spectrum is 48 dB below the shaft-speed line, but in the envelope spectrum it stands 35.5 dB above the local noise floor. Moving the demodulation band well away from the resonance removes the line completely. The choice of band is therefore the most important setting in the method.</p>

<p><b>Index Terms</b>—FFT, discrete Fourier transform, envelope analysis, Hilbert transform, amplitude demodulation, rolling element bearing, BPFO, condition monitoring.</p>

## 1. Introduction

<p>An accelerometer on a machine records one waveform that mixes every source: shaft unbalance, misalignment, gear mesh, bearing impacts and noise. The analyst has to separate them. The FFT does this by frequency, and it works well for sources that are themselves steady sine waves, such as unbalance at 1× shaft speed.</p>

<p>A bearing defect is a different kind of source. Each time a rolling element passes over a spall, it delivers a short impact. The impact makes the surrounding structure ring at its own natural frequency, usually several kilohertz, and the ringing dies out before the next impact [1]. The fault information is in the <strong>spacing</strong> of the bursts, not in the frequency of the ringing. Envelope analysis, also called the high-frequency resonance technique, recovers that spacing [2].</p>

<p>An envelope spectrum is not a different transform. It is the same FFT, applied to a different signal: the outline of the filtered waveform in place of the waveform itself. Sections 2 and 3 explain the FFT, Sections 4 and 5 explain the envelope, and Section 6 compares the two on the same data.</p>

## 2. How the FFT works

### 2.1 The discrete Fourier transform: matching against sine waves

<p>The discrete Fourier transform (DFT) tests a record of <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>N</mi><annotation encoding="application/x-tex">N</annotation></semantics></math> samples against a set of reference sine waves and reports how strongly each one is present:</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>X</mi><mrow><mo form="prefix" stretchy="true">[</mo><mi>k</mi><mo form="postfix" stretchy="true">]</mo></mrow><mo>=</mo><munderover><mo>∑</mo><mrow><mi>n</mi><mo>=</mo><mn>0</mn></mrow><mrow><mi>N</mi><mo>−</mo><mn>1</mn></mrow></munderover><mi>x</mi><mrow><mo form="prefix" stretchy="true">[</mo><mi>n</mi><mo form="postfix" stretchy="true">]</mo></mrow><mspace width="0.167em"></mspace><msup><mi>e</mi><mrow><mo>−</mo><mi>j</mi><mn>2</mn><mi>π</mi><mi>k</mi><mi>n</mi><mi>/</mi><mi>N</mi></mrow></msup><mo>,</mo><mspace width="2.0em"></mspace><mi>k</mi><mo>=</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>,</mo><mi>…</mi><mo>,</mo><mi>N</mi><mo>−</mo><mn>1</mn><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>1</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">X[k]=\sum_{n=0}^{N-1}x[n]\,e^{-j2\pi kn/N},\qquad k=0,1,\dots,N-1 \qquad\qquad (1)</annotation></semantics></math></p>

<p>Each term multiplies the signal by a reference wave that completes exactly <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>k</mi><annotation encoding="application/x-tex">k</annotation></semantics></math> cycles in the record, and the sum adds up the products. If the signal contains that wave, the products keep the same sign and the sum grows. If it does not, positive and negative products cancel. The complex form carries a cosine test and a sine test together, so the result gives both size <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo form="prefix" stretchy="true">|</mo><mi>X</mi><mrow><mo form="prefix" stretchy="true">[</mo><mi>k</mi><mo form="postfix" stretchy="true">]</mo></mrow><mo form="postfix" stretchy="true">|</mo></mrow><annotation encoding="application/x-tex">|X[k]|</annotation></semantics></math> and phase.</p>

### 2.2 The fast algorithm: split, solve, combine

<p>Computed directly, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>N</mi><annotation encoding="application/x-tex">N</annotation></semantics></math> outputs of <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>N</mi><annotation encoding="application/x-tex">N</annotation></semantics></math> products each need <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msup><mi>N</mi><mn>2</mn></msup><annotation encoding="application/x-tex">N^2</annotation></semantics></math> complex multiplications. Cooley and Tukey published the algorithm in 1965 that made large transforms practical [3]. Its radix-2 form splits the record into even-numbered and odd-numbered samples. Their half-length transforms, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>E</mi><mrow><mo form="prefix" stretchy="true">[</mo><mi>k</mi><mo form="postfix" stretchy="true">]</mo></mrow></mrow><annotation encoding="application/x-tex">E[k]</annotation></semantics></math> and <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>O</mi><mrow><mo form="prefix" stretchy="true">[</mo><mi>k</mi><mo form="postfix" stretchy="true">]</mo></mrow></mrow><annotation encoding="application/x-tex">O[k]</annotation></semantics></math>, combine as follows:</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtable><mtr><mtd columnalign="right" style="text-align: right"><mi>X</mi><mrow><mo form="prefix" stretchy="true">[</mo><mi>k</mi><mo form="postfix" stretchy="true">]</mo></mrow></mtd><mtd columnalign="left" style="text-align: left"><mo>=</mo><mi>E</mi><mrow><mo form="prefix" stretchy="true">[</mo><mi>k</mi><mo form="postfix" stretchy="true">]</mo></mrow><mo>+</mo><msubsup><mi>W</mi><mi>N</mi><mi>k</mi></msubsup><mspace width="0.167em"></mspace><mi>O</mi><mrow><mo form="prefix" stretchy="true">[</mo><mi>k</mi><mo form="postfix" stretchy="true">]</mo></mrow></mtd></mtr><mtr><mtd columnalign="right" style="text-align: right"><mi>X</mi><mrow><mo form="prefix" stretchy="true">[</mo><mi>k</mi><mo>+</mo><mi>N</mi><mi>/</mi><mn>2</mn><mo form="postfix" stretchy="true">]</mo></mrow></mtd><mtd columnalign="left" style="text-align: left"><mo>=</mo><mi>E</mi><mrow><mo form="prefix" stretchy="true">[</mo><mi>k</mi><mo form="postfix" stretchy="true">]</mo></mrow><mo>−</mo><msubsup><mi>W</mi><mi>N</mi><mi>k</mi></msubsup><mspace width="0.167em"></mspace><mi>O</mi><mrow><mo form="prefix" stretchy="true">[</mo><mi>k</mi><mo form="postfix" stretchy="true">]</mo></mrow></mtd></mtr><mtr><mtd columnalign="right" style="text-align: right"><msubsup><mi>W</mi><mi>N</mi><mi>k</mi></msubsup></mtd><mtd columnalign="left" style="text-align: left"><mo>=</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>j</mi><mn>2</mn><mi>π</mi><mi>k</mi><mi>/</mi><mi>N</mi></mrow></msup><mo>,</mo><mspace width="1.0em"></mspace><mi>k</mi><mo>=</mo><mn>0</mn><mo>,</mo><mi>…</mi><mo>,</mo><mi>N</mi><mi>/</mi><mn>2</mn><mo>−</mo><mn>1</mn></mtd></mtr></mtable><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>2</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">\begin{aligned}X[k]&amp;=E[k]+W_N^{k}\,O[k]\\ X[k+N/2]&amp;=E[k]-W_N^{k}\,O[k]\\ W_N^{k}&amp;=e^{-j2\pi k/N},\quad k=0,\dots,N/2-1\end{aligned} \qquad\qquad (2)</annotation></semantics></math></p>

<p>This pair is called a butterfly. One multiplication now serves two outputs, because the reference wave for bin <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>k</mi><mo>+</mo><mi>N</mi><mi>/</mi><mn>2</mn></mrow><annotation encoding="application/x-tex">k+N/2</annotation></semantics></math> differs from that for bin <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>k</mi><annotation encoding="application/x-tex">k</annotation></semantics></math> only by a sign on the odd samples. The split is repeated until each piece has one sample. That takes <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mo>log</mo><mn>2</mn></msub><mi>N</mi></mrow><annotation encoding="application/x-tex">\log_2 N</annotation></semantics></math> stages of <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>N</mi><mi>/</mi><mn>2</mn></mrow><annotation encoding="application/x-tex">N/2</annotation></semantics></math> butterflies each. Table 1 shows the saving.</p>

<div class="tcap"><b>Table 1.</b> Multiplications needed by the DFT and the FFT</div>

<table>


<thead>
<tr class="header">
<th>Record length <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>N</mi><annotation encoding="application/x-tex">N</annotation></semantics></math></th>
<th>DFT, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msup><mi>N</mi><mn>2</mn></msup><annotation encoding="application/x-tex">N^2</annotation></semantics></math> multiplications</th>
<th>FFT, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mrow><mo form="prefix" stretchy="true">(</mo><mi>N</mi><mi>/</mi><mn>2</mn><mo form="postfix" stretchy="true">)</mo></mrow><msub><mo>log</mo><mn>2</mn></msub><mi>N</mi></mrow><annotation encoding="application/x-tex">(N/2)\log_2 N</annotation></semantics></math> multiplications</th>
<th>Ratio</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>8</td>
<td>64</td>
<td>12</td>
<td>5</td>
</tr>
<tr class="even">
<td>1 024</td>
<td>1 048 576</td>
<td>5 120</td>
<td>205</td>
</tr>
<tr class="odd">
<td>65 536</td>
<td><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>4.29</mn><mo>×</mo><msup><mn>10</mn><mn>9</mn></msup></mrow><annotation encoding="application/x-tex">4.29\times10^9</annotation></semantics></math></td>
<td>524 288</td>
<td>8 192</td>
</tr>
</tbody>
</table>

<p>The FFT is exact. It gives the same numbers as the DFT, apart from rounding, and only the amount of work changes.</p>

### 2.3 Worked example with eight samples

<p>Take <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi><mrow><mo form="prefix" stretchy="true">[</mo><mi>n</mi><mo form="postfix" stretchy="true">]</mo></mrow><mo>=</mo><mn>2</mn><mo>cos</mo><mrow><mo form="prefix" stretchy="true">(</mo><mn>2</mn><mi>π</mi><mi>n</mi><mi>/</mi><mn>8</mn><mo form="postfix" stretchy="true">)</mo></mrow><mo>+</mo><mo>cos</mo><mrow><mo form="prefix" stretchy="true">(</mo><mn>4</mn><mi>π</mi><mi>n</mi><mi>/</mi><mn>8</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">x[n]=2\cos(2\pi n/8)+\cos(4\pi n/8)</annotation></semantics></math>: a wave of amplitude 2 at one cycle per record plus a wave of amplitude 1 at two cycles per record. The samples are 3, 1.414, −1, −1.414, −1, −1.414, −1, 1.414.</p>

<ol type="1">
<li><strong>Split.</strong> Even samples: 3, −1, −1, −1. Odd samples: 1.414, −1.414, −1.414, 1.414.</li>
<li><strong>Transform each half.</strong> E = 0, 4, 4, 4. O = <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>0</mn><mo>,</mo><mspace width="0.278em"></mspace><mn>2.828</mn><mo>+</mo><mn>2.828</mn><mi>j</mi><mo>,</mo><mspace width="0.278em"></mspace><mn>0</mn><mo>,</mo><mspace width="0.278em"></mspace><mn>2.828</mn><mo>−</mo><mn>2.828</mn><mi>j</mi></mrow><annotation encoding="application/x-tex">0,\;2.828+2.828j,\;0,\;2.828-2.828j</annotation></semantics></math>.</li>
<li><strong>Multiply O by the twiddle factors</strong> <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1</mn><mo>,</mo><mspace width="0.278em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>1</mn><mo>−</mo><mi>j</mi><mo form="postfix" stretchy="true">)</mo></mrow><mi>/</mi><msqrt><mn>2</mn></msqrt><mo>,</mo><mspace width="0.278em"></mspace><mo>−</mo><mi>j</mi><mo>,</mo><mspace width="0.278em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mo>−</mo><mn>1</mn><mo>−</mo><mi>j</mi><mo form="postfix" stretchy="true">)</mo></mrow><mi>/</mi><msqrt><mn>2</mn></msqrt></mrow><annotation encoding="application/x-tex">1,\;(1-j)/\sqrt2,\;-j,\;(-1-j)/\sqrt2</annotation></semantics></math>. The products are 0, 4, 0, −4.</li>
<li><strong>Combine.</strong> The sums give <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>X</mi><mrow><mo form="prefix" stretchy="true">[</mo><mn>0</mn><mi>.</mi><mn>.3</mn><mo form="postfix" stretchy="true">]</mo></mrow></mrow><annotation encoding="application/x-tex">X[0..3]</annotation></semantics></math> = 0, 8, 4, 0. The differences give <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>X</mi><mrow><mo form="prefix" stretchy="true">[</mo><mn>4</mn><mi>.</mi><mn>.7</mn><mo form="postfix" stretchy="true">]</mo></mrow></mrow><annotation encoding="application/x-tex">X[4..7]</annotation></semantics></math> = 0, 0, 4, 8.</li>
</ol>

<p>A cosine of amplitude <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>A</mi><annotation encoding="application/x-tex">A</annotation></semantics></math> gives <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mrow><mo form="prefix" stretchy="true">|</mo><mi>X</mi><mrow><mo form="prefix" stretchy="true">[</mo><mi>k</mi><mo form="postfix" stretchy="true">]</mo></mrow><mo form="postfix" stretchy="true">|</mo></mrow><mo>=</mo><mi>A</mi><mi>N</mi><mi>/</mi><mn>2</mn></mrow><annotation encoding="application/x-tex">|X[k]|=AN/2</annotation></semantics></math>, so bin 1 reads 8 × 2/8 = 2 and bin 2 reads 4 × 2/8 = 1. Both input amplitudes are recovered (Fig. 1a, b). Bins 6 and 7 are mirror images of bins 2 and 1, as they always are for a real signal, so only bins 0 to <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>N</mi><mi>/</mi><mn>2</mn></mrow><annotation encoding="application/x-tex">N/2</annotation></semantics></math> are plotted in practice.</p>

## 3. From FFT output to a usable spectrum

<p>Four choices decide whether the spectrum can be trusted. Two are made before the recording starts and cannot be corrected later.</p>

<p><strong>Sampling rate <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>f</mi><mi>s</mi></msub><annotation encoding="application/x-tex">f_s</annotation></semantics></math> sets the highest frequency.</strong> Nothing above <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mi>s</mi></msub><mi>/</mi><mn>2</mn></mrow><annotation encoding="application/x-tex">f_s/2</annotation></semantics></math> can be represented. A component above that limit does not vanish; it folds back and appears at a false lower frequency (aliasing). An analogue or oversampled anti-aliasing filter must remove it before sampling. Because real filters need room to roll off, analysers commonly use <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>f</mi><mi>s</mi></msub><annotation encoding="application/x-tex">f_s</annotation></semantics></math> = 2.56 × the highest frequency of interest.</p>

<p><strong>Record length <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>T</mi><annotation encoding="application/x-tex">T</annotation></semantics></math> sets the resolution.</strong> The spacing between bins is:</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Δ</mi><mi>f</mi><mo>=</mo><mfrac><msub><mi>f</mi><mi>s</mi></msub><mi>N</mi></mfrac><mo>=</mo><mfrac><mn>1</mn><mi>T</mi></mfrac><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>3</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">\Delta f=\frac{f_s}{N}=\frac{1}{T} \qquad\qquad (3)</annotation></semantics></math></p>

<p>A 1 s record gives 1 Hz bins whatever the sampling rate. Padding the record with zeros draws a smoother curve but does not separate two close lines.</p>

<p><strong>The window controls leakage.</strong> The DFT treats the record as one period of an endless repeating signal. A tone that does not complete a whole number of cycles leaves a step at the join, and its energy spreads into other bins. A Hann window tapers both ends to zero and suppresses this spread. For a tone exactly between two bins, the level about ten bins away falls from −29 dB without a window to −69 dB with a Hann window (Fig. 1c). The cost is a wider main peak. Harris compares the common windows in detail [4].</p>

<div class="figrow one"><figure id="fig-1"><a class="zoom" href="img/fft-envelope-analysis-bearing-diagnostics/fig1.png" target="_blank" rel="noopener"><img src="img/fft-envelope-analysis-bearing-diagnostics/fig1.png" alt="The DFT recovers the waves in a record, and a window limits leakage. (a) The eight samples of Section 2.3; the line is the underlying waveform. (b) Ma" loading="lazy" style="background:#fff;width:100%;max-width:100%"></a><figcaption><b>Figure 1.</b> The DFT recovers the waves in a record, and a window limits leakage. (a) The eight samples of Section 2.3; the line is the underlying waveform. (b) Magnitude of their DFT. (c) Spectrum of a unit-amplitude tone at bin 100.5, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>N</mi><mo>=</mo><mn>4096</mn></mrow><annotation encoding="application/x-tex">N=4096</annotation></semantics></math>.<span class="credit">Chart by the author</span></figcaption></figure></div>

<p><strong>Scaling turns bins into engineering units.</strong> For a windowed record with window <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>w</mi><mrow><mo form="prefix" stretchy="true">[</mo><mi>n</mi><mo form="postfix" stretchy="true">]</mo></mrow></mrow><annotation encoding="application/x-tex">w[n]</annotation></semantics></math>, the single-sided peak amplitude is:</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>A</mi><mrow><mo form="prefix" stretchy="true">[</mo><mi>k</mi><mo form="postfix" stretchy="true">]</mo></mrow><mo>=</mo><mfrac><mrow><mn>2</mn><mspace width="0.167em"></mspace><mrow><mo form="prefix" stretchy="true">|</mo><mi>X</mi><mrow><mo form="prefix" stretchy="true">[</mo><mi>k</mi><mo form="postfix" stretchy="true">]</mo></mrow><mo form="postfix" stretchy="true">|</mo></mrow></mrow><mrow><munder><mo>∑</mo><mi>n</mi></munder><mi>w</mi><mrow><mo form="prefix" stretchy="true">[</mo><mi>n</mi><mo form="postfix" stretchy="true">]</mo></mrow></mrow></mfrac><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>4</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">A[k]=\frac{2\,|X[k]|}{\sum_{n}w[n]} \qquad\qquad (4)</annotation></semantics></math></p>

<p>Divide by <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msqrt><mn>2</mn></msqrt><annotation encoding="application/x-tex">\sqrt2</annotation></semantics></math> for RMS. A tone midway between bins still reads low, by up to 36 % with no window and 15 % with a Hann window. Two instruments with different windows or line spacing can therefore show different peak heights for the same vibration.</p>

## 4. Why the ordinary spectrum misses an early bearing fault

<p>The simplest model of a repeating burst is a high-frequency carrier <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>f</mi><mi>c</mi></msub><annotation encoding="application/x-tex">f_c</annotation></semantics></math> whose amplitude rises and falls at the fault frequency <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>f</mi><mi>d</mi></msub><annotation encoding="application/x-tex">f_d</annotation></semantics></math>, with modulation depth <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>m</mi><annotation encoding="application/x-tex">m</annotation></semantics></math>:</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi><mrow><mo form="prefix" stretchy="true">(</mo><mi>t</mi><mo form="postfix" stretchy="true">)</mo></mrow><mo>=</mo><mrow><mo form="prefix" stretchy="true">[</mo><mn>1</mn><mo>+</mo><mi>m</mi><mo>cos</mo><mn>2</mn><mi>π</mi><msub><mi>f</mi><mi>d</mi></msub><mi>t</mi><mo form="postfix" stretchy="true">]</mo></mrow><mo>cos</mo><mn>2</mn><mi>π</mi><msub><mi>f</mi><mi>c</mi></msub><mi>t</mi><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>5</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">x(t)=\left[1+m\cos 2\pi f_d t\right]\cos 2\pi f_c t \qquad\qquad (5)</annotation></semantics></math></p>

<p>Expanding the product shows what the FFT will find:</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtable><mtr><mtd columnalign="right" style="text-align: right"><mi>x</mi><mrow><mo form="prefix" stretchy="true">(</mo><mi>t</mi><mo form="postfix" stretchy="true">)</mo></mrow><mo>=</mo><mrow></mrow></mtd><mtd columnalign="left" style="text-align: left"><mo>cos</mo><mn>2</mn><mi>π</mi><msub><mi>f</mi><mi>c</mi></msub><mi>t</mi><mo>+</mo><mfrac><mi>m</mi><mn>2</mn></mfrac><mo>cos</mo><mn>2</mn><mi>π</mi><mrow><mo form="prefix" stretchy="true">(</mo><msub><mi>f</mi><mi>c</mi></msub><mo>−</mo><msub><mi>f</mi><mi>d</mi></msub><mo form="postfix" stretchy="true">)</mo></mrow><mi>t</mi></mtd></mtr><mtr><mtd columnalign="right" style="text-align: right"></mtd><mtd columnalign="left" style="text-align: left"><mo>+</mo><mfrac><mi>m</mi><mn>2</mn></mfrac><mo>cos</mo><mn>2</mn><mi>π</mi><mrow><mo form="prefix" stretchy="true">(</mo><msub><mi>f</mi><mi>c</mi></msub><mo>+</mo><msub><mi>f</mi><mi>d</mi></msub><mo form="postfix" stretchy="true">)</mo></mrow><mi>t</mi></mtd></mtr></mtable><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>6</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">\begin{aligned}x(t)={}&amp;\cos 2\pi f_c t+\frac{m}{2}\cos 2\pi (f_c-f_d)t\\ &amp;+\frac{m}{2}\cos 2\pi (f_c+f_d)t\end{aligned} \qquad\qquad (6)</annotation></semantics></math></p>

<p>There are lines at <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>f</mi><mi>c</mi></msub><annotation encoding="application/x-tex">f_c</annotation></semantics></math> and at <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mi>c</mi></msub><mo>±</mo><msub><mi>f</mi><mi>d</mi></msub></mrow><annotation encoding="application/x-tex">f_c\pm f_d</annotation></semantics></math>, but <strong>no line at</strong> <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>f</mi><mi>d</mi></msub><annotation encoding="application/x-tex">f_d</annotation></semantics></math>. The eye sees a pattern repeating <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>f</mi><mi>d</mi></msub><annotation encoding="application/x-tex">f_d</annotation></semantics></math> times a second, yet no sine wave of that frequency is present. The FFT is not failing; it is answering a different question.</p>

<p>Real bearing impacts add three difficulties:</p>

<ul>
<li><strong>The energy is spread.</strong> A train of short impacts produces many lines spaced <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>f</mi><mi>d</mi></msub><annotation encoding="application/x-tex">f_d</annotation></semantics></math> apart across the whole resonance, so each one is small.</li>
<li><strong>Slip smears the lines.</strong> Rolling elements slip slightly, so impact spacing varies at random by a per cent or so [1]. The error matters more at high harmonic numbers. At 4 kHz the lines merge into a hump and their spacing can no longer be read.</li>
<li><strong>The low-frequency region is crowded.</strong> Whatever weak component does exist at <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>f</mi><mi>d</mi></msub><annotation encoding="application/x-tex">f_d</annotation></semantics></math> sits beside shaft harmonics that are far larger.</li>
</ul>

## 5. How envelope analysis works

<p>Envelope analysis discards the carrier and keeps its outline. It has five steps [2], [6].</p>

<p><strong>Step 1. Record the raw waveform.</strong> The sampling rate must cover the resonance, not only the fault frequency. Overall RMS values or a stored low-frequency spectrum cannot be used, because the ringing has already been lost.</p>

<p><strong>Step 2. Band-pass filter around a resonance.</strong> This removes shaft and gear components, which are strong at low frequency, and keeps a region where the impacts stand out from the noise. It does most of the work.</p>

<p><strong>Step 3. Extract the envelope.</strong> The Hilbert transform <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>ℋ</mi><mrow><mo form="prefix" stretchy="true">[</mo><mo>⋅</mo><mo form="postfix" stretchy="true">]</mo></mrow></mrow><annotation encoding="application/x-tex">\mathcal{H}[\cdot]</annotation></semantics></math> shifts every component of the filtered signal <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>x</mi><mi>b</mi></msub><annotation encoding="application/x-tex">x_b</annotation></semantics></math> by 90°. Combining the two gives the analytic signal, whose magnitude is the envelope:</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtable><mtr><mtd columnalign="right" style="text-align: right"><mi>z</mi><mrow><mo form="prefix" stretchy="true">(</mo><mi>t</mi><mo form="postfix" stretchy="true">)</mo></mrow></mtd><mtd columnalign="left" style="text-align: left"><mo>=</mo><msub><mi>x</mi><mi>b</mi></msub><mrow><mo form="prefix" stretchy="true">(</mo><mi>t</mi><mo form="postfix" stretchy="true">)</mo></mrow><mo>+</mo><mi>j</mi><mspace width="0.167em"></mspace><mi>ℋ</mi><mrow><mo form="prefix" stretchy="true">[</mo><msub><mi>x</mi><mi>b</mi></msub><mrow><mo form="prefix" stretchy="true">(</mo><mi>t</mi><mo form="postfix" stretchy="true">)</mo></mrow><mo form="postfix" stretchy="true">]</mo></mrow></mtd></mtr><mtr><mtd columnalign="right" style="text-align: right"><mi>e</mi><mrow><mo form="prefix" stretchy="true">(</mo><mi>t</mi><mo form="postfix" stretchy="true">)</mo></mrow></mtd><mtd columnalign="left" style="text-align: left"><mo>=</mo><mrow><mo form="prefix" stretchy="true">|</mo><mi>z</mi><mrow><mo form="prefix" stretchy="true">(</mo><mi>t</mi><mo form="postfix" stretchy="true">)</mo></mrow><mo form="postfix" stretchy="true">|</mo></mrow><mo>=</mo><msqrt><mrow><msubsup><mi>x</mi><mi>b</mi><mn>2</mn></msubsup><mrow><mo form="prefix" stretchy="true">(</mo><mi>t</mi><mo form="postfix" stretchy="true">)</mo></mrow><mo>+</mo><mi>ℋ</mi><msup><mrow><mo form="prefix" stretchy="true">[</mo><msub><mi>x</mi><mi>b</mi></msub><mrow><mo form="prefix" stretchy="true">(</mo><mi>t</mi><mo form="postfix" stretchy="true">)</mo></mrow><mo form="postfix" stretchy="true">]</mo></mrow><mn>2</mn></msup></mrow></msqrt></mtd></mtr></mtable><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>7</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">\begin{aligned}z(t)&amp;=x_b(t)+j\,\mathcal{H}[x_b(t)]\\ e(t)&amp;=|z(t)|=\sqrt{x_b^2(t)+\mathcal{H}[x_b(t)]^2}\end{aligned} \qquad\qquad (7)</annotation></semantics></math></p>

<p>The idea is the same as <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mo>sin</mo><mn>2</mn></msup><mo>+</mo><msup><mo>cos</mo><mn>2</mn></msup><mo>=</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">\sin^2+\cos^2=1</annotation></semantics></math>. Wherever the carrier is in its cycle, the signal and its 90° copy together give the full amplitude, so the fast oscillation disappears. In software this step itself uses the FFT: transform, set the negative-frequency bins to zero, double the positive ones, and transform back.</p>

<p>For the signal of Section 4, with <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>m</mi><annotation encoding="application/x-tex">m</annotation></semantics></math> below 1, the envelope is:</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>e</mi><mrow><mo form="prefix" stretchy="true">(</mo><mi>t</mi><mo form="postfix" stretchy="true">)</mo></mrow><mo>=</mo><mn>1</mn><mo>+</mo><mi>m</mi><mo>cos</mo><mn>2</mn><mi>π</mi><msub><mi>f</mi><mi>d</mi></msub><mi>t</mi><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>8</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">e(t)=1+m\cos 2\pi f_d t \qquad\qquad (8)</annotation></semantics></math></p>

<p>The fault frequency that was missing from <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>x</mi><mrow><mo form="prefix" stretchy="true">(</mo><mi>t</mi><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">x(t)</annotation></semantics></math> is now an ordinary sine wave.</p>

<p>Older analogue instruments rectified the signal and smoothed it. Rectification approximates the envelope but leaves residue at twice the carrier frequency, so it needs the low-pass filter of Step 4. Many modern programs use the squared envelope <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mi>e</mi><mn>2</mn></msup><mrow><mo form="prefix" stretchy="true">(</mo><mi>t</mi><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">e^2(t)</annotation></semantics></math>, which avoids the distortion that the square root adds.</p>

<p><strong>Step 4. Low-pass filter and reduce the data rate.</strong> Only frequencies up to a few harmonics of the fault are needed, typically below 1 kHz. Filtering first prevents aliasing when samples are dropped.</p>

<p><strong>Step 5. Remove the mean and take the FFT.</strong> The mean carries no repetition information and would leave a large line at 0 Hz. The result is the envelope spectrum. Its resolution is still <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1</mn><mi>/</mi><mi>T</mi></mrow><annotation encoding="application/x-tex">1/T</annotation></semantics></math>, so the record must be long enough to separate the fault line from nearby shaft harmonics.</p>

### 5.1 How a 3000 to 5400 Hz band yields a 107 Hz line

<p>The fault frequency is present in the band as the <strong>spacing</strong> between lines, not as a line of its own. In the example of Section 6, impacts repeat 107 times a second and excite a resonance at 4200 Hz. With perfectly regular impacts, the spectrum near the resonance has lines at multiples of 107 Hz (Table 2).</p>

<div class="tcap"><b>Table 2.</b> Spectral lines inside the band for impacts at 107 Hz</div>

<table>

<thead>
<tr class="header">
<th>Multiple of 107 Hz</th>
<th>Frequency (Hz)</th>
<th>Gap from previous line (Hz)</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>38</td>
<td>4066</td>
<td>–</td>
</tr>
<tr class="even">
<td>39</td>
<td>4173</td>
<td>107</td>
</tr>
<tr class="odd">
<td>40</td>
<td>4280</td>
<td>107</td>
</tr>
<tr class="even">
<td>41</td>
<td>4387</td>
<td>107</td>
</tr>
</tbody>
</table>

<p>Filtering only selects these lines; it cannot create a new frequency. The envelope step can, because it is nonlinear. Squaring shows this most simply. For two neighbouring lines with phases <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>a</mi><mo>=</mo><mn>2</mn><mi>π</mi><mrow><mo form="prefix" stretchy="true">(</mo><mn>4280</mn><mo form="postfix" stretchy="true">)</mo></mrow><mi>t</mi></mrow><annotation encoding="application/x-tex">a=2\pi(4280)t</annotation></semantics></math> and <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>b</mi><mo>=</mo><mn>2</mn><mi>π</mi><mrow><mo form="prefix" stretchy="true">(</mo><mn>4173</mn><mo form="postfix" stretchy="true">)</mo></mrow><mi>t</mi></mrow><annotation encoding="application/x-tex">b=2\pi(4173)t</annotation></semantics></math>:</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtable><mtr><mtd columnalign="right" style="text-align: right"><msup><mrow><mo form="prefix" stretchy="true">(</mo><mo>cos</mo><mi>a</mi><mo>+</mo><mo>cos</mo><mi>b</mi><mo form="postfix" stretchy="true">)</mo></mrow><mn>2</mn></msup><mo>=</mo><mrow></mrow></mtd><mtd columnalign="left" style="text-align: left"><mn>1</mn><mo>+</mo><mfrac displaystyle="false"><mn>1</mn><mn>2</mn></mfrac><mo>cos</mo><mn>2</mn><mi>a</mi><mo>+</mo><mfrac displaystyle="false"><mn>1</mn><mn>2</mn></mfrac><mo>cos</mo><mn>2</mn><mi>b</mi></mtd></mtr><mtr><mtd columnalign="right" style="text-align: right"></mtd><mtd columnalign="left" style="text-align: left"><mo>+</mo><mo>cos</mo><mrow><mo form="prefix" stretchy="true">(</mo><mi>a</mi><mo>+</mo><mi>b</mi><mo form="postfix" stretchy="true">)</mo></mrow><mo>+</mo><mo>cos</mo><mrow><mo form="prefix" stretchy="true">(</mo><mi>a</mi><mo>−</mo><mi>b</mi><mo form="postfix" stretchy="true">)</mo></mrow></mtd></mtr></mtable><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>9</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">\begin{aligned}(\cos a+\cos b)^2={}&amp;1+\tfrac{1}{2}\cos 2a+\tfrac{1}{2}\cos 2b\\ &amp;+\cos(a+b)+\cos(a-b)\end{aligned} \qquad\qquad (9)</annotation></semantics></math></p>

<p>The last term oscillates at 4280 − 4173 = 107 Hz and is kept. The double and sum terms lie near 8400 Hz and are removed by the low-pass filter, or cancelled when the Hilbert transform is used. The constant is the mean, which Step 5 subtracts.</p>

<p>Every neighbouring pair in the band contributes at the same 107 Hz, so together they build one strong line. Pairs two and three lines apart give 214 Hz and 321 Hz, the second and third harmonics of BPFO. The envelope is the square root of the squared envelope, so its lines fall at the same frequencies, with different heights. Slip blurs the individual lines in the raw spectrum, but the average impact rate survives in the envelope.</p>

## 6. Simulated demonstration

### 6.1 The test signal

<p>The signal is synthetic, so the right answer is known in advance. It is not measured data. An 8 s record was generated at 25 600 samples per second with the contents of Table 3. The 107 Hz fault frequency and 30 Hz shaft speed match the example in [6].</p>

<div class="tcap"><b>Table 3.</b> Contents of the simulated signal</div>

<table>


<thead>
<tr class="header">
<th>Component</th>
<th>Setting</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Shaft, 1× / 2× / 3× of 30 Hz</td>
<td>1.0 / 0.4 / 0.2 g</td>
</tr>
<tr class="even">
<td>Gear mesh at 690 Hz, with sidebands and second harmonic</td>
<td>0.6 g, 0.15 g, 0.25 g</td>
</tr>
<tr class="odd">
<td>Random noise</td>
<td>0.15 g RMS</td>
</tr>
<tr class="even">
<td>Bearing</td>
<td>9 balls, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mrow><mo form="prefix" stretchy="true">(</mo><mi>d</mi><mi>/</mi><mi>D</mi><mo form="postfix" stretchy="true">)</mo></mrow><mo>cos</mo><mi>φ</mi><mo>=</mo><mn>0.2074</mn></mrow><annotation encoding="application/x-tex">(d/D)\cos\varphi=0.2074</annotation></semantics></math></td>
</tr>
<tr class="odd">
<td>Resonance excited by each impact</td>
<td>4200 Hz, 4 % damping</td>
</tr>
<tr class="even">
<td>Outer race impacts</td>
<td>0.5 g initial amplitude, 107.0 Hz, 1 % random slip</td>
</tr>
<tr class="odd">
<td>Inner race impacts</td>
<td>0.7 g peak, 163.0 Hz, 1 % slip, strength varying once per turn</td>
</tr>
</tbody>
</table>

### 6.2 What the raw spectrum shows

<p>The outer race fault changes the overall level from 0.926 g to 0.929 g RMS, which no alarm would notice. The waveform looks like shaft and gear vibration (Fig. 2a). The spectrum has a low hump near 4200 Hz, which says that something is exciting a resonance but not what (Fig. 2b). The BPFO line is 0.004 g beside a shaft line of 1.0 g, a difference of 48 dB (Fig. 2c).</p>

<p>The line is not absent. It stands 16 dB above its local floor in this clean 8 s record, and a log scale would reveal it to someone who knew where to look. The healthy record, however, has noise peaks 9 dB above the floor at the same place, so the margin is small.</p>

<div class="figrow one"><figure id="fig-2"><a class="zoom" href="img/fft-envelope-analysis-bearing-diagnostics/fig2.png" target="_blank" rel="noopener"><img src="img/fft-envelope-analysis-bearing-diagnostics/fig2.png" alt="The raw signal hides the outer race fault. (a) First 100 ms of the waveform. (b) Full spectrum, log scale; the shaded area is the demodulation band us" loading="lazy" style="background:#fff;width:100%;max-width:100%"></a><figcaption><b>Figure 2.</b> The raw signal hides the outer race fault. (a) First 100 ms of the waveform. (b) Full spectrum, log scale; the shaded area is the demodulation band used later. (c) Low-frequency region, linear scale. Simulated data, 8 s record, Hann window.<span class="credit">Chart by the author</span></figcaption></figure></div>

### 6.3 What the envelope shows

<p>After filtering from 3000 to 5400 Hz, one burst appears every 9.3 ms, which is 1/107 s (Fig. 3). The envelope spectrum then shows BPFO and its harmonics, and the healthy signal shows nothing (Fig. 4a, b). Table 4 gives the line heights.</p>

<div class="figrow one"><figure id="fig-3"><a class="zoom" href="img/fft-envelope-analysis-bearing-diagnostics/fig3.png" target="_blank" rel="noopener"><img src="img/fft-envelope-analysis-bearing-diagnostics/fig3.png" alt="Band-pass filtering uncovers the impacts, and the envelope traces them. (a) A 60 ms section of the raw signal. (b) The same section after filtering, w" loading="lazy" style="background:#fff;width:100%;max-width:100%"></a><figcaption><b>Figure 3.</b> Band-pass filtering uncovers the impacts, and the envelope traces them. (a) A 60 ms section of the raw signal. (b) The same section after filtering, with its envelope. Simulated outer race fault.<span class="credit">Chart by the author</span></figcaption></figure></div>

<div class="figrow one"><figure id="fig-4"><a class="zoom" href="img/fft-envelope-analysis-bearing-diagnostics/fig4.png" target="_blank" rel="noopener"><img src="img/fft-envelope-analysis-bearing-diagnostics/fig4.png" alt="Envelope spectra separate the three conditions. (a) Healthy. (b) Outer race fault. (c) Inner race fault. Same band (3000 to 5400 Hz) and same scale in" loading="lazy" style="background:#fff;width:100%;max-width:100%"></a><figcaption><b>Figure 4.</b> Envelope spectra separate the three conditions. (a) Healthy. (b) Outer race fault. (c) Inner race fault. Same band (3000 to 5400 Hz) and same scale in all panels; simulated data.<span class="credit">Chart by the author</span></figcaption></figure></div>

<div class="tcap"><b>Table 4.</b> Line heights in the two spectra</div>

<table>


<thead>
<tr class="header">
<th>Signal and line</th>
<th>Raw spectrum, dB above local floor</th>
<th>Envelope spectrum, dB above local floor</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Healthy, at 107 Hz</td>
<td>9.2</td>
<td>5.6</td>
</tr>
<tr class="even">
<td>Outer race, BPFO 107 Hz</td>
<td>16.4</td>
<td>35.5</td>
</tr>
<tr class="odd">
<td>Outer race, 2× BPFO</td>
<td>10.8</td>
<td>31.1</td>
</tr>
<tr class="even">
<td>Outer race, 3× BPFO</td>
<td>9.6</td>
<td>23.9</td>
</tr>
<tr class="odd">
<td>Inner race, BPFI 163 Hz</td>
<td>15.0</td>
<td>36.2</td>
</tr>
<tr class="even">
<td>Inner race, BPFI − 30 Hz</td>
<td>11.0</td>
<td>33.3</td>
</tr>
<tr class="odd">
<td>Inner race, BPFI + 30 Hz</td>
<td>10.8</td>
<td>32.1</td>
</tr>
</tbody>
</table>

<p>In Table 4, the local floor is the median level within 12 Hz of the line. The BPFO line in the envelope is 40 times its healthy value (0.046 g against 0.0011 g).</p>

<p>The higher BPFO harmonics are lower and wider than the first. This is the effect of slip described in Section 4. The inner race signal has sidebands at shaft speed and a line at 1× shaft, because the defect turns with the shaft and is struck hardest once per turn, in the load zone (Fig. 4c).</p>

### 6.4 What happens when the band is wrong

<p>The same faulty signal was analysed again with a 1000 Hz band moved from 1000 to 11 000 Hz. The BPFO line is 36 dB above the floor with the band at 4000 Hz. From 7000 Hz upward it cannot be told from the healthy signal (Fig. 5). A clean envelope spectrum from an unsuitable band therefore proves nothing about the bearing.</p>

<div class="figrow one"><figure id="fig-5"><a class="zoom" href="img/fft-envelope-analysis-bearing-diagnostics/fig5.png" target="_blank" rel="noopener"><img src="img/fft-envelope-analysis-bearing-diagnostics/fig5.png" alt="Height of the BPFO line above the local floor against the centre of the demodulation band. One simulated record per condition; the healthy curve shows" loading="lazy" style="background:#fff;width:100%;max-width:100%"></a><figcaption><b>Figure 5.</b> Height of the BPFO line above the local floor against the centre of the demodulation band. One simulated record per condition; the healthy curve shows what noise alone gives.<span class="credit">Chart by the author</span></figcaption></figure></div>

## 7. Choosing settings and reading the result

### 7.1 Settings

<div class="tcap"><b>Table 5.</b> Settings for envelope analysis</div>

<table>


<thead>
<tr class="header">
<th>Setting</th>
<th>Guidance</th>
<th>Reason</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Sampling rate</td>
<td>At least 2.56 × the top of the demodulation band</td>
<td>Twice the resonance frequency is only the theoretical limit and leaves no room for the filter</td>
</tr>
<tr class="even">
<td>Band centre</td>
<td>On a resonance excited by the impacts; compare several bands</td>
<td>Section 6.4</td>
</tr>
<tr class="odd">
<td>Bandwidth</td>
<td>Wider than the highest envelope frequency wanted, e.g. above 3 × BPFI for three harmonics</td>
<td>An envelope line at <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>F</mi><annotation encoding="application/x-tex">F</annotation></semantics></math> comes from pairs of components <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>F</mi><annotation encoding="application/x-tex">F</annotation></semantics></math> apart, and both must be inside the band</td>
</tr>
<tr class="even">
<td>Record length</td>
<td>At least <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1</mn><mi>/</mi><mi>Δ</mi><mi>f</mi></mrow><annotation encoding="application/x-tex">1/\Delta f</annotation></semantics></math>; 10 s or more when 0.1 Hz resolution is needed</td>
<td>Close lines at low speed</td>
</tr>
<tr class="odd">
<td>Sensor mounting</td>
<td>Stud or thin adhesive for bands of several kHz</td>
<td>A soft mount filters out the ringing</td>
</tr>
</tbody>
</table>

<p>Table 5 summarises the settings. The resonance can be found from a bump test, from a hump in the raw spectrum, or by computation. The fast kurtogram searches combinations of centre frequency and bandwidth for the one with the highest kurtosis, which is a measure of impulsiveness [5]. It can also lock on to a single random knock, so its choice should be checked.</p>

### 7.2 Fault frequencies

<p>For <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>n</mi><annotation encoding="application/x-tex">n</annotation></semantics></math> rolling elements of diameter <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>d</mi><annotation encoding="application/x-tex">d</annotation></semantics></math> on pitch diameter <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>D</mi><annotation encoding="application/x-tex">D</annotation></semantics></math>, contact angle <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>φ</mi><annotation encoding="application/x-tex">\varphi</annotation></semantics></math>, a fixed outer race and shaft speed <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>f</mi><mi>r</mi></msub><annotation encoding="application/x-tex">f_r</annotation></semantics></math>:</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtable><mtr><mtd columnalign="right" style="text-align: right"><mrow><mi mathvariant="normal">B</mi><mi mathvariant="normal">P</mi><mi mathvariant="normal">F</mi><mi mathvariant="normal">O</mi></mrow></mtd><mtd columnalign="left" style="text-align: left"><mo>=</mo><mfrac displaystyle="false"><mi>n</mi><mn>2</mn></mfrac><msub><mi>f</mi><mi>r</mi></msub><mrow><mo form="prefix" stretchy="true">(</mo><mn>1</mn><mo>−</mo><mfrac displaystyle="false"><mi>d</mi><mi>D</mi></mfrac><mo>cos</mo><mi>φ</mi><mo form="postfix" stretchy="true">)</mo></mrow></mtd></mtr><mtr><mtd columnalign="right" style="text-align: right"><mrow><mi mathvariant="normal">B</mi><mi mathvariant="normal">P</mi><mi mathvariant="normal">F</mi><mi mathvariant="normal">I</mi></mrow></mtd><mtd columnalign="left" style="text-align: left"><mo>=</mo><mfrac displaystyle="false"><mi>n</mi><mn>2</mn></mfrac><msub><mi>f</mi><mi>r</mi></msub><mrow><mo form="prefix" stretchy="true">(</mo><mn>1</mn><mo>+</mo><mfrac displaystyle="false"><mi>d</mi><mi>D</mi></mfrac><mo>cos</mo><mi>φ</mi><mo form="postfix" stretchy="true">)</mo></mrow></mtd></mtr><mtr><mtd columnalign="right" style="text-align: right"><mrow><mi mathvariant="normal">F</mi><mi mathvariant="normal">T</mi><mi mathvariant="normal">F</mi></mrow></mtd><mtd columnalign="left" style="text-align: left"><mo>=</mo><mfrac displaystyle="false"><mn>1</mn><mn>2</mn></mfrac><msub><mi>f</mi><mi>r</mi></msub><mrow><mo form="prefix" stretchy="true">(</mo><mn>1</mn><mo>−</mo><mfrac displaystyle="false"><mi>d</mi><mi>D</mi></mfrac><mo>cos</mo><mi>φ</mi><mo form="postfix" stretchy="true">)</mo></mrow></mtd></mtr><mtr><mtd columnalign="right" style="text-align: right"><mrow><mi mathvariant="normal">B</mi><mi mathvariant="normal">S</mi><mi mathvariant="normal">F</mi></mrow></mtd><mtd columnalign="left" style="text-align: left"><mo>=</mo><mfrac displaystyle="false"><mi>D</mi><mrow><mn>2</mn><mi>d</mi></mrow></mfrac><msub><mi>f</mi><mi>r</mi></msub><mrow><mo form="prefix" stretchy="true">[</mo><mn>1</mn><mo>−</mo><msup><mrow><mo form="prefix" stretchy="true">(</mo><mfrac displaystyle="false"><mi>d</mi><mi>D</mi></mfrac><mo>cos</mo><mi>φ</mi><mo form="postfix" stretchy="true">)</mo></mrow><mn>2</mn></msup><mo form="postfix" stretchy="true">]</mo></mrow></mtd></mtr></mtable><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>10</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">\begin{aligned}\mathrm{BPFO}&amp;=\tfrac{n}{2}f_r\left(1-\tfrac{d}{D}\cos\varphi\right)\\ \mathrm{BPFI}&amp;=\tfrac{n}{2}f_r\left(1+\tfrac{d}{D}\cos\varphi\right)\\ \mathrm{FTF}&amp;=\tfrac{1}{2}f_r\left(1-\tfrac{d}{D}\cos\varphi\right)\\ \mathrm{BSF}&amp;=\tfrac{D}{2d}f_r\left[1-\left(\tfrac{d}{D}\cos\varphi\right)^2\right]\end{aligned} \qquad\qquad (10)</annotation></semantics></math></p>

<p>A useful check is BPFO + BPFI = <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>n</mi><msub><mi>f</mi><mi>r</mi></msub></mrow><annotation encoding="application/x-tex">n f_r</annotation></semantics></math>. In the simulation, 107 + 163 = 9 × 30 = 270 Hz. These formulas assume pure rolling, so a real line can sit a per cent or so away. Table 6 lists the pattern expected for each defect.</p>

<div class="tcap"><b>Table 6.</b> Typical envelope-spectrum patterns</div>

<table>


<thead>
<tr class="header">
<th>Defect</th>
<th>Main line</th>
<th>Typical companions</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Outer race, fixed</td>
<td>BPFO</td>
<td>Harmonics; few or no sidebands when the load is steady</td>
</tr>
<tr class="even">
<td>Inner race, rotating</td>
<td>BPFI</td>
<td>Harmonics, each with sidebands at <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>±</mo><msub><mi>f</mi><mi>r</mi></msub></mrow><annotation encoding="application/x-tex">\pm f_r</annotation></semantics></math></td>
</tr>
<tr class="odd">
<td>Rolling element</td>
<td>BSF, often stronger at 2 × BSF</td>
<td>Sidebands at ± FTF</td>
</tr>
<tr class="even">
<td>Cage</td>
<td>FTF</td>
<td>Low-frequency lines; often seen as modulation of other lines</td>
</tr>
</tbody>
</table>

### 7.3 A working sequence

<p>Commercial tools follow the same logic. The ThingsBoard Trendz Analyzer, for example, offers the waveform, its spectrum and its envelope spectrum as three views of one sample, with markers for BPFO, BPFI, BSF and FTF [7]. In any such tool:</p>

<ol type="1">
<li>Check the waveform for clipping, dropouts or a loose sensor.</li>
<li>Confirm shaft speed from the 1× line. If speed is wrong, every fault marker is wrong.</li>
<li>Read the ordinary spectrum for unbalance, misalignment, looseness and gear faults.</li>
<li>Open the envelope spectrum and compare it with one fault frequency at a time.</li>
<li>Require harmonics, and the expected sidebands, before naming a defect.</li>
<li>Trend the line over several samples taken at the same speed, load and band.</li>
</ol>

## 8. Limitations and common errors

<ul>
<li><strong>Not every envelope line is a bearing fault.</strong> Gear impacts, rubbing seals, loose parts and cavitation also repeat. The line must match the calculated geometry.</li>
<li><strong>Gears can fill the band.</strong> In a gearbox, mesh harmonics may reach the resonance region. Removing the shaft-synchronous part of the signal before demodulation helps, because bearing impacts slip and gear mesh does not [1].</li>
<li><strong>Changing speed smears the lines.</strong> The record should be resampled to equal shaft angles (order tracking) when speed drifts by more than about one bin during the record.</li>
<li><strong>Very high speed weakens the method.</strong> Each burst must decay before the next one arrives. In the simulation the ringing falls to 37 % in about 0.9 ms against a spacing of 9.3 ms. When the two times become similar, the bursts merge and the envelope flattens.</li>
<li><strong>Amplitude is not defect size.</strong> The line height depends on band, sensor path, load and speed. As damage spreads, impacts become less regular and the line may even fall.</li>
<li><strong>The early-warning period is uncertain.</strong> One vendor article puts the gain over ordinary spectra at 2 to 6 months [6], but gives no supporting data. Lead time should be established from the history of the machine concerned.</li>
<li><strong>This demonstration is idealised.</strong> It has one resonance, steady speed and steady noise. Real margins will usually be smaller than those in Section 6.</li>
</ul>

## 9. Conclusions

<ol type="1">
<li>The FFT is an exact and fast way to compute the DFT. It matches the record against sine waves, and by splitting the record repeatedly it cuts <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msup><mi>N</mi><mn>2</mn></msup><annotation encoding="application/x-tex">N^2</annotation></semantics></math> multiplications to <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mrow><mo form="prefix" stretchy="true">(</mo><mi>N</mi><mi>/</mi><mn>2</mn><mo form="postfix" stretchy="true">)</mo></mrow><msub><mo>log</mo><mn>2</mn></msub><mi>N</mi></mrow><annotation encoding="application/x-tex">(N/2)\log_2 N</annotation></semantics></math>.</li>
<li>A repeating burst of high-frequency vibration puts its energy at the carrier and its sidebands. The repetition rate itself need not appear in the ordinary spectrum.</li>
<li>Envelope analysis filters around a resonance, takes the outline of the signal, and applies the same FFT to it. The repetition rate then appears directly.</li>
<li>In the simulation, the BPFO line rose from 16 dB above the local floor in the raw spectrum to 35.5 dB in the envelope spectrum, while overall RMS changed by 0.3 %.</li>
<li>The result depends on the demodulation band. With an unsuitable band, a faulty bearing looked healthy.</li>
<li>The two spectra answer different questions and should be used together: the ordinary spectrum for shaft and gear faults, the envelope spectrum for repeating impacts.</li>
</ol>

## Acknowledgement

<p>The author acknowledges the assistance of Claude, a large language model by Anthropic, in drafting the text and preparing the simulation and figures.</p>

## References

1. R. B. Randall and J. Antoni, “Rolling element bearing diagnostics—A tutorial,” <em>Mechanical Systems and Signal Processing</em>, vol. 25, no. 2, pp. 485–520, 2011. Online: <a class="uri" href="https://typeset.io/papers/rolling-element-bearing-diagnostics-a-tutorial-5ekh08mjq0">https://typeset.io/papers/rolling-element-bearing-diagnostics-a-tutorial-5ekh08mjq0</a>
2. P. D. McFadden and J. D. Smith, “Vibration monitoring of rolling element bearings by the high-frequency resonance technique — a review,” <em>Tribology International</em>, vol. 17, no. 1, pp. 3–10, 1984. Online: <a class="uri" href="https://scilit.net/publications/8621c37f074df4ac4554def78715849b">https://scilit.net/publications/8621c37f074df4ac4554def78715849b</a>
3. J. W. Cooley and J. W. Tukey, “An algorithm for the machine calculation of complex Fourier series,” <em>Mathematics of Computation</em>, vol. 19, pp. 297–301, 1965. <a href="https://doi.org/10.1090/S0025-5718-1965-0178586-1">doi:10.1090/S0025-5718-1965-0178586-1</a>
4. F. J. Harris, “On the use of windows for harmonic analysis with the discrete Fourier transform,” <em>Proceedings of the IEEE</em>, vol. 66, no. 1, pp. 51–83, 1978. <a href="https://doi.org/10.1109/PROC.1978.10837">doi:10.1109/PROC.1978.10837</a>
5. J. Antoni, “Fast computation of the kurtogram for the detection of transient faults,” <em>Mechanical Systems and Signal Processing</em>, vol. 21, no. 1, pp. 108–124, 2007. <a href="https://doi.org/10.1016/j.ymssp.2005.12.002">doi:10.1016/j.ymssp.2005.12.002</a>
6. IoT Bearings, “Envelope analysis in bearing diagnostics: How it works and why it matters,” Fault Ledger, 2026. Online: <a class="uri" href="https://iotbearings.com/envelope-analysis-bearing-diagnostics-how-it-works/">https://iotbearings.com/envelope-analysis-bearing-diagnostics-how-it-works/</a>, accessed 1 January 2027.
7. ThingsBoard, “Vibration Analyzer: Waveform, FFT & Envelope,” Trendz Analytics documentation, 2026. Online: <a class="uri" href="https://thingsboard.io/docs/trendz/vibration/interface/analyzer-tab/">https://thingsboard.io/docs/trendz/vibration/interface/analyzer-tab/</a>, accessed 1 January 2027.

## Appendix: core Python code

<p>These two functions perform the whole analysis. They need NumPy and SciPy, and are taken from <code>fft_envelope_demo.py</code>, version 1.1.0. The full script generates the test signals, prints the values in Section 6 and draws Figs. 1 to 5. It can be downloaded from the online version of this paper.</p>

<div class="sourceCode" id="cb1"><pre class="sourceCode python"><code class="sourceCode python"><span id="cb1-1"><a aria-hidden="true" href="#cb1-1" tabindex="-1"></a><span class="im">import</span> numpy <span class="im">as</span> np</span>
<span id="cb1-2"><a aria-hidden="true" href="#cb1-2" tabindex="-1"></a><span class="im">from</span> scipy.signal <span class="im">import</span> butter, sosfiltfilt, hilbert</span>
<span id="cb1-3"><a aria-hidden="true" href="#cb1-3" tabindex="-1"></a></span>
<span id="cb1-4"><a aria-hidden="true" href="#cb1-4" tabindex="-1"></a>FS <span class="op">=</span> <span class="dv">25600</span>           <span class="co"># sampling rate, Hz</span></span>
<span id="cb1-5"><a aria-hidden="true" href="#cb1-5" tabindex="-1"></a>BAND <span class="op">=</span> (<span class="fl">3000.0</span>, <span class="fl">5400.0</span>)  <span class="co"># demodulation band, Hz</span></span>
<span id="cb1-6"><a aria-hidden="true" href="#cb1-6" tabindex="-1"></a></span>
<span id="cb1-7"><a aria-hidden="true" href="#cb1-7" tabindex="-1"></a><span class="kw">def</span> amp_spectrum(x):</span>
<span id="cb1-8"><a aria-hidden="true" href="#cb1-8" tabindex="-1"></a>    <span class="co">"""Single-sided peak-amplitude spectrum, Hann window, mean removed."""</span></span>
<span id="cb1-9"><a aria-hidden="true" href="#cb1-9" tabindex="-1"></a>    w <span class="op">=</span> np.hanning(x.size)</span>
<span id="cb1-10"><a aria-hidden="true" href="#cb1-10" tabindex="-1"></a>    X <span class="op">=</span> np.fft.rfft((x <span class="op">-</span> x.mean()) <span class="op">*</span> w)</span>
<span id="cb1-11"><a aria-hidden="true" href="#cb1-11" tabindex="-1"></a>    <span class="cf">return</span> np.fft.rfftfreq(x.size, <span class="dv">1</span> <span class="op">/</span> FS), <span class="dv">2</span> <span class="op">*</span> np.<span class="bu">abs</span>(X) <span class="op">/</span> w.<span class="bu">sum</span>()</span>
<span id="cb1-12"><a aria-hidden="true" href="#cb1-12" tabindex="-1"></a></span>
<span id="cb1-13"><a aria-hidden="true" href="#cb1-13" tabindex="-1"></a><span class="kw">def</span> envelope(x, band<span class="op">=</span>BAND):</span>
<span id="cb1-14"><a aria-hidden="true" href="#cb1-14" tabindex="-1"></a>    <span class="co">"""Band-pass (zero phase), then magnitude of the analytic signal."""</span></span>
<span id="cb1-15"><a aria-hidden="true" href="#cb1-15" tabindex="-1"></a>    sos <span class="op">=</span> butter(<span class="dv">4</span>, band, btype<span class="op">=</span><span class="st">"bandpass"</span>, fs<span class="op">=</span>FS, output<span class="op">=</span><span class="st">"sos"</span>)</span>
<span id="cb1-16"><a aria-hidden="true" href="#cb1-16" tabindex="-1"></a>    <span class="cf">return</span> np.<span class="bu">abs</span>(hilbert(sosfiltfilt(sos, x)))</span>
<span id="cb1-17"><a aria-hidden="true" href="#cb1-17" tabindex="-1"></a></span>
<span id="cb1-18"><a aria-hidden="true" href="#cb1-18" tabindex="-1"></a><span class="co"># f, raw = amp_spectrum(x)             ordinary spectrum</span></span>
<span id="cb1-19"><a aria-hidden="true" href="#cb1-19" tabindex="-1"></a><span class="co"># f, env = amp_spectrum(envelope(x))   envelope spectrum</span></span></code></pre></div>

<p>Step 4 of Section 5 is omitted here because the data rate is not reduced, so no aliasing can occur.</p>
