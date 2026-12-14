---
title: "Gearboxes: Historical Need, Applications Across Industries, Current Trends and Future Scope"
author: "K Vijay Anand"
date: "November 2026"
abstract: |
  The gearbox is one of the oldest and most persistent machine elements. It exists because the machines that make power rarely want to turn at the speed of the machines that use it: a wind rotor turns at about ten revolutions per minute while its generator wants one to two thousand, and a turbofan's turbine wants several times the speed of its fan. This paper follows that one need, matching speed and torque, from the bronze gear trains of the Antikythera mechanism, through mill gearing, clockwork and the Industrial Revolution, to the scientific basis of modern gearing (involute geometry, the Lewis bending equation, ISO 6336). It surveys how gearboxes serve automotive, rail, marine, aerospace, wind, heavy-industry, process, robotic and consumer applications, with worked calculations for ratio, efficiency, heat rejection, self-locking, strain-wave and cycloidal ratios, electric-vehicle reducers and tooth-mesh vibration. Current trends are reviewed with sourced figures: two-speed electric drive units, motors above 27 000 rpm, wind gearboxes at 300 N·m/kg torque density, aero-engine power gearboxes tested at 64 MW, and the demand for precision reducers in humanoid robots. The paper closes with the future scope of gearing, including high-speed e-drives, medium-speed wind drivetrains, geared and open-fan aero engines, magnetic and additively manufactured gears, and data-driven condition monitoring. It argues that electrification is changing the gearbox rather than removing it.
keywords: "gearbox, transmission, gear history, planetary gear, strain-wave gearing, cycloidal drive, wind turbine drivetrain, geared turbofan, electric vehicle reducer, torque density, condition monitoring"
---

# Introduction

Almost every rotating machine is a pair of machines: one that produces power and one that consumes it. The pair is rarely matched in speed. Electric motors, steam and gas turbines and internal-combustion engines produce power most efficiently and most compactly at high speed. Wheels, propellers, rotors, mill drums, conveyor pulleys, extruder screws and robot joints need low speed and high torque. The gearbox is the device that reconciles the two. It trades speed for torque (or the reverse) with a loss of typically one to two per cent per stage.

Because the need is so fundamental, the gearbox appears at every scale. It ranges from wristwatch trains transmitting microwatts to the power gearbox of the Rolls-Royce UltraFan demonstrator, which has transmitted 87 000 hp (64 MW) on test [12]. The global industrial gearbox market alone was estimated at about USD 32 billion in 2025 [18]–[22], and that figure excludes automotive transmissions, aerospace gearboxes and precision robot reducers.

This paper has four aims:

1. To explain, from first principles, why gearboxes are needed and why that need is not going away (Section II).
2. To trace the historical development of gearing, from ancient mechanisms to the computational design era (Section III).
3. To survey gearbox architectures and their uses across industries, supported by worked calculations (Sections IV–VI).
4. To review failure modes and monitoring (Section VII), current trends (Section VIII) and the future scope of gearbox technology (Section IX), ending with a discussion of the direct-drive question (Section X).

Market and product figures quoted from recent sources are identified as such; indicative engineering values (efficiencies, ratio ranges) are typical figures from the design literature [8]–[11] and should be checked against a specific product before use.

# Why Gearboxes: The Physics of Speed–Torque Matching

## Power, Torque and Speed

Shaft power is the product of torque and angular speed:

$$P = T\,\omega = \frac{2\pi\, n\, T}{60}, \qquad T\,[\mathrm{N\,m}] = \frac{9550\, P\,[\mathrm{kW}]}{n\,[\mathrm{rpm}]} \tag{1}$$

An ideal gearbox of ratio $i = n_{in}/n_{out}$ conserves power, so the output torque is multiplied by the ratio. A real gearbox loses a fraction $(1-\eta)$ of the input power as heat:

$$T_{out} = \eta\, i\, T_{in}, \qquad P_{loss} = (1-\eta)\,P_{in} \tag{2}$$

For a multi-stage gearbox the stage ratios multiply and so do the stage efficiencies: $i = \prod i_k$, $\eta = \prod \eta_k$.

## Why Not Simply Build a Slow Motor?

The deeper reason for gearing lies in how machine size scales. The size, mass and cost of an electric machine are governed mainly by the torque it must produce, not by its power. Torque is limited by the air-gap shear stress $\sigma$ (tens of kPa in practice) acting over the rotor surface:

$$T \approx 2\pi\, r^{2} L\, \sigma \;\;\Rightarrow\;\; V_{rotor} \propto \frac{T}{\sigma} = \frac{P}{\sigma\,\omega} \tag{3}$$

For a fixed power, doubling the speed roughly halves the active volume of the motor. The same argument applies to turbines, whose blade-tip speed and stage loading favour high rotational speed, and to engines, which produce more power per litre at higher speeds. A high-speed prime mover plus a gearbox is therefore usually lighter and cheaper than a slow prime mover sized for the load torque. Where gearboxes are removed, as in direct-drive wind turbines (Section VIII-B), the penalty is a much larger and heavier machine.

Fig. 1 places common applications on a speed map. Most lie one to two decades below their prime mover's speed, that is, ratios of 10 to 150.

