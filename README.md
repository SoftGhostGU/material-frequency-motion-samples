# GROVE / BAMBOO

[Play the continuous shot](GROVE.mp4) · [View the contact sheet](Frames.jpg)

The rain falls at an angle to the upright bamboo. The gaps between stems reveal the brighter path after the storm.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Passing storm / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the weather and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the effect of the rain geometry at frame 122.

I adapted my original landscape with a new camera move and a three-stage storm. Linked meshes carry slanted rain streaks through the scene at a constant vertical speed. Animated haze limits visibility during the shower and sunlight returns as the rain stops. The motion is keyed geometry, rebuildable directly on the Blender timeline. It does not simulate fluid collisions or runoff. Each of the six marker-bound cameras covers 40 frames.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | -1.30, -28.00, 2.43 |
| CAM_02 | 41–80 | -1.56, -22.18, 2.98 |
| CAM_03 | 81–120 | -0.42, -15.76, 3.78 |
| CAM_04 | 121–160 | 1.04, -9.93, 4.53 |
| CAM_05 | 161–200 | 1.82, -4.09, 5.18 |
| CAM_06 | 201–240 | 1.20, 2.34, 5.57 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the rain geometry. Their mean absolute effect was 1.5 levels on an 8-bit luminance scale. Path length was 36.82 m. The closest sampled camera centre was 0.791 m from a mesh surface. Maximum travel between frames was 0.166 m and maximum angular change was 0.231 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
