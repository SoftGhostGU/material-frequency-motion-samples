# RIVER / RIVER VALLEY

[Play the continuous shot](RIVER.mp4) · [View the contact sheet](Frames.jpg)

Bridge lanterns and house windows pick out the course of the river after the valley darkens.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### A continuous day-to-night study
Six cameras follow a common arc, with one 40-frame section per camera and matching keys at the joins. The sun rotates and changes colour and strength. The environment, sky gradient and accent materials have their own curves. This is a stylized lighting test using my existing original scene models with new staging, camera work and lighting. Water, where present, is a static surface. No fluid or atmosphere simulation is involved.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 1.14, -28.00, 6.60 |
| CAM_02 | 41–80 | 0.75, -23.48, 7.35 |
| CAM_03 | 81–120 | -0.30, -18.96, 9.21 |
| CAM_04 | 121–160 | -1.49, -14.44, 11.63 |
| CAM_05 | 161–200 | -1.94, -9.92, 14.04 |
| CAM_06 | 201–240 | -1.24, -5.41, 15.89 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. Sun strength at frames 1, 121 and 240 was [5.6, 3.347, 0.0]. Path length was 29.66 m. The closest sampled camera centre was 6.167 m from a mesh surface. Maximum travel between frames was 0.132 m and maximum angular change was 0.205 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
