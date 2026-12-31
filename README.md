# COLLEGE / UNIVERSITY COURT

[Play the continuous shot](COLLEGE.mp4) · [View the contact sheet](Frames.jpg)

Follow the colonnade to the clock tower as individual study windows light up.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### A continuous day-to-night study
Six cameras follow a common arc, with one 40-frame section per camera and matching keys at the joins. The sun rotates and changes colour and strength. The environment, sky gradient and accent materials have their own curves. This is a stylized lighting test using my existing original scene models with new staging, camera work and lighting. Water, where present, is a static surface. No fluid or atmosphere simulation is involved.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 0.00, -25.00, 2.00 |
| CAM_02 | 41–80 | 1.69, -20.65, 2.97 |
| CAM_03 | 81–120 | 1.81, -16.30, 5.39 |
| CAM_04 | 121–160 | 0.26, -11.95, 8.54 |
| CAM_05 | 161–200 | -1.54, -7.59, 11.68 |
| CAM_06 | 201–240 | -1.91, -3.24, 14.07 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. Sun strength at frames 1, 121 and 240 was [5.6, 3.347, 0.0]. Path length was 30.7 m. The closest sampled camera centre was 1.952 m from a mesh surface. Maximum travel between frames was 0.145 m and maximum angular change was 0.276 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
