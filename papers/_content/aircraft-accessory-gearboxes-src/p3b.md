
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

An accessory gearbox cannot be validated by analysis alone. Its loads come from a dozen accessories and two directions of power flow, its lubrication depends on two-phase oil–air flow in complex cavities, and its dynamics involve many coupled modes. Qualification is therefore test-heavy. Civil engine gearboxes are certificated as part of the engine (e.g. under 14 CFR Part 33 or EASA CS-E) [35]. Military engines and airframe gearboxes are qualified against the engine specification (JSSG-2007 lineage) and the airframe specification, with environmental testing to MIL-STD-810 or, for civil equipment, RTCA DO-160 [36]–[38].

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

Civil and military accessory gearboxes share their physics but differ in requirements, as Table XI summarises. Civil gearboxes emphasise long life, low maintenance cost and certification under the engine type certificate [35]. Military gearboxes emphasise power density, manoeuvre and attitude capability, survivability and growth margin for new mission systems [36], [37].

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

- The F/A-18 A–D AMAD has been supported by its manufacturer and a European licensee for more than two decades, including test, repair and overhaul [17].
- In 2026 the US Air Force reported that the only test stand able to validate F-22 and B-2 AMADs had failed, its manufacturer no longer existed, and depot maintainers had to repair it themselves to clear a backlog [20].

Repair technologies such as cold-spray restoration of corroded or worn housings [42], and additive manufacturing of obsolete parts, are extending the life of fleets whose gearboxes cannot simply be replaced.

# Industry and Supply Chain

Accessory gearboxes are made by a small number of specialised suppliers, often in partnership with engine makers. Table XII lists some whose roles are public. Safran Transmission Systems supplies the CFM56 accessory gearbox and claims about 60 % of the market for commercial jets with more than 100 seats [39]. It also supplies the LEAP accessory drive trains, having delivered the 2 000th LEAP drive train in January 2019 [40]. Aero Gearbox International, a 50/50 company of Safran Transmission Systems and Rolls-Royce, supplies Rolls-Royce accessory gearboxes, including the Pearl 15's [4]. Avio Aero, a GE Aerospace company, produces LEAP inlet gearboxes and helicopter accessory gearboxes [41], [44]. Triumph supplies AMADs for the F/A-18 and the KF-21 [17], [18], and Honeywell supplies the F-35 PTMS [13].

: Selected accessory-drive suppliers and public programmes

| Supplier | Public programmes / roles |
|:--|:--|
| Safran Transmission Systems | CFM56, LEAP-1A/1B/1C accessory drive trains; TP400 AGB; M88 AGB (AM rear case) [2], [3], [5], [6] |
| Aero Gearbox International (Safran + Rolls-Royce) | Rolls-Royce engine AGBs, including Pearl 15 [4] |
| Avio Aero (GE Aerospace) | LEAP inlet gearboxes; helicopter accessory gearboxes [41], [44] |
| Triumph Geared Solutions | F/A-18 A–D AMAD; KF-21 AMAD [17], [18], [31] |
| Honeywell Aerospace | F-35 PTMS; high-speed generators [12], [13] |

Fig. 17 plots the public power and speed data of four AGBs. They span 115–450 kW at 18 000–22 400 rpm, roughly a factor of four in power within a narrow band of input speed.

