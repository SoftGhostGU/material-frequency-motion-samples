# LANE / OLD TOWN LANE

[Play the continuous shot](LANE.mp4) · [View the contact sheet](Frames.jpg)

Watch the leaves pass the shaded balconies and enter the light.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Crosswind / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the particles and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the effect of the windborne geometry at frame 122.

I adapted my original landscape with a new camera move. Twenty-four editable bands of leaves travel across the scene at staggered speeds. Their paths combine horizontal drift, lift and a sideways oscillation. The effect is keyed 3D geometry, not a fluid or collision simulation. Scrubbing the timeline rebuilds the motion without an external cache. Six marker-bound cameras cover 40 frames each.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 0.00, -28.00, 1.86 |
| CAM_02 | 41–80 | -0.15, -21.06, 2.43 |
| CAM_03 | 81–120 | -0.10, -15.21, 3.55 |
| CAM_04 | 121–160 | -0.07, -10.44, 4.38 |
| CAM_05 | 161–200 | -0.00, -5.68, 4.65 |
| CAM_06 | 201–240 | 0.19, 0.20, 4.65 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the windborne geometry. Their mean absolute effect was 0.83 levels on an 8-bit luminance scale. Path length was 35.23 m. The closest sampled camera centre was 0.348 m from a mesh surface. Maximum travel between frames was 0.18 m and maximum angular change was 0.102 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
