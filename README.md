# FOUNDRY / ABANDONED MILL

[Play the continuous shot](FOUNDRY.mp4) · [View the contact sheet](Frames.jpg)

The chimneys give a vertical reference for the crossing dust.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Crosswind / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the particles and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the effect of the windborne geometry at frame 122.

I adapted my original landscape with a new camera move. Twenty-four editable bands of dust travel across the scene at staggered speeds. Their paths combine horizontal drift, lift and a sideways oscillation. The effect is keyed 3D geometry, not a fluid or collision simulation. Scrubbing the timeline rebuilds the motion without an external cache. Six marker-bound cameras cover 40 frames each.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 0.00, -31.00, 8.36 |
| CAM_02 | 41–80 | 1.54, -26.82, 10.28 |
| CAM_03 | 81–120 | 1.72, -23.31, 14.05 |
| CAM_04 | 121–160 | 0.85, -20.47, 17.51 |
| CAM_05 | 161–200 | -0.39, -17.60, 20.41 |
| CAM_06 | 201–240 | -1.44, -14.06, 23.05 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the windborne geometry. Their mean absolute effect was 9.25 levels on an 8-bit luminance scale. Path length was 27.85 m. The closest sampled camera centre was 3.998 m from a mesh surface. Maximum travel between frames was 0.132 m and maximum angular change was 0.241 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
