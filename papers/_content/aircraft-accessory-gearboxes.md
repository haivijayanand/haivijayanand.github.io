<style>
.tcap{font-family:Inter,system-ui,sans-serif;font-size:13.5px;color:var(--ink-soft);margin:22px auto 6px}
.eqn{text-align:center;font-size:1.05em;margin:14px 0;overflow-x:auto}
</style>

## Abstract

<p>Every jet engine and most aircraft carry a second, less visible gearbox: the accessory gearbox. It takes a few hundred kilowatts from the engine's high-pressure spool and drives the generators, hydraulic pumps, fuel and lubrication pumps and starter that keep the engine and the aircraft alive. This paper, a follow-up to the author's general review of gearboxes, examines accessory gearboxes in depth from public sources. It explains their place in the aircraft's secondary power system and traces their history, from the accessory sections of piston engines through constant-speed drives, the airframe-mounted accessory drives (AMADs) of 1970s fighters and integrated drive generators, to the variable-frequency starter-generators of the more-electric Boeing 787. It then classifies the main arrangements: fan-case and core-mounted engine gearboxes, airframe-mounted gearboxes driven by a power take-off (PTO) shaft in twin- and single-engine fighters, and helicopter, turboprop and APU drives. For each element it discusses the design aspects: gear-train layout and ratio selection, tooth design and rating, dynamics and resonance, shafts, splines, couplings and shear sections, bearings and seals, lubrication in all attitudes, housings and materials, starting systems and electrical generation. Twenty-one worked calculations size a fighter AMAD's power budget, gear train and mesh stresses, bearing DN, heat rejection and oil jets, PTO shaft critical speed, torsional modes, a shear neck, overhung moment, starter torque and generator frequency. The paper reviews failure modes, health monitoring, qualification testing (endurance, attitude, overspeed, loss of lubrication) and sustainment. It closes with current trends and future scope: generation capacity rising from 120 kVA on the Boeing 727 to 1.45 MVA on the 787, accessory gearboxes transmitting 310–450 kW at 22 000 rpm, additively manufactured cases, fighter power and thermal management growing from 32 kW toward 80 kW, hybrid-electric engines extracting up to 20 % of power at altitude, and low-pressure-spool generators that may split or replace the single accessory gearbox.</p>

<p><b>Index Terms</b>—Accessory gearbox, AGB, airframe mounted accessory drive, AMAD, power take-off shaft, secondary power system, integrated drive generator, variable frequency generator, starter-generator, more-electric aircraft, aerospace gearing, gearbox testing, health monitoring.</p>

## 1. Introduction

<p>A gas-turbine engine makes thrust, but an aircraft also needs a steady supply of non-propulsive power. Generators feed the electrical buses. Hydraulic pumps move flight-control surfaces, landing gear and brakes. A fuel pump delivers fuel to the combustor at the right pressure. Oil pumps lubricate and cool the engine bearings. And the engine itself has to be started. Most of this power is taken mechanically from the engine’s high-pressure (HP) spool and distributed through a dedicated gearbox: the accessory gearbox (AGB). In combat aircraft the gearbox is often moved off the engine and onto the airframe, where it is called the airframe-mounted (or aircraft-mounted) accessory drive (AMAD) or accessory gearbox (AMAG) [1].</p>

<p>Accessory gearboxes are small beside the main gearboxes of helicopters or the fan-drive gearboxes of geared turbofans, but they are demanding machines. Representative public data show AGBs transmitting 310–450 kW with input shafts turning at about 22 000 rpm, carrying eight or nine gear shafts and spiral bevel gears [2], [3]. An early design review noted AMAD input speeds of about 17 000 rpm and pad speeds of 25 000 rpm [1]. The gearbox must keep working through the whole flight envelope, at all attitudes, in negative g, through starts, generator faults and seizures of individual accessories, for thousands of hours between overhauls. Many accessory gearbox failures are therefore flight-critical, since losing the gearbox means losing fuel pressure, lubrication or electrical and hydraulic power together.</p>

<p>This paper follows the author’s general review of gearboxes [4] and focuses on the accessory gearbox. Its aims are to:</p>

<ol type="1">
<li>Explain the role of the accessory gearbox in the secondary power system and how that role has evolved (Sections 2–3).</li>
<li>Classify the main arrangements on transport aircraft, fighters, helicopters and turboprops (Sections 4–5).</li>
<li>Discuss each design aspect: gear train, tooth rating and dynamics, shafts and protection devices, bearings and seals, lubrication, housings, starting and electrical generation (Sections 6–14).</li>
<li>Size representative components with worked calculations (Section 15).</li>
<li>Review failure modes, monitoring, qualification testing and sustainment (Sections 16–20).</li>
<li>Assess current trends and future scope, from more-electric aircraft to hybrid-electric engines (Sections 21–22).</li>
</ol>

<p>All information is from public sources: standards, published papers, patents and manufacturers’ and operators’ public statements. Representative numbers used in the worked examples are illustrative and are not taken from any particular aircraft programme.</p>

## 2. The Secondary Power System

### 2.1 Forms of Non-Propulsive Power

<p>Aircraft use four forms of secondary power: mechanical (shaft power at the gearbox pads), hydraulic, pneumatic (bleed air for cabin pressurisation, anti-icing and engine starting) and electrical. In a conventional aircraft the engine supplies pneumatic power directly by bleeding compressor air, and supplies mechanical power through the AGB, which converts it into hydraulic and electrical power in the pumps and generators mounted on it. The auxiliary power unit (APU), a small gas turbine, supplies the same forms of power on the ground and in emergencies, and drives the starters.</p>

<p>Fig. 1 shows the power flow. The HP spool drives a bevel gear pair inside the engine, the inlet or internal gearbox (IGB). A radial (tower) shaft carries the power out through a strut of the engine frame, sometimes via a transfer gearbox (TGB) and a horizontal shaft, to the AGB. In an AMAD installation, a power take-off (PTO) shaft carries the power from an engine-mounted take-off to the airframe gearbox. Each accessory sits on a mounting pad, a standardised flange with a splined drive, so that accessories can be changed on the aircraft.</p>

<div class="figrow one"><figure id="fig-1"><a class="zoom" href="img/aircraft-accessory-gearboxes/fig01_sps.png" target="_blank" rel="noopener"><img src="img/aircraft-accessory-gearboxes/fig01_sps.png" alt="Secondary power flow through an accessory gearbox. Solid arrows: power in normal operation; dashed: start power from APU, jet fuel starter (JFS) or gr" loading="lazy" style="background:#fff;width:100%;max-width:100%"></a><figcaption><b>Figure 1.</b> Secondary power flow through an accessory gearbox. Solid arrows: power in normal operation; dashed: start power from APU, jet fuel starter (JFS) or ground air.<span class="credit">Chart by the author</span></figcaption></figure></div>

### 2.2 Terminology

<p>The vocabulary of accessory drives varies between engine makers, airframers and air forces. Table 1 defines the terms used in this paper.</p>

<div class="tcap"><b>Table 1.</b> Terminology of accessory drives</div>

<table>


<thead>
<tr class="header">
<th style="text-align: left;">Term</th>
<th style="text-align: left;">Meaning</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">AGB</td>
<td style="text-align: left;">Accessory gearbox, usually engine-mounted</td>
</tr>
<tr class="even">
<td style="text-align: left;">AMAD / AMAG</td>
<td style="text-align: left;">Airframe- (or aircraft-) mounted accessory drive / gearbox, driven by a PTO shaft</td>
</tr>
<tr class="odd">
<td style="text-align: left;">ADG</td>
<td style="text-align: left;">Accessory drive gearbox (term used for the F-16 airframe gearbox)</td>
</tr>
<tr class="even">
<td style="text-align: left;">IGB</td>
<td style="text-align: left;">Inlet (internal) gearbox: bevel take-off from the HP spool inside the engine</td>
</tr>
<tr class="odd">
<td style="text-align: left;">TGB</td>
<td style="text-align: left;">Transfer gearbox: turns the radial-shaft drive toward the AGB</td>
</tr>
<tr class="even">
<td style="text-align: left;">RDS / HDS</td>
<td style="text-align: left;">Radial (tower) drive shaft / horizontal drive shaft</td>
</tr>
<tr class="odd">
<td style="text-align: left;">PTO shaft</td>
<td style="text-align: left;">Power take-off shaft from engine to an airframe gearbox</td>
</tr>
<tr class="even">
<td style="text-align: left;">Pad</td>
<td style="text-align: left;">Mounting flange and spline drive for one accessory</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Quill shaft</td>
<td style="text-align: left;">Slender intermediate drive shaft giving compliance; often carries the shear section</td>
</tr>
<tr class="even">
<td style="text-align: left;">Shear section</td>
<td style="text-align: left;">Weakened neck that fails if an accessory seizes</td>
</tr>
<tr class="odd">
<td style="text-align: left;">CSD / IDG</td>
<td style="text-align: left;">Constant-speed drive / integrated drive generator (CSD plus generator)</td>
</tr>
<tr class="even">
<td style="text-align: left;">VFG / VFSG</td>
<td style="text-align: left;">Variable-frequency generator / starter-generator</td>
</tr>
<tr class="odd">
<td style="text-align: left;">VSCF</td>
<td style="text-align: left;">Variable-speed constant-frequency (electronic conversion)</td>
</tr>
<tr class="even">
<td style="text-align: left;">ATS / JFS</td>
<td style="text-align: left;">Air turbine starter / jet fuel starter</td>
</tr>
<tr class="odd">
<td style="text-align: left;">APU / EPU</td>
<td style="text-align: left;">Auxiliary / emergency power unit</td>
</tr>
<tr class="even">
<td style="text-align: left;">PTMS</td>
<td style="text-align: left;">Power and thermal management system (F-35)</td>
</tr>
<tr class="odd">
<td style="text-align: left;">MEA</td>
<td style="text-align: left;">More-electric aircraft</td>
</tr>
</tbody>
</table>

### 2.3 Why the HP Spool

<p>Accessories are driven from the HP spool rather than the fan (low-pressure, LP) spool for three reasons. The HP spool must be turned to start the engine, so the starter has to be connected to it. The HP spool runs over a narrower relative speed range between ground idle and maximum (very roughly 60–100 %) than the LP spool (about 20–100 %), which suits pumps and generators. And engine-critical accessories (fuel and oil pumps) must keep running whenever the core runs, even if the fan is damaged. The cost is that every kilowatt taken from the HP spool affects the core’s operating point, raising turbine temperature and moving the compressor toward surge at low power settings. Section 22 returns to proposals that take power from the LP spool.</p>

### 2.4 The Accessories

<p>Table 2 lists the typical accessories, their speeds and their characteristics. The generator is usually the largest load, and its speed and torque requirements dominate the gear-train design. Hydraulic pumps impose high torque at modest speeds and severe pressure ripple. The starter imposes the highest transient torque, in the opposite direction to normal power flow.</p>

<div class="tcap"><b>Table 2.</b> Typical accessories on an accessory gearbox (indicative)</div>

<table>


<thead>
<tr class="header">
<th style="text-align: left;">Accessory</th>
<th style="text-align: left;">Typical pad speed, rpm</th>
<th style="text-align: left;">Typical power</th>
<th style="text-align: left;">Load character</th>
<th style="text-align: left;">Protection / special features</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">Generator: IDG / CF</td>
<td style="text-align: left;">12 000–24 000 (generator)</td>
<td style="text-align: left;">40–120 kVA</td>
<td style="text-align: left;">Steady; fault torque several times rated</td>
<td style="text-align: left;">Disconnect, shear section</td>
</tr>
<tr class="even">
<td style="text-align: left;">Generator: VF / VFSG</td>
<td style="text-align: left;">10 000–24 000</td>
<td style="text-align: left;">100–250 kVA</td>
<td style="text-align: left;">Steady; motoring torque at start</td>
<td style="text-align: left;">Shear section; reverse power in start mode</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Hydraulic pump</td>
<td style="text-align: left;">3 750–6 000</td>
<td style="text-align: left;">30–100 kW</td>
<td style="text-align: left;">High torque, pressure ripple</td>
<td style="text-align: left;">Shear section, case drain</td>
</tr>
<tr class="even">
<td style="text-align: left;">Fuel pump and control</td>
<td style="text-align: left;">4 000–10 000</td>
<td style="text-align: left;">5–30 kW</td>
<td style="text-align: left;">Must not fail</td>
<td style="text-align: left;">Strongest drive; no shear neck in some designs</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Lube and scavenge pumps</td>
<td style="text-align: left;">3 000–8 000</td>
<td style="text-align: left;">1–5 kW</td>
<td style="text-align: left;">Engine-critical</td>
<td style="text-align: left;">Inside or on gearbox</td>
</tr>
<tr class="even">
<td style="text-align: left;">Starter (ATS / JFS)</td>
<td style="text-align: left;">10 000–25 000</td>
<td style="text-align: left;">Peak 50–200 kW for 30–60 s</td>
<td style="text-align: left;">Transient, reverse flow</td>
<td style="text-align: left;">Overrunning clutch</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Permanent-magnet alternator, speed pick-up</td>
<td style="text-align: left;">5 000–20 000</td>
<td style="text-align: left;">&lt; 5 kW</td>
<td style="text-align: left;">Steady</td>
<td style="text-align: left;">Feeds engine control</td>
</tr>
<tr class="even">
<td style="text-align: left;">Breather / air-oil separator</td>
<td style="text-align: left;">6 000–20 000</td>
<td style="text-align: left;">&lt; 2 kW</td>
<td style="text-align: left;">Centrifugal</td>
<td style="text-align: left;">Integral</td>
</tr>
</tbody>
</table>

### 2.5 Accessory Drive Characteristics

<p>Each accessory imposes its own demands on its pad:</p>

<ul>
<li><strong>Generators</strong> are the largest and heaviest accessories. Their drive must carry steady torque, short-circuit fault torque (several times rated) and, for starter-generators, motoring torque in the reverse direction. A generator’s rotor inertia combines with the quill and gear-train stiffness to form the lowest torsional mode of the drive (Example 19). A generator that seizes is protected by its disconnect and shear section; a generator that keeps turning with a failed bearing can overheat the shared oil.</li>
<li><strong>Hydraulic pumps</strong> on aircraft are almost always variable-displacement axial-piston pumps at 21 MPa (3 000 psi) or, on newer aircraft, 35 MPa (5 000 psi). Their speed is limited by piston-shoe sliding velocity and inlet cavitation, typically to 4 000–6 000 rpm for large pumps. They inject torque ripple at the piston-passing frequency: a nine-piston pump at 5 980 rpm produces ripple at 9 × 5 980 / 60 = 897 Hz, plus subharmonics from manufacturing variation. That ripple is a significant excitation for gear-train and case modes.</li>
<li><strong>Fuel pumps</strong> combine a centrifugal boost stage with a positive-displacement gear-pump stage, and the fuel control or metering unit is often mounted on the same pad stack. Because fuel-pump loss stops the engine, the fuel pump drive is sized so that it is never the weak link, and some designs omit a shear section from the fuel pump pad altogether.</li>
<li><strong>Lubrication and scavenge pumps</strong> are gerotor or vane pumps, often stacked on one shaft inside the gearbox, with one pressure element and several scavenge elements of larger total capacity, because the scavenge flow is a froth of oil and air (Example 20).</li>
<li><strong>Starters</strong> load the gearbox only during start, but with the highest torque and in the reverse direction. Their clutches must disengage reliably and survive re-engagement (Section 13).</li>
<li><strong>Permanent-magnet alternators (PMAs)</strong> supply the engine’s electronic control independently of aircraft power, and speed sensors (phonic wheels) provide speed signals to the control. Though small, they are flight-critical for the engine.</li>
</ul>

## 3. Historical Development

<p>Fig. 2 summarises the history of accessory drives.</p>

<div class="figrow one"><figure id="fig-2"><a class="zoom" href="img/aircraft-accessory-gearboxes/fig02_timeline.png" target="_blank" rel="noopener"><img src="img/aircraft-accessory-gearboxes/fig02_timeline.png" alt="Milestones in the development of accessory drives and secondary power (ordinal spacing)." loading="lazy" style="background:#fff;width:100%;max-width:100%"></a><figcaption><b>Figure 2.</b> Milestones in the development of accessory drives and secondary power (ordinal spacing).<span class="credit">Chart by the author</span></figcaption></figure></div>

### 3.1 Piston-Engine Accessory Sections

<p>Large piston aero engines of the 1920s–1940s carried an accessory section at the rear of the crankcase, driven from the crankshaft through spur gears. Magnetos, fuel and oil pumps, a generator, a vacuum pump and a hydraulic pump were mounted on pads around it. The pad-and-spline concept, with standard flange patterns allowing accessories from different makers to be fitted, dates from this period, as do the first shear sections intended to protect the engine from a seized accessory.</p>

### 3.2 Early Jets: Tower Shafts and Core-Mounted Gearboxes

<p>Jet engines of the 1940s–1950s had no crankshaft, so accessories were driven by a bevel gear on the compressor shaft and a radial tower shaft leading to a gearbox under the engine. The resulting arrangement of IGB, radial shaft and external AGB is still standard. Early jet gearboxes ran faster than piston-engine gearboxes, which drove the adoption of precision ground gears and of jet lubrication rather than splash lubrication.</p>

### 3.3 Constant-Speed Drives and the IDG

<p>Aircraft AC power was standardised at 115 V, 400 Hz, three-phase. A synchronous generator produces 400 Hz only at one speed (12 000 rpm for a four-pole machine, 24 000 rpm for a two-pole machine). Because the HP spool varies in speed, a hydromechanical constant-speed drive (CSD), a differential gear with a variable-displacement hydraulic pump and motor, was placed between the AGB pad and the generator. From the 1970s the CSD and generator were combined in one oil-cooled case, the integrated drive generator (IDG). The IDG dominated airliners for four decades; the Boeing 777 used two 120 kVA engine-driven units plus a 120 kVA APU generator [5]. The IDG is itself a complex differential gearbox, which explains why its reliability was a recurring concern for operators.</p>

### 3.4 Variable-Speed Constant-Frequency Systems

<p>An alternative to the CSD is to let the generator turn at variable speed and convert its output electronically. Variable-speed constant-frequency (VSCF) systems using cycloconverters were developed in the 1960s and 1970s. A 1977 review reported systems rated from 20 to 150 kVA, with about 1.6 lb/kVA and 80 % efficiency for a 75 kVA unit [6]. A 1978 US Air Force-funded programme built a 150 kVA samarium–cobalt starter-generator driven at 12 000 to 21 000 rpm, whose cycloconverter also powered it as a motor for engine starting [7]. The arrangement anticipated the starter-generators of today.</p>

### 3.5 Fighter AMADs

<p>From the 1970s, combat-aircraft engines were designed with few or no accessory pads, providing only a PTO shaft. The accessories moved to an airframe-mounted gearbox. A 1984 SAE paper described how this transferred gearbox design responsibility from engine makers to airframe and gearbox makers, causing costly development problems, and noted input and pad speeds of about 17 000 and 25 000 rpm [1]. AMADs serve the F-15, F/A-18, F-22, B-2 and newer fighters such as the KF-21 (formerly KF-X) [8]–[11]. In the F-16, an engine-driven PTO shaft drives an airframe-mounted accessory drive gearbox (ADG), which US Air Force material describes as central to the aircraft’s electric power and almost every system [12].</p>

### 3.6 Variable Frequency and the More-Electric Aircraft

<p>From the 1990s, power electronics improved enough that most loads could accept variable-frequency (VF) power directly, removing the CSD altogether. The Airbus A380 entered service with four 150 kVA VF generators at 370–770 Hz [13]. The Boeing 787 went further: it eliminated engine bleed air for the cabin and used two 250 kVA variable-frequency starter-generators (VFSGs) on each engine, plus two 225 kVA units on the APU, for a total of 1.45 MVA [13], [14]. Boeing expected the architecture to extract up to 35 % less power from the engines than a bleed-air system [14]. Fig. 3 shows how installed generation has grown, almost all of it delivered through the accessory gearbox.</p>

