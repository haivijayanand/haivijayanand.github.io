<style>
.tcap{font-family:Inter,system-ui,sans-serif;font-size:13.5px;color:var(--ink-soft);margin:22px auto 6px}
.eqn{text-align:center;font-size:1.05em;margin:14px 0;overflow-x:auto}
</style>

## Abstract

<p>For seventy years the price of storing one gigabyte fell faster than the price of almost anything else humans make: from about US$ 9.2 million per gigabyte on the 1956 IBM 350 disk to roughly one cent on a 2025 nearline hard drive, a reduction of nearly nine orders of magnitude. This paper traces that evolution across magnetic drums and cores, tape, hard disks, semiconductor DRAM and NAND flash, and optical media; quantifies the cost of storing unit data across the decades and the slowing of the decline after 2010; reviews the state of the art in 2026 (44 TB heat-assisted hard disks, 245–256 TB QLC solid-state drives, 40 TB LTO-10 tape, high-bandwidth memory); and examines the reversal that began in late 2025, when demand from artificial-intelligence (AI) data centres absorbed NAND, DRAM and hard-disk supply. Contract prices for a benchmark 256 GB TLC SSD rose about 303% in a year, consumer NVMe drives doubled or tripled at retail, and nearline hard disks went on allocation into 2027–2028. Using worked calculations, the paper estimates that the 2026 shock erased roughly four years of expected flash cost decline, compares the five-year cost of keeping 100 TB on tape, disk, flash and cloud, and outlines the technologies—HAMR to 100 TB, 300-plus-layer NAND, glass and DNA archives—that will set the cost of storage in the next decade.</p>

<p><b>Index Terms</b>—Data storage, hard disk drive, NAND flash, SSD, DRAM, HBM, magnetic tape, cost per gigabyte, Kryder’s law, memory supercycle, AI infrastructure, archival storage.</p>

## 1. Introduction

<p>Every computer needs a place to keep data, and every generation of computing has been shaped by what that place costs. The punched-card tabulators of the 1890s, the delay lines and cathode-ray tubes of the first electronic computers, the spinning disks of the mainframe era and the flash chips in today’s phones are all answers to one question: how can more bits be stored, more cheaply, and retrieved fast enough to be useful?</p>

<p>The answer improved so steadily for so long that cheap storage came to be treated as a law of nature. Between 1956 and 2025 the price of hard-disk capacity fell at an average of about 26% per year, compounded over 69 years; DRAM and NAND flash followed similar curves. Software, business models and even personal habits—keep every photograph, never delete an e-mail, log every sensor at full rate—were built on the assumption that next year’s gigabyte would be cheaper than this year’s.</p>

<p>That assumption broke in late 2025. The build-out of AI data centres created demand for high-bandwidth memory (HBM), server DRAM, enterprise solid-state drives (SSDs) and high-capacity hard disks that the three-to-five companies making these components had not planned for. Prices that had fallen for decades rose by 50% to 300% within a year.</p>

<p>This paper has four aims: (i) to trace the technical evolution of computer storage from the 1940s to 2026 (Section 3); (ii) to quantify the cost of storing unit data across the years and explain why the rate of decline slowed (Section 4); (iii) to describe the current state of the art and the 2025–26 AI-driven price shock (Sections 5 and 6); and (iv) to assess what comes next, with practical implications for engineers who generate and keep large volumes of data (Sections 7 and 8). Prices are in nominal US dollars unless stated otherwise; figures marked “indicative” are compiled from several sources of differing basis and should be read for their order of magnitude and trend.</p>

## 2. Terminology and the Storage Hierarchy

### 2.1 Memory versus storage

<p>In everyday speech “memory” and “storage” are used interchangeably, but engineers distinguish them. <em>Memory</em> (registers, SRAM caches, DRAM, HBM) is byte-addressable, directly accessed by the processor, and usually volatile: it loses its contents when power is removed. <em>Storage</em> (SSDs, hard disks, tape, optical discs) is block-addressable, reached through an input/output interface, and non-volatile. Flash memory blurs the line: it is a semiconductor memory technology used almost entirely as storage.</p>

### 2.2 Figures of merit

<p>Five quantities describe any storage technology: <em>cost per bit</em> (here US$/GB), <em>access latency</em>, <em>bandwidth</em>, <em>retention</em> (how long data survives unpowered) and <em>endurance</em> (how many writes the medium tolerates). For magnetic and optical media a sixth, <em>areal density</em> (bits per square inch), drives cost per bit: the more bits on a given platter or tape area, the cheaper each bit becomes [1].</p>

<p>No single technology wins on all counts, so computers use a hierarchy (Table 1): small amounts of fast, expensive memory near the processor and large amounts of slow, cheap storage further away. Each level is roughly ten to a thousand times slower and cheaper than the one above it.</p>

<div class="tcap"><b>Table 1.</b> The storage hierarchy in 2026 (indicative)</div>

<table>

<thead>
<tr class="header">
<th style="text-align: left;">Level</th>
<th style="text-align: left;">Technology</th>
<th style="text-align: left;">Latency</th>
<th style="text-align: left;">US$/GB</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">Registers, cache</td>
<td style="text-align: left;">SRAM on die</td>
<td style="text-align: left;">0.3–10 ns</td>
<td style="text-align: left;">–</td>
</tr>
<tr class="even">
<td style="text-align: left;">Main memory</td>
<td style="text-align: left;">DDR5 DRAM</td>
<td style="text-align: left;">80–120 ns</td>
<td style="text-align: left;">4–10</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Accelerator mem.</td>
<td style="text-align: left;">HBM3E/HBM4</td>
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mo>∼</mo><annotation encoding="application/x-tex">\sim</annotation></semantics></math>100 ns</td>
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mo>∼</mo><annotation encoding="application/x-tex">\sim</annotation></semantics></math>12</td>
</tr>
<tr class="even">
<td style="text-align: left;">Expanded mem.</td>
<td style="text-align: left;">CXL DRAM</td>
<td style="text-align: left;">170–250 ns</td>
<td style="text-align: left;">4–10</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Fast storage</td>
<td style="text-align: left;">NVMe TLC SSD</td>
<td style="text-align: left;">50–100 <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>μ</mi><annotation encoding="application/x-tex">\mu</annotation></semantics></math>s</td>
<td style="text-align: left;">0.10–0.20</td>
</tr>
<tr class="even">
<td style="text-align: left;">Capacity storage</td>
<td style="text-align: left;">QLC SSD / HDD</td>
<td style="text-align: left;">0.1–10 ms</td>
<td style="text-align: left;">0.03–0.15</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Archive</td>
<td style="text-align: left;">LTO tape</td>
<td style="text-align: left;">10–100 s</td>
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mo>∼</mo><annotation encoding="application/x-tex">\sim</annotation></semantics></math>0.005</td>
</tr>
<tr class="even">
<td style="text-align: left;">Deep archive</td>
<td style="text-align: left;">Glass, DNA</td>
<td style="text-align: left;">min–hours</td>
<td style="text-align: left;">n/a</td>
</tr>
</tbody>
</table>

