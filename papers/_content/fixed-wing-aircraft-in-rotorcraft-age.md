<style>
.tcap{font-family:Inter,system-ui,sans-serif;font-size:13.5px;color:var(--ink-soft);margin:22px auto 6px}
.eqn{text-align:center;font-size:1.05em;margin:14px 0;overflow-x:auto}
</style>

## Abstract

<p>It is often said that, apart from passenger airliners, rotorcraft have largely replaced fixed-wing aircraft. This paper tests that claim against fleet data and against the physics of lift, and then examines, role by role, where fixed-wing aircraft remain necessary. Fleet data do not support the claim. The United States register holds about 266 000 crewed airplanes against about 15 000 helicopters; the world's civil turbine helicopter fleet is roughly 24 500; and even in the US military, the most helicopter-rich force in the world, rotorcraft are 43 % of the fleet while every combat jet, tanker, strategic transport and nearly every surveillance aircraft has a wing. What rotorcraft did replace are short-range roles that need hover or an unprepared landing site: battlefield liaison and observation, casualty evacuation, shipborne utility and anti-submarine work, offshore crew change and rescue. The paper explains why the boundary lies where it does. Momentum theory and simple performance models show that a medium helicopter needs about 205 kW per tonne to hover and achieves an equivalent lift-to-drag ratio of about 4, whereas a turboprop of similar technology cruises at 12–15 and a jet airliner at about 17. The edgewise rotor is held below roughly 300–330 km/h by advancing-tip compressibility and retreating-blade stall; hover ceilings fall quickly with altitude; vibration and life-limited dynamic components raise maintenance cost. Ten worked examples quantify hover power, cruise power, specific energy, tip Mach number, hover ceiling, range, surveillance time on station, deployment effort, cost per seat-kilometre and the battery energy of electric air taxis. Fixed wings are shown to be indispensable for combat air power, aerial refuelling, strategic and tactical airlift, airborne early warning, maritime patrol, air cargo (about a third of world trade by value), training, agriculture, large-scale firefighting, long-range medical evacuation, survey and nearly all long-endurance drones. The emerging middle ground — tiltrotors, compound helicopters and electric vertical take-off aircraft — strengthens rather than weakens the case for the wing, since each of these adds a wing to cruise efficiently. The paper closes with an Indian perspective and a decision framework based on mission radius and the share of the mission that truly needs vertical access.</p>

<p><b>Index Terms</b>—Fixed-wing aircraft, rotorcraft, helicopter performance, momentum theory, equivalent lift-to-drag ratio, advance ratio, hover ceiling, Breguet range, tiltrotor, compound helicopter, eVTOL, air power, air cargo, mission analysis.</p>

## 1. Introduction

<p>Since Igor Sikorsky’s VS-300 flew in 1939, the helicopter has grown from a curiosity into one of the most useful machines in aviation. It lands on ships, hospital roofs, oil platforms, mountain ledges and forest clearings; it hovers to winch a survivor out of the sea; it lifts a transmission tower into place; and it carries soldiers into places no runway will ever reach. Its rise has been so visible that a common impression has formed: that apart from the passenger airliner, the rotorcraft has taken over most of the jobs fixed-wing aircraft used to do, and that the future of non-airline aviation is vertical.</p>

<p>This paper examines that impression critically. It asks two questions. First, is it true — have rotorcraft actually replaced fixed-wing aircraft outside the airline business? Second, wherever fixed-wing aircraft remain, is that a matter of habit and legacy, or are there physical and economic reasons that will keep them there? The answers matter to anyone who plans fleets, funds aircraft programmes or trains engineers, because the two families draw on different technologies, industries and skills.</p>

<p>The paper’s aims are to:</p>

<ol type="1">
<li>Test the replacement premise against fleet data from civil registers and military directories (Section 2).</li>
<li>Explain the physics that separates the two families: how wings and rotors make lift and what that costs in power (Section 3), why the edgewise rotor has a speed ceiling (Section 4), and how altitude and climate affect each (Section 5).</li>
<li>Compare range, endurance, deployment, cost, maintenance and safety, with worked examples (Sections 6–7).</li>
<li>Analyse every major role, military and civil, to identify where the wing is indispensable, where the rotor is, and where they compete (Sections 8–10).</li>
<li>Assess the hybrid middle ground — tiltrotors, compound helicopters and electric vertical take-off and landing (eVTOL) aircraft — and unmanned aircraft (Sections 11–12).</li>
<li>Give an Indian perspective, a view of energy and the future, and a decision framework (Sections 13–15).</li>
</ol>

<p>It follows the author’s earlier papers on aerofoil drag across fixed-wing and rotary aircraft [1] and on the XROTOR propeller code [2], and uses the same simple, transparent performance models. All numbers in the worked examples are representative and illustrative; they describe classes of aircraft, not any particular type or programme. Fleet and market figures come from the public sources cited.</p>

## 2. Testing the Premise

### 2.1 What the Fleet Numbers Say

<p>If rotorcraft had replaced fixed-wing aircraft outside the airline business, the world’s general-aviation and military fleets would by now be dominated by helicopters. They are not.</p>

<p>The largest civil register, that of the United States, holds 294 988 crewed aircraft, of which 266 463 are airplanes and 15 124 are helicopters [3] — about eighteen airplanes for every helicopter (Fig. 1(a)). The Federal Aviation Administration’s activity survey counted 213 756 general-aviation and air-taxi aircraft that actually flew in 2024; piston-engine airplanes alone numbered 138 960 and flew more than half of all general-aviation hours [4]. Worldwide, the civil turbine helicopter fleet stood at about 24 500 at the end of 2025 and has grown at about 1.5 % a year over the past decade [5]; a broader count of Western-built civil and government turbine helicopters gives just over 27 000 [6]. These are useful, growing fleets, but they are an order of magnitude smaller than the fixed-wing general-aviation fleet, and they are not growing fast enough to replace it. Cirium forecasts about 7 640 new civil turbine helicopter deliveries over 2026–2035, with 53 % of them replacing existing helicopters rather than adding to the fleet [7].</p>

<p>India shows the same pattern more starkly. Its civil helicopter fleet has never exceeded about 300 aircraft, a peak reached in 2011 [8]; about 35 helicopters were inducted in 2025, nearly a third of them as replacements [9]. India’s airlines alone operate several times that number of fixed-wing aircraft, before counting non-scheduled, flying-training and state fixed-wing fleets.</p>

<div class="figrow one"><figure id="fig-1"><a class="zoom" href="img/fixed-wing-aircraft-in-rotorcraft-age/fig01_fleet.png" target="_blank" rel="noopener"><img src="img/fixed-wing-aircraft-in-rotorcraft-age/fig01_fleet.png" alt="(a) Crewed aircraft on the US civil register [3]. (b) US military fleet by role from the World Air Forces 2026 directory [10]; “helicopters and tiltro" loading="lazy" style="background:#fff;width:100%;max-width:100%"></a><figcaption><b>Figure 1.</b> (a) Crewed aircraft on the US civil register [3]. (b) US military fleet by role from the World Air Forces 2026 directory [10]; “helicopters and tiltrotors” covers all non-training rotorcraft. Training helicopters are counted under trainers.<span class="credit">Chart by the author</span></figcaption></figure></div>

### 2.2 The Military Picture

<p>The strongest case for the premise comes from armies. FlightGlobal’s World Air Forces 2026 directory, with fleet data drawn on 1 October 2025, counts just over 52 000 in-service military aircraft across 161 nations [11]. The United States accounts for 13 033 of them, and 5 567 of those are helicopters and tiltrotors — 43 % of its fleet, against 2 718 combat aircraft, 2 610 trainers, 917 transports, 611 special-mission aircraft and 610 tankers [10] (Fig. 1(b)). The US Army operates almost entirely rotorcraft: about 94 % of its roughly 4 300 aircraft are rotary-wing [12]. Many large militaries, India and South Korea among them, have more combat helicopters than combat jets [13].</p>

<p>But this is a story of addition, not replacement. Armies adopted helicopters for jobs that fixed-wing aircraft never did well: moving troops and supplies to places without runways, evacuating casualties from the point of injury, and attacking armour from low level while hiding behind terrain. Meanwhile every combat aircraft, bomber, tanker and strategic transport in the same directory has a wing. The US share of tankers alone — 75 % of the world total [14] — shows how much fixed-wing capacity the most helicopter-rich force still finds necessary. The directory does not count unmanned aircraft [14]; if it did, the fixed-wing share would rise further, since nearly all long-endurance military drones are fixed-wing (Section 12).</p>

### 2.3 Where Rotorcraft Did Replace Fixed Wing

<p>The premise is not baseless. In several roles, rotorcraft genuinely displaced fixed-wing aircraft over the past seventy years:</p>

<ul>
<li><strong>Battlefield liaison and observation.</strong> Light airplanes such as the Piper Cub derivatives and Cessna L-19 Bird Dog were replaced in most armies by light helicopters, which can land beside a command post.</li>
<li><strong>Casualty evacuation from the front line.</strong> The helicopter replaced the light ambulance airplane for the first leg of evacuation, because it can land at the point of injury.</li>
<li><strong>Shipborne utility, anti-submarine and rescue flights.</strong> Small catapult floatplanes on cruisers were replaced by helicopters operating from frigate decks.</li>
<li><strong>Offshore crew change and short-range rescue.</strong> Helicopters serve oil and gas platforms, wind farms and coastal rescue, where there is no alternative but a boat.</li>
<li><strong>Aerial crane, power-line and construction work.</strong> Sling loads and precise placement need hover.</li>
<li><strong>Police, news and urban air ambulance.</strong> Short trips to unprepared sites in cities favour rotorcraft.</li>
</ul>