![Indicative input and output speeds of common geared systems. Diagonal lines are constant ratios $i$ = 1, 10 and 100.](fig/fig2_speed_map){#fig:speed width=100%}

## Other Functions of a Gearbox

Speed reduction is the main function, but gearboxes also:

- **Provide multiple ratios** so that an engine with a narrow efficient speed band can drive a vehicle over a wide speed range.
- **Change the axis of rotation** (bevel, hypoid and worm gears), as in a vehicle's rear axle or a helicopter's main rotor drive.
- **Split or combine power**, as in a vehicle differential, a twin-screw extruder drive, a power-split hybrid transmission or a helicopter gearbox combining two engines.
- **Reverse direction**, as in marine reversing gears.
- **Position precisely**, as in robot joints, radar and telescope drives.
- **Hold a load**, using self-locking worm gearing in hoists and actuators.
- **Drive accessories** such as pumps, generators and starters from one shaft, as in the accessory gearboxes of aircraft engines and airframes.

# Historical Evolution

The history of the gearbox is the history of three linked capabilities: knowing what tooth shape to use, being able to make that shape accurately, and knowing how much load the teeth can carry. Fig. 2 shows the main milestones in sequence.

![Selected milestones in the history of gearing (ordinal spacing).](fig/fig1_timeline){#fig:timeline .wide width=100%}

## Antiquity: Gears for Lifting, Grinding and Computing

The earliest gears were wooden pegs set into wheels, used in water-lifting devices and mills. The Roman architect Vitruvius described, in the first century BCE, a water mill in which a vertical waterwheel drove a horizontal millstone through a right-angle pair of pegged wheels. This is an early recorded use of gearing to change both axis and speed.

The most remarkable ancient gear train is the Antikythera mechanism, recovered from a shipwreck off the Greek island of Antikythera in 1901 and dated to about the second century BCE. It contains about thirty surviving bronze gears with hand-cut triangular teeth. It computed the positions of the Sun and Moon, the lunar phase and eclipse cycles, and included an epicyclic arrangement modelling the Moon's varying speed [1], [2]. Nothing of comparable complexity survives from the following thousand years. The mechanism shows that the idea of a gear train as a calculating device is as old as the idea of a gear train as a power device.

In China, the south-pointing chariot attributed to Ma Jun (c. 235 CE) used a differential-type gear train to keep a pointer facing a fixed direction as the chariot turned [3]. Water-powered trip-hammers and mills spread geared transmission through agriculture and metalworking.

## Medieval Mechanisms and Clocks

Su Song's astronomical clock tower at Kaifeng (completed 1088–1092) drove an armillary sphere and a celestial globe through gear trains and chain drives, regulated by an escapement [3]. In 1206 the engineer al-Jazari described, in his *Book of Knowledge of Ingenious Mechanical Devices*, water-raising machines and clocks that used segmental gears and some of the earliest documented crank-and-gear combinations [4]. European mechanical clocks appeared in the late thirteenth and fourteenth centuries. Giovanni de Dondi's astrarium (completed 1364) is notable for its elaborate trains, including elliptical gears to model planetary motion.

Clockmaking established three things that later power gearing would need: accurate tooth division (dividing engines), the concept of gear ratio as a designed quantity, and precision metalworking.

## The Industrial Revolution

Water and steam power in the eighteenth century raised the power levels of gearing by orders of magnitude. Wooden mill gears gave way to cast iron. James Watt's sun-and-planet gear (patented 1781, devised by William Murdoch) converted the beam engine's reciprocating motion to rotation while avoiding an existing crank patent. Its planet wheel orbiting a sun wheel also doubled the output speed. It is a direct ancestor of the modern planetary stage.

Cast teeth were rough, noisy and weak. Their shapes were set by pattern-makers' rules of thumb rather than geometry, and that limited the power and speed of mill and factory drives.

## The Science of Gearing

The geometric requirement for a constant velocity ratio (conjugate action) is that the common normal at the point of contact always passes through a fixed pitch point. Several curves satisfy it. The involute of a circle, studied by Euler in the 1750s and 1760s, has two practical advantages: the ratio is unaffected by small changes in centre distance, and all gears of the same module and pressure angle mesh with each other and can be cut by one straight-sided rack tool. Robert Willis's work in the 1830s and his *Principles of Mechanism* (1841) helped standardise pitches and promote involute and cycloidal forms [5]. Cycloidal teeth survived in clocks; the involute came to dominate power gearing.

Strength calculation followed. In 1892 Wilfred Lewis presented the first rational formula for tooth bending stress, treating the tooth as a cantilever beam of parabolic strength [6]:

$$\sigma_b = \frac{F_t}{b\, m\, Y} \tag{4}$$

Here $F_t$ is the tangential load, $b$ the face width, $m$ the module and $Y$ the Lewis form factor. Hertzian contact theory (1881) was later applied to surface durability (pitting). Earle Buckingham's work on dynamic tooth loads in the 1920s–1940s [7] and the founding of the American Gear Manufacturers Association (1916) turned gear rating into an engineering discipline. That discipline is now captured in ANSI/AGMA 2001 [11] and ISO 6336 [10]. ISO 6336 was first published as a full standard in 1996; its 2019 edition is current.

## Manufacturing Revolutions

Gear performance has always been limited by manufacturing accuracy. Key developments include:

- **Gear hobbing**, patented by Christian Schiele in 1856 and made practical by Hermann Pfauter's universal hobbing machine (1897). It generates involute teeth continuously, using a worm-like cutter.
- **Gear shaping**, introduced by Edwin Fellows in 1896–97, which can cut internal gears and gears close to shoulders.
- **Bevel gear generators** from Gleason, including the spiral bevel generator of 1913. These made quiet right-angle drives possible for automobiles.
- **Case hardening** (carburising) and **form and generating grinding** in the twentieth century. These allowed hard, accurate teeth and raised power density several-fold.

## Twentieth-Century Transmissions

The automobile made the gearbox a mass-produced consumer product. Early cars, such as the Panhard et Levassor of the 1890s, used sliding-mesh gearboxes that needed skilled double-clutching. Ford's Model T (1908) used a two-speed planetary transmission operated by pedals and bands. Cadillac introduced synchromesh in 1928, and General Motors' Hydra-Matic (introduced for the 1940 model year) brought the fully automatic planetary transmission with fluid coupling. Later milestones include the rubber-belt CVT (DAF Variomatic, 1958), the dual-clutch transmission in volume production (2003), the Toyota Prius power-split planetary hybrid (1997), and 8- to 10-speed automatics from 2009 onwards.

Marine propulsion moved from direct-drive steam turbines to geared turbines in the 1910s, which allowed both turbine and propeller to run at efficient speeds. Aircraft piston engines adopted propeller reduction gears, and the helicopter (1940s) created the high-ratio, light, safety-critical main rotor gearbox. The strain-wave (harmonic) drive was invented by C. W. Musser in the late 1950s [30]. It gave robotics and spacecraft a compact, zero-backlash, high-ratio reducer.

## The Computational Era

Since the 1980s, gear design has moved from charts to computation. Tooth contact analysis [8], finite-element stress and system-deflection models, and micro-geometry optimisation (profile and lead modifications) let designers predict and tune load distribution and transmission error before cutting metal. Wind turbines from the 1980s onwards, and the reliability problems of their gearboxes in the 1990s and 2000s, pushed research on bearings, system loads and condition monitoring [17]. Since the mid-2010s, electrification and geared aero engines have opened a new chapter, discussed in Sections VIII and IX.

# Gearbox Architectures

## Parallel-Axis Gearing

Spur gears are simple and efficient but noisy at speed. Helical gears engage gradually, carry more load and run quieter, at the cost of axial thrust. Double-helical gears cancel that thrust and are used in high-power marine and turbo gears. A single parallel stage is typically limited to ratios of about 1:1 to 8:1 and reaches 98–99.5 % efficiency.

## Planetary (Epicyclic) Gearing

A planetary stage (Fig. 3) shares the load between several planets, places input and output on one axis, and gives very high torque density. With the ring fixed, sun input and carrier output:

$$i_{s\to c} = 1 + \frac{Z_r}{Z_s}, \qquad Z_r = Z_s + 2Z_p \tag{5}$$

For equally spaced planets to assemble, $(Z_s+Z_r)/N_p$ must be an integer. Planetary gearing dominates automatic transmissions, wind turbines, helicopter final stages, aero-engine power gearboxes and EV reducers.

![Simple planetary stage with fixed ring.](fig/fig3_planetary){#fig:planetary width=72%}

## Intersecting and Crossed Axes

Straight, spiral and Zerol bevel gears turn the drive through an angle, usually 90°. Hypoid gears offset the pinion axis, which allowed lower vehicle floors and stronger pinions but adds sliding (and needs extreme-pressure lubricants). Worm gears give very high single-stage ratios with crossed axes and can be self-locking, but their sliding contact makes them less efficient (Example 6).

## Precision and High-Ratio Reducers

- **Strain-wave (harmonic) drives** use a thin flexible spline deformed by an elliptical wave generator inside a rigid circular spline with two more teeth. They give ratios of 30–320 in one stage with near-zero backlash.
- **Cycloidal and RV reducers** use lobed discs rolling inside a ring of pins. They are robust against shock loads and widely used in industrial robot bases and shoulders.
- **Precision planetary reducers** use ground gears and preloaded bearings, and serve servo axes.

## Variable-Ratio Devices

Continuously variable transmissions (belt or chain variators, toroidal traction drives), hydrostatic and hydromechanical transmissions, and power-split planetary hybrids extend the gearbox concept from a set of fixed ratios to a continuum.

Fig. 4 and Table I compare typical efficiencies and ratios of these families.

![Typical efficiency ranges by gear family (indicative values from the design literature; efficiency depends strongly on ratio, speed, load, lubricant and materials).](fig/fig4_efficiency){#fig:eff width=100%}

: Comparison of principal gearbox families (indicative)

| Family | Ratio per stage | Efficiency per stage | Strengths | Limitations | Typical uses |
|:--|:--|:--|:--|:--|:--|
| Spur / helical | 1–8 | 97.5–99.5 % | Simple, efficient, robust | Bulky at high ratio; helical axial thrust | Industrial drives, transmissions, turbo gears |
| Planetary | 3–12 | 97–99 % | Torque density, coaxial, load sharing | Complexity, load-sharing sensitivity, planet bearings | Wind, aero PGB, AT, EV, mining |
| Bevel / hypoid | 1–10 | 90–99 % | Axis change | Mounting sensitive; hypoid sliding | Axles, helicopter MGB, cooling towers |
| Worm | 5–100 | 50–90 % | High ratio, compact, self-locking possible | Low efficiency, heat, wear | Hoists, valve actuators, conveyors |
| Cycloidal / RV | 6–119 (RV: 30–200) | 85–93 % | Shock tolerant, stiff, compact | Cost, eccentric dynamics | Robots, positioners, heavy indexing |
| Strain-wave | 30–320 | 65–90 % | Zero backlash, very light | Flexspline fatigue, limited torque, compliance | Robot wrists, space, humanoids |

# Applications Across Industries

Table II summarises representative applications; the subsections below discuss each.

: Representative gearbox applications (indicative values)

| Application | Gearbox type | Overall ratio | Power | Critical requirement |
|:--|:--|:--|:--|:--|
| Passenger car (ICE) | 6–10 speed AT / DCT / MT | ≈0.6–5 per gear × 3–4 final | 50–400 kW | Efficiency, shift quality, NVH |
| Battery-electric car | 1- or 2-speed reducer | ≈8–13 | 100–500 kW | NVH at high speed, efficiency |
| Heavy truck | 12–16 speed AMT | ≈0.8–15 per gear | 300–500 kW | Durability, fuel economy |
| Rail traction | Single-stage helical axle drive | ≈3–7 | 0.3–1.5 MW per axle | Reliability, sealing |
| Ship propulsion | Double-helical reduction / reversing | ≈3–30 | 1–50 MW | Life, redundancy, low noise |
| Helicopter MGB | Spiral bevel + planetary | ≈20–100 | 0.5–8 MW | Power-to-weight, loss-of-oil survival |
| Geared turbofan | Planetary/star PGB | ≈3–4 | 20–70 MW | Efficiency > 99 %, oil system, mass |
| Wind turbine | 2–3 planetary + parallel | ≈30–150 | 2–20 MW | 20–25 year life, torque density |
| Cement / ball mill | Girth gear or central planetary | ≈50–100 | 2–20 MW | Very high torque, continuous duty |
| Plastics extruder | Helical with thrust bearing | ≈10–20 | 50–1500 kW | Screw thrust capacity, continuous duty |
| Industrial robot | RV / cycloidal / strain-wave | 30–160 | 0.05–5 kW | Stiffness, backlash, accuracy |
| Humanoid robot joint | Strain-wave / planetary / roller screw | 6–160 | 0.05–2 kW | Torque density, back-drivability, cost |

## Automotive

The internal-combustion engine delivers useful torque only over a speed band of about 1000–6000 rpm and cannot start a vehicle from rest without slip. A stepped transmission with a wide ratio spread (overall ratio range) keeps the engine near its best operating region, and modern 8- to 10-speed automatics reach ratio spreads of 7–10. Dual-clutch transmissions combine manual-gearbox efficiency with automatic shifting. The differential and final drive, usually a hypoid pair in rear-drive vehicles and a helical pair in transaxles, complete the driveline.

Battery-electric vehicles changed the picture. An electric motor produces torque from standstill and runs efficiently over a wide speed range, so most EVs use a single-speed, two-stage reducer with a ratio of about 8–13. The gearbox is simpler but runs much faster (Example 5), and without engine noise to mask it, gear whine becomes a leading NVH problem. Two-speed EV transmissions have entered production. The Porsche Taycan was the first electric sports car with a two-speed rear transmission [24], [33]. Mercedes-Benz's 2025 CLA uses an 11:1 first gear and a 5:1 second gear on its rear electric drive unit [25], and the manufacturer has said that most of its future EVs will follow this pattern (Section VIII-A).

## Commercial and Off-Highway Vehicles

Heavy trucks use 12- to 16-speed range-splitter gearboxes, now mostly automated manual transmissions (AMTs) that shift by electro-pneumatic actuators under software control. Tractors and construction machines use powershift and hydromechanical CVTs, power take-offs (PTOs) and heavily loaded planetary final drives inside the wheel hubs. Tracked vehicles add steering transmissions that vary the relative speed of the two tracks.

## Rail

Electric and diesel-electric locomotives and multiple units drive each axle through a single-stage helical gear unit of ratio about 3–7, mounted on the axle or the bogie. Requirements are reliability across millions of kilometres, sealing against contamination, and tolerance of the dynamic loads from track irregularities and wheel slip.

## Marine

Diesel and gas-turbine propulsion plants use reduction gearboxes, often double-helical, with ratios from about 3 (medium-speed diesel) to over 20 (gas turbine). Reversing gearboxes with multi-plate clutches provide astern power where the propeller has fixed pitch. Naval vessels use combining gearboxes (CODAG, CODOG and similar) that let cruise diesels and boost gas turbines drive the same shaft, with very low acoustic signature as a requirement. Thrusters, winches and cranes add many smaller geared drives.

## Aerospace

Aviation imposes the toughest combination of high power, low mass and high safety. Its main gearboxes are:

- **Helicopter main gearboxes**, which reduce turbine speed (often above 20 000 rpm at the engine output) to main-rotor speeds of a few hundred rpm. They usually combine spiral bevel and planetary stages and merge the power of two or three engines. Certification rules for transport-category rotorcraft require continued safe operation for a period after loss of lubricating oil, conventionally 30 minutes. This drives design of emergency lubrication, materials and tooth geometry.
- **Turboprop reduction gearboxes**, which bring a turbine at over 10 000 rpm down to propeller speeds of about 1000–1200 rpm.
- **Accessory gearboxes**, driven from the engine core, and airframe-mounted accessory drives. These power fuel and hydraulic pumps, generators and starters.
- **Fan-drive power gearboxes in geared turbofans.** The Pratt & Whitney GTF family, in service since 2016, places a planetary-type gearbox of about 3:1 between the low-pressure turbine and the fan. Each then runs nearer its own optimum speed, which reduces the number of turbine stages and allows a larger, slower, quieter fan. Rolls-Royce's UltraFan power gearbox reached 70 000 hp on test in 2017 [13] and 87 000 hp (64 MW) in 2021 [12]. It was developed to run up to 100 000 hp, and Rolls-Royce states it contributes to UltraFan being 25 % more fuel efficient than the first-generation Trent [12].

## Wind Power

A wind rotor of 150–250 m diameter turns at roughly 5–15 rpm. A conventional high-speed drivetrain steps this up by about 100–150 to a four- or six-pole generator, usually through two planetary stages and one parallel stage. Gearbox reliability was a notorious problem in the 1990s–2000s. Databases compiled by NREL found that most gearbox damage initiated in bearings rather than in gears, with white-etching cracks a leading mechanism [17].

The industry has followed three architectures:

- **High-speed geared** drivetrains, still the onshore majority.
- **Direct-drive** drivetrains, with no gearbox but a very large permanent-magnet generator.
- **Medium-speed** drivetrains: a compact two- or three-stage gearbox of ratio about 10–30 driving a generator at a few hundred rpm.

For 10–15 MW offshore turbines, one 2026 analysis reports that medium-speed drivetrains give 40–50 % lower nacelle mass than direct drive with comparable 96–97 % drivetrain efficiency. It also reports much smaller rare-earth magnet requirements, 0.5–0.8 t of NdFeB against 1.5–2 t [16] (Fig. 5). An open-access optimisation study of a 15 MW medium-speed drivetrain found a 31.5 % mass reduction relative to the direct-drive reference at 97.2 % efficiency [15]. Gear suppliers have responded with torque-dense designs; Flender reports a 300 N·m/kg concept that can reduce gearbox outer diameter by up to 25 % for the same power [14].

![Indicative 10 MW offshore comparison of direct-drive and medium-speed geared drivetrains: drivetrain mass and NdFeB magnet mass (ranges from [16]).](fig/fig5_wind){#fig:wind width=100%}

## Power Generation and Turbomachinery

Gas and steam turbines driving 50 Hz or 60 Hz generators, compressors and pumps use high-speed parallel-shaft "turbo gears". These run at pitch-line velocities above 100 m/s and transmit tens of megawatts per mesh with efficiencies above 98.5 %. Small hydro turbines, pumps, cooling-tower fans and compressors are geared similarly at lower powers.

## Heavy Industry: Mining, Cement, Steel and Sugar

The largest torques in industry are found in grinding mills, kilns, rolling mills and sugar-cane crushers. Ball and SAG mills are driven by girth gears several metres in diameter with pinions from a reduction gearbox, or by central planetary drives. Conveyor drives use helical-bevel gearboxes with backstops. Rolling mills use pinion stands (gear units that divide torque between the upper and lower rolls) and must survive severe shock torques. Duty is continuous, so lubrication, thermal rating and maintainability dominate design.

## Process Industry: Extruders and Packaging Lines

Single-screw plastics extruders, such as those used in blown-film lines for flexible packaging, use helical reduction gearboxes of ratio about 10–20. These contain a large axial thrust bearing to carry the screw's back-pressure, which can be several hundred kilonewtons. Twin-screw extruders and compounders use torque-splitting gearboxes that divide power between two closely spaced output shafts. The available centre distance limits the gear size, so these are among the most torque-dense industrial gearboxes made. Printing, laminating and slitting machines rely on precision gearing, or on servo-driven gearless systems that synchronise axes electronically.

## Robotics and Automation

An industrial robot arm typically uses RV/cycloidal reducers at the heavily loaded base, shoulder and elbow axes and strain-wave reducers at the wrist. Servo axes in machine tools and packaging machines use precision planetary units. Humanoid robots have created new demand. One industry breakdown describes rotary joints as frameless motor plus strain-wave reducer, and linear joints as motor plus planetary roller screw [29]. Chinese supplier Leaderdrive was reported to have shipped 425 200 harmonic reducers in FY2025, up 72 % on the previous year [29]. One investment-bank estimate quoted by the press puts reducers and roller screws at roughly a third of a humanoid's component cost [28].

## Defence, Consumer and Medical

Military vehicles use cross-drive transmissions combining gear changing, steering and braking. Weapon mounts, radar and sighting systems need precise, stiff, low-backlash drives. At the small end, moulded polymer and powder-metal gears are used in appliances, printers, car seat and window actuators, cameras, watches, toys and medical devices (infusion pumps, surgical robots, prosthetics). There they are valued for low cost, quietness and lubricant-free running.

# Worked Calculations

The examples below use equations (1)–(5) and standard relations [8], [9]. Values are illustrative and not tied to a particular product.

## Example 1: Conveyor Drive Sizing

A 75 kW, 1480 rpm motor drives a conveyor pulley at 60 rpm through a two-stage helical gearbox ($\eta_k = 0.98$ per stage).

- Ratio: $i = 1480/60 = 24.7$, e.g. $4.94 \times 5.0$.
- Input torque: $T_{in} = 9550 \times 75/1480 = 484$ N·m.
- Overall efficiency: $\eta = 0.98^2 = 0.960$.
- Output torque: $T_{out} = 0.960 \times 24.7 \times 484 = 11\,470$ N·m.
- Heat to reject at full load: $P_{loss} = 0.04 \times 75 = 3.0$ kW.

## Example 2: Planetary Stage Tooth Numbers

A ratio of 4:1 is required with a fixed ring and three planets. From (5), $Z_r/Z_s = 3$. Choosing $Z_s = 24$ gives $Z_r = 72$ and $Z_p = (72-24)/2 = 24$. The assembly check $(24+72)/3 = 32$ is an integer, so three equally spaced planets fit. Each planet carries about one third of the load, or more in practice, because manufacturing errors cause unequal load sharing. Designers apply a load-sharing factor of typically 1.05–1.25 depending on planet count and floating members.

## Example 3: Wind Turbine Gearbox Losses and Oil Flow

A 6 MW turbine has a rotor speed of 11 rpm and a generator speed of 1500 rpm, so $i = 136$. This could be split as two planetary stages and one parallel stage, $5.0 \times 6.5 \times 4.2 = 136.5$. With stage efficiencies of 0.99, 0.99 and 0.985:

$$\begin{aligned}\eta &= 0.99 \times 0.99 \times 0.985 = 0.965\\ P_{loss} &= 0.035 \times 6\ \mathrm{MW} \approx 208\ \mathrm{kW}\end{aligned}$$

To remove this heat with an oil temperature rise of 15 K ($\rho = 880$ kg/m$^3$, $c_p = 1900$ J/kg·K):

$$\begin{aligned}Q &= \frac{P_{loss}}{\rho\, c_p\, \Delta T} = \frac{208\,000}{880 \times 1900 \times 15}\\ &= 8.3\times10^{-3}\ \mathrm{m^3/s} \approx 500\ \mathrm{L/min}\end{aligned}$$

Every tenth of a percentage point of efficiency is worth about 6 kW of heat and generation at this size. This is why bearings, splash losses and oil-system design receive as much attention as the gear teeth.

## Example 4: Aero-Engine Power Gearbox Heat

Take the UltraFan test power of 64 MW [12] and assume an efficiency of 99.5 %, which is typical of the targets discussed for such gearboxes. The heat to reject is then $0.005 \times 64 = 0.32$ MW. Using the oil properties of Example 3 with a temperature rise of 40 K, $Q \approx 320\,000/(880 \times 1900 \times 40) \approx 290$ L/min. A small loss fraction of a very large power is still a heat load that needs a substantial oil and heat-exchanger system, which is why aero-engine power gearboxes chase efficiency so hard.

## Example 5: Electric Vehicle Reducer Ratio and Speed

A motor of maximum speed 20 000 rpm must give a top speed of 200 km/h with a dynamic tyre radius of 0.34 m:

$$\begin{aligned}n_{wheel} &= \frac{v}{2\pi r}\cdot 60 = \frac{55.6}{2\pi(0.34)}\cdot 60 = 1561\ \mathrm{rpm}\\ i &= \frac{20\,000}{1561} = 12.8\end{aligned}$$

This can be split as $3.2 \times 4.0$ in two helical stages. If the input pinion has a pitch diameter of 40 mm, its pitch-line velocity is $v = \pi d n/60 = \pi(0.04)(20\,000)/60 = 41.9$ m/s, which is high-speed gearing territory. With 23 teeth, the mesh frequency is $23 \times 20\,000/60 = 7667$ Hz, squarely in the most sensitive band of human hearing. Fig. 6 shows how the required ratio rises as motor speeds increase; motors now exceed 27 000 rpm [26] and 30 000 rpm is targeted [27].

![Required EV overall reduction ratio versus maximum motor speed for three top speeds (tyre radius 0.34 m).](fig/fig6_ev_ratio){#fig:ev width=100%}

## Example 6: Worm Gear Self-Locking and Efficiency

Take a single-start worm with module 4 mm and pitch diameter 50 mm. Its lead is $\pi m z_1 = 12.57$ mm, so the lead angle is $\lambda = \tan^{-1}[12.57/(\pi \cdot 50)] = 4.57°$. With a running friction coefficient of 0.05 ($\varphi = 2.86°$):

$$\eta = \frac{\tan\lambda}{\tan(\lambda+\varphi)} = \frac{0.0800}{0.1304} = 0.61$$

The static friction angle at $\mu \approx 0.08$–$0.10$ is $4.6°$–$5.7°$, so the drive is only marginally self-locking. Vibration can make it back-drive, which is why hoists with worm drives still carry brakes.

## Example 7: Strain-Wave and Cycloidal Ratios

For a strain-wave drive with the circular spline fixed and the wave generator as input, the flexspline output ratio is $i = Z_f/(Z_c - Z_f)$. With $Z_f = 200$ and $Z_c = 202$, $i = 100$ and the output turns opposite to the input. A single-disc cycloidal drive with 40 pins and 39 lobes gives $i = 39$, also reversed. Both achieve ratios in one stage that would need two or three conventional stages.

## Example 8: Tooth-Mesh Frequency for Monitoring

A 23-tooth pinion at 6000 rpm has shaft frequency $f_r = 100$ Hz and mesh frequency $f_m = z n/60 = 2300$ Hz. A local defect on that pinion modulates the mesh once per revolution, producing sidebands at $f_m \pm k f_r$ (Fig. 7). This is the basis of gear diagnostics in Section VII.

# Failure Modes, Reliability and Condition Monitoring

## Failure Modes

Gear teeth fail mainly by five mechanisms:

- **Tooth-root bending fatigue**, leading to tooth breakage.
- **Surface contact fatigue**: macropitting, micropitting and spalling.
- **Scuffing**: adhesive welding when the oil film breaks down under high sliding speed and load.
- **Wear**, abrasive and adhesive.
- **Tooth-flank fracture** below the surface, a mechanism recognised more recently for case-hardened gears.

ISO 6336 now addresses bending, pitting, scuffing, micropitting and tooth-flank fracture in separate parts [10]. In many gearboxes, however, the bearings fail before the gears. Wind turbine field data showed that the majority of gearbox failures began at bearings [17], through rolling-contact fatigue, white-etching cracks, false brinelling and electrical erosion. Shafts, splines (fretting) and seals complete the list. Lubricant degradation, contamination, misalignment and overload are the usual root causes.

## Condition Monitoring

Vibration analysis remains the main monitoring tool. Its key signal features are:

- **Mesh frequency and its harmonics**, whose amplitudes track load, wear and transmission error.
- **Sidebands around the mesh frequency**, which reveal modulation by a damaged or eccentric gear (Fig. 7).
- **Bearing defect frequencies**, best seen in envelope (demodulated) spectra.

Time-synchronous averaging uses a once-per-revolution tachometer signal to isolate each shaft's gear signature from the rest of the machine. Planetary stages are harder to monitor because the moving planets and the varying transmission path to a fixed sensor smear the spectrum.

Other monitoring techniques include oil debris counting (inductive particle sensors), oil quality sensors, temperature trending, acoustic emission, and torque or strain measurement. For critical machines, endurance and accelerated testing on back-to-back test rigs remains the final proof of a design, because field failures in long-life gearboxes appear only after millions of load cycles.

![Simulated vibration spectra for a healthy mesh and for local damage on a 23-tooth pinion at 6000 rpm ($f_m$ = 2300 Hz, $f_r$ = 100 Hz).](fig/fig8_spectrum){#fig:spec width=100%}

# Current Trends

## Electrification of Drivetrains

Electrification changes what gearboxes do rather than removing them. Six shifts are visible:

1. **Integrated e-axles and drive units.** Motor, inverter and reducer now share one housing. Mercedes-Benz's EDU 2.0 packages motor, transmission and power electronics together [25].
2. **Two-speed EV transmissions**, adopted for efficiency as well as performance. Mercedes-Benz chose a two-speed unit for the CLA mainly for smoothness and efficiency, and says most of its future EVs will use one [25]. Supplier claims for range gains range from about 5 % (ZF) to 10 % (Amsted, with its clutch technology) [31], [32].
3. **Higher motor speeds** to shrink motors (Section II-B). Xiaomi's V8s motor runs at 27 200 rpm [26], and ZF's "High Revolution Drive" targets 30 000 rpm with a 25 % smaller motor and half the magnet material by about 2030 [27].
4. **Hybrid transmissions** that integrate motors into dedicated hybrid gearboxes, such as dual-clutch units with integrated motors.
5. **New NVH targets.** Without engine masking, gear whine becomes the dominant noise, which drives tighter transmission-error tolerances and ground or honed gears in mass production.
6. **New lubrication demands.** Lubricants must protect gears and bearings, cool motors, be electrically and materially compatible with copper windings and insulation, and in some designs conduct current to protect bearings from electrical erosion.

## Torque Density in Wind and Industry

Wind gearboxes illustrate the push for torque density, meaning more torque per kilogram. The main measures are:

- More planets per stage.
- Journal (plain) bearings in planets in place of rolling bearings; suppliers report higher torque density, lower cost and shorter lead times [14].
- Integrated drivetrains that merge main bearing, gearbox and generator.
- Medium-speed architectures, which reduce mass and rare-earth dependence [15], [16].

Industrial gear units are being modularised into families of shared housings and stages, and gearmotors with integrated motor and drive electronics are replacing separate components.

## Materials, Surface Engineering and Lubrication

Several developments in materials and finishing are under way:

- Cleaner steels, with controlled inclusion content, raise fatigue strength.
- Low-pressure vacuum carburising and high-pressure gas quenching reduce distortion and so reduce grinding stock.
- Shot peening and isotropic superfinishing (chemically accelerated polishing to sub-0.1 µm roughness) increase pitting and micropitting resistance.
- Diamond-like carbon (DLC) coatings reduce friction and scuffing risk.
- Powder-metal gears are reaching higher-load automotive uses.
- High-temperature steels and emergency lubrication strategies extend loss-of-oil capability in aerospace gearboxes.

## Manufacturing

Power skiving has become a productive alternative to shaping and broaching for internal gears, which matters for planetary rings and EV parts. Continuous generating grinding and gear honing deliver the low transmission error that EVs need at volume. Five-axis machining centres now cut gears in small batches. In-line gear metrology with closed-loop correction and full traceability is becoming standard in automotive production.

## Digitalisation and Condition Monitoring

Gearboxes are increasingly delivered with embedded sensors for vibration, temperature, oil condition and debris. Edge processing and cloud analytics, together with digital-twin models, support predictive maintenance and remaining-life estimates, especially in wind, mining and marine fleets. Machine-learning classifiers trained on vibration features are moving from research into commercial monitoring systems, although physics-based features and expert review remain essential for diagnosis.

## Sustainability and Remanufacturing

Life-cycle thinking is spreading through the industry. ZF reported that its remanufactured gearbox products save up to 90 % of materials and energy compared with new components [23]. Efficiency regulations for motor systems (motor plus gearbox plus drive) and recyclability requirements are adding pressure on losses and material choice.

## Market Outlook

Five independent market studies estimate the 2025 global industrial gearbox market at USD 30.6–33.1 billion (Fig. 8) [18]–[22]. Projected growth rates range from about 3.9 % per year [19] to 6.1 % per year [18], reaching roughly USD 46–55 billion in the early-to-mid 2030s. Asia-Pacific accounts for about 36 % [19]. The wind turbine gearbox market is estimated separately at USD 26–28 billion in 2025 [23]. These figures come from commercial research firms with differing scopes and should be read as orders of magnitude, not precise values.

![Independent estimates of the 2025 global industrial gearbox market [18]–[22].](fig/fig7_market){#fig:market width=100%}

# Future Scope

## High-Speed Electric Drives

As motors move toward 30 000 rpm and beyond, reducers must handle pitch-line velocities and mesh frequencies previously seen only in aerospace and turbo gearing, at automotive cost. The main research needs are:

- Windage and churning losses at very high speed.
- Bearing technology and lubrication for high-speed operation.
- Micro-geometry optimised across the full torque–speed range.
- Robust NVH through low transmission error and housing design.

Two- and possibly three-speed EV transmissions may spread from premium to mass vehicles as motor and inverter costs fall and efficiency becomes the main differentiator.

## Large Wind and Medium-Speed Drivetrains

Offshore turbines of 15–20 MW and above will need gearboxes with torques above 20 MN·m. Medium-speed architectures appear well placed because they reduce nacelle mass and rare-earth use [15], [16]. Further work is needed on large planet journal bearings, load sharing in flexible structures, modular and serviceable designs that can be repaired in the nacelle, and condition monitoring that gives early warning far offshore.

## Aerospace Propulsion

Geared turbofans are now established, and ultra-high-bypass and open-rotor (open-fan) concepts also rely on power gearboxes, so that gearing is central to future aero-engine efficiency. The challenges are:

- Efficiency above 99.5 % with minimum oil flow.
- Reliability over tens of thousands of flight hours.
- Lightweight housings.
- Health monitoring of planetary stages.

Hybrid-electric and electric aircraft, including eVTOL, will need light, quiet, high-ratio drives, often between high-speed motors and propellers.

## Robotics and Humanoids

If humanoid robots reach volume production, demand for compact, back-drivable, low-cost reducers could grow by an order of magnitude. Strain-wave gears with longer flexspline life, low-ratio planetary "quasi-direct-drive" actuators, cycloidal designs in polymer and metal, and planetary roller screws are all being developed [28], [29]. Cost reduction, through moulded and sintered parts and automated assembly, will matter as much as performance.

## Magnetic and Hybrid Magneto-Mechanical Gears

Magnetic gears transmit torque without contact through modulated magnetic fields. They offer inherent overload protection, no lubrication and low maintenance. Their torque density, typically tens of kN·m/m³, and their dependence on rare-earth magnets limit them today to niche uses such as wave energy, some marine drives and clean environments. Pseudo-direct-drive machines that combine a magnetic gear with a motor are a promising research direction.

## Additive Manufacturing and New Materials

Additive manufacturing is unlikely to replace hobbing and grinding for loaded teeth soon, because surface integrity and fatigue strength still favour wrought, carburised steel. It can, however, produce lightweight housings with integrated oil passages, carriers with optimised stiffness, lattice-cored gear bodies and rapid prototypes. Fibre-reinforced polymer gears, hybrid steel-rim–composite-web gears and new high-hardness steels for high-temperature operation are active research areas.

## Intelligent and Self-Aware Gearboxes

The combination of embedded sensing, physics-based digital twins and machine learning points toward gearboxes that estimate their own remaining life and adapt operation accordingly. They might derate when damage is detected, adjust oil flow, or change shift strategy. Open questions include data quality, physically interpretable models, and certification of data-driven decisions in safety-critical systems.

## Standards and Design Methods

Rating standards continue to evolve, with new methods for micropitting, tooth-flank fracture, plastic gears and load spectra. Further needs include validated methods for polymer gears, very-high-speed gears, journal-bearing planetary systems and electrically loaded bearings. Simulation-driven design, combining full system models with micro-geometry, thermal and lubrication analysis, will shorten development, but test rigs and endurance testing remain the final authority.

: Indicative roadmap of gearbox technology

| Horizon | Expected developments |
|:--|:--|
| Now–2030 | Two-speed EV units in volume models; 25–30 krpm motors with high-precision reducers; medium-speed 15 MW+ offshore drivetrains; journal-bearing planets; sensor-equipped industrial gear units; humanoid reducer scale-up |
| 2030–2040 | Open-fan and ultra-high-bypass engines with > 99.5 % efficient power gearboxes; hybrid-electric aircraft drives; magnetic or pseudo-direct drives in niches; widespread digital-twin-based maintenance; low-cost polymer/metal reducers for service robots |
| Beyond 2040 | Self-monitoring, adaptive drivetrains certified on hybrid physics/data models; new steels and coatings near zero wear; mature remanufacturing and circular supply chains |

# Discussion: Will Electrification Eliminate the Gearbox?

A common assumption is that electrification will make gearboxes obsolete because "electric motors don't need gears." The evidence surveyed here suggests otherwise:

1. **Size scaling favours speed.** Equation (3) shows that machine volume follows torque, so high-speed motors with gearboxes remain lighter and cheaper for most loads. EV motor speeds have risen from about 12 000 rpm to over 27 000 rpm in a decade [26], which increases the gear ratio needed, not the reverse (Fig. 6).
2. **Direct drive has a cost.** Where direct drive is used, as in some wind turbines and gearless mill and conveyor drives, the motor becomes very large and needs more rare-earth magnets or copper [16]. The geared alternative is regaining ground in offshore wind through medium-speed designs [15].
3. **Multi-speed electric drives are spreading** for efficiency, not only performance [24], [25].
4. **New gear markets are opening**: geared aero engines [12], humanoid robots [28], [29] and eVTOL.

Electrification does change the gearbox. It is becoming faster, quieter and more integrated with the motor and electronics; it has fewer ratios but higher precision; and it is monitored and managed by software. The number of gearboxes in service is still rising, while the craft of making them has become more demanding.

# Conclusions

1. Gearboxes exist because prime movers and loads have different optimum speeds and because machine size scales with torque. This physical basis has not changed in two thousand years and is not changed by electrification.
2. Gearing progressed through three linked advances: geometry (the involute and conjugate action), manufacturing (hobbing, shaping, bevel generation, hardening and grinding) and load rating (from Lewis to ISO 6336). Each opened new levels of power and speed.
3. Gearboxes serve almost every industry, with requirements ranging from efficiency and noise (automotive) to power-to-weight and loss-of-oil survival (aerospace), very long life (wind, marine, process) and precision (robotics).
4. Current trends are electrification (integrated and two-speed e-drives, very high motor speeds), torque density (planetary and journal-bearing designs, medium-speed wind drivetrains), new materials, finishing and manufacturing methods, digital condition monitoring, and remanufacturing.
5. Future scope includes high-speed EV reducers, 20 MW-class wind drivetrains, power gearboxes for geared, open-fan and hybrid-electric aircraft, low-cost precision reducers for humanoid robots, magnetic gears, additive manufacturing and self-monitoring drivetrains.
6. The gearbox is evolving from a passive mechanical component into an integrated, instrumented subsystem of the electromechanical drivetrain.

# Acknowledgement {.unnumbered}

The author acknowledges the use of Claude (Anthropic), a large language model, for assistance with literature search, drafting, worked-example checking and figure preparation. The author reviewed the content and is responsible for any errors.

# References {.unnumbered}

::: {.refs}
[1] D. J. de Solla Price, *Gears from the Greeks: The Antikythera Mechanism, a Calendar Computer from ca. 80 B.C.* Philadelphia, PA, USA: American Philosophical Society, 1974.

[2] T. Freeth *et al.*, "Decoding the ancient Greek astronomical calculator known as the Antikythera Mechanism," *Nature*, vol. 444, pp. 587–591, 2006.

[3] J. Needham, *Science and Civilisation in China, Vol. 4, Part 2: Mechanical Engineering*. Cambridge, U.K.: Cambridge Univ. Press, 1965.

[4] Ibn al-Razzaz al-Jazari, *The Book of Knowledge of Ingenious Mechanical Devices* (1206), transl. D. R. Hill. Dordrecht, The Netherlands: Reidel, 1974.

[5] R. Willis, *Principles of Mechanism*. London, U.K.: J. W. Parker, 1841.

[6] W. Lewis, "Investigation of the strength of gear teeth," in *Proc. Engineers' Club of Philadelphia*, 1892, pp. 16–23.

[7] E. Buckingham, *Analytical Mechanics of Gears*. New York, NY, USA: McGraw-Hill, 1949.

[8] F. L. Litvin and A. Fuentes, *Gear Geometry and Applied Theory*, 2nd ed. Cambridge, U.K.: Cambridge Univ. Press, 2004.

[9] D. W. Dudley, *Handbook of Practical Gear Design*. Lancaster, PA, USA: Technomic, 1994.

[10] *Calculation of Load Capacity of Spur and Helical Gears — Part 1: Basic Principles, Introduction and General Influence Factors*, ISO 6336-1:2019.

[11] *Fundamental Rating Factors and Calculation Methods for Involute Spur and Helical Gear Teeth*, ANSI/AGMA 2001-D04, 2004.

[12] Rolls-Royce plc, "Rolls-Royce UltraFan power gearbox tops world aerospace record," press release, Aug. 31, 2021. [Online]. Available: https://www.rolls-royce.com/media/press-releases/2021/31-08-2021-rr-ultrafan-power-gearbox-tops-world-aerospace-record.aspx

[13] "Rolls-Royce sets new aerospace record with UltraFan power gearbox," *AviationPros*, Sep. 5, 2017. [Online]. Available: https://www.aviationpros.com/engines-components/aircraft-engines/turbine-engines-parts/press-release/12365225/

[14] "Drivetrain integration," *Gear Technology* (AGMA Media), 2026. [Online]. Available: https://www.geartechnology.com/drivetrain-integration

[15] F. C. Mehlan and A. R. Nejad, "An open-access integrated hierarchical optimization framework applied to a 15 MW medium-speed offshore wind turbine drivetrain," *Wind Energy Science Discussions*, preprint wes-2026-90, 2026.

[16] PatSnap, "Offshore wind drivetrain bearings hit \$10.6B in 2026," 2026. [Online]. Available: https://www.patsnap.com/resources/blog/articles/offshore-wind-drivetrain-bearings-hit-10-6b-in-2026/

[17] S. Sheng, "Report on wind turbine subsystem reliability — a survey of various databases," National Renewable Energy Laboratory, Golden, CO, USA, NREL/PR-5000-59111, 2013.

[18] Fortune Business Insights, "Industrial gearbox market size and future outlook," report FBI119583, Oct. 2026. [Online]. Available: https://www.fortunebusinessinsights.com/industrial-gearbox-market-119583

[19] IMARC Group, "Industrial gearbox market size, share, trends and forecast 2026–2034," Oct. 2026. [Online]. Available: https://www.imarcgroup.com/Industrial-Gearbox-Market

[20] Emergen Research, "Industrial gearbox market (2025–2035)," report EMER-1921, Jun. 2026. [Online]. Available: https://www.emergenresearch.com/industry-report/industrial-gearbox-market

[21] Coherent Market Insights, "Industrial gearbox market by type, by application," 2025, via GII Research. [Online]. Available: https://www.giiresearch.com/report/coh1741240-industrial-gearbox-market-by-type-by-application.html

[22] The Business Research Company, "Industrial gearbox global market report 2025," via GII Research. [Online]. Available: https://www.giiresearch.com/report/tbrc1672424-industrial-gearbox-global-market-report.html

[23] TechSci Research, "Wind turbine gearbox market," 2026. [Online]. Available: https://www.techsciresearch.com/report/wind-turbine-gearbox-market/28326.html

[24] Porsche AG, "Porsche E-Performance: the 'E' is for emotion," newsroom, Aug. 19, 2025. [Online]. Available: https://newsroom.porsche.com

[25] "2025 Mercedes-Benz CLA powertrain details," *Paultan.org*, Nov. 18, 2024; and "2026 Mercedes-Benz CLA-Class EV features new electric motors and a 2-speed transmission," *Motor Authority*, 2024.

[26] "Xiaomi announces electric motor V8s won its 10 million technology award," *TechNode*, Jan. 8, 2025. [Online]. Available: https://technode.com/2025/01/08/xiaomi-announces-electric-motor-v8s-won-its-10-million-technology-award/

[27] "ZF busca motores eléctricos más pequeños y baratos… alcanzar las 30.000 rpm," *Motor.es*, 2026. [Online]. Available: https://www.motor.es/noticias/zf-motor-electrico-30000-rpm-2026117582.html

[28] "This tiny screw is powering the humanoid robot revolution," *Fast Company*, 2025. [Online]. Available: https://www.fastcompany.com/91314612

[29] "China humanoid robot industry 2026," Faxiang Gongchang, 2026. [Online]. Available: https://faxiangongchang.com/en/reports/china-humanoid-robot-2026

[30] C. W. Musser, "Strain wave gearing," U.S. Patent 2 906 143, Sep. 29, 1959.

[31] M. Kane, "ZF introduces 2-speed drive for EVs to boost electric range," *InsideEVs*, 2019. [Online]. Available: https://insideevs.com/news/360896/zf-2-speed-drive-5-more-range/

[32] D. Carney, "Amsted's 2-speed EV multi-functional clutch system boosts range 10 percent," *Design News*, Apr. 18, 2024.

[33] "Quantifying the state of the art of electric powertrains in battery electric vehicles: comprehensive analysis of the two-speed transmission and 800 V technology of the Porsche Taycan," *World Electr. Veh. J.*, vol. 16, no. 6, p. 296, 2025, doi: 10.3390/wevj16060296.
:::
