# ORBIT / AMUSEMENT PARK

[Play the continuous shot](ORBIT.mp4) · [View the contact sheet](Frames.jpg)

Bulbs trace the wheel rim and spokes above the midway at twilight.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### A continuous day-to-night study
Six cameras follow a common arc, with one 40-frame section per camera and matching keys at the joins. The sun rotates and changes colour and strength. The environment, sky gradient and accent materials have their own curves. This is a stylized lighting test using my existing original scene models with new staging, camera work and lighting. Water, where present, is a static surface. No fluid or atmosphere simulation is involved.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 0.00, -27.00, 4.00 |
| CAM_02 | 41–80 | 1.08, -23.82, 5.05 |
| CAM_03 | 81–120 | 1.44, -20.64, 7.66 |
| CAM_04 | 121–160 | 0.86, -17.46, 11.04 |
| CAM_05 | 161–200 | -0.30, -14.28, 14.42 |
| CAM_06 | 201–240 | -1.25, -11.10, 17.00 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. Sun strength at frames 1, 121 and 240 was [5.6, 3.347, 0.0]. Path length was 24.71 m. The closest sampled camera centre was 3.201 m from a mesh surface. Maximum travel between frames was 0.121 m and maximum angular change was 0.184 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
