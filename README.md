# CREST / DAM AT DUSK

[Play the continuous shot](CREST.mp4) · [View the contact sheet](Frames.jpg)

Follow the gold rail across the dam as the beacon line takes over from the sun.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### A continuous day-to-night study
Six cameras follow a common arc, with one 40-frame section per camera and matching keys at the joins. The sun rotates and changes colour and strength. The environment, sky gradient and accent materials have their own curves. This is a stylized lighting test using my existing original scene models with new staging, camera work and lighting. Water, where present, is a static surface. No fluid or atmosphere simulation is involved.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 22.00, -32.00, 9.00 |
| CAM_02 | 41–80 | 29.58, -21.79, 10.27 |
| CAM_03 | 81–120 | 33.75, -11.58, 13.44 |
| CAM_04 | 121–160 | 32.65, -1.37, 17.55 |
| CAM_05 | 161–200 | 26.76, 8.84, 21.66 |
| CAM_06 | 201–240 | 18.73, 19.05, 24.79 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. Sun strength at frames 1, 121 and 240 was [5.6, 3.347, 0.0]. Path length was 73.38 m. The closest sampled camera centre was 4.265 m from a mesh surface. Maximum travel between frames was 0.337 m and maximum angular change was 0.746 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
