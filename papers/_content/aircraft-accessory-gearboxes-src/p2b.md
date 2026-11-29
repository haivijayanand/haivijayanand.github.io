
# Lubrication and Thermal Management

## Own Oil or Shared Oil

An engine-mounted AGB normally shares the engine's oil system: the engine oil tank, pressure pump and scavenge pumps are often mounted on the AGB itself and serve both the engine bearings and the gearbox. An AMAD usually has its own self-contained oil system, with its own sump, pumps, filter and cooler (Fig. 9), so that it can be removed and run independently. Generators with integral cooling (IDGs, oil-cooled VFGs) have a further separate oil circuit or share the gearbox oil.

Gas-turbine lubricants are synthetic esters specified by MIL-PRF-23699 (standard 5 cSt oils) and MIL-PRF-7808 (lower-viscosity oils for cold-start military use) [29], [30]. Their low viscosity is good for cold starts and cooling but gives thin films at gear contacts, so tooth surface finish, scuffing resistance and micropitting resistance matter more than in industrial gearboxes.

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

Additive manufacturing (AM) is entering accessory-gearbox production. In 2022 Safran Transmission Systems produced the rear case of the M88 accessory gearbox for the Rafale by AM, a part originally designed for lost-wax casting, to support the production ramp-up [6]. Leonardo Helicopters has described an AM helicopter gearbox housing designed to be crack-tolerant ("crack-proof") [22]. A patent describes a conformal AGB housing additively manufactured as part of a low-bypass engine's fan duct, with oil supply and scavenge lines built into it [23]. Worn housings are also being repaired by cold-spray metal deposition, as US naval aviation has done for gearbox housings [42].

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

Accessory gearbox gears are made by a well-established route. Forged blanks of vacuum-melted steel are turned, the teeth hobbed or shaped, and the parts carburised, quenched and tempered. Distortion is controlled by press quenching or low-pressure vacuum carburising with gas quenching. The teeth, bores and bearing journals are then ground. Gear-tooth grinding by form or generating methods achieves the accuracy (AGMA Class 13–14 or ISO grade 4–5 [31]) that high pitch-line velocities demand, and the profile and lead modifications of Section VI are ground in. Shot peening of tooth roots and fillets introduces compressive residual stress that raises bending fatigue strength, and isotropic superfinishing of the flanks reduces roughness and improves resistance to micropitting and scuffing.

Grinding must not overheat the case. Grinding burn (local tempering or re-hardening) is a classic cause of tooth fatigue failures and is checked by nital etch or Barkhausen-noise inspection. Magnetic-particle inspection finds surface cracks, and case depth and core hardness are verified on coupons processed with each heat-treatment batch.

## Housings

Cast housings are checked by radiography or computed tomography for porosity and shrinkage, pressure-tested for oil-tightness, and machined on multi-axis centres with bearing bores line-bored for alignment. Surface protection (anodising or conversion coating, primer and paint, and sealing of magnesium) is critical for corrosion life. AM housings add powder control, build-orientation and support-removal steps, hot isostatic pressing to close porosity, and more extensive CT inspection [6], [22].

## Assembly

Assembly controls bearing fits and preloads, gear backlash and pattern (checked with marking compound or by measurement), and spline fits. Every gearbox then goes through the acceptance test of Section XVII-D. Cleanliness during assembly matters a great deal: debris left in a new gearbox shows up on the chip detectors in the first hours and can be mistaken for real wear, or worse, can start real damage.

## Fire, Containment and Survivability

An engine-mounted AGB sits in a designated fire zone, so it must contain its oil and remain intact for a specified time in a fire. Magnesium housings need particular care because the metal can burn. Gearbox cases must also contain the fragments of a failed gear or bearing, and their mounts must survive engine imbalance after a fan-blade loss. For combat aircraft, survivability adds the ability to run for some time after oil loss from battle damage, and separation or redundancy so that a single hit does not remove all secondary power.

# Starting Systems

The starter must accelerate the HP spool through light-off to the speed at which the engine is self-sustaining, against the compressor's aerodynamic drag, the friction of bearings and accessories, and the inertia of the spool. Fig. 10 sketches the torque balance. Common starters are:

- **Air turbine starter (ATS):** a small turbine fed by APU bleed air, ground air or cross-bleed from a running engine. High power density and a falling torque–speed characteristic.
- **Jet fuel starter (JFS):** a small gas turbine that drives the AMAD directly, used on several fighters for self-contained starting.
- **Electric starter or starter-generator:** a machine that motors the engine through the AGB and then becomes a generator. On the 787 the VFSGs start the engines electrically, which removed the need for an APU load compressor for starting [7].
- **Cartridge and hydraulic starters:** used on some military aircraft for rapid or self-contained starts.

