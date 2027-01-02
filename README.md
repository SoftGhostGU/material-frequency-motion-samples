# HARVEST / WHEAT FIELD

[Play the continuous shot](HARVEST.mp4) · [View the contact sheet](Frames.jpg)

Watch the track through the wheat change from dull ochre to bright gold. Individual grain heads frame the approach to the barn.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Passing storm / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the weather and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the effect of the rain geometry at frame 122.

I used an original landscape with a new camera move and a three-stage storm. Linked meshes carry slanted rain streaks through the scene at a constant vertical speed. Animated haze limits visibility during the shower and sunlight returns as the rain stops. The motion is keyed geometry, rebuildable directly on the Blender timeline. It does not simulate fluid collisions or runoff. Each of the six marker-bound cameras covers 40 frames.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 0.00, -19.00, 1.76 |
| CAM_02 | 41–80 | 0.60, -13.64, 2.07 |
| CAM_03 | 81–120 | 1.55, -8.29, 2.99 |
| CAM_04 | 121–160 | 2.77, -2.93, 4.53 |
| CAM_05 | 161–200 | 4.39, 2.42, 6.69 |
| CAM_06 | 201–240 | 6.63, 7.78, 9.46 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the rain geometry. Their mean absolute effect was 1.36 levels on an 8-bit luminance scale. Path length was 35.92 m. The closest sampled camera centre was 1.261 m from a mesh surface. Maximum travel between frames was 0.184 m and maximum angular change was 0.406 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
