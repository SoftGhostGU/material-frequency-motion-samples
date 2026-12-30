# PARK / PARKING GARAGE

[Download the 10-second shot](PARK.mp4) · [Open the six-frame strip](Frames.jpg)

Follow the parking garage as its middle supports break away and its upper assembly hits the segmented floor.

Baked Bullet rigid bodies. Only the two initiating rams are driven. Pre-cut joints and proxy collisions, not a structural safety model.

Blender 4.5.6 LTS · Cycles · 24 fps · 672 × 378 preview · silent

### How to inspect the test
The orange bearings are held by four breakable fixed joints. Red actuators hit them from inside. The upper model rides a single dynamic deck with a proxy mass of 65 kg. Neither the deck nor the twenty lower panels have transform keys. The first lower panel moves down by over 0.012 scene units at frame 107. Scrub frames 100–140 for the second failure.

| Solver run | Final deck Z | Panels below Z 0.85 |
|---|---:|---:|
| Impact with breakable joints | 0.336 | 20 |
| Actuator contact disabled | 3.244 | 0 |
| Lower joints reinforced | 1.529 | 0 |

### Frame trace
The right actuator starts 4 frames later. The deck tilts by 3.94 degrees at frame 96. Its pitch and the separation of the panels come from the baked solve.

| Frame | Deck height | Rotation in degrees | Dropped panels |
|---:|---:|---:|---:|
| 35 | 3.244 | 0.0 | 0 |
| 72 | 3.102 | 1.53 | 0 |
| 96 | 2.259 | 3.94 | 0 |
| 110 | 1.482 | 1.76 | 0 |
| 120 | 1.086 | 2.77 | 20 |
| 134 | 0.411 | 1.45 | 20 |
| 180 | 0.336 | 0.47 | 20 |

All runs use 240 frames, world time scale 0.28, eight substeps and 32 solver iterations. The preview shows the first run. This is a scale-model test of the failure sequence. It uses a common test rig across architectural studies, without smoke or a fine debris pass.

Compare the initial bearings with the displaced floor panels at the end. Two additional solver runs test the same structure with retained supports and with a reinforced floor. Editable project reserved for platform delivery.
