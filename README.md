# TURBINES / WIND FARM

[Play the continuous shot](TURBINES.mp4) · [View the contact sheet](Frames.jpg)

The moving rotors give a second scale for the gust. Follow the dust across the gaps between turbine towers.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Crosswind / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the particles and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the effect of the windborne geometry at frame 122.

I used an original landscape with a new camera move. Twenty-four editable bands of dust travel across the scene at staggered speeds. Their paths combine horizontal drift, lift and a sideways oscillation. The effect is keyed 3D geometry, not a fluid or collision simulation. Scrubbing the timeline rebuilds the motion without an external cache. Six marker-bound cameras cover 40 frames each.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | -27.55, -31.70, 9.15 |
| CAM_02 | 41–80 | -15.24, -34.07, 9.39 |
| CAM_03 | 81–120 | -6.08, -34.16, 11.50 |
| CAM_04 | 121–160 | 0.57, -34.00, 13.89 |
| CAM_05 | 161–200 | 7.27, -33.97, 16.28 |
| CAM_06 | 201–240 | 16.50, -33.59, 19.00 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the windborne geometry. Their mean absolute effect was 3.34 levels on an 8-bit luminance scale. Path length was 58.33 m. The closest sampled camera centre was 8.911 m from a mesh surface. Maximum travel between frames was 0.346 m and maximum angular change was 0.446 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
