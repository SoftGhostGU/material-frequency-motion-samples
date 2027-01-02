# COLLEGE / CAMPUS

[Play the continuous shot](COLLEGE.mp4) · [View the contact sheet](Frames.jpg)

Watch the leaves turn edge on as they pass the colonnade. The clock tower keeps the camera move easy to follow.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Crosswind / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the particles and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the effect of the windborne geometry at frame 122.

I used an original landscape with a new camera move. Twenty-four editable bands of leaves travel across the scene at staggered speeds. Their paths combine horizontal drift, lift and a sideways oscillation. The effect is keyed 3D geometry, not a fluid or collision simulation. Scrubbing the timeline rebuilds the motion without an external cache. Six marker-bound cameras cover 40 frames each.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 0.00, -25.00, 3.15 |
| CAM_02 | 41–80 | -1.49, -19.84, 4.36 |
| CAM_03 | 81–120 | -1.75, -15.50, 6.72 |
| CAM_04 | 121–160 | -1.19, -11.96, 8.88 |
| CAM_05 | 161–200 | -0.09, -8.41, 10.69 |
| CAM_06 | 201–240 | 1.37, -4.06, 12.34 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the windborne geometry. Their mean absolute effect was 1.96 levels on an 8-bit luminance scale. Path length was 28.91 m. The closest sampled camera centre was 2.21 m from a mesh surface. Maximum travel between frames was 0.141 m and maximum angular change was 0.266 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