## 3. Evolution of Computer Storage

### 3.1 Before electronics and the first electronic stores (1890–1955)

<p>Hollerith’s punched cards, used in the 1890 US census, were the first machine-readable data medium and remained the dominant input and archival medium until the 1970s. The first electronic computers needed working memory that could keep pace with vacuum-tube logic. Mercury delay lines (EDSAC, UNIVAC I) stored bits as acoustic pulses circulating in a tube of mercury; the Williams–Kilburn cathode-ray tube (1947) stored bits as charged spots on a screen; magnetic drums (from the late 1940s) offered larger, slower, non-volatile storage. All were bulky, fragile and expensive.</p>

### 3.2 Magnetic-core memory (1951–1975)

<p>Core memory, developed for MIT’s Whirlwind in the early 1950s, stored each bit as the direction of magnetisation in a tiny ferrite ring threaded with wires. It was non-volatile, reliable and fast for its time, and it was the main memory of almost every computer for two decades. It was also hand-woven, which kept its cost per bit high: DRAM-class memory cost the equivalent of about US$ 734 million per gigabyte in 1970 [2].</p>

### 3.3 Magnetic tape (1951–present)

<p>The UNISERVO drive of the UNIVAC I (1951) and IBM’s 726 (1952) introduced magnetic tape as bulk sequential storage. Tape has never left the data centre. Its modern form, Linear Tape-Open (LTO), reached 18 TB native capacity with LTO-9; LTO-10 launched at 30 TB in 2025 and a 40 TB cartridge followed, made possible by a thinner aramid base film that fits more tape on the same spool [3]. The LTO roadmap now runs to a 913 TB LTO-14 cartridge [4]. Tape’s advantages—lowest cost per byte, no power when idle, and an air gap against ransomware—are why it survives.</p>

### 3.4 The hard disk drive (1956–present)

<p>IBM’s 350 disk storage unit, shipped with the RAMAC 305 in 1956, held 3.75 MB on fifty 24-inch platters and leased or sold for prices equivalent to about US$ 34,500 for the unit—about US$ 9.2 million per gigabyte [1]. The milestones that followed are listed in Table 2. Four innovations dominate the story:</p>

<ol>
<li><p><em>The Winchester architecture</em> (IBM 3340, 1973): sealed head–disk assembly with low-mass heads flying on an air bearing, the basis of every later drive.</p></li>
<li><p><em>Small form factors</em>: Shugart’s ST-506 (1980, 5 MB, 5.25-inch) brought disks to personal computers; 3.5-inch and 2.5-inch drives followed.</p></li>
<li><p><em>Read-head physics</em>: thin-film inductive heads gave way to magnetoresistive (1991) and giant-magnetoresistive (GMR, 1997) heads, then tunnelling-MR heads, each allowing smaller bits to be read.</p></li>
<li><p><em>Recording physics</em>: longitudinal recording gave way to perpendicular magnetic recording (PMR, mass production from 2005–06); helium-filled enclosures (2013) allowed more, thinner platters; shingled recording (SMR) overlapped tracks; and energy-assisted recording—heat-assisted (HAMR) and microwave-assisted (MAMR)—is now taking density past 4 TB per platter.</p></li>
</ol>

<p>From 1956 to 2014 areal density rose from about two thousand bits to one trillion bits per square inch, a compound growth above 40% a year [1].</p>

<div class="tcap"><b>Table 2.</b> Selected milestones in storage technology</div>

<table>

<thead>
<tr class="header">
<th style="text-align: left;">Year</th>
<th style="text-align: left;">Milestone</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">1890</td>
<td style="text-align: left;">Hollerith punched cards (US census)</td>
</tr>
<tr class="even">
<td style="text-align: left;">1947–49</td>
<td style="text-align: left;">Williams–Kilburn tube; mercury delay lines; magnetic drums</td>
</tr>
<tr class="odd">
<td style="text-align: left;">1951</td>
<td style="text-align: left;">UNISERVO tape on UNIVAC I; core memory under development (Whirlwind)</td>
</tr>
<tr class="even">
<td style="text-align: left;">1956</td>
<td style="text-align: left;">IBM 350 RAMAC: first disk drive, 3.75 MB</td>
</tr>
<tr class="odd">
<td style="text-align: left;">1970</td>
<td style="text-align: left;">Intel 1103: first commercial DRAM chip (1 kbit)</td>
</tr>
<tr class="even">
<td style="text-align: left;">1971</td>
<td style="text-align: left;">8-inch floppy disk (IBM); Intel EPROM</td>
</tr>
<tr class="odd">
<td style="text-align: left;">1973</td>
<td style="text-align: left;">IBM 3340 “Winchester” sealed disk</td>
</tr>
<tr class="even">
<td style="text-align: left;">1980</td>
<td style="text-align: left;">Seagate ST-506, 5 MB, 5.25-inch; flash cell concept (Masuoka, Toshiba)</td>
</tr>
<tr class="odd">
<td style="text-align: left;">1982–85</td>
<td style="text-align: left;">3.5-inch floppy; CD-ROM</td>
</tr>
<tr class="even">
<td style="text-align: left;">1987</td>
<td style="text-align: left;">NAND flash presented by Toshiba</td>
</tr>
<tr class="odd">
<td style="text-align: left;">1991</td>
<td style="text-align: left;">First 3.5-inch 1 GB disk; magnetoresistive heads</td>
</tr>
<tr class="even">
<td style="text-align: left;">1997</td>
<td style="text-align: left;">GMR read heads</td>
</tr>
<tr class="odd">
<td style="text-align: left;">2000</td>
<td style="text-align: left;">USB flash drive</td>
</tr>
<tr class="even">
<td style="text-align: left;">2005–06</td>
<td style="text-align: left;">Perpendicular recording in volume; Blu-ray</td>
</tr>
<tr class="odd">
<td style="text-align: left;">2007</td>
<td style="text-align: left;">First 1 TB hard disk</td>
</tr>
<tr class="even">
<td style="text-align: left;">2011</td>
<td style="text-align: left;">NVMe specification</td>
</tr>
<tr class="odd">
<td style="text-align: left;">2013</td>
<td style="text-align: left;">3D (vertical) NAND (Samsung, 24 layers); helium-filled HDD</td>
</tr>
<tr class="even">
<td style="text-align: left;">2016–18</td>
<td style="text-align: left;">15.36 TB and 30.72 TB SSDs</td>
</tr>
<tr class="odd">
<td style="text-align: left;">2022</td>
<td style="text-align: left;">Intel winds down Optane (3D XPoint)</td>
</tr>
<tr class="even">
<td style="text-align: left;">2024</td>
<td style="text-align: left;">HAMR hard disks ship (Seagate Mozaic 3+, 30 TB+)</td>
</tr>
<tr class="odd">
<td style="text-align: left;">2025</td>
<td style="text-align: left;">245.76 TB QLC SSD (Kioxia LC9); LTO-10</td>
</tr>
<tr class="even">
<td style="text-align: left;">2026</td>
<td style="text-align: left;">44 TB HAMR HDD in volume; 256 TB SSD; glass storage in <em>Nature</em></td>
</tr>
</tbody>
</table>