![Transmitted power and input speed of four accessory gearbox drive trains from manufacturer data [2]–[5].](fig/fig19_public){#fig:public width=100%}

Two features of the supply chain matter for the future. First, gear grinding, case-hardening and precision bearing capacity are shared with main gearboxes and helicopter transmissions, and can constrain production ramp-ups, which is why additive manufacturing was used to accelerate M88 case production [6]. Second, military AMADs are low-volume products with very long service lives, so their test stands and tooling must be maintained for decades. The F-22/B-2 test-stand episode shows the risk when they are not [20].

# Current Trends

## More Electric, More Power Through the Gearbox

The defining trend is the rise of electrical power extracted through the accessory gearbox. Installed generation has grown from about 120 kVA on the 727 to 360 kVA on the 777 and 1.45 MVA on the 787 (Fig. 3) [7], [9]. The 787 also replaced bleed air with electrically driven compressors for cabin pressurisation, and Boeing expected up to 35 % less engine power extraction overall [7]. For the gearbox, this means:

- **Larger generator pads.** 250 kVA VFSGs need stiff pads, large splines and strong cases.
- **Reverse power flow.** Electric engine starting through the gearbox loads it in reverse.
- **More heat.** Larger generators reject more heat into shared oil and fuel systems.
- **Simpler gear trains elsewhere.** Bleed-air starters and IDG differentials disappear.

## Fighters: Power and Thermal Management

In fighters, the limiting resource is increasingly cooling. The F-35's integrated power and thermal management system (PTMS) combines auxiliary power, emergency power, engine start, environmental control and thermal management. It has delivered about 30–32 kW of cooling [13], [14]. Honeywell announced a 40 kW upgrade in 2026, expected around 2029–2030 [14]. The programme office wants 62–80 kW for post-Block 4 capability [15], and Honeywell demonstrated a path to 80 kW in 2024 [16] (Fig. 18). More cooling needs more shaft or bleed power from the engine, so the accessory drive and its interface with power and thermal management become an aircraft-level design driver.

![F-35 power and thermal management cooling capacity: fielded, planned upgrade and demonstrated growth path, against the stated need [13]–[16].](fig/fig14_ptms){#fig:ptms width=100%}

## Compact, Highly Loaded Engine AGBs

New engines pack more power into smaller AGBs: LEAP accessory drive trains transmit up to 450 kW at 22 000 rpm [2], [3]. Torque density is raised through:

- High-contact-ratio and optimised-profile spur gears.
- Cleaner, high-hot-hardness steels with superfinished flanks.
- Integrated bearing races and gear shafts.
- Cases machined from solid or optimised castings.

## Additive Manufacturing and Repair

AM cases are now in service on the M88 [6], AM housings are being designed for crack tolerance [22], and conformal, integrated gearbox housings appear in patents [23]. AM allows integrated oil passages, lighter ribbed structures and faster supply of low-volume parts.

## Digital Monitoring

Oil debris monitoring, vibration analysis with machine-learning trend detection, and digital twins of gearbox health are moving from rotorcraft into fixed-wing engines and fighter AMADs, supported by the large datasets from qualification testing and fleet operation.

# Future Scope

## Taking Power from the Low-Pressure Spool

As electrical demand rises, extracting it all from the HP spool through one AGB becomes harder: the core's operability margin at low thrust suffers, and the AGB grows. Several approaches spread the load:

- **LP-spool generators**, either on a separate LP-driven gearbox or embedded on the LP shaft, for aircraft loads [24].
- **Speed-summing gearboxes** that combine HP and LP spool power to drive a generator or starter [26].
- **Embedded starter-generators** mounted directly on an engine shaft, removing the radial drive for that machine.

The GE–NASA HyTEC power-extraction demonstration ground-tested a hybrid-electric turbofan with an aim of extracting up to 20 % of engine power at altitude, two to four times the state of the art [24]. If such architectures mature, the single HP-driven AGB may become two smaller gearboxes or be partly replaced by electric machines on the spools.

## Electrified Accessories

Electrically driven fuel pumps, oil pumps and hydraulic pumps (or electro-hydrostatic actuators replacing central hydraulics) would leave the gearbox with fewer pads, possibly only starter-generators. The remaining gearbox would be a high-speed generator drive, perhaps with a single ratio, optimised for efficiency and electrical fault tolerance. Its design would resemble an EV reducer more than today's multi-pad AGB.

## Higher Speeds and Power Densities

Generator and power-electronics trends (silicon-carbide converters, higher DC voltages, oil-spray cooling) push generator speeds higher [12]. Gearboxes will need higher pitch-line velocities, better windage control, hybrid ceramic bearings, and attention to bearing currents from fast-switching converters.

## Integrated Power and Thermal Management

For fighters, the gearbox, generators, thermal management and engine will be designed as one system, sized together for mission power and cooling demands [13]–[16]. Adaptive-cycle engines with third-stream cooling may change where power is taken and how heat is rejected.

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
8. **Additive-manufactured housings.** Fatigue, damage tolerance and inspection of AM light-alloy cases need a body of data and accepted methods before they become routine [6], [22].
9. **Power extraction architecture.** The best split of power extraction between HP and LP spools, electric machines and gearboxes over a whole mission is a system optimisation problem that spans engine, airframe and electrical system [24], [26].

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
