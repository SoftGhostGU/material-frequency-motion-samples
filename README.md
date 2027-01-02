# STRATA / RED CANYON

[Play the continuous shot](STRATA.mp4) · [View the contact sheet](Frames.jpg)

The rain softens the distant canyon rim before the close sandstone bands. Follow the stream into the clearing.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Passing storm / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the weather and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the effect of the rain geometry at frame 122.

I used an original landscape with a new camera move and a three-stage storm. Linked meshes carry slanted rain streaks through the scene at a constant vertical speed. Animated haze limits visibility during the shower and sunlight returns as the rain stops. The motion is keyed geometry, rebuildable directly on the Blender timeline. It does not simulate fluid collisions or runoff. Each of the six marker-bound cameras covers 40 frames.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 19.13, -29.61, 7.00 |
| CAM_02 | 41–80 | 10.87, -28.92, 7.40 |
| CAM_03 | 81–120 | 4.63, -27.76, 9.36 |
| CAM_04 | 121–160 | -0.34, -27.30, 11.82 |
| CAM_05 | 161–200 | -5.38, -27.67, 14.49 |
| CAM_06 | 201–240 | -11.75, -28.69, 17.23 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the rain geometry. Their mean absolute effect was 1.36 levels on an 8-bit luminance scale. Path length was 41.67 m. The closest sampled camera centre was 6.889 m from a mesh surface. Maximum travel between frames was 0.227 m and maximum angular change was 0.307 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
