# WIND / WIND FARM

[Play the continuous shot](WIND.mp4) · [View the contact sheet](Frames.jpg)

Watch the rotating blades against the changing sky and the warning lights after dusk.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### A continuous day-to-night study
Six cameras follow a common arc, with one 40-frame section per camera and matching keys at the joins. The sun rotates and changes colour and strength. The environment, sky gradient and accent materials have their own curves. This is a stylized lighting test using original geometry. Water, where present, is a static surface. No fluid or atmosphere simulation is involved.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 29.23, -28.75, 8.00 |
| CAM_02 | 41–80 | 18.46, -32.05, 7.89 |
| CAM_03 | 81–120 | 8.48, -32.98, 9.40 |
| CAM_04 | 121–160 | -0.65, -32.99, 12.04 |
| CAM_05 | 161–200 | -9.78, -32.68, 15.21 |
| CAM_06 | 201–240 | -19.75, -31.38, 18.16 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. Sun strength at frames 1, 121 and 240 was [5.6, 3.347, 0.0]. Path length was 62.33 m. The closest sampled camera centre was 7.726 m from a mesh surface. Maximum travel between frames was 0.298 m and maximum angular change was 0.394 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
