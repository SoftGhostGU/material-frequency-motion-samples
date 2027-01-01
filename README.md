# VALLEY / RIVER VILLAGE

[Play the continuous shot](VALLEY.mp4) · [View the contact sheet](Frames.jpg)

Follow the river between the two crossings. The farther rooftops fade in the downpour and regain colour as it clears.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Passing storm / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the weather and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the effect of the rain geometry at frame 122.

I adapted my original landscape with a new camera move and a three-stage storm. Linked meshes carry slanted rain streaks through the scene at a constant vertical speed. Animated haze limits visibility during the shower and sunlight returns as the rain stops. The motion is keyed geometry, rebuildable directly on the Blender timeline. It does not simulate fluid collisions or runoff. Each of the six marker-bound cameras covers 40 frames.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 1.14, -28.30, 8.50 |
| CAM_02 | 41–80 | -0.32, -23.45, 10.14 |
| CAM_03 | 81–120 | -1.36, -18.10, 12.44 |
| CAM_04 | 121–160 | -1.47, -13.24, 14.67 |
| CAM_05 | 161–200 | -0.89, -8.37, 16.65 |
| CAM_06 | 201–240 | 0.03, -3.01, 17.89 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the rain geometry. Their mean absolute effect was 1.68 levels on an 8-bit luminance scale. Path length was 32.26 m. The closest sampled camera centre was 6.998 m from a mesh surface. Maximum travel between frames was 0.151 m and maximum angular change was 0.192 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
