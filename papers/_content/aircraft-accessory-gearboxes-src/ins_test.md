
## Test Rigs

Fig. 16 shows the architecture of a typical gearbox endurance and attitude rig. An electric motor with a variable-frequency drive turns the input through a torque meter and a representative PTO shaft. The gearbox is mounted on a table that can be tilted in pitch and roll. Each pad is loaded by a dynamometer, by the real accessory with a load bank or load valve, or by a motoring machine for start simulation. An oil console supplies, scavenges and cools the oil and carries debris sensors, and a data acquisition system records the channels listed in Section XVI-C.

Rig design involves many of the same problems as the gearbox: rig shafts and couplings have their own critical speeds and torsional modes, which must not coincide with the gearbox's, and the loading machines must follow the load spectrum's transients (starts, generator faults) without exciting rig resonances. Closed-loop arrangements save energy for long tests of shafts and couplings (Example 17), while open-loop rigs are needed to represent real accessory loads on complete gearboxes.

![Architecture of a gearbox endurance and attitude test rig.](fig/fig16_rig){#fig:rig .wide width=100%}

## Acceptance Testing After Manufacture and Overhaul

Every new or overhauled gearbox passes a shorter acceptance test before it returns to service. Table IX lists typical elements. The acceptance test is also the baseline for condition monitoring: vibration and temperature signatures recorded at acceptance are the reference against which fleet data are trended.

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

Step changes or rising slopes then flag the start of damage, as in Fig. 12, and the stored raw data allow detailed diagnosis afterwards.
