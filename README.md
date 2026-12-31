# OPEN FACE / Slab release

[Watch the ten-second trial](FELL.mp4) · [Inspect six frames](Frames.jpg)

The wide, exposed bed makes the gap at the crown easy to see.

Blender 4.5.6 LTS · Cycles · 24 fps · 672 × 378 · Silent

### What is solved
A bonded slab of 96 rigid proxies starts on a 31.0 degree incline. Gravity opens the crown gap. Rock impacts load the breakable joints, and the released pieces tumble into the runout. The camera follows the measured mean displacement. No solid has a prescribed travel path.

This study uses the same solver across ten terrains. Geometry, contact points and joint thresholds vary. Scenery is a visual reference only. The physical contacts in this trial are the bed, outcrops, snow blocks and flat runout.

### Reproducible checks
Raising friction on both the blocks and incline to 1 reduces mean horizontal travel from 12.63 to 0.13 scene units over 240 frames. Both runs use six substeps, 14 iterations and 0.76 time scale.

A second pass samples 473 abrupt changes in velocity and emits 2,800 fine particles weighted by impulse magnitude. Each inherits part of the local velocity and then responds to drag, settling and crosswind. At frame 138, 852 particles are at least two units behind the median solid X and over 0.45 units above the bed.

| Frame | Mean X travel | Airborne particles behind the slide |
|---:|---:|---:|
| 1 | 0.0 | 0 |
| 36 | 2.13 | 0 |
| 60 | 4.43 | 164 |
| 90 | 6.26 | 399 |
| 120 | 9.0 | 720 |
| 150 | 11.08 | 678 |
| 180 | 12.04 | 250 |
| 210 | 12.32 | 90 |
| 240 | 12.63 | 54 |

The Bullet bake and powder shape keys are embedded. Rebuild the powder after changing solid contacts. This is a stylized VFX trial with one-way coupling and pre-cut fracture boundaries. It does not model continuum snow, fluid turbulence or avalanche hazard. The editable project, rebuild scripts and full-resolution renders are reserved for ClawHunt delivery.