<div class="figrow one"><figure id="fig-3"><a class="zoom" href="img/aircraft-accessory-gearboxes/fig03_power.png" target="_blank" rel="noopener"><img src="img/aircraft-accessory-gearboxes/fig03_power.png" alt="Installed electrical generation of four Boeing and Airbus transports. The B727 figure assumes three 40 kVA engine-driven units; others from [5], [13]," loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 3.</b> Installed electrical generation of four Boeing and Airbus transports. The B727 figure assumes three 40 kVA engine-driven units; others from [5], [13], [14].<span class="credit">Chart by the author</span></figcaption></figure></div>

### 3.7 Recent Engines

<p>Modern turbofans carry compact, highly loaded AGBs. Safran Transmission Systems lists the LEAP-1A accessory drive train at 310 kW and 20 500 rpm with eight gear shafts, and its AGB case is certified as either cast or machined from solid aluminium [3]. The LEAP-1B drive train transmits 310–450 kW at 22 000 rpm, with nine gear shafts in the AGB including two spiral bevel gears [2]. The business-jet Pearl 15 drive train transmits 115 kW at 22 362 rpm through 12 gear shafts and drives eight accessories [15]. The TP400 turboprop’s AGB transmits 190 kW at 18 000 rpm in cast aluminium casings [16].</p>

## 4. Arrangements

<p>Accessory gearboxes can be classified by where they are mounted and how they are driven. Fig. 4 shows the four principal arrangements and Table 3 compares them.</p>

<div class="figrow one"><figure id="fig-4"><a class="zoom" href="img/aircraft-accessory-gearboxes/fig04_arrangements.png" target="_blank" rel="noopener"><img src="img/aircraft-accessory-gearboxes/fig04_arrangements.png" alt="Four principal accessory-drive arrangements: (a) fan-case AGB on a high-bypass turbofan; (b) core-mounted engine gearbox; (c) twin-engine fighter with" loading="lazy" style="background:#fff;width:100%;max-width:100%"></a><figcaption><b>Figure 4.</b> Four principal accessory-drive arrangements: (a) fan-case AGB on a high-bypass turbofan; (b) core-mounted engine gearbox; (c) twin-engine fighter with one AMAD per engine driven by PTO shafts; (d) single-engine fighter with an engine gearbox for engine accessories and an airframe gearbox for aircraft accessories.<span class="credit">Chart by the author</span></figcaption></figure></div>

### 4.1 Fan-Case Mounted AGB

<p>On high-bypass turbofans the AGB is usually mounted on the fan case, below the engine, where it is cooler and easy to reach. The radial shaft runs from the IGB through a fan-frame strut to a TGB, which turns the drive through an angle into the AGB. To fit the curve of the fan case, these AGBs are long and banana-shaped, with a chain of spur gears along the curve and pads on both faces. The arrangement simplifies maintenance and keeps accessories out of the hot core zone. Its drawbacks are long drive trains with several bevel meshes, nacelle drag from the bulge, and exposure to fan-case vibration and to any fan-blade-off event.</p>

### 4.2 Core-Mounted AGB

<p>On low-bypass military engines, turboshafts and many turboprops the gearbox is mounted on the engine core. This is compact and keeps the drive short, but the gearbox sits in a hot, cramped compartment, and accessories add to the engine’s diameter. Core mounting is also used on some newer commercial engines to slim the nacelle, at the cost of higher environment temperatures for generators and other accessories.</p>

### 4.3 Airframe-Mounted Accessory Drives (Twin-Engine)

<p>In a twin-engine fighter, each engine drives its own AMAD through a PTO shaft (Fig. 4(c)). The AMADs carry the generators, hydraulic pumps, fuel boost pumps and the starter connection, and they are linked to an APU or a jet fuel starter (JFS) for engine starting [1]. Advantages of this arrangement include:</p>

<ul>
<li>An engine can be changed without disturbing accessories, hydraulic lines or wiring, which shortens engine-change time.</li>
<li>The engine is slimmer, which reduces frontal area and helps fit it into a low-observable airframe.</li>
<li>Accessories sit in a cooler and better protected bay.</li>
<li>Either AMAD can be decoupled from its engine and driven by the APU or ground air for ground maintenance of aircraft systems without running the engines [17].</li>
</ul>

<p>The disadvantages are the PTO shaft itself, which must tolerate engine–airframe relative movement, and the split of design responsibility noted above [1].</p>

### 4.4 Single-Engine Fighters

<p>A single-engine fighter typically uses two gearboxes (Fig. 4(d)). An engine gearbox carries the engine accessories (fuel pump and control, lubrication pumps, alternator for the engine control), while an airframe gearbox, driven through a PTO shaft, carries the aircraft accessories: generator(s), hydraulic pumps and the start system. The F-16’s ADG is a public example [12]. Since one engine drives everything, the airframe gearbox and PTO shaft are single points of failure for electrical and hydraulic power. That drives redundancy elsewhere: emergency power units, ram-air turbines and batteries.</p>

### 4.5 Helicopters

<p>In helicopters, accessories are typically driven from the main rotor gearbox, so they keep turning when an engine stops or during autorotation. Hydraulic pumps for the flight controls, generators, oil pumps and cooling fans are mounted on accessory gearboxes attached to the main gearbox, as in the front and side accessory gearboxes supplied for a new Airbus helicopter [18]. Engine accessory gearboxes remain on each turboshaft engine for engine-specific accessories.</p>

### 4.6 Turboprops and APUs

<p>Turboprops carry accessories either on the reduction gearbox (driven by the power turbine) or on a core-mounted AGB. APUs carry a compact gearbox that drives the APU’s own fuel and oil pumps and, depending on the aircraft, a generator, a load compressor or starter-generators. On the 787 the APU drives two 225 kVA starter-generators [14].</p>

<div class="tcap"><b>Table 3.</b> Comparison of accessory-drive arrangements</div>

<table>


<thead>
<tr class="header">
<th style="text-align: left;">Arrangement</th>
<th style="text-align: left;">Typical use</th>
<th style="text-align: left;">Advantages</th>
<th style="text-align: left;">Disadvantages</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">Fan-case AGB</td>
<td style="text-align: left;">High-bypass turbofans</td>
<td style="text-align: left;">Cool, accessible; standard pads</td>
<td style="text-align: left;">Long drive, several bevel meshes; nacelle bulge</td>
</tr>
<tr class="even">
<td style="text-align: left;">Core-mounted AGB</td>
<td style="text-align: left;">Low-bypass, turboshaft, turboprop</td>
<td style="text-align: left;">Short drive; compact installation</td>
<td style="text-align: left;">Hot, cramped; larger engine envelope</td>
</tr>
<tr class="odd">
<td style="text-align: left;">AMAD + PTO (twin)</td>
<td style="text-align: left;">Twin-engine fighters</td>
<td style="text-align: left;">Fast engine change; slim engine; ground maintenance mode</td>
<td style="text-align: left;">PTO shaft dynamics; split responsibility</td>
</tr>
<tr class="even">
<td style="text-align: left;">Engine GB + airframe GB (single)</td>
<td style="text-align: left;">Single-engine fighters</td>
<td style="text-align: left;">Engine accessories stay with engine</td>
<td style="text-align: left;">Single point of failure for aircraft power</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Main-gearbox accessory drives</td>
<td style="text-align: left;">Helicopters</td>
<td style="text-align: left;">Run in autorotation and engine-out</td>
<td style="text-align: left;">Adds to main gearbox complexity</td>
</tr>
<tr class="even">
<td style="text-align: left;">LP-spool / dual-spool drive</td>
<td style="text-align: left;">Research, hybrid-electric</td>
<td style="text-align: left;">Lower core penalty; more power available</td>
<td style="text-align: left;">Wide speed range; new architecture</td>
</tr>
</tbody>
</table>

## 5. Case Studies from Public Sources

<p>This section describes six installations whose general arrangement is public, to show how the arrangements of Section 4 are applied. Details are limited to what manufacturers and operators have published.</p>

### 5.1 Boeing 787: The Gearbox as a Generator Drive

<p>On the 787, each engine carries two 250 kVA VFSGs on its accessory gearbox, “half a megawatt in each engine,” and the APU carries two 225 kVA starter-generators [14]. The generators start the engines electrically, one or both per engine, with both giving a quicker start [14]. Bleed air for the cabin was eliminated, so the accessory gearbox became the path for almost all of the aircraft’s non-propulsive power. For the gearbox designer, this meant two very large generator pads per gearbox, a large reverse-torque requirement during electric starts, and fault-torque loads from 250 kVA machines. In return, the pneumatic starter and its ducting, and the constant-speed drives, disappeared from the engine.</p>

### 5.2 Airbus A380: Variable Frequency Without Starter-Generators

<p>The A380 introduced VF generation to large civil transports, with four 150 kVA VF generators operating at 370–770 Hz and two 120 kVA constant-frequency APU generators [13]. The engines kept pneumatic starting, so the gearbox kept an air turbine starter pad alongside the generator pad. The A380 is therefore an intermediate step: the CSD was removed, but power flow through the gearbox stayed one-directional in flight.</p>

### 5.3 LEAP Family: Compact, High-Power Turbofan AGBs

<p>Safran Transmission Systems’ public data on the LEAP accessory drive trains give a rare quantitative view of a current turbofan AGB. The LEAP-1A drive train transmits 310 kW at 20 500 rpm with eight gear shafts, and the AGB case is certified for both casting and machining from solid aluminium [3]. The LEAP-1B drive train, for the 737 MAX, transmits 310–450 kW at 22 000 rpm, with nine gear shafts in the AGB (including two spiral bevel gears) and two spiral bevel gears in the TGB [2]. The difference between the two variants reflects the different nacelle installations and accessory loads of the A320neo and the 737 MAX.</p>

### 5.4 F/A-18: AMAD Per Engine with Shared APU

<p>The F/A-18 uses one AMAD per engine, driven by a PTO shaft. Like the AMADs described in the SAE review [1], each carries the aircraft accessories (generator, hydraulic pump, fuel pump) and a starter connection, with the APU supplying start power. The AMAD for the A–D variants is still sustained decades after the type entered service; its manufacturer and a European licensee have supported it together since 2001 [9]. Its longevity shows how an airframe gearbox can outlive several generations of engines and accessories, provided its pads and power margins allow growth.</p>

### 5.5 F-16: Single Engine, Engine Gearbox Plus ADG

<p>The F-16 carries an engine gearbox for engine accessories and an airframe-mounted ADG for the aircraft’s generator and hydraulic pumps, driven by a PTO shaft. US Air Force material describes the ADG as a key component of the electric power system and central to almost every system on the aircraft [12]. That single-engine arrangement is backed by an emergency power unit, so the aircraft keeps essential electrical and hydraulic power if the main drive is lost.</p>

### 5.6 Helicopters: Accessory Gearboxes on the Main Gearbox

<p>In helicopters, front and side accessory gearboxes are attached to the main gearbox, as in the kit of front and left- and right-hand accessory gearboxes delivered by Avio Aero for a new Airbus helicopter [18]. Driving the hydraulic pumps and generators from the rotor drive keeps flight-control hydraulics alive during autorotation, the principal safety argument for this arrangement.</p>

### 5.7 Lessons from the Case Studies

<p>Four lessons emerge:</p>

<ol type="1">
<li>The accessory gearbox follows the aircraft’s power architecture. When bleed air is removed, the gearbox carries more power and becomes a generator drive with reverse power flow.</li>
<li>Airframe-mounted gearboxes last longer than engines. Generous pad margins, standard interfaces and maintainable designs pay off over decades of service.</li>
<li>Single-engine aircraft put a premium on emergency power independent of the gearbox.</li>
<li>Public data show the scale: hundreds of kilowatts through a gearbox of a few tens of kilograms, at input speeds above 20 000 rpm.</li>
</ol>

## 6. Gear Train Design

### 6.1 Layout Topologies

<p>An accessory gearbox is essentially a set of parallel shafts with spur gears, fed from a bevel input. Three layouts are common:</p>

<ul>
<li><strong>Simple chain (idler chain):</strong> gears in a line, each driving the next, as in curved fan-case AGBs. Every gear can carry a pad, and all meshes share one mesh frequency (Fig. 5). The input mesh carries the total power, and power falls along the chain as accessories are tapped off.</li>
<li><strong>Branched or star layout:</strong> the input gear drives several gears around it directly (Fig. 5 shows a hybrid). Power paths are short and loads are distributed, but the case is wider.</li>
<li><strong>Two-tier or compound layout:</strong> compound gears give large speed differences, for example a slow hydraulic pad beside a fast generator pad, at the cost of more shafts and bearings.</li>
</ul>

<div class="figrow one"><figure id="fig-5"><a class="zoom" href="img/aircraft-accessory-gearboxes/fig05_train.png" target="_blank" rel="noopener"><img src="img/aircraft-accessory-gearboxes/fig05_train.png" alt="Illustrative AMAD gear train with an input speed of 16 000 rpm. Tooth numbers set pad speeds; hunting-tooth ratios avoid repeated tooth pairings." loading="lazy" style="background:#fff;width:100%;max-width:100%"></a><figcaption><b>Figure 5.</b> Illustrative AMAD gear train with an input speed of 16 000 rpm. Tooth numbers set pad speeds; hunting-tooth ratios avoid repeated tooth pairings.<span class="credit">Chart by the author</span></figcaption></figure></div>

### 6.2 Ratio Selection and Pad Speeds

<p>Each accessory has an optimum speed, set by its own physics: generator speed and pole number fix frequency, hydraulic pump speed is limited by piston-shoe sliding speed and inlet cavitation, and the starter turbine is most efficient at high speed. The gear designer selects tooth numbers to reach those speeds within a few per cent, subject to four constraints:</p>

<ol type="1">
<li><strong>Hunting-tooth ratios.</strong> The tooth numbers of meshing gears should share no common factor, so every tooth meets every tooth of its mate over time and wear is spread evenly. In Fig. 5, a 74-tooth fuel-pump gear would have given exactly 8 000 rpm, but 74 = 2 × 37 would make each input tooth meet only two fuel-gear teeth. A 75-tooth gear (7 893 rpm) avoids that.</li>
<li><strong>Centre distance and case envelope.</strong> Large gears for slow pads take space; compound gears or a separate pad gearbox may be needed.</li>
<li><strong>Direction of rotation.</strong> Each pad has a specified rotation direction, which may require an idler.</li>
<li><strong>Pitch-line velocity.</strong> Speeds above about 25–30 m/s call for precision ground gears with tip relief; above 50 m/s, windage and oil-jet design become important.</li>
</ol>

### 6.3 Tooth Geometry and Rating

<p>Accessory gearboxes mostly use spur gears, because helical gears produce axial thrust that would need heavier bearings and cases. To compensate for noise and load sharing, designers use high-contact-ratio spur gears (contact ratio above 2), profile and lead modifications, and carburised and ground teeth. Manufacturers advertise carburised and ground gearing and, where specified, AGMA Class 14 accuracy for AMADs [19]. Rating follows ISO 6336 or ANSI/AGMA 2001, with AGMA 911 giving aerospace-specific design guidance [20], [21]. Two points differ from industrial practice:</p>

<ul>
<li><strong>Thin rims and webs.</strong> Aerospace gears use thin rims and webs to save weight, so rim-thickness effects on bending stress (and the risk of rim cracks that propagate through the web) must be analysed.</li>
<li><strong>Load spectra.</strong> Duty cycles include starts, generator faults and short overloads; cumulative damage is assessed against the spectrum rather than a single rating.</li>
</ul>

### 6.4 Micro-Geometry and Transmission Error

<p>At high speed, the dynamic tooth load and the noise of a mesh are governed by transmission error: the small deviation of the driven gear from its ideal position as teeth enter and leave contact. Under load, teeth bend, and an unmodified involute enters mesh early, causing impact. Designers therefore apply:</p>

<ul>
<li><strong>Tip and root relief</strong>, removing a few micrometres of material near the tip and root so that teeth pick up load gradually.</li>
<li><strong>Lead crowning or end relief</strong>, so that shaft and case deflections do not concentrate load at one end of the face.</li>
<li><strong>High-contact-ratio profiles</strong>, so that at least two tooth pairs always share load, reducing both stress and the amplitude of transmission error.</li>
</ul>

<p>Because the modifications are optimal only at one load, accessory gearbox gears are usually optimised for the most frequent load and checked across the spectrum. Load distribution is checked with system-deflection models that include shaft bending, bearing clearances and case stiffness, since thin-walled light-alloy cases deflect measurably under load.</p>

### 6.5 Gear Web Design

<p>The thin webs that make aerospace gears light also make them resonant. Diametral (nodal-diameter) modes of a gear web can be excited by the mesh force travelling around the rim, especially when the travelling-wave speed matches a forward or backward mode. Damping rings (split rings sprung into a groove in the rim), symmetric webs and web stiffening are standard measures. Rim thickness is kept above about 1.2 times tooth height where possible, so that a root crack propagates through the tooth rather than through the rim and web, which would release the whole rim.</p>

### 6.6 Dynamics and Resonance

<p>Accessory gearboxes run over a wide speed range and contain many meshes, so they are rich in excitation. The main sources are:</p>

<ul>
<li><strong>Mesh frequencies</strong> and their harmonics, from transmission error.</li>
<li><strong>Shaft orders</strong> from unbalance and misalignment.</li>
<li><strong>Pump pressure ripple</strong>, at the number of pistons times shaft speed.</li>
<li><strong>Generator torque pulsations</strong>, especially during electrical faults.</li>
</ul>

<p>Each source must be checked against the natural frequencies of the gear webs, shafts and case in a Campbell diagram (Fig. 6). A gear-web mode inside the operating range will be crossed by the mesh order, and the gear must be designed to tolerate the crossing (through damping rings, web stiffening or tuning) or the mode must be moved out of range. Thin-webbed gears with diametral nodal-line modes are a classic source of fatigue failure in high-speed aerospace gearing.</p>

<div class="figrow one"><figure id="fig-6"><a class="zoom" href="img/aircraft-accessory-gearboxes/fig06_campbell.png" target="_blank" rel="noopener"><img src="img/aircraft-accessory-gearboxes/fig06_campbell.png" alt="Campbell diagram for the input mesh of Fig. 5 (illustrative natural frequencies). The mesh order crosses a gear-web mode at 10 540 rpm, inside the ope" loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 6.</b> Campbell diagram for the input mesh of Fig. 5 (illustrative natural frequencies). The mesh order crosses a gear-web mode at 10 540 rpm, inside the operating range.<span class="credit">Chart by the author</span></figcaption></figure></div>

## 7. Shafts, Splines, Couplings and Protection

### 7.1 Splines and Quill Shafts

<p>Accessories connect to pads through involute splines. Spline wear and fretting are among the most common accessory-drive problems, and are controlled by:</p>

<ul>
<li>Oil-lubricated (wet) splines where possible, or dry-film coatings.</li>
<li>Crowned teeth to tolerate misalignment.</li>
<li>Controlled pilot fits to centre the shaft so the spline carries torque only.</li>
</ul>

<p>Many pads use a quill shaft, a slender intermediate shaft with splines at each end, which provides torsional compliance, tolerates misalignment and often contains the shear section.</p>

### 7.2 Shear Sections

<p>A shear section, a deliberately weakened neck on the accessory drive shaft, breaks if the accessory seizes, protecting the gearbox and the other accessories. The neck must be strong enough for all normal torques, including starts, faults and fatigue loading, yet weak enough to break well below the torque that would damage the gear train. A typical rule sets the shear torque at two to four times the accessory’s maximum steady torque (Example 9). Generators also carry a disconnect device that the crew can operate to separate a faulty generator from the gearbox before it seizes. Fuel pumps, whose loss would stop the engine, may be given drives stronger than the gear train.</p>

### 7.3 Clutches and Decouplers

<p>The starter is connected through an overrunning (sprag or pawl-and-ratchet) clutch, which transmits torque during the start and overruns once the engine accelerates past the starter. The clutch must survive re-engagement at speed, for example during an in-flight restart. AMADs may also include a decoupler that separates the AMAD from the PTO shaft so the APU can drive the accessories on the ground; a recent patent describes a worm-driven decoupling adapter for this function [17].</p>

