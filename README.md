# RIM / CRATER LAKE

[Play the continuous shot](RIM.mp4) · [View the contact sheet](Frames.jpg)

The high crater rim fades while the near rocks stay visible. Watch the light open up over the lake again.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Passing storm / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the weather and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the effect of the rain geometry at frame 122.

I adapted my original landscape with a new camera move and a three-stage storm. Linked meshes carry slanted rain streaks through the scene at a constant vertical speed. Animated haze limits visibility during the shower and sunlight returns as the rain stops. The motion is keyed geometry, rebuildable directly on the Blender timeline. It does not simulate fluid collisions or runoff. Each of the six marker-bound cameras covers 40 frames.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | -0.00, -20.30, 4.90 |
| CAM_02 | 41–80 | -5.21, -17.55, 8.63 |
| CAM_03 | 81–120 | -7.00, -14.52, 16.88 |
| CAM_04 | 121–160 | -4.10, -11.77, 26.15 |
| CAM_05 | 161–200 | 1.35, -9.01, 35.18 |
| CAM_06 | 201–240 | 6.26, -5.97, 42.30 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the rain geometry. Their mean absolute effect was 1.22 levels on an 8-bit luminance scale. Path length was 50.13 m. The closest sampled camera centre was 4.9 m from a mesh surface. Maximum travel between frames was 0.276 m and maximum angular change was 0.483 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