<p>The common features are short distance (typically under 200–300 km), the need to hover or land without a runway, and a willingness to pay more per kilometre for that access. These features define the rotorcraft’s natural territory, and the rest of this paper explains why that territory has firm physical boundaries.</p>

## 3. The Physics of Lift: Wings versus Rotors

### 3.1 Two Ways to Push Air Down

<p>Every aircraft stays up by pushing air downward. Newton’s laws require that the downward momentum given to the air each second equals the aircraft’s weight. The power needed depends on how much air is handled: lifting a weight by accelerating a small mass of air to a high velocity costs more power than accelerating a large mass of air to a low velocity, because the kinetic energy left in the air rises with the square of the induced velocity while momentum rises only linearly. This one principle explains most of the difference between rotors and wings [15].</p>

<p>A hovering rotor handles only the air that passes through its disc. Momentum theory gives the ideal induced velocity and power in hover as</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>v</mi><mi>h</mi></msub><mo>=</mo><msqrt><mfrac><mi>T</mi><mrow><mn>2</mn><mi>ρ</mi><mi>A</mi></mrow></mfrac></msqrt><mo>,</mo><mspace width="2.0em"></mspace><msub><mi>P</mi><mi>i</mi></msub><mo>=</mo><mi>T</mi><mspace width="0.167em"></mspace><msub><mi>v</mi><mi>h</mi></msub><mo>=</mo><mfrac><msup><mi>T</mi><mrow><mn>3</mn><mi>/</mi><mn>2</mn></mrow></msup><msqrt><mrow><mn>2</mn><mi>ρ</mi><mi>A</mi></mrow></msqrt></mfrac><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>1</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">v_h = \sqrt{\frac{T}{2\rho A}} , \qquad P_{i} = T\, v_h = \frac{T^{3/2}}{\sqrt{2 \rho A}} \qquad\qquad (1)</annotation></semantics></math></p>

<p>where <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>T</mi><annotation encoding="application/x-tex">T</annotation></semantics></math> is the thrust (equal to the weight <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>W</mi><annotation encoding="application/x-tex">W</annotation></semantics></math> in hover), <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>ρ</mi><annotation encoding="application/x-tex">\rho</annotation></semantics></math> the air density and <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>A</mi><annotation encoding="application/x-tex">A</annotation></semantics></math> the disc area. The ratio <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>T</mi><mi>/</mi><mi>A</mi></mrow><annotation encoding="application/x-tex">T/A</annotation></semantics></math> is the disc loading. Real rotors also lose power to blade profile drag, tip losses and swirl; the figure of merit <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>F</mi><mi>M</mi></mrow><annotation encoding="application/x-tex">FM</annotation></semantics></math>, the ratio of ideal to actual rotor power, is typically 0.70–0.78 for a well-designed main rotor [15]. The tail rotor and transmission take another 10–15 %.</p>

<p>A wing in forward flight handles a much larger stream of air: approximately the air passing through a circle whose diameter is the wingspan, moving at the flight speed <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>V</mi><annotation encoding="application/x-tex">V</annotation></semantics></math>. Its induced drag and the corresponding power are</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>D</mi><mi>i</mi></msub><mo>=</mo><mfrac><msup><mi>W</mi><mn>2</mn></msup><mrow><mi>q</mi><mspace width="0.167em"></mspace><mi>π</mi><msup><mi>b</mi><mn>2</mn></msup><mi>e</mi></mrow></mfrac><mo>,</mo><mspace width="2.0em"></mspace><msub><mi>P</mi><mi>i</mi></msub><mo>=</mo><msub><mi>D</mi><mi>i</mi></msub><mi>V</mi><mo>=</mo><mfrac><mrow><mn>2</mn><msup><mi>W</mi><mn>2</mn></msup></mrow><mrow><mi>ρ</mi><mi>V</mi><mi>π</mi><msup><mi>b</mi><mn>2</mn></msup><mi>e</mi></mrow></mfrac><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>2</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">D_i = \frac{W^2}{q\, \pi b^2 e} , \qquad P_i = D_i V = \frac{2 W^2}{\rho V \pi b^2 e} \qquad\qquad (2)</annotation></semantics></math></p>

<p>where <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>q</mi><mo>=</mo><mfrac displaystyle="false"><mn>1</mn><mn>2</mn></mfrac><mi>ρ</mi><msup><mi>V</mi><mn>2</mn></msup></mrow><annotation encoding="application/x-tex">q = \tfrac{1}{2}\rho V^2</annotation></semantics></math> is the dynamic pressure, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>b</mi><annotation encoding="application/x-tex">b</annotation></semantics></math> the span and <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>e</mi><annotation encoding="application/x-tex">e</annotation></semantics></math> the span efficiency factor. Because <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>V</mi><annotation encoding="application/x-tex">V</annotation></semantics></math> appears in the denominator, the faster a wing flies, the cheaper its lift becomes, until profile and parasite drag, which rise with <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msup><mi>V</mi><mn>3</mn></msup><annotation encoding="application/x-tex">V^3</annotation></semantics></math>, take over. The total drag polar is</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>C</mi><mi>D</mi></msub><mo>=</mo><msub><mi>C</mi><mrow><mi>D</mi><mn>0</mn></mrow></msub><mo>+</mo><mfrac><msubsup><mi>C</mi><mi>L</mi><mn>2</mn></msubsup><mrow><mi>π</mi><mspace width="0.167em"></mspace><mi>A</mi><mi>R</mi><mspace width="0.167em"></mspace><mi>e</mi></mrow></mfrac><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>3</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">C_D = C_{D0} + \frac{C_L^2}{\pi\, AR\, e} \qquad\qquad (3)</annotation></semantics></math></p>

<p>with <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>A</mi><mi>R</mi><mo>=</mo><msup><mi>b</mi><mn>2</mn></msup><mi>/</mi><mi>S</mi></mrow><annotation encoding="application/x-tex">AR = b^2/S</annotation></semantics></math> the aspect ratio and <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>S</mi><annotation encoding="application/x-tex">S</annotation></semantics></math> the wing area [16]. The maximum lift-to-drag ratio <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>L</mi><mi>/</mi><mi>D</mi></mrow><annotation encoding="application/x-tex">L/D</annotation></semantics></math> of practical wings lies between about 10 (light airplanes) and 20 (long-range airliners), and above 40 for high-performance gliders.</p>

<p>A helicopter in forward flight behaves in part like a wing: its rotor tilts and handles a larger stream of air, so induced power falls sharply from hover to about 120–150 km/h. But the rotor blades still spin at full speed, their profile drag rises with forward speed, and the fuselage, hub and landing gear add large parasite drag. The total power curve is therefore the familiar “bucket” of Fig. 2.</p>

<div class="figrow one"><figure id="fig-2"><a class="zoom" href="img/fixed-wing-aircraft-in-rotorcraft-age/fig02_power.png" target="_blank" rel="noopener"><img src="img/fixed-wing-aircraft-in-rotorcraft-age/fig02_power.png" alt="Shaft power per tonne of gross weight against true airspeed for the representative 11 t helicopter and 23 t twin-turboprop of Examples 1–3. The turbop" loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 2.</b> Shaft power per tonne of gross weight against true airspeed for the representative 11 t helicopter and 23 t twin-turboprop of Examples 1–3. The turboprop curves begin near its stall speed; it cannot fly slower.<span class="credit">Chart by the author</span></figcaption></figure></div>

### 3.2 Equivalent Lift-to-Drag Ratio

<p>To compare aircraft that make lift differently, it is convenient to define an equivalent lift-to-drag ratio from the shaft power <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>P</mi><annotation encoding="application/x-tex">P</annotation></semantics></math> needed to fly at speed <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>V</mi><annotation encoding="application/x-tex">V</annotation></semantics></math>:</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mrow><mo form="prefix" stretchy="true">(</mo><mfrac><mi>L</mi><mi>D</mi></mfrac><mo form="postfix" stretchy="true">)</mo></mrow><mi>e</mi></msub><mo>=</mo><mfrac><mrow><mi>W</mi><mi>V</mi></mrow><mi>P</mi></mfrac><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>4</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">\left(\frac{L}{D}\right)_e = \frac{W V}{P} \qquad\qquad (4)</annotation></semantics></math></p>

<p>This is the weight carried per unit of shaft power per unit speed, and it folds in the propulsive efficiency of a propeller or the losses of a rotor and its tail rotor. In 1950, Gabrielli and von Kármán plotted the inverse of this ratio — specific resistance — for vehicles from bicycles to aircraft, and the chart is still the clearest statement of what different machines cost to move [17]. Fig. 3 shows the equivalent <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>L</mi><mi>/</mi><mi>D</mi></mrow><annotation encoding="application/x-tex">L/D</annotation></semantics></math> computed from the models of this paper, with representative points for other classes.</p>

<div class="figrow one"><figure id="fig-3"><a class="zoom" href="img/fixed-wing-aircraft-in-rotorcraft-age/fig03_lde.png" target="_blank" rel="noopener"><img src="img/fixed-wing-aircraft-in-rotorcraft-age/fig03_lde.png" alt="Equivalent lift-to-drag ratio W V / P WV/P against cruise speed. Curves are from the models of Examples 2–3; markers are representative values for air" loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 3.</b> Equivalent lift-to-drag ratio <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>W</mi><mi>V</mi><mi>/</mi><mi>P</mi></mrow><annotation encoding="application/x-tex">WV/P</annotation></semantics></math> against cruise speed. Curves are from the models of Examples 2–3; markers are representative values for aircraft classes, collected from textbook and manufacturer data, and are illustrative only.<span class="credit">Chart by the author</span></figcaption></figure></div>