### 7.4 PTO and Radial Shafts

<p>The radial shaft inside the engine and the PTO shaft between engine and AMAD are long, slender and fast. They must:</p>

<ul>
<li>Run safely relative to their bending critical speeds (Example 8, Fig. 7). Short shafts run subcritically; long ones need intermediate bearings or must pass through a critical speed with adequate damping.</li>
<li>Accommodate relative movement between engine and airframe from thermal growth, mount deflection and manoeuvre loads, usually with flexible diaphragm or disc couplings and axial slip splines.</li>
<li>Survive engine surge and torque reversals during starts.</li>
</ul>

<p>Steel and titanium tubes of the same diameter have almost the same critical speed, because the stiffness-to-density ratio E/ρ is nearly equal for both metals. Carbon-fibre tubes, with much higher E/ρ, can roughly double the safe span.</p>

<div class="figrow one"><figure id="fig-7"><a class="zoom" href="img/aircraft-accessory-gearboxes/fig07_pto.png" target="_blank" rel="noopener"><img src="img/aircraft-accessory-gearboxes/fig07_pto.png" alt="First bending critical speed of simply supported PTO tubes versus span. Steel and titanium curves nearly coincide because E/ρ is similar." loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 7.</b> First bending critical speed of simply supported PTO tubes versus span. Steel and titanium curves nearly coincide because E/ρ is similar.<span class="credit">Chart by the author</span></figcaption></figure></div>

## 8. Pads, Interfaces and Installation

### 8.1 Mounting Pads

<p>Each accessory mounts on a pad: a machined flange with a pilot bore, a bolt or stud pattern or a quick-attach-detach (QAD) V-band clamp, an internal spline, and seals and drains. Pad dimensions and spline sizes follow standard families defined in SAE aerospace standards, so that accessories from different suppliers fit the same gearbox. QAD adapters allow a heavy generator or pump to be changed in minutes without access to the bolts behind it.</p>

### 8.2 Overhung Moment

<p>Heavy accessories cantilevered from a pad impose an overhung moment on the gearbox case:</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>M</mi><mo>=</mo><mi>W</mi><mspace width="0.167em"></mspace><msub><mi>n</mi><mi>z</mi></msub><mspace width="0.167em"></mspace><mo>ℓ</mo><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>1</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">M = W\, n_z\, \ell \qquad\qquad (1)</annotation></semantics></math></p>

<p>where <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>W</mi><annotation encoding="application/x-tex">W</annotation></semantics></math> is the accessory weight, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>n</mi><mi>z</mi></msub><annotation encoding="application/x-tex">n_z</annotation></semantics></math> the load factor and <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mo>ℓ</mo><annotation encoding="application/x-tex">\ell</annotation></semantics></math> the distance from the pad face to the accessory’s centre of gravity. Pad standards limit the allowable overhung moment for each pad size, and the case must be checked for the combined moment of all accessories under manoeuvre and crash loads. Large generators may need a second support (a steady bracket to the engine or airframe), which must then accommodate thermal growth (Example 13).</p>

### 8.3 Drains, Vents and Interfaces

<p>Each pad has a drain cavity between the gearbox seal and the accessory seal, so that leakage of oil, fuel or hydraulic fluid is carried overboard rather than mixing. The gearbox also interfaces with the oil tank and coolers, chip detectors and sensors, the engine or airframe mounts, the PTO or radial shaft, fire seals and the electrical harness. Many in-service problems arise at these interfaces rather than in the gears.</p>

### 8.4 Installation and Mounts

<p>Engine-mounted gearboxes hang from the engine case on links that allow thermal growth; AMADs mount to the airframe structure through isolators or rigid mounts. The mount design sets the vibration environment of the accessories and the relative motion the PTO shaft must absorb. Mount loads include the reaction to the gearbox’s own torque: the difference between input torque and the sum of pad torques reacts through the case and mounts, reversing during starts.</p>

## 9. Bearings and Seals

<p>Accessory gearboxes use deep-groove and angular-contact ball bearings to locate shafts and cylindrical roller bearings to carry radial loads. Speeds are high but bearings are small, so DN values (bore in millimetres times speed in rpm) are moderate compared with main-shaft bearings (Fig. 8): typically 0.3–0.8 million, against about 2 million or more for engine main-shaft bearings. Vacuum-melted bearing steels such as AISI 52100 for moderate temperatures and M50 or carburising M50NiL for higher temperatures and speeds are standard, with silicon-nitride hybrid bearings increasingly used where speeds or electrical currents are a concern [22]. Bearing cages are usually machined steel or bronze, and lubrication is by oil jet or by oil mist from the meshes.</p>

<p>Shaft seals at accessory pads separate gearbox oil from the accessory, and from fuel or hydraulic fluid in the accessory. Lip seals are used at low speeds; carbon face seals at high speeds and temperatures. Seal leakage is a leading cause of unscheduled removals, and the drains between seals, which carry any leakage overboard, are an important inspection point.</p>

<div class="figrow one"><figure id="fig-8"><a class="zoom" href="img/aircraft-accessory-gearboxes/fig08_dn.png" target="_blank" rel="noopener"><img src="img/aircraft-accessory-gearboxes/fig08_dn.png" alt="Bearing DN values for the gear train of Fig. 5, against typical grease and oil-jet limits; an engine main-shaft bearing is shown for scale." loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 8.</b> Bearing DN values for the gear train of Fig. 5, against typical grease and oil-jet limits; an engine main-shaft bearing is shown for scale.<span class="credit">Chart by the author</span></figcaption></figure></div>

## 10. Lubrication and Thermal Management

### 10.1 Own Oil or Shared Oil

<p>An engine-mounted AGB normally shares the engine’s oil system: the engine oil tank, pressure pump and scavenge pumps are often mounted on the AGB itself and serve both the engine bearings and the gearbox. An AMAD usually has its own self-contained oil system, with its own sump, pumps, filter and cooler (Fig. 9), so that it can be removed and run independently. Generators with integral cooling (IDGs, oil-cooled VFGs) have a further separate oil circuit or share the gearbox oil.</p>

<p>Gas-turbine lubricants are synthetic esters specified by MIL-PRF-23699 (standard 5 cSt oils) and MIL-PRF-7808 (lower-viscosity oils for cold-start military use) [23], [24]. Their low viscosity is good for cold starts and cooling but gives thin films at gear contacts, so tooth surface finish, scuffing resistance and micropitting resistance matter more than in industrial gearboxes.</p>

<div class="figrow one"><figure id="fig-9"><a class="zoom" href="img/aircraft-accessory-gearboxes/fig09_oil.png" target="_blank" rel="noopener"><img src="img/aircraft-accessory-gearboxes/fig09_oil.png" alt="Typical self-contained AMAD oil system. Oil jets lubricate and cool the meshes and bearings; scavenge pumps return oil past chip detectors to the deae" loading="lazy" style="background:#fff;width:100%;max-width:100%"></a><figcaption><b>Figure 9.</b> Typical self-contained AMAD oil system. Oil jets lubricate and cool the meshes and bearings; scavenge pumps return oil past chip detectors to the deaerating sump.<span class="credit">Chart by the author</span></figcaption></figure></div>

### 10.2 Jet Lubrication and Heat Rejection

<p>Meshes and bearings are fed by oil jets. At high pitch-line velocities, jets are aimed into the mesh outlet (for cooling) or inlet (for lubrication) depending on speed and the designer’s experience. Churning and windage losses rise steeply with speed, so the gearbox is designed to drain freely: baffles, shrouds and scavenge points keep gears from running through pools of oil. Total losses are typically 1–3 % of transmitted power and must be removed by a fuel–oil or air–oil cooler (Example 7). Since fuel is the heat sink for most engine and gearbox heat, the growth of electrical and hydraulic heat loads on modern fighters makes thermal management a system-level constraint (Section 21).</p>

### 10.3 Attitude and Negative g

<p>An aircraft gearbox must keep oil reaching its jets and keep its scavenge pumps primed in every attitude the aircraft can fly: climbs and dives, steep banks, inverted flight and negative g. Design measures include:</p>

<ul>
<li>Sumps with multiple scavenge pick-ups, or weighted, pivoting pick-ups.</li>
<li>Deaerators and tank baffles that keep the pressure-pump inlet covered.</li>
<li>Breathers that do not dump oil overboard when inverted.</li>
<li>Restrictions in jets that keep some feed pressure during brief interruptions.</li>
</ul>

<p>Attitude capability is demonstrated on tilting rigs that rotate the running gearbox in pitch and roll (Section 17, Fig. 15).</p>

### 10.4 Loss of Lubrication

<p>Even with good design, an oil system can fail through a leak, a pump failure or a blocked filter. Rotorcraft main gearboxes must show continued operation for a period after loss of oil, and similar capability is increasingly sought for critical engine and accessory gearboxes. Design features that help include residual oil reservoirs near critical meshes, high-hot-hardness gear steels, and surface treatments that resist scuffing when the film collapses.</p>

## 11. Housings and Materials

### 11.1 Housings

<p>Accessory gearbox housings are cast aluminium or magnesium alloys, chosen for low density and good castability. Magnesium is lighter but corrodes readily; it needs careful surface treatment, sealing and inspection, and corrosion of magnesium housings is a familiar overhaul finding. Aluminium is heavier but more corrosion-resistant. Housings must hold bearing bores in alignment under thermal and mechanical loads, carry the overhung moments of heavy accessories (a generator may weigh 30–50 kg on a single pad), and survive vibration and shock. Some cases are now machined from solid aluminium or made in two alternative processes: the LEAP-1A AGB case is certified both cast and machined from solid [3].</p>

<p>Additive manufacturing (AM) is entering accessory-gearbox production. In 2022 Safran Transmission Systems produced the rear case of the M88 accessory gearbox for the Rafale by AM, a part originally designed for lost-wax casting, to support the production ramp-up [25]. Leonardo Helicopters has described an AM helicopter gearbox housing designed to be crack-tolerant (“crack-proof”) [26]. A patent describes a conformal AGB housing additively manufactured as part of a low-bypass engine’s fan duct, with oil supply and scavenge lines built into it [27]. Worn housings are also being repaired by cold-spray metal deposition, as US naval aviation has done for gearbox housings [28].</p>

### 11.2 Gear, Shaft and Bearing Materials

<p>Gears are carburised, vacuum-melted low-alloy steels such as AISI 9310 (AMS 6265) for moderate temperatures, or high-hot-hardness steels such as Pyrowear 53 and similar for higher temperatures and loss-of-lubrication tolerance. Shafts use the same steels or through-hardened grades. Table 4 summarises typical materials.</p>

<div class="tcap"><b>Table 4.</b> Typical materials and fluids in accessory gearboxes</div>

<table>


<thead>
<tr class="header">
<th style="text-align: left;">Element</th>
<th style="text-align: left;">Typical materials / specifications</th>
<th style="text-align: left;">Notes</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">Gears, gear shafts</td>
<td style="text-align: left;">AISI 9310 (AMS 6265), Pyrowear 53, other carburising steels</td>
<td style="text-align: left;">Carburised and ground; shot-peened roots</td>
</tr>
<tr class="even">
<td style="text-align: left;">Bearings</td>
<td style="text-align: left;">AISI 52100, M50, M50NiL; Si₃N₄ hybrid</td>
<td style="text-align: left;">Vacuum-melted; oil-jet lubricated</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Housings</td>
<td style="text-align: left;">Cast Al (A357 type), cast Mg (ZE41, WE43 type), machined Al; AM Al alloys</td>
<td style="text-align: left;">Corrosion protection essential for Mg</td>
</tr>
<tr class="even">
<td style="text-align: left;">Splines, quill shafts</td>
<td style="text-align: left;">Nitrided or carburised steels; dry-film or oil lubricated</td>
<td style="text-align: left;">Fretting and wear control</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Seals</td>
<td style="text-align: left;">Carbon face seals; elastomer lip seals</td>
<td style="text-align: left;">Drains between seals</td>
</tr>
<tr class="even">
<td style="text-align: left;">Lubricant</td>
<td style="text-align: left;">MIL-PRF-23699 (5 cSt ester), MIL-PRF-7808</td>
<td style="text-align: left;">Low viscosity; high-temperature stability</td>
</tr>
</tbody>
</table>

## 12. Manufacturing, Quality and Inspection

### 12.1 Gears

<p>Accessory gearbox gears are made by a well-established route. Forged blanks of vacuum-melted steel are turned, the teeth hobbed or shaped, and the parts carburised, quenched and tempered. Distortion is controlled by press quenching or low-pressure vacuum carburising with gas quenching. The teeth, bores and bearing journals are then ground. Gear-tooth grinding by form or generating methods achieves the accuracy (AGMA Class 13–14 or ISO grade 4–5 [19]) that high pitch-line velocities demand, and the profile and lead modifications of Section 6 are ground in. Shot peening of tooth roots and fillets introduces compressive residual stress that raises bending fatigue strength, and isotropic superfinishing of the flanks reduces roughness and improves resistance to micropitting and scuffing.</p>

<p>Grinding must not overheat the case. Grinding burn (local tempering or re-hardening) is a classic cause of tooth fatigue failures and is checked by nital etch or Barkhausen-noise inspection. Magnetic-particle inspection finds surface cracks, and case depth and core hardness are verified on coupons processed with each heat-treatment batch.</p>

### 12.2 Housings

<p>Cast housings are checked by radiography or computed tomography for porosity and shrinkage, pressure-tested for oil-tightness, and machined on multi-axis centres with bearing bores line-bored for alignment. Surface protection (anodising or conversion coating, primer and paint, and sealing of magnesium) is critical for corrosion life. AM housings add powder control, build-orientation and support-removal steps, hot isostatic pressing to close porosity, and more extensive CT inspection [25], [26].</p>

### 12.3 Assembly

<p>Assembly controls bearing fits and preloads, gear backlash and pattern (checked with marking compound or by measurement), and spline fits. Every gearbox then goes through the acceptance test of Section 17.4. Cleanliness during assembly matters a great deal: debris left in a new gearbox shows up on the chip detectors in the first hours and can be mistaken for real wear, or worse, can start real damage.</p>

### 12.4 Fire, Containment and Survivability

<p>An engine-mounted AGB sits in a designated fire zone, so it must contain its oil and remain intact for a specified time in a fire. Magnesium housings need particular care because the metal can burn. Gearbox cases must also contain the fragments of a failed gear or bearing, and their mounts must survive engine imbalance after a fan-blade loss. For combat aircraft, survivability adds the ability to run for some time after oil loss from battle damage, and separation or redundancy so that a single hit does not remove all secondary power.</p>

## 13. Starting Systems

<p>The starter must accelerate the HP spool through light-off to the speed at which the engine is self-sustaining, against the compressor’s aerodynamic drag, the friction of bearings and accessories, and the inertia of the spool. Fig. 10 sketches the torque balance. Common starters are:</p>

<ul>
<li><strong>Air turbine starter (ATS):</strong> a small turbine fed by APU bleed air, ground air or cross-bleed from a running engine. High power density and a falling torque–speed characteristic.</li>
<li><strong>Jet fuel starter (JFS):</strong> a small gas turbine that drives the AMAD directly, used on several fighters for self-contained starting.</li>
<li><strong>Electric starter or starter-generator:</strong> a machine that motors the engine through the AGB and then becomes a generator. On the 787 the VFSGs start the engines electrically, which removed the need for an APU load compressor for starting [14].</li>
<li><strong>Cartridge and hydraulic starters:</strong> used on some military aircraft for rapid or self-contained starts.</li>
</ul>

<p>For the gearbox, the start is the most severe torque event in the reverse direction. The starter gear, its clutch and the input bevels see their peak torque at start initiation and at clutch engagement, and the electric start-mode torque of a starter-generator must be accounted for in the gear rating.</p>

<div class="figrow one"><figure id="fig-10"><a class="zoom" href="img/aircraft-accessory-gearboxes/fig10_start.png" target="_blank" rel="noopener"><img src="img/aircraft-accessory-gearboxes/fig10_start.png" alt="Illustrative torque at the starter pad during an engine start: starter capability versus engine resisting torque. The margin between them accelerates " loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 10.</b> Illustrative torque at the starter pad during an engine start: starter capability versus engine resisting torque. The margin between them accelerates the spool.<span class="credit">Chart by the author</span></figcaption></figure></div>

## 14. Electrical Generation Through the Gearbox

### 14.1 Constant Frequency and Variable Frequency

<p>Generator electrical frequency is set by speed and pole count:</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>f</mi><mo>=</mo><mfrac><mrow><mi>p</mi><mspace width="0.167em"></mspace><mi>n</mi></mrow><mn>120</mn></mfrac><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>2</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">f = \frac{p\, n}{120} \qquad\qquad (2)</annotation></semantics></math></p>

<p>where <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>p</mi><annotation encoding="application/x-tex">p</annotation></semantics></math> is the number of poles and <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>n</mi><annotation encoding="application/x-tex">n</annotation></semantics></math> the speed in rpm. A two-pole machine gives 400 Hz at 24 000 rpm; a four-pole machine at 12 000 rpm. An IDG holds generator speed constant through its CSD whatever the engine speed; a VF generator is geared directly to the AGB and its frequency follows the HP spool (Fig. 11). Typical VF systems operate over about 360–800 Hz [13]. Over the engine’s normal operating range, HP spool speed varies by a factor of about two, which is why the VF band spans a factor of about 2.2.</p>

<div class="figrow one"><figure id="fig-11"><a class="zoom" href="img/aircraft-accessory-gearboxes/fig11_freq.png" target="_blank" rel="noopener"><img src="img/aircraft-accessory-gearboxes/fig11_freq.png" alt="Generator frequency versus HP spool speed for a directly geared VF generator and for an IDG." loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 11.</b> Generator frequency versus HP spool speed for a directly geared VF generator and for an IDG.<span class="credit">Chart by the author</span></figcaption></figure></div>

### 14.2 Effects on the Gearbox

<p>Moving from IDG to VF generation simplifies the gearbox interface, since the CSD differential gearing disappears, but brings new loads:</p>

<ul>
<li><strong>Higher rated power at the pad.</strong> The 787’s VFSGs are rated at 250 kVA each, two per engine [14]. That is twice the A380’s 150 kVA generators and more than twice the 777’s 120 kVA IDGs [5], [13].</li>
<li><strong>Start-mode torque.</strong> Starter-generators impose motoring torque in the reverse direction.</li>
<li><strong>Fault torques.</strong> A short circuit on a large synchronous machine produces a torque pulse several times rated, which the gear train and shear sections must survive.</li>
<li><strong>Higher speeds.</strong> Generator power density rises with speed. Honeywell, for example, advertises a 250 kW generator weighing about 75 lb with 95 % efficiency at rated load and output up to 1 400 Hz [29].</li>
</ul>

### 14.3 Generation Systems Compared

<p>Table 5 compares the main generation systems from the point of view of the gearbox. The trend is clear: each step removes mechanical complexity from the generator drive and moves it into power electronics, while raising the power, speed and fault energy the gearbox pad must carry.</p>

<div class="tcap"><b>Table 5.</b> Electrical generation systems and their effect on the accessory gearbox</div>

<table>


