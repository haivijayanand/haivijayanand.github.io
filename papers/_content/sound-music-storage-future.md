<style>
.tcap{font-family:Inter,system-ui,sans-serif;font-size:13.5px;color:var(--ink-soft);margin:22px auto 6px}
.eqn{text-align:center;font-size:1.05em;margin:14px 0;overflow-x:auto}
</style>

## Abstract

<p>Sound is a travelling disturbance of pressure in a medium, so small that the quietest audible tone at 1 kHz moves air molecules by about a tenth of an atomic diameter, yet able to carry speech, music and memory across generations. This paper sets out, for the engineer and the general reader, what sound is physically and perceptually; how musical instruments produce it, from 40 000-year-old bone flutes to synthesisers, with the Indian and Western systems of classifying instruments side by side; and how humanity has stored music: first in memory and oral tradition, then in notation and pinned cylinders, then from 1877 as physical traces on foil, wax, shellac, vinyl and magnetic tape, and from the 1970s as numbers on discs, files and servers. Each storage step is examined through its governing engineering limit—groove velocity and stylus size, tape wavelength and head gap, sampling rate and word length, and perceptual masking. The state of the field in 2025–26 is reviewed: recorded-music revenue of US$ 31.7 billion growing for an eleventh year with streaming at 69.6%, a 19-year vinyl revival, lossless streaming reaching the mass market, Bluetooth LE Audio and Auracast broadcast, and generative AI, which by June 2026 supplied more than half of the new tracks uploaded daily to one major streaming service while the labels moved from lawsuits to licences. Eight worked calculations quantify the physics, from the 74 N tension of a guitar string to the 2.2 petabytes needed to hold a 100-million-track library losslessly, about 10 mg if written in DNA. The paper closes with future possibilities—neural codecs at a few kilobits per second, sound-field reproduction, provenance standards for synthetic music, and glass and DNA archives—and the risks of a culture that streams rather than keeps.</p>

<p><b>Index Terms</b>—Acoustics, musical instruments, sound recording, phonograph, magnetic tape, vinyl, digital audio, PCM, perceptual coding, streaming, spatial audio, LE Audio, generative AI music, DNA data storage, audio preservation.</p>

## 1. Introduction

<p>For almost all of human history a piece of music existed only while it was being played. When the last note died away, the performance survived only in the memory of those who heard it. Music could be taught, and from about 3 400 years ago partly written down, but the sound itself—the voice of a particular singer, the touch of a particular player—could not be kept. That changed in 1877, when Thomas Edison spoke into a horn and a needle cut his words into a sheet of tinfoil. In the 150 years since, the storage of sound has passed through more than a dozen media, each one cheaper, longer-playing or more faithful than the last, and each one shaping what music was made, how it was sold and who could hear it.</p>

<p>This paper traces that story from first principles. Section 2 asks what sound is, physically and as perceived. Section 3 describes how instruments make musical sound and how cultures have classified them. Section 4 covers the storage of music before recording: memory, notation and mechanical programmes. Sections 5 and 6 examine analogue and digital recording, each through the engineering limit that governed it. Section 7 reviews current trends to late 2026, Section 8 collects worked calculations, and Section 9 considers future possibilities and risks. Facts about recent markets and products are taken from the sources cited; historical dates are the commonly accepted ones, and performance figures for old formats are marked as indicative.</p>

## 2. What Is Sound?

### 2.1 A mechanical wave

<p>Sound is a mechanical wave: a small, travelling disturbance of pressure and particle motion in an elastic medium such as air, water or steel. Molecules do not travel with the sound; each oscillates about its rest position and passes the disturbance to its neighbours. In a fluid the wave is longitudinal (particles move along the direction of travel). For small disturbances the acoustic pressure <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>p</mi><annotation encoding="application/x-tex">p</annotation></semantics></math> obeys the linear wave equation [1] </p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mfrac><mrow><msup><mi>∂</mi><mn>2</mn></msup><mi>p</mi></mrow><mrow><mi>∂</mi><msup><mi>t</mi><mn>2</mn></msup></mrow></mfrac><mo>=</mo><msup><mi>c</mi><mn>2</mn></msup><msup><mi>∇</mi><mn>2</mn></msup><mi>p</mi><mo>,</mo></mrow><annotation encoding="application/x-tex">\frac{\partial^2 p}{\partial t^2} = c^2 \nabla^2 p ,</annotation></semantics></math> &nbsp;&nbsp;&nbsp;(1)</p>

<p> where <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>c</mi><annotation encoding="application/x-tex">c</annotation></semantics></math> is the speed of sound. In an ideal gas the compressions are fast enough to be adiabatic, so </p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>c</mi><mo>=</mo><msqrt><mfrac><mrow><mi>γ</mi><mi>R</mi><mi>T</mi></mrow><mi>M</mi></mfrac></msqrt><mo>≈</mo><mn>331.3</mn><msqrt><mrow><mn>1</mn><mo>+</mo><mfrac><mi>θ</mi><mn>273.15</mn></mfrac></mrow></msqrt><mspace width="0.222em"></mspace><mspace width="0.222em"></mspace><mtext mathvariant="normal">m/s</mtext><mo>,</mo></mrow><annotation encoding="application/x-tex">c = \sqrt{\frac{\gamma R T}{M}} \approx 331.3\sqrt{1+\frac{\theta}{273.15}}\ \ \text{m/s},</annotation></semantics></math> &nbsp;&nbsp;&nbsp;(2)</p>

<p> with <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>γ</mi><annotation encoding="application/x-tex">\gamma</annotation></semantics></math> the ratio of specific heats, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>R</mi><annotation encoding="application/x-tex">R</annotation></semantics></math> the gas constant, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>T</mi><annotation encoding="application/x-tex">T</annotation></semantics></math> the absolute temperature, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>M</mi><annotation encoding="application/x-tex">M</annotation></semantics></math> the molar mass and <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>θ</mi><annotation encoding="application/x-tex">\theta</annotation></semantics></math> the temperature in °C. At 20 °C, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>c</mi><mo>=</mo><mn>343</mn></mrow><annotation encoding="application/x-tex">c = 343</annotation></semantics></math> m/s. Sound travels faster in liquids and solids because they are far stiffer relative to their density (Table 1); in a vacuum it does not travel at all.</p>

<div class="tcap"><b>Table 1.</b> Speed of sound in common media (approximate)</div>

<table>

<thead>
<tr class="header">
<th style="text-align: left;">Medium</th>
<th style="text-align: right;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>c</mi><annotation encoding="application/x-tex">c</annotation></semantics></math> (m/s)</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">Air, 0 °C</td>
<td style="text-align: right;">331</td>
</tr>
<tr class="even">
<td style="text-align: left;">Air, 20 °C</td>
<td style="text-align: right;">343</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Air, 35 °C (a Chennai afternoon)</td>
<td style="text-align: right;">352</td>
</tr>
<tr class="even">
<td style="text-align: left;">Fresh water, 20 °C</td>
<td style="text-align: right;">1 480</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Spruce (along grain; violin tops)</td>
<td style="text-align: right;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mo>≈</mo><annotation encoding="application/x-tex">\approx</annotation></semantics></math>5 500</td>
</tr>
<tr class="even">
<td style="text-align: left;">Steel (longitudinal, thin rod)</td>
<td style="text-align: right;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mo>≈</mo><annotation encoding="application/x-tex">\approx</annotation></semantics></math>5 100</td>
</tr>
</tbody>
</table>

### 2.2 Pressure, intensity and the decibel

<p>The ear responds to pressure fluctuations over an enormous range: from about <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>20</mn><mspace width="0.222em"></mspace><mi>μ</mi></mrow><annotation encoding="application/x-tex">20~\mu</annotation></semantics></math>Pa at the threshold of hearing to about 20 Pa at the threshold of pain, a ratio of one million. A logarithmic scale is therefore used. The sound pressure level is </p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>L</mi><mi>p</mi></msub><mo>=</mo><mn>20</mn><msub><mo>log</mo><mn>10</mn></msub><mfrac><msub><mi>p</mi><mtext mathvariant="normal">rms</mtext></msub><msub><mi>p</mi><mn>0</mn></msub></mfrac><mspace width="0.222em"></mspace><mspace width="0.222em"></mspace><mtext mathvariant="normal">dB</mtext><mo>,</mo><mspace width="2.0em"></mspace><msub><mi>p</mi><mn>0</mn></msub><mo>=</mo><mn>20</mn><mspace width="0.222em"></mspace><mi>μ</mi><mtext mathvariant="normal">Pa</mtext><mo>,</mo></mrow><annotation encoding="application/x-tex">L_p = 20\log_{10}\frac{p_\text{rms}}{p_0}\ \ \text{dB},\qquad p_0 = 20~\mu\text{Pa},</annotation></semantics></math> &nbsp;&nbsp;&nbsp;(3)</p>

<p> and for a plane wave the intensity (power per unit area) is </p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>I</mi><mo>=</mo><mfrac><msubsup><mi>p</mi><mtext mathvariant="normal">rms</mtext><mn>2</mn></msubsup><mrow><mi>ρ</mi><mi>c</mi></mrow></mfrac><mo>,</mo></mrow><annotation encoding="application/x-tex">I = \frac{p_\text{rms}^2}{\rho c},</annotation></semantics></math> &nbsp;&nbsp;&nbsp;(4)</p>

<p> where <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>ρ</mi><mi>c</mi><mo>≈</mo><mn>413</mn></mrow><annotation encoding="application/x-tex">\rho c \approx 413</annotation></semantics></math> Pa s/m is the characteristic impedance of air. Table 2 gives typical levels. The motions involved are astonishingly small: Section 8 shows that at the threshold of hearing at 1 kHz air particles move about 11 picometres, roughly one tenth of the diameter of an atom.</p>

