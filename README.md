# SPRUCE FOREST / Powder avalanche

[Watch the ten-second trial](CANOPY.mp4) · [Inspect six frames](Frames.jpg)

Use the firs beside the runout to judge the speed of the debris.

Blender 4.5.6 LTS · Cycles · 24 fps · 672 × 378 · Silent

### What is solved
At release, 142 free rigid pieces in two layers rest on a 38.05 degree bed. Gravity, contact friction and collisions determine the travel. The camera follows the measured mean displacement. The detailed crust meshes ride on box colliders.

Low basal friction and greater rebound spread the debris beyond the slope break. Watch the dust stay over the impact zone while the dense core runs ahead.

These studies share a solver. Each terrain has its own layout, release settings and bake. Only the bed, outcrops, snow pieces, runout, toe rocks where present and inner walls in the chute act as colliders. Scenic landmarks are visual references.

### Reproducible checks
Raising friction on both the blocks and incline to 1 reduces mean horizontal travel from 14.65 to 2.19 scene units over 240 frames. Both runs use six substeps, 14 iterations and 1.0 time scale.

A second pass samples 1313 abrupt changes in velocity and emits 5,200 fine particles weighted by velocity change. Each inherits part of the local velocity and then responds to drag, settling and crosswind. At frame 90, 2033 particles are at least two units behind the median solid X and over 0.45 units above the bed.

| Frame | Mean X travel | Airborne particles behind the slide |
|---:|---:|---:|
| 1 | 0.0 | 0 |
| 36 | 4.34 | 84 |
| 60 | 7.42 | 367 |
| 90 | 11.17 | 2033 |
| 120 | 13.34 | 1148 |
| 150 | 14.33 | 516 |
| 180 | 14.52 | 158 |
| 210 | 14.61 | 57 |
| 240 | 14.65 | 21 |

The Bullet bake and powder shape keys are embedded. Rebuild the powder after changing solid contacts. This is a stylized VFX trial with one-way coupling and discrete snow pieces. It does not model continuum snow, fluid turbulence or avalanche hazard. The editable project, rebuild scripts and full-resolution renders are reserved for ClawHunt delivery.
