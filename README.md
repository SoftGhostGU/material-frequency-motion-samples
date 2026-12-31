# ROOT / MANGROVE

[Play the continuous shot](ROOT.mp4) · [View the contact sheet](Frames.jpg)

Watch the root silhouettes break up the light on the channel. Firefly points appear among the trunks.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### A continuous day-to-night study
Six cameras follow a common arc, with one 40-frame section per camera and matching keys at the joins. The sun rotates and changes colour and strength. The environment, sky gradient and accent materials have their own curves. This is a stylized lighting test using original geometry. Water, where present, is a static surface. No fluid or atmosphere simulation is involved.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 14.87, -22.54, 3.00 |
| CAM_02 | 41–80 | 8.61, -21.31, 2.89 |
| CAM_03 | 81–120 | 3.68, -19.71, 4.40 |
| CAM_04 | 121–160 | -0.27, -19.00, 7.04 |
| CAM_05 | 161–200 | -4.26, -19.65, 10.21 |
| CAM_06 | 201–240 | -9.26, -21.14, 13.16 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. Sun strength at frames 1, 121 and 240 was [5.6, 3.347, 0.0]. Path length was 34.33 m. The closest sampled camera centre was 2.726 m from a mesh surface. Maximum travel between frames was 0.173 m and maximum angular change was 0.326 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