<div class="tcap"><b>Table 2.</b> Typical sound pressure levels</div>

<table>

<thead>
<tr class="header">
<th style="text-align: left;">Source</th>
<th style="text-align: right;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>L</mi><mi>p</mi></msub><annotation encoding="application/x-tex">L_p</annotation></semantics></math> (dB)</th>
<th style="text-align: right;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>p</mi><mtext mathvariant="normal">rms</mtext></msub><annotation encoding="application/x-tex">p_\text{rms}</annotation></semantics></math></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">Threshold of hearing (1 kHz)</td>
<td style="text-align: right;">0</td>
<td style="text-align: right;">20 <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>μ</mi><annotation encoding="application/x-tex">\mu</annotation></semantics></math>Pa</td>
</tr>
<tr class="even">
<td style="text-align: left;">Quiet bedroom at night</td>
<td style="text-align: right;">25–30</td>
<td style="text-align: right;">0.4–0.6 mPa</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Conversation at 1 m</td>
<td style="text-align: right;">60</td>
<td style="text-align: right;">20 mPa</td>
</tr>
<tr class="even">
<td style="text-align: left;">Calibrator reference</td>
<td style="text-align: right;">94</td>
<td style="text-align: right;">1 Pa</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Symphony orchestra fortissimo</td>
<td style="text-align: right;">100–110</td>
<td style="text-align: right;">2–6 Pa</td>
</tr>
<tr class="even">
<td style="text-align: left;">Threshold of pain</td>
<td style="text-align: right;">120–130</td>
<td style="text-align: right;">20–63 Pa</td>
</tr>
</tbody>
</table>

### 2.3 Frequency, pitch and hearing

<p>A healthy young ear hears from about 20 Hz to 20 kHz; the upper limit falls with age. Sensitivity is far from uniform: the ear is most sensitive between 2 and 5 kHz, where the ear canal resonates, and much less sensitive at low frequencies, as the equal-loudness contours of ISO 226 show [2]. Pitch is the perception of frequency and is roughly logarithmic: each doubling of frequency is heard as the same interval, the octave. The cochlea acts as a bank of overlapping band-pass filters (critical bands). A loud tone raises the threshold for quieter sounds in its own and neighbouring bands—<em>masking</em>. Masking is the single most important fact behind modern audio compression (Section 6).</p>

### 2.4 Timbre and the spectrum

<p>Two instruments playing the same pitch at the same loudness still sound different. The difference, called timbre, lies in the spectrum—the strengths of the overtones above the fundamental—and in how the sound starts, sustains and decays. Fourier’s theorem allows any periodic waveform to be written as a sum of sinusoids at the fundamental frequency and its integer multiples. For a string of length <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>L</mi><annotation encoding="application/x-tex">L</annotation></semantics></math> plucked at a distance <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>β</mi><mi>L</mi></mrow><annotation encoding="application/x-tex">\beta L</annotation></semantics></math> from one end, the amplitude of the <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>n</mi><annotation encoding="application/x-tex">n</annotation></semantics></math>th harmonic is </p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>a</mi><mi>n</mi></msub><mo>∝</mo><mfrac><mrow><mo>sin</mo><mrow><mo form="prefix" stretchy="true">(</mo><mi>n</mi><mi>π</mi><mi>β</mi><mo form="postfix" stretchy="true">)</mo></mrow></mrow><msup><mi>n</mi><mn>2</mn></msup></mfrac><mo>,</mo></mrow><annotation encoding="application/x-tex">a_n \propto \frac{\sin(n\pi\beta)}{n^2},</annotation></semantics></math> &nbsp;&nbsp;&nbsp;(5)</p>

<p> so a pluck at one fifth of the length (<math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>β</mi><mo>=</mo><mn>1</mn><mi>/</mi><mn>5</mn></mrow><annotation encoding="application/x-tex">\beta = 1/5</annotation></semantics></math>) contains no 5th, 10th or 15th harmonic (Fig. 1). Players exploit this: plucking or bowing near the bridge gives a bright, thin tone, and near the middle a round, dull one.</p>

<div class="figrow one"><figure id="fig-1"><a class="zoom" href="img/sound-music-storage-future/fig1_plucked_string.png" target="_blank" rel="noopener"><img src="img/sound-music-storage-future/fig1_plucked_string.png" alt="A string tuned to G3 (196 Hz) and plucked at one fifth of its length: decaying waveform (top) and harmonic spectrum (bottom). The 5th, 10th and 15th h" loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 1.</b> A string tuned to G3 (196 Hz) and plucked at one fifth of its length: decaying waveform (top) and harmonic spectrum (bottom). The 5th, 10th and 15th harmonics are absent because the pluck point is a node for those modes.<span class="credit">Chart by the author</span></figcaption></figure></div>

### 2.5 Sound in rooms

<p>Most music is heard in an enclosure, where the direct sound is followed by thousands of reflections. Sabine’s reverberation formula [3] gives the time for the sound to decay by 60 dB: </p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>T</mi><mn>60</mn></msub><mo>=</mo><mn>0.161</mn><mspace width="0.167em"></mspace><mfrac><mi>V</mi><mi>A</mi></mfrac><mo>,</mo></mrow><annotation encoding="application/x-tex">T_{60} = 0.161\,\frac{V}{A},</annotation></semantics></math> &nbsp;&nbsp;&nbsp;(6)</p>

<p> where <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>V</mi><annotation encoding="application/x-tex">V</annotation></semantics></math> is the room volume (m<math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msup><mi></mi><mn>3</mn></msup><annotation encoding="application/x-tex">^3</annotation></semantics></math>) and <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>A</mi><annotation encoding="application/x-tex">A</annotation></semantics></math> the total absorption (m<math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msup><mi></mi><mn>2</mn></msup><annotation encoding="application/x-tex">^2</annotation></semantics></math> Sabine). Concert halls for orchestral music aim for about 1.8–2.2 s, recording studios and lecture rooms for well under 1 s. Recording engineers have always had to decide how much of the room to store with the instrument.</p>

## 3. Music from Instruments

### 3.1 The oldest instruments

<p>The voice and the clapped hand are surely the oldest instruments, but they leave no trace. The oldest surviving instruments are flutes made from bird bone and mammoth ivory found in caves of the Swabian Jura in southern Germany, dated to about 40 000 years ago [4]. Bone flutes from Jiahu in China, about 9 000 years old, are still playable and produce a recognisable scale [5]. The lyres of Ur (about 2500 BCE), the harps of Egypt and the <em>yāl</em> and <em>vīṇa</em> of Tamil and Sanskrit literature show that by the Bronze Age stringed instruments were highly developed.</p>

### 3.2 Two ways of classifying instruments

<p>India produced one of the earliest systematic classifications. Bharata’s <em>Nāṭyaśāstra</em> (composed between about 200 BCE and 200 CE) divides instruments into four classes by what vibrates [6]: <em>tata</em> (stretched strings), <em>suṣira</em> (hollow, blown), <em>avanaddha</em> (covered with skin) and <em>ghana</em> (solid, struck). In 1914 Hornbostel and Sachs published the scheme now used by museums worldwide [7], which maps almost exactly onto Bharata’s (Table 3); electrophones were added in 1940.</p>

<div class="tcap"><b>Table 3.</b> Instrument classes: Nāṭyaśāstra and Hornbostel–Sachs</div>

<table>

<thead>
<tr class="header">
<th style="text-align: left;">Bharata</th>
<th style="text-align: left;">Hornbostel–Sachs</th>
<th style="text-align: left;">Examples</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;"><em>Tata</em></td>
<td style="text-align: left;">Chordophones</td>
<td style="text-align: left;">veena, sitar, violin, piano</td>
</tr>
<tr class="even">
<td style="text-align: left;"><em>Suṣira</em></td>
<td style="text-align: left;">Aerophones</td>
<td style="text-align: left;">bansuri, nadaswaram, organ</td>
</tr>
<tr class="odd">
<td style="text-align: left;"><em>Avanaddha</em></td>
<td style="text-align: left;">Membranophones</td>
<td style="text-align: left;">mridangam, tabla, timpani</td>
</tr>
<tr class="even">
<td style="text-align: left;"><em>Ghana</em></td>
<td style="text-align: left;">Idiophones</td>
<td style="text-align: left;">ghatam, cymbals, xylophone</td>
</tr>
<tr class="odd">
<td style="text-align: left;">–</td>
<td style="text-align: left;">Electrophones (1940)</td>
<td style="text-align: left;">theremin, Hammond, synth</td>
</tr>
</tbody>
</table>

### 3.3 The physics of the four families

<p><em>Strings.</em> A string of length <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>L</mi><annotation encoding="application/x-tex">L</annotation></semantics></math>, tension <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>T</mi><annotation encoding="application/x-tex">T</annotation></semantics></math> and mass per unit length <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>μ</mi><annotation encoding="application/x-tex">\mu</annotation></semantics></math> vibrates at [8] </p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mi>n</mi></msub><mo>=</mo><mfrac><mi>n</mi><mrow><mn>2</mn><mi>L</mi></mrow></mfrac><msqrt><mfrac><mi>T</mi><mi>μ</mi></mfrac></msqrt><mo>,</mo><mspace width="2.0em"></mspace><mi>n</mi><mo>=</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>3</mn><mo>,</mo><mi>…</mi></mrow><annotation encoding="application/x-tex">f_n = \frac{n}{2L}\sqrt{\frac{T}{\mu}},\qquad n = 1,2,3,\dots</annotation></semantics></math> &nbsp;&nbsp;&nbsp;(7)</p>

<p> The overtones form a harmonic series, which is why string tones fuse into a single clear pitch. Real strings are slightly stiff, which stretches the upper partials sharp—the reason piano tuners “stretch” their octaves.</p>