### 3.5 Semiconductor memory: DRAM and SRAM (1970–present)

<p>Intel’s 1103 (1970) was the first commercially successful dynamic RAM chip; within a few years DRAM displaced core. A DRAM cell stores a bit as charge on a capacitor that leaks and must be refreshed every few milliseconds, which makes the cell tiny and cheap but volatile. Static RAM (SRAM) uses six transistors per bit, needs no refresh and is much faster, but is too large for bulk memory; it lives on the processor die as cache. DRAM followed Moore’s law for four decades, falling from about US$ 734 million per gigabyte in 1970 to about US$ 1.3 per gigabyte in 2023 [2]. Since about 2015 DRAM scaling has slowed sharply, and the latest growth area, HBM, stacks eight to sixteen DRAM dies on a logic base die beside the processor to supply the bandwidth that AI accelerators need.</p>

### 3.6 Flash memory and the solid-state drive (1980–present)

<p>Fujio Masuoka at Toshiba invented flash memory in 1980 and the NAND architecture was presented in 1987. A flash cell traps charge in a floating gate (or a charge-trap layer) above a transistor channel; the trapped charge shifts the transistor’s threshold voltage, which is read as data. Flash is non-volatile, has no moving parts and reads in tens of microseconds instead of milliseconds.</p>

<p>Flash density has grown along three axes. <em>Bits per cell</em>: single-level (SLC, 1 bit), multi-level (MLC, 2), triple (TLC, 3) and quad-level (QLC, 4) cells, each step trading endurance and speed for density; penta-level (PLC, 5) is in development. <em>Lithography</em>: planar NAND shrank to about 15 nm by the mid-2010s, where cells began to interfere with their neighbours. <em>Layers</em>: from 2013, 3D NAND stacked cells vertically. Kioxia/Sandisk’s eighth-generation BiCS uses 218 layers, SK hynix has a 321-layer QLC device, and Kioxia’s tenth generation has 332 layers with a 59% gain in areal density over the 218-layer part [5]. A fourth axis, <em>packaging</em>, now matters as much: the 245.76 TB Kioxia LC9 SSD stacks 32 two-terabit QLC dies into one 8 TB package [6].</p>

<p>SSDs first replaced hard disks as the boot drive of laptops and desktops, then as the performance tier in data centres. The NVMe interface (2011) removed the SATA bottleneck, and PCIe Gen5 drives now read at more than 14 GB/s.</p>

### 3.7 Optical and removable media

<p>The floppy disk (8-inch 1971, 5.25-inch 1976, 3.5-inch 1982), the CD-ROM (1985, 650 MB), DVD (4.7 GB) and Blu-ray (25–128 GB) carried software and data for three decades. Optical discs were cheap to replicate but never competed with hard disks on cost per writable gigabyte, and USB flash drives and the network have largely replaced them. Optical recording is, however, returning in a new form for archives (Section 7).</p>

## 4. The Cost of Storing Unit Data Across the Years

### 4.1 Data sources

<p>Long price series come mainly from J. C. McCallum’s compilation of advertised disk and memory prices from 1956 to 2024, now carried forward with retail tracking by the Stanford memory-price dataset [2] and Our World in Data [7]. Backblaze, which buys hard disks in bulk for its cloud, publishes its fleet purchase cost per gigabyte since 2009 [8]. These are <em>cheapest advertised</em> or <em>bulk purchase</em> prices, not averages; they are nominal; and pre-1980 values for whole systems are not strictly comparable with modern single drives. Fig. 1 plots the indicative series on a logarithmic scale.</p>

<div class="figrow one"><figure id="fig-1"><a class="zoom" href="img/computer-storage-evolution-cost/fig1_cost_per_gb.png" target="_blank" rel="noopener"><img src="img/computer-storage-evolution-cost/fig1_cost_per_gb.png" alt="Cheapest available price per gigabyte, 1956–2026 (nominal US$, log scale; indicative). DRAM from the McCallum/Stanford series [2]; hard disk from McCa" loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 1.</b> Cheapest available price per gigabyte, 1956–2026 (nominal US$, log scale; indicative). DRAM from the McCallum/Stanford series [2]; hard disk from McCallum, Computer History Museum and Backblaze points [1], [8], with the 2026 value a retail nearline median [9]; NAND SSD from Stanford anchors and retail tracking [2], [9], [10].<span class="credit">Chart by the author</span></figcaption></figure></div>

### 4.2 Hard disk

<p>A gigabyte of disk cost about US$ 9.2 million in 1956, about US$ 193,000 in 1980 (a 26 MB drive for US$ 5,000), about US$ 1,000 by the mid-1990s, about US$ 10 in 2000 and under a dollar by 2005. When Computerworld was founded in 1967 a megabyte of disk cost about US$ 1 million; fifty years later it cost two cents per gigabyte [11]. Backblaze paid an average US$ 0.11/GB in 2009, just under US$ 0.03/GB in 2017 and US$ 0.014/GB in 2022 when buying 16 TB drives [8].</p>

### 4.3 DRAM and NAND

<p>DRAM fell from about US$ 734 million/GB (1970) to US$ 700/GB (2000), US$ 12/GB (2010) and US$ 1.3/GB (2023) [2]. NAND entered the series later: about US$ 2.5/GB in 2010, US$ 1.0 in 2012, US$ 0.55 in 2014 and US$ 0.30 in 2016 [2], reaching roughly US$ 0.04–0.05/GB for consumer NVMe drives at the 2023 low.</p>

### 4.4 Rate of decline and its slowing

<p>Table 3 gives compound annual rates computed from the end points above, </p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>r</mi><mo>=</mo><msup><mrow><mo form="prefix" stretchy="true">(</mo><msub><mi>P</mi><mn>2</mn></msub><mi>/</mi><msub><mi>P</mi><mn>1</mn></msub><mo form="postfix" stretchy="true">)</mo></mrow><mrow><mn>1</mn><mi>/</mi><mrow><mo form="prefix" stretchy="true">(</mo><msub><mi>t</mi><mn>2</mn></msub><mo>−</mo><msub><mi>t</mi><mn>1</mn></msub><mo form="postfix" stretchy="true">)</mo></mrow></mrow></msup><mo>−</mo><mn>1</mn><mo>,</mo></mrow><annotation encoding="application/x-tex">r = \left(P_2/P_1\right)^{1/(t_2-t_1)} - 1,</annotation></semantics></math> &nbsp;&nbsp;&nbsp;(1)</p>