### 3.3 Worked Examples: Hover and Cruise Power

<p>The models used throughout this paper are deliberately simple and their inputs are stated so that a reader can reproduce every number. The helicopter is an 11 t medium-lift class machine with a 21.3 m main rotor, tip speed 215 m/s, solidity 0.09, blade profile drag coefficient 0.011, equivalent flat-plate drag area 2.5 m², induced-power factor 1.15 and a combined tail-rotor and transmission efficiency of 0.85. The fixed-wing aircraft is a 23 t twin-turboprop tactical transport with a 59 m² wing of 25.8 m span, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>C</mi><mrow><mi>D</mi><mn>0</mn></mrow></msub><mo>=</mo><mn>0.028</mn></mrow><annotation encoding="application/x-tex">C_{D0} = 0.028</annotation></semantics></math>, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>e</mi><mo>=</mo><mn>0.8</mn></mrow><annotation encoding="application/x-tex">e = 0.8</annotation></semantics></math> and propeller efficiency 0.82.</p>

<p><strong>Example 1 — Hover power.</strong> For <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>W</mi><mo>=</mo><mn>11</mn><mspace width="0.167em"></mspace><mn>000</mn><mo>×</mo><mn>9.81</mn><mo>=</mo><mn>107.9</mn></mrow><annotation encoding="application/x-tex">W = 11\,000 \times 9.81 = 107.9</annotation></semantics></math> kN and <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>A</mi><mo>=</mo><mi>π</mi><msup><mrow><mo form="prefix" stretchy="true">(</mo><mn>21.3</mn><mo form="postfix" stretchy="true">)</mo></mrow><mn>2</mn></msup><mi>/</mi><mn>4</mn><mo>=</mo><mn>356</mn></mrow><annotation encoding="application/x-tex">A = \pi (21.3)^2/4 = 356</annotation></semantics></math> m², the disc loading is 303 N/m². At sea level Eq. (1) gives <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>v</mi><mi>h</mi></msub><mo>=</mo><mn>11.1</mn></mrow><annotation encoding="application/x-tex">v_h = 11.1</annotation></semantics></math> m/s and an ideal induced power of 1 200 kW. With <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>F</mi><mi>M</mi><mo>=</mo><mn>0.75</mn></mrow><annotation encoding="application/x-tex">FM = 0.75</annotation></semantics></math>, the main rotor needs 1 600 kW, and with tail rotor and transmission losses the engines must deliver about 2 250 kW — about 205 kW per tonne of aircraft. A fixed-wing aircraft cannot hover at all; that inability is the price it pays for the efficiency shown next.</p>

<p><strong>Example 2 — Cruise power at equal technology.</strong> The helicopter’s minimum power occurs near 135 km/h at about 1 295 kW; at a typical cruise speed of 216 km/h (60 m/s) it needs about 1 550 kW, or 141 kW per tonne. The turboprop cruising at 6 000 m and 468 km/h (130 m/s) has <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>q</mi><mo>=</mo><mn>5</mn><mspace width="0.167em"></mspace><mn>574</mn></mrow><annotation encoding="application/x-tex">q = 5\,574</annotation></semantics></math> Pa, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>C</mi><mi>L</mi></msub><mo>=</mo><mn>0.686</mn></mrow><annotation encoding="application/x-tex">C_L = 0.686</annotation></semantics></math>, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>C</mi><mi>D</mi></msub><mo>=</mo><mn>0.0446</mn></mrow><annotation encoding="application/x-tex">C_D = 0.0446</annotation></semantics></math> from Eq. (3) and <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>L</mi><mi>/</mi><mi>D</mi><mo>=</mo><mn>15.4</mn></mrow><annotation encoding="application/x-tex">L/D = 15.4</annotation></semantics></math>; its shaft power is about 2 325 kW, or 101 kW per tonne. The fixed-wing aircraft therefore needs about 30 % less power per tonne while flying more than twice as fast.</p>

<p><strong>Example 3 — Energy per tonne-kilometre.</strong> From Eq. (4), the helicopter’s equivalent <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>L</mi><mi>/</mi><mi>D</mi></mrow><annotation encoding="application/x-tex">L/D</annotation></semantics></math> at 216 km/h is <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>107.9</mn><mo>×</mo><mn>60</mn><mi>/</mi><mn>1</mn><mspace width="0.167em"></mspace><mn>550</mn><mo>=</mo><mn>4.2</mn></mrow><annotation encoding="application/x-tex">107.9 \times 60 / 1\,550 = 4.2</annotation></semantics></math>, and the turboprop’s at 468 km/h and 6 000 m is <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>225.6</mn><mo>×</mo><mn>130</mn><mi>/</mi><mn>2</mn><mspace width="0.167em"></mspace><mn>325</mn><mo>=</mo><mn>12.6</mn></mrow><annotation encoding="application/x-tex">225.6 \times 130 / 2\,325 = 12.6</annotation></semantics></math>. Expressed as shaft energy per tonne of gross weight per kilometre, the helicopter needs <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1</mn><mspace width="0.167em"></mspace><mn>550</mn><mi>/</mi><mrow><mo form="prefix" stretchy="true">(</mo><mn>11</mn><mo>×</mo><mn>216</mn><mo form="postfix" stretchy="true">)</mo></mrow><mo>=</mo><mn>0.65</mn></mrow><annotation encoding="application/x-tex">1\,550/(11 \times 216) = 0.65</annotation></semantics></math> kWh/(t·km) and the turboprop <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>2</mn><mspace width="0.167em"></mspace><mn>325</mn><mi>/</mi><mrow><mo form="prefix" stretchy="true">(</mo><mn>23</mn><mo>×</mo><mn>468</mn><mo form="postfix" stretchy="true">)</mo></mrow><mo>=</mo><mn>0.22</mn></mrow><annotation encoding="application/x-tex">2\,325/(23 \times 468) = 0.22</annotation></semantics></math> kWh/(t·km). For any task that does not need hover, the rotorcraft spends about three times as much energy to move each tonne the same distance.</p>

<p>The ratio of three in Example 3 is not a feature of the particular numbers chosen. It follows from the larger air mass handled by a wing at speed and from the profile drag of a spinning rotor, and it appears throughout published comparisons. Owners of light aircraft see it directly: a light airplane may burn 10–12 US gallons per hour where a comparable piston helicopter burns 15–20 [18], while also flying faster.</p>

## 4. The Speed Ceiling of the Edgewise Rotor

### 4.1 Advancing and Retreating Blades

<p>A helicopter rotor in forward flight is edgewise to the airflow. On the advancing side, the blade’s rotational speed <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Ω</mi><mi>R</mi></mrow><annotation encoding="application/x-tex">\Omega R</annotation></semantics></math> adds to the flight speed <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>V</mi><annotation encoding="application/x-tex">V</annotation></semantics></math>; on the retreating side it subtracts. The non-dimensional advance ratio is</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>μ</mi><mo>=</mo><mfrac><mi>V</mi><mrow><mi>Ω</mi><mi>R</mi></mrow></mfrac><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>5</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">\mu = \frac{V}{\Omega R} \qquad\qquad (5)</annotation></semantics></math></p>

<p>and the Mach number at the advancing tip is</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>M</mi><mrow><mi>a</mi><mi>t</mi></mrow></msub><mo>=</mo><mfrac><mrow><mi>Ω</mi><mi>R</mi><mo>+</mo><mi>V</mi></mrow><mi>a</mi></mfrac><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>6</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">M_{at} = \frac{\Omega R + V}{a} \qquad\qquad (6)</annotation></semantics></math></p>

<p>where <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>a</mi><annotation encoding="application/x-tex">a</annotation></semantics></math> is the speed of sound [15], [19]. Two limits close in as speed rises (Fig. 4):</p>

<ul>
<li><strong>Advancing-tip compressibility.</strong> As <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>M</mi><mrow><mi>a</mi><mi>t</mi></mrow></msub><annotation encoding="application/x-tex">M_{at}</annotation></semantics></math> approaches about 0.9, shock waves form on the advancing tip, drag and noise rise sharply, and pitching moments grow. The rotor speed cannot simply be reduced to compensate, because lift in hover depends on <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Ω</mi><mi>R</mi></mrow><annotation encoding="application/x-tex">\Omega R</annotation></semantics></math>.</li>
<li><strong>Retreating-blade stall and reverse flow.</strong> On the retreating side the blade must produce the same lift (to keep the rolling moment balanced) at much lower relative speed, so it flies at high angle of attack and stalls. Inboard, a circle of diameter <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>μ</mi><mi>R</mi></mrow><annotation encoding="application/x-tex">\mu R</annotation></semantics></math> sees air flowing from the trailing edge to the leading edge. Practical conventional rotors stay below <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>μ</mi><mo>≈</mo><mn>0.4</mn></mrow><annotation encoding="application/x-tex">\mu \approx 0.4</annotation></semantics></math>–0.5.</li>
</ul>

<div class="figrow one"><figure id="fig-4"><a class="zoom" href="img/fixed-wing-aircraft-in-rotorcraft-age/fig04_tip.png" target="_blank" rel="noopener"><img src="img/fixed-wing-aircraft-in-rotorcraft-age/fig04_tip.png" alt="Advancing-tip Mach number and advance ratio against forward speed for a rotor with 215 m/s tip speed at sea level, with the conventional-helicopter re" loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 4.</b> Advancing-tip Mach number and advance ratio against forward speed for a rotor with 215 m/s tip speed at sea level, with the conventional-helicopter record (Westland Lynx, 1986) and the compound Eurocopter X3 (2013) marked.<span class="credit">Chart by the author</span></figcaption></figure></div>

