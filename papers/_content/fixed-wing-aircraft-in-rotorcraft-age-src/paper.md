---
title: "Why Fixed-Wing Aircraft Still Matter in the Age of Rotorcraft: Physics, Economics and a Mission-by-Mission Analysis"
author: "K Vijay Anand"
date: "December 2026"
abstract: |
  It is often said that, apart from passenger airliners, rotorcraft have largely replaced fixed-wing aircraft. This paper tests that claim against fleet data and against the physics of lift, and then examines, role by role, where fixed-wing aircraft remain necessary. Fleet data do not support the claim. The United States register holds about 266 000 crewed airplanes against about 15 000 helicopters; the world's civil turbine helicopter fleet is roughly 24 500; and even in the US military, the most helicopter-rich force in the world, rotorcraft are 43 % of the fleet while every combat jet, tanker, strategic transport and nearly every surveillance aircraft has a wing. What rotorcraft did replace are short-range roles that need hover or an unprepared landing site: battlefield liaison and observation, casualty evacuation, shipborne utility and anti-submarine work, offshore crew change and rescue. The paper explains why the boundary lies where it does. Momentum theory and simple performance models show that a medium helicopter needs about 205 kW per tonne to hover and achieves an equivalent lift-to-drag ratio of about 4, whereas a turboprop of similar technology cruises at 12–15 and a jet airliner at about 17. The edgewise rotor is held below roughly 300–330 km/h by advancing-tip compressibility and retreating-blade stall; hover ceilings fall quickly with altitude; vibration and life-limited dynamic components raise maintenance cost. Ten worked examples quantify hover power, cruise power, specific energy, tip Mach number, hover ceiling, range, surveillance time on station, deployment effort, cost per seat-kilometre and the battery energy of electric air taxis. Fixed wings are shown to be indispensable for combat air power, aerial refuelling, strategic and tactical airlift, airborne early warning, maritime patrol, air cargo (about a third of world trade by value), training, agriculture, large-scale firefighting, long-range medical evacuation, survey and nearly all long-endurance drones. The emerging middle ground — tiltrotors, compound helicopters and electric vertical take-off aircraft — strengthens rather than weakens the case for the wing, since each of these adds a wing to cruise efficiently. The paper closes with an Indian perspective and a decision framework based on mission radius and the share of the mission that truly needs vertical access.
keywords: "fixed-wing aircraft, rotorcraft, helicopter performance, momentum theory, equivalent lift-to-drag ratio, advance ratio, hover ceiling, Breguet range, tiltrotor, compound helicopter, eVTOL, air power, air cargo, mission analysis"
---

# Introduction

Since Igor Sikorsky's VS-300 flew in 1939, the helicopter has grown from a curiosity into one of the most useful machines in aviation. It lands on ships, hospital roofs, oil platforms, mountain ledges and forest clearings; it hovers to winch a survivor out of the sea; it lifts a transmission tower into place; and it carries soldiers into places no runway will ever reach. Its rise has been so visible that a common impression has formed: that apart from the passenger airliner, the rotorcraft has taken over most of the jobs fixed-wing aircraft used to do, and that the future of non-airline aviation is vertical.

This paper examines that impression critically. It asks two questions. First, is it true — have rotorcraft actually replaced fixed-wing aircraft outside the airline business? Second, wherever fixed-wing aircraft remain, is that a matter of habit and legacy, or are there physical and economic reasons that will keep them there? The answers matter to anyone who plans fleets, funds aircraft programmes or trains engineers, because the two families draw on different technologies, industries and skills.

The paper's aims are to:

1. Test the replacement premise against fleet data from civil registers and military directories (Section II).
2. Explain the physics that separates the two families: how wings and rotors make lift and what that costs in power (Section III), why the edgewise rotor has a speed ceiling (Section IV), and how altitude and climate affect each (Section V).
3. Compare range, endurance, deployment, cost, maintenance and safety, with worked examples (Sections VI–VII).
4. Analyse every major role, military and civil, to identify where the wing is indispensable, where the rotor is, and where they compete (Sections VIII–X).
5. Assess the hybrid middle ground — tiltrotors, compound helicopters and electric vertical take-off and landing (eVTOL) aircraft — and unmanned aircraft (Sections XI–XII).
6. Give an Indian perspective, a view of energy and the future, and a decision framework (Sections XIII–XV).

It follows the author's earlier papers on aerofoil drag across fixed-wing and rotary aircraft [1] and on the XROTOR propeller code [2], and uses the same simple, transparent performance models. All numbers in the worked examples are representative and illustrative; they describe classes of aircraft, not any particular type or programme. Fleet and market figures come from the public sources cited.

# Testing the Premise

## What the Fleet Numbers Say

If rotorcraft had replaced fixed-wing aircraft outside the airline business, the world's general-aviation and military fleets would by now be dominated by helicopters. They are not.

The largest civil register, that of the United States, holds 294 988 crewed aircraft, of which 266 463 are airplanes and 15 124 are helicopters [3] — about eighteen airplanes for every helicopter (Fig. 1(a)). The Federal Aviation Administration's activity survey counted 213 756 general-aviation and air-taxi aircraft that actually flew in 2024; piston-engine airplanes alone numbered 138 960 and flew more than half of all general-aviation hours [4]. Worldwide, the civil turbine helicopter fleet stood at about 24 500 at the end of 2025 and has grown at about 1.5 % a year over the past decade [5]; a broader count of Western-built civil and government turbine helicopters gives just over 27 000 [6]. These are useful, growing fleets, but they are an order of magnitude smaller than the fixed-wing general-aviation fleet, and they are not growing fast enough to replace it. Cirium forecasts about 7 640 new civil turbine helicopter deliveries over 2026–2035, with 53 % of them replacing existing helicopters rather than adding to the fleet [7].

India shows the same pattern more starkly. Its civil helicopter fleet has never exceeded about 300 aircraft, a peak reached in 2011 [8]; about 35 helicopters were inducted in 2025, nearly a third of them as replacements [9]. India's airlines alone operate several times that number of fixed-wing aircraft, before counting non-scheduled, flying-training and state fixed-wing fleets.