<p> where <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>P</mi><annotation encoding="application/x-tex">P</annotation></semantics></math> is price per gigabyte and <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>t</mi><annotation encoding="application/x-tex">t</annotation></semantics></math> the year. Over the whole history, disk cost fell about 26% per year. The rate was highest, about 39% per year, between 1980 and 2009—the era of MR and GMR heads and perpendicular recording, consistent with the 41% per year often quoted [11]. After 2009 it slowed to about 15% per year, as areal-density growth stalled near the superparamagnetic limit of conventional media until HAMR arrived. This slowing of “Kryder’s law” (the storage analogue of Moore’s law) is the most important long-term fact about storage cost: the industry was already delivering cheaper gigabytes more slowly when the AI shock hit.</p>

<div class="tcap"><b>Table 3.</b> Compound annual change in cheapest price per GB (computed)</div>

<table>

<thead>
<tr class="header">
<th style="text-align: left;">Medium</th>
<th style="text-align: left;">Period, end-point prices (US$/GB)</th>
<th style="text-align: right;">Rate / yr</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">Hard disk</td>
<td style="text-align: left;">1956–2025: <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>9.2</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup></mrow><annotation encoding="application/x-tex">9.2\times10^{6}</annotation></semantics></math> <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mo>→</mo><annotation encoding="application/x-tex">\rightarrow</annotation></semantics></math> 0.013</td>
<td style="text-align: right;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>−</mo><mn>25.6</mn><mi>%</mi></mrow><annotation encoding="application/x-tex">-25.6\%</annotation></semantics></math></td>
</tr>
<tr class="even">
<td style="text-align: left;">Hard disk</td>
<td style="text-align: left;">1980–2009: <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1.93</mn><mo>×</mo><msup><mn>10</mn><mn>5</mn></msup></mrow><annotation encoding="application/x-tex">1.93\times10^{5}</annotation></semantics></math> <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mo>→</mo><annotation encoding="application/x-tex">\rightarrow</annotation></semantics></math> 0.11</td>
<td style="text-align: right;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>−</mo><mn>39.1</mn><mi>%</mi></mrow><annotation encoding="application/x-tex">-39.1\%</annotation></semantics></math></td>
</tr>
<tr class="odd">
<td style="text-align: left;">Hard disk</td>
<td style="text-align: left;">2009–2022: 0.11 <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mo>→</mo><annotation encoding="application/x-tex">\rightarrow</annotation></semantics></math> 0.014 (Backblaze)</td>
<td style="text-align: right;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>−</mo><mn>14.7</mn><mi>%</mi></mrow><annotation encoding="application/x-tex">-14.7\%</annotation></semantics></math></td>
</tr>
<tr class="even">
<td style="text-align: left;">DRAM</td>
<td style="text-align: left;">1970–2023: <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>7.34</mn><mo>×</mo><msup><mn>10</mn><mn>8</mn></msup></mrow><annotation encoding="application/x-tex">7.34\times10^{8}</annotation></semantics></math> <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mo>→</mo><annotation encoding="application/x-tex">\rightarrow</annotation></semantics></math> 1.28</td>
<td style="text-align: right;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>−</mo><mn>31.6</mn><mi>%</mi></mrow><annotation encoding="application/x-tex">-31.6\%</annotation></semantics></math></td>
</tr>
<tr class="odd">
<td style="text-align: left;">NAND flash</td>
<td style="text-align: left;">2010–2023: 2.5 <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mo>→</mo><annotation encoding="application/x-tex">\rightarrow</annotation></semantics></math> 0.045</td>
<td style="text-align: right;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>−</mo><mn>26.6</mn><mi>%</mi></mrow><annotation encoding="application/x-tex">-26.6\%</annotation></semantics></math></td>
</tr>
<tr class="even">
<td style="text-align: left;">NAND flash</td>
<td style="text-align: left;">2016–2023: 0.30 <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mo>→</mo><annotation encoding="application/x-tex">\rightarrow</annotation></semantics></math> 0.045</td>
<td style="text-align: right;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>−</mo><mn>23.7</mn><mi>%</mi></mrow><annotation encoding="application/x-tex">-23.7\%</annotation></semantics></math></td>
</tr>
</tbody>
</table>

### 4.5 Inflation and the gap between technologies

<p>Adjusted for inflation the declines are steeper still: US consumer prices rose roughly twelve-fold between 1956 and 2025, so in constant dollars the 1956 gigabyte cost over US$ 100 million. The gap between technologies has been remarkably stable. Flash has stayed about five to ten times dearer per gigabyte than hard disk since 2010, and DRAM about 30 to 100 times dearer than flash. Predictions that flash would undercut disk for bulk storage have repeatedly been pushed back, because disk kept improving too.</p>

### 4.6 Cost of media versus cost of keeping data

<p>The price of a drive is only part of what it costs to keep data. A realistic total cost of ownership (TCO) includes redundancy (RAID or erasure coding adds 20–50% raw capacity), at least one additional copy off site, enclosures and servers, electricity and cooling, floor space, administration, and replacement of the media every five to seven years (three to five for consumer drives). Cloud object storage folds all of these into a monthly fee: Backblaze B2, for example, lists US$ 6.95 per terabyte per month and Amazon S3 Standard about US$ 23 [12]. Section 8 works through an example.</p>

## 5. Current State of the Art (2024–2026)

### 5.1 Hard disks

<p>Energy-assisted recording has finally reached volume. Seagate’s Mozaic 4+ HAMR platform ships to hyperscale cloud providers at up to 44 TB per drive; Western Digital is qualifying a 40 TB drive that uses conventional energy-assisted PMR with UltraSMR, with HAMR to follow in 2027 and a 100 TB target by 2029 [13]. Nearline (always-on, high-capacity) drives now make up most hard-disk revenue, while client hard disks continue to fade. Fig. 2 shows how the largest available drive has grown.</p>

<div class="figrow one"><figure id="fig-2"><a class="zoom" href="img/computer-storage-evolution-cost/fig2_capacity.png" target="_blank" rel="noopener"><img src="img/computer-storage-evolution-cost/fig2_capacity.png" alt="Capacity of the largest available drive (indicative, log scale). The SSD overtook the hard disk in maximum capacity around 2016; by 2025–26 the larges" loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 2.</b> Capacity of the largest available drive (indicative, log scale). The SSD overtook the hard disk in maximum capacity around 2016; by 2025–26 the largest SSDs hold five to six times more than the largest HDD, but at three to four times the price per terabyte.<span class="credit">Chart by the author</span></figcaption></figure></div>

### 5.2 Solid-state drives