<p><strong>Example 4 — Tip Mach at 324 km/h.</strong> For <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>Ω</mi><mi>R</mi><mo>=</mo><mn>215</mn></mrow><annotation encoding="application/x-tex">\Omega R = 215</annotation></semantics></math> m/s and <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>V</mi><mo>=</mo><mn>90</mn></mrow><annotation encoding="application/x-tex">V = 90</annotation></semantics></math> m/s (324 km/h) at sea level, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>M</mi><mrow><mi>a</mi><mi>t</mi></mrow></msub><mo>=</mo><mn>305</mn><mi>/</mi><mn>340</mn><mo>=</mo><mn>0.90</mn></mrow><annotation encoding="application/x-tex">M_{at} = 305/340 = 0.90</annotation></semantics></math> and <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>μ</mi><mo>=</mo><mn>0.42</mn></mrow><annotation encoding="application/x-tex">\mu = 0.42</annotation></semantics></math>. The reverse-flow circle on the retreating side extends to 42 % of the blade radius. Both limits are reached together, which is why the cruise speeds of conventional helicopters cluster at 230–300 km/h and why their maximum speeds are about 300–330 km/h.</p>

### 4.2 Records and the Price of Speed

<p>The absolute speed record for a conventional helicopter, set by a modified Westland Lynx with special BERP blade tips in 1986, is about 401 km/h. The Eurocopter X3 compound, with wings and propellers to off-load the rotor, reached about 472 km/h in 2013, and Sikorsky’s X2 coaxial demonstrator about 460 km/h in 2010. By contrast, a turboprop transport cruises at 450–650 km/h and a jet at 800–950 km/h without any special effort. Fixed-wing aircraft escaped the sound barrier in 1947; the edgewise rotor has not escaped 500 km/h in eighty years.</p>

<p>Speed matters beyond time saved. Fixed costs — crew, insurance, depreciation — are paid per hour, so cost per kilometre falls with speed. A faster aircraft also covers more area per hour on search, surveillance or firefighting tasks, and reaches casualties in the “golden hour” over a larger radius.</p>

## 5. Altitude, Climate and the Hover Ceiling

<p>Air density falls with altitude and with temperature. In the International Standard Atmosphere (ISA) the density ratio <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>σ</mi><mo>=</mo><mi>ρ</mi><mi>/</mi><msub><mi>ρ</mi><mn>0</mn></msub></mrow><annotation encoding="application/x-tex">\sigma = \rho/\rho_0</annotation></semantics></math> is 0.74 at 3 000 m and 0.54 at 6 000 m. A helicopter’s induced power in hover, from Eq. (1), rises as <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>1</mn><mi>/</mi><msqrt><mi>σ</mi></msqrt></mrow><annotation encoding="application/x-tex">1/\sqrt{\sigma}</annotation></semantics></math>, while profile power falls in proportion to <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mi>σ</mi><annotation encoding="application/x-tex">\sigma</annotation></semantics></math>. At the same time, the power available from a turboshaft engine falls roughly with density. The hover ceiling is the altitude at which the two curves cross (Fig. 5).</p>

<div class="figrow one"><figure id="fig-5"><a class="zoom" href="img/fixed-wing-aircraft-in-rotorcraft-age/fig05_altitude.png" target="_blank" rel="noopener"><img src="img/fixed-wing-aircraft-in-rotorcraft-age/fig05_altitude.png" alt="Hover power required (relative to sea level) and turboshaft power available for the representative 11 t helicopter at full weight, with 35 % power mar" loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 5.</b> Hover power required (relative to sea level) and turboshaft power available for the representative 11 t helicopter at full weight, with 35 % power margin at sea level. The curves are illustrative; real ceilings depend on weight, temperature and engine rating.<span class="credit">Chart by the author</span></figcaption></figure></div>

<p><strong>Example 5 — Hover ceiling.</strong> With the model of Example 1, hover power required at 6 000 m is about 13 % higher than at sea level, while an engine with 35 % margin at sea level (lapse taken as <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msup><mi>σ</mi><mn>0.85</mn></msup><annotation encoding="application/x-tex">\sigma^{0.85}</annotation></semantics></math>) delivers only about 80 % of sea-level hover power. Out-of-ground-effect hover becomes impossible above about 3.1 km at full weight. To operate higher, the helicopter must shed payload or fuel. On a hot day the same limit arrives lower.</p>

<p>This is why high-altitude helicopter operations — for example to the world’s highest military posts in the Himalaya — use light helicopters with generous power margins, carry small loads, and fly in the cool hours of the morning. Fixed-wing aircraft face reduced density too, but at a given lift coefficient they simply fly faster in thinner air, and their engines are sized for climb and cruise rather than hover. A jet transport cruises at 10–12 km, above most weather; a pressurised turboprop at 6–8 km. Fixed-wing aircraft therefore carry the bulk of the load into high-altitude airfields, and helicopters fly the last leg to the posts, a pattern that recurs throughout this paper.</p>

<p>Climate affects the two families differently in other ways. Rotor blades are sensitive to icing, sand erosion of leading edges and brownout when landing in dust; fixed-wing aircraft face runway contamination and crosswind limits. Neither family is immune to weather, but the ability of fixed-wing transports to climb above it gives them better schedule reliability over long stages.</p>

## 6. Range, Endurance and Deployment

### 6.1 Breguet Range

<p>The range of a propeller or rotor aircraft is given by the Breguet equation written in terms of the equivalent <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>L</mi><mi>/</mi><mi>D</mi></mrow><annotation encoding="application/x-tex">L/D</annotation></semantics></math> and the power-specific fuel consumption <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>c</mi><mi>P</mi></msub><annotation encoding="application/x-tex">c_P</annotation></semantics></math> (mass of fuel per unit of shaft energy) [16], [20]:</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>R</mi><mo>=</mo><mfrac><msub><mrow><mo form="prefix" stretchy="true">(</mo><mi>L</mi><mi>/</mi><mi>D</mi><mo form="postfix" stretchy="true">)</mo></mrow><mi>e</mi></msub><mrow><mi>g</mi><mspace width="0.167em"></mspace><msub><mi>c</mi><mi>P</mi></msub></mrow></mfrac><mo>ln</mo><mfrac><msub><mi>W</mi><mn>0</mn></msub><msub><mi>W</mi><mn>1</mn></msub></mfrac><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>7</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">R = \frac{(L/D)_e}{g\, c_P} \ln \frac{W_0}{W_1} \qquad\qquad (7)</annotation></semantics></math></p>

<p>where <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>W</mi><mn>0</mn></msub><annotation encoding="application/x-tex">W_0</annotation></semantics></math> and <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>W</mi><mn>1</mn></msub><annotation encoding="application/x-tex">W_1</annotation></semantics></math> are the weights at the start and end of cruise. Range is proportional to <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mrow><mo form="prefix" stretchy="true">(</mo><mi>L</mi><mi>/</mi><mi>D</mi><mo form="postfix" stretchy="true">)</mo></mrow><mi>e</mi></msub><annotation encoding="application/x-tex">(L/D)_e</annotation></semantics></math>, so the factor of three in Example 3 carries straight through to range.</p>

<p><strong>Example 6 — Range on internal fuel.</strong> For the helicopter, take <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mrow><mo form="prefix" stretchy="true">(</mo><mi>L</mi><mi>/</mi><mi>D</mi><mo form="postfix" stretchy="true">)</mo></mrow><mi>e</mi></msub><mo>=</mo><mn>4.2</mn></mrow><annotation encoding="application/x-tex">(L/D)_e = 4.2</annotation></semantics></math>, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>c</mi><mi>P</mi></msub><mo>=</mo><mn>0.30</mn></mrow><annotation encoding="application/x-tex">c_P = 0.30</annotation></semantics></math> kg/kWh <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mo>=</mo><mn>8.3</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>8</mn></mrow></msup></mrow><annotation encoding="application/x-tex">= 8.3 \times 10^{-8}</annotation></semantics></math> kg/J and a fuel fraction of 15 % (<math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>W</mi><mn>0</mn></msub><mi>/</mi><msub><mi>W</mi><mn>1</mn></msub><mo>=</mo><mn>1</mn><mi>/</mi><mn>0.85</mn></mrow><annotation encoding="application/x-tex">W_0/W_1 = 1/0.85</annotation></semantics></math>): Eq. (7) gives <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>R</mi><mo>≈</mo><mn>830</mn></mrow><annotation encoding="application/x-tex">R \approx 830</annotation></semantics></math> km. For the turboprop, take <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mrow><mo form="prefix" stretchy="true">(</mo><mi>L</mi><mi>/</mi><mi>D</mi><mo form="postfix" stretchy="true">)</mo></mrow><mi>e</mi></msub><mo>=</mo><mn>12.6</mn></mrow><annotation encoding="application/x-tex">(L/D)_e = 12.6</annotation></semantics></math>, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mi>c</mi><mi>P</mi></msub><mo>=</mo><mn>0.28</mn></mrow><annotation encoding="application/x-tex">c_P = 0.28</annotation></semantics></math> kg/kWh and a fuel fraction of 20 %: <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>R</mi><mo>≈</mo><mn>3</mn><mspace width="0.167em"></mspace><mn>680</mn></mrow><annotation encoding="application/x-tex">R \approx 3\,680</annotation></semantics></math> km. Fuel fraction helps the fixed-wing aircraft slightly, but the dominant term is the equivalent <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>L</mi><mi>/</mi><mi>D</mi></mrow><annotation encoding="application/x-tex">L/D</annotation></semantics></math>. A helicopter crossing a sea, a desert or a continent must stop to refuel every few hundred kilometres or use air-to-air refuelling from a fixed-wing tanker.</p>

