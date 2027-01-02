# MARINA / LAKESIDE TOWN

[Play the continuous shot](MARINA.mp4) · [View the contact sheet](Frames.jpg)

The lamps along the lakefront give a scale for the shower. Compare the dark windows in the rain with the sunlit facades after it clears.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Passing storm / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the weather and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the effect of the rain geometry at frame 122.

I used an original landscape with a new camera move and a three-stage storm. Linked meshes carry slanted rain streaks through the scene at a constant vertical speed. Animated haze limits visibility during the shower and sunlight returns as the rain stops. The motion is keyed geometry, rebuildable directly on the Blender timeline. It does not simulate fluid collisions or runoff. Each of the six marker-bound cameras covers 40 frames.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 17.00, -28.30, 3.00 |
| CAM_02 | 41–80 | 21.39, -20.21, 4.51 |
| CAM_03 | 81–120 | 23.19, -13.02, 7.16 |
| CAM_04 | 121–160 | 22.36, -6.72, 9.82 |
| CAM_05 | 161–200 | 19.64, -0.42, 12.27 |
| CAM_06 | 201–240 | 15.61, 6.80, 14.32 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the rain geometry. Their mean absolute effect was 1.45 levels on an 8-bit luminance scale. Path length was 48.73 m. The closest sampled camera centre was 3.0 m from a mesh surface. Maximum travel between frames was 0.242 m and maximum angular change was 0.247 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
