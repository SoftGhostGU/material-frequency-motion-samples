# SKYLINE / CITY LIGHTS

[Play the continuous shot](SKYLINE.mp4) · [View the contact sheet](Frames.jpg)

The camera climbs from street level to the roofline as strips of office lights come on.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### A continuous day-to-night study
Six cameras follow a common arc, with one 40-frame section per camera and matching keys at the joins. The sun rotates and changes colour and strength. The environment, sky gradient and accent materials have their own curves. This is a stylized lighting test using my existing original scene models with new staging, camera work and lighting. Water, where present, is a static surface. No fluid or atmosphere simulation is involved.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 0.00, -28.00, 5.00 |
| CAM_02 | 41–80 | 0.42, -20.80, 9.40 |
| CAM_03 | 81–120 | 0.33, -13.61, 20.41 |
| CAM_04 | 121–160 | -0.17, -6.41, 34.69 |
| CAM_05 | 161–200 | -0.46, 0.79, 48.92 |
| CAM_06 | 201–240 | -0.19, 7.98, 59.80 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. Sun strength at frames 1, 121 and 240 was [5.6, 3.347, 0.0]. Path length was 75.33 m. The closest sampled camera centre was 4.907 m from a mesh surface. Maximum travel between frames was 0.412 m and maximum angular change was 0.266 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