<p><em>Air columns.</em> A pipe open at both ends (flute, bansuri) and one closed at one end (clarinet, approximately) have resonances </p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msubsup><mi>f</mi><mi>n</mi><mtext mathvariant="normal">open</mtext></msubsup><mo>=</mo><mfrac><mrow><mi>n</mi><mi>c</mi></mrow><mrow><mn>2</mn><mi>L</mi></mrow></mfrac><mo>,</mo><mspace width="2.0em"></mspace><msubsup><mi>f</mi><mi>n</mi><mtext mathvariant="normal">closed</mtext></msubsup><mo>=</mo><mfrac><mrow><mrow><mo form="prefix" stretchy="true">(</mo><mn>2</mn><mi>n</mi><mo>−</mo><mn>1</mn><mo form="postfix" stretchy="true">)</mo></mrow><mspace width="0.167em"></mspace><mi>c</mi></mrow><mrow><mn>4</mn><mi>L</mi></mrow></mfrac><mo>,</mo></mrow><annotation encoding="application/x-tex">f_n^\text{open} = \frac{n c}{2L},\qquad f_n^\text{closed} = \frac{(2n-1)\,c}{4L},</annotation></semantics></math> &nbsp;&nbsp;&nbsp;(8)</p>

<p> so the closed pipe sounds an octave lower than an open pipe of the same length and has only odd harmonics, giving the clarinet’s hollow low register. Because <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>c</mi><annotation encoding="application/x-tex">c</annotation></semantics></math> rises with temperature, wind instruments go sharp in warm rooms while strings, which slacken, go flat.</p>

