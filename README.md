# FIELD / OPEN STADIUM

[Play the continuous shot](FIELD.mp4) · [View the contact sheet](Frames.jpg)

The pitch markings show the distance to the opposite stand as the weather closes in. Watch the colour return to the turf.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Passing storm / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the weather and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the effect of the rain geometry at frame 122.

I adapted my original landscape with a new camera move and a three-stage storm. Linked meshes carry slanted rain streaks through the scene at a constant vertical speed. Animated haze limits visibility during the shower and sunlight returns as the rain stops. The motion is keyed geometry, rebuildable directly on the Blender timeline. It does not simulate fluid collisions or runoff. Each of the six marker-bound cameras covers 40 frames.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 10.00, -24.30, 3.90 |
| CAM_02 | 41–80 | 6.30, -18.97, 5.89 |
| CAM_03 | 81–120 | 2.46, -13.08, 9.18 |
| CAM_04 | 121–160 | -1.01, -7.74, 12.58 |
| CAM_05 | 161–200 | -4.51, -2.38, 15.74 |
| CAM_06 | 201–240 | -8.43, 3.51, 17.96 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the rain geometry. Their mean absolute effect was 1.73 levels on an 8-bit luminance scale. Path length was 42.73 m. The closest sampled camera centre was 3.83 m from a mesh surface. Maximum travel between frames was 0.196 m and maximum angular change was 0.555 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
