# SADDLE / SNOW PASS

[Play the continuous shot](SADDLE.mp4) · [View the contact sheet](Frames.jpg)

The roadside poles remain visible while the distant pass fades behind rain. Follow the bend in the road as the snow lights up again.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Passing storm / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the weather and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the effect of the rain geometry at frame 122.

I used an original landscape with a new camera move and a three-stage storm. Linked meshes carry slanted rain streaks through the scene at a constant vertical speed. Animated haze limits visibility during the shower and sunlight returns as the rain stops. The motion is keyed geometry, rebuildable directly on the Blender timeline. It does not simulate fluid collisions or runoff. Each of the six marker-bound cameras covers 40 frames.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 2.92, -26.00, 2.34 |
| CAM_02 | 41–80 | -0.29, -18.13, 2.68 |
| CAM_03 | 81–120 | -3.22, -10.27, 3.68 |
| CAM_04 | 121–160 | -1.57, -2.40, 5.37 |
| CAM_05 | 161–200 | 2.47, 5.46, 7.72 |
| CAM_06 | 201–240 | 3.01, 13.33, 10.74 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the rain geometry. Their mean absolute effect was 1.15 levels on an 8-bit luminance scale. Path length was 52.42 m. The closest sampled camera centre was 2.006 m from a mesh surface. Maximum travel between frames was 0.248 m and maximum angular change was 0.866 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
