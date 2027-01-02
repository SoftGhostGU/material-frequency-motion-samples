# SPIRES / CITY SKYLINE

[Play the continuous shot](SPIRES.mp4) · [View the contact sheet](Frames.jpg)

The dust crosses successive window grids at different depths. The gaps between the towers reveal how quickly the gust moves.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Crosswind / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the particles and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the effect of the windborne geometry at frame 122.

I used an original landscape with a new camera move. Twenty-four editable bands of dust travel across the scene at staggered speeds. Their paths combine horizontal drift, lift and a sideways oscillation. The effect is keyed 3D geometry, not a fluid or collision simulation. Scrubbing the timeline rebuilds the motion without an external cache. Six marker-bound cameras cover 40 frames each.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 0.00, -28.00, 5.15 |
| CAM_02 | 41–80 | -0.29, -18.67, 10.98 |
| CAM_03 | 81–120 | -0.23, -10.82, 22.38 |
| CAM_04 | 121–160 | -0.07, -4.42, 33.49 |
| CAM_05 | 161–200 | 0.14, 1.99, 44.27 |
| CAM_06 | 201–240 | 0.33, 9.89, 54.92 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the windborne geometry. Their mean absolute effect was 8.82 levels on an 8-bit luminance scale. Path length was 74.64 m. The closest sampled camera centre was 4.994 m from a mesh surface. Maximum travel between frames was 0.351 m and maximum angular change was 0.207 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
