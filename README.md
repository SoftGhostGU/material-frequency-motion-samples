# GROVE / BAMBOO PATH

[Play the continuous shot](GROVE.mp4) · [View the contact sheet](Frames.jpg)

Watch the stone lanterns take over from the sunlight filtering through bamboo.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### A continuous day-to-night study
Six cameras follow a common arc, with one 40-frame section per camera and matching keys at the joins. The sun rotates and changes colour and strength. The environment, sky gradient and accent materials have their own curves. This is a stylized lighting test using my existing original scene models with new staging, camera work and lighting. Water, where present, is a static surface. No fluid or atmosphere simulation is involved.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | -1.30, -28.00, 1.70 |
| CAM_02 | 41–80 | -0.41, -21.64, 2.00 |
| CAM_03 | 81–120 | 0.61, -15.28, 2.74 |
| CAM_04 | 121–160 | 1.00, -8.92, 3.71 |
| CAM_05 | 161–200 | 0.70, -2.56, 4.68 |
| CAM_06 | 201–240 | 0.07, 3.80, 5.42 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. Sun strength at frames 1, 121 and 240 was [5.6, 3.347, 0.0]. Path length was 38.48 m. The closest sampled camera centre was 0.758 m from a mesh surface. Maximum travel between frames was 0.162 m and maximum angular change was 0.17 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
