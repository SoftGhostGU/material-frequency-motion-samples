# ARENA / OPEN STADIUM

[Play the continuous shot](ARENA.mp4) · [View the contact sheet](Frames.jpg)

The low view follows the striped grass towards the goal. Follow the halfway circle as the camera banks over the terraces.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### One flight, six camera sections
The project uses one metric scene. Each camera inherits the same continuous path over its own 40-frame interval, with overlapping keys at the handoff. These are six marker-bound cameras, with no editorial cuts or transitions. All scene geometry is original. The trial uses a shared flight design and stylized architecture. The environment is static, including any water surfaces. There is no fluid, fire or smoke simulation.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 0.00, -29.00, 0.44 |
| CAM_02 | 41–80 | 0.54, -19.46, 0.45 |
| CAM_03 | 81–120 | 0.42, -9.92, 0.99 |
| CAM_04 | 121–160 | -0.19, -0.40, 2.04 |
| CAM_05 | 161–200 | 3.67, 6.60, 9.96 |
| CAM_06 | 201–240 | 11.13, 11.87, 22.00 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. Path length was 66.32 m. The closest sampled camera centre was 0.348 m from a mesh surface. Maximum travel between frames was 0.388 m and maximum angular change was 4.137 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