### 6.2 Endurance and Time on Station

<p>Endurance is maximised at the speed of minimum power, and a surveillance or patrol aircraft is judged by how long it can stay over an area some distance from its base.</p>

<p><strong>Example 7 — Patrol at 400 km radius.</strong> The helicopter carries 1 650 kg of fuel (15 % of 11 t). At its minimum-power speed it burns about 390 kg/h, an endurance of about 4.2 h. But to transit 400 km each way at 216 km/h it burns about 465 kg/h for 1.85 h each way, or 1 720 kg in total — more than its whole fuel load. It cannot patrol at that radius at all. The turboprop carries 4 600 kg of fuel (20 % of 23 t). It transits at 468 km/h, burning about 650 kg/h, using about 1 110 kg for both legs; after keeping a 10 % reserve it has about 3 030 kg for loitering at its minimum-power speed of about 310 km/h, where it burns about 485 kg/h. It spends about 6.2 h on station. This is the arithmetic behind the fixed-wing maritime patrol aircraft and airborne early-warning platform.</p>

### 6.3 Deployment and Self-Ferry

<p><strong>Example 8 — Moving 20 t over 1 500 km.</strong> Using the specific energies of Example 3, a helicopter carrying 4 t per sortie needs five sorties of about 6.9 h each (with a refuelling stop per sortie), about 35 flight hours and about 16 t of fuel. The turboprop, carrying 9 t per sortie, needs three sorties of 3.2 h each, about 10 flight hours and about 6.3 t of fuel. A strategic jet transport would do the job in one or two sorties. The fixed-wing aircraft moves the load with roughly a third of the flight hours and less than half of the fuel, and in a crisis the time saved can matter more than the fuel. Helicopters deployed over long distances are themselves usually carried inside fixed-wing transports or on ships.</p>

## 7. Cost, Maintenance, Vibration and Safety

### 7.1 Operating Cost

<p>Operating cost follows from the physics. A helicopter’s rotor head, swashplate, main and tail gearboxes, drive shafts and blades are dynamic components loaded in fatigue at every revolution. Many carry hard life limits or time-between-overhaul limits that cannot be extended [21]. Vibration at the blade-passing frequency loads the airframe, avionics and crew. As a result, a helicopter’s per-hour maintenance cost is usually higher than that of a fixed-wing aircraft of the same engine type, piston or turbine [22]. Purchase price and insurance follow the same direction [21].</p>

<p>The comparison that matters to a user, however, is cost per seat-kilometre or per tonne-kilometre, which brings in speed and capacity as well as hourly cost.</p>

<p><strong>Example 9 — Cost per seat-kilometre.</strong> Independent estimates at 200 flight hours a year put the all-in hourly cost of a two-seat Robinson R22 at about USD 322 and that of a four-seat Cirrus SR22 at about USD 313 [23], [24]. Taking typical cruise speeds of about 178 km/h for the R22 and 339 km/h for the SR22, the cost per seat-kilometre is <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>322</mn><mi>/</mi><mrow><mo form="prefix" stretchy="true">(</mo><mn>2</mn><mo>×</mo><mn>178</mn><mo form="postfix" stretchy="true">)</mo></mrow><mo>=</mo><mn>0.90</mn></mrow><annotation encoding="application/x-tex">322/(2 \times 178) = 0.90</annotation></semantics></math> USD for the helicopter and <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mn>313</mn><mi>/</mi><mrow><mo form="prefix" stretchy="true">(</mo><mn>4</mn><mo>×</mo><mn>339</mn><mo form="postfix" stretchy="true">)</mo></mrow><mo>=</mo><mn>0.23</mn></mrow><annotation encoding="application/x-tex">313/(4 \times 339) = 0.23</annotation></semantics></math> USD for the airplane — a ratio of nearly four. Larger types show the same direction: the median of 35 helicopter models in the same estimates is about USD 2 890 per hour [23], close to the median for turboprops [25], but the turboprops fly roughly twice as fast with more seats. The helicopter user pays this premium for door-to-door access, and on short trips with no runway at either end the premium is worth paying. On longer trips it is not.</p>

### 7.2 Reliability and Safety

<p>Safety comparisons between the two families are difficult because exposure, missions and operators differ so much. Helicopters spend more of their time at low level, near obstacles, in hover, and landing at unprepared sites — exactly the phases where accidents concentrate — and many of their missions (rescue, medical, police, offshore) are flown at night or in poor weather because they are urgent. Cirium’s 2025 helicopter safety review recorded 180 operational accidents, 42 of them fatal, across a Western-built civil turbine fleet of just over 27 000 [6].</p>

<p>Two engineering points are clearer than the statistics. First, a fixed-wing aircraft that loses power can glide a long way at <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>L</mi><mi>/</mi><mi>D</mi></mrow><annotation encoding="application/x-tex">L/D</annotation></semantics></math> of 10–17; a helicopter can autorotate, but its glide ratio is about 3–5 and it needs a clear landing area close by. Second, a helicopter has more single-load-path, flight-critical dynamic components — main rotor hub, main gearbox, tail-rotor drive — whose failure is often catastrophic. Health and usage monitoring systems (HUMS), vibration analysis of gearboxes and bearings, and rigorous life tracking have greatly improved rotorcraft safety, but they add to cost.</p>

## 8. Role-by-Role Analysis

<p>Table 1 summarises the analysis role by role. For each role, it names the family that dominates today and the main reason. The following sections discuss the military and civil roles in more detail.</p>

<div class="tcap"><b>Table 1.</b> Dominant aircraft family by role, with the main reason. Roles marked “with” are shared.</div>

<table>


<thead>
<tr class="header">
<th>Role</th>
<th>Dominant family</th>
<th>Main reason</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Airline passenger transport</td>
<td>Fixed wing</td>
<td>Speed, range, cost per seat-km</td>
</tr>
<tr class="even">
<td>Air cargo and express</td>
<td>Fixed wing</td>
<td>Cost per tonne-km; ~33 % of world trade by value moves by air</td>
</tr>
<tr class="odd">
<td>Business and private travel over 300 km</td>
<td>Fixed wing</td>
<td>Speed, cost, comfort, pressurisation</td>
</tr>
<tr class="even">
<td>Air superiority, strike, interdiction</td>
<td>Fixed wing</td>
<td>Speed, altitude, weapons load, survivability</td>
</tr>
<tr class="odd">
<td>Strategic bombing and long-range strike</td>
<td>Fixed wing</td>
<td>Range, payload</td>
</tr>
<tr class="even">
<td>Aerial refuelling</td>
<td>Fixed wing</td>
<td>Fuel load, speed match with receivers</td>
</tr>
<tr class="odd">
<td>Strategic and tactical airlift</td>
<td>Fixed wing</td>
<td>Payload-range, cost per tonne-km</td>
</tr>
<tr class="even">
<td>AEW&amp;C, ISR, electronic warfare</td>
<td>Fixed wing</td>
<td>Altitude (radar horizon), endurance</td>
</tr>
<tr class="odd">
<td>Long-range maritime patrol and ASW</td>
<td>Fixed wing</td>
<td>Time on station at radius (Example 7)</td>
</tr>
<tr class="even">
<td>Pilot training (basic, advanced)</td>
<td>Fixed wing</td>
<td>Low cost; fighter and airline pipeline</td>
</tr>
<tr class="odd">
<td>Agricultural spraying of large fields</td>
<td>Fixed wing</td>
<td>Coverage rate, cost per hectare</td>
</tr>
<tr class="even">
<td>Large-area firefighting (water bombers)</td>
<td>Fixed wing, with helicopters</td>
<td>Load per drop and speed of return</td>
</tr>
<tr class="odd">
<td>Aerial survey, mapping, geophysics</td>
<td>Fixed wing</td>
<td>Long straight lines, steady platform</td>
</tr>
<tr class="even">
<td>Long-endurance unmanned surveillance</td>
<td>Fixed wing</td>
<td>Endurance of 20–40 h</td>
</tr>
<tr class="odd">
<td>Long-range medical evacuation (&gt; 300 km)</td>
<td>Fixed wing</td>
<td>Speed, pressurised cabin, cost</td>
</tr>
<tr class="even">
<td>Tactical troop lift and air assault</td>
<td>Rotorcraft (tiltrotor rising)</td>
<td>Landing at unprepared sites</td>
</tr>
<tr class="odd">
<td>Casualty evacuation from point of injury</td>
<td>Rotorcraft</td>
<td>Hover, unprepared landing</td>
</tr>
<tr class="even">
<td>Search and rescue, winching</td>
<td>Rotorcraft, with fixed-wing search</td>
<td>Hover; fixed wing searches large areas</td>
</tr>
<tr class="odd">
<td>Shipborne ASW, utility, plane guard</td>
<td>Rotorcraft</td>
<td>Deck operation without catapult</td>
</tr>
<tr class="even">
<td>Offshore crew change</td>
<td>Rotorcraft</td>
<td>Platform helideck</td>
</tr>
<tr class="odd">
<td>Sling load, aerial crane, power lines</td>
<td>Rotorcraft</td>
<td>Hover and precise placement</td>
</tr>
<tr class="even">
<td>Attack and armed reconnaissance at low level</td>
<td>Rotorcraft, with drones rising</td>
<td>Terrain masking, hover</td>
</tr>
<tr class="odd">
<td>Police, news, urban EMS</td>
<td>Rotorcraft</td>
<td>Short trips to unprepared sites</td>
</tr>
<tr class="even">
<td>Urban air mobility</td>
<td>Contested (eVTOL with wings)</td>
<td>See Section 11</td>
</tr>
</tbody>
</table>