For the gearbox, the start is the most severe torque event in the reverse direction. The starter gear, its clutch and the input bevels see their peak torque at start initiation and at clutch engagement, and the electric start-mode torque of a starter-generator must be accounted for in the gear rating.

![Illustrative torque at the starter pad during an engine start: starter capability versus engine resisting torque. The margin between them accelerates the spool.](fig/fig10_start){#fig:start width=100%}

# Electrical Generation Through the Gearbox

## Constant Frequency and Variable Frequency

Generator electrical frequency is set by speed and pole count:

$$f = \frac{p\, n}{120} \tag{1}$$

where $p$ is the number of poles and $n$ the speed in rpm. A two-pole machine gives 400 Hz at 24 000 rpm; a four-pole machine at 12 000 rpm. An IDG holds generator speed constant through its CSD whatever the engine speed; a VF generator is geared directly to the AGB and its frequency follows the HP spool (Fig. 11). Typical VF systems operate over about 360–800 Hz [8]. Over the engine's normal operating range, HP spool speed varies by a factor of about two, which is why the VF band spans a factor of about 2.2.

![Generator frequency versus HP spool speed for a directly geared VF generator and for an IDG.](fig/fig11_freq){#fig:freq width=100%}

## Effects on the Gearbox

Moving from IDG to VF generation simplifies the gearbox interface, since the CSD differential gearing disappears, but brings new loads:

- **Higher rated power at the pad.** The 787's VFSGs are rated at 250 kVA each, two per engine [7]. That is twice the A380's 150 kVA generators and more than twice the 777's 120 kVA IDGs [8], [9].
- **Start-mode torque.** Starter-generators impose motoring torque in the reverse direction.
- **Fault torques.** A short circuit on a large synchronous machine produces a torque pulse several times rated, which the gear train and shear sections must survive.
- **Higher speeds.** Generator power density rises with speed. Honeywell, for example, advertises a 250 kW generator weighing about 75 lb with 95 % efficiency at rated load and output up to 1 400 Hz [12].

## Generation Systems Compared

Table V compares the main generation systems from the point of view of the gearbox. The trend is clear: each step removes mechanical complexity from the generator drive and moves it into power electronics, while raising the power, speed and fault energy the gearbox pad must carry.

: Electrical generation systems and their effect on the accessory gearbox

| System | Era | Gearbox interface | Effects on gearbox |
|:--|:--|:--|:--|
| DC generator / starter-generator | 1930s–today (small aircraft, helicopters) | Direct pad drive | Low power; start torque through the pad |
| CSD + generator | 1950s–1970s | CSD on pad, generator on CSD | Heavy overhung mass; CSD differential gearing |
| IDG | 1970s–2010s | Single unit on pad | Large overhung moment; IDG disconnect; shared oil heat |
| VSCF (cycloconverter / DC link) | 1970s–1990s | Generator on pad, converter remote | Wide-speed generator; electronic start possible [11] |
| VFG | 1990s–today | Generator on pad | Higher speed; frequency follows HP spool; simpler drive |
| VFSG / starter-generator | 2000s–today | Generator on pad, motoring for start | Reverse torque, high power (250 kVA), fault torques [7] |
| HVDC / embedded machines | Research and future | Pad or directly on spool | Very high speed; may bypass the AGB [24], [26] |

## How a Constant-Speed Drive Works

A CSD keeps generator speed constant as its input speed varies by about two to one. It uses a planetary differential: one input of the differential is driven mechanically from the pad, and the other by a hydraulic unit consisting of a variable-displacement pump driving a fixed- or variable-displacement motor. With the ring and carrier as inputs and the output shaft driving the generator, the output speed is

$$n_{gen} = k_1\, n_{in} + k_2\, n_{trim} \tag{18}$$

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

$$v = \frac{\pi d n}{60} = \frac{\pi \times 0.060 \times 16\,000}{60} = 50.3\ \mathrm{m/s} \tag{2}$$

which is firmly in the high-speed regime. Because every mesh in the simple chain shares the same mesh frequency,

$$f_m = \frac{Z\, n}{60} = \frac{37 \times 16\,000}{60} = 9\,867\ \mathrm{Hz} \tag{3}$$

the vibration spectrum shows a single strong mesh line and its harmonics, with sidebands at the shaft speeds of whichever gear is damaged. This makes diagnosis harder than in a gearbox with distinct mesh frequencies, because the mesh line alone does not identify which mesh is faulty.

## Example 4: Generator Drive Tooth Stresses

The 60 kVA generator of Example 1 at 12 082 rpm requires a torque of $T = 9550 \times 56.7/12\,082 = 44.8$ N·m. Rounding up to 47.7 N·m for 60 kW, a pinion of pitch diameter 50 mm carries a tangential load $F_t = 47.7/0.025 = 1\,910$ N. With face width $b = 15$ mm, module $m = 2$ mm and a Lewis form factor $Y = 0.35$, the nominal bending stress is

$$\sigma_b = \frac{F_t}{b\, m\, Y} = \frac{1\,910}{15 \times 2 \times 0.35} = 182\ \mathrm{MPa} \tag{4}$$

For contact stress with gear ratio $u = 1.5$, elasticity factor $Z_E = 189.8\ \sqrt{\mathrm{MPa}}$ and zone factor $Z_H = 2.49$:

$$\begin{aligned}\sigma_H &= Z_E Z_H \sqrt{\frac{F_t}{b\, d_1}\cdot\frac{u+1}{u}}\\ &= 189.8 \times 2.49 \times \sqrt{2.55 \times 1.67} = 974\ \mathrm{MPa}\end{aligned} \tag{5}$$

Both values are nominal. Dynamic, load-distribution and life factors, and the generator's short-circuit torque (several times rated), must be applied under ISO 6336 or AGMA 2001 [27], [28]. Even so, they show the comfortable margins that carburised gears (allowable bending around 400–500 MPa and contact around 1 400–1 500 MPa) can provide at this size.

## Example 5: Bearing DN Values

A 30 mm bore bearing on the input shaft at 16 000 rpm has DN = 30 × 16 000 = 0.48 million. A 25 mm bearing on the starter shaft at 20 414 rpm has DN = 0.51 million (Fig. 8). These values exceed typical grease limits (about 0.35 million) but are well within the capability of oil-jet lubricated bearings in aerospace steels, which run at 1–2 million or more [32].

## Example 6: Hydraulic Pad Torque

The hydraulic pump of Example 1 needs 87 kW at 5 980 rpm:

$$T = \frac{9550 \times 87}{5\,980} = 139\ \mathrm{N\,m} \tag{6}$$

That is the largest steady pad torque in the gearbox, which is why hydraulic pads have the largest splines and the most robust shear sections.

## Example 7: Heat Rejection and Oil Flow

A modern turbofan AGB transmitting 400 kW (within the 310–450 kW range of the LEAP-1B drive train [2]) at 98 % efficiency rejects 8 kW. With oil density 880 kg/m³, specific heat 2 000 J/(kg·K) and a 20 K temperature rise:

$$Q = \frac{P_{loss}}{\rho\, c_p\, \Delta T} = \frac{8\,000}{880 \times 2\,000 \times 20} = 2.27\times10^{-4}\ \mathrm{m^3/s} \tag{7}$$

or about 13.6 L/min of oil through the gearbox. The generator's own losses (5 % of 250 kVA is 12.5 kW for a large starter-generator) usually go into a separate or shared oil circuit and can exceed the gear losses.

## Example 8: PTO Shaft Critical Speed

A steel PTO tube of 50 mm outside and 46 mm inside diameter, simply supported over span $L$, has its first bending critical speed at

$$\omega_c = \frac{\pi^2}{L^2}\sqrt{\frac{E I}{\rho A}} \tag{8}$$

With $E = 205$ GPa and $\rho = 7\,850$ kg/m³, $\omega_c$ corresponds to 5 680 rpm at $L = 1.2$ m, 12 780 rpm at 0.8 m and 22 720 rpm at 0.6 m (Fig. 7). For a shaft running at 16 000 rpm with a 25 % separation margin, the span must be below about 0.64 m. Otherwise the shaft must run supercritically with damped intermediate supports, or be made of carbon fibre. A 60 × 3 mm CFRP tube with $E = 130$ GPa and $\rho = 1\,600$ kg/m³ reaches 26 790 rpm at 0.8 m.

## Example 9: Shear Neck Sizing

For the 60 kW generator pad (47.7 N·m), a shear torque of three times rated, 143 N·m, is chosen. With an ultimate tensile strength of 1 100 MPa and ultimate shear strength taken as 0.6 of that, 660 MPa, a solid neck shears at

$$d = \left(\frac{16\, T}{\pi\, \tau_u}\right)^{1/3} = \left(\frac{16 \times 143}{\pi \times 660\times10^6}\right)^{1/3} = 10.3\ \mathrm{mm} \tag{9}$$

The neck must then be checked for fatigue under normal torque fluctuations and for the stress concentration of the neck radius. Shear-torque scatter of ±10–15 % from material and dimensional tolerances must also stay below the torque that would damage the gears.

## Example 10: Starter Torque

To accelerate an HP spool of polar moment of inertia 1.5 kg·m² (illustrative) from rest to 4 500 rpm (471 rad/s) in 30 s, the average inertial torque at the spool is

$$T_{acc} = \frac{J\,\Delta\omega}{\Delta t} = \frac{1.5 \times 471}{30} = 23.6\ \mathrm{N\,m} \tag{10}$$

Compressor drag and accessory loads typically need as much again or more, so the starter must deliver about 50–60 N·m at the spool. With a starter pad turning 2.5 times faster than the spool, about 20–24 N·m is needed at the pad, falling as the engine fires. The gear train must also carry the clutch-engagement impact torque, which can be several times the steady value if the starter engages while the spool is turning.

## Example 11: Generator Speed for a VF Band

A four-pole VF generator required to cover 360–800 Hz must turn at

$$n = \frac{120 f}{p} = 10\,800\ \text{to}\ 24\,000\ \mathrm{rpm} \tag{11}$$

a speed ratio of 2.22. If the HP spool's operating range is 45–100 % of maximum speed, the generator pad ratio is fixed by the top speed: 24 000 rpm at 100 %, giving 10 800 rpm at 45 %. Any lower operating speed, for example during descent at flight idle, drops the frequency below 360 Hz and must be handled by load management or a higher idle.

## Example 12: Efficiency of the Full Drive Chain

On a fan-case AGB the power passes through the IGB bevel mesh, the TGB bevel mesh and typically two to four spur meshes before reaching a pad. With bevel meshes at 98.5 % and spur meshes at 99.2 % (bearing and churning losses included), a path with two bevels and three spur meshes has

$$\eta = 0.985^2 \times 0.992^3 = 0.947 \tag{12}$$

At 400 kW, about 21 kW is lost along the chain, more than the gears alone suggest. This explains the interest in short drive paths, direct-drive generators and LP-spool generators (Section XXII).

## Example 13: Overhung Moment of a Generator

A 45 kg generator whose centre of gravity is 0.20 m from the pad face, under a design load factor of 9 g (manoeuvre plus vibration margin), applies

$$M = 45 \times 9.81 \times 9 \times 0.20 = 795\ \mathrm{N\,m} \tag{14}$$

to its pad. That is about seventeen times the generator's drive torque in Example 4, so the pad flange, bolts and case wall around the pad are often sized by overhung moment rather than by torque. A steady bracket that carries part of this moment must not over-constrain the generator against thermal growth.

## Example 14: Generator Short-Circuit Torque

During a three-phase short circuit, a synchronous generator's electromagnetic torque can briefly reach several times rated torque, typically 3–6 times depending on reactances. For the 47.7 N·m generator of Example 4, a factor of 5 gives about 240 N·m, well above the 143 N·m shear torque chosen in Example 9. This is the classic conflict in sizing shear necks: the fault torque lasts only milliseconds and is partly absorbed by the quill shaft's torsional compliance and the rotor's inertia, so the neck must be checked dynamically rather than against the peak torque.

A simple torsional model treats the generator rotor (inertia $J_g$) on the quill shaft (stiffness $k$). The quill's natural frequency is

$$f_n = \frac{1}{2\pi}\sqrt{\frac{k}{J_g}} \tag{15}$$

With $k = 5\,000$ N·m/rad and $J_g = 0.02$ kg·m², $f_n = 80$ Hz, a period of 12.5 ms. A fault torque pulse much shorter than this is attenuated at the shear neck; one longer than this is transmitted with possible dynamic overshoot up to twice the step value. Choosing quill stiffness is therefore as important as choosing the neck diameter.

## Example 15: Windage Loss of a Fast Gear

Windage loss of a gear rotating in an oil-air mist rises roughly with the cube of speed and the fifth power of diameter (Dudley-type correlation):

$$P_w \propto \rho_{mix}\, n^3\, d^5 \tag{16}$$

Doubling the speed of a gear multiplies its windage loss by about eight; increasing its diameter by 15 % doubles it. For the input gear of Example 3 (60 mm, 16 000 rpm), windage is small, but for a 150 mm starter-generator drive gear at 24 000 rpm it can reach several kilowatts unless the gear is shrouded and the cavity is kept free of oil. This is why high-speed generator drives are shrouded and scavenged aggressively.

## Example 16: Reliability of a Series of Accessories

If the gearbox itself has a failure rate of 20 per million hours and each of six accessories has 100 per million hours, the drive system (all must work) has

$$\lambda = 20 + 6 \times 100 = 620\ \text{per}\ 10^6\ \mathrm{h}, \qquad MTBF = 1\,613\ \mathrm{h} \tag{17}$$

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