<thead>
<tr class="header">
<th style="text-align: left;">System</th>
<th style="text-align: left;">Era</th>
<th style="text-align: left;">Gearbox interface</th>
<th style="text-align: left;">Effects on gearbox</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">DC generator / starter-generator</td>
<td style="text-align: left;">1930s–today (small aircraft, helicopters)</td>
<td style="text-align: left;">Direct pad drive</td>
<td style="text-align: left;">Low power; start torque through the pad</td>
</tr>
<tr class="even">
<td style="text-align: left;">CSD + generator</td>
<td style="text-align: left;">1950s–1970s</td>
<td style="text-align: left;">CSD on pad, generator on CSD</td>
<td style="text-align: left;">Heavy overhung mass; CSD differential gearing</td>
</tr>
<tr class="odd">
<td style="text-align: left;">IDG</td>
<td style="text-align: left;">1970s–2010s</td>
<td style="text-align: left;">Single unit on pad</td>
<td style="text-align: left;">Large overhung moment; IDG disconnect; shared oil heat</td>
</tr>
<tr class="even">
<td style="text-align: left;">VSCF (cycloconverter / DC link)</td>
<td style="text-align: left;">1970s–1990s</td>
<td style="text-align: left;">Generator on pad, converter remote</td>
<td style="text-align: left;">Wide-speed generator; electronic start possible [7]</td>
</tr>
<tr class="odd">
<td style="text-align: left;">VFG</td>
<td style="text-align: left;">1990s–today</td>
<td style="text-align: left;">Generator on pad</td>
<td style="text-align: left;">Higher speed; frequency follows HP spool; simpler drive</td>
</tr>
<tr class="even">
<td style="text-align: left;">VFSG / starter-generator</td>
<td style="text-align: left;">2000s–today</td>
<td style="text-align: left;">Generator on pad, motoring for start</td>
<td style="text-align: left;">Reverse torque, high power (250 kVA), fault torques [14]</td>
</tr>
<tr class="odd">
<td style="text-align: left;">HVDC / embedded machines</td>
<td style="text-align: left;">Research and future</td>
<td style="text-align: left;">Pad or directly on spool</td>
<td style="text-align: left;">Very high speed; may bypass the AGB [30], [31]</td>
</tr>
</tbody>
</table>

### 14.4 How a Constant-Speed Drive Works

<p>A CSD keeps generator speed constant as its input speed varies by about two to one. It uses a planetary differential: one input of the differential is driven mechanically from the pad, and the other by a hydraulic unit consisting of a variable-displacement pump driving a fixed- or variable-displacement motor. With the ring and carrier as inputs and the output shaft driving the generator, the output speed is</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>n</mi><mrow><mi>g</mi><mi>e</mi><mi>n</mi></mrow></msub><mo>=</mo><msub><mi>k</mi><mn>1</mn></msub><mspace width="0.167em"></mspace><msub><mi>n</mi><mrow><mi>i</mi><mi>n</mi></mrow></msub><mo>+</mo><msub><mi>k</mi><mn>2</mn></msub><mspace width="0.167em"></mspace><msub><mi>n</mi><mrow><mi>t</mi><mi>r</mi><mi>i</mi><mi>m</mi></mrow></msub><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>3</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">n_{gen} = k_1\, n_{in} + k_2\, n_{trim} \qquad\qquad (3)</annotation></semantics></math></p>

<p>where <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>n</mi><mrow><mi>t</mi><mi>r</mi><mi>i</mi><mi>m</mi></mrow></msub><annotation encoding="application/x-tex">n_{trim}</annotation></semantics></math> is the hydraulic motor speed, positive or negative. At one input speed, the straight-through point, the hydraulic unit is stationary and all power flows mechanically. Below that point the hydraulic unit adds speed (overdrive); above it, it subtracts speed (underdrive) (Fig. 12). Because only the trim power passes through the hydraulic unit, CSDs reach overall efficiencies of 80–90 %. Their losses go into the IDG oil, which must be cooled. For the accessory gearbox, the CSD’s significance is that it isolates the generator’s large inertia from engine speed changes, but it also adds overhung mass and an oil-cooling load at the pad.</p>

<div class="figrow one"><figure id="fig-12"><a class="zoom" href="img/aircraft-accessory-gearboxes/fig18_csd.png" target="_blank" rel="noopener"><img src="img/aircraft-accessory-gearboxes/fig18_csd.png" alt="Trim speed demanded from the hydraulic unit of an illustrative CSD that is straight-through at 6 600 rpm pad speed." loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 12.</b> Trim speed demanded from the hydraulic unit of an illustrative CSD that is straight-through at 6 600 rpm pad speed.<span class="credit">Chart by the author</span></figcaption></figure></div>

## 15. Worked Calculations

<p>The examples below use representative, illustrative values, not those of any particular aircraft.</p>

### 15.1 Example 1: AMAD Power Budget

<p>Consider an AMAD on a twin-engine fighter carrying one generator, one hydraulic pump and a fuel boost pump.</p>

<ul>
<li>Generator: 60 kVA at power factor 0.85 and 90 % efficiency needs <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>60</mn><mo>×</mo><mn>0.85</mn><mi>/</mi><mn>0.90</mn><mo>=</mo><mn>56.7</mn></mrow><annotation encoding="application/x-tex">60 \times 0.85 / 0.90 = 56.7</annotation></semantics></math> kW of shaft power.</li>
<li>Hydraulic pump: 60 US gal/min (3.79 L/s) at 20.7 MPa (3 000 psi) gives <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>20.7</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup><mo>×</mo><mn>3.79</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>3</mn></mrow></msup><mo>=</mo><mn>78.4</mn></mrow><annotation encoding="application/x-tex">20.7\times10^6 \times 3.79\times10^{-3} = 78.4</annotation></semantics></math> kW hydraulic power; at 90 % overall efficiency it needs 87 kW.</li>
<li>Fuel boost pump and other loads: about 10 kW.</li>
<li>Total accessory power: about 154 kW. With a gearbox efficiency of 97 %, the input is 159 kW and the gearbox rejects about 5 kW of heat.</li>
</ul>

<p>The PTO shaft and the engine take-off must carry this power plus transient margins (fault torque, start torque).</p>

### 15.2 Example 2: Gear Train and Pad Speeds

<p>With an input of 16 000 rpm on a 37-tooth gear (Fig. 5), the pad speeds are <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>n</mi><mi>k</mi></msub><mo>=</mo><mn>16</mn><mspace width="0.167em"></mspace><mn>000</mn><mo>×</mo><mn>37</mn><mi>/</mi><msub><mi>Z</mi><mi>k</mi></msub></mrow><annotation encoding="application/x-tex">n_k = 16\,000 \times 37 / Z_k</annotation></semantics></math> for gears meshing with the input:</p>

<ul>
<li>Starter, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Z</mi><mo>=</mo><mn>29</mn></mrow><annotation encoding="application/x-tex">Z = 29</annotation></semantics></math>: 20 414 rpm.</li>
<li>Generator, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Z</mi><mo>=</mo><mn>49</mn></mrow><annotation encoding="application/x-tex">Z = 49</annotation></semantics></math>: 12 082 rpm.</li>
<li>Fuel pump, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Z</mi><mo>=</mo><mn>75</mn></mrow><annotation encoding="application/x-tex">Z = 75</annotation></semantics></math>: 7 893 rpm.</li>
</ul>

<p>The hydraulic gear (<math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Z</mi><mo>=</mo><mn>99</mn></mrow><annotation encoding="application/x-tex">Z = 99</annotation></semantics></math>) meshes with the generator gear, giving <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>12</mn><mspace width="0.167em"></mspace><mn>082</mn><mo>×</mo><mn>49</mn><mi>/</mi><mn>99</mn><mo>=</mo><mn>5</mn><mspace width="0.167em"></mspace><mn>980</mn></mrow><annotation encoding="application/x-tex">12\,082 \times 49/99 = 5\,980</annotation></semantics></math> rpm. All tooth pairs (37/29, 37/49, 37/75, 49/99) have no common factor, so they are hunting-tooth pairs. A 74-tooth fuel gear would have given exactly 8 000 rpm but would have shared the factor 37 with the input gear.</p>

### 15.3 Example 3: Pitch-Line Velocity and Mesh Frequency

<p>If the input gear has a pitch diameter of 60 mm at 16 000 rpm, its pitch-line velocity is</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>v</mi><mo>=</mo><mfrac><mrow><mi>π</mi><mi>d</mi><mi>n</mi></mrow><mn>60</mn></mfrac><mo>=</mo><mfrac><mrow><mi>π</mi><mo>×</mo><mn>0.060</mn><mo>×</mo><mn>16</mn><mspace width="0.167em"></mspace><mn>000</mn></mrow><mn>60</mn></mfrac><mo>=</mo><mn>50.3</mn><mspace width="0.222em"></mspace><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">/</mi><mi mathvariant="normal">s</mi></mrow><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>4</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">v = \frac{\pi d n}{60} = \frac{\pi \times 0.060 \times 16\,000}{60} = 50.3\ \mathrm{m/s} \qquad\qquad (4)</annotation></semantics></math></p>

<p>which is firmly in the high-speed regime. Because every mesh in the simple chain shares the same mesh frequency,</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mi>m</mi></msub><mo>=</mo><mfrac><mrow><mi>Z</mi><mspace width="0.167em"></mspace><mi>n</mi></mrow><mn>60</mn></mfrac><mo>=</mo><mfrac><mrow><mn>37</mn><mo>×</mo><mn>16</mn><mspace width="0.167em"></mspace><mn>000</mn></mrow><mn>60</mn></mfrac><mo>=</mo><mn>9</mn><mspace width="0.167em"></mspace><mn>867</mn><mspace width="0.222em"></mspace><mrow><mi mathvariant="normal">H</mi><mi mathvariant="normal">z</mi></mrow><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>5</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">f_m = \frac{Z\, n}{60} = \frac{37 \times 16\,000}{60} = 9\,867\ \mathrm{Hz} \qquad\qquad (5)</annotation></semantics></math></p>

<p>the vibration spectrum shows a single strong mesh line and its harmonics, with sidebands at the shaft speeds of whichever gear is damaged. This makes diagnosis harder than in a gearbox with distinct mesh frequencies, because the mesh line alone does not identify which mesh is faulty.</p>

### 15.4 Example 4: Generator Drive Tooth Stresses

<p>The 60 kVA generator of Example 1 at 12 082 rpm requires a torque of <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>T</mi><mo>=</mo><mn>9550</mn><mo>×</mo><mn>56.7</mn><mi>/</mi><mn>12</mn><mspace width="0.167em"></mspace><mn>082</mn><mo>=</mo><mn>44.8</mn></mrow><annotation encoding="application/x-tex">T = 9550 \times 56.7/12\,082 = 44.8</annotation></semantics></math> N·m. Rounding up to 47.7 N·m for 60 kW, a pinion of pitch diameter 50 mm carries a tangential load <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>F</mi><mi>t</mi></msub><mo>=</mo><mn>47.7</mn><mi>/</mi><mn>0.025</mn><mo>=</mo><mn>1</mn><mspace width="0.167em"></mspace><mn>910</mn></mrow><annotation encoding="application/x-tex">F_t = 47.7/0.025 = 1\,910</annotation></semantics></math> N. With face width <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>b</mi><mo>=</mo><mn>15</mn></mrow><annotation encoding="application/x-tex">b = 15</annotation></semantics></math> mm, module <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>m</mi><mo>=</mo><mn>2</mn></mrow><annotation encoding="application/x-tex">m = 2</annotation></semantics></math> mm and a Lewis form factor <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Y</mi><mo>=</mo><mn>0.35</mn></mrow><annotation encoding="application/x-tex">Y = 0.35</annotation></semantics></math>, the nominal bending stress is</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>σ</mi><mi>b</mi></msub><mo>=</mo><mfrac><msub><mi>F</mi><mi>t</mi></msub><mrow><mi>b</mi><mspace width="0.167em"></mspace><mi>m</mi><mspace width="0.167em"></mspace><mi>Y</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>1</mn><mspace width="0.167em"></mspace><mn>910</mn></mrow><mrow><mn>15</mn><mo>×</mo><mn>2</mn><mo>×</mo><mn>0.35</mn></mrow></mfrac><mo>=</mo><mn>182</mn><mspace width="0.222em"></mspace><mrow><mi mathvariant="normal">M</mi><mi mathvariant="normal">P</mi><mi mathvariant="normal">a</mi></mrow><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>6</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">\sigma_b = \frac{F_t}{b\, m\, Y} = \frac{1\,910}{15 \times 2 \times 0.35} = 182\ \mathrm{MPa} \qquad\qquad (6)</annotation></semantics></math></p>

<p>For contact stress with gear ratio <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>u</mi><mo>=</mo><mn>1.5</mn></mrow><annotation encoding="application/x-tex">u = 1.5</annotation></semantics></math>, elasticity factor <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>Z</mi><mi>E</mi></msub><mo>=</mo><mn>189.8</mn><mspace width="0.222em"></mspace><msqrt><mrow><mi mathvariant="normal">M</mi><mi mathvariant="normal">P</mi><mi mathvariant="normal">a</mi></mrow></msqrt></mrow><annotation encoding="application/x-tex">Z_E = 189.8\ \sqrt{\mathrm{MPa}}</annotation></semantics></math> and zone factor <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>Z</mi><mi>H</mi></msub><mo>=</mo><mn>2.49</mn></mrow><annotation encoding="application/x-tex">Z_H = 2.49</annotation></semantics></math>:</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mtable><mtr><mtd columnalign="right" style="text-align: right"><msub><mi>σ</mi><mi>H</mi></msub></mtd><mtd columnalign="left" style="text-align: left"><mo>=</mo><msub><mi>Z</mi><mi>E</mi></msub><msub><mi>Z</mi><mi>H</mi></msub><msqrt><mrow><mfrac><msub><mi>F</mi><mi>t</mi></msub><mrow><mi>b</mi><mspace width="0.167em"></mspace><msub><mi>d</mi><mn>1</mn></msub></mrow></mfrac><mo>⋅</mo><mfrac><mrow><mi>u</mi><mo>+</mo><mn>1</mn></mrow><mi>u</mi></mfrac></mrow></msqrt></mtd></mtr><mtr><mtd columnalign="right" style="text-align: right"></mtd><mtd columnalign="left" style="text-align: left"><mo>=</mo><mn>189.8</mn><mo>×</mo><mn>2.49</mn><mo>×</mo><msqrt><mrow><mn>2.55</mn><mo>×</mo><mn>1.67</mn></mrow></msqrt><mo>=</mo><mn>974</mn><mspace width="0.222em"></mspace><mrow><mi mathvariant="normal">M</mi><mi mathvariant="normal">P</mi><mi mathvariant="normal">a</mi></mrow></mtd></mtr></mtable><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>7</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">\begin{aligned}\sigma_H &amp;= Z_E Z_H \sqrt{\frac{F_t}{b\, d_1}\cdot\frac{u+1}{u}}\\ &amp;= 189.8 \times 2.49 \times \sqrt{2.55 \times 1.67} = 974\ \mathrm{MPa}\end{aligned} \qquad\qquad (7)</annotation></semantics></math></p>

<p>Both values are nominal. Dynamic, load-distribution and life factors, and the generator’s short-circuit torque (several times rated), must be applied under ISO 6336 or AGMA 2001 [20], [21]. Even so, they show the comfortable margins that carburised gears (allowable bending around 400–500 MPa and contact around 1 400–1 500 MPa) can provide at this size.</p>

### 15.5 Example 5: Bearing DN Values

<p>A 30 mm bore bearing on the input shaft at 16 000 rpm has DN = 30 × 16 000 = 0.48 million. A 25 mm bearing on the starter shaft at 20 414 rpm has DN = 0.51 million (Fig. 8). These values exceed typical grease limits (about 0.35 million) but are well within the capability of oil-jet lubricated bearings in aerospace steels, which run at 1–2 million or more [22].</p>

### 15.6 Example 6: Hydraulic Pad Torque

<p>The hydraulic pump of Example 1 needs 87 kW at 5 980 rpm:</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>T</mi><mo>=</mo><mfrac><mrow><mn>9550</mn><mo>×</mo><mn>87</mn></mrow><mrow><mn>5</mn><mspace width="0.167em"></mspace><mn>980</mn></mrow></mfrac><mo>=</mo><mn>139</mn><mspace width="0.222em"></mspace><mrow><mi mathvariant="normal">N</mi><mspace width="0.167em"></mspace><mi mathvariant="normal">m</mi></mrow><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>8</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">T = \frac{9550 \times 87}{5\,980} = 139\ \mathrm{N\,m} \qquad\qquad (8)</annotation></semantics></math></p>

<p>That is the largest steady pad torque in the gearbox, which is why hydraulic pads have the largest splines and the most robust shear sections.</p>

### 15.7 Example 7: Heat Rejection and Oil Flow

<p>A modern turbofan AGB transmitting 400 kW (within the 310–450 kW range of the LEAP-1B drive train [2]) at 98 % efficiency rejects 8 kW. With oil density 880 kg/m³, specific heat 2 000 J/(kg·K) and a 20 K temperature rise:</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Q</mi><mo>=</mo><mfrac><msub><mi>P</mi><mrow><mi>l</mi><mi>o</mi><mi>s</mi><mi>s</mi></mrow></msub><mrow><mi>ρ</mi><mspace width="0.167em"></mspace><msub><mi>c</mi><mi>p</mi></msub><mspace width="0.167em"></mspace><mi>Δ</mi><mi>T</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>8</mn><mspace width="0.167em"></mspace><mn>000</mn></mrow><mrow><mn>880</mn><mo>×</mo><mn>2</mn><mspace width="0.167em"></mspace><mn>000</mn><mo>×</mo><mn>20</mn></mrow></mfrac><mo>=</mo><mn>2.27</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>4</mn></mrow></msup><mspace width="0.222em"></mspace><mrow><msup><mi mathvariant="normal">m</mi><mn mathvariant="normal">3</mn></msup><mi mathvariant="normal">/</mi><mi mathvariant="normal">s</mi></mrow><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>9</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">Q = \frac{P_{loss}}{\rho\, c_p\, \Delta T} = \frac{8\,000}{880 \times 2\,000 \times 20} = 2.27\times10^{-4}\ \mathrm{m^3/s} \qquad\qquad (9)</annotation></semantics></math></p>

<p>or about 13.6 L/min of oil through the gearbox. The generator’s own losses (5 % of 250 kVA is 12.5 kW for a large starter-generator) usually go into a separate or shared oil circuit and can exceed the gear losses.</p>

### 15.8 Example 8: PTO Shaft Critical Speed

<p>A steel PTO tube of 50 mm outside and 46 mm inside diameter, simply supported over span <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>L</mi><annotation encoding="application/x-tex">L</annotation></semantics></math>, has its first bending critical speed at</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>ω</mi><mi>c</mi></msub><mo>=</mo><mfrac><msup><mi>π</mi><mn>2</mn></msup><msup><mi>L</mi><mn>2</mn></msup></mfrac><msqrt><mfrac><mrow><mi>E</mi><mi>I</mi></mrow><mrow><mi>ρ</mi><mi>A</mi></mrow></mfrac></msqrt><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>10</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">\omega_c = \frac{\pi^2}{L^2}\sqrt{\frac{E I}{\rho A}} \qquad\qquad (10)</annotation></semantics></math></p>

<p>With <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>E</mi><mo>=</mo><mn>205</mn></mrow><annotation encoding="application/x-tex">E = 205</annotation></semantics></math> GPa and <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>ρ</mi><mo>=</mo><mn>7</mn><mspace width="0.167em"></mspace><mn>850</mn></mrow><annotation encoding="application/x-tex">\rho = 7\,850</annotation></semantics></math> kg/m³, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>ω</mi><mi>c</mi></msub><annotation encoding="application/x-tex">\omega_c</annotation></semantics></math> corresponds to 5 680 rpm at <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>L</mi><mo>=</mo><mn>1.2</mn></mrow><annotation encoding="application/x-tex">L = 1.2</annotation></semantics></math> m, 12 780 rpm at 0.8 m and 22 720 rpm at 0.6 m (Fig. 7). For a shaft running at 16 000 rpm with a 25 % separation margin, the span must be below about 0.64 m. Otherwise the shaft must run supercritically with damped intermediate supports, or be made of carbon fibre. A 60 × 3 mm CFRP tube with <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>E</mi><mo>=</mo><mn>130</mn></mrow><annotation encoding="application/x-tex">E = 130</annotation></semantics></math> GPa and <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>ρ</mi><mo>=</mo><mn>1</mn><mspace width="0.167em"></mspace><mn>600</mn></mrow><annotation encoding="application/x-tex">\rho = 1\,600</annotation></semantics></math> kg/m³ reaches 26 790 rpm at 0.8 m.</p>

