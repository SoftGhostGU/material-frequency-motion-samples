# CALDERA / CRATER LAKE

[Play the continuous shot](CALDERA.mp4) · [View the contact sheet](Frames.jpg)

The upper rim and the shore catch the same cloud at different heights. Compare them with the darker inner wall.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Cloud transit from 15:00 to 16:00 / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the clouds and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the impact of the cloud shapes at frame 122.

One hour is compressed to ten seconds. The sun direction travels through 15 degrees. Three irregular banks of shadow-only geometry drift above the scene and interrupt the direct light in Cycles. Watch how the edges bend at changes of height. The time of day is art directed. No weather solver or external cache is needed. Any water is editable geometry. I adapted my earlier original scene for this light study and changed the camera path. Each of six marker-bound cameras covers 40 frames.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 6.71, -3.00, 43.90 |
| CAM_02 | 41–80 | 6.82, -5.29, 43.22 |
| CAM_03 | 81–120 | 2.50, -8.25, 37.20 |
| CAM_04 | 121–160 | -4.26, -11.54, 26.76 |
| CAM_05 | 161–200 | -7.33, -14.83, 15.69 |
| CAM_06 | 201–240 | -4.60, -17.77, 7.96 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the cloud casters. Their mean absolute effect was 32.75 levels on an 8-bit luminance scale. Path length was 50.69 m. The closest sampled camera centre was 4.9 m from a mesh surface. Maximum travel between frames was 0.337 m and maximum angular change was 0.572 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
