# BROOK / RIVER VILLAGE

[Play the continuous shot](BROOK.mp4) · [View the contact sheet](Frames.jpg)

Track the leaves over the bridge and down the river corridor.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Crosswind / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the particles and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the effect of the windborne geometry at frame 122.

I adapted my original landscape with a new camera move. Twenty-four editable bands of leaves travel across the scene at staggered speeds. Their paths combine horizontal drift, lift and a sideways oscillation. The effect is keyed 3D geometry, not a fluid or collision simulation. Scrubbing the timeline rebuilds the motion without an external cache. Six marker-bound cameras cover 40 frames each.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 1.14, -28.00, 6.96 |
| CAM_02 | 41–80 | -0.14, -22.05, 8.16 |
| CAM_03 | 81–120 | -1.07, -17.05, 10.53 |
| CAM_04 | 121–160 | -1.51, -12.95, 12.59 |
| CAM_05 | 161–200 | -1.43, -8.84, 14.10 |
| CAM_06 | 201–240 | -0.59, -3.81, 15.34 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the windborne geometry. Their mean absolute effect was 2.52 levels on an 8-bit luminance scale. Path length was 32.07 m. The closest sampled camera centre was 6.234 m from a mesh surface. Maximum travel between frames was 0.157 m and maximum angular change was 0.185 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
