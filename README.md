# BEACON / CLIFF LIGHTHOUSE

[Play the continuous shot](BEACON.mp4) · [View the contact sheet](Frames.jpg)

Watch the white tower bands against the rust-coloured gallery as shade rolls from the rocks up the headland.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Cloud transit from 15:00 to 16:00 / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the clouds and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the impact of the cloud shapes at frame 122.

One hour is compressed to ten seconds. The sun direction travels through 15 degrees. Three irregular banks of shadow-only geometry drift above the scene and interrupt the direct light in Cycles. Watch how the edges bend at changes of height. The time of day is art directed. No weather solver or external cache is needed. Any water is editable geometry. I modelled this headland and lighthouse for the brief. Each of six marker-bound cameras covers 40 frames.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | -42.89, -29.40, 9.00 |
| CAM_02 | 41–80 | -29.10, -38.79, 10.64 |
| CAM_03 | 81–120 | -14.33, -43.63, 14.74 |
| CAM_04 | 121–160 | 0.41, -45.00, 20.07 |
| CAM_05 | 161–200 | 15.13, -43.41, 25.38 |
| CAM_06 | 201–240 | 29.85, -38.31, 29.43 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the cloud casters. Their mean absolute effect was 13.17 levels on an 8-bit luminance scale. Path length was 97.09 m. The closest sampled camera centre was 9.0 m from a mesh surface. Maximum travel between frames was 0.434 m and maximum angular change was 0.505 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