![(a) Crewed aircraft on the US civil register [3]. (b) US military fleet by role from the World Air Forces 2026 directory [10]; "helicopters and tiltrotors" covers all non-training rotorcraft. Training helicopters are counted under trainers.](fig/fig01_fleet){#fig:fleet .wide width=100%}

## The Military Picture

The strongest case for the premise comes from armies. FlightGlobal's World Air Forces 2026 directory, with fleet data drawn on 1 October 2025, counts just over 52 000 in-service military aircraft across 161 nations [11]. The United States accounts for 13 033 of them, and 5 567 of those are helicopters and tiltrotors — 43 % of its fleet, against 2 718 combat aircraft, 2 610 trainers, 917 transports, 611 special-mission aircraft and 610 tankers [10] (Fig. 1(b)). The US Army operates almost entirely rotorcraft: about 94 % of its roughly 4 300 aircraft are rotary-wing [12]. Many large militaries, India and South Korea among them, have more combat helicopters than combat jets [13].

But this is a story of addition, not replacement. Armies adopted helicopters for jobs that fixed-wing aircraft never did well: moving troops and supplies to places without runways, evacuating casualties from the point of injury, and attacking armour from low level while hiding behind terrain. Meanwhile every combat aircraft, bomber, tanker and strategic transport in the same directory has a wing. The US share of tankers alone — 75 % of the world total [14] — shows how much fixed-wing capacity the most helicopter-rich force still finds necessary. The directory does not count unmanned aircraft [14]; if it did, the fixed-wing share would rise further, since nearly all long-endurance military drones are fixed-wing (Section XII).

## Where Rotorcraft Did Replace Fixed Wing

The premise is not baseless. In several roles, rotorcraft genuinely displaced fixed-wing aircraft over the past seventy years:

- **Battlefield liaison and observation.** Light airplanes such as the Piper Cub derivatives and Cessna L-19 Bird Dog were replaced in most armies by light helicopters, which can land beside a command post.
- **Casualty evacuation from the front line.** The helicopter replaced the light ambulance airplane for the first leg of evacuation, because it can land at the point of injury.
- **Shipborne utility, anti-submarine and rescue flights.** Small catapult floatplanes on cruisers were replaced by helicopters operating from frigate decks.
- **Offshore crew change and short-range rescue.** Helicopters serve oil and gas platforms, wind farms and coastal rescue, where there is no alternative but a boat.
- **Aerial crane, power-line and construction work.** Sling loads and precise placement need hover.
- **Police, news and urban air ambulance.** Short trips to unprepared sites in cities favour rotorcraft.

The common features are short distance (typically under 200–300 km), the need to hover or land without a runway, and a willingness to pay more per kilometre for that access. These features define the rotorcraft's natural territory, and the rest of this paper explains why that territory has firm physical boundaries.

# The Physics of Lift: Wings versus Rotors

## Two Ways to Push Air Down

Every aircraft stays up by pushing air downward. Newton's laws require that the downward momentum given to the air each second equals the aircraft's weight. The power needed depends on how much air is handled: lifting a weight by accelerating a small mass of air to a high velocity costs more power than accelerating a large mass of air to a low velocity, because the kinetic energy left in the air rises with the square of the induced velocity while momentum rises only linearly. This one principle explains most of the difference between rotors and wings [15].

A hovering rotor handles only the air that passes through its disc. Momentum theory gives the ideal induced velocity and power in hover as

$$v_h = \sqrt{\frac{T}{2\rho A}} , \qquad P_{i} = T\, v_h = \frac{T^{3/2}}{\sqrt{2 \rho A}} \tag{1}$$

where $T$ is the thrust (equal to the weight $W$ in hover), $\rho$ the air density and $A$ the disc area. The ratio $T/A$ is the disc loading. Real rotors also lose power to blade profile drag, tip losses and swirl; the figure of merit $FM$, the ratio of ideal to actual rotor power, is typically 0.70–0.78 for a well-designed main rotor [15]. The tail rotor and transmission take another 10–15 %.

A wing in forward flight handles a much larger stream of air: approximately the air passing through a circle whose diameter is the wingspan, moving at the flight speed $V$. Its induced drag and the corresponding power are

$$D_i = \frac{W^2}{q\, \pi b^2 e} , \qquad P_i = D_i V = \frac{2 W^2}{\rho V \pi b^2 e} \tag{2}$$

where $q = \tfrac{1}{2}\rho V^2$ is the dynamic pressure, $b$ the span and $e$ the span efficiency factor. Because $V$ appears in the denominator, the faster a wing flies, the cheaper its lift becomes, until profile and parasite drag, which rise with $V^3$, take over. The total drag polar is

$$C_D = C_{D0} + \frac{C_L^2}{\pi\, AR\, e} \tag{3}$$

with $AR = b^2/S$ the aspect ratio and $S$ the wing area [16]. The maximum lift-to-drag ratio $L/D$ of practical wings lies between about 10 (light airplanes) and 20 (long-range airliners), and above 40 for high-performance gliders.

A helicopter in forward flight behaves in part like a wing: its rotor tilts and handles a larger stream of air, so induced power falls sharply from hover to about 120–150 km/h. But the rotor blades still spin at full speed, their profile drag rises with forward speed, and the fuselage, hub and landing gear add large parasite drag. The total power curve is therefore the familiar "bucket" of Fig. 2.

![Shaft power per tonne of gross weight against true airspeed for the representative 11 t helicopter and 23 t twin-turboprop of Examples 1–3. The turboprop curves begin near its stall speed; it cannot fly slower.](fig/fig02_power){#fig:power width=100%}

## Equivalent Lift-to-Drag Ratio

To compare aircraft that make lift differently, it is convenient to define an equivalent lift-to-drag ratio from the shaft power $P$ needed to fly at speed $V$:

$$\left(\frac{L}{D}\right)_e = \frac{W V}{P} \tag{4}$$

This is the weight carried per unit of shaft power per unit speed, and it folds in the propulsive efficiency of a propeller or the losses of a rotor and its tail rotor. In 1950, Gabrielli and von Kármán plotted the inverse of this ratio — specific resistance — for vehicles from bicycles to aircraft, and the chart is still the clearest statement of what different machines cost to move [17]. Fig. 3 shows the equivalent $L/D$ computed from the models of this paper, with representative points for other classes.

![Equivalent lift-to-drag ratio $WV/P$ against cruise speed. Curves are from the models of Examples 2–3; markers are representative values for aircraft classes, collected from textbook and manufacturer data, and are illustrative only.](fig/fig03_lde){#fig:lde width=100%}

## Worked Examples: Hover and Cruise Power

The models used throughout this paper are deliberately simple and their inputs are stated so that a reader can reproduce every number. The helicopter is an 11 t medium-lift class machine with a 21.3 m main rotor, tip speed 215 m/s, solidity 0.09, blade profile drag coefficient 0.011, equivalent flat-plate drag area 2.5 m², induced-power factor 1.15 and a combined tail-rotor and transmission efficiency of 0.85. The fixed-wing aircraft is a 23 t twin-turboprop tactical transport with a 59 m² wing of 25.8 m span, $C_{D0} = 0.028$, $e = 0.8$ and propeller efficiency 0.82.

**Example 1 — Hover power.** For $W = 11\,000 \times 9.81 = 107.9$ kN and $A = \pi (21.3)^2/4 = 356$ m², the disc loading is 303 N/m². At sea level Eq. (1) gives $v_h = 11.1$ m/s and an ideal induced power of 1 200 kW. With $FM = 0.75$, the main rotor needs 1 600 kW, and with tail rotor and transmission losses the engines must deliver about 2 250 kW — about 205 kW per tonne of aircraft. A fixed-wing aircraft cannot hover at all; that inability is the price it pays for the efficiency shown next.

**Example 2 — Cruise power at equal technology.** The helicopter's minimum power occurs near 135 km/h at about 1 295 kW; at a typical cruise speed of 216 km/h (60 m/s) it needs about 1 550 kW, or 141 kW per tonne. The turboprop cruising at 6 000 m and 468 km/h (130 m/s) has $q = 5\,574$ Pa, $C_L = 0.686$, $C_D = 0.0446$ from Eq. (3) and $L/D = 15.4$; its shaft power is about 2 325 kW, or 101 kW per tonne. The fixed-wing aircraft therefore needs about 30 % less power per tonne while flying more than twice as fast.

**Example 3 — Energy per tonne-kilometre.** From Eq. (4), the helicopter's equivalent $L/D$ at 216 km/h is $107.9 \times 60 / 1\,550 = 4.2$, and the turboprop's at 468 km/h and 6 000 m is $225.6 \times 130 / 2\,325 = 12.6$. Expressed as shaft energy per tonne of gross weight per kilometre, the helicopter needs $1\,550/(11 \times 216) = 0.65$ kWh/(t·km) and the turboprop $2\,325/(23 \times 468) = 0.22$ kWh/(t·km). For any task that does not need hover, the rotorcraft spends about three times as much energy to move each tonne the same distance.

The ratio of three in Example 3 is not a feature of the particular numbers chosen. It follows from the larger air mass handled by a wing at speed and from the profile drag of a spinning rotor, and it appears throughout published comparisons. Owners of light aircraft see it directly: a light airplane may burn 10–12 US gallons per hour where a comparable piston helicopter burns 15–20 [18], while also flying faster.

# The Speed Ceiling of the Edgewise Rotor

## Advancing and Retreating Blades

A helicopter rotor in forward flight is edgewise to the airflow. On the advancing side, the blade's rotational speed $\Omega R$ adds to the flight speed $V$; on the retreating side it subtracts. The non-dimensional advance ratio is

$$\mu = \frac{V}{\Omega R} \tag{5}$$

and the Mach number at the advancing tip is

$$M_{at} = \frac{\Omega R + V}{a} \tag{6}$$

where $a$ is the speed of sound [15], [19]. Two limits close in as speed rises (Fig. 4):

- **Advancing-tip compressibility.** As $M_{at}$ approaches about 0.9, shock waves form on the advancing tip, drag and noise rise sharply, and pitching moments grow. The rotor speed cannot simply be reduced to compensate, because lift in hover depends on $\Omega R$.
- **Retreating-blade stall and reverse flow.** On the retreating side the blade must produce the same lift (to keep the rolling moment balanced) at much lower relative speed, so it flies at high angle of attack and stalls. Inboard, a circle of diameter $\mu R$ sees air flowing from the trailing edge to the leading edge. Practical conventional rotors stay below $\mu \approx 0.4$–0.5.

![Advancing-tip Mach number and advance ratio against forward speed for a rotor with 215 m/s tip speed at sea level, with the conventional-helicopter record (Westland Lynx, 1986) and the compound Eurocopter X3 (2013) marked.](fig/fig04_tip){#fig:tip width=100%}

**Example 4 — Tip Mach at 324 km/h.** For $\Omega R = 215$ m/s and $V = 90$ m/s (324 km/h) at sea level, $M_{at} = 305/340 = 0.90$ and $\mu = 0.42$. The reverse-flow circle on the retreating side extends to 42 % of the blade radius. Both limits are reached together, which is why the cruise speeds of conventional helicopters cluster at 230–300 km/h and why their maximum speeds are about 300–330 km/h.

## Records and the Price of Speed

The absolute speed record for a conventional helicopter, set by a modified Westland Lynx with special BERP blade tips in 1986, is about 401 km/h. The Eurocopter X3 compound, with wings and propellers to off-load the rotor, reached about 472 km/h in 2013, and Sikorsky's X2 coaxial demonstrator about 460 km/h in 2010. By contrast, a turboprop transport cruises at 450–650 km/h and a jet at 800–950 km/h without any special effort. Fixed-wing aircraft escaped the sound barrier in 1947; the edgewise rotor has not escaped 500 km/h in eighty years.

Speed matters beyond time saved. Fixed costs — crew, insurance, depreciation — are paid per hour, so cost per kilometre falls with speed. A faster aircraft also covers more area per hour on search, surveillance or firefighting tasks, and reaches casualties in the "golden hour" over a larger radius.

# Altitude, Climate and the Hover Ceiling

Air density falls with altitude and with temperature. In the International Standard Atmosphere (ISA) the density ratio $\sigma = \rho/\rho_0$ is 0.74 at 3 000 m and 0.54 at 6 000 m. A helicopter's induced power in hover, from Eq. (1), rises as $1/\sqrt{\sigma}$, while profile power falls in proportion to $\sigma$. At the same time, the power available from a turboshaft engine falls roughly with density. The hover ceiling is the altitude at which the two curves cross (Fig. 5).

![Hover power required (relative to sea level) and turboshaft power available for the representative 11 t helicopter at full weight, with 35 % power margin at sea level. The curves are illustrative; real ceilings depend on weight, temperature and engine rating.](fig/fig05_altitude){#fig:alt width=100%}

**Example 5 — Hover ceiling.** With the model of Example 1, hover power required at 6 000 m is about 13 % higher than at sea level, while an engine with 35 % margin at sea level (lapse taken as $\sigma^{0.85}$) delivers only about 80 % of sea-level hover power. Out-of-ground-effect hover becomes impossible above about 3.1 km at full weight. To operate higher, the helicopter must shed payload or fuel. On a hot day the same limit arrives lower.

This is why high-altitude helicopter operations — for example to the world's highest military posts in the Himalaya — use light helicopters with generous power margins, carry small loads, and fly in the cool hours of the morning. Fixed-wing aircraft face reduced density too, but at a given lift coefficient they simply fly faster in thinner air, and their engines are sized for climb and cruise rather than hover. A jet transport cruises at 10–12 km, above most weather; a pressurised turboprop at 6–8 km. Fixed-wing aircraft therefore carry the bulk of the load into high-altitude airfields, and helicopters fly the last leg to the posts, a pattern that recurs throughout this paper.

Climate affects the two families differently in other ways. Rotor blades are sensitive to icing, sand erosion of leading edges and brownout when landing in dust; fixed-wing aircraft face runway contamination and crosswind limits. Neither family is immune to weather, but the ability of fixed-wing transports to climb above it gives them better schedule reliability over long stages.

# Range, Endurance and Deployment

## Breguet Range

The range of a propeller or rotor aircraft is given by the Breguet equation written in terms of the equivalent $L/D$ and the power-specific fuel consumption $c_P$ (mass of fuel per unit of shaft energy) [16], [20]:

$$R = \frac{(L/D)_e}{g\, c_P} \ln \frac{W_0}{W_1} \tag{7}$$

where $W_0$ and $W_1$ are the weights at the start and end of cruise. Range is proportional to $(L/D)_e$, so the factor of three in Example 3 carries straight through to range.

**Example 6 — Range on internal fuel.** For the helicopter, take $(L/D)_e = 4.2$, $c_P = 0.30$ kg/kWh $= 8.3 \times 10^{-8}$ kg/J and a fuel fraction of 15 % ($W_0/W_1 = 1/0.85$): Eq. (7) gives $R \approx 830$ km. For the turboprop, take $(L/D)_e = 12.6$, $c_P = 0.28$ kg/kWh and a fuel fraction of 20 %: $R \approx 3\,680$ km. Fuel fraction helps the fixed-wing aircraft slightly, but the dominant term is the equivalent $L/D$. A helicopter crossing a sea, a desert or a continent must stop to refuel every few hundred kilometres or use air-to-air refuelling from a fixed-wing tanker.

## Endurance and Time on Station

Endurance is maximised at the speed of minimum power, and a surveillance or patrol aircraft is judged by how long it can stay over an area some distance from its base.

**Example 7 — Patrol at 400 km radius.** The helicopter carries 1 650 kg of fuel (15 % of 11 t). At its minimum-power speed it burns about 390 kg/h, an endurance of about 4.2 h. But to transit 400 km each way at 216 km/h it burns about 465 kg/h for 1.85 h each way, or 1 720 kg in total — more than its whole fuel load. It cannot patrol at that radius at all. The turboprop carries 4 600 kg of fuel (20 % of 23 t). It transits at 468 km/h, burning about 650 kg/h, using about 1 110 kg for both legs; after keeping a 10 % reserve it has about 3 030 kg for loitering at its minimum-power speed of about 310 km/h, where it burns about 485 kg/h. It spends about 6.2 h on station. This is the arithmetic behind the fixed-wing maritime patrol aircraft and airborne early-warning platform.

## Deployment and Self-Ferry

**Example 8 — Moving 20 t over 1 500 km.** Using the specific energies of Example 3, a helicopter carrying 4 t per sortie needs five sorties of about 6.9 h each (with a refuelling stop per sortie), about 35 flight hours and about 16 t of fuel. The turboprop, carrying 9 t per sortie, needs three sorties of 3.2 h each, about 10 flight hours and about 6.3 t of fuel. A strategic jet transport would do the job in one or two sorties. The fixed-wing aircraft moves the load with roughly a third of the flight hours and less than half of the fuel, and in a crisis the time saved can matter more than the fuel. Helicopters deployed over long distances are themselves usually carried inside fixed-wing transports or on ships.

# Cost, Maintenance, Vibration and Safety

## Operating Cost

Operating cost follows from the physics. A helicopter's rotor head, swashplate, main and tail gearboxes, drive shafts and blades are dynamic components loaded in fatigue at every revolution. Many carry hard life limits or time-between-overhaul limits that cannot be extended [21]. Vibration at the blade-passing frequency loads the airframe, avionics and crew. As a result, a helicopter's per-hour maintenance cost is usually higher than that of a fixed-wing aircraft of the same engine type, piston or turbine [22]. Purchase price and insurance follow the same direction [21].

The comparison that matters to a user, however, is cost per seat-kilometre or per tonne-kilometre, which brings in speed and capacity as well as hourly cost.

**Example 9 — Cost per seat-kilometre.** Independent estimates at 200 flight hours a year put the all-in hourly cost of a two-seat Robinson R22 at about USD 322 and that of a four-seat Cirrus SR22 at about USD 313 [23], [24]. Taking typical cruise speeds of about 178 km/h for the R22 and 339 km/h for the SR22, the cost per seat-kilometre is $322/(2 \times 178) = 0.90$ USD for the helicopter and $313/(4 \times 339) = 0.23$ USD for the airplane — a ratio of nearly four. Larger types show the same direction: the median of 35 helicopter models in the same estimates is about USD 2 890 per hour [23], close to the median for turboprops [25], but the turboprops fly roughly twice as fast with more seats. The helicopter user pays this premium for door-to-door access, and on short trips with no runway at either end the premium is worth paying. On longer trips it is not.

## Reliability and Safety

Safety comparisons between the two families are difficult because exposure, missions and operators differ so much. Helicopters spend more of their time at low level, near obstacles, in hover, and landing at unprepared sites — exactly the phases where accidents concentrate — and many of their missions (rescue, medical, police, offshore) are flown at night or in poor weather because they are urgent. Cirium's 2025 helicopter safety review recorded 180 operational accidents, 42 of them fatal, across a Western-built civil turbine fleet of just over 27 000 [6].

Two engineering points are clearer than the statistics. First, a fixed-wing aircraft that loses power can glide a long way at $L/D$ of 10–17; a helicopter can autorotate, but its glide ratio is about 3–5 and it needs a clear landing area close by. Second, a helicopter has more single-load-path, flight-critical dynamic components — main rotor hub, main gearbox, tail-rotor drive — whose failure is often catastrophic. Health and usage monitoring systems (HUMS), vibration analysis of gearboxes and bearings, and rigorous life tracking have greatly improved rotorcraft safety, but they add to cost.

# Role-by-Role Analysis

Table I summarises the analysis role by role. For each role, it names the family that dominates today and the main reason. The following sections discuss the military and civil roles in more detail.

| Role | Dominant family | Main reason |
|---|---|---|
| Airline passenger transport | Fixed wing | Speed, range, cost per seat-km |
| Air cargo and express | Fixed wing | Cost per tonne-km; ~33 % of world trade by value moves by air |
| Business and private travel over 300 km | Fixed wing | Speed, cost, comfort, pressurisation |
| Air superiority, strike, interdiction | Fixed wing | Speed, altitude, weapons load, survivability |
| Strategic bombing and long-range strike | Fixed wing | Range, payload |
| Aerial refuelling | Fixed wing | Fuel load, speed match with receivers |
| Strategic and tactical airlift | Fixed wing | Payload-range, cost per tonne-km |
| AEW&C, ISR, electronic warfare | Fixed wing | Altitude (radar horizon), endurance |
| Long-range maritime patrol and ASW | Fixed wing | Time on station at radius (Example 7) |
| Pilot training (basic, advanced) | Fixed wing | Low cost; fighter and airline pipeline |
| Agricultural spraying of large fields | Fixed wing | Coverage rate, cost per hectare |
| Large-area firefighting (water bombers) | Fixed wing, with helicopters | Load per drop and speed of return |
| Aerial survey, mapping, geophysics | Fixed wing | Long straight lines, steady platform |
| Long-endurance unmanned surveillance | Fixed wing | Endurance of 20–40 h |
| Long-range medical evacuation (> 300 km) | Fixed wing | Speed, pressurised cabin, cost |
| Tactical troop lift and air assault | Rotorcraft (tiltrotor rising) | Landing at unprepared sites |
| Casualty evacuation from point of injury | Rotorcraft | Hover, unprepared landing |
| Search and rescue, winching | Rotorcraft, with fixed-wing search | Hover; fixed wing searches large areas |
| Shipborne ASW, utility, plane guard | Rotorcraft | Deck operation without catapult |
| Offshore crew change | Rotorcraft | Platform helideck |
| Sling load, aerial crane, power lines | Rotorcraft | Hover and precise placement |
| Attack and armed reconnaissance at low level | Rotorcraft, with drones rising | Terrain masking, hover |
| Police, news, urban EMS | Rotorcraft | Short trips to unprepared sites |
| Urban air mobility | Contested (eVTOL with wings) | See Section XI |

Table: Dominant aircraft family by role, with the main reason. Roles marked "with" are shared.

Of 24 roles in Table I, 15 are dominated by fixed-wing aircraft and 8 by rotorcraft, and in most of the rotorcraft roles the deciding factor is hover or landing without a runway, not efficiency. The rotorcraft roles are real and important, but they are mainly short-range, low-speed and access-driven. That is the shape of the rotorcraft's natural territory.

# Military Air Power

## Combat Air Power

No rotorcraft can contest control of the air. Air superiority requires speed well above Mach 1, the ability to climb rapidly to 15 km, a large radar and missile load, low radar signature and long combat radius. All of these follow from fixed wings and jet engines, and none is approached by any rotorcraft. The same applies to deep strike, suppression of air defences, strategic bombing and nuclear delivery by air. The world's largest air forces continue to invest in new fixed-wing combat aircraft — sixth-generation programmes in the United States, Europe and Asia, and fifth-generation programmes such as India's AMCA — while their helicopter investments go into tactical lift, attack and naval roles.

## Enablers: Tankers, AEW&C, ISR and Airlift

The enabling fleets of modern air power are all fixed-wing. Tankers extend the range of fighters, bombers, transports and maritime patrol aircraft — and of tiltrotors and helicopters, which receive fuel from fixed-wing tankers. Airborne early warning and control aircraft carry their radars high to push back the radar horizon: the line-of-sight distance to a target at altitude $h_t$ from a radar at altitude $h_r$ is approximately

$$d \approx 4.12 \left(\sqrt{h_r} + \sqrt{h_t}\right) \text{ km} \tag{8}$$

with heights in metres. A radar at 9 000 m sees a low-flying target at 50 m to about 420 km; at 3 000 m, typical of a helicopter-borne radar, the range falls to about 255 km. Helicopter AEW exists for ships without catapults, but it is a fallback. Strategic airlift and most tactical airlift are fixed-wing because of the payload-range arithmetic of Examples 6 and 8.

## Survivability

Low, slow flight exposes helicopters to small arms, man-portable air-defence missiles and, more recently, armed drones. Recent conflicts have shown that attack and transport helicopters operating near the front line take heavy losses unless they fly very low, stay behind friendly lines and fire long-range weapons. This has pushed the attack helicopter toward stand-off weapons and teaming with drones. Fixed-wing combat aircraft face their own threats from long-range surface-to-air missiles, but their speed and altitude give them more choices about when and where to engage. Neither family is safe on a modern battlefield; the point here is that the threat environment has not favoured rotorcraft replacing fixed-wing aircraft.

## Where Armies Are Heading

The US Army, the world's largest rotorcraft operator, is replacing part of its Black Hawk fleet with the Bell MV-75, a tiltrotor developed from the V-280 Valor under the Future Long-Range Assault Aircraft (FLRAA) programme [26]. The Army describes it as able to fly "twice as far, twice as fast" as the helicopters it replaces [27], and has accelerated the programme to begin fielding in 2027 [28]. The tiltrotor gets this performance by flying on a wing in cruise. In other words, the most helicopter-intensive army in the world is moving its main assault aircraft toward a wing, not away from one.

# Civil and Commercial Aviation beyond the Airliner

## Air Cargo

Air cargo is almost entirely fixed-wing. It carries a small share of world trade by weight but about 33 % by value [29], because it is the preferred mode for high-value, time-sensitive and special-handling goods. In 2025, air cargo demand reached an all-time high of 283 billion cargo tonne-kilometres [29], and air carried more than two-thirds of the value of trade in AI-related goods such as servers and memory chips [30]. Freighters still carried nearly 58 % of international air cargo in December 2025 [31]. Rotorcraft play no part in this trade beyond the last few kilometres of a few special deliveries. At three times the energy per tonne-kilometre (Example 3), they never will.

## Business, Regional and Connectivity Flying

Business jets and turboprops connect cities 300–5 000 km apart in hours, at cost per seat-kilometre well below a helicopter's. Regional turboprops and small airplanes link remote towns, islands and hill stations to the national network. India's regional connectivity scheme, like similar schemes elsewhere, relies mainly on small fixed-wing aircraft, with helicopter routes serving a few hill and island locations where no runway can be built.

## Training

Almost every professional pilot learns to fly in a fixed-wing trainer. Light trainers are cheap to buy and operate, forgiving and tolerant of student errors. Military fighter pilots progress through basic and advanced fixed-wing trainers; the 2 610 trainers in the US military fleet alone [10] are overwhelmingly fixed-wing. Helicopter pilots form a separate, smaller pipeline. Without fixed-wing training, there would be no airline, cargo or air-force pilots.

## Agriculture, Firefighting, Survey and Medical Flights

Agricultural aviation sprays and spreads over large fields where a fixed-wing aircraft's coverage rate — hectares per hour — and low cost per hectare matter most; helicopters and, increasingly, multirotor drones serve small, irregular or hilly plots. In firefighting, amphibious scoopers and large air tankers drop thousands of litres per pass and return quickly, while helicopters with buckets and tanks provide precise drops, crew insertion and night operations close to water sources. The two are complementary: large fires use both. Aerial survey, mapping, lidar and geophysical work fly long straight lines at steady speed and altitude, which suits a fixed-wing platform. Medical evacuation over more than about 300 km is done by fixed-wing air ambulances with pressurised cabins, often with a helicopter at one or both ends.

# The Middle Ground: Tiltrotors, Compounds and eVTOL

The most interesting development of recent decades is the growth of aircraft that try to combine vertical take-off with efficient cruise. Every one of them does so by adding a wing.

## Tiltrotors

A tiltrotor lifts off on large rotors, then tilts them forward to act as propellers while a wing carries the weight. The Bell-Boeing V-22 Osprey has served since 2007; the Leonardo AW609 is the civil equivalent; and the Bell MV-75 is the US Army's next assault aircraft [27], [32]. In cruise, a tiltrotor's equivalent $L/D$ is roughly 6–8, better than a helicopter's but below a turboprop's, because its rotors are large for propellers and its wing is short and thick to fit between them. In hover its disc loading is higher than a helicopter's, so it needs more power and produces stronger downwash. It is a compromise that wins where the mission needs both vertical access and radius of 300–1 000 km — exactly the contested band in Fig. 7.

## Compound Helicopters

Compound helicopters keep a lifting rotor but add wings and propellers so that, at high speed, the rotor is slowed and off-loaded. The X3 and its successor, the Airbus Racer demonstrator, and Sikorsky's X2 and its derivatives use this approach. Speeds of 400–470 km/h are achieved, but at the cost of weight and complexity, and cruise efficiency remains below that of fixed-wing aircraft. Again, the speed comes from a wing.

## Electric Vertical Take-off and Landing

The eVTOL "air taxi" is often presented as the final victory of vertical flight. In fact the leading designs — Joby's S4, Archer's Midnight and most others aiming at more than very short trips — are winged aircraft that use tilting or separate lift rotors only for take-off and landing. The reason is battery energy.

**Example 10 — Battery energy for a 50 km air-taxi trip.** Take a 2 200 kg aircraft with six 2.9 m rotors (total disc area 39.6 m², disc loading 545 N/m²). From Eq. (1), ideal hover power is 322 kW; with $FM = 0.7$ the rotors need about 460 kW, so 3 minutes of hover and transition at the two ends use about 23 kWh. Cruising 30 minutes at 67 m/s (241 km/h) on a wing with $L/D = 12$ and propulsive efficiency 0.8 needs about 151 kW, or 75 kWh. A wingless multirotor at the same speed, with an equivalent $L/D$ of about 3.5, would need about 413 kW, or 207 kWh, for the cruise. An electric short take-off fixed-wing aircraft with $(L/D)_e = 12$ needs about 120 kW in cruise, 60 kWh, plus a few kWh for take-off and climb. Fig. 6 compares the totals: about 230, 98 and 68 kWh.

![Battery energy for the 50 km trip of Example 10. The wing reduces cruise energy by a factor of about three; removing the hover phase saves a further quarter.](fig/fig07_evtol){#fig:evtol width=100%}

With batteries storing roughly 200–300 Wh/kg at pack level, a 230 kWh pack would weigh about a tonne — half the aircraft. The wing makes the air taxi possible. Progress is real but slower than hoped: no eVTOL air taxi earned FAA type certification in 2026 [33], and Joby and Archer have moved their first US passenger operations to 2027 [34]. Whenever these aircraft enter service, they will extend vertical access into cities; they will not replace the fixed-wing aircraft that carry people and goods between cities.

# Unmanned Aircraft

The drone revolution is often counted as a rotorcraft revolution, because the most visible drones are small multirotors. Small multirotors are indeed transforming inspection, photography, crop spraying, delivery of light parcels and short-range military reconnaissance and attack. Their endurance is typically 20–60 minutes, limited by the hover physics of Eq. (1) and battery energy.

Long-endurance drones are almost all fixed-wing. Medium-altitude long-endurance (MALE) aircraft such as the MQ-9 family fly for more than a day; high-altitude long-endurance (HALE) aircraft fly above 15 km for more than 30 hours; and the long-range one-way attack drones seen in recent conflicts are small fixed-wing aircraft with piston or jet engines. A growing class of "VTOL fixed-wing" drones — quadplanes — adds lift rotors to a winged airframe for take-off and landing and then cruises on the wing, the same solution as the eVTOL. Military unmanned helicopters exist, mainly for shipborne use, but they are a small share of the drone fleet. In unmanned aviation, as in crewed aviation, endurance and range belong to the wing.

# An Indian Perspective

India's geography makes the case for both families. The Himalaya, the north-east, the Andaman and Nicobar and Lakshadweep islands and the offshore oil fields need helicopters; a large country with long distances between its cities, a long coastline and an expanding economy needs fixed-wing aircraft far more.

On the military side, the Indian Air Force's combat power, airlift and surveillance are fixed-wing: the LCA Tejas and the planned AMCA, transports from the C-17 to the C-295 now being built in India, and airborne early-warning aircraft. The Army and Air Force helicopter fleets — the ALH Dhruv, LCH Prachand, LUH and imported medium and heavy types — serve tactical lift, attack and high-altitude logistics. High-altitude logistics in Ladakh and Siachen shows the hub-and-spoke pattern in its clearest form: heavy fixed-wing transports fly troops and stores into high airfields, and helicopters carry them over the last mountain stretch to posts where no aircraft can land, operating close to the hover ceiling of Example 5. The Navy's maritime patrol depends on long-range fixed-wing aircraft, while its frigates and destroyers carry helicopters; long-endurance surveillance increasingly uses fixed-wing MALE drones.

On the civil side, India's helicopter fleet has remained small, about 300 or fewer for more than a decade [8], [9], while its airline and general-aviation fixed-wing fleets have grown rapidly. A December 2025 directive from the civil aviation regulator asked airport operators to earmark space for helicopter operations [9] — a sign that helicopters are being integrated as feeders to the fixed-wing network rather than as replacements for it.

For the aerospace industry and its engineers, the implication is that both families need sustained national capability: airframe, engine, transmission and test capability for fixed-wing aircraft and for rotorcraft. The test and certification infrastructure — gearbox endurance rigs, attitude rigs, rotor whirl towers, engine test beds — serves both, and many sub-systems such as accessory gearboxes, power take-off shafts, generators and pumps are common technologies [35].

# Energy, Environment and the Future

Aviation's environmental future is tied to energy per tonne-kilometre and per passenger-kilometre, and here the factor of three of Example 3 is decisive. Every alternative energy carrier now under development — batteries, hydrogen, sustainable aviation fuel — is more expensive or heavier per unit of energy than kerosene, which makes efficiency more valuable, not less. Battery-electric flight is practical first where trips are short; hybrid-electric and hydrogen aircraft are being designed for regional fixed-wing service, where the energy budget is tolerable. A hover-intensive aircraft spends energy that these carriers can least afford.

Noise points the same way. Rotor noise — blade-vortex interaction and the low-frequency "blade slap" — is the main barrier to helicopter operations in cities, and it is a central design driver for eVTOLs, which use many smaller, slower-turning rotors to reduce it.

Looking ahead to the 2030s and 2040s, the most likely pattern is not replacement but division of labour:

- Fixed-wing aircraft will continue to carry nearly all passengers and cargo over more than about 300 km, and to provide combat air power, enablers, training and long-endurance unmanned surveillance.
- Conventional helicopters will continue in hover-intensive and access-driven roles: rescue, offshore, medical, aerial work, shipborne and tactical lift.
- Tiltrotors and compounds will take over part of the medium-radius, vertical-access military and offshore markets.
- Electric VTOL aircraft, almost all winged, will open short-range urban and regional routes, competing partly with helicopters and partly with ground transport.
- Unmanned aircraft will multiply in both families, with multirotors for short tasks and fixed wings for range and endurance.

# A Decision Framework

The analysis can be condensed into a simple framework based on two mission parameters: the radius or stage length, and the share of the mission that truly needs hover or landing without a runway (Fig. 7). Table II gives approximate thresholds.

![Mission map. The horizontal axis is mission radius or stage length; the vertical axis is the share of the mission that needs vertical access or hover. Boundaries are approximate and depend on the aircraft, terrain and infrastructure.](fig/fig06_mission){#fig:mission .wide width=100%}

| Question | If yes | If no |
|---|---|---|
| Must the aircraft hover, winch or carry a sling load? | Rotorcraft | Continue |
| Is a runway or prepared strip available at both ends? | Fixed wing | Continue |
| Is the radius more than about 300 km? | Fixed wing to a hub, rotorcraft for the last leg; or tiltrotor | Rotorcraft |
| Is speed or time on station critical over large areas? | Fixed wing (or tiltrotor if vertical access is also needed) | Either |
| Is cost per tonne-km or per seat-km the main driver? | Fixed wing | Either |

Table: Approximate decision questions for choosing between fixed-wing aircraft and rotorcraft.

Two practical lessons follow. First, many missions that seem to need a helicopter need one only at one end; a fixed-wing aircraft for the long leg and a helicopter for the last 50–150 km is usually cheaper and faster than a helicopter for the whole trip. Second, the demand for vertical access is often a demand for infrastructure: a short airstrip can turn a helicopter mission into a fixed-wing one at a fraction of the cost per trip.

# Conclusions

1. The claim that rotorcraft have replaced fixed-wing aircraft outside the airline business is not supported by fleet data. Airplanes outnumber helicopters about eighteen to one on the US register; the world civil turbine helicopter fleet is about 24 500; and even the US military, whose fleet is 43 % rotorcraft, relies entirely on fixed-wing aircraft for combat air power, tankers, strategic airlift and most surveillance.
2. Rotorcraft did replace fixed-wing aircraft in specific roles — battlefield liaison, point-of-injury evacuation, shipborne utility, offshore support and aerial work — all of them short-range and access-driven.
3. Physics sets the boundary. A medium helicopter needs about 205 kW per tonne to hover and has an equivalent $L/D$ of about 4 in cruise; a turboprop of similar technology achieves 12–15 and a jet airliner about 17. For tasks that do not need hover, a rotorcraft spends about three times as much energy per tonne-kilometre.
4. The edgewise rotor is limited to roughly 300–330 km/h by advancing-tip compressibility and retreating-blade stall; compounds reach about 470 km/h only by adding wings and propellers. Hover ceilings fall rapidly with altitude and temperature.
5. Range, endurance and deployment follow the equivalent $L/D$: in the examples, the turboprop flies about four times as far on internal fuel, patrols for more than 6 h at a 400 km radius where the helicopter cannot reach, and moves a 20 t load over 1 500 km with a third of the flight hours and less than half of the fuel.
6. Cost per seat-kilometre for a light helicopter is about four times that of a light airplane, driven by lower speed, fewer seats and the maintenance of life-limited dynamic components.
7. Fixed wings remain indispensable for 15 of the 24 roles analysed, including air cargo (about a third of world trade by value), combat air power, refuelling, airlift, airborne early warning, maritime patrol, training, agriculture, large-scale firefighting, survey and long-endurance drones.
8. The middle ground confirms the wing's value: tiltrotors, compounds and eVTOLs all add a wing to cruise efficiently, and a wing cuts the battery energy of an air taxi by a factor of about three.
9. The future is a division of labour, not a replacement: fixed-wing aircraft for distance, speed, payload and endurance; rotorcraft for hover and access; and a growing hybrid fleet in between. National aerospace capability must therefore sustain both.

# Acknowledgement {.unnumbered}

The author acknowledges the use of Claude, a large language model (LLM) developed by Anthropic, for help with drafting, literature search, the performance models, worked examples and figures. The analysis, interpretations and any errors remain the author's responsibility.

# References {.unnumbered}

::: {.refs}
[1] K. Vijay Anand, "From section drag to mission performance: aerofoil choice across fixed-wing and rotary aircraft," Technical Paper Series, haivijayanand.github.io, Nov. 2026. [Online]. Available: https://haivijayanand.github.io/papers/airfoil-drag-aircraft-performance.html

[2] K. Vijay Anand, "Inside XROTOR: a code review of the propeller lifting-line program," Technical Paper Series, haivijayanand.github.io, Nov. 2026. [Online]. Available: https://haivijayanand.github.io/papers/xrotor-propeller-code-review.html

[3] AeroCorner, "The US has 294,988 registered aircraft, and half of them were built before 1980," 2026 (from the FAA aircraft register and FAA GA survey). [Online]. Available: https://aerocorner.com/blog/how-many-planes-are-in-the-us/

[4] "GA doing more with less," General Aviation News, Feb. 11, 2026 (FAA 2024 General Aviation and Part 135 Activity Survey). [Online]. Available: https://generalaviationnews.com/2026/02/11/ga-doing-more-with-less/

[5] Cirium Ascend Consultancy, "The helicopter market: from volatility to maturing resilience," Cirium ThoughtCloud, 2026. [Online]. Available: https://www.cirium.com/thoughtcloud/ascend-consultancy-the-helicopter-market-from-volatility-to-maturing-resilience/

[6] Cirium, "Helicopter Safety Review 2025." [Online]. Available: https://www.cirium.com/resources/helicopter-safety-review/

[7] Cirium, "Cirium helicopter forecast 2026: resilience and growth," Cirium ThoughtCloud, 2026. [Online]. Available: https://www.cirium.com/thoughtcloud/cirium-helicopter-forecast-2026-resilience-and-growth/

[8] "Civil choppers have no wind beneath their wings," Deccan Herald (opinion). [Online]. Available: https://www.deccanherald.com/opinion/civil-choppers-have-no-wind-beneath-their-wings-2762922

[9] India Strategic, report on Indian civil helicopter operations and the December 2025 DGCA circular on helicopter space at airports, 2026. [Online]. Available: https://www.indiastrategic.in/?p=86905

[10] AeroCorner, "The US military has 13,033 aircraft in 2026. More than 4 in 10 are helicopters," 2026 (from FlightGlobal World Air Forces 2026). [Online]. Available: https://aerocorner.com/blog/how-many-aircraft-does-the-us-military-have/

[11] 19FortyFive, report on the world's largest air forces drawing on FlightGlobal World Air Forces 2026, 2026. [Online]. Available: https://www.19fortyfive.com/?p=167849

[12] AeroCorner, "The largest air forces in the world," 2026. [Online]. Available: https://aerocorner.com/blog/largest-air-forces-in-the-world/

[13] SlashGear, "13 militaries with the most helicopters in service, ranked" (from FlightGlobal World Air Forces 2025). [Online]. Available: https://www.slashgear.com/1926929/military-most-helicopters-in-service-ranked

[14] MiGFlug, "The world's militaries, counted," 2026 (quoting C. Hoyle, FlightGlobal World Air Forces 2026, Nov. 13, 2025). [Online]. Available: https://migflug.com/jetflights/fr/?p=13610376

[15] J. G. Leishman, Principles of Helicopter Aerodynamics, 2nd ed. Cambridge, U.K.: Cambridge Univ. Press, 2006.

[16] J. D. Anderson, Aircraft Performance and Design. New York, NY, USA: McGraw-Hill, 1999.

[17] G. Gabrielli and T. von Kármán, "What price speed? Specific power required for propulsion of vehicles," Mechanical Engineering, vol. 72, no. 10, pp. 775–781, 1950.

[18] Bolt Flight, "Helicopter fuel cost: a comprehensive 2025 analysis," 2025. [Online]. Available: https://boltflight.com/helicopter-fuel-cost-a-comprehensive-2025-analysis/

[19] W. Johnson, Rotorcraft Aeromechanics. Cambridge, U.K.: Cambridge Univ. Press, 2013.

[20] D. P. Raymer, Aircraft Design: A Conceptual Approach, 6th ed. Reston, VA, USA: AIAA, 2018.

[21] Flying411, "Is it cheaper to own a plane or helicopter?" [Online]. Available: https://flying411.com/blog/is-it-cheaper-to-own-a-plane-or-helicopter/413

[22] AvBuyer, "Helicopter or fixed-wing aircraft?" Aug. 2021. [Online]. Available: https://issuu.com/worldaviation/docs/8_avbuyer_august_2021_1_/s/12943906

[23] CRAFT, "Helicopter operating costs by model," flycraft.com, 2026. [Online]. Available: https://www.flycraft.com/ownership-cost/helicopters

[24] CRAFT, "Operating cost calculator," flycraft.com, 2026. [Online]. Available: https://flycraft.com/listing/large/g654

[25] CRAFT, "Turboprop operating costs by model," flycraft.com, 2026. [Online]. Available: https://www.flycraft.com/ownership-cost/turboprops

[26] C. Barnett, "U.S. Army Redstone Test Center is ready for FLRAA," U.S. Army, Feb. 20, 2026. [Online]. Available: https://www.army.mil/article/290447/u_s_army_redstone_test_center_is_ready_for_flraa

[27] U.S. Army, "Twice as far, twice as fast." [Online]. Available: https://www.army.mil/article/287776/twice_as_far_twice_as_fast

[28] "Army punches its MV-75 tiltrotor program into overdrive," The War Zone, Jan. 16, 2026. [Online]. Available: https://www.twz.com/air/army-punches-its-mv-75-tiltrotor-program-into-overdrive

[29] IATA, "The value of air cargo: connecting the world." [Online]. Available: https://www.iata.org/globalassets/iata/programs/cargo/value_of_air_cargo.pdf

[30] IATA, "Air cargo enabled frontloading of $157B U.S. imports in 2025," press release summary in Supply & Demand Chain Executive, Mar. 2026. [Online]. Available: https://www.sdcexec.com/transportation/air-cargo/news/22962290/international-air-transport-association-iata-air-cargo-enabled-frontloading-of-157b-us-imports-in-2025

[31] IATA, "Air cargo market analysis, December 2025." [Online]. Available: https://www.iata.org/en/iata-repository/publications/economic-reports/air-cargo-market-analysis-december-2025

[32] "Army accelerates MV-75 tiltrotor program, accepts risk to beat the clock," SOFREP, 2026. [Online]. Available: https://sofrep.com/news/army-accelerates-mv-75-tiltrotor-program-accepts-risk-to-beat-the-clock

[33] "The year in eVTOLs: 2026 brought real routes, no fares," AIN FutureFlight, Dec. 1, 2026. [Online]. Available: https://www.ainonline.com/aviation-news/futureflight/2026-12-01/year-evtols-2026-brought-real-routes-no-fares

[34] "Joby, Archer push initial passenger operations to 2027," AVweb, Nov. 2026. [Online]. Available: https://avweb.com/aviation-news/joby-archer-initial-passenger-ops-2027/

[35] K. Vijay Anand, "Aircraft accessory gearboxes: functions, arrangements, design aspects and the more-electric future," Technical Paper Series, haivijayanand.github.io, Nov. 2026. [Online]. Available: https://haivijayanand.github.io/papers/aircraft-accessory-gearboxes.html
:::
