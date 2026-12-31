# TEA / TEA GARDEN

[Play the continuous shot](TEA.mp4) · [View the contact sheet](Frames.jpg)

Tea hedges follow the contour toward the farmhouse. The lit windows hold the eye as the rows darken.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### A continuous day-to-night study
Six cameras follow a common arc, with one 40-frame section per camera and matching keys at the joins. The sun rotates and changes colour and strength. The environment, sky gradient and accent materials have their own curves. This is a stylized lighting test using original geometry. Water, where present, is a static surface. No fluid or atmosphere simulation is involved.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | -21.81, -23.42, 8.00 |
| CAM_02 | 41–80 | -13.26, -24.64, 7.89 |
| CAM_03 | 81–120 | -5.90, -24.35, 9.40 |
| CAM_04 | 121–160 | 0.44, -24.00, 12.04 |
| CAM_05 | 161–200 | 6.81, -24.17, 15.21 |
| CAM_06 | 201–240 | 14.21, -24.22, 18.16 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. Sun strength at frames 1, 121 and 240 was [5.6, 3.347, 0.0]. Path length was 46.85 m. The closest sampled camera centre was 7.726 m from a mesh surface. Maximum travel between frames was 0.232 m and maximum angular change was 0.38 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