### 15.9 Example 9: Shear Neck Sizing

<p>For the 60 kW generator pad (47.7 N·m), a shear torque of three times rated, 143 N·m, is chosen. With an ultimate tensile strength of 1 100 MPa and ultimate shear strength taken as 0.6 of that, 660 MPa, a solid neck shears at</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>d</mi><mo>=</mo><msup><mrow><mo form="prefix" stretchy="true">(</mo><mfrac><mrow><mn>16</mn><mspace width="0.167em"></mspace><mi>T</mi></mrow><mrow><mi>π</mi><mspace width="0.167em"></mspace><msub><mi>τ</mi><mi>u</mi></msub></mrow></mfrac><mo form="postfix" stretchy="true">)</mo></mrow><mrow><mn>1</mn><mi>/</mi><mn>3</mn></mrow></msup><mo>=</mo><msup><mrow><mo form="prefix" stretchy="true">(</mo><mfrac><mrow><mn>16</mn><mo>×</mo><mn>143</mn></mrow><mrow><mi>π</mi><mo>×</mo><mn>660</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup></mrow></mfrac><mo form="postfix" stretchy="true">)</mo></mrow><mrow><mn>1</mn><mi>/</mi><mn>3</mn></mrow></msup><mo>=</mo><mn>10.3</mn><mspace width="0.222em"></mspace><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">m</mi></mrow><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>11</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">d = \left(\frac{16\, T}{\pi\, \tau_u}\right)^{1/3} = \left(\frac{16 \times 143}{\pi \times 660\times10^6}\right)^{1/3} = 10.3\ \mathrm{mm} \qquad\qquad (11)</annotation></semantics></math></p>

<p>The neck must then be checked for fatigue under normal torque fluctuations and for the stress concentration of the neck radius. Shear-torque scatter of ±10–15 % from material and dimensional tolerances must also stay below the torque that would damage the gears.</p>

### 15.10 Example 10: Starter Torque

<p>To accelerate an HP spool of polar moment of inertia 1.5 kg·m² (illustrative) from rest to 4 500 rpm (471 rad/s) in 30 s, the average inertial torque at the spool is</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>T</mi><mrow><mi>a</mi><mi>c</mi><mi>c</mi></mrow></msub><mo>=</mo><mfrac><mrow><mi>J</mi><mspace width="0.167em"></mspace><mi>Δ</mi><mi>ω</mi></mrow><mrow><mi>Δ</mi><mi>t</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>1.5</mn><mo>×</mo><mn>471</mn></mrow><mn>30</mn></mfrac><mo>=</mo><mn>23.6</mn><mspace width="0.222em"></mspace><mrow><mi mathvariant="normal">N</mi><mspace width="0.167em"></mspace><mi mathvariant="normal">m</mi></mrow><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>12</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">T_{acc} = \frac{J\,\Delta\omega}{\Delta t} = \frac{1.5 \times 471}{30} = 23.6\ \mathrm{N\,m} \qquad\qquad (12)</annotation></semantics></math></p>

<p>Compressor drag and accessory loads typically need as much again or more, so the starter must deliver about 50–60 N·m at the spool. With a starter pad turning 2.5 times faster than the spool, about 20–24 N·m is needed at the pad, falling as the engine fires. The gear train must also carry the clutch-engagement impact torque, which can be several times the steady value if the starter engages while the spool is turning.</p>

### 15.11 Example 11: Generator Speed for a VF Band

<p>A four-pole VF generator required to cover 360–800 Hz must turn at</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>n</mi><mo>=</mo><mfrac><mrow><mn>120</mn><mi>f</mi></mrow><mi>p</mi></mfrac><mo>=</mo><mn>10</mn><mspace width="0.167em"></mspace><mn>800</mn><mspace width="0.222em"></mspace><mtext mathvariant="normal">to</mtext><mspace width="0.222em"></mspace><mn>24</mn><mspace width="0.167em"></mspace><mn>000</mn><mspace width="0.222em"></mspace><mrow><mi mathvariant="normal">r</mi><mi mathvariant="normal">p</mi><mi mathvariant="normal">m</mi></mrow><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>13</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">n = \frac{120 f}{p} = 10\,800\ \text{to}\ 24\,000\ \mathrm{rpm} \qquad\qquad (13)</annotation></semantics></math></p>

<p>a speed ratio of 2.22. If the HP spool’s operating range is 45–100 % of maximum speed, the generator pad ratio is fixed by the top speed: 24 000 rpm at 100 %, giving 10 800 rpm at 45 %. Any lower operating speed, for example during descent at flight idle, drops the frequency below 360 Hz and must be handled by load management or a higher idle.</p>

### 15.12 Example 12: Efficiency of the Full Drive Chain

<p>On a fan-case AGB the power passes through the IGB bevel mesh, the TGB bevel mesh and typically two to four spur meshes before reaching a pad. With bevel meshes at 98.5 % and spur meshes at 99.2 % (bearing and churning losses included), a path with two bevels and three spur meshes has</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>η</mi><mo>=</mo><msup><mn>0.985</mn><mn>2</mn></msup><mo>×</mo><msup><mn>0.992</mn><mn>3</mn></msup><mo>=</mo><mn>0.947</mn><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>14</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">\eta = 0.985^2 \times 0.992^3 = 0.947 \qquad\qquad (14)</annotation></semantics></math></p>

<p>At 400 kW, about 21 kW is lost along the chain, more than the gears alone suggest. This explains the interest in short drive paths, direct-drive generators and LP-spool generators (Section 22).</p>

### 15.13 Example 13: Overhung Moment of a Generator

<p>A 45 kg generator whose centre of gravity is 0.20 m from the pad face, under a design load factor of 9 g (manoeuvre plus vibration margin), applies</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>M</mi><mo>=</mo><mn>45</mn><mo>×</mo><mn>9.81</mn><mo>×</mo><mn>9</mn><mo>×</mo><mn>0.20</mn><mo>=</mo><mn>795</mn><mspace width="0.222em"></mspace><mrow><mi mathvariant="normal">N</mi><mspace width="0.167em"></mspace><mi mathvariant="normal">m</mi></mrow><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>15</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">M = 45 \times 9.81 \times 9 \times 0.20 = 795\ \mathrm{N\,m} \qquad\qquad (15)</annotation></semantics></math></p>

<p>to its pad. That is about seventeen times the generator’s drive torque in Example 4, so the pad flange, bolts and case wall around the pad are often sized by overhung moment rather than by torque. A steady bracket that carries part of this moment must not over-constrain the generator against thermal growth.</p>

### 15.14 Example 14: Generator Short-Circuit Torque

<p>During a three-phase short circuit, a synchronous generator’s electromagnetic torque can briefly reach several times rated torque, typically 3–6 times depending on reactances. For the 47.7 N·m generator of Example 4, a factor of 5 gives about 240 N·m, well above the 143 N·m shear torque chosen in Example 9. This is the classic conflict in sizing shear necks: the fault torque lasts only milliseconds and is partly absorbed by the quill shaft’s torsional compliance and the rotor’s inertia, so the neck must be checked dynamically rather than against the peak torque.</p>

<p>A simple torsional model treats the generator rotor (inertia <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>J</mi><mi>g</mi></msub><annotation encoding="application/x-tex">J_g</annotation></semantics></math>) on the quill shaft (stiffness <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>k</mi><annotation encoding="application/x-tex">k</annotation></semantics></math>). The quill’s natural frequency is</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mi>n</mi></msub><mo>=</mo><mfrac><mn>1</mn><mrow><mn>2</mn><mi>π</mi></mrow></mfrac><msqrt><mfrac><mi>k</mi><msub><mi>J</mi><mi>g</mi></msub></mfrac></msqrt><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>16</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">f_n = \frac{1}{2\pi}\sqrt{\frac{k}{J_g}} \qquad\qquad (16)</annotation></semantics></math></p>

<p>With <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>k</mi><mo>=</mo><mn>5</mn><mspace width="0.167em"></mspace><mn>000</mn></mrow><annotation encoding="application/x-tex">k = 5\,000</annotation></semantics></math> N·m/rad and <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>J</mi><mi>g</mi></msub><mo>=</mo><mn>0.02</mn></mrow><annotation encoding="application/x-tex">J_g = 0.02</annotation></semantics></math> kg·m², <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>f</mi><mi>n</mi></msub><mo>=</mo><mn>80</mn></mrow><annotation encoding="application/x-tex">f_n = 80</annotation></semantics></math> Hz, a period of 12.5 ms. A fault torque pulse much shorter than this is attenuated at the shear neck; one longer than this is transmitted with possible dynamic overshoot up to twice the step value. Choosing quill stiffness is therefore as important as choosing the neck diameter.</p>

### 15.15 Example 15: Windage Loss of a Fast Gear

<p>Windage loss of a gear rotating in an oil-air mist rises roughly with the cube of speed and the fifth power of diameter (Dudley-type correlation):</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>P</mi><mi>w</mi></msub><mo>∝</mo><msub><mi>ρ</mi><mrow><mi>m</mi><mi>i</mi><mi>x</mi></mrow></msub><mspace width="0.167em"></mspace><msup><mi>n</mi><mn>3</mn></msup><mspace width="0.167em"></mspace><msup><mi>d</mi><mn>5</mn></msup><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>17</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">P_w \propto \rho_{mix}\, n^3\, d^5 \qquad\qquad (17)</annotation></semantics></math></p>

<p>Doubling the speed of a gear multiplies its windage loss by about eight; increasing its diameter by 15 % doubles it. For the input gear of Example 3 (60 mm, 16 000 rpm), windage is small, but for a 150 mm starter-generator drive gear at 24 000 rpm it can reach several kilowatts unless the gear is shrouded and the cavity is kept free of oil. This is why high-speed generator drives are shrouded and scavenged aggressively.</p>

### 15.16 Example 16: Reliability of a Series of Accessories

<p>If the gearbox itself has a failure rate of 20 per million hours and each of six accessories has 100 per million hours, the drive system (all must work) has</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>λ</mi><mo>=</mo><mn>20</mn><mo>+</mo><mn>6</mn><mo>×</mo><mn>100</mn><mo>=</mo><mn>620</mn><mspace width="0.222em"></mspace><mtext mathvariant="normal">per</mtext><mspace width="0.222em"></mspace><msup><mn>10</mn><mn>6</mn></msup><mspace width="0.222em"></mspace><mi mathvariant="normal">h</mi><mo>,</mo><mspace width="2.0em"></mspace><mi>M</mi><mi>T</mi><mi>B</mi><mi>F</mi><mo>=</mo><mn>1</mn><mspace width="0.167em"></mspace><mn>613</mn><mspace width="0.222em"></mspace><mi mathvariant="normal">h</mi><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>18</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">\lambda = 20 + 6 \times 100 = 620\ \text{per}\ 10^6\ \mathrm{h}, \qquad MTBF = 1\,613\ \mathrm{h} \qquad\qquad (18)</annotation></semantics></math></p>

<p>The gearbox is rarely the limiting item: accessories dominate. But a gearbox failure takes out all accessories together, so its contribution to mission and safety risk far exceeds its share of the failure rate, which is why redundancy (two AMADs, emergency power units) is placed at aircraft level.</p>

### 15.17 Example 17: Power for an Endurance Test Rig

<p>An open-loop endurance rig for the AMAD of Example 1 must supply the full input power (about 160 kW) and absorb it in pad loads (dynamometers or real accessories with loads). A closed-loop (back-to-back) rig for the PTO shaft and couplings circulates the same power and supplies only the losses: with two gearboxes and couplings at about 97 % each, the drive motor supplies about <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>160</mn><mo>×</mo><mrow><mo form="prefix" stretchy="true">(</mo><mn>1</mn><mo>−</mo><msup><mn>0.97</mn><mn>2</mn></msup><mo form="postfix" stretchy="true">)</mo></mrow><mo>≈</mo><mn>9.4</mn></mrow><annotation encoding="application/x-tex">160 \times (1 - 0.97^2) \approx 9.4</annotation></semantics></math> kW. For long-duration tests of shafts, splines and couplings, the closed-loop rig cuts electrical energy use by over 90 %.</p>

### 15.18 Example 18: Rating All Meshes of the Gear Train

<p>Table 6 rates every mesh of the gear train of Fig. 5, using module 1.6 mm, face width 16 mm, a dynamic factor <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>K</mi><mi>v</mi></msub><mo>=</mo><mn>1.3</mn></mrow><annotation encoding="application/x-tex">K_v = 1.3</annotation></semantics></math>, the Lewis form factor for each pinion and the contact-stress relation of Example 4 with a contact-ratio factor of 0.9. The generator draws 60 kW and the hydraulic pump 87 kW, so the input–generator mesh carries both (147 kW). The starter mesh is rated for a 100 kW start transient.</p>

<div class="tcap"><b>Table 6.</b> Nominal stresses in the meshes of the illustrative gear train (m = 1.6 mm, b = 16 mm)</div>

<table style="width:100%;">


<thead>
<tr class="header">
<th style="text-align: left;">Mesh</th>
<th style="text-align: right;">Power, kW</th>
<th style="text-align: right;">Pinion torque, N·m</th>
<th style="text-align: right;">Tangential load, N</th>
<th style="text-align: right;">Pitch-line velocity, m/s</th>
<th style="text-align: right;">Bending stress, MPa</th>
<th style="text-align: right;">Contact stress, MPa</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">Input–generator (carries generator + hydraulic)</td>
<td style="text-align: right;">147</td>
<td style="text-align: right;">87.7</td>
<td style="text-align: right;">2 964</td>
<td style="text-align: right;">49.6</td>
<td style="text-align: right;">396</td>
<td style="text-align: right;">1 137</td>
</tr>
<tr class="even">
<td style="text-align: left;">Generator–hydraulic</td>
<td style="text-align: right;">87</td>
<td style="text-align: right;">68.8</td>
<td style="text-align: right;">1 754</td>
<td style="text-align: right;">49.6</td>
<td style="text-align: right;">219</td>
<td style="text-align: right;">701</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Input–fuel pump</td>
<td style="text-align: right;">10</td>
<td style="text-align: right;">6.0</td>
<td style="text-align: right;">202</td>
<td style="text-align: right;">49.6</td>
<td style="text-align: right;">27</td>
<td style="text-align: right;">273</td>
</tr>
<tr class="even">
<td style="text-align: left;">Input–starter (start transient)</td>
<td style="text-align: right;">100</td>
<td style="text-align: right;">59.7</td>
<td style="text-align: right;">2 016</td>
<td style="text-align: right;">49.6</td>
<td style="text-align: right;">270</td>
<td style="text-align: right;">1 067</td>
</tr>
</tbody>
</table>

<p>Three points follow from the table:</p>

<ol type="1">
<li>In a simple chain the pitch-line velocity is the same at every mesh (49.6 m/s), just as the mesh frequency is.</li>
<li>The first mesh carries the sum of all downstream loads, so it is the most heavily stressed. At 396 MPa bending stress, it would have too small a margin against fault torques, and its face width should increase to about 22 mm, or its module to 2 mm with fewer teeth.</li>
<li>The lightly loaded meshes (fuel pump) are sized by stiffness, web resonance and manufacturing practice rather than stress. They could be narrower, saving weight.</li>
</ol>

### 15.19 Example 19: Torsional Modes of the Drive

<p>A four-inertia torsional model of the AMAD drive, referred to input speed, contains:</p>

<ul>
<li>the engine side of the PTO shaft (large inertia);</li>
<li>the PTO shaft (8 000 N·m/rad);</li>
<li>the input gear and its shaft (0.0015 kg·m²);</li>
<li>the generator rotor (0.02 kg·m²) on a 5 000 N·m/rad quill;</li>
<li>the hydraulic pump (0.004 kg·m²) on a 3 000 N·m/rad quill.</li>
</ul>

<p>Inertias and stiffnesses are referred to the input by the square of the speed ratio. The model gives three flexible modes at about 69 Hz (generator swinging on its quill), 135 Hz (hydraulic pump on its quill) and 439 Hz (input gear against the PTO shaft).</p>

<p>Fig. 13 places these against the main once- and twice-per-revolution excitations. Twice input speed crosses the third mode at about 13 200 rpm, and twice hydraulic-pump speed crosses the second at about 10 800 rpm, both within the operating range. Hydraulic pump torque ripple at twice shaft speed (from pump unbalance or swash-plate effects) is therefore worth measuring on the rig. The quill stiffnesses are the designer’s main levers to move these modes.</p>

<div class="figrow one"><figure id="fig-13"><a class="zoom" href="img/aircraft-accessory-gearboxes/fig15_torsion.png" target="_blank" rel="noopener"><img src="img/aircraft-accessory-gearboxes/fig15_torsion.png" alt="Torsional Campbell diagram for the illustrative AMAD drive: three flexible modes against once- and twice-per-revolution excitations. The 1x generator " loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 13.</b> Torsional Campbell diagram for the illustrative AMAD drive: three flexible modes against once- and twice-per-revolution excitations. The 1x generator and 2x hydraulic lines nearly coincide because 37/49 ≈ 2 × 37/99.<span class="credit">Chart by the author</span></figcaption></figure></div>

### 15.20 Example 20: Oil Jets and Scavenge Capacity

<p>A plain jet with a 1 mm orifice, discharge coefficient 0.7 and 350 kPa supply pressure has a velocity of</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>v</mi><mi>j</mi></msub><mo>=</mo><msub><mi>C</mi><mi>d</mi></msub><msqrt><mfrac><mrow><mn>2</mn><mspace width="0.167em"></mspace><mi>Δ</mi><mi>p</mi></mrow><mi>ρ</mi></mfrac></msqrt><mo>=</mo><mn>0.7</mn><msqrt><mfrac><mrow><mn>2</mn><mo>×</mo><mn>350</mn><mspace width="0.167em"></mspace><mn>000</mn></mrow><mn>880</mn></mfrac></msqrt><mo>=</mo><mn>19.7</mn><mspace width="0.222em"></mspace><mrow><mi mathvariant="normal">m</mi><mi mathvariant="normal">/</mi><mi mathvariant="normal">s</mi></mrow><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>19</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">v_j = C_d \sqrt{\frac{2\,\Delta p}{\rho}} = 0.7 \sqrt{\frac{2 \times 350\,000}{880}} = 19.7\ \mathrm{m/s} \qquad\qquad (19)</annotation></semantics></math></p>

<p>and a flow of <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>0.7</mn><mo>×</mo><mn>0.785</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>6</mn></mrow></msup><mo>×</mo><mn>28.2</mn><mo>=</mo><mn>1.55</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>5</mn></mrow></msup></mrow><annotation encoding="application/x-tex">0.7 \times 0.785\times10^{-6} \times 28.2 = 1.55\times10^{-5}</annotation></semantics></math> m³/s, or 0.93 L/min. The oil flow of 13.6 L/min in Example 7 therefore needs about 15 such jets distributed among the meshes and bearings. The jet velocity, about 20 m/s, is well below the 50 m/s pitch-line velocity of the gears, so jets aimed straight at the teeth are partly deflected by the windage of the gear. That is why jet angle, distance and impingement depth are chosen by test as much as by calculation.</p>

<p>Scavenge pumps must remove a froth of oil and air, typically two to four volumes of air per volume of oil at gearbox outlets. A scavenge capacity of 2.5 times the supply, about 34 L/min here, is a common starting point. It is split among several pick-ups so that at least one is submerged in any attitude.</p>

### 15.21 Example 21: Hydraulic Pump Ripple and Case Modes

<p>The nine-piston hydraulic pump of Example 6 produces torque ripple at 897 Hz at maximum speed, and at 9 × the pump speed throughout the range: 600–900 Hz between about 67 % and 100 % speed. Any gear-web, quill or case mode in that band will be excited continuously. Combined with the mesh frequency near 10 kHz and the torsional modes below 500 Hz (Example 19), this shows why the Campbell diagram of an accessory gearbox must cover four decades of frequency, from tens of hertz to tens of kilohertz.</p>

### 15.22 Summary of Worked Results

