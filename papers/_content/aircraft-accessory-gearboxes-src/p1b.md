---
title: "Aircraft Accessory Gearboxes: Functions, Arrangements, Design Aspects and the More-Electric Future"
author: "K Vijay Anand"
date: "November 2026"
abstract: |
  Every jet engine and most aircraft carry a second, less visible gearbox: the accessory gearbox. It takes a few hundred kilowatts from the engine's high-pressure spool and drives the generators, hydraulic pumps, fuel and lubrication pumps and starter that keep the engine and the aircraft alive. This paper, a follow-up to the author's general review of gearboxes, examines accessory gearboxes in depth from public sources. It explains their place in the aircraft's secondary power system and traces their history, from the accessory sections of piston engines through constant-speed drives, the airframe-mounted accessory drives (AMADs) of 1970s fighters and integrated drive generators, to the variable-frequency starter-generators of the more-electric Boeing 787. It then classifies the main arrangements: fan-case and core-mounted engine gearboxes, airframe-mounted gearboxes driven by a power take-off (PTO) shaft in twin- and single-engine fighters, and helicopter, turboprop and APU drives. For each element it discusses the design aspects: gear-train layout and ratio selection, tooth design and rating, dynamics and resonance, shafts, splines, couplings and shear sections, bearings and seals, lubrication in all attitudes, housings and materials, starting systems and electrical generation. Twenty-one worked calculations size a fighter AMAD's power budget, gear train and mesh stresses, bearing DN, heat rejection and oil jets, PTO shaft critical speed, torsional modes, a shear neck, overhung moment, starter torque and generator frequency. The paper reviews failure modes, health monitoring, qualification testing (endurance, attitude, overspeed, loss of lubrication) and sustainment. It closes with current trends and future scope: generation capacity rising from 120 kVA on the Boeing 727 to 1.45 MVA on the 787, accessory gearboxes transmitting 310–450 kW at 22 000 rpm, additively manufactured cases, fighter power and thermal management growing from 32 kW toward 80 kW, hybrid-electric engines extracting up to 20 % of power at altitude, and low-pressure-spool generators that may split or replace the single accessory gearbox.
keywords: "accessory gearbox, AGB, airframe mounted accessory drive, AMAD, power take-off shaft, secondary power system, integrated drive generator, variable frequency generator, starter-generator, more-electric aircraft, aerospace gearing, gearbox testing, health monitoring"
---

# Introduction

A gas-turbine engine makes thrust, but an aircraft also needs a steady supply of non-propulsive power. Generators feed the electrical buses. Hydraulic pumps move flight-control surfaces, landing gear and brakes. A fuel pump delivers fuel to the combustor at the right pressure. Oil pumps lubricate and cool the engine bearings. And the engine itself has to be started. Most of this power is taken mechanically from the engine's high-pressure (HP) spool and distributed through a dedicated gearbox: the accessory gearbox (AGB). In combat aircraft the gearbox is often moved off the engine and onto the airframe, where it is called the airframe-mounted (or aircraft-mounted) accessory drive (AMAD) or accessory gearbox (AMAG) [1].

Accessory gearboxes are small beside the main gearboxes of helicopters or the fan-drive gearboxes of geared turbofans, but they are demanding machines. Representative public data show AGBs transmitting 310–450 kW with input shafts turning at about 22 000 rpm, carrying eight or nine gear shafts and spiral bevel gears [2], [3]. An early design review noted AMAD input speeds of about 17 000 rpm and pad speeds of 25 000 rpm [1]. The gearbox must keep working through the whole flight envelope, at all attitudes, in negative g, through starts, generator faults and seizures of individual accessories, for thousands of hours between overhauls. Many accessory gearbox failures are therefore flight-critical, since losing the gearbox means losing fuel pressure, lubrication or electrical and hydraulic power together.

This paper follows the author's general review of gearboxes [43] and focuses on the accessory gearbox. Its aims are to:

1. Explain the role of the accessory gearbox in the secondary power system and how that role has evolved (Sections II–III).
2. Classify the main arrangements on transport aircraft, fighters, helicopters and turboprops (Sections IV–V).
3. Discuss each design aspect: gear train, tooth rating and dynamics, shafts and protection devices, bearings and seals, lubrication, housings, starting and electrical generation (Sections VI–XIV).
4. Size representative components with worked calculations (Section XV).
5. Review failure modes, monitoring, qualification testing and sustainment (Sections XVI–XX).
6. Assess current trends and future scope, from more-electric aircraft to hybrid-electric engines (Sections XXI–XXII).