<p>Of 24 roles in Table 1, 15 are dominated by fixed-wing aircraft and 8 by rotorcraft, and in most of the rotorcraft roles the deciding factor is hover or landing without a runway, not efficiency. The rotorcraft roles are real and important, but they are mainly short-range, low-speed and access-driven. That is the shape of the rotorcraft’s natural territory.</p>

## 9. Military Air Power

### 9.1 Combat Air Power

<p>No rotorcraft can contest control of the air. Air superiority requires speed well above Mach 1, the ability to climb rapidly to 15 km, a large radar and missile load, low radar signature and long combat radius. All of these follow from fixed wings and jet engines, and none is approached by any rotorcraft. The same applies to deep strike, suppression of air defences, strategic bombing and nuclear delivery by air. The world’s largest air forces continue to invest in new fixed-wing combat aircraft — sixth-generation programmes in the United States, Europe and Asia, and fifth-generation programmes such as India’s AMCA — while their helicopter investments go into tactical lift, attack and naval roles.</p>

### 9.2 Enablers: Tankers, AEW&C, ISR and Airlift

<p>The enabling fleets of modern air power are all fixed-wing. Tankers extend the range of fighters, bombers, transports and maritime patrol aircraft — and of tiltrotors and helicopters, which receive fuel from fixed-wing tankers. Airborne early warning and control aircraft carry their radars high to push back the radar horizon: the line-of-sight distance to a target at altitude <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>h</mi><mi>t</mi></msub><annotation encoding="application/x-tex">h_t</annotation></semantics></math> from a radar at altitude <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><msub><mi>h</mi><mi>r</mi></msub><annotation encoding="application/x-tex">h_r</annotation></semantics></math> is approximately</p>

<p class="eqn"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>d</mi><mo>≈</mo><mn>4.12</mn><mrow><mo form="prefix" stretchy="true">(</mo><msqrt><msub><mi>h</mi><mi>r</mi></msub></msqrt><mo>+</mo><msqrt><msub><mi>h</mi><mi>t</mi></msub></msqrt><mo form="postfix" stretchy="true">)</mo></mrow><mrow><mspace width="0.333em"></mspace><mtext mathvariant="normal"> km</mtext></mrow><mspace width="2.0em"></mspace><mspace width="2.0em"></mspace><mrow><mo form="prefix" stretchy="true">(</mo><mn>8</mn><mo form="postfix" stretchy="true">)</mo></mrow></mrow><annotation encoding="application/x-tex">d \approx 4.12 \left(\sqrt{h_r} + \sqrt{h_t}\right) \text{ km} \qquad\qquad (8)</annotation></semantics></math></p>

<p>with heights in metres. A radar at 9 000 m sees a low-flying target at 50 m to about 420 km; at 3 000 m, typical of a helicopter-borne radar, the range falls to about 255 km. Helicopter AEW exists for ships without catapults, but it is a fallback. Strategic airlift and most tactical airlift are fixed-wing because of the payload-range arithmetic of Examples 6 and 8.</p>

### 9.3 Survivability

<p>Low, slow flight exposes helicopters to small arms, man-portable air-defence missiles and, more recently, armed drones. Recent conflicts have shown that attack and transport helicopters operating near the front line take heavy losses unless they fly very low, stay behind friendly lines and fire long-range weapons. This has pushed the attack helicopter toward stand-off weapons and teaming with drones. Fixed-wing combat aircraft face their own threats from long-range surface-to-air missiles, but their speed and altitude give them more choices about when and where to engage. Neither family is safe on a modern battlefield; the point here is that the threat environment has not favoured rotorcraft replacing fixed-wing aircraft.</p>

### 9.4 Where Armies Are Heading

<p>The US Army, the world’s largest rotorcraft operator, is replacing part of its Black Hawk fleet with the Bell MV-75, a tiltrotor developed from the V-280 Valor under the Future Long-Range Assault Aircraft (FLRAA) programme [26]. The Army describes it as able to fly “twice as far, twice as fast” as the helicopters it replaces [27], and has accelerated the programme to begin fielding in 2027 [28]. The tiltrotor gets this performance by flying on a wing in cruise. In other words, the most helicopter-intensive army in the world is moving its main assault aircraft toward a wing, not away from one.</p>

## 10. Civil and Commercial Aviation beyond the Airliner

### 10.1 Air Cargo

<p>Air cargo is almost entirely fixed-wing. It carries a small share of world trade by weight but about 33 % by value [29], because it is the preferred mode for high-value, time-sensitive and special-handling goods. In 2025, air cargo demand reached an all-time high of 283 billion cargo tonne-kilometres [29], and air carried more than two-thirds of the value of trade in AI-related goods such as servers and memory chips [30]. Freighters still carried nearly 58 % of international air cargo in December 2025 [31]. Rotorcraft play no part in this trade beyond the last few kilometres of a few special deliveries. At three times the energy per tonne-kilometre (Example 3), they never will.</p>

### 10.2 Business, Regional and Connectivity Flying

<p>Business jets and turboprops connect cities 300–5 000 km apart in hours, at cost per seat-kilometre well below a helicopter’s. Regional turboprops and small airplanes link remote towns, islands and hill stations to the national network. India’s regional connectivity scheme, like similar schemes elsewhere, relies mainly on small fixed-wing aircraft, with helicopter routes serving a few hill and island locations where no runway can be built.</p>

### 10.3 Training

<p>Almost every professional pilot learns to fly in a fixed-wing trainer. Light trainers are cheap to buy and operate, forgiving and tolerant of student errors. Military fighter pilots progress through basic and advanced fixed-wing trainers; the 2 610 trainers in the US military fleet alone [10] are overwhelmingly fixed-wing. Helicopter pilots form a separate, smaller pipeline. Without fixed-wing training, there would be no airline, cargo or air-force pilots.</p>

### 10.4 Agriculture, Firefighting, Survey and Medical Flights

<p>Agricultural aviation sprays and spreads over large fields where a fixed-wing aircraft’s coverage rate — hectares per hour — and low cost per hectare matter most; helicopters and, increasingly, multirotor drones serve small, irregular or hilly plots. In firefighting, amphibious scoopers and large air tankers drop thousands of litres per pass and return quickly, while helicopters with buckets and tanks provide precise drops, crew insertion and night operations close to water sources. The two are complementary: large fires use both. Aerial survey, mapping, lidar and geophysical work fly long straight lines at steady speed and altitude, which suits a fixed-wing platform. Medical evacuation over more than about 300 km is done by fixed-wing air ambulances with pressurised cabins, often with a helicopter at one or both ends.</p>

## 11. The Middle Ground: Tiltrotors, Compounds and eVTOL

<p>The most interesting development of recent decades is the growth of aircraft that try to combine vertical take-off with efficient cruise. Every one of them does so by adding a wing.</p>

### 11.1 Tiltrotors

<p>A tiltrotor lifts off on large rotors, then tilts them forward to act as propellers while a wing carries the weight. The Bell-Boeing V-22 Osprey has served since 2007; the Leonardo AW609 is the civil equivalent; and the Bell MV-75 is the US Army’s next assault aircraft [27], [32]. In cruise, a tiltrotor’s equivalent <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>L</mi><mi>/</mi><mi>D</mi></mrow><annotation encoding="application/x-tex">L/D</annotation></semantics></math> is roughly 6–8, better than a helicopter’s but below a turboprop’s, because its rotors are large for propellers and its wing is short and thick to fit between them. In hover its disc loading is higher than a helicopter’s, so it needs more power and produces stronger downwash. It is a compromise that wins where the mission needs both vertical access and radius of 300–1 000 km — exactly the contested band in Fig. 7.</p>

### 11.2 Compound Helicopters

<p>Compound helicopters keep a lifting rotor but add wings and propellers so that, at high speed, the rotor is slowed and off-loaded. The X3 and its successor, the Airbus Racer demonstrator, and Sikorsky’s X2 and its derivatives use this approach. Speeds of 400–470 km/h are achieved, but at the cost of weight and complexity, and cruise efficiency remains below that of fixed-wing aircraft. Again, the speed comes from a wing.</p>

### 11.3 Electric Vertical Take-off and Landing

<p>The eVTOL “air taxi” is often presented as the final victory of vertical flight. In fact the leading designs — Joby’s S4, Archer’s Midnight and most others aiming at more than very short trips — are winged aircraft that use tilting or separate lift rotors only for take-off and landing. The reason is battery energy.</p>

<p><strong>Example 10 — Battery energy for a 50 km air-taxi trip.</strong> Take a 2 200 kg aircraft with six 2.9 m rotors (total disc area 39.6 m², disc loading 545 N/m²). From Eq. (1), ideal hover power is 322 kW; with <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>F</mi><mi>M</mi><mo>=</mo><mn>0.7</mn></mrow><annotation encoding="application/x-tex">FM = 0.7</annotation></semantics></math> the rotors need about 460 kW, so 3 minutes of hover and transition at the two ends use about 23 kWh. Cruising 30 minutes at 67 m/s (241 km/h) on a wing with <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>L</mi><mi>/</mi><mi>D</mi><mo>=</mo><mn>12</mn></mrow><annotation encoding="application/x-tex">L/D = 12</annotation></semantics></math> and propulsive efficiency 0.8 needs about 151 kW, or 75 kWh. A wingless multirotor at the same speed, with an equivalent <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>L</mi><mi>/</mi><mi>D</mi></mrow><annotation encoding="application/x-tex">L/D</annotation></semantics></math> of about 3.5, would need about 413 kW, or 207 kWh, for the cruise. An electric short take-off fixed-wing aircraft with <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><msub><mrow><mo form="prefix" stretchy="true">(</mo><mi>L</mi><mi>/</mi><mi>D</mi><mo form="postfix" stretchy="true">)</mo></mrow><mi>e</mi></msub><mo>=</mo><mn>12</mn></mrow><annotation encoding="application/x-tex">(L/D)_e = 12</annotation></semantics></math> needs about 120 kW in cruise, 60 kWh, plus a few kWh for take-off and climb. Fig. 6 compares the totals: about 230, 98 and 68 kWh.</p>

