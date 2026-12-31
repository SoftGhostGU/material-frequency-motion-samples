# MESA / RED CANYON

[Play the continuous shot](MESA.mp4) · [View the contact sheet](Frames.jpg)

Bands of sandstone catch the last sunlight above a winding stream.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### A continuous day-to-night study
Six cameras follow a common arc, with one 40-frame section per camera and matching keys at the joins. The sun rotates and changes colour and strength. The environment, sky gradient and accent materials have their own curves. This is a stylized lighting test using original geometry. Water, where present, is a static surface. No fluid or atmosphere simulation is involved.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | -16.29, -29.84, 7.00 |
| CAM_02 | 41–80 | -9.69, -28.38, 6.89 |
| CAM_03 | 81–120 | -4.27, -26.72, 8.40 |
| CAM_04 | 121–160 | 0.32, -26.00, 11.04 |
| CAM_05 | 161–200 | 4.93, -26.65, 14.21 |
| CAM_06 | 201–240 | 10.42, -28.21, 17.16 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. Sun strength at frames 1, 121 and 240 was [5.6, 3.347, 0.0]. Path length was 37.0 m. The closest sampled camera centre was 6.726 m from a mesh surface. Maximum travel between frames was 0.181 m and maximum angular change was 0.274 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