All information is from public sources: standards, published papers, patents and manufacturers' and operators' public statements. Representative numbers used in the worked examples are illustrative and are not taken from any particular aircraft programme.

# The Secondary Power System

## Forms of Non-Propulsive Power

Aircraft use four forms of secondary power: mechanical (shaft power at the gearbox pads), hydraulic, pneumatic (bleed air for cabin pressurisation, anti-icing and engine starting) and electrical. In a conventional aircraft the engine supplies pneumatic power directly by bleeding compressor air, and supplies mechanical power through the AGB, which converts it into hydraulic and electrical power in the pumps and generators mounted on it. The auxiliary power unit (APU), a small gas turbine, supplies the same forms of power on the ground and in emergencies, and drives the starters.

Fig. 1 shows the power flow. The HP spool drives a bevel gear pair inside the engine, the inlet or internal gearbox (IGB). A radial (tower) shaft carries the power out through a strut of the engine frame, sometimes via a transfer gearbox (TGB) and a horizontal shaft, to the AGB. In an AMAD installation, a power take-off (PTO) shaft carries the power from an engine-mounted take-off to the airframe gearbox. Each accessory sits on a mounting pad, a standardised flange with a splined drive, so that accessories can be changed on the aircraft.

![Secondary power flow through an accessory gearbox. Solid arrows: power in normal operation; dashed: start power from APU, jet fuel starter (JFS) or ground air.](fig/fig01_sps){#fig:sps .wide width=100%}

## Terminology

The vocabulary of accessory drives varies between engine makers, airframers and air forces. Table I defines the terms used in this paper.

: Terminology of accessory drives

| Term | Meaning |
|:--|:--|
| AGB | Accessory gearbox, usually engine-mounted |
| AMAD / AMAG | Airframe- (or aircraft-) mounted accessory drive / gearbox, driven by a PTO shaft |
| ADG | Accessory drive gearbox (term used for the F-16 airframe gearbox) |
| IGB | Inlet (internal) gearbox: bevel take-off from the HP spool inside the engine |
| TGB | Transfer gearbox: turns the radial-shaft drive toward the AGB |
| RDS / HDS | Radial (tower) drive shaft / horizontal drive shaft |
| PTO shaft | Power take-off shaft from engine to an airframe gearbox |
| Pad | Mounting flange and spline drive for one accessory |
| Quill shaft | Slender intermediate drive shaft giving compliance; often carries the shear section |
| Shear section | Weakened neck that fails if an accessory seizes |
| CSD / IDG | Constant-speed drive / integrated drive generator (CSD plus generator) |
| VFG / VFSG | Variable-frequency generator / starter-generator |
| VSCF | Variable-speed constant-frequency (electronic conversion) |
| ATS / JFS | Air turbine starter / jet fuel starter |
| APU / EPU | Auxiliary / emergency power unit |
| PTMS | Power and thermal management system (F-35) |
| MEA | More-electric aircraft |

## Why the HP Spool

Accessories are driven from the HP spool rather than the fan (low-pressure, LP) spool for three reasons. The HP spool must be turned to start the engine, so the starter has to be connected to it. The HP spool runs over a narrower relative speed range between ground idle and maximum (very roughly 60–100 %) than the LP spool (about 20–100 %), which suits pumps and generators. And engine-critical accessories (fuel and oil pumps) must keep running whenever the core runs, even if the fan is damaged. The cost is that every kilowatt taken from the HP spool affects the core's operating point, raising turbine temperature and moving the compressor toward surge at low power settings. Section XXII returns to proposals that take power from the LP spool.

## The Accessories

Table II lists the typical accessories, their speeds and their characteristics. The generator is usually the largest load, and its speed and torque requirements dominate the gear-train design. Hydraulic pumps impose high torque at modest speeds and severe pressure ripple. The starter imposes the highest transient torque, in the opposite direction to normal power flow.

: Typical accessories on an accessory gearbox (indicative)

| Accessory | Typical pad speed, rpm | Typical power | Load character | Protection / special features |
|:--|:--|:--|:--|:--|
| Generator: IDG / CF | 12 000–24 000 (generator) | 40–120 kVA | Steady; fault torque several times rated | Disconnect, shear section |
| Generator: VF / VFSG | 10 000–24 000 | 100–250 kVA | Steady; motoring torque at start | Shear section; reverse power in start mode |
| Hydraulic pump | 3 750–6 000 | 30–100 kW | High torque, pressure ripple | Shear section, case drain |
| Fuel pump and control | 4 000–10 000 | 5–30 kW | Must not fail | Strongest drive; no shear neck in some designs |
| Lube and scavenge pumps | 3 000–8 000 | 1–5 kW | Engine-critical | Inside or on gearbox |
| Starter (ATS / JFS) | 10 000–25 000 | Peak 50–200 kW for 30–60 s | Transient, reverse flow | Overrunning clutch |
| Permanent-magnet alternator, speed pick-up | 5 000–20 000 | < 5 kW | Steady | Feeds engine control |
| Breather / air-oil separator | 6 000–20 000 | < 2 kW | Centrifugal | Integral |

## Accessory Drive Characteristics

Each accessory imposes its own demands on its pad:

- **Generators** are the largest and heaviest accessories. Their drive must carry steady torque, short-circuit fault torque (several times rated) and, for starter-generators, motoring torque in the reverse direction. A generator's rotor inertia combines with the quill and gear-train stiffness to form the lowest torsional mode of the drive (Example 19). A generator that seizes is protected by its disconnect and shear section; a generator that keeps turning with a failed bearing can overheat the shared oil.
- **Hydraulic pumps** on aircraft are almost always variable-displacement axial-piston pumps at 21 MPa (3 000 psi) or, on newer aircraft, 35 MPa (5 000 psi). Their speed is limited by piston-shoe sliding velocity and inlet cavitation, typically to 4 000–6 000 rpm for large pumps. They inject torque ripple at the piston-passing frequency: a nine-piston pump at 5 980 rpm produces ripple at 9 × 5 980 / 60 = 897 Hz, plus subharmonics from manufacturing variation. That ripple is a significant excitation for gear-train and case modes.
- **Fuel pumps** combine a centrifugal boost stage with a positive-displacement gear-pump stage, and the fuel control or metering unit is often mounted on the same pad stack. Because fuel-pump loss stops the engine, the fuel pump drive is sized so that it is never the weak link, and some designs omit a shear section from the fuel pump pad altogether.
- **Lubrication and scavenge pumps** are gerotor or vane pumps, often stacked on one shaft inside the gearbox, with one pressure element and several scavenge elements of larger total capacity, because the scavenge flow is a froth of oil and air (Example 20).
- **Starters** load the gearbox only during start, but with the highest torque and in the reverse direction. Their clutches must disengage reliably and survive re-engagement (Section XIII).
- **Permanent-magnet alternators (PMAs)** supply the engine's electronic control independently of aircraft power, and speed sensors (phonic wheels) provide speed signals to the control. Though small, they are flight-critical for the engine.

# Historical Development

Fig. 2 summarises the history of accessory drives.

![Milestones in the development of accessory drives and secondary power (ordinal spacing).](fig/fig02_timeline){#fig:timeline .wide width=100%}

## Piston-Engine Accessory Sections

Large piston aero engines of the 1920s–1940s carried an accessory section at the rear of the crankcase, driven from the crankshaft through spur gears. Magnetos, fuel and oil pumps, a generator, a vacuum pump and a hydraulic pump were mounted on pads around it. The pad-and-spline concept, with standard flange patterns allowing accessories from different makers to be fitted, dates from this period, as do the first shear sections intended to protect the engine from a seized accessory.

## Early Jets: Tower Shafts and Core-Mounted Gearboxes

Jet engines of the 1940s–1950s had no crankshaft, so accessories were driven by a bevel gear on the compressor shaft and a radial tower shaft leading to a gearbox under the engine. The resulting arrangement of IGB, radial shaft and external AGB is still standard. Early jet gearboxes ran faster than piston-engine gearboxes, which drove the adoption of precision ground gears and of jet lubrication rather than splash lubrication.

## Constant-Speed Drives and the IDG

Aircraft AC power was standardised at 115 V, 400 Hz, three-phase. A synchronous generator produces 400 Hz only at one speed (12 000 rpm for a four-pole machine, 24 000 rpm for a two-pole machine). Because the HP spool varies in speed, a hydromechanical constant-speed drive (CSD), a differential gear with a variable-displacement hydraulic pump and motor, was placed between the AGB pad and the generator. From the 1970s the CSD and generator were combined in one oil-cooled case, the integrated drive generator (IDG). The IDG dominated airliners for four decades; the Boeing 777 used two 120 kVA engine-driven units plus a 120 kVA APU generator [9]. The IDG is itself a complex differential gearbox, which explains why its reliability was a recurring concern for operators.

## Variable-Speed Constant-Frequency Systems

An alternative to the CSD is to let the generator turn at variable speed and convert its output electronically. Variable-speed constant-frequency (VSCF) systems using cycloconverters were developed in the 1960s and 1970s. A 1977 review reported systems rated from 20 to 150 kVA, with about 1.6 lb/kVA and 80 % efficiency for a 75 kVA unit [10]. A 1978 US Air Force-funded programme built a 150 kVA samarium–cobalt starter-generator driven at 12 000 to 21 000 rpm, whose cycloconverter also powered it as a motor for engine starting [11]. The arrangement anticipated the starter-generators of today.

## Fighter AMADs

From the 1970s, combat-aircraft engines were designed with few or no accessory pads, providing only a PTO shaft. The accessories moved to an airframe-mounted gearbox. A 1984 SAE paper described how this transferred gearbox design responsibility from engine makers to airframe and gearbox makers, causing costly development problems, and noted input and pad speeds of about 17 000 and 25 000 rpm [1]. AMADs serve the F-15, F/A-18, F-22, B-2 and newer fighters such as the KF-21 (formerly KF-X) [45], [17], [18], [20]. In the F-16, an engine-driven PTO shaft drives an airframe-mounted accessory drive gearbox (ADG), which US Air Force material describes as central to the aircraft's electric power and almost every system [21].

## Variable Frequency and the More-Electric Aircraft

From the 1990s, power electronics improved enough that most loads could accept variable-frequency (VF) power directly, removing the CSD altogether. The Airbus A380 entered service with four 150 kVA VF generators at 370–770 Hz [8]. The Boeing 787 went further: it eliminated engine bleed air for the cabin and used two 250 kVA variable-frequency starter-generators (VFSGs) on each engine, plus two 225 kVA units on the APU, for a total of 1.45 MVA [7], [8]. Boeing expected the architecture to extract up to 35 % less power from the engines than a bleed-air system [7]. Fig. 3 shows how installed generation has grown, almost all of it delivered through the accessory gearbox.

![Installed electrical generation of four Boeing and Airbus transports. The B727 figure assumes three 40 kVA engine-driven units; others from [7]–[9].](fig/fig03_power){#fig:power width=100%}

## Recent Engines

Modern turbofans carry compact, highly loaded AGBs. Safran Transmission Systems lists the LEAP-1A accessory drive train at 310 kW and 20 500 rpm with eight gear shafts, and its AGB case is certified as either cast or machined from solid aluminium [3]. The LEAP-1B drive train transmits 310–450 kW at 22 000 rpm, with nine gear shafts in the AGB including two spiral bevel gears [2]. The business-jet Pearl 15 drive train transmits 115 kW at 22 362 rpm through 12 gear shafts and drives eight accessories [4]. The TP400 turboprop's AGB transmits 190 kW at 18 000 rpm in cast aluminium casings [5].

# Arrangements

Accessory gearboxes can be classified by where they are mounted and how they are driven. Fig. 4 shows the four principal arrangements and Table III compares them.

![Four principal accessory-drive arrangements: (a) fan-case AGB on a high-bypass turbofan; (b) core-mounted engine gearbox; (c) twin-engine fighter with one AMAD per engine driven by PTO shafts; (d) single-engine fighter with an engine gearbox for engine accessories and an airframe gearbox for aircraft accessories.](fig/fig04_arrangements){#fig:arr .wide width=100%}

## Fan-Case Mounted AGB

On high-bypass turbofans the AGB is usually mounted on the fan case, below the engine, where it is cooler and easy to reach. The radial shaft runs from the IGB through a fan-frame strut to a TGB, which turns the drive through an angle into the AGB. To fit the curve of the fan case, these AGBs are long and banana-shaped, with a chain of spur gears along the curve and pads on both faces. The arrangement simplifies maintenance and keeps accessories out of the hot core zone. Its drawbacks are long drive trains with several bevel meshes, nacelle drag from the bulge, and exposure to fan-case vibration and to any fan-blade-off event.

## Core-Mounted AGB

On low-bypass military engines, turboshafts and many turboprops the gearbox is mounted on the engine core. This is compact and keeps the drive short, but the gearbox sits in a hot, cramped compartment, and accessories add to the engine's diameter. Core mounting is also used on some newer commercial engines to slim the nacelle, at the cost of higher environment temperatures for generators and other accessories.

## Airframe-Mounted Accessory Drives (Twin-Engine)

In a twin-engine fighter, each engine drives its own AMAD through a PTO shaft (Fig. 4(c)). The AMADs carry the generators, hydraulic pumps, fuel boost pumps and the starter connection, and they are linked to an APU or a jet fuel starter (JFS) for engine starting [1]. Advantages of this arrangement include:

- An engine can be changed without disturbing accessories, hydraulic lines or wiring, which shortens engine-change time.
- The engine is slimmer, which reduces frontal area and helps fit it into a low-observable airframe.
- Accessories sit in a cooler and better protected bay.
- Either AMAD can be decoupled from its engine and driven by the APU or ground air for ground maintenance of aircraft systems without running the engines [25].

The disadvantages are the PTO shaft itself, which must tolerate engine–airframe relative movement, and the split of design responsibility noted above [1].

## Single-Engine Fighters

A single-engine fighter typically uses two gearboxes (Fig. 4(d)). An engine gearbox carries the engine accessories (fuel pump and control, lubrication pumps, alternator for the engine control), while an airframe gearbox, driven through a PTO shaft, carries the aircraft accessories: generator(s), hydraulic pumps and the start system. The F-16's ADG is a public example [21]. Since one engine drives everything, the airframe gearbox and PTO shaft are single points of failure for electrical and hydraulic power. That drives redundancy elsewhere: emergency power units, ram-air turbines and batteries.

## Helicopters

In helicopters, accessories are typically driven from the main rotor gearbox, so they keep turning when an engine stops or during autorotation. Hydraulic pumps for the flight controls, generators, oil pumps and cooling fans are mounted on accessory gearboxes attached to the main gearbox, as in the front and side accessory gearboxes supplied for a new Airbus helicopter [41]. Engine accessory gearboxes remain on each turboshaft engine for engine-specific accessories.

## Turboprops and APUs

Turboprops carry accessories either on the reduction gearbox (driven by the power turbine) or on a core-mounted AGB. APUs carry a compact gearbox that drives the APU's own fuel and oil pumps and, depending on the aircraft, a generator, a load compressor or starter-generators. On the 787 the APU drives two 225 kVA starter-generators [7].

: Comparison of accessory-drive arrangements

| Arrangement | Typical use | Advantages | Disadvantages |
|:--|:--|:--|:--|
| Fan-case AGB | High-bypass turbofans | Cool, accessible; standard pads | Long drive, several bevel meshes; nacelle bulge |
| Core-mounted AGB | Low-bypass, turboshaft, turboprop | Short drive; compact installation | Hot, cramped; larger engine envelope |
| AMAD + PTO (twin) | Twin-engine fighters | Fast engine change; slim engine; ground maintenance mode | PTO shaft dynamics; split responsibility |
| Engine GB + airframe GB (single) | Single-engine fighters | Engine accessories stay with engine | Single point of failure for aircraft power |
| Main-gearbox accessory drives | Helicopters | Run in autorotation and engine-out | Adds to main gearbox complexity |
| LP-spool / dual-spool drive | Research, hybrid-electric | Lower core penalty; more power available | Wide speed range; new architecture |

# Case Studies from Public Sources

This section describes six installations whose general arrangement is public, to show how the arrangements of Section IV are applied. Details are limited to what manufacturers and operators have published.

## Boeing 787: The Gearbox as a Generator Drive

On the 787, each engine carries two 250 kVA VFSGs on its accessory gearbox, "half a megawatt in each engine," and the APU carries two 225 kVA starter-generators [7]. The generators start the engines electrically, one or both per engine, with both giving a quicker start [7]. Bleed air for the cabin was eliminated, so the accessory gearbox became the path for almost all of the aircraft's non-propulsive power. For the gearbox designer, this meant two very large generator pads per gearbox, a large reverse-torque requirement during electric starts, and fault-torque loads from 250 kVA machines. In return, the pneumatic starter and its ducting, and the constant-speed drives, disappeared from the engine.

## Airbus A380: Variable Frequency Without Starter-Generators

The A380 introduced VF generation to large civil transports, with four 150 kVA VF generators operating at 370–770 Hz and two 120 kVA constant-frequency APU generators [8]. The engines kept pneumatic starting, so the gearbox kept an air turbine starter pad alongside the generator pad. The A380 is therefore an intermediate step: the CSD was removed, but power flow through the gearbox stayed one-directional in flight.

## LEAP Family: Compact, High-Power Turbofan AGBs

Safran Transmission Systems' public data on the LEAP accessory drive trains give a rare quantitative view of a current turbofan AGB. The LEAP-1A drive train transmits 310 kW at 20 500 rpm with eight gear shafts, and the AGB case is certified for both casting and machining from solid aluminium [3]. The LEAP-1B drive train, for the 737 MAX, transmits 310–450 kW at 22 000 rpm, with nine gear shafts in the AGB (including two spiral bevel gears) and two spiral bevel gears in the TGB [2]. The difference between the two variants reflects the different nacelle installations and accessory loads of the A320neo and the 737 MAX.

## F/A-18: AMAD Per Engine with Shared APU

The F/A-18 uses one AMAD per engine, driven by a PTO shaft. Like the AMADs described in the SAE review [1], each carries the aircraft accessories (generator, hydraulic pump, fuel pump) and a starter connection, with the APU supplying start power. The AMAD for the A–D variants is still sustained decades after the type entered service; its manufacturer and a European licensee have supported it together since 2001 [17]. Its longevity shows how an airframe gearbox can outlive several generations of engines and accessories, provided its pads and power margins allow growth.

## F-16: Single Engine, Engine Gearbox Plus ADG

The F-16 carries an engine gearbox for engine accessories and an airframe-mounted ADG for the aircraft's generator and hydraulic pumps, driven by a PTO shaft. US Air Force material describes the ADG as a key component of the electric power system and central to almost every system on the aircraft [21]. That single-engine arrangement is backed by an emergency power unit, so the aircraft keeps essential electrical and hydraulic power if the main drive is lost.

## Helicopters: Accessory Gearboxes on the Main Gearbox

In helicopters, front and side accessory gearboxes are attached to the main gearbox, as in the kit of front and left- and right-hand accessory gearboxes delivered by Avio Aero for a new Airbus helicopter [41]. Driving the hydraulic pumps and generators from the rotor drive keeps flight-control hydraulics alive during autorotation, the principal safety argument for this arrangement.

## Lessons from the Case Studies

Four lessons emerge:

1. The accessory gearbox follows the aircraft's power architecture. When bleed air is removed, the gearbox carries more power and becomes a generator drive with reverse power flow.
2. Airframe-mounted gearboxes last longer than engines. Generous pad margins, standard interfaces and maintainable designs pay off over decades of service.
3. Single-engine aircraft put a premium on emergency power independent of the gearbox.
4. Public data show the scale: hundreds of kilowatts through a gearbox of a few tens of kilograms, at input speeds above 20 000 rpm.

# Gear Train Design

## Layout Topologies

An accessory gearbox is essentially a set of parallel shafts with spur gears, fed from a bevel input. Three layouts are common:

- **Simple chain (idler chain):** gears in a line, each driving the next, as in curved fan-case AGBs. Every gear can carry a pad, and all meshes share one mesh frequency (Fig. 5). The input mesh carries the total power, and power falls along the chain as accessories are tapped off.
- **Branched or star layout:** the input gear drives several gears around it directly (Fig. 5 shows a hybrid). Power paths are short and loads are distributed, but the case is wider.
- **Two-tier or compound layout:** compound gears give large speed differences, for example a slow hydraulic pad beside a fast generator pad, at the cost of more shafts and bearings.

![Illustrative AMAD gear train with an input speed of 16 000 rpm. Tooth numbers set pad speeds; hunting-tooth ratios avoid repeated tooth pairings.](fig/fig05_train){#fig:train .wide width=100%}

## Ratio Selection and Pad Speeds

Each accessory has an optimum speed, set by its own physics: generator speed and pole number fix frequency, hydraulic pump speed is limited by piston-shoe sliding speed and inlet cavitation, and the starter turbine is most efficient at high speed. The gear designer selects tooth numbers to reach those speeds within a few per cent, subject to four constraints:

1. **Hunting-tooth ratios.** The tooth numbers of meshing gears should share no common factor, so every tooth meets every tooth of its mate over time and wear is spread evenly. In Fig. 5, a 74-tooth fuel-pump gear would have given exactly 8 000 rpm, but 74 = 2 × 37 would make each input tooth meet only two fuel-gear teeth. A 75-tooth gear (7 893 rpm) avoids that.
2. **Centre distance and case envelope.** Large gears for slow pads take space; compound gears or a separate pad gearbox may be needed.
3. **Direction of rotation.** Each pad has a specified rotation direction, which may require an idler.
4. **Pitch-line velocity.** Speeds above about 25–30 m/s call for precision ground gears with tip relief; above 50 m/s, windage and oil-jet design become important.

## Tooth Geometry and Rating

Accessory gearboxes mostly use spur gears, because helical gears produce axial thrust that would need heavier bearings and cases. To compensate for noise and load sharing, designers use high-contact-ratio spur gears (contact ratio above 2), profile and lead modifications, and carburised and ground teeth. Manufacturers advertise carburised and ground gearing and, where specified, AGMA Class 14 accuracy for AMADs [31]. Rating follows ISO 6336 or ANSI/AGMA 2001, with AGMA 911 giving aerospace-specific design guidance [27], [28]. Two points differ from industrial practice:

- **Thin rims and webs.** Aerospace gears use thin rims and webs to save weight, so rim-thickness effects on bending stress (and the risk of rim cracks that propagate through the web) must be analysed.
- **Load spectra.** Duty cycles include starts, generator faults and short overloads; cumulative damage is assessed against the spectrum rather than a single rating.

## Micro-Geometry and Transmission Error

At high speed, the dynamic tooth load and the noise of a mesh are governed by transmission error: the small deviation of the driven gear from its ideal position as teeth enter and leave contact. Under load, teeth bend, and an unmodified involute enters mesh early, causing impact. Designers therefore apply:

- **Tip and root relief**, removing a few micrometres of material near the tip and root so that teeth pick up load gradually.
- **Lead crowning or end relief**, so that shaft and case deflections do not concentrate load at one end of the face.
- **High-contact-ratio profiles**, so that at least two tooth pairs always share load, reducing both stress and the amplitude of transmission error.

Because the modifications are optimal only at one load, accessory gearbox gears are usually optimised for the most frequent load and checked across the spectrum. Load distribution is checked with system-deflection models that include shaft bending, bearing clearances and case stiffness, since thin-walled light-alloy cases deflect measurably under load.

## Gear Web Design

The thin webs that make aerospace gears light also make them resonant. Diametral (nodal-diameter) modes of a gear web can be excited by the mesh force travelling around the rim, especially when the travelling-wave speed matches a forward or backward mode. Damping rings (split rings sprung into a groove in the rim), symmetric webs and web stiffening are standard measures. Rim thickness is kept above about 1.2 times tooth height where possible, so that a root crack propagates through the tooth rather than through the rim and web, which would release the whole rim.

## Dynamics and Resonance

Accessory gearboxes run over a wide speed range and contain many meshes, so they are rich in excitation. The main sources are:

- **Mesh frequencies** and their harmonics, from transmission error.
- **Shaft orders** from unbalance and misalignment.
- **Pump pressure ripple**, at the number of pistons times shaft speed.
- **Generator torque pulsations**, especially during electrical faults.

Each source must be checked against the natural frequencies of the gear webs, shafts and case in a Campbell diagram (Fig. 6). A gear-web mode inside the operating range will be crossed by the mesh order, and the gear must be designed to tolerate the crossing (through damping rings, web stiffening or tuning) or the mode must be moved out of range. Thin-webbed gears with diametral nodal-line modes are a classic source of fatigue failure in high-speed aerospace gearing.

![Campbell diagram for the input mesh of Fig. 5 (illustrative natural frequencies). The mesh order crosses a gear-web mode at 10 540 rpm, inside the operating range.](fig/fig06_campbell){#fig:campbell width=100%}

# Shafts, Splines, Couplings and Protection

## Splines and Quill Shafts

Accessories connect to pads through involute splines. Spline wear and fretting are among the most common accessory-drive problems, and are controlled by:

- Oil-lubricated (wet) splines where possible, or dry-film coatings.
- Crowned teeth to tolerate misalignment.
- Controlled pilot fits to centre the shaft so the spline carries torque only.

Many pads use a quill shaft, a slender intermediate shaft with splines at each end, which provides torsional compliance, tolerates misalignment and often contains the shear section.

## Shear Sections

A shear section, a deliberately weakened neck on the accessory drive shaft, breaks if the accessory seizes, protecting the gearbox and the other accessories. The neck must be strong enough for all normal torques, including starts, faults and fatigue loading, yet weak enough to break well below the torque that would damage the gear train. A typical rule sets the shear torque at two to four times the accessory's maximum steady torque (Example 9). Generators also carry a disconnect device that the crew can operate to separate a faulty generator from the gearbox before it seizes. Fuel pumps, whose loss would stop the engine, may be given drives stronger than the gear train.

## Clutches and Decouplers

The starter is connected through an overrunning (sprag or pawl-and-ratchet) clutch, which transmits torque during the start and overruns once the engine accelerates past the starter. The clutch must survive re-engagement at speed, for example during an in-flight restart. AMADs may also include a decoupler that separates the AMAD from the PTO shaft so the APU can drive the accessories on the ground; a recent patent describes a worm-driven decoupling adapter for this function [25].

## PTO and Radial Shafts

The radial shaft inside the engine and the PTO shaft between engine and AMAD are long, slender and fast. They must:

- Run safely relative to their bending critical speeds (Example 8, Fig. 7). Short shafts run subcritically; long ones need intermediate bearings or must pass through a critical speed with adequate damping.
- Accommodate relative movement between engine and airframe from thermal growth, mount deflection and manoeuvre loads, usually with flexible diaphragm or disc couplings and axial slip splines.
- Survive engine surge and torque reversals during starts.

Steel and titanium tubes of the same diameter have almost the same critical speed, because the stiffness-to-density ratio E/ρ is nearly equal for both metals. Carbon-fibre tubes, with much higher E/ρ, can roughly double the safe span.

![First bending critical speed of simply supported PTO tubes versus span. Steel and titanium curves nearly coincide because E/ρ is similar.](fig/fig07_pto){#fig:pto width=100%}

# Pads, Interfaces and Installation

## Mounting Pads

Each accessory mounts on a pad: a machined flange with a pilot bore, a bolt or stud pattern or a quick-attach-detach (QAD) V-band clamp, an internal spline, and seals and drains. Pad dimensions and spline sizes follow standard families defined in SAE aerospace standards, so that accessories from different suppliers fit the same gearbox. QAD adapters allow a heavy generator or pump to be changed in minutes without access to the bolts behind it.

## Overhung Moment

Heavy accessories cantilevered from a pad impose an overhung moment on the gearbox case:

$$M = W\, n_z\, \ell \tag{13}$$

where $W$ is the accessory weight, $n_z$ the load factor and $\ell$ the distance from the pad face to the accessory's centre of gravity. Pad standards limit the allowable overhung moment for each pad size, and the case must be checked for the combined moment of all accessories under manoeuvre and crash loads. Large generators may need a second support (a steady bracket to the engine or airframe), which must then accommodate thermal growth (Example 13).

## Drains, Vents and Interfaces

Each pad has a drain cavity between the gearbox seal and the accessory seal, so that leakage of oil, fuel or hydraulic fluid is carried overboard rather than mixing. The gearbox also interfaces with the oil tank and coolers, chip detectors and sensors, the engine or airframe mounts, the PTO or radial shaft, fire seals and the electrical harness. Many in-service problems arise at these interfaces rather than in the gears.

## Installation and Mounts

Engine-mounted gearboxes hang from the engine case on links that allow thermal growth; AMADs mount to the airframe structure through isolators or rigid mounts. The mount design sets the vibration environment of the accessories and the relative motion the PTO shaft must absorb. Mount loads include the reaction to the gearbox's own torque: the difference between input torque and the sum of pad torques reacts through the case and mounts, reversing during starts.

# Bearings and Seals

Accessory gearboxes use deep-groove and angular-contact ball bearings to locate shafts and cylindrical roller bearings to carry radial loads. Speeds are high but bearings are small, so DN values (bore in millimetres times speed in rpm) are moderate compared with main-shaft bearings (Fig. 8): typically 0.3–0.8 million, against about 2 million or more for engine main-shaft bearings. Vacuum-melted bearing steels such as AISI 52100 for moderate temperatures and M50 or carburising M50NiL for higher temperatures and speeds are standard, with silicon-nitride hybrid bearings increasingly used where speeds or electrical currents are a concern [32]. Bearing cages are usually machined steel or bronze, and lubrication is by oil jet or by oil mist from the meshes.

Shaft seals at accessory pads separate gearbox oil from the accessory, and from fuel or hydraulic fluid in the accessory. Lip seals are used at low speeds; carbon face seals at high speeds and temperatures. Seal leakage is a leading cause of unscheduled removals, and the drains between seals, which carry any leakage overboard, are an important inspection point.

![Bearing DN values for the gear train of Fig. 5, against typical grease and oil-jet limits; an engine main-shaft bearing is shown for scale.](fig/fig08_dn){#fig:dn width=100%}
