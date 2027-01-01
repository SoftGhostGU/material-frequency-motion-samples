# GLACIER / GLACIER

[Play the continuous shot](GLACIER.mp4) · [View the contact sheet](Frames.jpg)

Watch the streaks against the blue gaps between bright ice faces. The sunlight returns across the floes after the shower.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Passing storm / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the weather and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the effect of the rain geometry at frame 122.

I adapted my original landscape with a new camera move and a three-stage storm. Linked meshes carry slanted rain streaks through the scene at a constant vertical speed. Animated haze limits visibility during the shower and sunlight returns as the rain stops. The motion is keyed geometry, rebuildable directly on the Blender timeline. It does not simulate fluid collisions or runoff. Each of the six marker-bound cameras covers 40 frames.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | -22.89, -31.88, 6.90 |
| CAM_02 | 41–80 | -14.47, -32.35, 7.77 |
| CAM_03 | 81–120 | -6.16, -31.70, 9.89 |
| CAM_04 | 121–160 | 0.51, -31.30, 12.58 |
| CAM_05 | 161–200 | 7.19, -31.55, 15.53 |
| CAM_06 | 201–240 | 15.48, -31.98, 18.14 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the rain geometry. Their mean absolute effect was 1.78 levels on an 8-bit luminance scale. Path length was 48.58 m. The closest sampled camera centre was 6.91 m from a mesh surface. Maximum travel between frames was 0.229 m and maximum angular change was 0.337 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
