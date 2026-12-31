# RAILWAY / STATION FORECOURT

[Play the continuous shot](RAILWAY.mp4) · [View the contact sheet](Frames.jpg)

The central station sign lights above the entrance as the forecourt turns blue.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### A continuous day-to-night study
Six cameras follow a common arc, with one 40-frame section per camera and matching keys at the joins. The sun rotates and changes colour and strength. The environment, sky gradient and accent materials have their own curves. This is a stylized lighting test using my existing original scene models with new staging, camera work and lighting. Water, where present, is a static surface. No fluid or atmosphere simulation is involved.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 0.00, -24.00, 2.20 |
| CAM_02 | 41–80 | 1.08, -19.82, 3.02 |
| CAM_03 | 81–120 | 1.44, -15.63, 5.07 |
| CAM_04 | 121–160 | 0.86, -11.45, 7.73 |
| CAM_05 | 161–200 | -0.30, -7.26, 10.39 |
| CAM_06 | 201–240 | -1.25, -3.08, 12.42 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. Sun strength at frames 1, 121 and 240 was [5.6, 3.347, 0.0]. Path length was 28.14 m. The closest sampled camera centre was 2.127 m from a mesh surface. Maximum travel between frames was 0.128 m and maximum angular change was 0.231 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
