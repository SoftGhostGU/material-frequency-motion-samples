# ROAD / CONCRETE VIADUCT

[Download the 10-second shot](ROAD.mp4) · [Open the six-frame strip](Frames.jpg)

Follow the concrete viaduct as its middle supports break away and its upper assembly hits the segmented floor.

Baked Bullet rigid bodies. Only the two initiating rams are driven. Pre-cut joints and proxy collisions, not a structural safety model.

Blender 4.5.6 LTS · Cycles · 24 fps · 672 × 378 preview · silent

### How to inspect the test
The orange bearings are held by four breakable fixed joints. Red actuators hit them from inside. The upper model rides a single dynamic deck with a proxy mass of 70 kg. Neither the deck nor the twenty lower panels have transform keys. The first lower panel moves down by over 0.012 scene units at frame 107. Scrub frames 100–140 for the second failure.

| Solver run | Final deck Z | Panels below Z 0.85 |
|---|---:|---:|
| Impact with breakable joints | 0.336 | 20 |
| Actuator contact disabled | 3.244 | 0 |
| Lower joints reinforced | 1.529 | 0 |
| Same joints with a 6 kg upper proxy | 1.529 | 2 |

### Frame trace
The right actuator starts 3 frames later. The deck tilts by 3.0 degrees at frame 96. Its pitch and the separation of the panels come from the baked solve.

| Frame | Deck height | Rotation in degrees | Dropped panels |
|---:|---:|---:|---:|
| 35 | 3.244 | 0.0 | 0 |
| 72 | 3.095 | 1.19 | 0 |
| 96 | 2.241 | 3.0 | 0 |
| 110 | 1.465 | 1.06 | 0 |
| 120 | 1.041 | 3.47 | 20 |
| 134 | 0.386 | 0.68 | 20 |
| 180 | 0.336 | 0.79 | 20 |

All runs use 240 frames, world time scale 0.28, eight substeps and 32 solver iterations. The preview shows the first run. This is a scale-model test of the failure sequence. It uses a common test rig across architectural studies, without smoke or a fine debris pass.

Compare the initial bearings with the displaced floor panels at the end. Three control runs isolate actuator contact, joint strength and upper mass. Editable project reserved for platform delivery.