<p>Enterprise SSD capacity has doubled roughly every eighteen months since 2023: Solidigm’s 61.44 TB QLC drive (2023) and 122 TB drive (late 2024) [14], Kioxia’s 245.76 TB LC9 (2025) [6] and Sandisk’s 256 TB UltraQLC SN670 (2026), with 512 TB promised for 2027 and a petabyte drive after that [15]. These drives use 2 Tb QLC dies bonded directly to their CMOS logic (CBA), PCIe Gen5 interfaces and the E3.L “ruler” form factor. At these densities a single rack holds hundreds of petabytes, and QLC flash begins to compete with hard disks for read-intensive capacity tiers.</p>

### 5.3 Memory

<p>AI accelerators carry HBM stacks of growing number and height, server DDR5 has moved to 64–128 GB modules, and the Compute Express Link (CXL) standard allows memory to be pooled and attached beyond the processor socket. Intel’s Optane (3D XPoint), the most prominent “storage-class memory”, was discontinued in 2022, leaving a latency gap between DRAM and flash that low-latency SLC flash and CXL memory now try to fill.</p>

### 5.4 Tape

<p>LTO-10 offers 30 TB and, from early 2026, 40 TB cartridges (100 TB compressed at 2.5:1) in the same drives [3]. Hyperscale clouds remain the largest tape buyers for cold archives.</p>

### 5.5 How much data, and how much storage?

<p>IDC estimates that the world will create or replicate more than 274 ZB of data in 2026, rising to about 719 ZB in 2030 (27% a year), while the installed base of storage roughly doubles from about 13 ZB to 26 ZB over the same period [16] (Fig. 3). Only a few per cent of the data created each year is ever kept: most is streamed, cached or overwritten. What decides how much is kept is, in large part, the cost of storage. When that cost rises, less is kept.</p>

<div class="figrow one"><figure id="fig-3"><a class="zoom" href="img/computer-storage-evolution-cost/fig4_datasphere.png" target="_blank" rel="noopener"><img src="img/computer-storage-evolution-cost/fig4_datasphere.png" alt="Data created or replicated per year versus the installed base of storage capacity (IDC; 2018–2025 created values from earlier IDC forecasts, 2030 fore" loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 3.</b> Data created or replicated per year versus the installed base of storage capacity (IDC; 2018–2025 created values from earlier IDC forecasts, 2030 forecast) [16], [17].<span class="credit">Chart by the author</span></figcaption></figure></div>

## 6. The AI-Driven Price Shock of 2025–2026

### 6.1 What happened

<p>Memory is a cyclical commodity: shortages (2017–18, 2021) have alternated with gluts (2019, 2022–23) as manufacturers over- and under-invest. The 2025–26 upturn began as an ordinary cyclical recovery from the 2023 trough and turned, within two quarters, into the sharpest price rise in the industry’s history. Table 4 summarises the sequence.</p>

<div class="tcap"><b>Table 4.</b> Timeline of the 2025–2026 storage price shock</div>

<table>

<thead>
<tr class="header">
<th style="text-align: left;">Date</th>
<th style="text-align: left;">Event</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">Sep 2025</td>
<td style="text-align: left;">Nearline HDD lead times stretch from a few weeks to over 52 weeks [18]; TrendForce forecasts NAND contract prices +5–10% for 4Q25 [19]</td>
</tr>
<tr class="even">
<td style="text-align: left;">4Q 2025</td>
<td style="text-align: left;">Enterprise SSD contract prices rise about 25% on average, nearly 40% for some smaller capacities [20]</td>
</tr>
<tr class="odd">
<td style="text-align: left;">3 Dec 2025</td>
<td style="text-align: left;">Micron announces exit from its Crucial consumer memory and SSD business to supply data-centre customers [21]</td>
</tr>
<tr class="even">
<td style="text-align: left;">Dec 2025</td>
<td style="text-align: left;">Reports of PC makers cutting default SSD capacity to manage shortages [22]</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Jan 2026</td>
<td style="text-align: left;">TrendForce raises 1Q26 forecasts: NAND contract +55–60% (from 33–38%), conventional DRAM +90–95% [23]</td>
</tr>
<tr class="even">
<td style="text-align: left;">1Q 2026</td>
<td style="text-align: left;">Enterprise SSD contract prices rise about 80% in the quarter [24]</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Feb 2026</td>
<td style="text-align: left;">Seagate and Western Digital report 2026 nearline output fully allocated [25]</td>
</tr>
<tr class="even">
<td style="text-align: left;">Q3 2026</td>
<td style="text-align: left;">256 GB TLC SSD contract price about US$ 134.20, against US$ 33.30 a year earlier (+303%) [26]</td>
</tr>
<tr class="odd">
<td style="text-align: left;">4Q 2026</td>
<td style="text-align: left;">Forecast NAND contract +15–20%, enterprise SSD +23–28% QoQ; consumer NAND spot prices start to soften [27], [28]</td>
</tr>
</tbody>
</table>

### 6.2 Why it happened

<p>Six mechanisms reinforced one another.</p>

<ol>
<li><p><em>Wafer reallocation to HBM.</em> An HBM die is 35–45% larger than a DRAM die of comparable capacity and needs extra stacking steps [29]. Every wafer turned to HBM removes more conventional DRAM bits than it adds. NAND is not made on the same lines, but the same three Korean, US and Japanese suppliers dominate both, and capital followed the highest margins.</p></li>
<li><p><em>Capex restraint after the 2022–23 downturn.</em> NAND makers lost heavily in 2023 and were slow to restore investment; TrendForce attributed tight supply to cautious suppliers still hesitant to expand [22].</p></li>
<li><p><em>AI inference needs storage, not only memory.</em> Retrieval-augmented generation, vector databases, model checkpoints and caches of key–value state push data from HBM to SSD. Enterprise SSD bit demand was projected to grow more than 80% in 2026, and SSD capacity per GPU was reported to be more than doubling year on year [26], [30].</p></li>
<li><p><em>Hard-disk shortage spilling into flash.</em> With nearline drives on year-long lead times, cloud buyers switched capacity tiers to QLC SSDs, adding demand for exactly the high-density NAND that was in shortest supply [19], [18].</p></li>
<li><p><em>Long-term agreements.</em> Hyperscalers signed multi-year supply contracts, sometimes with prepayment, which locked up output ahead of the spot and retail channels [30].</p></li>
<li><p><em>Retreat from the consumer channel.</em> Micron’s exit from Crucial and Solidigm’s exit from consumer SSDs removed large suppliers from retail; makers prioritised enterprise customers who buy direct at higher margins [21], [14].</p></li>
</ol>

### 6.3 Effect on prices

<p>Fig. 4 shows representative before-and-after prices. In the US retail market a Samsung 990 Pro 1 TB went from US$ 109.99 in November 2025 to US$ 199.99 in January 2026, and a WD SN700 1 TB from US$ 129.99 to US$ 299.99 [31]; a Samsung 990 Evo Plus 2 TB rose from US$ 113 to US$ 363.49 over twelve months [32]; and a WD Black SN850X 2 TB bought for US$ 173 in 2024 was listed at US$ 649 in April 2026 [33]. Kingston reported its NAND costs rose 246% during 2025 [34]. Hard disks also rose, though less: by August 2026 the median 14 TB-class nearline drive sold at about US$ 28 per terabyte, still about 3.4 times cheaper than the cheapest NVMe terabyte at about US$ 105 [9].</p>