<p>Table 7 collects the results of the worked examples. Read together, they describe the design space of a mid-sized fighter AMAD or a narrow-body AGB.</p>

<div class="tcap"><b>Table 7.</b> Summary of worked results (illustrative values)</div>

<table>


<thead>
<tr class="header">
<th style="text-align: left;">Quantity</th>
<th style="text-align: left;">Value</th>
<th style="text-align: left;">Example</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">AMAD input power (generator + hydraulic + fuel)</td>
<td style="text-align: left;">≈160 kW; ≈5 kW heat</td>
<td style="text-align: left;">1</td>
</tr>
<tr class="even">
<td style="text-align: left;">Pad speeds (starter / generator / fuel / hydraulic)</td>
<td style="text-align: left;">20 414 / 12 082 / 7 893 / 5 980 rpm</td>
<td style="text-align: left;">2</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Pitch-line velocity; mesh frequency</td>
<td style="text-align: left;">50 m/s; 9 867 Hz</td>
<td style="text-align: left;">3, 18</td>
</tr>
<tr class="even">
<td style="text-align: left;">Generator-drive bending / contact stress</td>
<td style="text-align: left;">182 / 974 MPa (nominal)</td>
<td style="text-align: left;">4</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Most loaded mesh (input–generator)</td>
<td style="text-align: left;">396 MPa bending; widen face to ≈22 mm</td>
<td style="text-align: left;">18</td>
</tr>
<tr class="even">
<td style="text-align: left;">Bearing DN</td>
<td style="text-align: left;">0.27–0.51 million</td>
<td style="text-align: left;">5</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Hydraulic pad torque</td>
<td style="text-align: left;">139 N·m</td>
<td style="text-align: left;">6</td>
</tr>
<tr class="even">
<td style="text-align: left;">AGB heat at 400 kW, 98 %; oil flow</td>
<td style="text-align: left;">8 kW; 13.6 L/min</td>
<td style="text-align: left;">7</td>
</tr>
<tr class="odd">
<td style="text-align: left;">PTO span for subcritical steel tube</td>
<td style="text-align: left;">&lt; 0.64 m</td>
<td style="text-align: left;">8</td>
</tr>
<tr class="even">
<td style="text-align: left;">Generator shear neck</td>
<td style="text-align: left;">10.3 mm at 143 N·m</td>
<td style="text-align: left;">9</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Starter torque at pad</td>
<td style="text-align: left;">20–24 N·m</td>
<td style="text-align: left;">10</td>
</tr>
<tr class="even">
<td style="text-align: left;">VF generator speed for 360–800 Hz (4-pole)</td>
<td style="text-align: left;">10 800–24 000 rpm</td>
<td style="text-align: left;">11</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Full-chain efficiency (2 bevel + 3 spur)</td>
<td style="text-align: left;">94.7 %</td>
<td style="text-align: left;">12</td>
</tr>
<tr class="even">
<td style="text-align: left;">Generator overhung moment at 9 g</td>
<td style="text-align: left;">795 N·m</td>
<td style="text-align: left;">13</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Quill torsional frequency</td>
<td style="text-align: left;">80 Hz</td>
<td style="text-align: left;">14</td>
</tr>
<tr class="even">
<td style="text-align: left;">Drive MTBF with six accessories</td>
<td style="text-align: left;">≈1 600 h</td>
<td style="text-align: left;">16</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Closed-loop rig drive power</td>
<td style="text-align: left;">≈9.4 kW for 160 kW circulated</td>
<td style="text-align: left;">17</td>
</tr>
<tr class="even">
<td style="text-align: left;">Torsional modes</td>
<td style="text-align: left;">69, 135, 439 Hz</td>
<td style="text-align: left;">19</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Oil jets for 13.6 L/min; scavenge capacity</td>
<td style="text-align: left;">≈15 jets; ≈34 L/min</td>
<td style="text-align: left;">20</td>
</tr>
<tr class="even">
<td style="text-align: left;">Hydraulic ripple band</td>
<td style="text-align: left;">600–900 Hz</td>
<td style="text-align: left;">21</td>
</tr>
</tbody>
</table>

## 16. Failure Modes and Health Monitoring

### 16.1 Failure Modes

<p>Table 8 lists the principal failure modes of accessory gearboxes, their usual causes and how they are detected. Four themes stand out from published experience:</p>

<ul>
<li><strong>Bearings and splines fail more often than gear teeth.</strong> Spline fretting and wear at accessory pads, bearing spalling and bearing cage damage are routine overhaul findings.</li>
<li><strong>Gear failures are usually dynamic or thermal.</strong> Gear-web and rim fatigue from resonance, scuffing from oil starvation, and micropitting from thin films are the typical cases, rather than simple overload.</li>
<li><strong>Housing problems are environmental.</strong> Corrosion of magnesium cases, bearing-bore wear (spinning outer races) and cracks at mounting lugs dominate.</li>
<li><strong>Leakage drives removals.</strong> Seal leakage and oil loss, though rarely dangerous in itself, is a leading cause of unscheduled removal.</li>
</ul>

<div class="tcap"><b>Table 8.</b> Principal failure modes of accessory gearboxes</div>

<table>


<thead>
<tr class="header">
<th style="text-align: left;">Element</th>
<th style="text-align: left;">Failure mode</th>
<th style="text-align: left;">Typical causes</th>
<th style="text-align: left;">Detection</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">Gear teeth</td>
<td style="text-align: left;">Root bending fatigue; web/rim cracks</td>
<td style="text-align: left;">Resonance, thin rims, fault torques</td>
<td style="text-align: left;">Vibration (sidebands), chip detector, inspection</td>
</tr>
<tr class="even">
<td style="text-align: left;">Gear flanks</td>
<td style="text-align: left;">Pitting, micropitting, scuffing</td>
<td style="text-align: left;">Thin oil films, poor finish, high slip, oil starvation</td>
<td style="text-align: left;">Debris monitoring, oil analysis, borescope</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Bearings</td>
<td style="text-align: left;">Spalling, cage failure, skidding</td>
<td style="text-align: left;">Contamination, misalignment, light loads at high speed</td>
<td style="text-align: left;">Chip detector, debris sensor, envelope analysis, temperature</td>
</tr>
<tr class="even">
<td style="text-align: left;">Splines, quill shafts</td>
<td style="text-align: left;">Fretting wear, tooth wear</td>
<td style="text-align: left;">Misalignment, dry running, torque reversal</td>
<td style="text-align: left;">Backlash checks, oil analysis, vibration</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Shear sections</td>
<td style="text-align: left;">Unwanted shear or failure to shear</td>
<td style="text-align: left;">Fatigue at neck, wrong strength</td>
<td style="text-align: left;">Accessory loss indication; inspection</td>
</tr>
<tr class="even">
<td style="text-align: left;">Seals</td>
<td style="text-align: left;">Leakage</td>
<td style="text-align: left;">Carbon wear, distortion, contamination</td>
<td style="text-align: left;">Drain-line monitoring, oil consumption</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Housing</td>
<td style="text-align: left;">Corrosion, bore wear, cracks</td>
<td style="text-align: left;">Environment, spinning races, vibration</td>
<td style="text-align: left;">Inspection, NDT</td>
</tr>
<tr class="even">
<td style="text-align: left;">Oil system</td>
<td style="text-align: left;">Pump failure, filter blockage, loss of oil</td>
<td style="text-align: left;">Debris, leaks</td>
<td style="text-align: left;">Pressure, ΔP, quantity, temperature</td>
</tr>
</tbody>
</table>

### 16.2 Monitoring Techniques

<p>Accessory gearboxes use the following monitoring techniques:</p>

<ul>
<li><strong>Magnetic chip detectors</strong> in scavenge lines collect ferrous debris. Electric chip detectors close a circuit when a bridge of debris forms, giving a cockpit or maintenance indication. Some detectors can burn off fine “fuzz” electrically to reduce false alarms.</li>
<li><strong>Inline oil debris monitors</strong> count and size ferrous and non-ferrous particles continuously. A rising count rate is the earliest reliable sign of a spalling bearing or gear (Fig. 14), and trend limits allow removal before secondary damage.</li>
<li><strong>Oil analysis</strong> (spectrometric metal content, ferrography) at fixed intervals identifies wear trends and the material, and hence the component, involved.</li>
<li><strong>Vibration monitoring</strong> using accelerometers on the case, with time-synchronous averaging, mesh-frequency sideband analysis and bearing envelope analysis, is standard on rotorcraft health and usage monitoring systems (HUMS) and increasingly on fixed-wing engines. The single shared mesh frequency of an idler chain (Example 3) makes it necessary to use sidebands at the shaft speeds of individual gears to locate a fault.</li>
<li><strong>Temperature and pressure</strong> trends of the oil system, and generator-reported parameters such as torque from electrical power, add operational context.</li>
</ul>

<div class="figrow one"><figure id="fig-14"><a class="zoom" href="img/aircraft-accessory-gearboxes/fig12_debris.png" target="_blank" rel="noopener"><img src="img/aircraft-accessory-gearboxes/fig12_debris.png" alt="Illustrative oil-debris trend for a bearing that begins to spall at 800 h: the cumulative count and its rate rise well before a removal limit is reach" loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 14.</b> Illustrative oil-debris trend for a bearing that begins to spall at 800 h: the cumulative count and its rate rise well before a removal limit is reached.<span class="credit">Chart by the author</span></figcaption></figure></div>

## 17. Qualification and Testing

### 17.1 Why Testing Dominates

<p>An accessory gearbox cannot be validated by analysis alone. Its loads come from a dozen accessories and two directions of power flow, its lubrication depends on two-phase oil–air flow in complex cavities, and its dynamics involve many coupled modes. Qualification is therefore test-heavy. Civil engine gearboxes are certificated as part of the engine (e.g. under 14 CFR Part 33 or EASA CS-E) [32]. Military engines and airframe gearboxes are qualified against the engine specification (JSSG-2007 lineage) and the airframe specification, with environmental testing to MIL-STD-810 or, for civil equipment, RTCA DO-160 [33]–[35].</p>

### 17.2 Typical Test Programme

<p>Table 9 summarises a typical qualification programme. Several tests stand out:</p>

<ul>
<li><strong>Endurance:</strong> hundreds to a few thousand hours of cyclic running on a test rig under a load spectrum representing the mission, with periodic inspection. The test proves the gears, bearings, splines and seals against fatigue and wear. Endurance rigs drive the gearbox with an electric motor or dynamometer at input and load each pad with dynamometers or the real accessories.</li>
<li><strong>Attitude:</strong> operation in pitch and roll attitudes and in simulated negative g to prove lubrication and scavenging (Fig. 15). The gearbox runs on a tilting rig while oil pressure, temperature, scavenge and breather flows are recorded.</li>
<li><strong>Overspeed and overtorque:</strong> short runs above maximum speed and torque, and torque-reversal tests representing starts and generator faults.</li>
<li><strong>Loss of lubrication:</strong> running after the oil supply is shut off, to establish the time to failure and the margin.</li>
<li><strong>Shear-section verification:</strong> controlled seizure of each pad to demonstrate that the shear neck fails and the rest of the gearbox survives.</li>
<li><strong>Environmental tests:</strong> temperature extremes, altitude (for breather and seal performance), vibration, shock, sand and dust, salt fog and fungus as appropriate.</li>
<li><strong>Back-to-back tests</strong> of shafts and couplings (for example PTO shafts and splines) can be done economically on closed-loop rigs in which power circulates and only losses are supplied.</li>
</ul>

<div class="figrow one"><figure id="fig-15"><a class="zoom" href="img/aircraft-accessory-gearboxes/fig13_attitude.png" target="_blank" rel="noopener"><img src="img/aircraft-accessory-gearboxes/fig13_attitude.png" alt="Illustrative pitch–roll envelope for attitude testing of an accessory gearbox (not taken from any specification)." loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 15.</b> Illustrative pitch–roll envelope for attitude testing of an accessory gearbox (not taken from any specification).<span class="credit">Chart by the author</span></figcaption></figure></div>

<div class="tcap"><b>Table 9.</b> Typical qualification tests for an accessory gearbox (indicative)</div>

<table>


<thead>
<tr class="header">
<th style="text-align: left;">Test</th>
<th style="text-align: left;">Purpose</th>
<th style="text-align: left;">Typical conditions</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">Endurance</td>
<td style="text-align: left;">Fatigue and wear of gears, bearings, splines, seals</td>
<td style="text-align: left;">Cyclic mission spectrum; hundreds to thousands of hours</td>
</tr>
<tr class="even">
<td style="text-align: left;">Attitude</td>
<td style="text-align: left;">Lubrication and scavenge at all attitudes</td>
<td style="text-align: left;">Pitch/roll envelope; negative g; inverted duration</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Overspeed / overtorque</td>
<td style="text-align: left;">Strength margins</td>
<td style="text-align: left;">Short runs above maximum speed and torque</td>
</tr>
<tr class="even">
<td style="text-align: left;">Starts and torque reversal</td>
<td style="text-align: left;">Clutch and input train</td>
<td style="text-align: left;">Repeated starts; re-engagement; motoring</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Generator fault torque</td>
<td style="text-align: left;">Transient strength</td>
<td style="text-align: left;">Short-circuit torque simulation</td>
</tr>
<tr class="even">
<td style="text-align: left;">Shear-section proof</td>
<td style="text-align: left;">Accessory seizure protection</td>
<td style="text-align: left;">Locked-pad tests</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Loss of lubrication</td>
<td style="text-align: left;">Survival time</td>
<td style="text-align: left;">Oil supply shut off at defined power</td>
</tr>
<tr class="even">
<td style="text-align: left;">Thermal / altitude</td>
<td style="text-align: left;">Seals, breathers, oil cooling</td>
<td style="text-align: left;">Hot and cold soaks; altitude chamber</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Vibration and shock</td>
<td style="text-align: left;">Structural integrity</td>
<td style="text-align: left;">Engine and airframe spectra; crash loads</td>
</tr>
<tr class="even">
<td style="text-align: left;">Contamination</td>
<td style="text-align: left;">Filter and debris tolerance</td>
<td style="text-align: left;">Seeded debris; chip detector response</td>
</tr>
</tbody>
</table>

### 17.3 Test Rigs

<p>Fig. 16 shows the architecture of a typical gearbox endurance and attitude rig. An electric motor with a variable-frequency drive turns the input through a torque meter and a representative PTO shaft. The gearbox is mounted on a table that can be tilted in pitch and roll. Each pad is loaded by a dynamometer, by the real accessory with a load bank or load valve, or by a motoring machine for start simulation. An oil console supplies, scavenges and cools the oil and carries debris sensors, and a data acquisition system records the channels listed in Section 17.6.</p>

<p>Rig design involves many of the same problems as the gearbox: rig shafts and couplings have their own critical speeds and torsional modes, which must not coincide with the gearbox’s, and the loading machines must follow the load spectrum’s transients (starts, generator faults) without exciting rig resonances. Closed-loop arrangements save energy for long tests of shafts and couplings (Example 17), while open-loop rigs are needed to represent real accessory loads on complete gearboxes.</p>

<div class="figrow one"><figure id="fig-16"><a class="zoom" href="img/aircraft-accessory-gearboxes/fig16_rig.png" target="_blank" rel="noopener"><img src="img/aircraft-accessory-gearboxes/fig16_rig.png" alt="Architecture of a gearbox endurance and attitude test rig." loading="lazy" style="background:#fff;width:100%;max-width:100%"></a><figcaption><b>Figure 16.</b> Architecture of a gearbox endurance and attitude test rig.<span class="credit">Chart by the author</span></figcaption></figure></div>

### 17.4 Acceptance Testing After Manufacture and Overhaul

<p>Every new or overhauled gearbox passes a shorter acceptance test before it returns to service. Table 10 lists typical elements. The acceptance test is also the baseline for condition monitoring: vibration and temperature signatures recorded at acceptance are the reference against which fleet data are trended.</p>

<div class="tcap"><b>Table 10.</b> Typical acceptance test elements for an accessory gearbox</div>

<table>


<thead>
<tr class="header">
<th style="text-align: left;">Element</th>
<th style="text-align: left;">Check</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">Run-in</td>
<td style="text-align: left;">Stepped speed and load to bed in gears and bearings</td>
</tr>
<tr class="even">
<td style="text-align: left;">Performance</td>
<td style="text-align: left;">Oil pressure, temperatures and heat rejection at rated conditions</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Vibration</td>
<td style="text-align: left;">Overall and mesh-band levels within limits at each test speed</td>
</tr>
<tr class="even">
<td style="text-align: left;">Leakage</td>
<td style="text-align: left;">No leakage at pads, seals, joints; drain flows within limits</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Breather</td>
<td style="text-align: left;">Oil loss through breather within limit</td>
</tr>
<tr class="even">
<td style="text-align: left;">Debris</td>
<td style="text-align: left;">Chip detectors and filters clean after run</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Functional</td>
<td style="text-align: left;">Generator disconnect, starter clutch engagement and overrun, decoupler operation</td>
</tr>
<tr class="even">
<td style="text-align: left;">Backlash and spline wear</td>
<td style="text-align: left;">Within overhaul limits</td>
</tr>
</tbody>
</table>

### 17.5 Data Processing

<p>A long endurance test produces terabytes of vibration data and millions of process samples. A proven approach is to:</p>

<ol type="1">
<li>Keep raw high-rate vibration at intervals (for example a few seconds every few minutes, and continuously during transients).</li>
<li>Reduce each interval to features: overall levels, mesh-band amplitudes, sideband energies, envelope-spectrum bearing tones, kurtosis.</li>
<li>Store the features with the process data on a common time base.</li>
<li>Trend the features against operating hours alongside debris counts and oil temperatures.</li>
</ol>

<p>Step changes or rising slopes then flag the start of damage, as in Fig. 14, and the stored raw data allow detailed diagnosis afterwards.</p>

### 17.6 Instrumentation and Data

<p>A modern gearbox test rig records torque and speed at the input and each pad, oil inlet and outlet temperatures and pressures, scavenge flows, bearing temperatures, vibration from several triaxial accelerometers sampled at tens of kilohertz, and debris counts. Over a long endurance test this produces large volumes of data. Careful data handling (synchronised time bases, reduction to features and long-term trending) is as important as the mechanical test itself, because slow trends in vibration and debris often give the first warning of a problem.</p>

## 18. Military and Civil Requirements Compared

<p>Civil and military accessory gearboxes share their physics but differ in requirements, as Table 11 summarises. Civil gearboxes emphasise long life, low maintenance cost and certification under the engine type certificate [32]. Military gearboxes emphasise power density, manoeuvre and attitude capability, survivability and growth margin for new mission systems [33], [34].</p>

<div class="tcap"><b>Table 11.</b> Typical differences between civil and military accessory gearbox requirements (indicative)</div>

<table>


<thead>
<tr class="header">
<th style="text-align: left;">Aspect</th>
<th style="text-align: left;">Civil transport</th>
<th style="text-align: left;">Military combat aircraft</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">Location</td>
<td style="text-align: left;">Engine-mounted AGB</td>
<td style="text-align: left;">Often airframe-mounted AMAD/ADG with PTO shaft</td>
</tr>
<tr class="even">
<td style="text-align: left;">Life and overhaul</td>
<td style="text-align: left;">Long time on wing; on-condition</td>
<td style="text-align: left;">Shorter, mission-driven; on-condition with fleet monitoring</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Attitude and g</td>
<td style="text-align: left;">Normal flight envelope; limited negative g</td>
<td style="text-align: left;">Sustained high g, inverted flight, negative g</td>
</tr>
<tr class="even">
<td style="text-align: left;">Power growth</td>
<td style="text-align: left;">Defined at launch; modest growth</td>
<td style="text-align: left;">Large growth from new sensors and cooling (e.g. PTMS)</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Starting</td>
<td style="text-align: left;">APU air or electric (787)</td>
<td style="text-align: left;">JFS, APU, cross-bleed, cartridge; rapid starts</td>
</tr>
<tr class="even">
<td style="text-align: left;">Certification / qualification</td>
<td style="text-align: left;">14 CFR Part 33 / CS-E with the engine</td>
<td style="text-align: left;">JSSG-2007 lineage, airframe specification, MIL-STD-810</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Survivability</td>
<td style="text-align: left;">Containment, fire protection</td>
<td style="text-align: left;">Plus battle damage, oil-loss run-dry capability</td>
</tr>
<tr class="even">
<td style="text-align: left;">Sustainment horizon</td>
<td style="text-align: left;">Decades, high volume</td>
<td style="text-align: left;">Decades, low volume; obsolescence of test stands</td>
</tr>
</tbody>
</table>

