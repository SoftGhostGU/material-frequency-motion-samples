# ICE / GLACIER FRONT

[Play the continuous shot](ICE.mp4) · [View the contact sheet](Frames.jpg)

The last warm light leaves the ice pinnacles as blue light takes over the meltwater.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### A continuous day-to-night study
Six cameras follow a common arc, with one 40-frame section per camera and matching keys at the joins. The sun rotates and changes colour and strength. The environment, sky gradient and accent materials have their own curves. This is a stylized lighting test using original geometry. Water, where present, is a static surface. No fluid or atmosphere simulation is involved.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 21.86, -29.85, 4.00 |
| CAM_02 | 41–80 | 13.34, -30.17, 3.89 |
| CAM_03 | 81–120 | 5.98, -29.45, 5.40 |
| CAM_04 | 121–160 | -0.45, -29.00, 8.04 |
| CAM_05 | 161–200 | -6.91, -29.30, 11.21 |
| CAM_06 | 201–240 | -14.31, -29.82, 14.16 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. Sun strength at frames 1, 121 and 240 was [5.6, 3.347, 0.0]. Path length was 46.85 m. The closest sampled camera centre was 3.726 m from a mesh surface. Maximum travel between frames was 0.227 m and maximum angular change was 0.327 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