<div class="figrow one"><figure id="fig-4"><a class="zoom" href="img/computer-storage-evolution-cost/fig3_price_shock.png" target="_blank" rel="noopener"><img src="img/computer-storage-evolution-cost/fig3_price_shock.png" alt="Representative prices before and after the shock (US$; contract price for the first item, US retail for the rest) [26], [31], [32], [33]." loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 4.</b> Representative prices before and after the shock (US$; contract price for the first item, US retail for the rest) [26], [31], [32], [33].<span class="credit">Chart by the author</span></figcaption></figure></div>

<p>The effects reached finished products. PC makers trimmed default SSD capacities from 1 TB to 512 GB in some models, consoles and smartphones were repriced, and in India—a highly price-sensitive market—consumer SSD shipments fell 72% year on year in the first quarter of 2026 according to CyberMedia Research [35].</p>

### 6.4 How many years were erased?

<p>The retail price of the cheapest NVMe gigabyte rose from about US$ 0.055 in early 2025 to about US$ 0.105 in August 2026, a factor of 1.91. At the 2016–2023 flash trend of <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>−</mo><mn>23.7</mn><mi>%</mi></mrow><annotation encoding="application/x-tex">-23.7\%</annotation></semantics></math> a year, undoing a factor of 1.91 takes </p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>n</mi><mo>=</mo><mfrac><mrow><mo>ln</mo><mn>1.91</mn></mrow><mrow><mo>−</mo><mo>ln</mo><mrow><mo form="prefix" stretchy="true">(</mo><mn>1</mn><mo>−</mo><mn>0.237</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow></mfrac><mo>=</mo><mfrac><mn>0.647</mn><mn>0.271</mn></mfrac><mo>≈</mo><mn>2.4</mn><mrow><mspace width="0.333em"></mspace><mtext mathvariant="normal"> years</mtext></mrow><mi>.</mi></mrow><annotation encoding="application/x-tex">n = \frac{\ln 1.91}{-\ln(1-0.237)} = \frac{0.647}{0.271} \approx 2.4 \text{ years}.</annotation></semantics></math> &nbsp;&nbsp;&nbsp;(2)</p>

<p> Had the trend continued over the same 1.6 years, the price would have fallen to about US$ 0.036/GB instead of rising. The gap between US$ 0.105 and US$ 0.036 is a factor of 2.9, equivalent to about four years of normal progress. In plain terms, a buyer in late 2026 paid roughly the price per gigabyte of 2020.</p>

### 6.5 Outlook

<p>New supply is coming but slowly. Kioxia and Sandisk raised capital expenditure about 40% year on year and began sampling 332-layer BiCS10 parts in mid-2026 [30]; Kioxia plans a new fab building costing over JPY 1 trillion, with operation targeted for 2029 or later [36]. Analysts broadly place meaningful consumer relief no earlier than 2027 [37]. By November 2026 consumer SSD price rises had nearly stopped and NAND spot prices were falling, while enterprise prices were still rising [28]—the usual first sign that a memory cycle is turning. Two features may make this cycle different from earlier ones: long-term contracts with hyperscalers smooth demand and reduce the chance of a glut, and suppliers have learned that the consumer channel is the one they can starve with the least cost to themselves. Consumers should expect prices to ease, but not to return quickly to the 2023 lows.</p>

## 7. Future Technologies

### 7.1 Magnetic recording

<p>HAMR heats a nanometre-scale spot of a high-coercivity medium with a laser so that it can be written, then lets it cool to lock the bit in place. Seagate shipped more than one million Mozaic HAMR drives in a single quarter of 2025 [38], and both Seagate and Western Digital target 100 TB drives by about 2029. Beyond that, heated-dot (bit-patterned) media could store each bit on a lithographically defined magnetic island. If those roadmaps hold, the hard disk will keep a three-to-five-fold cost advantage over flash for bulk storage well into the 2030s.</p>

### 7.2 Flash

<p>Layer counts will pass 400 and head toward 1,000 over the decade, using string stacking and wafer bonding of the memory array to separately made CMOS logic. PLC (5 bits per cell) would add 25% density at a further cost in endurance, which suits write-once, read-many AI datasets. Per-drive capacity of 512 TB to 1 PB is on vendor roadmaps. The cost per bit of each new layer is falling more slowly than the bit density rises, because etching ever-deeper holes is expensive; flash cost decline is therefore likely to resume at 15–20% a year rather than the 25–30% of the 2010s.</p>

### 7.3 Memory

<p>HBM4 and its successors, CXL memory pooling, and processing-in-memory aim at the “memory wall”. Emerging non-volatile memories—magnetoresistive (MRAM), resistive (ReRAM), ferroelectric (FeRAM) and phase-change—have found niches as embedded memory but none has yet matched DRAM or NAND on cost per bit.</p>

### 7.4 Archival media: glass and DNA

<p>Microsoft’s Project Silica writes data with femtosecond laser pulses as three-dimensional voxels inside glass, which survives heat, water and electromagnetic fields. A 2026 <em>Nature</em> paper showed the method working in cheap borosilicate glass with faster writing, at some cost in capacity, and estimated data lifetimes of over 10,000 years [39]. Start-ups such as Cerabyte write onto ceramic-coated glass [40]. DNA storage offers the highest theoretical density of any medium, but synthesis remains millions of times too slow and costly for general use; it is a 2030s technology at best. Table 5 summarises readiness.</p>

<div class="tcap"><b>Table 5.</b> Future storage technologies: status and expected role</div>

<table>

<thead>
<tr class="header">
<th style="text-align: left;">Technology</th>
<th style="text-align: left;">Status (2026)</th>
<th style="text-align: left;">Expected role</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">HAMR HDD</td>
<td style="text-align: left;">Volume, 44 TB</td>
<td style="text-align: left;">Bulk cloud storage, 100 TB by <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mo>∼</mo><annotation encoding="application/x-tex">\sim</annotation></semantics></math>2029</td>
</tr>
<tr class="even">
<td style="text-align: left;">3D NAND 300+ layers</td>
<td style="text-align: left;">Sampling/early volume</td>
<td style="text-align: left;">Performance and capacity tiers</td>
</tr>
<tr class="odd">
<td style="text-align: left;">PLC NAND</td>
<td style="text-align: left;">Development</td>
<td style="text-align: left;">Read-mostly AI data</td>
</tr>
<tr class="even">
<td style="text-align: left;">HBM4</td>
<td style="text-align: left;">Ramping</td>
<td style="text-align: left;">AI accelerator memory</td>
</tr>
<tr class="odd">
<td style="text-align: left;">CXL memory</td>
<td style="text-align: left;">Early deployment</td>
<td style="text-align: left;">Memory pooling</td>
</tr>
<tr class="even">
<td style="text-align: left;">MRAM/ReRAM</td>
<td style="text-align: left;">Embedded niches</td>
<td style="text-align: left;">On-chip non-volatile memory</td>
</tr>
<tr class="odd">
<td style="text-align: left;">LTO-10/11+</td>
<td style="text-align: left;">Shipping</td>
<td style="text-align: left;">Archive, air-gapped backup</td>
</tr>
<tr class="even">
<td style="text-align: left;">Glass (Silica, Cerabyte)</td>
<td style="text-align: left;">Research complete / pilots</td>
<td style="text-align: left;">Century-scale archive</td>
</tr>
<tr class="odd">
<td style="text-align: left;">DNA</td>
<td style="text-align: left;">Laboratory</td>
<td style="text-align: left;">Ultra-dense cold archive, 2030s+</td>
</tr>
</tbody>
</table>

## 8. Implications and Worked Examples

### 8.1 Five-year cost of keeping 100 TB

<p>Consider an organisation that must keep 100 TB of data for five years at late-2026 prices. Assumptions (indicative): disk and flash systems hold 2.5 times the raw capacity (erasure coding plus one off-site copy); nearline HDD at US$ 28/TB [9]; NVMe SSD at US$ 105/TB in 2026 and about US$ 55/TB in early 2025; tape as two copies on LTO-9 media at about US$ 5/TB plus one US$ 5,000 drive; cloud at US$ 6.95/TB-month [12]; electricity at US$ 0.10/kWh with about 180 W for the disk system and 150 W for the flash system. Enclosures, servers and labour are excluded because they vary widely. The results are in Fig. 5 and Table 6.</p>

<div class="tcap"><b>Table 6.</b> Worked example: keeping 100 TB for five years</div>

<table>

<thead>
<tr class="header">
<th style="text-align: left;">Option</th>
<th style="text-align: right;">Media/service</th>
<th style="text-align: right;">Energy</th>
<th style="text-align: right;">Total</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">LTO-9 tape, 2 copies</td>
<td style="text-align: right;">US$ 6,000</td>
<td style="text-align: right;">–</td>
<td style="text-align: right;">US$ 6,000</td>
</tr>
<tr class="even">
<td style="text-align: left;">Nearline HDD, 250 TB raw</td>
<td style="text-align: right;">US$ 7,000</td>
<td style="text-align: right;">US$ 788</td>
<td style="text-align: right;">US$ 7,788</td>
</tr>
<tr class="odd">
<td style="text-align: left;">NVMe SSD (2025 price)</td>
<td style="text-align: right;">US$ 13,750</td>
<td style="text-align: right;">US$ 657</td>
<td style="text-align: right;">US$ 14,407</td>
</tr>
<tr class="even">
<td style="text-align: left;">NVMe SSD (2026 price)</td>
<td style="text-align: right;">US$ 26,250</td>
<td style="text-align: right;">US$ 657</td>
<td style="text-align: right;">US$ 26,907</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Cloud object storage</td>
<td style="text-align: right;">US$ 41,700</td>
<td style="text-align: right;">incl.</td>
<td style="text-align: right;">US$ 41,700</td>
</tr>
</tbody>
</table>

<div class="figrow one"><figure id="fig-5"><a class="zoom" href="img/computer-storage-evolution-cost/fig5_tco.png" target="_blank" rel="noopener"><img src="img/computer-storage-evolution-cost/fig5_tco.png" alt="Five-year cost of keeping 100 TB under the assumptions of Section 8 (indicative; hardware other than media and all labour excluded)." loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 5.</b> Five-year cost of keeping 100 TB under the assumptions of Section 8 (indicative; hardware other than media and all labour excluded).<span class="credit">Chart by the author</span></figcaption></figure></div>

<p>Three lessons follow. First, the price shock almost doubled the cost of an all-flash archive, adding about US$ 12,500 for 100 TB. Second, hard disk and tape remain three to four times cheaper than flash for data that is read rarely; the shock widened, not narrowed, that gap. Third, cloud storage is the dearest option over five years for data that is merely kept, but it includes redundancy, power, space and administration, and it needs no capital outlay—so the comparison changes if those costs are counted or if the data is needed only briefly.</p>

### 8.2 Engineering test data

<p>Long-duration rig tests generate large raw data sets. A 16-channel vibration acquisition at 25.6 kS/s per channel, stored as 32-bit floating-point values, produces </p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>16</mn><mo>×</mo><mn>25</mn><mo>,</mo><mn>600</mn><mo>×</mo><mn>4</mn><mo>=</mo><mn>1.64</mn><mspace width="0.222em"></mspace><mtext mathvariant="normal">MB/s</mtext><mo>≈</mo><mn>5.9</mn><mspace width="0.222em"></mspace><mtext mathvariant="normal">GB/h</mtext><mi>.</mi></mrow><annotation encoding="application/x-tex">16 \times 25{,}600 \times 4 = 1.64~\text{MB/s} \approx 5.9~\text{GB/h}.</annotation></semantics></math> &nbsp;&nbsp;&nbsp;(3)</p>

<p> A 1,000-hour endurance test therefore yields about 5.9 TB of raw vibration data, or about 17.7 TB with a working copy and two backups. On nearline disk at US$ 28/TB this costs about US$ 495 in media; on NVMe flash at 2026 prices about US$ 1,860, up from about US$ 975 a year earlier. The practical guidance is: acquire to SSD, move completed runs to hard disk (or a NAS built on hard disks) within days, keep an offline copy on disk or tape, store derived features (RMS, spectra, order tracks) separately in compact form, and apply lossless compression, which typically gains 1.5 to 3 times on real sensor data. Under such a policy the price shock changes little, because only the working set sits on flash.</p>

### 8.3 Purchasing guidance

<p>For individuals and small organisations: buy flash for what must be fast (operating system, active projects) and hard disk for what must be large; avoid panic purchases at the top of a cycle; watch spot prices, which turn before retail; and treat backups as non-negotiable whatever the price, because the cost of losing data has not fallen with the cost of storing it.</p>

## 9. Conclusion

<p>Over seventy years the cost of storing a gigabyte fell by a factor of roughly 700 million on hard disk, and similar factors on DRAM and flash. That decline was driven by physics—smaller magnetic grains, better read heads, more bits per cell, more layers—and by scale. It slowed after 2010, from nearly 40% to about 15% a year for disk, as each gain became harder to win. The 2025–26 AI boom then reversed the curve for the first time in a generation: NAND and DRAM contract prices rose several-fold, consumer SSDs doubled or tripled, and hard disks went on allocation for two years ahead. The shock is cyclical in form but structural in cause, because AI workloads now consume storage as well as memory and buy it on long contracts. New fabs, HAMR disks and 300-plus-layer NAND will restore the decline, probably from 2027, but at a slower rate than the industry’s history suggests. For engineers the lesson is old and newly urgent: match each kind of data to the cheapest tier that meets its access needs, and do not assume that the next gigabyte will always be cheaper than this one.</p>

## Acknowledgement

<p>The author acknowledges the assistance of Claude (Anthropic), a large language model, in literature search, data compilation, drafting, and the preparation of figures for this paper. All interpretations and any errors remain the author’s.</p>

## References

1. Computer History Museum, “The Storage Engine: A timeline of milestones in storage technology.” [Online]. Available: <a class="uri" href="https://computerhistory.org/?p=3784">https://computerhistory.org/?p=3784</a>
2. Stanford DAM, “Memory prices: price per gigabyte over time (DRAM, NAND, HDD, HBM),” dataset based on J. C. McCallum’s compilation and Keepa retail tracking. [Online]. Available: <a class="uri" href="https://dam.stanford.edu/memory-prices.html">https://dam.stanford.edu/memory-prices.html</a>
3. Tom’s Hardware, “LTO-10 40TB native spec announced,” Nov. 2025; Fujifilm shipping from Jan. 2026.
4. StorageReview, “LTO Program unveils LTO-10 40TB Ultrium cartridge, updates roadmap toward 913TB archival tape,” Nov. 2025.
5. TrendForce News, “Kioxia targets JPY 470B yearly capex in FY26–28 …,” Jun. 3, 2026.
6. Blocks &amp; Files, “Kioxia unveils highest capacity SSD at 245.76 TB,” Jul. 23, 2025.
7. Our World in Data, “Historical cost of computer memory and storage.” [Online]. Available: <a class="uri" href="https://ourworldindata.org/grapher/historical-cost-of-computer-memory-and-storage">https://ourworldindata.org/grapher/historical-cost-of-computer-memory-and-storage</a>
8. A. Klein, “Hard drive cost per gigabyte,” Backblaze Blog, Nov. 2022 (updated Dec. 2025). [Online]. Available: <a class="uri" href="https://www.backblaze.com/blog/hard-drive-cost-per-gigabyte/">https://www.backblaze.com/blog/hard-drive-cost-per-gigabyte/</a>
9. Capital and Compute, “Why SSDs are so expensive in 2026: the NAND squeeze,” Aug. 2026.
10. Tech Insider, “SSD prices and the NAND shortage in 2026,” 2026 (citing RamPriceHistory Q1 2026 tracker).
11. L. Mearian, “CW@50: Data storage goes from $1M to 2 cents per gigabyte,” <em>Computerworld</em>, Mar. 2017.
12. Tech Insider, “Backblaze B2 vs Wasabi vs S3 (2026),” 2026. [Online]. Available: <a class="uri" href="https://tech-insider.org/backblaze-b2-vs-wasabi-vs-s3-2026/">https://tech-insider.org/backblaze-b2-vs-wasabi-vs-s3-2026/</a>
13. Horizon Technology, “The hard drive capacity race to 100TB,” 2026. [Online]. Available: <a class="uri" href="https://horizontechnology.com/news/hard-drive-capacity-race-to-100tb/">https://horizontechnology.com/news/hard-drive-capacity-race-to-100tb/</a>
14. Blocks &amp; Files, “Solidigm sheds light on SSD roadmap,” Oct. 9, 2025; TechRadar Pro, “Solidigm confirms 245+ TB SSDs set to launch before end of 2026,” 2025.
15. Blocks &amp; Files, “Sandisk unveils 256 TB SSD for AI workloads, shipping in 2026,” Aug. 5, 2025.
16. IDC, “Beyond the prompt: The hidden data and storage implications of generative AI,” Nov. 9, 2026.
17. D. Reinsel, J. Gantz and J. Rydning, “Data Age 2025: The digitization of the world,” IDC/Seagate white paper, 2018; IDC Global DataSphere Forecast 2021–2025.
18. TechRadar Pro, “Surging AI demand for HDD means you may have to wait up to a year for 32TB hard disk drives,” Sep. 2025 (citing TrendForce).
19. TrendForce, “NAND flash prices to rise 5–10% in 4Q25, driven by spillover demand for QLC products,” press release, Sep. 25, 2025.
20. TrendForce, “Enterprise SSD contract price 4Q25,” research report, Oct. 2025.
21. The Register, “Micron ditches consumer memory brand Crucial to chase AI riches,” Dec. 3, 2025.
22. TrendForce News, “NAND flash ‘dry year’ looms as stock-out risk reportedly forces PC OEMs to cut SSD specs,” Dec. 10, 2025.
23. iConnect007/TrendForce, “1Q26 memory price outlook sharply upgraded as QoQ increases hit record highs,” Jan. 2026.
24. Astute Group, “AI memory shortage drives enterprise SSD prices up 80%,” 2026 (citing TrendForce and Gartner).
25. The Register, “Hard drives already sold out for this year – AI to blame,” Feb. 20, 2026.
26. Notebookcheck, “SSD prices explode by 303% in a year as AI fuels NAND flash shortage,” Oct. 2026 (citing TrendForce).
27. Guru3D, “DRAM and NAND contract prices forecast to rise as much as 20% in Q4 2026,” Sep. 2026 (citing TrendForce).
28. HardDiskPrices, “SSD prices going up in 2026: why, and when they’ll drop,” Nov. 2026.
29. Wccftech, “You can blame LPDDR5X for smartphone price increases in 2026,” 2025.
30. TrendForce News, “Japan–U.S. NAND alliance steps up investment as Kioxia–SanDisk capex reportedly rises 40% YoY,” Jun. 1, 2026.
31. Tom’s Hardware, “Kioxia exec says the AI boom means the era of the cheap 1TB SSD is over,” 2026.
32. Tom’s Hardware, “State of play: SSD pricing one year into the AI component crisis,” 2026.
33. The Verge via Slashdot, “The AI RAM shortage is also driving up SSD prices,” Apr. 11, 2026.
34. WebProNews, “The $400 SSD that once cost $80: why PC gaming hardware feels out of reach in 2026,” Jul. 2026.
35. CyberMedia Research, “India’s consumer SSD shipments decline 72% YoY amid sharp NAND price increases,” Jun. 29, 2026.
36. TrendForce News, “Kioxia reportedly plans JPY 1T+ NAND fab in Japan, operations eyed for 2029 or later,” Aug. 27, 2026.
37. Newegg Insider, “The 2026 SSD price surge, explained: when (and what) to buy,” Oct. 2026.
38. Blocks &amp; Files, “Seagate revenues boosted by AI inferencing as HAMR tech becomes mainstream,” Oct. 30, 2025.
39. Microsoft Research, “Project Silica’s advances in glass storage technology,” Feb. 2026; paper in <em>Nature</em>, Feb. 18, 2026.
40. Blocks &amp; Files, “Optical upstarts chase century-long archive storage,” Dec. 15, 2025.
