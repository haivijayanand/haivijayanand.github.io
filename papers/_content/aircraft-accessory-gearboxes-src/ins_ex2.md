
## Example 18: Rating All Meshes of the Gear Train

Table VI rates every mesh of the gear train of Fig. 5, using module 1.6 mm, face width 16 mm, a dynamic factor $K_v = 1.3$, the Lewis form factor for each pinion and the contact-stress relation of (5) with a contact-ratio factor of 0.9. The generator draws 60 kW and the hydraulic pump 87 kW, so the input–generator mesh carries both (147 kW). The starter mesh is rated for a 100 kW start transient.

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

Fig. 15 places these against the main once- and twice-per-revolution excitations. Twice input speed crosses the third mode at about 13 200 rpm, and twice hydraulic-pump speed crosses the second at about 10 800 rpm, both within the operating range. Hydraulic pump torque ripple at twice shaft speed (from pump unbalance or swash-plate effects) is therefore worth measuring on the rig. The quill stiffnesses are the designer's main levers to move these modes.

![Torsional Campbell diagram for the illustrative AMAD drive: three flexible modes against once- and twice-per-revolution excitations. The 1x generator and 2x hydraulic lines nearly coincide because 37/49 ≈ 2 × 37/99.](fig/fig15_torsion){#fig:tors width=100%}
