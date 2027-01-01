# DOCKS / PORT

[Play the continuous shot](DOCKS.mp4) · [View the contact sheet](Frames.jpg)

The crane booms cast thin shadows on the quay under the much broader cloud edge.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Cloud transit from 15:00 to 16:00 / fixed-view comparison
The three-image row of Frames.jpg holds the camera at the frame 110 pose while the clouds and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path. The final pair isolates the impact of the cloud shapes at frame 122.

One hour is compressed to ten seconds. The sun direction travels through 15 degrees. Three irregular banks of shadow-only geometry drift above the scene and interrupt the direct light in Cycles. Watch how the edges bend at changes of height. The time of day is art directed. No weather solver or external cache is needed. Any water is editable geometry. I adapted my earlier original scene for this light study and changed the camera path. Each of six marker-bound cameras covers 40 frames.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 22.10, -30.00, 26.90 |
| CAM_02 | 41–80 | 27.14, -21.50, 27.41 |
| CAM_03 | 81–120 | 34.79, -10.54, 25.66 |
| CAM_04 | 121–160 | 40.85, 1.65, 21.84 |
| CAM_05 | 161–200 | 41.07, 13.83, 17.38 |
| CAM_06 | 201–240 | 36.27, 24.75, 13.83 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. I also rendered frame 122 at a locked viewpoint with and without the cloud casters. Their mean absolute effect was 24.95 levels on an 8-bit luminance scale. Path length was 73.2 m. The closest sampled camera centre was 11.9 m from a mesh surface. Maximum travel between frames was 0.362 m and maximum angular change was 0.624 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