<p><em>Membranes and bars.</em> An ideal circular membrane of radius <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>a</mi><annotation encoding="application/x-tex">a</annotation></semantics></math> has modes <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mrow><mi>m</mi><mi>n</mi></mrow></msub><mo>=</mo><msub><mi>j</mi><mrow><mi>m</mi><mi>n</mi></mrow></msub><mspace width="0.167em"></mspace><msub><mi>c</mi><mi>m</mi></msub><mi>/</mi><mrow><mo form="prefix" stretchy="true">(</mo><mn>2</mn><mi>π</mi><mi>a</mi><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">f_{mn} = j_{mn}\,c_m/(2\pi a)</annotation></semantics></math>, where <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>j</mi><mrow><mi>m</mi><mi>n</mi></mrow></msub><annotation encoding="application/x-tex">j_{mn}</annotation></semantics></math> are zeros of Bessel functions and <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>c</mi><mi>m</mi></msub><annotation encoding="application/x-tex">c_m</annotation></semantics></math> is the transverse wave speed in the membrane. The ratios (1, 1.59, 2.14, 2.30, …) are not harmonic, so most drums have no definite pitch. A free bar is worse still (1, 2.76, 5.40). The Indian drums are a celebrated exception. C. V. Raman showed that the loaded centre patch (<em>sȳāhi</em>) of the tabla and mridangam tunes the first several modes into a near-harmonic series, giving these drums a clear pitch that can be tuned to the <em>ṣaḍja</em> (tonic) [9]. Makers of marimbas and xylophones achieve the same effect by carving an arch under the bar. Fig. 2 compares the families.</p>

<div class="figrow one"><figure id="fig-2"><a class="zoom" href="img/sound-music-storage-future/fig2_overtones.png" target="_blank" rel="noopener"><img src="img/sound-music-storage-future/fig2_overtones.png" alt="Mode frequencies relative to the fundamental for five kinds of vibrator. Strings and open pipes are harmonic; the ideal membrane and the free bar are " loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 2.</b> Mode frequencies relative to the fundamental for five kinds of vibrator. Strings and open pipes are harmonic; the ideal membrane and the free bar are inharmonic; the loaded head of the tabla and mridangam is close to harmonic [9], [8].<span class="credit">Chart by the author</span></figcaption></figure></div>

### 3.4 Tuning

<p>A scale is a choice of pitches. Pythagorean and just intonation build intervals from simple frequency ratios (3:2 for the fifth, 5:4 for the major third). Western keyboard music since the 18th century has mostly used twelve-tone equal temperament, in which every semitone is a ratio of <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msup><mn>2</mn><mrow><mn>1</mn><mi>/</mi><mn>12</mn></mrow></msup><annotation encoding="application/x-tex">2^{1/12}</annotation></semantics></math> and, by the standard MIDI numbering, </p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>f</mi><mo>=</mo><mn>440</mn><mo>×</mo><msup><mn>2</mn><mrow><mrow><mo form="prefix" stretchy="true">(</mo><mi>m</mi><mo>−</mo><mn>69</mn><mo form="postfix" stretchy="true">)</mo></mrow><mi>/</mi><mn>12</mn></mrow></msup><mspace width="0.222em"></mspace><mspace width="0.222em"></mspace><mtext mathvariant="normal">Hz</mtext><mi>.</mi></mrow><annotation encoding="application/x-tex">f = 440 \times 2^{(m-69)/12}\ \ \text{Hz}.</annotation></semantics></math> &nbsp;&nbsp;&nbsp;(9)</p>

<p> The equal-tempered fifth (700 cents) is 2 cents flat of the pure 3:2 fifth (702 cents), small enough to accept for the freedom to play in every key. Indian classical music keeps a movable tonic and, in theory, 22 <em>śruti</em> (microtonal positions) in the octave; its melodic subtleties—<em>gamaka</em>, oscillations and glides between notes—are one reason Indian music was poorly served by notation and better served by recording.</p>

### 3.5 Electrification

<p>The 20th century added a fifth family. Cahill’s Telharmonium (patented 1897) generated tones with rotating alternators and sent them down telephone lines; Theremin’s instrument (about 1920) was played without touch; the Hammond organ (1935) used tonewheels; Moog’s voltage-controlled modular synthesiser (1964) made electronic sound a performing instrument [10]; Chowning’s frequency-modulation synthesis [11], sold as the Yamaha DX7 in 1983, brought it to millions. The same year the Musical Instrument Digital Interface (MIDI) standardised a way to send note events, not sound, between instruments—a return, in electronic form, to storing music as instructions; MIDI 2.0 followed in 2020 [12].</p>

## 4. Storing Music Before Recording

### 4.1 Memory and oral tradition

<p>The most durable store of music has been the trained human memory. The chanting of the Vedas, with its pitch accents and multiple recitation patterns (<em>pāṭha</em>) designed to detect and correct errors, has transmitted texts and their intonation orally for some three thousand years; UNESCO recognised the tradition as intangible cultural heritage in 2003 [13]. Its error-checking recitation forms are, in engineering terms, a redundancy code. Carnatic and Hindustani music were likewise passed from guru to śiṣya, with notation playing a secondary role.</p>

### 4.2 Notation

<p>Notation stores instructions for producing sound, not the sound itself. The oldest substantial piece of notated music is a Hurrian hymn on clay tablets from Ugarit, about 1400 BCE [14]. Medieval European neumes recorded melodic contour; Guido of Arezzo’s staff (about 1025) fixed pitch; Petrucci’s printed part-books (1501) made music a mass-produced commodity. Indian notations—<em>sargam</em> syllables, and the systems of Bhatkhande and Paluskar in the early 20th century—record notes but leave ornament and timing largely to the performer. Notation is an extremely compact code: a three-minute song may need only a few hundred symbols. It relies on a trained human decoder, and it loses whatever the code cannot express.</p>

### 4.3 Mechanical programmes

<p>Before sound itself could be stored, performances could be stored as mechanical instructions. The Banū Mūsā brothers of Baghdad described, around 850 CE, an automatic flute player driven by a pinned rotating cylinder—arguably the first programmable machine [15]. Pinned barrels drove carillons and barrel organs; the Swiss music box (from 1796) plucked a steel comb. The punched paper rolls of the player piano (1890s–1930s) were the last and most sophisticated: the Welte-Mignon reproducing piano (1904) recorded not only which notes were played but how loudly, so that rolls by Mahler, Debussy and Grieg still reproduce their playing. These were, in modern terms, MIDI files on paper.</p>

## 5. Analogue Recording, 1857–1990

### 5.1 Tracing sound: the phonautograph

<p>In 1857 Édouard-Léon Scott de Martinville patented the phonautograph, which traced sound waves with a bristle onto soot-blackened paper. It was meant for study, not playback. In 2008 researchers scanned a phonautogram of 1860 and converted the trace into audio, recovering a voice singing <em>Au clair de la lune</em>—the oldest recognisable recorded voice [16].</p>

### 5.2 The acoustic era (1877–1925)

<p>Edison’s phonograph (1877) cut a vertical (“hill-and-dale”) groove into tinfoil and later wax cylinders. Emile Berliner’s gramophone (1887) used a lateral groove on a flat disc, which could be stamped in thousands from a metal master; that manufacturability won the format war [17]. Recording was purely mechanical: performers crowded round a horn whose diaphragm drove the cutting stylus. The usable band was roughly 250 Hz to 2.5 kHz and the dynamic range about 30–40 dB [18]; voices and brass recorded well, while violins and pianos sounded thin. India entered the record age early: in 1902 the Gramophone Company recorded the Calcutta singer Gauhar Jaan, among the first commercial recordings of Indian classical music, and a record factory opened at Dum Dum in 1908.</p>

### 5.3 Electrical recording and sound film (1925–1948)

<p>Western Electric’s electrical recording system (1925), using a condenser microphone, valve amplifier and electromagnetic cutter, extended the band to roughly 50 Hz–6 kHz and allowed orchestras to be recorded in natural seating. Sound-on-film followed: the soundtrack was an optical strip read by a photocell, and Indian cinema’s first talkie, <em>Alam Ara</em>, appeared in 1931. From then on, Indian popular music would be film music, distributed on 78 r/min shellac discs and, from 1936, on All India Radio.</p>

### 5.4 Magnetic recording (1898–1990s)

<p>Valdemar Poulsen’s telegraphone (1898) recorded on steel wire, but magnetic recording became high fidelity only with two German advances: AEG’s Magnetophon (1935), using plastic tape coated with iron oxide, and the rediscovery of high-frequency AC bias by von Braunmühl and Weber in 1940, which linearised the magnetisation and cut noise dramatically [19]. After 1945 the technology reached the United States (Ampex Model 200, 1948) and changed music production: tape could be edited with a razor blade, overdubbed and multi-tracked. Philips’ Compact Cassette (1963), Dolby noise reduction (1965 professional, 1968 Type B consumer) [20] and Sony’s Walkman (1979) made tape personal and portable. In India the cassette, cheap to duplicate, broke the near-monopoly of the record companies in the 1980s and gave regional and devotional music a mass market.</p>

<p>The engineering limit of tape is the recorded wavelength <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>λ</mi><mo>=</mo><mi>v</mi><mi>/</mi><mi>f</mi></mrow><annotation encoding="application/x-tex">\lambda = v/f</annotation></semantics></math>. At 19.05 cm/s a 20 kHz tone occupies 9.5 <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>μ</mi><annotation encoding="application/x-tex">\mu</annotation></semantics></math>m of tape; at the cassette’s 4.76 cm/s only 2.4 <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>μ</mi><annotation encoding="application/x-tex">\mu</annotation></semantics></math>m, comparable to the head gap and the coating thickness. Losses rise steeply at short wavelengths, which is why cassettes needed narrow-gap heads, better oxide and chromium-dioxide or metal formulations, and noise reduction to approach high fidelity.</p>

### 5.5 The microgroove disc (1948–present)

<p>Columbia’s 12-inch long-playing record (1948) ran at 33<math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mfrac><mn>1</mn><mn>3</mn></mfrac><annotation encoding="application/x-tex">\frac{1}{3}</annotation></semantics></math> r/min with a fine groove cut in vinyl, giving more than 20 minutes a side instead of the 78’s 3–4 minutes [21]; RCA’s 7-inch 45 followed in 1949; the RIAA equalisation curve standardised the cutting characteristic in 1954; and the 45/45 stereo groove, carrying left and right channels on the two groove walls, reached the market in 1958. The LP’s limits are geometric. The groove’s linear speed falls from about 0.51 m/s at the outer edge to 0.21 m/s at the label, so a 20 kHz wave at the inner groove is only 10.5 <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>μ</mi><annotation encoding="application/x-tex">\mu</annotation></semantics></math>m long—comparable to the contact radius of the stylus. This is the origin of inner-groove distortion and of the practice of placing quiet tracks last on a side (Section 8). Table 4 summarises the analogue formats.</p>

<div class="tcap"><b>Table 4.</b> Analogue media (indicative performance)</div>

<table>

<thead>
<tr class="header">
<th style="text-align: left;">Medium</th>
<th style="text-align: left;">Years</th>
<th style="text-align: left;">Band (Hz)</th>
<th style="text-align: left;">DR (dB)</th>
<th style="text-align: left;">Time</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">Wax cylinder</td>
<td style="text-align: left;">1888–1929</td>
<td style="text-align: left;">250–2.5k</td>
<td style="text-align: left;">30–40</td>
<td style="text-align: left;">2–4 min</td>
</tr>
<tr class="even">
<td style="text-align: left;">Acoustic 78</td>
<td style="text-align: left;">1895–1925</td>
<td style="text-align: left;">250–2.5k</td>
<td style="text-align: left;">30–40</td>
<td style="text-align: left;">3–4.5 min</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Electrical 78</td>
<td style="text-align: left;">1925–1960</td>
<td style="text-align: left;">50–6k</td>
<td style="text-align: left;">40–50</td>
<td style="text-align: left;">3–5 min</td>
</tr>
<tr class="even">
<td style="text-align: left;">Optical film</td>
<td style="text-align: left;">1927–</td>
<td style="text-align: left;">50–8k</td>
<td style="text-align: left;">40–50</td>
<td style="text-align: left;">reel</td>
</tr>
<tr class="odd">
<td style="text-align: left;">LP, 33<math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mfrac><mn>1</mn><mn>3</mn></mfrac><annotation encoding="application/x-tex">\frac{1}{3}</annotation></semantics></math> r/min</td>
<td style="text-align: left;">1948–</td>
<td style="text-align: left;">20–20k</td>
<td style="text-align: left;">60–70</td>
<td style="text-align: left;">20–30 min/side</td>
</tr>
<tr class="even">
<td style="text-align: left;">Studio tape, 38 cm/s</td>
<td style="text-align: left;">1948–1995</td>
<td style="text-align: left;">20–22k</td>
<td style="text-align: left;">70 (90 NR)</td>
<td style="text-align: left;">16–33 min</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Cassette</td>
<td style="text-align: left;">1963–</td>
<td style="text-align: left;">30–15k</td>
<td style="text-align: left;">55 (70 NR)</td>
<td style="text-align: left;">30–60 min/side</td>
</tr>
</tbody>
</table>

<div class="figrow one"><figure id="fig-3"><a class="zoom" href="img/sound-music-storage-future/fig3_timeline.png" target="_blank" rel="noopener"><img src="img/sound-music-storage-future/fig3_timeline.png" alt="Approximate periods of mainstream use of media for storing music. Grey: instructions (notation, mechanical programmes); light blue: mechanical and opt" loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 3.</b> Approximate periods of mainstream use of media for storing music. Grey: instructions (notation, mechanical programmes); light blue: mechanical and optical recording; blue: magnetic; orange: disc formats and streaming still growing in 2025–26; black: digital media.<span class="credit">Chart by the author</span></figcaption></figure></div>

## 6. Digital Audio

### 6.1 Sampling and quantisation

<p>Digital audio stores a waveform as a sequence of numbers. Two theorems govern it. First, the sampling theorem: a signal containing no energy above <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>f</mi><mtext mathvariant="normal">max</mtext></msub><annotation encoding="application/x-tex">f_\text{max}</annotation></semantics></math> is completely described by samples taken at a rate [22] </p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mi>s</mi></msub><mo>&gt;</mo><mn>2</mn><msub><mi>f</mi><mtext mathvariant="normal">max</mtext></msub><mo>,</mo></mrow><annotation encoding="application/x-tex">f_s &gt; 2 f_\text{max},</annotation></semantics></math> &nbsp;&nbsp;&nbsp;(10)</p>

<p> provided an anti-aliasing filter removes everything above <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mi>s</mi></msub><mi>/</mi><mn>2</mn></mrow><annotation encoding="application/x-tex">f_s/2</annotation></semantics></math> before sampling. Second, rounding each sample to one of <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msup><mn>2</mn><mi>N</mi></msup><annotation encoding="application/x-tex">2^N</annotation></semantics></math> levels adds quantisation noise; for a full-scale sine the signal-to-noise ratio is </p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mtext mathvariant="normal">SNR</mtext><mi>q</mi></msub><mo>≈</mo><mn>6.02</mn><mspace width="0.167em"></mspace><mi>N</mi><mo>+</mo><mn>1.76</mn><mspace width="0.222em"></mspace><mspace width="0.222em"></mspace><mtext mathvariant="normal">dB</mtext><mi>.</mi></mrow><annotation encoding="application/x-tex">\text{SNR}_q \approx 6.02\,N + 1.76\ \ \text{dB}.</annotation></semantics></math> &nbsp;&nbsp;&nbsp;(11)</p>

<p> Sixteen bits give 98 dB, more than any analogue consumer medium; 24 bits give 146 dB in theory, beyond what any converter or room can deliver. The data rate for <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>C</mi><annotation encoding="application/x-tex">C</annotation></semantics></math> channels is </p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>R</mi><mo>=</mo><msub><mi>f</mi><mi>s</mi></msub><mspace width="0.167em"></mspace><mi>N</mi><mspace width="0.167em"></mspace><mi>C</mi><mspace width="0.222em"></mspace><mspace width="0.222em"></mspace><mtext mathvariant="normal">bit/s</mtext><mi>.</mi></mrow><annotation encoding="application/x-tex">R = f_s\,N\,C\ \ \text{bit/s}.</annotation></semantics></math> &nbsp;&nbsp;&nbsp;(12)</p>

<p> These same relations govern every data-acquisition system, from a studio converter to a vibration recorder on a gearbox test rig: the arithmetic of sampling is identical whether the signal is music or machinery.</p>

### 6.2 From PCM to the compact disc

<p>Alec Reeves patented pulse-code modulation in 1938 [23]. NHK built an experimental PCM audio recorder in 1967; Denon made the first commercial digital recordings in 1972; Soundstream and Sony followed in the late 1970s. The Compact Disc, developed by Philips and Sony and launched in 1982, set the parameters that still define “CD quality”: 44.1 kHz, 16 bits, two channels, 1 411.2 kbit/s [24], [25]. Data are stored as pits about 0.5 <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>μ</mi><annotation encoding="application/x-tex">\mu</annotation></semantics></math>m wide on a spiral track with a 1.6 <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>μ</mi><annotation encoding="application/x-tex">\mu</annotation></semantics></math>m pitch, read by a 780 nm laser; eight-to-fourteen modulation shapes the bit stream for the optics, and cross-interleaved Reed–Solomon coding corrects scratches up to about 2.5 mm long. The CD was the first music medium on which the stored data were exact: every copy, and every playback, was identical. Digital Audio Tape (1987) and the MiniDisc (1992) extended digital recording to the home, the latter using a perceptual codec.</p>

### 6.3 Perceptual coding

<p>A CD stream is large: 635 MB per hour. Perceptual codecs exploit masking to discard what the ear cannot hear. The signal is split into frequency bands, a psychoacoustic model computes the masking threshold in each, and quantisation noise is shaped to stay below it. MPEG-1 Audio Layer III (MP3), developed largely at Fraunhofer IIS and standardised in 1993 [26], [27], reduced CD audio about elevenfold, to 128 kbit/s, with quality acceptable to most listeners. AAC (1997) and Opus (2012) [28] improved efficiency further. Small files changed distribution entirely: Napster (1999) showed the demand, the iPod (2001) and iTunes Store (2003) monetised downloads, and Spotify (2008) made access rather than ownership the norm.</p>

### 6.4 Lossless and high resolution

<p>Lossless codecs such as FLAC (2001) and ALAC compress PCM by about 40–50% for typical music while restoring it bit for bit. “High-resolution” formats at 24 bits and 96 or 192 kHz exceed the CD’s range on paper; well-controlled listening tests find the audible differences small or absent, but the formats are valuable for production headroom and archiving. Fig. 4 compares the measured capability of the main formats, and Table 5 their data rates.</p>

<div class="figrow one"><figure id="fig-4"><a class="zoom" href="img/sound-music-storage-future/fig4_quality.png" target="_blank" rel="noopener"><img src="img/sound-music-storage-future/fig4_quality.png" alt="Indicative dynamic range and upper frequency limit of analogue and digital formats. The dashed line marks the 98 dB theoretical range of 16-bit PCM." loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 4.</b> Indicative dynamic range and upper frequency limit of analogue and digital formats. The dashed line marks the 98 dB theoretical range of 16-bit PCM.<span class="credit">Chart by the author</span></figcaption></figure></div>

<div class="tcap"><b>Table 5.</b> Digital audio formats (stereo)</div>

<table>

<thead>
<tr class="header">
<th style="text-align: left;">Format</th>
<th style="text-align: left;">Type</th>
<th style="text-align: right;">kbit/s</th>
<th style="text-align: right;">MB/h</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">PCM 24/192</td>
<td style="text-align: left;">lossless, uncompressed</td>
<td style="text-align: right;">9 216</td>
<td style="text-align: right;">4 147</td>
</tr>
<tr class="even">
<td style="text-align: left;">PCM 24/96</td>
<td style="text-align: left;">lossless, uncompressed</td>
<td style="text-align: right;">4 608</td>
<td style="text-align: right;">2 074</td>
</tr>
<tr class="odd">
<td style="text-align: left;">CD, PCM 16/44.1</td>
<td style="text-align: left;">lossless, uncompressed</td>
<td style="text-align: right;">1 411</td>
<td style="text-align: right;">635</td>
</tr>
<tr class="even">
<td style="text-align: left;">FLAC 16/44.1</td>
<td style="text-align: left;">lossless, compressed</td>
<td style="text-align: right;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mo>≈</mo><annotation encoding="application/x-tex">\approx</annotation></semantics></math>850</td>
<td style="text-align: right;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mo>≈</mo><annotation encoding="application/x-tex">\approx</annotation></semantics></math>381</td>
</tr>
<tr class="odd">
<td style="text-align: left;">MP3</td>
<td style="text-align: left;">perceptual</td>
<td style="text-align: right;">128–320</td>
<td style="text-align: right;">58–144</td>
</tr>
<tr class="even">
<td style="text-align: left;">AAC</td>
<td style="text-align: left;">perceptual</td>
<td style="text-align: right;">256</td>
<td style="text-align: right;">115</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Opus</td>
<td style="text-align: left;">perceptual</td>
<td style="text-align: right;">96</td>
<td style="text-align: right;">43</td>
</tr>
<tr class="even">
<td style="text-align: left;">LC3 (LE Audio)</td>
<td style="text-align: left;">perceptual</td>
<td style="text-align: right;">48</td>
<td style="text-align: right;">22</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Neural codec</td>
<td style="text-align: left;">learned</td>
<td style="text-align: right;">1.5–6</td>
<td style="text-align: right;">0.7–2.7</td>
</tr>
</tbody>
</table>

## 7. Current Trends, 2025–2026

### 7.1 A market built on streaming

<p>Recorded music has recovered fully from the collapse that followed file sharing. Global recorded-music revenues grew 6.4% to US$ 31.7 billion in 2025, the eleventh consecutive year of growth [29], and the highest figure since 1999 before inflation [29]. Streaming accounted for 69.6% of the total, about US$ 22 billion, and physical formats for 16.6% [30]; users of paid subscriptions reached 837 million [31]. In the United States, wholesale revenue reached a record US$ 11.5 billion, with streaming at 82% for the fifth straight year [32]. India illustrates the gap between listening and paying: music industry revenue grew to about US$ 677 million (INR 59 billion) in 2025, and paid subscriptions to 14.4 million [33], a small number beside the country’s hundreds of millions of listeners.</p>

<div class="tcap"><b>Table 6.</b> Recorded music in 2025: key figures</div>

<table>

<thead>
<tr class="header">
<th style="text-align: left;">Item</th>
<th style="text-align: right;">Value</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">Global recorded-music revenue</td>
<td style="text-align: right;">US$ 31.7 bn (+6.4%)</td>
</tr>
<tr class="even">
<td style="text-align: left;">Streaming share of global revenue</td>
<td style="text-align: right;">69.6%</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Physical share of global revenue</td>
<td style="text-align: right;">16.6%</td>
</tr>
<tr class="even">
<td style="text-align: left;">Paid subscription users (global)</td>
<td style="text-align: right;">837 million</td>
</tr>
<tr class="odd">
<td style="text-align: left;">US wholesale revenue</td>
<td style="text-align: right;">US$ 11.5 bn</td>
</tr>
<tr class="even">
<td style="text-align: left;">US vinyl revenue / units</td>
<td style="text-align: right;">US$ 1.0 bn / 46.8 million</td>
</tr>
<tr class="odd">
<td style="text-align: left;">India music revenue</td>
<td style="text-align: right;">US$ 677 million</td>
</tr>
<tr class="even">
<td style="text-align: left;">India paid subscriptions</td>
<td style="text-align: right;">14.4 million</td>
</tr>
</tbody>
</table>

### 7.2 The physical revival

<p>The oldest surviving mass format is growing again. US vinyl revenue rose 9.3% in its 19th consecutive year of growth to pass US$ 1 billion, nearly half of the format’s global value [32], with units rising from 43.4 million to 46.8 million [34]. Buyers are not chasing fidelity, which the CD surpasses on every measured parameter, but ownership, artwork and ritual—evidence that a storage medium is also a cultural object.</p>

### 7.3 Lossless becomes default

<p>High-quality streaming reached the mass market when Spotify added lossless playback at up to 24-bit/44.1 kHz FLAC to its standard Premium tier in September 2025, rolling it out to more than 50 markets by October [35]; Apple Music, Amazon, Qobuz and Tidal already offered up to 24-bit/192 kHz [36]. With lossless widely available, the weakest link in most listening chains is now the wireless link to the earphone.</p>

### 7.4 Immersive and wireless audio

<p>Object-based formats such as Dolby Atmos Music store each sound as an object with a position, rendered at playback to whatever loudspeakers or headphones are present; binaural rendering with head tracking places sound outside the head. Bluetooth’s LE Audio standard introduced the LC3 codec and Auracast broadcast, in which one transmitter serves an unlimited number of receivers—for airport announcements, silent television, cinemas and hearing aids. ABI Research expects Auracast to become a standard feature in most Bluetooth audio devices, with nearly 3.5 billion LE Audio devices shipped in 2030 alone [37]; Android 16 supports it at platform level [38].</p>

### 7.5 Generative AI

<p>The most disruptive trend is music that no one performed. Text-to-music systems such as Suno and Udio generate complete songs from a prompt. The major labels sued both in 2024, then began to license: Universal settled with Udio in October 2025 and agreed a licensed creation platform [39], and Warner settled with Udio and then, in November 2025, with Suno [40]. Litigation continues: Universal and Sony filed a second suit against Suno in September 2026 over its newest model [41]. The scale is new. Deezer, which detects and tags fully AI-generated tracks, reported about 10 000 such uploads a day in January 2025; by June 2026 the figure averaged 90 000 a day and exceeded half of all new music delivered to the service (Fig. 5) [42], [43]. Listening has not followed: AI-generated tracks account for only 1–3% of streams on Deezer, and the company classified 85% of streams on such tracks in 2025 as fraudulent [44]. Synthetic music is thus, for now, mainly a storage and fraud problem rather than a listening phenomenon.</p>

<div class="figrow one"><figure id="fig-5"><a class="zoom" href="img/sound-music-storage-future/fig6_ai_uploads.png" target="_blank" rel="noopener"><img src="img/sound-music-storage-future/fig6_ai_uploads.png" alt="Fully AI-generated tracks delivered daily to Deezer and their share of all new uploads, January 2025 to June 2026, from the company’s statements [43]," loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 5.</b> Fully AI-generated tracks delivered daily to Deezer and their share of all new uploads, January 2025 to June 2026, from the company’s statements [43], [42].<span class="credit">Chart by the author</span></figcaption></figure></div>

### 7.6 Neural codecs

<p>A related development stores sound as learned tokens. Neural audio codecs such as SoundStream [45] and EnCodec [46] use an encoder network, a quantised latent code and a decoder network, reaching acceptable quality at 1.5–6 kbit/s—one fiftieth of an MP3. The same tokens are the vocabulary in which generative music models “think”, so compression and generation are converging on one representation.</p>

### 7.7 The preservation problem

<p>Every older medium is decaying. Acetate-based lacquer discs delaminate; some polyester tapes of the 1970s–80s suffer binder hydrolysis (“sticky shed”) and must be baked before they can be played once more; recordable CDs lose their dye layer; and the machines needed to play obsolete formats are disappearing faster than the media. Archives therefore face a race to digitise. Digitisation itself is not preservation: digital files must be checked, migrated and replicated indefinitely, which brings sound archiving into the cost questions examined for computer storage in general [47].</p>

## 8. Worked Calculations

### 8.1 How small is a sound?

<p>For a plane wave the peak particle displacement is <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>ξ</mi><mo>=</mo><msqrt><mn>2</mn></msqrt><mspace width="0.167em"></mspace><msub><mi>p</mi><mtext mathvariant="normal">rms</mtext></msub><mi>/</mi><mrow><mo form="prefix" stretchy="true">(</mo><mi>ρ</mi><mi>c</mi><mspace width="0.167em"></mspace><mi>ω</mi><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">\xi = \sqrt{2}\,p_\text{rms}/(\rho c\,\omega)</annotation></semantics></math>. At the threshold of hearing, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>p</mi><mtext mathvariant="normal">rms</mtext></msub><mo>=</mo><mn>20</mn><mspace width="0.222em"></mspace><mi>μ</mi></mrow><annotation encoding="application/x-tex">p_\text{rms} = 20~\mu</annotation></semantics></math>Pa and <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>f</mi><mo>=</mo><mn>1</mn></mrow><annotation encoding="application/x-tex">f = 1</annotation></semantics></math> kHz, with <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>ρ</mi><mi>c</mi><mo>=</mo><mn>413</mn></mrow><annotation encoding="application/x-tex">\rho c = 413</annotation></semantics></math> Pa s/m: <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>ξ</mi><mo>=</mo><msqrt><mn>2</mn></msqrt><mo>×</mo><mn>2</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>5</mn></mrow></msup><mi>/</mi><mrow><mo form="prefix" stretchy="true">(</mo><mn>413</mn><mo>×</mo><mn>6</mn><mspace width="0.167em"></mspace><mn>283</mn><mo form="postfix" stretchy="true">)</mo></mrow><mo>≈</mo><mn>1.1</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>11</mn></mrow></msup></mrow><annotation encoding="application/x-tex">\xi = \sqrt{2}\times 2\times10^{-5}/(413\times 6\,283) \approx 1.1\times10^{-11}</annotation></semantics></math> m, or 11 pm—about a tenth of an atomic diameter. At the 94 dB calibrator level (1 Pa) the displacement is still only 0.55 <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>μ</mi><annotation encoding="application/x-tex">\mu</annotation></semantics></math>m and the intensity 2.4 mW/m<math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msup><mi></mi><mn>2</mn></msup><annotation encoding="application/x-tex">^2</annotation></semantics></math>.</p>

### 8.2 Why wind instruments go sharp in the heat

<p>From (2), <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>c</mi><annotation encoding="application/x-tex">c</annotation></semantics></math> rises from 343.2 m/s at 20 °C to 351.9 m/s at 35 °C. Pipe resonances scale with <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>c</mi><annotation encoding="application/x-tex">c</annotation></semantics></math>, so the pitch rises by <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1200</mn><msub><mo>log</mo><mn>2</mn></msub><mrow><mo form="prefix" stretchy="true">(</mo><mn>351.9</mn><mi>/</mi><mn>343.2</mn><mo form="postfix" stretchy="true">)</mo></mrow><mo>=</mo><mn>43</mn></mrow><annotation encoding="application/x-tex">1200\log_2(351.9/343.2) = 43</annotation></semantics></math> cents, nearly half a semitone. An open pipe for C5 (523.3 Hz) is <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>L</mi><mo>=</mo><mi>c</mi><mi>/</mi><mn>2</mn><mi>f</mi><mo>=</mo><mn>0.328</mn></mrow><annotation encoding="application/x-tex">L = c/2f = 0.328</annotation></semantics></math> m at 20 °C; a flautist in a Chennai summer must pull out the head joint to stay in tune with a keyboard.</p>

### 8.3 Tension in a string

<p>A steel string 0.43 mm in diameter (<math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>ρ</mi><mo>=</mo><mn>7</mn><mspace width="0.167em"></mspace><mn>850</mn></mrow><annotation encoding="application/x-tex">\rho = 7\,850</annotation></semantics></math> kg/m<math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msup><mi></mi><mn>3</mn></msup><annotation encoding="application/x-tex">^3</annotation></semantics></math>) has <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>μ</mi><mo>=</mo><mi>ρ</mi><mi>π</mi><msup><mi>d</mi><mn>2</mn></msup><mi>/</mi><mn>4</mn><mo>=</mo><mn>1.14</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>3</mn></mrow></msup></mrow><annotation encoding="application/x-tex">\mu = \rho\pi d^2/4 = 1.14\times10^{-3}</annotation></semantics></math> kg/m. Tuned to G3 (196 Hz) on a 0.65 m scale, (7) gives <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>T</mi><mo>=</mo><mn>4</mn><msup><mi>L</mi><mn>2</mn></msup><msup><mi>f</mi><mn>2</mn></msup><mi>μ</mi><mo>=</mo><mn>74</mn></mrow><annotation encoding="application/x-tex">T = 4L^2f^2\mu = 74</annotation></semantics></math> N, about the weight of 7.5 kg. Because <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>f</mi><mo>∝</mo><msqrt><mi>T</mi></msqrt></mrow><annotation encoding="application/x-tex">f \propto \sqrt{T}</annotation></semantics></math>, a 1% change in tension shifts the pitch by 8.6 cents, which is why strings drift as they warm under stage lights.</p>

### 8.4 Groove and tape wavelengths

<p>An LP turns at <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>n</mi><mo>=</mo><mn>33</mn><mfrac><mn>1</mn><mn>3</mn></mfrac></mrow><annotation encoding="application/x-tex">n = 33\frac{1}{3}</annotation></semantics></math> r/min. The groove speed <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>v</mi><mo>=</mo><mn>2</mn><mi>π</mi><mi>r</mi><mi>n</mi><mi>/</mi><mn>60</mn></mrow><annotation encoding="application/x-tex">v = 2\pi r n/60</annotation></semantics></math> is 0.51 m/s at <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>r</mi><mo>=</mo><mn>146</mn></mrow><annotation encoding="application/x-tex">r = 146</annotation></semantics></math> mm and 0.21 m/s at <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>r</mi><mo>=</mo><mn>60</mn></mrow><annotation encoding="application/x-tex">r = 60</annotation></semantics></math> mm, so the wavelength of a 20 kHz tone is 25.5 <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>μ</mi><annotation encoding="application/x-tex">\mu</annotation></semantics></math>m outside and 10.5 <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>μ</mi><annotation encoding="application/x-tex">\mu</annotation></semantics></math>m inside. With a groove pitch averaging 0.1 mm, the 86 mm recorded band holds about 860 turns, or 26 minutes at 33<math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mfrac><mn>1</mn><mn>3</mn></mfrac><annotation encoding="application/x-tex">\frac{1}{3}</annotation></semantics></math> r/min—the familiar LP side. A 78 r/min disc, with coarser grooves about 0.25 mm apart over a 70 mm band, holds about 3.6 minutes, which is why popular songs settled at about three minutes—a length set by a storage medium that outlived it. On tape, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>λ</mi><mo>=</mo><mi>v</mi><mi>/</mi><mi>f</mi></mrow><annotation encoding="application/x-tex">\lambda = v/f</annotation></semantics></math> at 20 kHz is 19.1 <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>μ</mi><annotation encoding="application/x-tex">\mu</annotation></semantics></math>m at 38.1 cm/s, 9.5 <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>μ</mi><annotation encoding="application/x-tex">\mu</annotation></semantics></math>m at 19.05 cm/s and 2.4 <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>μ</mi><annotation encoding="application/x-tex">\mu</annotation></semantics></math>m at 4.76 cm/s.</p>

### 8.5 Bits, bytes and the CD

<p>From (12), CD audio needs <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>44</mn><mspace width="0.167em"></mspace><mn>100</mn><mo>×</mo><mn>16</mn><mo>×</mo><mn>2</mn><mo>=</mo><mn>1.411</mn></mrow><annotation encoding="application/x-tex">44\,100\times16\times2 = 1.411</annotation></semantics></math> Mbit/s, so 74 minutes holds <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1.411</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup><mo>×</mo><mn>4</mn><mspace width="0.167em"></mspace><mn>440</mn><mi>/</mi><mn>8</mn><mo>=</mo><mn>783</mn></mrow><annotation encoding="application/x-tex">1.411\times10^6\times4\,440/8 = 783</annotation></semantics></math> MB of audio. A 128 kbit/s MP3 is <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1</mn><mspace width="0.167em"></mspace><mn>411.2</mn><mi>/</mi><mn>128</mn><mo>=</mo><mn>11.0</mn></mrow><annotation encoding="application/x-tex">1\,411.2/128 = 11.0</annotation></semantics></math> times smaller. From (11), 16 bits give 98 dB and 24 bits 146 dB, against about 65–70 dB for a good LP. Fig. 6 shows the storage needed for one hour of stereo music in each format, which spans nearly four orders of magnitude.</p>

<div class="figrow one"><figure id="fig-6"><a class="zoom" href="img/sound-music-storage-future/fig5_mb_per_hour.png" target="_blank" rel="noopener"><img src="img/sound-music-storage-future/fig5_mb_per_hour.png" alt="Storage needed for one hour of stereo music. Black: uncompressed PCM; blue: lossless and perceptual codecs; orange: low-rate wireless and neural codec" loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 6.</b> Storage needed for one hour of stereo music. Black: uncompressed PCM; blue: lossless and perceptual codecs; orange: low-rate wireless and neural codecs. Neural codecs at 1.5 kbit/s need about one six-thousandth of the space of 24/192 PCM.<span class="credit">Chart by the author</span></figcaption></figure></div>

### 8.6 How big is all recorded music?

<p>Spotify describes its catalogue as about 100 million tracks [48]. At an average of 3.5 minutes and FLAC at about 60% of the CD rate (<math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mo>≈</mo><annotation encoding="application/x-tex">\approx</annotation></semantics></math>850 kbit/s), the catalogue needs <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msup><mn>10</mn><mn>8</mn></msup><mo>×</mo><mn>210</mn><mo>×</mo><mn>8.5</mn><mo>×</mo><msup><mn>10</mn><mn>5</mn></msup><mi>/</mi><mn>8</mn><mo>≈</mo><mn>2.2</mn><mo>×</mo><msup><mn>10</mn><mn>15</mn></msup></mrow><annotation encoding="application/x-tex">10^8\times210\times8.5\times10^5/8 \approx 2.2\times10^{15}</annotation></semantics></math> bytes, or 2.2 PB—the capacity of about fifty 44 TB hard disks. As 320 kbit/s MP3 it would need 0.84 PB. On CDs it would fill about 4.7 million discs. In DNA, at the 215 PB per gram demonstrated by the DNA Fountain method [49], the lossless catalogue would weigh about 10 mg.</p>

### 8.7 Reverberation of a small hall

<p>A recital hall of <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>20</mn><mo>×</mo><mn>12</mn><mo>×</mo><mn>6</mn></mrow><annotation encoding="application/x-tex">20\times12\times6</annotation></semantics></math> m has <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>V</mi><mo>=</mo><mn>1</mn><mspace width="0.167em"></mspace><mn>440</mn></mrow><annotation encoding="application/x-tex">V = 1\,440</annotation></semantics></math> m<math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msup><mi></mi><mn>3</mn></msup><annotation encoding="application/x-tex">^3</annotation></semantics></math> and surface area <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>S</mi><mo>=</mo><mn>864</mn></mrow><annotation encoding="application/x-tex">S = 864</annotation></semantics></math> m<math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msup><mi></mi><mn>2</mn></msup><annotation encoding="application/x-tex">^2</annotation></semantics></math>. With an average absorption coefficient of 0.25, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>A</mi><mo>=</mo><mn>216</mn></mrow><annotation encoding="application/x-tex">A = 216</annotation></semantics></math> m<math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msup><mi></mi><mn>2</mn></msup><annotation encoding="application/x-tex">^2</annotation></semantics></math> and (6) gives <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>T</mi><mn>60</mn></msub><mo>=</mo><mn>1.07</mn></mrow><annotation encoding="application/x-tex">T_{60} = 1.07</annotation></semantics></math> s, suitable for chamber music and speech. Raising the average absorption to 0.40 with curtains and an audience reduces it to 0.67 s, better for amplified music and recording.</p>

### 8.8 Equal temperament

<p>From (9), A4 (MIDI 69) is 440 Hz and middle C (MIDI 60) is <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>440</mn><mo>×</mo><msup><mn>2</mn><mrow><mo>−</mo><mn>9</mn><mi>/</mi><mn>12</mn></mrow></msup><mo>=</mo><mn>261.6</mn></mrow><annotation encoding="application/x-tex">440\times2^{-9/12} = 261.6</annotation></semantics></math> Hz. A Carnatic singer with the <em>ṣaḍja</em> on C<math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>♯</mi><annotation encoding="application/x-tex">\sharp</annotation></semantics></math> (277.2 Hz) using a harmonium in equal temperament hears fifths 2 cents narrow and major thirds 14 cents wide of the pure ratios—one reason many musicians prefer the drone of a tanpura or śruti box to a fixed-pitch keyboard. Table 7 summarises the results.</p>

<div class="tcap"><b>Table 7.</b> Summary of worked calculations</div>

<table>

<thead>
<tr class="header">
<th style="text-align: left;">Quantity</th>
<th style="text-align: right;">Result</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">Particle displacement, 0 dB at 1 kHz</td>
<td style="text-align: right;">11 pm</td>
</tr>
<tr class="even">
<td style="text-align: left;">Pitch rise of a wind instrument, 20 to 35 °C</td>
<td style="text-align: right;">+43 cents</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Tension, 0.43 mm steel string, G3, 0.65 m</td>
<td style="text-align: right;">74 N</td>
</tr>
<tr class="even">
<td style="text-align: left;">LP 20 kHz wavelength, outer / inner</td>
<td style="text-align: right;">25.5 / 10.5 <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>μ</mi><annotation encoding="application/x-tex">\mu</annotation></semantics></math>m</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Cassette 20 kHz wavelength</td>
<td style="text-align: right;">2.4 <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>μ</mi><annotation encoding="application/x-tex">\mu</annotation></semantics></math>m</td>
</tr>
<tr class="even">
<td style="text-align: left;">CD data rate / 74 min payload</td>
<td style="text-align: right;">1.411 Mbit/s / 783 MB</td>
</tr>
<tr class="odd">
<td style="text-align: left;">16-bit / 24-bit quantisation SNR</td>
<td style="text-align: right;">98 / 146 dB</td>
</tr>
<tr class="even">
<td style="text-align: left;">100 M-track library, FLAC / in DNA</td>
<td style="text-align: right;">2.2 PB / <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mo>≈</mo><annotation encoding="application/x-tex">\approx</annotation></semantics></math>10 mg</td>
</tr>
<tr class="odd">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>T</mi><mn>60</mn></msub><annotation encoding="application/x-tex">T_{60}</annotation></semantics></math>, 1 440 m<math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msup><mi></mi><mn>3</mn></msup><annotation encoding="application/x-tex">^3</annotation></semantics></math> hall, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mover><mi>α</mi><mo accent="true">‾</mo></mover><annotation encoding="application/x-tex">\bar\alpha</annotation></semantics></math> = 0.25 / 0.40</td>
<td style="text-align: right;">1.07 / 0.67 s</td>
</tr>
</tbody>
</table>

## 9. Future Possibilities

### 9.1 Storage that outlasts the culture

<p>Two media aim at archives lasting centuries without migration. In 2017 researchers from Microsoft, the University of Washington and Twist Bioscience encoded 140 MB of archival audio from the Montreux Jazz Festival—Miles Davis’s <em>Tutu</em> and Deep Purple’s <em>Smoke on the Water</em>—in synthetic DNA and read it back without error [50]. DNA is dense and stable when kept cool and dry, but writing it remains slow and costly. Laser-written glass, developed in Microsoft’s Project Silica and reported in <em>Nature</em> in 2026 [51], stores data as nanostructures in quartz with no need for power or climate control. Either could become the “master tape” of a national sound archive.</p>

### 9.2 Music as code again

<p>Storage is moving back towards instructions. A neural codec at 1.5 kbit/s stores tokens that a trained network turns back into sound; a generative model stores, in effect, the rules of a whole style; MIDI 2.0 and stem-based releases store the parts separately so that listeners can remix. The wheel has turned from pinned cylinders through recordings to instructions decoded by a model—with the difference that today’s “performer” is a neural network whose own weights must also be preserved if the music is to be heard again.</p>

### 9.3 Adaptive and personal sound

<p>Music is likely to become less fixed: game-style adaptive scores that follow the listener’s activity, playback personalised to each listener’s measured hearing and head-related transfer function, and hearing health built into earphones. Sound-field reproduction by wave-field synthesis [52], already used in some venues, can recreate the wavefront of an instrument across a whole room rather than at a single “sweet spot”.</p>

### 9.4 Provenance and rights

<p>As synthetic music grows, its labelling becomes an engineering problem. Detection classifiers, inaudible watermarks and cryptographically signed provenance records (for example the C2PA content-credentials standard [53]) are being developed so that a listener, a streaming service or a royalty collector can tell what was performed, what was generated, and from which licensed sources. The outcome of the US training-data cases will set the economics.</p>

### 9.5 Risks

<p>Four risks deserve attention. <em>Loss of ownership</em>: streamed music can be withdrawn at any time, and a generation may own no copy of anything it loves. <em>Format and platform obsolescence</em>: digital files outlive their media only if someone migrates them. <em>Dilution</em>: a flood of low-cost synthetic tracks can drown human work in recommendation systems and dilute royalty pools. <em>Loss of performance tradition</em>: oral traditions survived three millennia because people practised them; a recording preserves a sound but not the living skill that made it. Table 8 offers an indicative outlook.</p>

<div class="tcap"><b>Table 8.</b> Outlook for sound storage and delivery (indicative)</div>

<table>

<thead>
<tr class="header">
<th style="text-align: left;">Technology</th>
<th style="text-align: left;">Status 2026</th>
<th style="text-align: left;">Likely by 2035</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">Lossless streaming</td>
<td style="text-align: left;">Mass market</td>
<td style="text-align: left;">Default everywhere</td>
</tr>
<tr class="even">
<td style="text-align: left;">Object/spatial audio</td>
<td style="text-align: left;">Premium tiers</td>
<td style="text-align: left;">Common on headphones</td>
</tr>
<tr class="odd">
<td style="text-align: left;">LE Audio / Auracast</td>
<td style="text-align: left;">Early mainstream</td>
<td style="text-align: left;">Standard feature</td>
</tr>
<tr class="even">
<td style="text-align: left;">Neural codecs</td>
<td style="text-align: left;">Research, voice</td>
<td style="text-align: left;">Mobile and archive use</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Generative music</td>
<td style="text-align: left;">Mass uploads</td>
<td style="text-align: left;">Licensed, labelled</td>
</tr>
<tr class="even">
<td style="text-align: left;">Provenance (C2PA, marks)</td>
<td style="text-align: left;">Early standards</td>
<td style="text-align: left;">Required by platforms</td>
</tr>
<tr class="odd">
<td style="text-align: left;">DNA / glass archives</td>
<td style="text-align: left;">Demonstrations</td>
<td style="text-align: left;">Niche national archives</td>
</tr>
</tbody>
</table>

## 10. Conclusions

<ol>
<li><p>Sound is a pressure wave of minute amplitude, and hearing spans a millionfold range of pressure and a thousandfold range of frequency. The ear’s logarithmic and masking behaviour has shaped every storage system, most clearly perceptual coding.</p></li>
<li><p>Musical instruments are vibrators whose overtone structure sets their character: strings and pipes are naturally harmonic, membranes and bars are not, and Indian drum makers solved the membrane problem empirically centuries before Raman explained it.</p></li>
<li><p>Music was stored for millennia as memory, notation and mechanical programmes—compact codes that rely on a trained decoder. Recording from 1877 stored the sound itself, but each medium was bounded by a physical wavelength limit: stylus against groove, head gap against tape, and finally the sampling theorem.</p></li>
<li><p>Digital audio made copies exact and, through perceptual coding, cheap enough to stream. By 2025 streaming earned about 70% of a US$ 31.7 billion industry, while vinyl, the most inefficient medium per bit, grew for a 19th year.</p></li>
<li><p>Generative AI and neural codecs are returning music to a coded, instruction-like form. The engineering questions of the next decade are provenance, long-term archiving of both sound and models, and the fair valuation of human performance.</p></li>
</ol>

## Acknowledgement

<p>The author drafted this paper with the assistance of Claude, a large language model by Anthropic, which helped gather sources, run the worked calculations and prepare figures. The author is responsible for the content and any errors.</p>

## References

1. L. E. Kinsler, A. R. Frey, A. B. Coppens and J. V. Sanders, <em>Fundamentals of Acoustics</em>, 4th ed. New York: Wiley, 2000.
2. ISO 226:2023, <em>Acoustics—Normal equal-loudness-level contours</em>. Geneva: ISO, 2023.
3. W. C. Sabine, <em>Collected Papers on Acoustics</em>. Cambridge, MA: Harvard Univ. Press, 1922.
4. N. J. Conard, M. Malina and S. C. Münzel, “New flutes document the earliest musical tradition in southwestern Germany,” <em>Nature</em>, vol. 460, pp. 737–740, 2009.
5. J. Zhang, G. Harbottle, C. Wang and Z. Kong, “Oldest playable musical instruments found at Jiahu early Neolithic site in China,” <em>Nature</em>, vol. 401, pp. 366–368, 1999.
6. Bharata, <em>The Nāṭyaśāstra</em>, chs. 28–34, transl. M. Ghosh, vol. II. Calcutta: Asiatic Society, 1961.
7. E. M. von Hornbostel and C. Sachs, “Systematik der Musikinstrumente,” <em>Zeitschrift für Ethnologie</em>, vol. 46, pp. 553–590, 1914.
8. N. H. Fletcher and T. D. Rossing, <em>The Physics of Musical Instruments</em>, 2nd ed. New York: Springer, 1998.
9. C. V. Raman, “The Indian musical drums,” <em>Proc. Indian Acad. Sci. A</em>, vol. 1, pp. 179–188, 1934.
10. T. Pinch and F. Trocco, <em>Analog Days: The Invention and Impact of the Moog Synthesizer</em>. Cambridge, MA: Harvard Univ. Press, 2002.
11. J. Chowning, “The synthesis of complex audio spectra by means of frequency modulation,” <em>J. Audio Eng. Soc.</em>, vol. 21, no. 7, pp. 526–534, 1973.
12. MIDI Association and AMEI, <em>MIDI 2.0 Specification</em>, adopted Feb. 2020.
13. UNESCO, “Tradition of Vedic chanting,” Representative List of the Intangible Cultural Heritage of Humanity, proclaimed 2003, inscribed 2008.
14. M. L. West, “The Babylonian musical notation and the Hurrian melodic texts,” <em>Music &amp; Letters</em>, vol. 75, no. 2, pp. 161–179, 1994.
15. T. Koetsier, “On the prehistory of programmable machines: musical automata, looms, calculators,” <em>Mechanism and Machine Theory</em>, vol. 36, pp. 589–603, 2001.
16. First Sounds, “Édouard-Léon Scott de Martinville: phonautograms,” 2008. [Online]. Available: <a class="uri" href="http://www.firstsounds.org/">http://www.firstsounds.org/</a>
17. R. Gelatt, <em>The Fabulous Phonograph 1877–1977</em>, 2nd ed. New York: Macmillan, 1977.
18. D. L. Morton Jr., <em>Sound Recording: The Life Story of a Technology</em>. Westport, CT: Greenwood, 2004.
19. E. D. Daniel, C. D. Mee and M. H. Clark (eds.), <em>Magnetic Recording: The First 100 Years</em>. New York: IEEE Press, 1999.
20. R. M. Dolby, “An audio noise reduction system,” <em>J. Audio Eng. Soc.</em>, vol. 15, no. 4, pp. 383–388, 1967.
21. P. C. Goldmark, R. Snepvangers and W. S. Bachman, “The Columbia long-playing microgroove recording system,” <em>Proc. IRE</em>, vol. 37, no. 8, pp. 923–927, 1949.
22. C. E. Shannon, “Communication in the presence of noise,” <em>Proc. IRE</em>, vol. 37, no. 1, pp. 10–21, 1949.
23. A. H. Reeves, “Electric signaling system,” US Patent 2 272 070, 1942 (French patent 852 183, 1938).
24. IEC 60908:1999, <em>Audio recording—Compact disc digital audio system</em>. Geneva: IEC, 1999.
25. K. C. Pohlmann, <em>Principles of Digital Audio</em>, 6th ed. New York: McGraw-Hill, 2011.
26. ISO/IEC 11172-3:1993, <em>Coding of moving pictures and associated audio—Part 3: Audio</em>.
27. K. Brandenburg, “MP3 and AAC explained,” in <em>Proc. AES 17th Int. Conf. High-Quality Audio Coding</em>, Florence, 1999.
28. J.-M. Valin, K. Vos and T. Terriberry, “Definition of the Opus audio codec,” IETF RFC 6716, 2012.
29. IFPI, “Global Music Report 2026: global recorded music revenues grow 6.4% as record companies drive innovation,” press release, Mar. 18, 2026. [Online]. Available: <a class="uri" href="https://www.ifpi.org/">https://www.ifpi.org/</a>
30. Statista, “Share of global recorded music revenue by format,” 2026 (based on IFPI Global Music Report 2026).
31. Music Business Worldwide, “Global recorded music revenues hit $31.7B in 2025, up 6.4% YoY; users of paid music subscriptions reach 837M,” Mar. 18, 2026.
32. RIAA, “RIAA reports: US recorded music annual revenue achieves new high of $11.5 billion in 2025,” press release and 2025 Year-End Revenue Report, Mar. 16, 2026.
33. Music Business Worldwide, “India added nearly 4m paid music streaming subscriptions in 2025, taking its total to 14.4m,” 2026 (citing EY–FICCI).
34. Rolling Stone, “Taylor Swift helps U.S. vinyl sales surpass $1 billion for first time since 1983,” Mar. 2026.
35. Spotify Newsroom, “Lossless listening arrives on Spotify Premium,” Sep. 10, 2025 (updated Oct. 6, 2025).
36. Notebookcheck, “Spotify launches lossless music streaming with no extra cost,” Sep. 2025.
37. ABI Research, “The Auracast broadcast audio ecosystem broadens,” research insight, 2025.
38. Bluetooth SIG, “Auracast broadcast audio: the platform foundation,” blog, 2026.
39. Music Business Worldwide, “Universal Music settles Udio lawsuit, strikes deal for licensed AI music platform,” Oct. 30, 2025.
40. TechCrunch, “Warner Music signs deal with AI music startup Suno, settles lawsuit,” Nov. 25, 2025.
41. Variety, “Sony Music, Universal Music Group sue Suno over label-backed model,” Sep. 2026.
42. Deezer Newsroom, “AI music has surpassed 50% of new music uploads for the first time,” Jul. 21, 2026.
43. TechCrunch, “Music streamer Deezer says more than 50% of daily uploads are AI-generated,” Jul. 21, 2026.
44. Deezer Newsroom, “AI-generated tracks now represent 44% of all new uploaded music,” Apr. 20, 2026.
45. N. Zeghidour, A. Luebs, A. Omran, J. Skoglund and M. Tagliasacchi, “SoundStream: an end-to-end neural audio codec,” <em>IEEE/ACM Trans. Audio, Speech, Lang. Process.</em>, vol. 30, pp. 495–507, 2022.
46. A. Défossez, J. Copet, G. Synnaeve and Y. Adi, “High fidelity neural audio compression,” <em>Trans. Mach. Learn. Res.</em>, 2023 (arXiv:2210.13438).
47. K. Vijay Anand, “Computer storage: evolution, cost per byte and the AI price shock,” Technical Paper Series, Nov. 2026. [Online]. Available: <a class="uri" href="https://haivijayanand.github.io/papers/computer-storage-evolution-cost.html">https://haivijayanand.github.io/papers/computer-storage-evolution-cost.html</a>
48. TechCrunch, “Spotify is finally launching support for lossless music streaming,” Sep. 10, 2025.
49. Y. Erlich and D. Zielinski, “DNA Fountain enables a robust and efficient storage architecture,” <em>Science</em>, vol. 355, no. 6328, pp. 950–954, 2017.
50. University of Washington Allen School News, “All that jazz: researchers preserve iconic musical performances in DNA,” Sep. 29, 2017.
51. Microsoft Research, “Project Silica’s advances in glass storage technology,” Feb. 2026; paper in <em>Nature</em>, Feb. 18, 2026.
52. A. J. Berkhout, D. de Vries and P. Vogel, “Acoustic control by wave field synthesis,” <em>J. Acoust. Soc. Am.</em>, vol. 93, no. 5, pp. 2764–2778, 1993.
53. Coalition for Content Provenance and Authenticity, <em>C2PA Technical Specification</em>, v2, 2024–2025. [Online]. Available: <a class="uri" href="https://c2pa.org/">https://c2pa.org/</a>
