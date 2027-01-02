# GANTRY / CARGO PORT

[Play the continuous shot](GANTRY.mp4) · [View the contact sheet](Frames.jpg)

The crane legs frame the spray passing over the ship. Compare the bright mist against the darker hull and quay.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Crosswind / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the particles and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the effect of the windborne geometry at frame 122.

I used an original landscape with a new camera move. Twenty-four editable bands of spray travel across the scene at staggered speeds. Their paths combine horizontal drift, lift and a sideways oscillation. The effect is keyed 3D geometry, not a fluid or collision simulation. Scrubbing the timeline rebuilds the motion without an external cache. Six marker-bound cameras cover 40 frames each.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 31.00, 33.00, 10.15 |
| CAM_02 | 41–80 | 38.88, 20.64, 11.87 |
| CAM_03 | 81–120 | 41.92, 10.13, 15.24 |
| CAM_04 | 121–160 | 40.77, 1.40, 18.40 |
| CAM_05 | 161–200 | 36.58, -7.37, 21.20 |
| CAM_06 | 201–240 | 29.25, -17.93, 23.85 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the windborne geometry. Their mean absolute effect was 9.61 levels on an 8-bit luminance scale. Path length was 73.15 m. The closest sampled camera centre was 10.15 m from a mesh surface. Maximum travel between frames was 0.392 m and maximum angular change was 0.666 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
