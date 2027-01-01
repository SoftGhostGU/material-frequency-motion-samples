# MERGE / ROAD INTERCHANGE

[Play the continuous shot](MERGE.mp4) · [View the contact sheet](Frames.jpg)

Dust crosses the road markings on the upper and lower decks.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Crosswind / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the particles and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the effect of the windborne geometry at frame 122.

I adapted my original landscape with a new camera move. Twenty-four editable bands of dust travel across the scene at staggered speeds. Their paths combine horizontal drift, lift and a sideways oscillation. The effect is keyed 3D geometry, not a fluid or collision simulation. Scrubbing the timeline rebuilds the motion without an external cache. Six marker-bound cameras cover 40 frames each.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 14.00, -32.00, 12.36 |
| CAM_02 | 41–80 | 7.96, -26.86, 13.97 |
| CAM_03 | 81–120 | 2.61, -25.02, 17.14 |
| CAM_04 | 121–160 | -2.06, -25.78, 20.00 |
| CAM_05 | 161–200 | -6.73, -28.33, 22.31 |
| CAM_06 | 201–240 | -12.09, -32.93, 24.35 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the windborne geometry. Their mean absolute effect was 11.92 levels on an 8-bit luminance scale. Path length was 41.12 m. The closest sampled camera centre was 7.846 m from a mesh surface. Maximum travel between frames was 0.216 m and maximum angular change was 0.348 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
