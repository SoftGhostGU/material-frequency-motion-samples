# PIER / FISHING VILLAGE

[Play the continuous shot](PIER.mp4) · [View the contact sheet](Frames.jpg)

The pier leads out to a striped beacon. Watch the boats and cabins keep their silhouettes as the beacon fades in the downpour.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Passing storm / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the weather and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the effect of the rain geometry at frame 122.

I adapted my original landscape with a new camera move and a three-stage storm. Linked meshes carry slanted rain streaks through the scene at a constant vertical speed. Animated haze limits visibility during the shower and sunlight returns as the rain stops. The motion is keyed geometry, rebuildable directly on the Blender timeline. It does not simulate fluid collisions or runoff. Each of the six marker-bound cameras covers 40 frames.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | -0.00, -28.30, 3.90 |
| CAM_02 | 41–80 | -0.57, -23.61, 5.89 |
| CAM_03 | 81–120 | -0.52, -18.44, 9.18 |
| CAM_04 | 121–160 | -0.03, -13.74, 12.58 |
| CAM_05 | 161–200 | 0.48, -9.04, 15.74 |
| CAM_06 | 201–240 | 0.60, -3.86, 17.96 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the rain geometry. Their mean absolute effect was 1.88 levels on an 8-bit luminance scale. Path length was 33.09 m. The closest sampled camera centre was 2.676 m from a mesh surface. Maximum travel between frames was 0.155 m and maximum angular change was 0.165 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
