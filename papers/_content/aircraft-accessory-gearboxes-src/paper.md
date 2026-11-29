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

This paper follows the author's general review of gearboxes [4] and focuses on the accessory gearbox. Its aims are to:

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

Aircraft AC power was standardised at 115 V, 400 Hz, three-phase. A synchronous generator produces 400 Hz only at one speed (12 000 rpm for a four-pole machine, 24 000 rpm for a two-pole machine). Because the HP spool varies in speed, a hydromechanical constant-speed drive (CSD), a differential gear with a variable-displacement hydraulic pump and motor, was placed between the AGB pad and the generator. From the 1970s the CSD and generator were combined in one oil-cooled case, the integrated drive generator (IDG). The IDG dominated airliners for four decades; the Boeing 777 used two 120 kVA engine-driven units plus a 120 kVA APU generator [5]. The IDG is itself a complex differential gearbox, which explains why its reliability was a recurring concern for operators.

## Variable-Speed Constant-Frequency Systems

An alternative to the CSD is to let the generator turn at variable speed and convert its output electronically. Variable-speed constant-frequency (VSCF) systems using cycloconverters were developed in the 1960s and 1970s. A 1977 review reported systems rated from 20 to 150 kVA, with about 1.6 lb/kVA and 80 % efficiency for a 75 kVA unit [6]. A 1978 US Air Force-funded programme built a 150 kVA samarium–cobalt starter-generator driven at 12 000 to 21 000 rpm, whose cycloconverter also powered it as a motor for engine starting [7]. The arrangement anticipated the starter-generators of today.

## Fighter AMADs

From the 1970s, combat-aircraft engines were designed with few or no accessory pads, providing only a PTO shaft. The accessories moved to an airframe-mounted gearbox. A 1984 SAE paper described how this transferred gearbox design responsibility from engine makers to airframe and gearbox makers, causing costly development problems, and noted input and pad speeds of about 17 000 and 25 000 rpm [1]. AMADs serve the F-15, F/A-18, F-22, B-2 and newer fighters such as the KF-21 (formerly KF-X) [8]–[11]. In the F-16, an engine-driven PTO shaft drives an airframe-mounted accessory drive gearbox (ADG), which US Air Force material describes as central to the aircraft's electric power and almost every system [12].

## Variable Frequency and the More-Electric Aircraft

From the 1990s, power electronics improved enough that most loads could accept variable-frequency (VF) power directly, removing the CSD altogether. The Airbus A380 entered service with four 150 kVA VF generators at 370–770 Hz [13]. The Boeing 787 went further: it eliminated engine bleed air for the cabin and used two 250 kVA variable-frequency starter-generators (VFSGs) on each engine, plus two 225 kVA units on the APU, for a total of 1.45 MVA [13], [14]. Boeing expected the architecture to extract up to 35 % less power from the engines than a bleed-air system [14]. Fig. 3 shows how installed generation has grown, almost all of it delivered through the accessory gearbox.

