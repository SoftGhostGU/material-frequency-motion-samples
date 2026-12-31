# FAIR / MARKET SQUARE

[Play the continuous shot](FAIR.mp4) · [View the contact sheet](Frames.jpg)

Watch the festoon lights pick out the fabric canopies after sunset.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### A continuous day-to-night study
Six cameras follow a common arc, with one 40-frame section per camera and matching keys at the joins. The sun rotates and changes colour and strength. The environment, sky gradient and accent materials have their own curves. This is a stylized lighting test using my existing original scene models with new staging, camera work and lighting. Water, where present, is a static surface. No fluid or atmosphere simulation is involved.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 0.00, -25.00, 7.00 |
| CAM_02 | 41–80 | 1.08, -21.32, 7.52 |
| CAM_03 | 81–120 | 1.44, -17.64, 8.83 |
| CAM_04 | 121–160 | 0.86, -13.95, 10.52 |
| CAM_05 | 161–200 | -0.30, -10.27, 12.21 |
| CAM_06 | 201–240 | -1.25, -6.59, 13.50 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. Sun strength at frames 1, 121 and 240 was [5.6, 3.347, 0.0]. Path length was 23.81 m. The closest sampled camera centre was 1.115 m from a mesh surface. Maximum travel between frames was 0.106 m and maximum angular change was 0.161 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
