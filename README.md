# SALTLAKE / SALT LAKE

[Play the continuous shot](SALTLAKE.mp4) · [View the contact sheet](Frames.jpg)

Use the white salt polygons as a brightness reference against the blue lake while the shadow crosses the shore.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Cloud transit from 15:00 to 16:00 / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the clouds and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the impact of the cloud shapes at frame 122.

One hour is compressed to ten seconds. The sun direction travels through 15 degrees. Three irregular banks of shadow-only geometry drift above the scene and interrupt the direct light in Cycles. Watch how the edges bend at changes of height. The time of day is art directed. No weather solver or external cache is needed. Any water is editable geometry. I adapted my earlier original scene for this light study and changed the camera path. Each of six marker-bound cameras covers 40 frames.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | -20.84, -25.59, 17.90 |
| CAM_02 | 41–80 | -13.97, -26.04, 17.74 |
| CAM_03 | 81–120 | -6.69, -25.45, 15.69 |
| CAM_04 | 121–160 | -0.26, -25.00, 12.36 |
| CAM_05 | 161–200 | 6.18, -25.65, 9.08 |
| CAM_06 | 201–240 | 13.46, -26.42, 6.89 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the cloud casters. Their mean absolute effect was 49.77 levels on an 8-bit luminance scale. Path length was 43.48 m. The closest sampled camera centre was 5.655 m from a mesh surface. Maximum travel between frames was 0.193 m and maximum angular change was 0.371 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