![Installed electrical generation of four Boeing and Airbus transports. The B727 figure assumes three 40 kVA engine-driven units; others from [5], [13], [14].](fig/fig03_power){#fig:power width=100%}

## Recent Engines

Modern turbofans carry compact, highly loaded AGBs. Safran Transmission Systems lists the LEAP-1A accessory drive train at 310 kW and 20 500 rpm with eight gear shafts, and its AGB case is certified as either cast or machined from solid aluminium [3]. The LEAP-1B drive train transmits 310–450 kW at 22 000 rpm, with nine gear shafts in the AGB including two spiral bevel gears [2]. The business-jet Pearl 15 drive train transmits 115 kW at 22 362 rpm through 12 gear shafts and drives eight accessories [15]. The TP400 turboprop's AGB transmits 190 kW at 18 000 rpm in cast aluminium casings [16].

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
- Either AMAD can be decoupled from its engine and driven by the APU or ground air for ground maintenance of aircraft systems without running the engines [17].

The disadvantages are the PTO shaft itself, which must tolerate engine–airframe relative movement, and the split of design responsibility noted above [1].

## Single-Engine Fighters

A single-engine fighter typically uses two gearboxes (Fig. 4(d)). An engine gearbox carries the engine accessories (fuel pump and control, lubrication pumps, alternator for the engine control), while an airframe gearbox, driven through a PTO shaft, carries the aircraft accessories: generator(s), hydraulic pumps and the start system. The F-16's ADG is a public example [12]. Since one engine drives everything, the airframe gearbox and PTO shaft are single points of failure for electrical and hydraulic power. That drives redundancy elsewhere: emergency power units, ram-air turbines and batteries.

## Helicopters

In helicopters, accessories are typically driven from the main rotor gearbox, so they keep turning when an engine stops or during autorotation. Hydraulic pumps for the flight controls, generators, oil pumps and cooling fans are mounted on accessory gearboxes attached to the main gearbox, as in the front and side accessory gearboxes supplied for a new Airbus helicopter [18]. Engine accessory gearboxes remain on each turboshaft engine for engine-specific accessories.

## Turboprops and APUs

Turboprops carry accessories either on the reduction gearbox (driven by the power turbine) or on a core-mounted AGB. APUs carry a compact gearbox that drives the APU's own fuel and oil pumps and, depending on the aircraft, a generator, a load compressor or starter-generators. On the 787 the APU drives two 225 kVA starter-generators [14].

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

On the 787, each engine carries two 250 kVA VFSGs on its accessory gearbox, "half a megawatt in each engine," and the APU carries two 225 kVA starter-generators [14]. The generators start the engines electrically, one or both per engine, with both giving a quicker start [14]. Bleed air for the cabin was eliminated, so the accessory gearbox became the path for almost all of the aircraft's non-propulsive power. For the gearbox designer, this meant two very large generator pads per gearbox, a large reverse-torque requirement during electric starts, and fault-torque loads from 250 kVA machines. In return, the pneumatic starter and its ducting, and the constant-speed drives, disappeared from the engine.

## Airbus A380: Variable Frequency Without Starter-Generators

The A380 introduced VF generation to large civil transports, with four 150 kVA VF generators operating at 370–770 Hz and two 120 kVA constant-frequency APU generators [13]. The engines kept pneumatic starting, so the gearbox kept an air turbine starter pad alongside the generator pad. The A380 is therefore an intermediate step: the CSD was removed, but power flow through the gearbox stayed one-directional in flight.

## LEAP Family: Compact, High-Power Turbofan AGBs

Safran Transmission Systems' public data on the LEAP accessory drive trains give a rare quantitative view of a current turbofan AGB. The LEAP-1A drive train transmits 310 kW at 20 500 rpm with eight gear shafts, and the AGB case is certified for both casting and machining from solid aluminium [3]. The LEAP-1B drive train, for the 737 MAX, transmits 310–450 kW at 22 000 rpm, with nine gear shafts in the AGB (including two spiral bevel gears) and two spiral bevel gears in the TGB [2]. The difference between the two variants reflects the different nacelle installations and accessory loads of the A320neo and the 737 MAX.

## F/A-18: AMAD Per Engine with Shared APU

The F/A-18 uses one AMAD per engine, driven by a PTO shaft. Like the AMADs described in the SAE review [1], each carries the aircraft accessories (generator, hydraulic pump, fuel pump) and a starter connection, with the APU supplying start power. The AMAD for the A–D variants is still sustained decades after the type entered service; its manufacturer and a European licensee have supported it together since 2001 [9]. Its longevity shows how an airframe gearbox can outlive several generations of engines and accessories, provided its pads and power margins allow growth.

## F-16: Single Engine, Engine Gearbox Plus ADG

The F-16 carries an engine gearbox for engine accessories and an airframe-mounted ADG for the aircraft's generator and hydraulic pumps, driven by a PTO shaft. US Air Force material describes the ADG as a key component of the electric power system and central to almost every system on the aircraft [12]. That single-engine arrangement is backed by an emergency power unit, so the aircraft keeps essential electrical and hydraulic power if the main drive is lost.

## Helicopters: Accessory Gearboxes on the Main Gearbox

In helicopters, front and side accessory gearboxes are attached to the main gearbox, as in the kit of front and left- and right-hand accessory gearboxes delivered by Avio Aero for a new Airbus helicopter [18]. Driving the hydraulic pumps and generators from the rotor drive keeps flight-control hydraulics alive during autorotation, the principal safety argument for this arrangement.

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

Accessory gearboxes mostly use spur gears, because helical gears produce axial thrust that would need heavier bearings and cases. To compensate for noise and load sharing, designers use high-contact-ratio spur gears (contact ratio above 2), profile and lead modifications, and carburised and ground teeth. Manufacturers advertise carburised and ground gearing and, where specified, AGMA Class 14 accuracy for AMADs [19]. Rating follows ISO 6336 or ANSI/AGMA 2001, with AGMA 911 giving aerospace-specific design guidance [20], [21]. Two points differ from industrial practice:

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

The starter is connected through an overrunning (sprag or pawl-and-ratchet) clutch, which transmits torque during the start and overruns once the engine accelerates past the starter. The clutch must survive re-engagement at speed, for example during an in-flight restart. AMADs may also include a decoupler that separates the AMAD from the PTO shaft so the APU can drive the accessories on the ground; a recent patent describes a worm-driven decoupling adapter for this function [17].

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

$$M = W\, n_z\, \ell \tag{1}$$

where $W$ is the accessory weight, $n_z$ the load factor and $\ell$ the distance from the pad face to the accessory's centre of gravity. Pad standards limit the allowable overhung moment for each pad size, and the case must be checked for the combined moment of all accessories under manoeuvre and crash loads. Large generators may need a second support (a steady bracket to the engine or airframe), which must then accommodate thermal growth (Example 13).

## Drains, Vents and Interfaces

Each pad has a drain cavity between the gearbox seal and the accessory seal, so that leakage of oil, fuel or hydraulic fluid is carried overboard rather than mixing. The gearbox also interfaces with the oil tank and coolers, chip detectors and sensors, the engine or airframe mounts, the PTO or radial shaft, fire seals and the electrical harness. Many in-service problems arise at these interfaces rather than in the gears.

## Installation and Mounts

Engine-mounted gearboxes hang from the engine case on links that allow thermal growth; AMADs mount to the airframe structure through isolators or rigid mounts. The mount design sets the vibration environment of the accessories and the relative motion the PTO shaft must absorb. Mount loads include the reaction to the gearbox's own torque: the difference between input torque and the sum of pad torques reacts through the case and mounts, reversing during starts.

# Bearings and Seals

Accessory gearboxes use deep-groove and angular-contact ball bearings to locate shafts and cylindrical roller bearings to carry radial loads. Speeds are high but bearings are small, so DN values (bore in millimetres times speed in rpm) are moderate compared with main-shaft bearings (Fig. 8): typically 0.3–0.8 million, against about 2 million or more for engine main-shaft bearings. Vacuum-melted bearing steels such as AISI 52100 for moderate temperatures and M50 or carburising M50NiL for higher temperatures and speeds are standard, with silicon-nitride hybrid bearings increasingly used where speeds or electrical currents are a concern [22]. Bearing cages are usually machined steel or bronze, and lubrication is by oil jet or by oil mist from the meshes.

Shaft seals at accessory pads separate gearbox oil from the accessory, and from fuel or hydraulic fluid in the accessory. Lip seals are used at low speeds; carbon face seals at high speeds and temperatures. Seal leakage is a leading cause of unscheduled removals, and the drains between seals, which carry any leakage overboard, are an important inspection point.

![Bearing DN values for the gear train of Fig. 5, against typical grease and oil-jet limits; an engine main-shaft bearing is shown for scale.](fig/fig08_dn){#fig:dn width=100%}

# Lubrication and Thermal Management

## Own Oil or Shared Oil

An engine-mounted AGB normally shares the engine's oil system: the engine oil tank, pressure pump and scavenge pumps are often mounted on the AGB itself and serve both the engine bearings and the gearbox. An AMAD usually has its own self-contained oil system, with its own sump, pumps, filter and cooler (Fig. 9), so that it can be removed and run independently. Generators with integral cooling (IDGs, oil-cooled VFGs) have a further separate oil circuit or share the gearbox oil.

Gas-turbine lubricants are synthetic esters specified by MIL-PRF-23699 (standard 5 cSt oils) and MIL-PRF-7808 (lower-viscosity oils for cold-start military use) [23], [24]. Their low viscosity is good for cold starts and cooling but gives thin films at gear contacts, so tooth surface finish, scuffing resistance and micropitting resistance matter more than in industrial gearboxes.

![Typical self-contained AMAD oil system. Oil jets lubricate and cool the meshes and bearings; scavenge pumps return oil past chip detectors to the deaerating sump.](fig/fig09_oil){#fig:oil .wide width=100%}

## Jet Lubrication and Heat Rejection

Meshes and bearings are fed by oil jets. At high pitch-line velocities, jets are aimed into the mesh outlet (for cooling) or inlet (for lubrication) depending on speed and the designer's experience. Churning and windage losses rise steeply with speed, so the gearbox is designed to drain freely: baffles, shrouds and scavenge points keep gears from running through pools of oil. Total losses are typically 1–3 % of transmitted power and must be removed by a fuel–oil or air–oil cooler (Example 7). Since fuel is the heat sink for most engine and gearbox heat, the growth of electrical and hydraulic heat loads on modern fighters makes thermal management a system-level constraint (Section XXI).

## Attitude and Negative g

An aircraft gearbox must keep oil reaching its jets and keep its scavenge pumps primed in every attitude the aircraft can fly: climbs and dives, steep banks, inverted flight and negative g. Design measures include:

- Sumps with multiple scavenge pick-ups, or weighted, pivoting pick-ups.
- Deaerators and tank baffles that keep the pressure-pump inlet covered.
- Breathers that do not dump oil overboard when inverted.
- Restrictions in jets that keep some feed pressure during brief interruptions.

Attitude capability is demonstrated on tilting rigs that rotate the running gearbox in pitch and roll (Section XVII, Fig. 15).

## Loss of Lubrication

Even with good design, an oil system can fail through a leak, a pump failure or a blocked filter. Rotorcraft main gearboxes must show continued operation for a period after loss of oil, and similar capability is increasingly sought for critical engine and accessory gearboxes. Design features that help include residual oil reservoirs near critical meshes, high-hot-hardness gear steels, and surface treatments that resist scuffing when the film collapses.

# Housings and Materials

## Housings

Accessory gearbox housings are cast aluminium or magnesium alloys, chosen for low density and good castability. Magnesium is lighter but corrodes readily; it needs careful surface treatment, sealing and inspection, and corrosion of magnesium housings is a familiar overhaul finding. Aluminium is heavier but more corrosion-resistant. Housings must hold bearing bores in alignment under thermal and mechanical loads, carry the overhung moments of heavy accessories (a generator may weigh 30–50 kg on a single pad), and survive vibration and shock. Some cases are now machined from solid aluminium or made in two alternative processes: the LEAP-1A AGB case is certified both cast and machined from solid [3].

Additive manufacturing (AM) is entering accessory-gearbox production. In 2022 Safran Transmission Systems produced the rear case of the M88 accessory gearbox for the Rafale by AM, a part originally designed for lost-wax casting, to support the production ramp-up [25]. Leonardo Helicopters has described an AM helicopter gearbox housing designed to be crack-tolerant ("crack-proof") [26]. A patent describes a conformal AGB housing additively manufactured as part of a low-bypass engine's fan duct, with oil supply and scavenge lines built into it [27]. Worn housings are also being repaired by cold-spray metal deposition, as US naval aviation has done for gearbox housings [28].

## Gear, Shaft and Bearing Materials

Gears are carburised, vacuum-melted low-alloy steels such as AISI 9310 (AMS 6265) for moderate temperatures, or high-hot-hardness steels such as Pyrowear 53 and similar for higher temperatures and loss-of-lubrication tolerance. Shafts use the same steels or through-hardened grades. Table IV summarises typical materials.

: Typical materials and fluids in accessory gearboxes

| Element | Typical materials / specifications | Notes |
|:--|:--|:--|
| Gears, gear shafts | AISI 9310 (AMS 6265), Pyrowear 53, other carburising steels | Carburised and ground; shot-peened roots |
| Bearings | AISI 52100, M50, M50NiL; Si₃N₄ hybrid | Vacuum-melted; oil-jet lubricated |
| Housings | Cast Al (A357 type), cast Mg (ZE41, WE43 type), machined Al; AM Al alloys | Corrosion protection essential for Mg |
| Splines, quill shafts | Nitrided or carburised steels; dry-film or oil lubricated | Fretting and wear control |
| Seals | Carbon face seals; elastomer lip seals | Drains between seals |
| Lubricant | MIL-PRF-23699 (5 cSt ester), MIL-PRF-7808 | Low viscosity; high-temperature stability |

# Manufacturing, Quality and Inspection

## Gears

Accessory gearbox gears are made by a well-established route. Forged blanks of vacuum-melted steel are turned, the teeth hobbed or shaped, and the parts carburised, quenched and tempered. Distortion is controlled by press quenching or low-pressure vacuum carburising with gas quenching. The teeth, bores and bearing journals are then ground. Gear-tooth grinding by form or generating methods achieves the accuracy (AGMA Class 13–14 or ISO grade 4–5 [19]) that high pitch-line velocities demand, and the profile and lead modifications of Section VI are ground in. Shot peening of tooth roots and fillets introduces compressive residual stress that raises bending fatigue strength, and isotropic superfinishing of the flanks reduces roughness and improves resistance to micropitting and scuffing.

Grinding must not overheat the case. Grinding burn (local tempering or re-hardening) is a classic cause of tooth fatigue failures and is checked by nital etch or Barkhausen-noise inspection. Magnetic-particle inspection finds surface cracks, and case depth and core hardness are verified on coupons processed with each heat-treatment batch.

## Housings

Cast housings are checked by radiography or computed tomography for porosity and shrinkage, pressure-tested for oil-tightness, and machined on multi-axis centres with bearing bores line-bored for alignment. Surface protection (anodising or conversion coating, primer and paint, and sealing of magnesium) is critical for corrosion life. AM housings add powder control, build-orientation and support-removal steps, hot isostatic pressing to close porosity, and more extensive CT inspection [25], [26].

## Assembly

Assembly controls bearing fits and preloads, gear backlash and pattern (checked with marking compound or by measurement), and spline fits. Every gearbox then goes through the acceptance test of Section XVII-D. Cleanliness during assembly matters a great deal: debris left in a new gearbox shows up on the chip detectors in the first hours and can be mistaken for real wear, or worse, can start real damage.

## Fire, Containment and Survivability

An engine-mounted AGB sits in a designated fire zone, so it must contain its oil and remain intact for a specified time in a fire. Magnesium housings need particular care because the metal can burn. Gearbox cases must also contain the fragments of a failed gear or bearing, and their mounts must survive engine imbalance after a fan-blade loss. For combat aircraft, survivability adds the ability to run for some time after oil loss from battle damage, and separation or redundancy so that a single hit does not remove all secondary power.

# Starting Systems

The starter must accelerate the HP spool through light-off to the speed at which the engine is self-sustaining, against the compressor's aerodynamic drag, the friction of bearings and accessories, and the inertia of the spool. Fig. 10 sketches the torque balance. Common starters are:

- **Air turbine starter (ATS):** a small turbine fed by APU bleed air, ground air or cross-bleed from a running engine. High power density and a falling torque–speed characteristic.
- **Jet fuel starter (JFS):** a small gas turbine that drives the AMAD directly, used on several fighters for self-contained starting.
- **Electric starter or starter-generator:** a machine that motors the engine through the AGB and then becomes a generator. On the 787 the VFSGs start the engines electrically, which removed the need for an APU load compressor for starting [14].
- **Cartridge and hydraulic starters:** used on some military aircraft for rapid or self-contained starts.

For the gearbox, the start is the most severe torque event in the reverse direction. The starter gear, its clutch and the input bevels see their peak torque at start initiation and at clutch engagement, and the electric start-mode torque of a starter-generator must be accounted for in the gear rating.

![Illustrative torque at the starter pad during an engine start: starter capability versus engine resisting torque. The margin between them accelerates the spool.](fig/fig10_start){#fig:start width=100%}

# Electrical Generation Through the Gearbox

## Constant Frequency and Variable Frequency

Generator electrical frequency is set by speed and pole count:

$$f = \frac{p\, n}{120} \tag{2}$$

where $p$ is the number of poles and $n$ the speed in rpm. A two-pole machine gives 400 Hz at 24 000 rpm; a four-pole machine at 12 000 rpm. An IDG holds generator speed constant through its CSD whatever the engine speed; a VF generator is geared directly to the AGB and its frequency follows the HP spool (Fig. 11). Typical VF systems operate over about 360–800 Hz [13]. Over the engine's normal operating range, HP spool speed varies by a factor of about two, which is why the VF band spans a factor of about 2.2.

![Generator frequency versus HP spool speed for a directly geared VF generator and for an IDG.](fig/fig11_freq){#fig:freq width=100%}

## Effects on the Gearbox

Moving from IDG to VF generation simplifies the gearbox interface, since the CSD differential gearing disappears, but brings new loads:

- **Higher rated power at the pad.** The 787's VFSGs are rated at 250 kVA each, two per engine [14]. That is twice the A380's 150 kVA generators and more than twice the 777's 120 kVA IDGs [5], [13].
- **Start-mode torque.** Starter-generators impose motoring torque in the reverse direction.
- **Fault torques.** A short circuit on a large synchronous machine produces a torque pulse several times rated, which the gear train and shear sections must survive.
- **Higher speeds.** Generator power density rises with speed. Honeywell, for example, advertises a 250 kW generator weighing about 75 lb with 95 % efficiency at rated load and output up to 1 400 Hz [29].

## Generation Systems Compared

Table V compares the main generation systems from the point of view of the gearbox. The trend is clear: each step removes mechanical complexity from the generator drive and moves it into power electronics, while raising the power, speed and fault energy the gearbox pad must carry.

: Electrical generation systems and their effect on the accessory gearbox

| System | Era | Gearbox interface | Effects on gearbox |
|:--|:--|:--|:--|
| DC generator / starter-generator | 1930s–today (small aircraft, helicopters) | Direct pad drive | Low power; start torque through the pad |
| CSD + generator | 1950s–1970s | CSD on pad, generator on CSD | Heavy overhung mass; CSD differential gearing |
| IDG | 1970s–2010s | Single unit on pad | Large overhung moment; IDG disconnect; shared oil heat |
| VSCF (cycloconverter / DC link) | 1970s–1990s | Generator on pad, converter remote | Wide-speed generator; electronic start possible [7] |
| VFG | 1990s–today | Generator on pad | Higher speed; frequency follows HP spool; simpler drive |
| VFSG / starter-generator | 2000s–today | Generator on pad, motoring for start | Reverse torque, high power (250 kVA), fault torques [14] |
| HVDC / embedded machines | Research and future | Pad or directly on spool | Very high speed; may bypass the AGB [30], [31] |

## How a Constant-Speed Drive Works

A CSD keeps generator speed constant as its input speed varies by about two to one. It uses a planetary differential: one input of the differential is driven mechanically from the pad, and the other by a hydraulic unit consisting of a variable-displacement pump driving a fixed- or variable-displacement motor. With the ring and carrier as inputs and the output shaft driving the generator, the output speed is

$$n_{gen} = k_1\, n_{in} + k_2\, n_{trim} \tag{3}$$

where $n_{trim}$ is the hydraulic motor speed, positive or negative. At one input speed, the straight-through point, the hydraulic unit is stationary and all power flows mechanically. Below that point the hydraulic unit adds speed (overdrive); above it, it subtracts speed (underdrive) (Fig. 12). Because only the trim power passes through the hydraulic unit, CSDs reach overall efficiencies of 80–90 %. Their losses go into the IDG oil, which must be cooled. For the accessory gearbox, the CSD's significance is that it isolates the generator's large inertia from engine speed changes, but it also adds overhung mass and an oil-cooling load at the pad.

![Trim speed demanded from the hydraulic unit of an illustrative CSD that is straight-through at 6 600 rpm pad speed.](fig/fig18_csd){#fig:csd width=100%}

# Worked Calculations

The examples below use representative, illustrative values, not those of any particular aircraft.

## Example 1: AMAD Power Budget

Consider an AMAD on a twin-engine fighter carrying one generator, one hydraulic pump and a fuel boost pump.

- Generator: 60 kVA at power factor 0.85 and 90 % efficiency needs $60 \times 0.85 / 0.90 = 56.7$ kW of shaft power.
- Hydraulic pump: 60 US gal/min (3.79 L/s) at 20.7 MPa (3 000 psi) gives $20.7\times10^6 \times 3.79\times10^{-3} = 78.4$ kW hydraulic power; at 90 % overall efficiency it needs 87 kW.
- Fuel boost pump and other loads: about 10 kW.
- Total accessory power: about 154 kW. With a gearbox efficiency of 97 %, the input is 159 kW and the gearbox rejects about 5 kW of heat.

The PTO shaft and the engine take-off must carry this power plus transient margins (fault torque, start torque).

## Example 2: Gear Train and Pad Speeds

With an input of 16 000 rpm on a 37-tooth gear (Fig. 5), the pad speeds are $n_k = 16\,000 \times 37 / Z_k$ for gears meshing with the input:

- Starter, $Z = 29$: 20 414 rpm.
- Generator, $Z = 49$: 12 082 rpm.
- Fuel pump, $Z = 75$: 7 893 rpm.

The hydraulic gear ($Z = 99$) meshes with the generator gear, giving $12\,082 \times 49/99 = 5\,980$ rpm. All tooth pairs (37/29, 37/49, 37/75, 49/99) have no common factor, so they are hunting-tooth pairs. A 74-tooth fuel gear would have given exactly 8 000 rpm but would have shared the factor 37 with the input gear.

## Example 3: Pitch-Line Velocity and Mesh Frequency

If the input gear has a pitch diameter of 60 mm at 16 000 rpm, its pitch-line velocity is

$$v = \frac{\pi d n}{60} = \frac{\pi \times 0.060 \times 16\,000}{60} = 50.3\ \mathrm{m/s} \tag{4}$$

which is firmly in the high-speed regime. Because every mesh in the simple chain shares the same mesh frequency,

$$f_m = \frac{Z\, n}{60} = \frac{37 \times 16\,000}{60} = 9\,867\ \mathrm{Hz} \tag{5}$$

the vibration spectrum shows a single strong mesh line and its harmonics, with sidebands at the shaft speeds of whichever gear is damaged. This makes diagnosis harder than in a gearbox with distinct mesh frequencies, because the mesh line alone does not identify which mesh is faulty.

## Example 4: Generator Drive Tooth Stresses

The 60 kVA generator of Example 1 at 12 082 rpm requires a torque of $T = 9550 \times 56.7/12\,082 = 44.8$ N·m. Rounding up to 47.7 N·m for 60 kW, a pinion of pitch diameter 50 mm carries a tangential load $F_t = 47.7/0.025 = 1\,910$ N. With face width $b = 15$ mm, module $m = 2$ mm and a Lewis form factor $Y = 0.35$, the nominal bending stress is

$$\sigma_b = \frac{F_t}{b\, m\, Y} = \frac{1\,910}{15 \times 2 \times 0.35} = 182\ \mathrm{MPa} \tag{6}$$

For contact stress with gear ratio $u = 1.5$, elasticity factor $Z_E = 189.8\ \sqrt{\mathrm{MPa}}$ and zone factor $Z_H = 2.49$:

$$\begin{aligned}\sigma_H &= Z_E Z_H \sqrt{\frac{F_t}{b\, d_1}\cdot\frac{u+1}{u}}\\ &= 189.8 \times 2.49 \times \sqrt{2.55 \times 1.67} = 974\ \mathrm{MPa}\end{aligned} \tag{7}$$

Both values are nominal. Dynamic, load-distribution and life factors, and the generator's short-circuit torque (several times rated), must be applied under ISO 6336 or AGMA 2001 [20], [21]. Even so, they show the comfortable margins that carburised gears (allowable bending around 400–500 MPa and contact around 1 400–1 500 MPa) can provide at this size.

## Example 5: Bearing DN Values

A 30 mm bore bearing on the input shaft at 16 000 rpm has DN = 30 × 16 000 = 0.48 million. A 25 mm bearing on the starter shaft at 20 414 rpm has DN = 0.51 million (Fig. 8). These values exceed typical grease limits (about 0.35 million) but are well within the capability of oil-jet lubricated bearings in aerospace steels, which run at 1–2 million or more [22].

## Example 6: Hydraulic Pad Torque

The hydraulic pump of Example 1 needs 87 kW at 5 980 rpm:

$$T = \frac{9550 \times 87}{5\,980} = 139\ \mathrm{N\,m} \tag{8}$$

That is the largest steady pad torque in the gearbox, which is why hydraulic pads have the largest splines and the most robust shear sections.

## Example 7: Heat Rejection and Oil Flow

A modern turbofan AGB transmitting 400 kW (within the 310–450 kW range of the LEAP-1B drive train [2]) at 98 % efficiency rejects 8 kW. With oil density 880 kg/m³, specific heat 2 000 J/(kg·K) and a 20 K temperature rise:

$$Q = \frac{P_{loss}}{\rho\, c_p\, \Delta T} = \frac{8\,000}{880 \times 2\,000 \times 20} = 2.27\times10^{-4}\ \mathrm{m^3/s} \tag{9}$$

or about 13.6 L/min of oil through the gearbox. The generator's own losses (5 % of 250 kVA is 12.5 kW for a large starter-generator) usually go into a separate or shared oil circuit and can exceed the gear losses.

## Example 8: PTO Shaft Critical Speed

A steel PTO tube of 50 mm outside and 46 mm inside diameter, simply supported over span $L$, has its first bending critical speed at

$$\omega_c = \frac{\pi^2}{L^2}\sqrt{\frac{E I}{\rho A}} \tag{10}$$

With $E = 205$ GPa and $\rho = 7\,850$ kg/m³, $\omega_c$ corresponds to 5 680 rpm at $L = 1.2$ m, 12 780 rpm at 0.8 m and 22 720 rpm at 0.6 m (Fig. 7). For a shaft running at 16 000 rpm with a 25 % separation margin, the span must be below about 0.64 m. Otherwise the shaft must run supercritically with damped intermediate supports, or be made of carbon fibre. A 60 × 3 mm CFRP tube with $E = 130$ GPa and $\rho = 1\,600$ kg/m³ reaches 26 790 rpm at 0.8 m.

## Example 9: Shear Neck Sizing

For the 60 kW generator pad (47.7 N·m), a shear torque of three times rated, 143 N·m, is chosen. With an ultimate tensile strength of 1 100 MPa and ultimate shear strength taken as 0.6 of that, 660 MPa, a solid neck shears at

$$d = \left(\frac{16\, T}{\pi\, \tau_u}\right)^{1/3} = \left(\frac{16 \times 143}{\pi \times 660\times10^6}\right)^{1/3} = 10.3\ \mathrm{mm} \tag{11}$$

The neck must then be checked for fatigue under normal torque fluctuations and for the stress concentration of the neck radius. Shear-torque scatter of ±10–15 % from material and dimensional tolerances must also stay below the torque that would damage the gears.

## Example 10: Starter Torque

To accelerate an HP spool of polar moment of inertia 1.5 kg·m² (illustrative) from rest to 4 500 rpm (471 rad/s) in 30 s, the average inertial torque at the spool is

$$T_{acc} = \frac{J\,\Delta\omega}{\Delta t} = \frac{1.5 \times 471}{30} = 23.6\ \mathrm{N\,m} \tag{12}$$

Compressor drag and accessory loads typically need as much again or more, so the starter must deliver about 50–60 N·m at the spool. With a starter pad turning 2.5 times faster than the spool, about 20–24 N·m is needed at the pad, falling as the engine fires. The gear train must also carry the clutch-engagement impact torque, which can be several times the steady value if the starter engages while the spool is turning.

## Example 11: Generator Speed for a VF Band

A four-pole VF generator required to cover 360–800 Hz must turn at

$$n = \frac{120 f}{p} = 10\,800\ \text{to}\ 24\,000\ \mathrm{rpm} \tag{13}$$

a speed ratio of 2.22. If the HP spool's operating range is 45–100 % of maximum speed, the generator pad ratio is fixed by the top speed: 24 000 rpm at 100 %, giving 10 800 rpm at 45 %. Any lower operating speed, for example during descent at flight idle, drops the frequency below 360 Hz and must be handled by load management or a higher idle.

## Example 12: Efficiency of the Full Drive Chain

On a fan-case AGB the power passes through the IGB bevel mesh, the TGB bevel mesh and typically two to four spur meshes before reaching a pad. With bevel meshes at 98.5 % and spur meshes at 99.2 % (bearing and churning losses included), a path with two bevels and three spur meshes has

$$\eta = 0.985^2 \times 0.992^3 = 0.947 \tag{14}$$

At 400 kW, about 21 kW is lost along the chain, more than the gears alone suggest. This explains the interest in short drive paths, direct-drive generators and LP-spool generators (Section XXII).

## Example 13: Overhung Moment of a Generator

A 45 kg generator whose centre of gravity is 0.20 m from the pad face, under a design load factor of 9 g (manoeuvre plus vibration margin), applies

$$M = 45 \times 9.81 \times 9 \times 0.20 = 795\ \mathrm{N\,m} \tag{15}$$

to its pad. That is about seventeen times the generator's drive torque in Example 4, so the pad flange, bolts and case wall around the pad are often sized by overhung moment rather than by torque. A steady bracket that carries part of this moment must not over-constrain the generator against thermal growth.

## Example 14: Generator Short-Circuit Torque

During a three-phase short circuit, a synchronous generator's electromagnetic torque can briefly reach several times rated torque, typically 3–6 times depending on reactances. For the 47.7 N·m generator of Example 4, a factor of 5 gives about 240 N·m, well above the 143 N·m shear torque chosen in Example 9. This is the classic conflict in sizing shear necks: the fault torque lasts only milliseconds and is partly absorbed by the quill shaft's torsional compliance and the rotor's inertia, so the neck must be checked dynamically rather than against the peak torque.

A simple torsional model treats the generator rotor (inertia $J_g$) on the quill shaft (stiffness $k$). The quill's natural frequency is

$$f_n = \frac{1}{2\pi}\sqrt{\frac{k}{J_g}} \tag{16}$$

With $k = 5\,000$ N·m/rad and $J_g = 0.02$ kg·m², $f_n = 80$ Hz, a period of 12.5 ms. A fault torque pulse much shorter than this is attenuated at the shear neck; one longer than this is transmitted with possible dynamic overshoot up to twice the step value. Choosing quill stiffness is therefore as important as choosing the neck diameter.

## Example 15: Windage Loss of a Fast Gear

Windage loss of a gear rotating in an oil-air mist rises roughly with the cube of speed and the fifth power of diameter (Dudley-type correlation):

$$P_w \propto \rho_{mix}\, n^3\, d^5 \tag{17}$$

Doubling the speed of a gear multiplies its windage loss by about eight; increasing its diameter by 15 % doubles it. For the input gear of Example 3 (60 mm, 16 000 rpm), windage is small, but for a 150 mm starter-generator drive gear at 24 000 rpm it can reach several kilowatts unless the gear is shrouded and the cavity is kept free of oil. This is why high-speed generator drives are shrouded and scavenged aggressively.

## Example 16: Reliability of a Series of Accessories

If the gearbox itself has a failure rate of 20 per million hours and each of six accessories has 100 per million hours, the drive system (all must work) has

$$\lambda = 20 + 6 \times 100 = 620\ \text{per}\ 10^6\ \mathrm{h}, \qquad MTBF = 1\,613\ \mathrm{h} \tag{18}$$

The gearbox is rarely the limiting item: accessories dominate. But a gearbox failure takes out all accessories together, so its contribution to mission and safety risk far exceeds its share of the failure rate, which is why redundancy (two AMADs, emergency power units) is placed at aircraft level.

## Example 17: Power for an Endurance Test Rig

An open-loop endurance rig for the AMAD of Example 1 must supply the full input power (about 160 kW) and absorb it in pad loads (dynamometers or real accessories with loads). A closed-loop (back-to-back) rig for the PTO shaft and couplings circulates the same power and supplies only the losses: with two gearboxes and couplings at about 97 % each, the drive motor supplies about $160 \times (1 - 0.97^2) \approx 9.4$ kW. For long-duration tests of shafts, splines and couplings, the closed-loop rig cuts electrical energy use by over 90 %.

## Example 18: Rating All Meshes of the Gear Train

Table VI rates every mesh of the gear train of Fig. 5, using module 1.6 mm, face width 16 mm, a dynamic factor $K_v = 1.3$, the Lewis form factor for each pinion and the contact-stress relation of Example 4 with a contact-ratio factor of 0.9. The generator draws 60 kW and the hydraulic pump 87 kW, so the input–generator mesh carries both (147 kW). The starter mesh is rated for a 100 kW start transient.

: Nominal stresses in the meshes of the illustrative gear train (m = 1.6 mm, b = 16 mm)

| Mesh | Power, kW | Pinion torque, N·m | Tangential load, N | Pitch-line velocity, m/s | Bending stress, MPa | Contact stress, MPa |
|:--|--:|--:|--:|--:|--:|--:|
| Input–generator (carries generator + hydraulic) | 147 | 87.7 | 2 964 | 49.6 | 396 | 1 137 |
| Generator–hydraulic | 87 | 68.8 | 1 754 | 49.6 | 219 | 701 |
| Input–fuel pump | 10 | 6.0 | 202 | 49.6 | 27 | 273 |
| Input–starter (start transient) | 100 | 59.7 | 2 016 | 49.6 | 270 | 1 067 |

Three points follow from the table:

1. In a simple chain the pitch-line velocity is the same at every mesh (49.6 m/s), just as the mesh frequency is.
2. The first mesh carries the sum of all downstream loads, so it is the most heavily stressed. At 396 MPa bending stress, it would have too small a margin against fault torques, and its face width should increase to about 22 mm, or its module to 2 mm with fewer teeth.
3. The lightly loaded meshes (fuel pump) are sized by stiffness, web resonance and manufacturing practice rather than stress. They could be narrower, saving weight.

## Example 19: Torsional Modes of the Drive

A four-inertia torsional model of the AMAD drive, referred to input speed, contains:

- the engine side of the PTO shaft (large inertia);
- the PTO shaft (8 000 N·m/rad);
- the input gear and its shaft (0.0015 kg·m²);
- the generator rotor (0.02 kg·m²) on a 5 000 N·m/rad quill;
- the hydraulic pump (0.004 kg·m²) on a 3 000 N·m/rad quill.

Inertias and stiffnesses are referred to the input by the square of the speed ratio. The model gives three flexible modes at about 69 Hz (generator swinging on its quill), 135 Hz (hydraulic pump on its quill) and 439 Hz (input gear against the PTO shaft).

Fig. 13 places these against the main once- and twice-per-revolution excitations. Twice input speed crosses the third mode at about 13 200 rpm, and twice hydraulic-pump speed crosses the second at about 10 800 rpm, both within the operating range. Hydraulic pump torque ripple at twice shaft speed (from pump unbalance or swash-plate effects) is therefore worth measuring on the rig. The quill stiffnesses are the designer's main levers to move these modes.

![Torsional Campbell diagram for the illustrative AMAD drive: three flexible modes against once- and twice-per-revolution excitations. The 1x generator and 2x hydraulic lines nearly coincide because 37/49 ≈ 2 × 37/99.](fig/fig15_torsion){#fig:tors width=100%}

## Example 20: Oil Jets and Scavenge Capacity

A plain jet with a 1 mm orifice, discharge coefficient 0.7 and 350 kPa supply pressure has a velocity of

$$v_j = C_d \sqrt{\frac{2\,\Delta p}{\rho}} = 0.7 \sqrt{\frac{2 \times 350\,000}{880}} = 19.7\ \mathrm{m/s} \tag{19}$$

and a flow of $0.7 \times 0.785\times10^{-6} \times 28.2 = 1.55\times10^{-5}$ m³/s, or 0.93 L/min. The oil flow of 13.6 L/min in Example 7 therefore needs about 15 such jets distributed among the meshes and bearings. The jet velocity, about 20 m/s, is well below the 50 m/s pitch-line velocity of the gears, so jets aimed straight at the teeth are partly deflected by the windage of the gear. That is why jet angle, distance and impingement depth are chosen by test as much as by calculation.

Scavenge pumps must remove a froth of oil and air, typically two to four volumes of air per volume of oil at gearbox outlets. A scavenge capacity of 2.5 times the supply, about 34 L/min here, is a common starting point. It is split among several pick-ups so that at least one is submerged in any attitude.

## Example 21: Hydraulic Pump Ripple and Case Modes

The nine-piston hydraulic pump of Example 6 produces torque ripple at 897 Hz at maximum speed, and at 9 × the pump speed throughout the range: 600–900 Hz between about 67 % and 100 % speed. Any gear-web, quill or case mode in that band will be excited continuously. Combined with the mesh frequency near 10 kHz and the torsional modes below 500 Hz (Example 19), this shows why the Campbell diagram of an accessory gearbox must cover four decades of frequency, from tens of hertz to tens of kilohertz.

## Summary of Worked Results

Table VII collects the results of the worked examples. Read together, they describe the design space of a mid-sized fighter AMAD or a narrow-body AGB.

: Summary of worked results (illustrative values)

| Quantity | Value | Example |
|:--|:--|:--|
| AMAD input power (generator + hydraulic + fuel) | ≈160 kW; ≈5 kW heat | 1 |
| Pad speeds (starter / generator / fuel / hydraulic) | 20 414 / 12 082 / 7 893 / 5 980 rpm | 2 |
| Pitch-line velocity; mesh frequency | 50 m/s; 9 867 Hz | 3, 18 |
| Generator-drive bending / contact stress | 182 / 974 MPa (nominal) | 4 |
| Most loaded mesh (input–generator) | 396 MPa bending; widen face to ≈22 mm | 18 |
| Bearing DN | 0.27–0.51 million | 5 |
| Hydraulic pad torque | 139 N·m | 6 |
| AGB heat at 400 kW, 98 %; oil flow | 8 kW; 13.6 L/min | 7 |
| PTO span for subcritical steel tube | < 0.64 m | 8 |
| Generator shear neck | 10.3 mm at 143 N·m | 9 |
| Starter torque at pad | 20–24 N·m | 10 |
| VF generator speed for 360–800 Hz (4-pole) | 10 800–24 000 rpm | 11 |
| Full-chain efficiency (2 bevel + 3 spur) | 94.7 % | 12 |
| Generator overhung moment at 9 g | 795 N·m | 13 |
| Quill torsional frequency | 80 Hz | 14 |
| Drive MTBF with six accessories | ≈1 600 h | 16 |
| Closed-loop rig drive power | ≈9.4 kW for 160 kW circulated | 17 |
| Torsional modes | 69, 135, 439 Hz | 19 |
| Oil jets for 13.6 L/min; scavenge capacity | ≈15 jets; ≈34 L/min | 20 |
| Hydraulic ripple band | 600–900 Hz | 21 |

# Failure Modes and Health Monitoring

## Failure Modes

Table VIII lists the principal failure modes of accessory gearboxes, their usual causes and how they are detected. Four themes stand out from published experience:

- **Bearings and splines fail more often than gear teeth.** Spline fretting and wear at accessory pads, bearing spalling and bearing cage damage are routine overhaul findings.
- **Gear failures are usually dynamic or thermal.** Gear-web and rim fatigue from resonance, scuffing from oil starvation, and micropitting from thin films are the typical cases, rather than simple overload.
- **Housing problems are environmental.** Corrosion of magnesium cases, bearing-bore wear (spinning outer races) and cracks at mounting lugs dominate.
- **Leakage drives removals.** Seal leakage and oil loss, though rarely dangerous in itself, is a leading cause of unscheduled removal.

: Principal failure modes of accessory gearboxes

| Element | Failure mode | Typical causes | Detection |
|:--|:--|:--|:--|
| Gear teeth | Root bending fatigue; web/rim cracks | Resonance, thin rims, fault torques | Vibration (sidebands), chip detector, inspection |
| Gear flanks | Pitting, micropitting, scuffing | Thin oil films, poor finish, high slip, oil starvation | Debris monitoring, oil analysis, borescope |
| Bearings | Spalling, cage failure, skidding | Contamination, misalignment, light loads at high speed | Chip detector, debris sensor, envelope analysis, temperature |
| Splines, quill shafts | Fretting wear, tooth wear | Misalignment, dry running, torque reversal | Backlash checks, oil analysis, vibration |
| Shear sections | Unwanted shear or failure to shear | Fatigue at neck, wrong strength | Accessory loss indication; inspection |
| Seals | Leakage | Carbon wear, distortion, contamination | Drain-line monitoring, oil consumption |
| Housing | Corrosion, bore wear, cracks | Environment, spinning races, vibration | Inspection, NDT |
| Oil system | Pump failure, filter blockage, loss of oil | Debris, leaks | Pressure, ΔP, quantity, temperature |

## Monitoring Techniques

Accessory gearboxes use the following monitoring techniques:

- **Magnetic chip detectors** in scavenge lines collect ferrous debris. Electric chip detectors close a circuit when a bridge of debris forms, giving a cockpit or maintenance indication. Some detectors can burn off fine "fuzz" electrically to reduce false alarms.
- **Inline oil debris monitors** count and size ferrous and non-ferrous particles continuously. A rising count rate is the earliest reliable sign of a spalling bearing or gear (Fig. 14), and trend limits allow removal before secondary damage.
- **Oil analysis** (spectrometric metal content, ferrography) at fixed intervals identifies wear trends and the material, and hence the component, involved.
- **Vibration monitoring** using accelerometers on the case, with time-synchronous averaging, mesh-frequency sideband analysis and bearing envelope analysis, is standard on rotorcraft health and usage monitoring systems (HUMS) and increasingly on fixed-wing engines. The single shared mesh frequency of an idler chain (Example 3) makes it necessary to use sidebands at the shaft speeds of individual gears to locate a fault.
- **Temperature and pressure** trends of the oil system, and generator-reported parameters such as torque from electrical power, add operational context.

![Illustrative oil-debris trend for a bearing that begins to spall at 800 h: the cumulative count and its rate rise well before a removal limit is reached.](fig/fig12_debris){#fig:debris width=100%}

# Qualification and Testing

## Why Testing Dominates

An accessory gearbox cannot be validated by analysis alone. Its loads come from a dozen accessories and two directions of power flow, its lubrication depends on two-phase oil–air flow in complex cavities, and its dynamics involve many coupled modes. Qualification is therefore test-heavy. Civil engine gearboxes are certificated as part of the engine (e.g. under 14 CFR Part 33 or EASA CS-E) [32]. Military engines and airframe gearboxes are qualified against the engine specification (JSSG-2007 lineage) and the airframe specification, with environmental testing to MIL-STD-810 or, for civil equipment, RTCA DO-160 [33]–[35].

## Typical Test Programme

Table IX summarises a typical qualification programme. Several tests stand out:

- **Endurance:** hundreds to a few thousand hours of cyclic running on a test rig under a load spectrum representing the mission, with periodic inspection. The test proves the gears, bearings, splines and seals against fatigue and wear. Endurance rigs drive the gearbox with an electric motor or dynamometer at input and load each pad with dynamometers or the real accessories.
- **Attitude:** operation in pitch and roll attitudes and in simulated negative g to prove lubrication and scavenging (Fig. 15). The gearbox runs on a tilting rig while oil pressure, temperature, scavenge and breather flows are recorded.
- **Overspeed and overtorque:** short runs above maximum speed and torque, and torque-reversal tests representing starts and generator faults.
- **Loss of lubrication:** running after the oil supply is shut off, to establish the time to failure and the margin.
- **Shear-section verification:** controlled seizure of each pad to demonstrate that the shear neck fails and the rest of the gearbox survives.
- **Environmental tests:** temperature extremes, altitude (for breather and seal performance), vibration, shock, sand and dust, salt fog and fungus as appropriate.
- **Back-to-back tests** of shafts and couplings (for example PTO shafts and splines) can be done economically on closed-loop rigs in which power circulates and only losses are supplied.

![Illustrative pitch–roll envelope for attitude testing of an accessory gearbox (not taken from any specification).](fig/fig13_attitude){#fig:att width=100%}

: Typical qualification tests for an accessory gearbox (indicative)

| Test | Purpose | Typical conditions |
|:--|:--|:--|
| Endurance | Fatigue and wear of gears, bearings, splines, seals | Cyclic mission spectrum; hundreds to thousands of hours |
| Attitude | Lubrication and scavenge at all attitudes | Pitch/roll envelope; negative g; inverted duration |
| Overspeed / overtorque | Strength margins | Short runs above maximum speed and torque |
| Starts and torque reversal | Clutch and input train | Repeated starts; re-engagement; motoring |
| Generator fault torque | Transient strength | Short-circuit torque simulation |
| Shear-section proof | Accessory seizure protection | Locked-pad tests |
| Loss of lubrication | Survival time | Oil supply shut off at defined power |
| Thermal / altitude | Seals, breathers, oil cooling | Hot and cold soaks; altitude chamber |
| Vibration and shock | Structural integrity | Engine and airframe spectra; crash loads |
| Contamination | Filter and debris tolerance | Seeded debris; chip detector response |

## Test Rigs

Fig. 16 shows the architecture of a typical gearbox endurance and attitude rig. An electric motor with a variable-frequency drive turns the input through a torque meter and a representative PTO shaft. The gearbox is mounted on a table that can be tilted in pitch and roll. Each pad is loaded by a dynamometer, by the real accessory with a load bank or load valve, or by a motoring machine for start simulation. An oil console supplies, scavenges and cools the oil and carries debris sensors, and a data acquisition system records the channels listed in Section XVII-F.

Rig design involves many of the same problems as the gearbox: rig shafts and couplings have their own critical speeds and torsional modes, which must not coincide with the gearbox's, and the loading machines must follow the load spectrum's transients (starts, generator faults) without exciting rig resonances. Closed-loop arrangements save energy for long tests of shafts and couplings (Example 17), while open-loop rigs are needed to represent real accessory loads on complete gearboxes.

![Architecture of a gearbox endurance and attitude test rig.](fig/fig16_rig){#fig:rig .wide width=100%}

## Acceptance Testing After Manufacture and Overhaul

Every new or overhauled gearbox passes a shorter acceptance test before it returns to service. Table X lists typical elements. The acceptance test is also the baseline for condition monitoring: vibration and temperature signatures recorded at acceptance are the reference against which fleet data are trended.

: Typical acceptance test elements for an accessory gearbox

| Element | Check |
|:--|:--|
| Run-in | Stepped speed and load to bed in gears and bearings |
| Performance | Oil pressure, temperatures and heat rejection at rated conditions |
| Vibration | Overall and mesh-band levels within limits at each test speed |
| Leakage | No leakage at pads, seals, joints; drain flows within limits |
| Breather | Oil loss through breather within limit |
| Debris | Chip detectors and filters clean after run |
| Functional | Generator disconnect, starter clutch engagement and overrun, decoupler operation |
| Backlash and spline wear | Within overhaul limits |

## Data Processing

A long endurance test produces terabytes of vibration data and millions of process samples. A proven approach is to:

1. Keep raw high-rate vibration at intervals (for example a few seconds every few minutes, and continuously during transients).
2. Reduce each interval to features: overall levels, mesh-band amplitudes, sideband energies, envelope-spectrum bearing tones, kurtosis.
3. Store the features with the process data on a common time base.
4. Trend the features against operating hours alongside debris counts and oil temperatures.

Step changes or rising slopes then flag the start of damage, as in Fig. 14, and the stored raw data allow detailed diagnosis afterwards.

## Instrumentation and Data

A modern gearbox test rig records torque and speed at the input and each pad, oil inlet and outlet temperatures and pressures, scavenge flows, bearing temperatures, vibration from several triaxial accelerometers sampled at tens of kilohertz, and debris counts. Over a long endurance test this produces large volumes of data. Careful data handling (synchronised time bases, reduction to features and long-term trending) is as important as the mechanical test itself, because slow trends in vibration and debris often give the first warning of a problem.

# Military and Civil Requirements Compared

Civil and military accessory gearboxes share their physics but differ in requirements, as Table XI summarises. Civil gearboxes emphasise long life, low maintenance cost and certification under the engine type certificate [32]. Military gearboxes emphasise power density, manoeuvre and attitude capability, survivability and growth margin for new mission systems [33], [34].

: Typical differences between civil and military accessory gearbox requirements (indicative)

| Aspect | Civil transport | Military combat aircraft |
|:--|:--|:--|
| Location | Engine-mounted AGB | Often airframe-mounted AMAD/ADG with PTO shaft |
| Life and overhaul | Long time on wing; on-condition | Shorter, mission-driven; on-condition with fleet monitoring |
| Attitude and g | Normal flight envelope; limited negative g | Sustained high g, inverted flight, negative g |
| Power growth | Defined at launch; modest growth | Large growth from new sensors and cooling (e.g. PTMS) |
| Starting | APU air or electric (787) | JFS, APU, cross-bleed, cartridge; rapid starts |
| Certification / qualification | 14 CFR Part 33 / CS-E with the engine | JSSG-2007 lineage, airframe specification, MIL-STD-810 |
| Survivability | Containment, fire protection | Plus battle damage, oil-loss run-dry capability |
| Sustainment horizon | Decades, high volume | Decades, low volume; obsolescence of test stands |

# Maintenance and Sustainment

Accessory gearboxes are maintained on condition, with removal triggered by chip detector findings, debris trends, oil consumption, leaks or accessory problems, and overhauled at specialist facilities. Sustainment depends on specialised test stands, tooling and spares, often for decades after production has ended. Two public examples illustrate this:

- The F/A-18 A–D AMAD has been supported by its manufacturer and a European licensee for more than two decades, including test, repair and overhaul [9].
- In 2026 the US Air Force reported that the only test stand able to validate F-22 and B-2 AMADs had failed, its manufacturer no longer existed, and depot maintainers had to repair it themselves to clear a backlog [11].

Repair technologies such as cold-spray restoration of corroded or worn housings [28], and additive manufacturing of obsolete parts, are extending the life of fleets whose gearboxes cannot simply be replaced.

# Industry and Supply Chain

Accessory gearboxes are made by a small number of specialised suppliers, often in partnership with engine makers. Table XII lists some whose roles are public. Safran Transmission Systems supplies the CFM56 accessory gearbox and claims about 60 % of the market for commercial jets with more than 100 seats [36]. It also supplies the LEAP accessory drive trains, having delivered the 2 000th LEAP drive train in January 2019 [37]. Aero Gearbox International, a 50/50 company of Safran Transmission Systems and Rolls-Royce, supplies Rolls-Royce accessory gearboxes, including the Pearl 15's [15]. Avio Aero, a GE Aerospace company, produces LEAP inlet gearboxes and helicopter accessory gearboxes [18], [38]. Triumph supplies AMADs for the F/A-18 and the KF-21 [9], [10], and Honeywell supplies the F-35 PTMS [39].

: Selected accessory-drive suppliers and public programmes

| Supplier | Public programmes / roles |
|:--|:--|
| Safran Transmission Systems | CFM56, LEAP-1A/1B/1C accessory drive trains; TP400 AGB; M88 AGB (AM rear case) [2], [3], [16], [25] |
| Aero Gearbox International (Safran + Rolls-Royce) | Rolls-Royce engine AGBs, including Pearl 15 [15] |
| Avio Aero (GE Aerospace) | LEAP inlet gearboxes; helicopter accessory gearboxes [18], [38] |
| Triumph Geared Solutions | F/A-18 A–D AMAD; KF-21 AMAD [9], [10], [19] |
| Honeywell Aerospace | F-35 PTMS; high-speed generators [29], [39] |

Fig. 17 plots the public power and speed data of four AGBs. They span 115–450 kW at 18 000–22 400 rpm, roughly a factor of four in power within a narrow band of input speed.

![Transmitted power and input speed of four accessory gearbox drive trains from manufacturer data [2], [3], [15], [16].](fig/fig19_public){#fig:public width=100%}

Two features of the supply chain matter for the future. First, gear grinding, case-hardening and precision bearing capacity are shared with main gearboxes and helicopter transmissions, and can constrain production ramp-ups, which is why additive manufacturing was used to accelerate M88 case production [25]. Second, military AMADs are low-volume products with very long service lives, so their test stands and tooling must be maintained for decades. The F-22/B-2 test-stand episode shows the risk when they are not [11].

# Current Trends

## More Electric, More Power Through the Gearbox

The defining trend is the rise of electrical power extracted through the accessory gearbox. Installed generation has grown from about 120 kVA on the 727 to 360 kVA on the 777 and 1.45 MVA on the 787 (Fig. 3) [5], [14]. The 787 also replaced bleed air with electrically driven compressors for cabin pressurisation, and Boeing expected up to 35 % less engine power extraction overall [14]. For the gearbox, this means:

- **Larger generator pads.** 250 kVA VFSGs need stiff pads, large splines and strong cases.
- **Reverse power flow.** Electric engine starting through the gearbox loads it in reverse.
- **More heat.** Larger generators reject more heat into shared oil and fuel systems.
- **Simpler gear trains elsewhere.** Bleed-air starters and IDG differentials disappear.

## Fighters: Power and Thermal Management

In fighters, the limiting resource is increasingly cooling. The F-35's integrated power and thermal management system (PTMS) combines auxiliary power, emergency power, engine start, environmental control and thermal management. It has delivered about 30–32 kW of cooling [39], [40]. Honeywell announced a 40 kW upgrade in 2026, expected around 2029–2030 [40]. The programme office wants 62–80 kW for post-Block 4 capability [41], and Honeywell demonstrated a path to 80 kW in 2024 [42] (Fig. 18). More cooling needs more shaft or bleed power from the engine, so the accessory drive and its interface with power and thermal management become an aircraft-level design driver.

![F-35 power and thermal management cooling capacity: fielded, planned upgrade and demonstrated growth path, against the stated need [39]–[42].](fig/fig14_ptms){#fig:ptms width=100%}

## Compact, Highly Loaded Engine AGBs

New engines pack more power into smaller AGBs: LEAP accessory drive trains transmit up to 450 kW at 22 000 rpm [2], [3]. Torque density is raised through:

- High-contact-ratio and optimised-profile spur gears.
- Cleaner, high-hot-hardness steels with superfinished flanks.
- Integrated bearing races and gear shafts.
- Cases machined from solid or optimised castings.

## Additive Manufacturing and Repair

AM cases are now in service on the M88 [25], AM housings are being designed for crack tolerance [26], and conformal, integrated gearbox housings appear in patents [27]. AM allows integrated oil passages, lighter ribbed structures and faster supply of low-volume parts.

## Digital Monitoring

Oil debris monitoring, vibration analysis with machine-learning trend detection, and digital twins of gearbox health are moving from rotorcraft into fixed-wing engines and fighter AMADs, supported by the large datasets from qualification testing and fleet operation.

# Future Scope

## Taking Power from the Low-Pressure Spool

As electrical demand rises, extracting it all from the HP spool through one AGB becomes harder: the core's operability margin at low thrust suffers, and the AGB grows. Several approaches spread the load:

- **LP-spool generators**, either on a separate LP-driven gearbox or embedded on the LP shaft, for aircraft loads [30].
- **Speed-summing gearboxes** that combine HP and LP spool power to drive a generator or starter [31].
- **Embedded starter-generators** mounted directly on an engine shaft, removing the radial drive for that machine.

The GE–NASA HyTEC power-extraction demonstration ground-tested a hybrid-electric turbofan with an aim of extracting up to 20 % of engine power at altitude, two to four times the state of the art [30]. If such architectures mature, the single HP-driven AGB may become two smaller gearboxes or be partly replaced by electric machines on the spools.

## Electrified Accessories

Electrically driven fuel pumps, oil pumps and hydraulic pumps (or electro-hydrostatic actuators replacing central hydraulics) would leave the gearbox with fewer pads, possibly only starter-generators. The remaining gearbox would be a high-speed generator drive, perhaps with a single ratio, optimised for efficiency and electrical fault tolerance. Its design would resemble an EV reducer more than today's multi-pad AGB.

## Higher Speeds and Power Densities

Generator and power-electronics trends (silicon-carbide converters, higher DC voltages, oil-spray cooling) push generator speeds higher [29]. Gearboxes will need higher pitch-line velocities, better windage control, hybrid ceramic bearings, and attention to bearing currents from fast-switching converters.

## Integrated Power and Thermal Management

For fighters, the gearbox, generators, thermal management and engine will be designed as one system, sized together for mission power and cooling demands [39]–[42]. Adaptive-cycle engines with third-stream cooling may change where power is taken and how heat is rejected.

## Hydrogen, Sustainable Fuels and New Heat Sinks

Sustainable aviation fuels change little for the gearbox, although seal and material compatibility must be confirmed. Hydrogen-fuelled engines would change more. Fuel pumps become cryogenic pumps with very different drive requirements, and the cold fuel offers a powerful heat sink that could relieve today's thermal limits on generator and gearbox cooling. Gearbox oil systems would need heat-exchanger designs that avoid freezing the oil.

## Distributed and Electric Propulsion

On aircraft with distributed electric propulsion and on eVTOL vehicles, the classic accessory gearbox may disappear: electric motors drive the propulsors, and accessories are themselves electric. But gearing remains, in compact reduction gearboxes between high-speed motors and propellers or rotors. Many of the design aspects in this paper (high-speed spur and planetary gears, attitude-proof lubrication, condition monitoring and qualification testing) transfer directly to those drives.

## Health-Aware Operation

With reliable monitoring, the gearbox and its accessories could be operated according to their health. A generator with a degrading bearing might be loaded less, a gearbox showing early debris might have its oil temperature limits tightened, and maintenance could be scheduled when the trend demands rather than at fixed intervals. Making such decisions certifiable requires monitoring algorithms whose false-alarm and missed-detection rates are demonstrated, which in turn needs the long, well-instrumented test and fleet datasets discussed in Section XVII.

## Materials, Manufacturing and Design Methods

The main directions are:

- High-hot-hardness gear steels and coatings for loss-of-lubrication tolerance.
- AM housings and integrated oil systems.
- Polymer-composite gears for lightly loaded drives.
- Fully coupled design models: gear dynamics with case and shaft flexibility, two-phase oil flow, thermal behaviour, and electrical fault loads.

Validated digital twins could in time reduce the qualification test burden, though attitude, endurance and loss-of-lubrication tests will remain the final authority.

: Indicative roadmap for accessory gearboxes

| Horizon | Expected developments |
|:--|:--|
| Now–2030 | VF starter-generators standard on new transports; AM cases in production; inline debris monitoring and trend analytics; fighter PTMS upgrades to ~40 kW |
| 2030–2040 | LP-spool and dual-spool power extraction on new engines; electrified fuel, oil and hydraulic pumps reduce pad count; higher-speed generators with SiC converters; fighter cooling 60–80 kW |
| Beyond 2040 | Hybrid-electric engines with embedded machines; AGB reduced to a high-speed generator drive or split across spools; certified digital twins reduce test burden |

# Open Research Problems

The literature and service experience point to several problems that remain open or only partly solved:

1. **Predicting oil–air flow in gearbox cavities.** Windage, churning, jet impingement and scavenge behaviour at high speed and varying attitude are still largely tuned by test. Validated computational fluid dynamics of two-phase flow in realistic cavities, fast enough for design iteration, would reduce development risk and losses.
2. **Loss-of-lubrication behaviour.** Time to failure after oil loss depends on gear and bearing materials, surface finish, residual oil and heat paths. Predictive models, rather than empirical tests alone, are needed, especially as requirements for run-dry capability spread.
3. **Dynamic behaviour of thin, light gears.** Web and rim modes, travelling-wave resonance and their interaction with case and shaft flexibility remain a source of fatigue failures. Coupled gear–shaft–case dynamic models validated against rig measurements are needed.
4. **Spline wear and fretting.** Spline life under misalignment, vibration and marginal lubrication is hard to predict, and spline wear is a leading cause of accessory removals. Better wear models and coatings would pay off directly in availability.
5. **Fault torque and protection design.** Generator short-circuit and seizure transients, quill compliance and shear-neck dynamics must be designed together; current practice relies heavily on margins.
6. **Diagnostics in simple-chain gearboxes.** Because all meshes share one mesh frequency, locating a fault needs sideband and synchronous-averaging methods for each shaft. Robust automatic diagnosis with low false-alarm rates remains a research topic.
7. **Electrical effects on mechanical parts.** Fast-switching converters on high-speed generators induce bearing currents and electrical erosion in bearings and gears. Insulation, conductive lubricants and hybrid bearings need validation in aerospace conditions.
8. **Additive-manufactured housings.** Fatigue, damage tolerance and inspection of AM light-alloy cases need a body of data and accepted methods before they become routine [25], [26].
9. **Power extraction architecture.** The best split of power extraction between HP and LP spools, electric machines and gearboxes over a whole mission is a system optimisation problem that spans engine, airframe and electrical system [30], [31].

# Design and Development Process

An accessory gearbox is developed within the engine or aircraft programme, so its requirements are derived rather than given. Fig. 19 shows the usual V-shaped process. The left side flows down:

- aircraft and engine power and thermal requirements;
- the gearbox specification (pads, speeds, directions, load spectra, attitude and environmental envelope, interfaces, weight and reliability targets);
- the architecture and gear-train layout;
- the detail design of gears, bearings, shafts, oil system and case.

The right side verifies each level, from component tests (gear, bearing and spline rigs) through subsystem tests (oil system, PTO shaft, back-to-back shaft rigs) and gearbox qualification to engine and flight test.

Three practical lessons recur in the literature and in service experience:

1. **Freeze the pad requirements early, with margin.** Accessory power grows through a programme's life (the PTMS growth in Fig. 18 is a current example). A gearbox with no pad margin forces a costly redesign later.
2. **Design for the load spectrum, not the rating.** Starts, generator faults, accessory seizures and torque reversals cause more problems than steady rated power.
3. **Test early and on rigs.** Oil-system behaviour at attitude, resonance of thin gears, and spline wear are hard to predict, and finding them on an engine or aircraft is far more expensive than on a rig. The 1984 SAE review of AMAD design attributed many development problems to underestimating exactly these issues [1].

![Development V for an accessory gearbox: requirements flow down on the left, verification flows up on the right.](fig/fig17_vee){#fig:vee .wide width=100%}

# Design Checklist

Table XIV gathers the design aspects discussed above into a checklist for a new accessory gearbox.

: Design checklist for an accessory gearbox

| Area | Questions to answer |
|:--|:--|
| Requirements | Power, speed, direction and torque spectrum of every pad, including starts, faults and seizure? Attitude, g and altitude envelope? |
| Arrangement | Engine- or airframe-mounted? PTO shaft span and couplings? Access for maintenance and engine change? |
| Gear train | Hunting-tooth ratios? Pitch-line velocities? Contact ratio and modifications? Rim and web thickness? |
| Dynamics | Campbell diagram of all excitations versus gear, shaft and case modes? Torsional response to faults? |
| Protection | Shear torques of each pad versus gear capacity? Generator disconnect? Clutch re-engagement? |
| Bearings and seals | DN and life under spectrum? Seal type and drains? |
| Lubrication | Jet layout, scavenge in all attitudes, deaeration, breather, loss-of-lubrication behaviour? |
| Thermal | Heat rejection versus cooler and fuel sink capacity across the mission? |
| Materials | Gear and bearing steels, housing alloy and corrosion protection? |
| Monitoring | Chip detectors, debris sensors, vibration and temperature sensing, data handling? |
| Qualification | Endurance, attitude, overspeed, overtorque, loss-of-lubrication and environmental tests planned and rigs available? |
| Sustainment | Test stands, tooling and spares for the life of the fleet? |

# Conclusions

1. The accessory gearbox is the mechanical heart of an aircraft's secondary power system. It takes a few hundred kilowatts from the HP spool and drives the accessories that keep the engine running and supply the aircraft's electrical and hydraulic power, and it reverses its role to start the engine.
2. Arrangements have evolved from piston-engine accessory sections to tower-shaft-driven engine gearboxes, fan-case AGBs on turbofans, and airframe-mounted accessory drives with PTO shafts on fighters. Each arrangement trades accessibility, engine envelope, drive length and single-point-failure risk differently.
3. The main design aspects are interdependent: hunting-tooth ratios and pad speeds; thin-rim, high-speed spur gears rated for a load spectrum; resonance avoidance; shafts, quills, shear sections and clutches; bearings and seals; and lubrication that must work in every attitude. Worked examples show typical pitch-line velocities near 50 m/s, mesh frequencies near 10 kHz, DN around 0.5 million, PTO spans limited to about 0.64 m for subcritical steel tubes, and full-chain efficiencies near 95 %.
4. Qualification relies heavily on testing (endurance, attitude, overspeed and overtorque, loss of lubrication and environmental tests), and sustainment depends on test stands and skills that must outlive production.
5. Electrification is reshaping the accessory gearbox. Installed generation grew more than tenfold from the 727 to the 787, fighter cooling needs are rising toward 80 kW, and hybrid-electric engines aim to extract up to 20 % of their power. Future gearboxes are likely to be fewer-padded, faster, generator-dominated and possibly split across spools, while remaining safety-critical mechanical systems that must be designed and tested with care.

# Appendix: Nomenclature {.unnumbered}

: Symbols used in the equations and worked examples

| Symbol | Meaning | Unit |
|:--|:--|:--|
| $A$ | Cross-sectional area of shaft tube | m² |
| $b$ | Gear face width | mm |
| $C_d$ | Discharge coefficient of oil jet | – |
| $c_p$ | Specific heat of oil | J/(kg·K) |
| $d$, $d_1$ | Pitch diameter; pinion pitch diameter | mm |
| $D$, $d$ (shaft) | Outside and inside diameter of tube | m |
| DN | Bearing bore × speed | mm·rpm |
| $E$ | Young's modulus | Pa |
| $f$ | Electrical frequency | Hz |
| $f_m$ | Gear mesh frequency | Hz |
| $f_n$ | Torsional natural frequency | Hz |
| $F_t$ | Tangential tooth load | N |
| $I$ | Second moment of area | m⁴ |
| $J$, $J_g$ | Polar moment of inertia; generator rotor inertia | kg·m² |
| $k$ | Torsional stiffness | N·m/rad |
| $K_v$ | Dynamic factor | – |
| $k_1$, $k_2$ | CSD differential speed coefficients | – |
| $L$, $\ell$ | Shaft span; distance to accessory centre of gravity | m |
| $M$ | Overhung moment | N·m |
| $m$ | Gear module | mm |
| $n$ | Rotational speed | rpm |
| $n_z$ | Load factor | – |
| $P$, $P_{loss}$, $P_w$ | Power; power loss; windage loss | W |
| $p$ | Number of generator poles | – |
| $\Delta p$ | Oil supply pressure | Pa |
| $Q$ | Oil volume flow | m³/s |
| $T$ | Torque | N·m |
| $u$ | Gear ratio (wheel/pinion teeth) | – |
| $v$, $v_j$ | Pitch-line velocity; oil jet velocity | m/s |
| $W$ | Accessory weight | N |
| $Y$ | Lewis form factor | – |
| $Z$ | Number of teeth | – |
| $Z_E$, $Z_H$ | Elasticity and zone factors | $\sqrt{\mathrm{MPa}}$, – |
| $\Delta T$ | Oil temperature rise | K |
| $\eta$ | Efficiency | – |
| $\lambda$ | Failure rate | per 10⁶ h |
| $\rho$, $\rho_{mix}$ | Density; oil–air mixture density | kg/m³ |
| $\sigma_b$, $\sigma_H$ | Bending and contact stress | MPa |
| $\tau_u$ | Ultimate shear strength | Pa |
| $\omega$, $\omega_c$ | Angular speed; critical speed | rad/s |

# Acknowledgement {.unnumbered}

The author acknowledges the use of Claude (Anthropic), a large language model, for assistance with literature search, drafting, worked-example checking and figure preparation. The author reviewed the content and is responsible for any errors. All information is from public sources.


# References {.unnumbered}

::: {.refs}
[1] V. Cunningham, "Airplane mounted accessory gearbox design," SAE Technical Paper 841605, 1984, doi: 10.4271/841605.

[2] Safran Transmission Systems, "LEAP-1B power transmission system," product page. [Online]. Available: https://www.safran-group.com/products-services/leap-1b-power-transmission-system-lighter-and-more-powerful-previous-generation

[3] Safran Transmission Systems, "Transmission de puissance du moteur LEAP-1A," product page. [Online]. Available: https://www.safran-group.com/fr/produits-services/transmission-puissance-leap-1a-nouvelle-generation-moteurs-cfm-international

[4] K. Vijay Anand, "Gearboxes: historical need, applications across industries, current trends and future scope," Technical Paper Series, Nov. 2026. [Online]. Available: https://haivijayanand.github.io/papers/gearboxes-history-applications-future.html

[5] IEEE Electrification Magazine, vol. 2, no. 4, Dec. 2014, p. 4, doi: 10.1109/MELE.2014.2365621.

[6] E. Canfield and J. Summerford, "Variable speed constant frequency (VSCF) aircraft electrical power," SAE Technical Paper 771002, 1977, doi: 10.4271/771002.

[7] General Electric Co., "150 KVA samarium cobalt VSCF starter/generator electrical system," Final Tech. Rep. AFAPL-TR-78-104, Dec. 1978.

[8] "AlliedSignal Aerospace ... awarded contract for repair and overhaul of Airframe Mounted Accessory Drives applicable to the F-15 aircraft," Aviation Week contract notice, Feb. 10, 1995.

[9] "Triumph and RUAG extend F/A-18 AMAD agreement," Naval Technology, Jul. 2022. [Online]. Available: https://www.naval-technology.com/news/triumph-ruag-fa18-amad-agreement/

[10] R. Maass, "KAI picks Triumph Group for KF-X airframe component," UPI / Space Daily, Mar. 3, 2017.

[11] "USAF maintainers restore vital F-22, B-2 AMAD testing capability," The Aviationist, Sep. 22, 2026. [Online]. Available: https://theaviationist.com/2026/09/22/vital-f-22-b-2-amad-testing-capability/

[12] U.S. Air Force, "Ready to fight, day or night," photo release (F-16CM accessory drive gearbox), Shaw AFB, Aug. 2016; and Air Forces Central photo release, Mar. 2018.

[13] IEEE Electrification Magazine, vol. 2, no. 2, Jun. 2014, pp. 54 ff. (A380 and B787 electrical power generation).

[14] "787 special: electric dream," Flight International. [Online]. Available: https://www.flightglobal.com/787-special-electric-dream/69721.article

[15] Safran Transmission Systems, "Pearl 15 power transmission system," product page. [Online]. Available: https://www.safran-group.com/products-services/specially-designed-pearl-15-engine-latest-generation-power-transmission-system-business-aviation

[16] Safran Transmission Systems, "TP400 power transmission system for the A400M," product page. [Online]. Available: https://www.safran-group.com/products-services/tp400-power-transmission-system-a400m

[17] T. T. Harder, Y. Zhang and M. J. Robuck, "Accessory gearbox engine decoupling mechanism," U.S. Patent 12 270 440 B1, Apr. 8, 2025.

[18] "At the heli-core: Avio Aero delivers first transmission kit to Airbus Helicopters," GE Aerospace blog. [Online]. Available: https://blog.geaerospace.com/product/at-the-heli-core-avio-aero-delivers-first-transmission-kit-to-airbus-helicopters/

[19] Triumph Geared Solutions, "Airframe mounted gearboxes (AMAD)," product description. [Online]. Available: https://www.etesters.com/product/E3D905E7-C72F-45B1-A6F3-7555DA76931F/airframe-mounted-gearboxes-amad/

[20] Design Guidelines for Aerospace Gearing, AGMA 911-A94, American Gear Manufacturers Association, 1994.

[21] Calculation of Load Capacity of Spur and Helical Gears, ISO 6336 (Parts 1–6), 2019; and ANSI/AGMA 2001-D04.

[22] E. V. Zaretsky, "Rolling bearing steels — a technical and historical perspective," Materials Science and Technology, vol. 28, no. 1, pp. 58–69, 2012.

[23] Lubricating Oil, Aircraft Turbine Engine, Synthetic Base, MIL-PRF-23699.

[24] Lubricating Oil, Aircraft Turbine Engine, Synthetic Base, MIL-PRF-7808.

[25] Safran, "Additive manufacturing facilitates M88 ramp-up," Safran Magazine, Jul. 2022. [Online]. Available: https://one.safran-group.com/13/en/section-section-62b9c3af56738/la-fabrication-additive-facilite-le-ramp-up-du-m88

[26] P. Pisani et al., "Additive manufactured crack-proof gearbox housing," in Proc. Vertical Flight Society 81st Annual Forum, Virginia Beach, VA, USA, May 2025, doi: 10.4050/F-0081-2025-0255.

[27] "Conformal accessory gearbox for low bypass gas turbine engine," U.S. Patent 11 719 164.

[28] DSIAC, "Cold spray repairs save time and money" (naval aviation gearbox housing repair). [Online]. Available: https://dsiac.dtic.mil/tag/aircraft-mounted-accessory-drive-amad

[29] Honeywell Aerospace, "250 kW generator," product page. [Online]. Available: https://aerospace.honeywell.com/us/en/products-and-services/products/power-and-propulsion/electric-power/250kw-generator

[30] C. J. Miller, M. R. Millhaem and J. J. Sachs-Wetstone, "Overview of a ground test of a hybrid electric turbofan engine," Turbine Engine Technologies Symposium, 2026, NASA NTRS 20260006269.

[31] "High to low pressure spool summing gearbox for accessory power extraction and electric start," U.S. Patent 7 882 691.

[32] Airworthiness Standards: Aircraft Engines, 14 CFR Part 33, U.S. Federal Aviation Administration; and Certification Specifications for Engines, CS-E, EASA.

[33] Engines, Aircraft, Turbine, Joint Service Specification Guide JSSG-2007, U.S. Department of Defense.

[34] Environmental Engineering Considerations and Laboratory Tests, MIL-STD-810H, U.S. Department of Defense, 2019.

[35] Environmental Conditions and Test Procedures for Airborne Equipment, RTCA DO-160G, 2010.

[36] Safran Transmission Systems, "CFM56 power transmission system, synonymous with reliability and performance," product page. [Online]. Available: https://www.safran-group.com/products-services/cfm56-power-transmission-system-synonymous-reliability-and-performance

[37] Safran, "Safran Transmission Systems livre la 2 000ème transmission de puissance LEAP," press release, Jan. 22, 2019.

[38] Avio Aero, "LEAP transmissions in Pomigliano," news article. [Online]. Available: https://www.avioaero.com/news/articles/leap-transmissions-in-pomigliano

[39] A. Kadidal, "Honeywell prepares to deploy F-35 power-thermal upgrade," Janes, 2024.

[40] "Honeywell launches F-35 cooling upgrade to increase capacity by 25%," Military & Aerospace Electronics, Sep. 2026; and "Honeywell gives F-35 fighters a cooling boost," The Defense Post, Sep. 24, 2026.

[41] "The low-risk way to give the F-35 more cooling for advanced avionics without starting over," Breaking Defense (sponsored), Oct. 2025.

[42] Honeywell, "Honeywell cooling technology will enable next generation of F-35," press release, Mar. 12, 2024.
:::
