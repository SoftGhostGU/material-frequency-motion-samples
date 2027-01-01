# TOWERS / CITY

[Play the continuous shot](TOWERS.mp4) · [View the contact sheet](Frames.jpg)

Window rows stay visible through the rain as the camera climbs from street level. Watch the far roofs return as the sky clears.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Passing storm / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the weather and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the effect of the rain geometry at frame 122.

I adapted my original landscape with a new camera move and a three-stage storm. Linked meshes carry slanted rain streaks through the scene at a constant vertical speed. Animated haze limits visibility during the shower and sunlight returns as the rain stops. The motion is keyed geometry, rebuildable directly on the Blender timeline. It does not simulate fluid collisions or runoff. Each of the six marker-bound cameras covers 40 frames.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | -0.00, -28.30, 6.90 |
| CAM_02 | 41–80 | -0.57, -20.70, 11.75 |
| CAM_03 | 81–120 | -0.52, -12.32, 23.18 |
| CAM_04 | 121–160 | -0.03, -4.71, 36.20 |
| CAM_05 | 161–200 | 0.48, 2.92, 48.98 |
| CAM_06 | 201–240 | 0.60, 11.31, 59.24 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the rain geometry. Their mean absolute effect was 1.84 levels on an 8-bit luminance scale. Path length was 74.8 m. The closest sampled camera centre was 5.637 m from a mesh surface. Maximum travel between frames was 0.381 m and maximum angular change was 0.229 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
