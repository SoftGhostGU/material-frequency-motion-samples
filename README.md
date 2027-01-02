# CAMELLIA / TEA GARDEN

[Play the continuous shot](CAMELLIA.mp4) · [View the contact sheet](Frames.jpg)

Follow the rows of tea bushes to the houses. The far roofline fades first in the downpour and sunlight returns along the field edges.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Passing storm / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the weather and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the effect of the rain geometry at frame 122.

I used an original landscape with a new camera move and a three-stage storm. Linked meshes carry slanted rain streaks through the scene at a constant vertical speed. Animated haze limits visibility during the shower and sunlight returns as the rain stops. The motion is keyed geometry, rebuildable directly on the Blender timeline. It does not simulate fluid collisions or runoff. Each of the six marker-bound cameras covers 40 frames.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 19.40, -24.48, 6.00 |
| CAM_02 | 41–80 | 10.96, -24.57, 6.40 |
| CAM_03 | 81–120 | 4.63, -23.70, 8.36 |
| CAM_04 | 121–160 | -0.34, -23.30, 10.82 |
| CAM_05 | 161–200 | -5.37, -23.59, 13.49 |
| CAM_06 | 201–240 | -11.84, -24.28, 16.23 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the rain geometry. Their mean absolute effect was 1.57 levels on an 8-bit luminance scale. Path length was 42.06 m. The closest sampled camera centre was 5.889 m from a mesh surface. Maximum travel between frames was 0.233 m and maximum angular change was 0.364 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
