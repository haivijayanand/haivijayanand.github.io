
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