<div class="figrow one"><figure id="fig-6"><a class="zoom" href="img/fixed-wing-aircraft-in-rotorcraft-age/fig07_evtol.png" target="_blank" rel="noopener"><img src="img/fixed-wing-aircraft-in-rotorcraft-age/fig07_evtol.png" alt="Battery energy for the 50 km trip of Example 10. The wing reduces cruise energy by a factor of about three; removing the hover phase saves a further q" loading="lazy" style="background:#fff;width:100%;max-width:720px"></a><figcaption><b>Figure 6.</b> Battery energy for the 50 km trip of Example 10. The wing reduces cruise energy by a factor of about three; removing the hover phase saves a further quarter.<span class="credit">Chart by the author</span></figcaption></figure></div>

<p>With batteries storing roughly 200–300 Wh/kg at pack level, a 230 kWh pack would weigh about a tonne — half the aircraft. The wing makes the air taxi possible. Progress is real but slower than hoped: no eVTOL air taxi earned FAA type certification in 2026 [33], and Joby and Archer have moved their first US passenger operations to 2027 [34]. Whenever these aircraft enter service, they will extend vertical access into cities; they will not replace the fixed-wing aircraft that carry people and goods between cities.</p>

## 12. Unmanned Aircraft

<p>The drone revolution is often counted as a rotorcraft revolution, because the most visible drones are small multirotors. Small multirotors are indeed transforming inspection, photography, crop spraying, delivery of light parcels and short-range military reconnaissance and attack. Their endurance is typically 20–60 minutes, limited by the hover physics of Eq. (1) and battery energy.</p>

<p>Long-endurance drones are almost all fixed-wing. Medium-altitude long-endurance (MALE) aircraft such as the MQ-9 family fly for more than a day; high-altitude long-endurance (HALE) aircraft fly above 15 km for more than 30 hours; and the long-range one-way attack drones seen in recent conflicts are small fixed-wing aircraft with piston or jet engines. A growing class of “VTOL fixed-wing” drones — quadplanes — adds lift rotors to a winged airframe for take-off and landing and then cruises on the wing, the same solution as the eVTOL. Military unmanned helicopters exist, mainly for shipborne use, but they are a small share of the drone fleet. In unmanned aviation, as in crewed aviation, endurance and range belong to the wing.</p>

## 13. An Indian Perspective

<p>India’s geography makes the case for both families. The Himalaya, the north-east, the Andaman and Nicobar and Lakshadweep islands and the offshore oil fields need helicopters; a large country with long distances between its cities, a long coastline and an expanding economy needs fixed-wing aircraft far more.</p>

<p>On the military side, the Indian Air Force’s combat power, airlift and surveillance are fixed-wing: the LCA Tejas and the planned AMCA, transports from the C-17 to the C-295 now being built in India, and airborne early-warning aircraft. The Army and Air Force helicopter fleets — the ALH Dhruv, LCH Prachand, LUH and imported medium and heavy types — serve tactical lift, attack and high-altitude logistics. High-altitude logistics in Ladakh and Siachen shows the hub-and-spoke pattern in its clearest form: heavy fixed-wing transports fly troops and stores into high airfields, and helicopters carry them over the last mountain stretch to posts where no aircraft can land, operating close to the hover ceiling of Example 5. The Navy’s maritime patrol depends on long-range fixed-wing aircraft, while its frigates and destroyers carry helicopters; long-endurance surveillance increasingly uses fixed-wing MALE drones.</p>

<p>On the civil side, India’s helicopter fleet has remained small, about 300 or fewer for more than a decade [8], [9], while its airline and general-aviation fixed-wing fleets have grown rapidly. A December 2025 directive from the civil aviation regulator asked airport operators to earmark space for helicopter operations [9] — a sign that helicopters are being integrated as feeders to the fixed-wing network rather than as replacements for it.</p>

<p>For the aerospace industry and its engineers, the implication is that both families need sustained national capability: airframe, engine, transmission and test capability for fixed-wing aircraft and for rotorcraft. The test and certification infrastructure — gearbox endurance rigs, attitude rigs, rotor whirl towers, engine test beds — serves both, and many sub-systems such as accessory gearboxes, power take-off shafts, generators and pumps are common technologies [35].</p>

## 14. Energy, Environment and the Future

<p>Aviation’s environmental future is tied to energy per tonne-kilometre and per passenger-kilometre, and here the factor of three of Example 3 is decisive. Every alternative energy carrier now under development — batteries, hydrogen, sustainable aviation fuel — is more expensive or heavier per unit of energy than kerosene, which makes efficiency more valuable, not less. Battery-electric flight is practical first where trips are short; hybrid-electric and hydrogen aircraft are being designed for regional fixed-wing service, where the energy budget is tolerable. A hover-intensive aircraft spends energy that these carriers can least afford.</p>

<p>Noise points the same way. Rotor noise — blade-vortex interaction and the low-frequency “blade slap” — is the main barrier to helicopter operations in cities, and it is a central design driver for eVTOLs, which use many smaller, slower-turning rotors to reduce it.</p>

<p>Looking ahead to the 2030s and 2040s, the most likely pattern is not replacement but division of labour:</p>

<ul>
<li>Fixed-wing aircraft will continue to carry nearly all passengers and cargo over more than about 300 km, and to provide combat air power, enablers, training and long-endurance unmanned surveillance.</li>
<li>Conventional helicopters will continue in hover-intensive and access-driven roles: rescue, offshore, medical, aerial work, shipborne and tactical lift.</li>
<li>Tiltrotors and compounds will take over part of the medium-radius, vertical-access military and offshore markets.</li>
<li>Electric VTOL aircraft, almost all winged, will open short-range urban and regional routes, competing partly with helicopters and partly with ground transport.</li>
<li>Unmanned aircraft will multiply in both families, with multirotors for short tasks and fixed wings for range and endurance.</li>
</ul>

## 15. A Decision Framework

<p>The analysis can be condensed into a simple framework based on two mission parameters: the radius or stage length, and the share of the mission that truly needs hover or landing without a runway (Fig. 7). Table 2 gives approximate thresholds.</p>

<div class="figrow one"><figure id="fig-7"><a class="zoom" href="img/fixed-wing-aircraft-in-rotorcraft-age/fig06_mission.png" target="_blank" rel="noopener"><img src="img/fixed-wing-aircraft-in-rotorcraft-age/fig06_mission.png" alt="Mission map. The horizontal axis is mission radius or stage length; the vertical axis is the share of the mission that needs vertical access or hover." loading="lazy" style="background:#fff;width:100%;max-width:100%"></a><figcaption><b>Figure 7.</b> Mission map. The horizontal axis is mission radius or stage length; the vertical axis is the share of the mission that needs vertical access or hover. Boundaries are approximate and depend on the aircraft, terrain and infrastructure.<span class="credit">Chart by the author</span></figcaption></figure></div>

<div class="tcap"><b>Table 2.</b> Approximate decision questions for choosing between fixed-wing aircraft and rotorcraft.</div>

<table>


<thead>
<tr class="header">
<th>Question</th>
<th>If yes</th>
<th>If no</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Must the aircraft hover, winch or carry a sling load?</td>
<td>Rotorcraft</td>
<td>Continue</td>
</tr>
<tr class="even">
<td>Is a runway or prepared strip available at both ends?</td>
<td>Fixed wing</td>
<td>Continue</td>
</tr>
<tr class="odd">
<td>Is the radius more than about 300 km?</td>
<td>Fixed wing to a hub, rotorcraft for the last leg; or tiltrotor</td>
<td>Rotorcraft</td>
</tr>
<tr class="even">
<td>Is speed or time on station critical over large areas?</td>
<td>Fixed wing (or tiltrotor if vertical access is also needed)</td>
<td>Either</td>
</tr>
<tr class="odd">
<td>Is cost per tonne-km or per seat-km the main driver?</td>
<td>Fixed wing</td>
<td>Either</td>
</tr>
</tbody>
</table>

<p>Two practical lessons follow. First, many missions that seem to need a helicopter need one only at one end; a fixed-wing aircraft for the long leg and a helicopter for the last 50–150 km is usually cheaper and faster than a helicopter for the whole trip. Second, the demand for vertical access is often a demand for infrastructure: a short airstrip can turn a helicopter mission into a fixed-wing one at a fraction of the cost per trip.</p>

## 16. Conclusions

