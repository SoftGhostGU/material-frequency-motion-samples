# LOESS / CAVE VILLAGE

[Play the continuous shot](LOESS.mp4) · [View the contact sheet](Frames.jpg)

Arched entrances in the ochre terraces turn into rows of warm lights after sunset.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### A continuous day-to-night study
Six cameras follow a common arc, with one 40-frame section per camera and matching keys at the joins. The sun rotates and changes colour and strength. The environment, sky gradient and accent materials have their own curves. This is a stylized lighting test using original geometry. Water, where present, is a static surface. No fluid or atmosphere simulation is involved.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | -20.36, -27.23, 6.00 |
| CAM_02 | 41–80 | -12.30, -27.35, 5.89 |
| CAM_03 | 81–120 | -5.47, -26.50, 7.40 |
| CAM_04 | 121–160 | 0.41, -26.00, 10.04 |
| CAM_05 | 161–200 | 6.31, -26.36, 13.21 |
| CAM_06 | 201–240 | 13.20, -27.03, 16.16 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. Sun strength at frames 1, 121 and 240 was [5.6, 3.347, 0.0]. Path length was 43.98 m. The closest sampled camera centre was 5.726 m from a mesh surface. Maximum travel between frames was 0.215 m and maximum angular change was 0.332 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