## 19. Maintenance and Sustainment

<p>Accessory gearboxes are maintained on condition, with removal triggered by chip detector findings, debris trends, oil consumption, leaks or accessory problems, and overhauled at specialist facilities. Sustainment depends on specialised test stands, tooling and spares, often for decades after production has ended. Two public examples illustrate this:</p>

<ul>
<li>The F/A-18 A–D AMAD has been supported by its manufacturer and a European licensee for more than two decades, including test, repair and overhaul [9].</li>
<li>In 2026 the US Air Force reported that the only test stand able to validate F-22 and B-2 AMADs had failed, its manufacturer no longer existed, and depot maintainers had to repair it themselves to clear a backlog [11].</li>
</ul>

<p>Repair technologies such as cold-spray restoration of corroded or worn housings [28], and additive manufacturing of obsolete parts, are extending the life of fleets whose gearboxes cannot simply be replaced.</p>

## 20. Industry and Supply Chain

<p>Accessory gearboxes are made by a small number of specialised suppliers, often in partnership with engine makers. Table 12 lists some whose roles are public. Safran Transmission Systems supplies the CFM56 accessory gearbox and claims about 60 % of the market for commercial jets with more than 100 seats [36]. It also supplies the LEAP accessory drive trains, having delivered the 2 000th LEAP drive train in January 2019 [37]. Aero Gearbox International, a 50/50 company of Safran Transmission Systems and Rolls-Royce, supplies Rolls-Royce accessory gearboxes, including the Pearl 15’s [15]. Avio Aero, a GE Aerospace company, produces LEAP inlet gearboxes and helicopter accessory gearboxes [18], [38]. Triumph supplies AMADs for the F/A-18 and the KF-21 [9], [10], and Honeywell supplies the F-35 PTMS [39].</p>

<div class="tcap"><b>Table 12.</b> Selected accessory-drive suppliers and public programmes</div>

<table>


<thead>
<tr class="header">
<th style="text-align: left;">Supplier</th>
<th style="text-align: left;">Public programmes / roles</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">Safran Transmission Systems</td>
<td style="text-align: left;">CFM56, LEAP-1A/1B/1C accessory drive trains; TP400 AGB; M88 AGB (AM rear case) [2], [3], [16], [25]</td>
</tr>
<tr class="even">
<td style="text-align: left;">Aero Gearbox International (Safran + Rolls-Royce)</td>
<td style="text-align: left;">Rolls-Royce engine AGBs, including Pearl 15 [15]</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Avio Aero (GE Aerospace)</td>
<td style="text-align: left;">LEAP inlet gearboxes; helicopter accessory gearboxes [18], [38]</td>
</tr>
<tr class="even">
<td style="text-align: left;">Triumph Geared Solutions</td>
<td style="text-align: left;">F/A-18 A–D AMAD; KF-21 AMAD [9], [10], [19]</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Honeywell Aerospace</td>
<td style="text-align: left;">F-35 PTMS; high-speed generators [29], [39]</td>
</tr>
</tbody>
</table>

<p>Fig. 17 plots the public power and speed data of four AGBs. They span 115–450 kW at 18 000–22 400 rpm, roughly a factor of four in power within a narrow band of input speed.</p>

<div class="figrow one"><figure id="fig-17"><a class="zoom" href="img/aircraft-accessory-gearboxes/fig19_public.png" target="_blank" rel="noopener"><img src="img/aircraft-accessory-gearboxes/fig19_public.png" alt="Transmitted power and input speed of four accessory gearbox drive trains from manufacturer data [2], [3], [15], [16]." loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 17.</b> Transmitted power and input speed of four accessory gearbox drive trains from manufacturer data [2], [3], [15], [16].<span class="credit">Chart by the author</span></figcaption></figure></div>

<p>Two features of the supply chain matter for the future. First, gear grinding, case-hardening and precision bearing capacity are shared with main gearboxes and helicopter transmissions, and can constrain production ramp-ups, which is why additive manufacturing was used to accelerate M88 case production [25]. Second, military AMADs are low-volume products with very long service lives, so their test stands and tooling must be maintained for decades. The F-22/B-2 test-stand episode shows the risk when they are not [11].</p>

## 21. Current Trends

### 21.1 More Electric, More Power Through the Gearbox

<p>The defining trend is the rise of electrical power extracted through the accessory gearbox. Installed generation has grown from about 120 kVA on the 727 to 360 kVA on the 777 and 1.45 MVA on the 787 (Fig. 3) [5], [14]. The 787 also replaced bleed air with electrically driven compressors for cabin pressurisation, and Boeing expected up to 35 % less engine power extraction overall [14]. For the gearbox, this means:</p>

<ul>
<li><strong>Larger generator pads.</strong> 250 kVA VFSGs need stiff pads, large splines and strong cases.</li>
<li><strong>Reverse power flow.</strong> Electric engine starting through the gearbox loads it in reverse.</li>
<li><strong>More heat.</strong> Larger generators reject more heat into shared oil and fuel systems.</li>
<li><strong>Simpler gear trains elsewhere.</strong> Bleed-air starters and IDG differentials disappear.</li>
</ul>

### 21.2 Fighters: Power and Thermal Management

<p>In fighters, the limiting resource is increasingly cooling. The F-35’s integrated power and thermal management system (PTMS) combines auxiliary power, emergency power, engine start, environmental control and thermal management. It has delivered about 30–32 kW of cooling [39], [40]. Honeywell announced a 40 kW upgrade in 2026, expected around 2029–2030 [40]. The programme office wants 62–80 kW for post-Block 4 capability [41], and Honeywell demonstrated a path to 80 kW in 2024 [42] (Fig. 18). More cooling needs more shaft or bleed power from the engine, so the accessory drive and its interface with power and thermal management become an aircraft-level design driver.</p>

<div class="figrow one"><figure id="fig-18"><a class="zoom" href="img/aircraft-accessory-gearboxes/fig14_ptms.png" target="_blank" rel="noopener"><img src="img/aircraft-accessory-gearboxes/fig14_ptms.png" alt="F-35 power and thermal management cooling capacity: fielded, planned upgrade and demonstrated growth path, against the stated need [39]–[42]." loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 18.</b> F-35 power and thermal management cooling capacity: fielded, planned upgrade and demonstrated growth path, against the stated need [39]–[42].<span class="credit">Chart by the author</span></figcaption></figure></div>

### 21.3 Compact, Highly Loaded Engine AGBs

<p>New engines pack more power into smaller AGBs: LEAP accessory drive trains transmit up to 450 kW at 22 000 rpm [2], [3]. Torque density is raised through:</p>

<ul>
<li>High-contact-ratio and optimised-profile spur gears.</li>
<li>Cleaner, high-hot-hardness steels with superfinished flanks.</li>
<li>Integrated bearing races and gear shafts.</li>
<li>Cases machined from solid or optimised castings.</li>
</ul>

### 21.4 Additive Manufacturing and Repair

<p>AM cases are now in service on the M88 [25], AM housings are being designed for crack tolerance [26], and conformal, integrated gearbox housings appear in patents [27]. AM allows integrated oil passages, lighter ribbed structures and faster supply of low-volume parts.</p>

### 21.5 Digital Monitoring

<p>Oil debris monitoring, vibration analysis with machine-learning trend detection, and digital twins of gearbox health are moving from rotorcraft into fixed-wing engines and fighter AMADs, supported by the large datasets from qualification testing and fleet operation.</p>

## 22. Future Scope

### 22.1 Taking Power from the Low-Pressure Spool

<p>As electrical demand rises, extracting it all from the HP spool through one AGB becomes harder: the core’s operability margin at low thrust suffers, and the AGB grows. Several approaches spread the load:</p>

<ul>
<li><strong>LP-spool generators</strong>, either on a separate LP-driven gearbox or embedded on the LP shaft, for aircraft loads [30].</li>
<li><strong>Speed-summing gearboxes</strong> that combine HP and LP spool power to drive a generator or starter [31].</li>
<li><strong>Embedded starter-generators</strong> mounted directly on an engine shaft, removing the radial drive for that machine.</li>
</ul>

<p>The GE–NASA HyTEC power-extraction demonstration ground-tested a hybrid-electric turbofan with an aim of extracting up to 20 % of engine power at altitude, two to four times the state of the art [30]. If such architectures mature, the single HP-driven AGB may become two smaller gearboxes or be partly replaced by electric machines on the spools.</p>

### 22.2 Electrified Accessories

<p>Electrically driven fuel pumps, oil pumps and hydraulic pumps (or electro-hydrostatic actuators replacing central hydraulics) would leave the gearbox with fewer pads, possibly only starter-generators. The remaining gearbox would be a high-speed generator drive, perhaps with a single ratio, optimised for efficiency and electrical fault tolerance. Its design would resemble an EV reducer more than today’s multi-pad AGB.</p>

### 22.3 Higher Speeds and Power Densities

<p>Generator and power-electronics trends (silicon-carbide converters, higher DC voltages, oil-spray cooling) push generator speeds higher [29]. Gearboxes will need higher pitch-line velocities, better windage control, hybrid ceramic bearings, and attention to bearing currents from fast-switching converters.</p>

### 22.4 Integrated Power and Thermal Management

<p>For fighters, the gearbox, generators, thermal management and engine will be designed as one system, sized together for mission power and cooling demands [39]–[42]. Adaptive-cycle engines with third-stream cooling may change where power is taken and how heat is rejected.</p>

### 22.5 Hydrogen, Sustainable Fuels and New Heat Sinks

<p>Sustainable aviation fuels change little for the gearbox, although seal and material compatibility must be confirmed. Hydrogen-fuelled engines would change more. Fuel pumps become cryogenic pumps with very different drive requirements, and the cold fuel offers a powerful heat sink that could relieve today’s thermal limits on generator and gearbox cooling. Gearbox oil systems would need heat-exchanger designs that avoid freezing the oil.</p>

### 22.6 Distributed and Electric Propulsion

<p>On aircraft with distributed electric propulsion and on eVTOL vehicles, the classic accessory gearbox may disappear: electric motors drive the propulsors, and accessories are themselves electric. But gearing remains, in compact reduction gearboxes between high-speed motors and propellers or rotors. Many of the design aspects in this paper (high-speed spur and planetary gears, attitude-proof lubrication, condition monitoring and qualification testing) transfer directly to those drives.</p>

### 22.7 Health-Aware Operation

<p>With reliable monitoring, the gearbox and its accessories could be operated according to their health. A generator with a degrading bearing might be loaded less, a gearbox showing early debris might have its oil temperature limits tightened, and maintenance could be scheduled when the trend demands rather than at fixed intervals. Making such decisions certifiable requires monitoring algorithms whose false-alarm and missed-detection rates are demonstrated, which in turn needs the long, well-instrumented test and fleet datasets discussed in Section 17.</p>

### 22.8 Materials, Manufacturing and Design Methods

<p>The main directions are:</p>

<ul>
<li>High-hot-hardness gear steels and coatings for loss-of-lubrication tolerance.</li>
<li>AM housings and integrated oil systems.</li>
<li>Polymer-composite gears for lightly loaded drives.</li>
<li>Fully coupled design models: gear dynamics with case and shaft flexibility, two-phase oil flow, thermal behaviour, and electrical fault loads.</li>
</ul>

<p>Validated digital twins could in time reduce the qualification test burden, though attitude, endurance and loss-of-lubrication tests will remain the final authority.</p>

<div class="tcap"><b>Table 13.</b> Indicative roadmap for accessory gearboxes</div>

<table>


<thead>
<tr class="header">
<th style="text-align: left;">Horizon</th>
<th style="text-align: left;">Expected developments</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">Now–2030</td>
<td style="text-align: left;">VF starter-generators standard on new transports; AM cases in production; inline debris monitoring and trend analytics; fighter PTMS upgrades to ~40 kW</td>
</tr>
<tr class="even">
<td style="text-align: left;">2030–2040</td>
<td style="text-align: left;">LP-spool and dual-spool power extraction on new engines; electrified fuel, oil and hydraulic pumps reduce pad count; higher-speed generators with SiC converters; fighter cooling 60–80 kW</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Beyond 2040</td>
<td style="text-align: left;">Hybrid-electric engines with embedded machines; AGB reduced to a high-speed generator drive or split across spools; certified digital twins reduce test burden</td>
</tr>
</tbody>
</table>

## 23. Open Research Problems

<p>The literature and service experience point to several problems that remain open or only partly solved:</p>

<ol type="1">
<li><strong>Predicting oil–air flow in gearbox cavities.</strong> Windage, churning, jet impingement and scavenge behaviour at high speed and varying attitude are still largely tuned by test. Validated computational fluid dynamics of two-phase flow in realistic cavities, fast enough for design iteration, would reduce development risk and losses.</li>
<li><strong>Loss-of-lubrication behaviour.</strong> Time to failure after oil loss depends on gear and bearing materials, surface finish, residual oil and heat paths. Predictive models, rather than empirical tests alone, are needed, especially as requirements for run-dry capability spread.</li>
<li><strong>Dynamic behaviour of thin, light gears.</strong> Web and rim modes, travelling-wave resonance and their interaction with case and shaft flexibility remain a source of fatigue failures. Coupled gear–shaft–case dynamic models validated against rig measurements are needed.</li>
<li><strong>Spline wear and fretting.</strong> Spline life under misalignment, vibration and marginal lubrication is hard to predict, and spline wear is a leading cause of accessory removals. Better wear models and coatings would pay off directly in availability.</li>
<li><strong>Fault torque and protection design.</strong> Generator short-circuit and seizure transients, quill compliance and shear-neck dynamics must be designed together; current practice relies heavily on margins.</li>
<li><strong>Diagnostics in simple-chain gearboxes.</strong> Because all meshes share one mesh frequency, locating a fault needs sideband and synchronous-averaging methods for each shaft. Robust automatic diagnosis with low false-alarm rates remains a research topic.</li>
<li><strong>Electrical effects on mechanical parts.</strong> Fast-switching converters on high-speed generators induce bearing currents and electrical erosion in bearings and gears. Insulation, conductive lubricants and hybrid bearings need validation in aerospace conditions.</li>
<li><strong>Additive-manufactured housings.</strong> Fatigue, damage tolerance and inspection of AM light-alloy cases need a body of data and accepted methods before they become routine [25], [26].</li>
<li><strong>Power extraction architecture.</strong> The best split of power extraction between HP and LP spools, electric machines and gearboxes over a whole mission is a system optimisation problem that spans engine, airframe and electrical system [30], [31].</li>
</ol>

## 24. Design and Development Process

<p>An accessory gearbox is developed within the engine or aircraft programme, so its requirements are derived rather than given. Fig. 19 shows the usual V-shaped process. The left side flows down:</p>

<ul>
<li>aircraft and engine power and thermal requirements;</li>
<li>the gearbox specification (pads, speeds, directions, load spectra, attitude and environmental envelope, interfaces, weight and reliability targets);</li>
<li>the architecture and gear-train layout;</li>
<li>the detail design of gears, bearings, shafts, oil system and case.</li>
</ul>

<p>The right side verifies each level, from component tests (gear, bearing and spline rigs) through subsystem tests (oil system, PTO shaft, back-to-back shaft rigs) and gearbox qualification to engine and flight test.</p>

<p>Three practical lessons recur in the literature and in service experience:</p>

<ol type="1">
<li><strong>Freeze the pad requirements early, with margin.</strong> Accessory power grows through a programme’s life (the PTMS growth in Fig. 18 is a current example). A gearbox with no pad margin forces a costly redesign later.</li>
<li><strong>Design for the load spectrum, not the rating.</strong> Starts, generator faults, accessory seizures and torque reversals cause more problems than steady rated power.</li>
<li><strong>Test early and on rigs.</strong> Oil-system behaviour at attitude, resonance of thin gears, and spline wear are hard to predict, and finding them on an engine or aircraft is far more expensive than on a rig. The 1984 SAE review of AMAD design attributed many development problems to underestimating exactly these issues [1].</li>
</ol>

<div class="figrow one"><figure id="fig-19"><a class="zoom" href="img/aircraft-accessory-gearboxes/fig17_vee.png" target="_blank" rel="noopener"><img src="img/aircraft-accessory-gearboxes/fig17_vee.png" alt="Development V for an accessory gearbox: requirements flow down on the left, verification flows up on the right." loading="lazy" style="background:#fff;width:100%;max-width:100%"></a><figcaption><b>Figure 19.</b> Development V for an accessory gearbox: requirements flow down on the left, verification flows up on the right.<span class="credit">Chart by the author</span></figcaption></figure></div>

## 25. Design Checklist

<p>Table 14 gathers the design aspects discussed above into a checklist for a new accessory gearbox.</p>

<div class="tcap"><b>Table 14.</b> Design checklist for an accessory gearbox</div>

<table>


<thead>
<tr class="header">
<th style="text-align: left;">Area</th>
<th style="text-align: left;">Questions to answer</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;">Requirements</td>
<td style="text-align: left;">Power, speed, direction and torque spectrum of every pad, including starts, faults and seizure? Attitude, g and altitude envelope?</td>
</tr>
<tr class="even">
<td style="text-align: left;">Arrangement</td>
<td style="text-align: left;">Engine- or airframe-mounted? PTO shaft span and couplings? Access for maintenance and engine change?</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Gear train</td>
<td style="text-align: left;">Hunting-tooth ratios? Pitch-line velocities? Contact ratio and modifications? Rim and web thickness?</td>
</tr>
<tr class="even">
<td style="text-align: left;">Dynamics</td>
<td style="text-align: left;">Campbell diagram of all excitations versus gear, shaft and case modes? Torsional response to faults?</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Protection</td>
<td style="text-align: left;">Shear torques of each pad versus gear capacity? Generator disconnect? Clutch re-engagement?</td>
</tr>
<tr class="even">
<td style="text-align: left;">Bearings and seals</td>
<td style="text-align: left;">DN and life under spectrum? Seal type and drains?</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Lubrication</td>
<td style="text-align: left;">Jet layout, scavenge in all attitudes, deaeration, breather, loss-of-lubrication behaviour?</td>
</tr>
<tr class="even">
<td style="text-align: left;">Thermal</td>
<td style="text-align: left;">Heat rejection versus cooler and fuel sink capacity across the mission?</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Materials</td>
<td style="text-align: left;">Gear and bearing steels, housing alloy and corrosion protection?</td>
</tr>
<tr class="even">
<td style="text-align: left;">Monitoring</td>
<td style="text-align: left;">Chip detectors, debris sensors, vibration and temperature sensing, data handling?</td>
</tr>
<tr class="odd">
<td style="text-align: left;">Qualification</td>
<td style="text-align: left;">Endurance, attitude, overspeed, overtorque, loss-of-lubrication and environmental tests planned and rigs available?</td>
</tr>
<tr class="even">
<td style="text-align: left;">Sustainment</td>
<td style="text-align: left;">Test stands, tooling and spares for the life of the fleet?</td>
</tr>
</tbody>
</table>

## 26. Conclusions

