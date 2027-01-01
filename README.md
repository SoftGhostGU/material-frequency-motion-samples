# ARCHES / LOESS CAVES

[Play the continuous shot](ARCHES.mp4) · [View the contact sheet](Frames.jpg)

Follow the shade across the stacked cave entrances. The recessed arches keep their own shadows as the ledges brighten.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Cloud transit from 15:00 to 16:00 / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the clouds and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the impact of the cloud shapes at frame 122.

One hour is compressed to ten seconds. The sun direction travels through 15 degrees. Three irregular banks of shadow-only geometry drift above the scene and interrupt the direct light in Cycles. Watch how the edges bend at changes of height. The time of day is art directed. No weather solver or external cache is needed. Any water is editable geometry. I adapted my earlier original scene for this light study and changed the camera path. Each of six marker-bound cameras covers 40 frames.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | -22.78, -26.57, 18.90 |
| CAM_02 | 41–80 | -15.46, -27.50, 18.74 |
| CAM_03 | 81–120 | -7.50, -27.30, 16.69 |
| CAM_04 | 121–160 | -0.29, -27.00, 13.36 |
| CAM_05 | 161–200 | 6.93, -27.52, 10.08 |
| CAM_06 | 201–240 | 14.89, -27.92, 7.89 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the cloud casters. Their mean absolute effect was 46.7 levels on an 8-bit luminance scale. Path length was 47.11 m. The closest sampled camera centre was 6.91 m from a mesh surface. Maximum travel between frames was 0.208 m and maximum angular change was 0.383 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
