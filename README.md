# GANTRY / CONTAINER DOCK

[Play the continuous shot](GANTRY.mp4) · [View the contact sheet](Frames.jpg)

The crane lights trace the boom above the ship as the stacks fall into shadow.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### A continuous day-to-night study
Six cameras follow a common arc, with one 40-frame section per camera and matching keys at the joins. The sun rotates and changes colour and strength. The environment, sky gradient and accent materials have their own curves. This is a stylized lighting test using my existing original scene models with new staging, camera work and lighting. Water, where present, is a static surface. No fluid or atmosphere simulation is involved.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 34.00, -37.00, 12.00 |
| CAM_02 | 41–80 | 41.58, -27.79, 13.42 |
| CAM_03 | 81–120 | 45.75, -18.59, 16.96 |
| CAM_04 | 121–160 | 44.65, -9.38, 21.56 |
| CAM_05 | 161–200 | 38.76, -0.18, 26.14 |
| CAM_06 | 201–240 | 30.73, 9.03, 29.65 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. Sun strength at frames 1, 121 and 240 was [5.6, 3.347, 0.0]. Path length was 69.09 m. The closest sampled camera centre was 12.0 m from a mesh surface. Maximum travel between frames was 0.321 m and maximum angular change was 0.62 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
