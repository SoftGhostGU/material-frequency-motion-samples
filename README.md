# PICKING / TEA GARDEN

[Play the continuous shot](PICKING.mp4) · [View the contact sheet](Frames.jpg)

Tea rows make a grid for tracking the leaves across the slope.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Crosswind / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the particles and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the effect of the windborne geometry at frame 122.

I adapted my original landscape with a new camera move. Twenty-four editable bands of leaves travel across the scene at staggered speeds. Their paths combine horizontal drift, lift and a sideways oscillation. The effect is keyed 3D geometry, not a fluid or collision simulation. Scrubbing the timeline rebuilds the motion without an external cache. Six marker-bound cameras cover 40 frames each.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 19.40, -24.18, 6.36 |
| CAM_02 | 41–80 | 10.60, -24.10, 6.70 |
| CAM_03 | 81–120 | 4.36, -23.30, 9.01 |
| CAM_04 | 121–160 | -0.37, -23.00, 11.50 |
| CAM_05 | 161–200 | -5.13, -23.18, 13.79 |
| CAM_06 | 201–240 | -11.45, -23.82, 16.30 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the windborne geometry. Their mean absolute effect was 2.27 levels on an 8-bit luminance scale. Path length was 41.96 m. The closest sampled camera centre was 6.137 m from a mesh surface. Maximum travel between frames was 0.248 m and maximum angular change was 0.376 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