<ol type="1">
<li>The claim that rotorcraft have replaced fixed-wing aircraft outside the airline business is not supported by fleet data. Airplanes outnumber helicopters about eighteen to one on the US register; the world civil turbine helicopter fleet is about 24 500; and even the US military, whose fleet is 43 % rotorcraft, relies entirely on fixed-wing aircraft for combat air power, tankers, strategic airlift and most surveillance.</li>
<li>Rotorcraft did replace fixed-wing aircraft in specific roles — battlefield liaison, point-of-injury evacuation, shipborne utility, offshore support and aerial work — all of them short-range and access-driven.</li>
<li>Physics sets the boundary. A medium helicopter needs about 205 kW per tonne to hover and has an equivalent <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>L</mi><mi>/</mi><mi>D</mi></mrow><annotation encoding="application/x-tex">L/D</annotation></semantics></math> of about 4 in cruise; a turboprop of similar technology achieves 12–15 and a jet airliner about 17. For tasks that do not need hover, a rotorcraft spends about three times as much energy per tonne-kilometre.</li>
<li>The edgewise rotor is limited to roughly 300–330 km/h by advancing-tip compressibility and retreating-blade stall; compounds reach about 470 km/h only by adding wings and propellers. Hover ceilings fall rapidly with altitude and temperature.</li>
<li>Range, endurance and deployment follow the equivalent <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><semantics><mrow><mi>L</mi><mi>/</mi><mi>D</mi></mrow><annotation encoding="application/x-tex">L/D</annotation></semantics></math>: in the examples, the turboprop flies about four times as far on internal fuel, patrols for more than 6 h at a 400 km radius where the helicopter cannot reach, and moves a 20 t load over 1 500 km with a third of the flight hours and less than half of the fuel.</li>
<li>Cost per seat-kilometre for a light helicopter is about four times that of a light airplane, driven by lower speed, fewer seats and the maintenance of life-limited dynamic components.</li>
<li>Fixed wings remain indispensable for 15 of the 24 roles analysed, including air cargo (about a third of world trade by value), combat air power, refuelling, airlift, airborne early warning, maritime patrol, training, agriculture, large-scale firefighting, survey and long-endurance drones.</li>
<li>The middle ground confirms the wing’s value: tiltrotors, compounds and eVTOLs all add a wing to cruise efficiently, and a wing cuts the battery energy of an air taxi by a factor of about three.</li>
<li>The future is a division of labour, not a replacement: fixed-wing aircraft for distance, speed, payload and endurance; rotorcraft for hover and access; and a growing hybrid fleet in between. National aerospace capability must therefore sustain both.</li>
</ol>

## Acknowledgement

<p>The author acknowledges the use of Claude, a large language model (LLM) developed by Anthropic, for help with drafting, literature search, the performance models, worked examples and figures. The analysis, interpretations and any errors remain the author’s responsibility.</p>

## References

1. K. Vijay Anand, “From section drag to mission performance: aerofoil choice across fixed-wing and rotary aircraft,” Technical Paper Series, haivijayanand.github.io, Nov. 2026. [Online]. Available: https://haivijayanand.github.io/papers/airfoil-drag-aircraft-performance.html
2. K. Vijay Anand, “Inside XROTOR: a code review of the propeller lifting-line program,” Technical Paper Series, haivijayanand.github.io, Nov. 2026. [Online]. Available: https://haivijayanand.github.io/papers/xrotor-propeller-code-review.html
3. AeroCorner, “The US has 294,988 registered aircraft, and half of them were built before 1980,” 2026 (from the FAA aircraft register and FAA GA survey). [Online]. Available: https://aerocorner.com/blog/how-many-planes-are-in-the-us/
4. “GA doing more with less,” General Aviation News, Feb. 11, 2026 (FAA 2024 General Aviation and Part 135 Activity Survey). [Online]. Available: https://generalaviationnews.com/2026/02/11/ga-doing-more-with-less/
5. Cirium Ascend Consultancy, “The helicopter market: from volatility to maturing resilience,” Cirium ThoughtCloud, 2026. [Online]. Available: https://www.cirium.com/thoughtcloud/ascend-consultancy-the-helicopter-market-from-volatility-to-maturing-resilience/
6. Cirium, “Helicopter Safety Review 2025.” [Online]. Available: https://www.cirium.com/resources/helicopter-safety-review/
7. Cirium, “Cirium helicopter forecast 2026: resilience and growth,” Cirium ThoughtCloud, 2026. [Online]. Available: https://www.cirium.com/thoughtcloud/cirium-helicopter-forecast-2026-resilience-and-growth/
8. “Civil choppers have no wind beneath their wings,” Deccan Herald (opinion). [Online]. Available: https://www.deccanherald.com/opinion/civil-choppers-have-no-wind-beneath-their-wings-2762922
9. India Strategic, report on Indian civil helicopter operations and the December 2025 DGCA circular on helicopter space at airports, 2026. [Online]. Available: https://www.indiastrategic.in/?p=86905
10. AeroCorner, “The US military has 13,033 aircraft in 2026. More than 4 in 10 are helicopters,” 2026 (from FlightGlobal World Air Forces 2026). [Online]. Available: https://aerocorner.com/blog/how-many-aircraft-does-the-us-military-have/
11. 19FortyFive, report on the world’s largest air forces drawing on FlightGlobal World Air Forces 2026, 2026. [Online]. Available: https://www.19fortyfive.com/?p=167849
12. AeroCorner, “The largest air forces in the world,” 2026. [Online]. Available: https://aerocorner.com/blog/largest-air-forces-in-the-world/
13. SlashGear, “13 militaries with the most helicopters in service, ranked” (from FlightGlobal World Air Forces 2025). [Online]. Available: https://www.slashgear.com/1926929/military-most-helicopters-in-service-ranked
14. MiGFlug, “The world’s militaries, counted,” 2026 (quoting C. Hoyle, FlightGlobal World Air Forces 2026, Nov. 13, 2025). [Online]. Available: https://migflug.com/jetflights/fr/?p=13610376
15. J. G. Leishman, Principles of Helicopter Aerodynamics, 2nd ed. Cambridge, U.K.: Cambridge Univ. Press, 2006.
16. J. D. Anderson, Aircraft Performance and Design. New York, NY, USA: McGraw-Hill, 1999.
17. G. Gabrielli and T. von Kármán, “What price speed? Specific power required for propulsion of vehicles,” Mechanical Engineering, vol. 72, no. 10, pp. 775–781, 1950.
18. Bolt Flight, “Helicopter fuel cost: a comprehensive 2025 analysis,” 2025. [Online]. Available: https://boltflight.com/helicopter-fuel-cost-a-comprehensive-2025-analysis/
19. W. Johnson, Rotorcraft Aeromechanics. Cambridge, U.K.: Cambridge Univ. Press, 2013.
20. D. P. Raymer, Aircraft Design: A Conceptual Approach, 6th ed. Reston, VA, USA: AIAA, 2018.
21. Flying411, “Is it cheaper to own a plane or helicopter?” [Online]. Available: https://flying411.com/blog/is-it-cheaper-to-own-a-plane-or-helicopter/413
22. AvBuyer, “Helicopter or fixed-wing aircraft?” Aug. 2021. [Online]. Available: https://issuu.com/worldaviation/docs/8_avbuyer_august_2021_1_/s/12943906
23. CRAFT, “Helicopter operating costs by model,” flycraft.com, 2026. [Online]. Available: https://www.flycraft.com/ownership-cost/helicopters
24. CRAFT, “Operating cost calculator,” flycraft.com, 2026. [Online]. Available: https://flycraft.com/listing/large/g654
25. CRAFT, “Turboprop operating costs by model,” flycraft.com, 2026. [Online]. Available: https://www.flycraft.com/ownership-cost/turboprops
26. C. Barnett, “U.S. Army Redstone Test Center is ready for FLRAA,” U.S. Army, Feb. 20, 2026. [Online]. Available: https://www.army.mil/article/290447/u_s_army_redstone_test_center_is_ready_for_flraa
27. U.S. Army, “Twice as far, twice as fast.” [Online]. Available: https://www.army.mil/article/287776/twice_as_far_twice_as_fast
28. “Army punches its MV-75 tiltrotor program into overdrive,” The War Zone, Jan. 16, 2026. [Online]. Available: https://www.twz.com/air/army-punches-its-mv-75-tiltrotor-program-into-overdrive
29. IATA, “The value of air cargo: connecting the world.” [Online]. Available: https://www.iata.org/globalassets/iata/programs/cargo/value_of_air_cargo.pdf
30. IATA, “Air cargo enabled frontloading of $157B U.S. imports in 2025,” press release summary in Supply & Demand Chain Executive, Mar. 2026. [Online]. Available: https://www.sdcexec.com/transportation/air-cargo/news/22962290/international-air-transport-association-iata-air-cargo-enabled-frontloading-of-157b-us-imports-in-2025
31. IATA, “Air cargo market analysis, December 2025.” [Online]. Available: https://www.iata.org/en/iata-repository/publications/economic-reports/air-cargo-market-analysis-december-2025
32. “Army accelerates MV-75 tiltrotor program, accepts risk to beat the clock,” SOFREP, 2026. [Online]. Available: https://sofrep.com/news/army-accelerates-mv-75-tiltrotor-program-accepts-risk-to-beat-the-clock
33. “The year in eVTOLs: 2026 brought real routes, no fares,” AIN FutureFlight, Dec. 1, 2026. [Online]. Available: https://www.ainonline.com/aviation-news/futureflight/2026-12-01/year-evtols-2026-brought-real-routes-no-fares
34. “Joby, Archer push initial passenger operations to 2027,” AVweb, Nov. 2026. [Online]. Available: https://avweb.com/aviation-news/joby-archer-initial-passenger-ops-2027/
35. K. Vijay Anand, “Aircraft accessory gearboxes: functions, arrangements, design aspects and the more-electric future,” Technical Paper Series, haivijayanand.github.io, Nov. 2026. [Online]. Available: https://haivijayanand.github.io/papers/aircraft-accessory-gearboxes.html
