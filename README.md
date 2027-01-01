# CAPE / CLIFF LIGHTHOUSE

[Play the continuous shot](CAPE.mp4) · [View the contact sheet](Frames.jpg)

The red tower bands make a distance marker against the sea. The rain crosses the dark basalt before the sun lights the white tower again.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Passing storm / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the weather and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the effect of the rain geometry at frame 122.

I adapted my original landscape with a new camera move and a three-stage storm. Linked meshes carry slanted rain streaks through the scene at a constant vertical speed. Animated haze limits visibility during the shower and sunlight returns as the rain stops. The motion is keyed geometry, rebuildable directly on the Blender timeline. It does not simulate fluid collisions or runoff. Each of the six marker-bound cameras covers 40 frames.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 43.19, -29.27, 31.00 |
| CAM_02 | 41–80 | 27.29, -39.91, 28.38 |
| CAM_03 | 81–120 | 12.57, -44.25, 23.68 |
| CAM_04 | 121–160 | 0.11, -45.30, 19.08 |
| CAM_05 | 161–200 | -12.42, -44.31, 14.72 |
| CAM_06 | 201–240 | -27.32, -40.00, 10.67 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the rain geometry. Their mean absolute effect was 2.38 levels on an 8-bit luminance scale. Path length was 97.22 m. The closest sampled camera centre was 8.981 m from a mesh surface. Maximum travel between frames was 0.516 m and maximum angular change was 0.549 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