<ol type="1">
<li>The accessory gearbox is the mechanical heart of an aircraft’s secondary power system. It takes a few hundred kilowatts from the HP spool and drives the accessories that keep the engine running and supply the aircraft’s electrical and hydraulic power, and it reverses its role to start the engine.</li>
<li>Arrangements have evolved from piston-engine accessory sections to tower-shaft-driven engine gearboxes, fan-case AGBs on turbofans, and airframe-mounted accessory drives with PTO shafts on fighters. Each arrangement trades accessibility, engine envelope, drive length and single-point-failure risk differently.</li>
<li>The main design aspects are interdependent: hunting-tooth ratios and pad speeds; thin-rim, high-speed spur gears rated for a load spectrum; resonance avoidance; shafts, quills, shear sections and clutches; bearings and seals; and lubrication that must work in every attitude. Worked examples show typical pitch-line velocities near 50 m/s, mesh frequencies near 10 kHz, DN around 0.5 million, PTO spans limited to about 0.64 m for subcritical steel tubes, and full-chain efficiencies near 95 %.</li>
<li>Qualification relies heavily on testing (endurance, attitude, overspeed and overtorque, loss of lubrication and environmental tests), and sustainment depends on test stands and skills that must outlive production.</li>
<li>Electrification is reshaping the accessory gearbox. Installed generation grew more than tenfold from the 727 to the 787, fighter cooling needs are rising toward 80 kW, and hybrid-electric engines aim to extract up to 20 % of their power. Future gearboxes are likely to be fewer-padded, faster, generator-dominated and possibly split across spools, while remaining safety-critical mechanical systems that must be designed and tested with care.</li>
</ol>

## Appendix: Nomenclature

<div class="tcap"><b>Table 15.</b> Symbols used in the equations and worked examples</div>

<table>


<thead>
<tr class="header">
<th style="text-align: left;">Symbol</th>
<th style="text-align: left;">Meaning</th>
<th style="text-align: left;">Unit</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>A</mi><annotation encoding="application/x-tex">A</annotation></semantics></math></td>
<td style="text-align: left;">Cross-sectional area of shaft tube</td>
<td style="text-align: left;">m²</td>
</tr>
<tr class="even">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>b</mi><annotation encoding="application/x-tex">b</annotation></semantics></math></td>
<td style="text-align: left;">Gear face width</td>
<td style="text-align: left;">mm</td>
</tr>
<tr class="odd">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>C</mi><mi>d</mi></msub><annotation encoding="application/x-tex">C_d</annotation></semantics></math></td>
<td style="text-align: left;">Discharge coefficient of oil jet</td>
<td style="text-align: left;">–</td>
</tr>
<tr class="even">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>c</mi><mi>p</mi></msub><annotation encoding="application/x-tex">c_p</annotation></semantics></math></td>
<td style="text-align: left;">Specific heat of oil</td>
<td style="text-align: left;">J/(kg·K)</td>
</tr>
<tr class="odd">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>d</mi><annotation encoding="application/x-tex">d</annotation></semantics></math>, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>d</mi><mn>1</mn></msub><annotation encoding="application/x-tex">d_1</annotation></semantics></math></td>
<td style="text-align: left;">Pitch diameter; pinion pitch diameter</td>
<td style="text-align: left;">mm</td>
</tr>
<tr class="even">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>D</mi><annotation encoding="application/x-tex">D</annotation></semantics></math>, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>d</mi><annotation encoding="application/x-tex">d</annotation></semantics></math> (shaft)</td>
<td style="text-align: left;">Outside and inside diameter of tube</td>
<td style="text-align: left;">m</td>
</tr>
<tr class="odd">
<td style="text-align: left;">DN</td>
<td style="text-align: left;">Bearing bore × speed</td>
<td style="text-align: left;">mm·rpm</td>
</tr>
<tr class="even">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>E</mi><annotation encoding="application/x-tex">E</annotation></semantics></math></td>
<td style="text-align: left;">Young’s modulus</td>
<td style="text-align: left;">Pa</td>
</tr>
<tr class="odd">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>f</mi><annotation encoding="application/x-tex">f</annotation></semantics></math></td>
<td style="text-align: left;">Electrical frequency</td>
<td style="text-align: left;">Hz</td>
</tr>
<tr class="even">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>f</mi><mi>m</mi></msub><annotation encoding="application/x-tex">f_m</annotation></semantics></math></td>
<td style="text-align: left;">Gear mesh frequency</td>
<td style="text-align: left;">Hz</td>
</tr>
<tr class="odd">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>f</mi><mi>n</mi></msub><annotation encoding="application/x-tex">f_n</annotation></semantics></math></td>
<td style="text-align: left;">Torsional natural frequency</td>
<td style="text-align: left;">Hz</td>
</tr>
<tr class="even">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>F</mi><mi>t</mi></msub><annotation encoding="application/x-tex">F_t</annotation></semantics></math></td>
<td style="text-align: left;">Tangential tooth load</td>
<td style="text-align: left;">N</td>
</tr>
<tr class="odd">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>I</mi><annotation encoding="application/x-tex">I</annotation></semantics></math></td>
<td style="text-align: left;">Second moment of area</td>
<td style="text-align: left;">m⁴</td>
</tr>
<tr class="even">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>J</mi><annotation encoding="application/x-tex">J</annotation></semantics></math>, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>J</mi><mi>g</mi></msub><annotation encoding="application/x-tex">J_g</annotation></semantics></math></td>
<td style="text-align: left;">Polar moment of inertia; generator rotor inertia</td>
<td style="text-align: left;">kg·m²</td>
</tr>
<tr class="odd">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>k</mi><annotation encoding="application/x-tex">k</annotation></semantics></math></td>
<td style="text-align: left;">Torsional stiffness</td>
<td style="text-align: left;">N·m/rad</td>
</tr>
<tr class="even">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>K</mi><mi>v</mi></msub><annotation encoding="application/x-tex">K_v</annotation></semantics></math></td>
<td style="text-align: left;">Dynamic factor</td>
<td style="text-align: left;">–</td>
</tr>
<tr class="odd">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>k</mi><mn>1</mn></msub><annotation encoding="application/x-tex">k_1</annotation></semantics></math>, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>k</mi><mn>2</mn></msub><annotation encoding="application/x-tex">k_2</annotation></semantics></math></td>
<td style="text-align: left;">CSD differential speed coefficients</td>
<td style="text-align: left;">–</td>
</tr>
<tr class="even">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>L</mi><annotation encoding="application/x-tex">L</annotation></semantics></math>, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mo>ℓ</mo><annotation encoding="application/x-tex">\ell</annotation></semantics></math></td>
<td style="text-align: left;">Shaft span; distance to accessory centre of gravity</td>
<td style="text-align: left;">m</td>
</tr>
<tr class="odd">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>M</mi><annotation encoding="application/x-tex">M</annotation></semantics></math></td>
<td style="text-align: left;">Overhung moment</td>
<td style="text-align: left;">N·m</td>
</tr>
<tr class="even">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>m</mi><annotation encoding="application/x-tex">m</annotation></semantics></math></td>
<td style="text-align: left;">Gear module</td>
<td style="text-align: left;">mm</td>
</tr>
<tr class="odd">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>n</mi><annotation encoding="application/x-tex">n</annotation></semantics></math></td>
<td style="text-align: left;">Rotational speed</td>
<td style="text-align: left;">rpm</td>
</tr>
<tr class="even">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>n</mi><mi>z</mi></msub><annotation encoding="application/x-tex">n_z</annotation></semantics></math></td>
<td style="text-align: left;">Load factor</td>
<td style="text-align: left;">–</td>
</tr>
<tr class="odd">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>P</mi><annotation encoding="application/x-tex">P</annotation></semantics></math>, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>P</mi><mrow><mi>l</mi><mi>o</mi><mi>s</mi><mi>s</mi></mrow></msub><annotation encoding="application/x-tex">P_{loss}</annotation></semantics></math>, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>P</mi><mi>w</mi></msub><annotation encoding="application/x-tex">P_w</annotation></semantics></math></td>
<td style="text-align: left;">Power; power loss; windage loss</td>
<td style="text-align: left;">W</td>
</tr>
<tr class="even">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>p</mi><annotation encoding="application/x-tex">p</annotation></semantics></math></td>
<td style="text-align: left;">Number of generator poles</td>
<td style="text-align: left;">–</td>
</tr>
<tr class="odd">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Δ</mi><mi>p</mi></mrow><annotation encoding="application/x-tex">\Delta p</annotation></semantics></math></td>
<td style="text-align: left;">Oil supply pressure</td>
<td style="text-align: left;">Pa</td>
</tr>
<tr class="even">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>Q</mi><annotation encoding="application/x-tex">Q</annotation></semantics></math></td>
<td style="text-align: left;">Oil volume flow</td>
<td style="text-align: left;">m³/s</td>
</tr>
<tr class="odd">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>T</mi><annotation encoding="application/x-tex">T</annotation></semantics></math></td>
<td style="text-align: left;">Torque</td>
<td style="text-align: left;">N·m</td>
</tr>
<tr class="even">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>u</mi><annotation encoding="application/x-tex">u</annotation></semantics></math></td>
<td style="text-align: left;">Gear ratio (wheel/pinion teeth)</td>
<td style="text-align: left;">–</td>
</tr>
<tr class="odd">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>v</mi><annotation encoding="application/x-tex">v</annotation></semantics></math>, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>v</mi><mi>j</mi></msub><annotation encoding="application/x-tex">v_j</annotation></semantics></math></td>
<td style="text-align: left;">Pitch-line velocity; oil jet velocity</td>
<td style="text-align: left;">m/s</td>
</tr>
<tr class="even">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>W</mi><annotation encoding="application/x-tex">W</annotation></semantics></math></td>
<td style="text-align: left;">Accessory weight</td>
<td style="text-align: left;">N</td>
</tr>
<tr class="odd">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>Y</mi><annotation encoding="application/x-tex">Y</annotation></semantics></math></td>
<td style="text-align: left;">Lewis form factor</td>
<td style="text-align: left;">–</td>
</tr>
<tr class="even">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>Z</mi><annotation encoding="application/x-tex">Z</annotation></semantics></math></td>
<td style="text-align: left;">Number of teeth</td>
<td style="text-align: left;">–</td>
</tr>
<tr class="odd">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>Z</mi><mi>E</mi></msub><annotation encoding="application/x-tex">Z_E</annotation></semantics></math>, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>Z</mi><mi>H</mi></msub><annotation encoding="application/x-tex">Z_H</annotation></semantics></math></td>
<td style="text-align: left;">Elasticity and zone factors</td>
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msqrt><mrow><mi mathvariant="normal">M</mi><mi mathvariant="normal">P</mi><mi mathvariant="normal">a</mi></mrow></msqrt><annotation encoding="application/x-tex">\sqrt{\mathrm{MPa}}</annotation></semantics></math>, –</td>
</tr>
<tr class="even">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Δ</mi><mi>T</mi></mrow><annotation encoding="application/x-tex">\Delta T</annotation></semantics></math></td>
<td style="text-align: left;">Oil temperature rise</td>
<td style="text-align: left;">K</td>
</tr>
<tr class="odd">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>η</mi><annotation encoding="application/x-tex">\eta</annotation></semantics></math></td>
<td style="text-align: left;">Efficiency</td>
<td style="text-align: left;">–</td>
</tr>
<tr class="even">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>λ</mi><annotation encoding="application/x-tex">\lambda</annotation></semantics></math></td>
<td style="text-align: left;">Failure rate</td>
<td style="text-align: left;">per 10⁶ h</td>
</tr>
<tr class="odd">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>ρ</mi><annotation encoding="application/x-tex">\rho</annotation></semantics></math>, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>ρ</mi><mrow><mi>m</mi><mi>i</mi><mi>x</mi></mrow></msub><annotation encoding="application/x-tex">\rho_{mix}</annotation></semantics></math></td>
<td style="text-align: left;">Density; oil–air mixture density</td>
<td style="text-align: left;">kg/m³</td>
</tr>
<tr class="even">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>σ</mi><mi>b</mi></msub><annotation encoding="application/x-tex">\sigma_b</annotation></semantics></math>, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>σ</mi><mi>H</mi></msub><annotation encoding="application/x-tex">\sigma_H</annotation></semantics></math></td>
<td style="text-align: left;">Bending and contact stress</td>
<td style="text-align: left;">MPa</td>
</tr>
<tr class="odd">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>τ</mi><mi>u</mi></msub><annotation encoding="application/x-tex">\tau_u</annotation></semantics></math></td>
<td style="text-align: left;">Ultimate shear strength</td>
<td style="text-align: left;">Pa</td>
</tr>
<tr class="even">
<td style="text-align: left;"><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>ω</mi><annotation encoding="application/x-tex">\omega</annotation></semantics></math>, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>ω</mi><mi>c</mi></msub><annotation encoding="application/x-tex">\omega_c</annotation></semantics></math></td>
<td style="text-align: left;">Angular speed; critical speed</td>
<td style="text-align: left;">rad/s</td>
</tr>
</tbody>
</table>

## Acknowledgement

<p>The author acknowledges the use of Claude (Anthropic), a large language model, for assistance with literature search, drafting, worked-example checking and figure preparation. The author reviewed the content and is responsible for any errors. All information is from public sources.</p>

## References

1. V. Cunningham, “Airplane mounted accessory gearbox design,” SAE Technical Paper 841605, 1984, doi: 10.4271/841605.
2. Safran Transmission Systems, “LEAP-1B power transmission system,” product page. [Online]. Available: https://www.safran-group.com/products-services/leap-1b-power-transmission-system-lighter-and-more-powerful-previous-generation
3. Safran Transmission Systems, “Transmission de puissance du moteur LEAP-1A,” product page. [Online]. Available: https://www.safran-group.com/fr/produits-services/transmission-puissance-leap-1a-nouvelle-generation-moteurs-cfm-international
4. K. Vijay Anand, “Gearboxes: historical need, applications across industries, current trends and future scope,” Technical Paper Series, Nov. 2026. [Online]. Available: https://haivijayanand.github.io/papers/gearboxes-history-applications-future.html
5. IEEE Electrification Magazine, vol. 2, no. 4, Dec. 2014, p. 4, doi: 10.1109/MELE.2014.2365621.
6. E. Canfield and J. Summerford, “Variable speed constant frequency (VSCF) aircraft electrical power,” SAE Technical Paper 771002, 1977, doi: 10.4271/771002.
7. General Electric Co., “150 KVA samarium cobalt VSCF starter/generator electrical system,” Final Tech. Rep. AFAPL-TR-78-104, Dec. 1978.
8. “AlliedSignal Aerospace … awarded contract for repair and overhaul of Airframe Mounted Accessory Drives applicable to the F-15 aircraft,” Aviation Week contract notice, Feb. 10, 1995.
9. “Triumph and RUAG extend F/A-18 AMAD agreement,” Naval Technology, Jul. 2022. [Online]. Available: https://www.naval-technology.com/news/triumph-ruag-fa18-amad-agreement/
10. R. Maass, “KAI picks Triumph Group for KF-X airframe component,” UPI / Space Daily, Mar. 3, 2017.
11. “USAF maintainers restore vital F-22, B-2 AMAD testing capability,” The Aviationist, Sep. 22, 2026. [Online]. Available: https://theaviationist.com/2026/09/22/vital-f-22-b-2-amad-testing-capability/
12. U.S. Air Force, “Ready to fight, day or night,” photo release (F-16CM accessory drive gearbox), Shaw AFB, Aug. 2016; and Air Forces Central photo release, Mar. 2018.
13. IEEE Electrification Magazine, vol. 2, no. 2, Jun. 2014, pp. 54 ff. (A380 and B787 electrical power generation).
14. “787 special: electric dream,” Flight International. [Online]. Available: https://www.flightglobal.com/787-special-electric-dream/69721.article
15. Safran Transmission Systems, “Pearl 15 power transmission system,” product page. [Online]. Available: https://www.safran-group.com/products-services/specially-designed-pearl-15-engine-latest-generation-power-transmission-system-business-aviation
16. Safran Transmission Systems, “TP400 power transmission system for the A400M,” product page. [Online]. Available: https://www.safran-group.com/products-services/tp400-power-transmission-system-a400m
17. T. T. Harder, Y. Zhang and M. J. Robuck, “Accessory gearbox engine decoupling mechanism,” U.S. Patent 12 270 440 B1, Apr. 8, 2025.
18. “At the heli-core: Avio Aero delivers first transmission kit to Airbus Helicopters,” GE Aerospace blog. [Online]. Available: https://blog.geaerospace.com/product/at-the-heli-core-avio-aero-delivers-first-transmission-kit-to-airbus-helicopters/
19. Triumph Geared Solutions, “Airframe mounted gearboxes (AMAD),” product description. [Online]. Available: https://www.etesters.com/product/E3D905E7-C72F-45B1-A6F3-7555DA76931F/airframe-mounted-gearboxes-amad/
20. Design Guidelines for Aerospace Gearing, AGMA 911-A94, American Gear Manufacturers Association, 1994.
21. Calculation of Load Capacity of Spur and Helical Gears, ISO 6336 (Parts 1–6), 2019; and ANSI/AGMA 2001-D04.
22. E. V. Zaretsky, “Rolling bearing steels — a technical and historical perspective,” Materials Science and Technology, vol. 28, no. 1, pp. 58–69, 2012.
23. Lubricating Oil, Aircraft Turbine Engine, Synthetic Base, MIL-PRF-23699.
24. Lubricating Oil, Aircraft Turbine Engine, Synthetic Base, MIL-PRF-7808.
25. Safran, “Additive manufacturing facilitates M88 ramp-up,” Safran Magazine, Jul. 2022. [Online]. Available: https://one.safran-group.com/13/en/section-section-62b9c3af56738/la-fabrication-additive-facilite-le-ramp-up-du-m88
26. P. Pisani et al., “Additive manufactured crack-proof gearbox housing,” in Proc. Vertical Flight Society 81st Annual Forum, Virginia Beach, VA, USA, May 2025, doi: 10.4050/F-0081-2025-0255.
27. “Conformal accessory gearbox for low bypass gas turbine engine,” U.S. Patent 11 719 164.
28. DSIAC, “Cold spray repairs save time and money” (naval aviation gearbox housing repair). [Online]. Available: https://dsiac.dtic.mil/tag/aircraft-mounted-accessory-drive-amad
29. Honeywell Aerospace, “250 kW generator,” product page. [Online]. Available: https://aerospace.honeywell.com/us/en/products-and-services/products/power-and-propulsion/electric-power/250kw-generator
30. C. J. Miller, M. R. Millhaem and J. J. Sachs-Wetstone, “Overview of a ground test of a hybrid electric turbofan engine,” Turbine Engine Technologies Symposium, 2026, NASA NTRS 20260006269.
31. “High to low pressure spool summing gearbox for accessory power extraction and electric start,” U.S. Patent 7 882 691.
32. Airworthiness Standards: Aircraft Engines, 14 CFR Part 33, U.S. Federal Aviation Administration; and Certification Specifications for Engines, CS-E, EASA.
33. Engines, Aircraft, Turbine, Joint Service Specification Guide JSSG-2007, U.S. Department of Defense.
34. Environmental Engineering Considerations and Laboratory Tests, MIL-STD-810H, U.S. Department of Defense, 2019.
35. Environmental Conditions and Test Procedures for Airborne Equipment, RTCA DO-160G, 2010.
36. Safran Transmission Systems, “CFM56 power transmission system, synonymous with reliability and performance,” product page. [Online]. Available: https://www.safran-group.com/products-services/cfm56-power-transmission-system-synonymous-reliability-and-performance
37. Safran, “Safran Transmission Systems livre la 2 000ème transmission de puissance LEAP,” press release, Jan. 22, 2019.
38. Avio Aero, “LEAP transmissions in Pomigliano,” news article. [Online]. Available: https://www.avioaero.com/news/articles/leap-transmissions-in-pomigliano
39. A. Kadidal, “Honeywell prepares to deploy F-35 power-thermal upgrade,” Janes, 2024.
40. “Honeywell launches F-35 cooling upgrade to increase capacity by 25%,” Military & Aerospace Electronics, Sep. 2026; and “Honeywell gives F-35 fighters a cooling boost,” The Defense Post, Sep. 24, 2026.
41. “The low-risk way to give the F-35 more cooling for advanced avionics without starting over,” Breaking Defense (sponsored), Oct. 2025.
42. Honeywell, “Honeywell cooling technology will enable next generation of F-35,” press release, Mar. 12, 2024.
