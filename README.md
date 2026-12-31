# SPRING / DESERT OASIS

[Play the continuous shot](SPRING.mp4) · [View the contact sheet](Frames.jpg)

Palm silhouettes cross the water as the sun drops and the campsite lights up.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### A continuous day-to-night study
Six cameras follow a common arc, with one 40-frame section per camera and matching keys at the joins. The sun rotates and changes colour and strength. The environment, sky gradient and accent materials have their own curves. This is a stylized lighting test using my existing original scene models with new staging, camera work and lighting. Water, where present, is a static surface. No fluid or atmosphere simulation is involved.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 0.00, -24.00, 2.00 |
| CAM_02 | 41–80 | 3.71, -19.48, 3.27 |
| CAM_03 | 81–120 | 4.97, -14.96, 6.44 |
| CAM_04 | 121–160 | 2.95, -10.44, 10.55 |
| CAM_05 | 161–200 | -1.02, -5.92, 14.66 |
| CAM_06 | 201–240 | -4.32, -1.41, 17.79 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. Sun strength at frames 1, 121 and 240 was [5.6, 3.347, 0.0]. Path length was 36.73 m. The closest sampled camera centre was 0.683 m from a mesh surface. Maximum travel between frames was 0.184 m and maximum angular change was 0.485 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
