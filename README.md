# GLACIAL CIRQUE / Slab release

[Watch the ten-second trial](CIRQUE.mp4) · [Inspect six frames](Frames.jpg)

The headwall curves around the release area, framing the opening gap.

Blender 4.5.6 LTS · Cycles · 24 fps · 672 × 378 · Silent

### What is solved
A bonded slab of 96 rigid proxies starts on a 36.8 degree incline. Gravity opens the crown gap. Rock impacts load the breakable joints, and the released pieces tumble into the runout. The camera follows the measured mean displacement. No solid has a prescribed travel path.

This study uses the same solver across ten terrains. Geometry, contact points and joint thresholds vary. Scenery is a visual reference only. The physical contacts in this trial are the bed, outcrops, snow blocks and flat runout.

### Reproducible checks
Raising friction on both the blocks and incline to 1 reduces mean horizontal travel from 13.8 to 0.23 scene units over 240 frames. Both runs use six substeps, 14 iterations and 0.76 time scale.

A second pass samples 623 abrupt changes in velocity and emits 2,800 fine particles weighted by impulse magnitude. Each inherits part of the local velocity and then responds to drag, settling and crosswind. At frame 120, 999 particles are at least two units behind the median solid X and over 0.45 units above the bed.

| Frame | Mean X travel | Airborne particles behind the slide |
|---:|---:|---:|
| 1 | 0.0 | 0 |
| 36 | 2.41 | 0 |
| 60 | 4.41 | 79 |
| 90 | 7.11 | 363 |
| 120 | 10.27 | 999 |
| 150 | 12.25 | 599 |
| 180 | 13.36 | 397 |
| 210 | 13.67 | 232 |
| 240 | 13.8 | 99 |

The Bullet bake and powder shape keys are embedded. Rebuild the powder after changing solid contacts. This is a stylized VFX trial with one-way coupling and pre-cut fracture boundaries. It does not model continuum snow, fluid turbulence or avalanche hazard. The editable project, rebuild scripts and full-resolution renders are reserved for ClawHunt delivery.
