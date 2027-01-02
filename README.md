# CONCOURSE / STATION PLAZA

[Play the continuous shot](CONCOURSE.mp4) · [View the contact sheet](Frames.jpg)

The clock over the entrance anchors the view while leaves sweep across the open station square.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Crosswind / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the particles and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the effect of the windborne geometry at frame 122.

I used an original landscape with a new camera move. Twenty-four editable bands of leaves travel across the scene at staggered speeds. Their paths combine horizontal drift, lift and a sideways oscillation. The effect is keyed 3D geometry, not a fluid or collision simulation. Scrubbing the timeline rebuilds the motion without an external cache. Six marker-bound cameras cover 40 frames each.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 0.00, -26.00, 3.15 |
| CAM_02 | 41–80 | -1.16, -21.04, 4.15 |
| CAM_03 | 81–120 | -1.37, -16.87, 6.11 |
| CAM_04 | 121–160 | -0.95, -13.46, 7.88 |
| CAM_05 | 161–200 | -0.11, -10.05, 9.29 |
| CAM_06 | 201–240 | 1.06, -5.86, 10.53 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the windborne geometry. Their mean absolute effect was 1.46 levels on an 8-bit luminance scale. Path length was 26.97 m. The closest sampled camera centre was 2.331 m from a mesh surface. Maximum travel between frames was 0.133 m and maximum angular change was 0.187 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
