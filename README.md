# STATION / RAIL PLAZA

[Play the continuous shot](STATION.mp4) · [View the contact sheet](Frames.jpg)

The bus lane leads toward the station entrance. Compare the columns with the clock above them as the shadows retreat.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Morning fog / fixed-view comparison
The bottom row of Frames.jpg holds the camera at the frame 110 pose while the atmosphere and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path.

This is a depth-based lighting study. The Blender Mist pass drives a keyed colour mix in the compositor. Distant objects lose contrast first. Fog builds, thins and gives way to a moving Cycles sun with real cast shadows. No smoke simulation, external plug-in or baked volume is needed. Any water is editable surface geometry. I adapted my earlier original models for a new camera path and light sequence. Six marker-bound cameras cover 40 frames each.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | -0.00, -26.00, 3.00 |
| CAM_02 | 41–80 | -1.19, -21.82, 3.60 |
| CAM_03 | 81–120 | -1.59, -17.63, 5.09 |
| CAM_04 | 121–160 | -0.94, -13.45, 7.03 |
| CAM_05 | 161–200 | 0.33, -9.26, 8.96 |
| CAM_06 | 201–240 | 1.38, -5.08, 10.43 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. Mist multipliers at frames 1, 45, 121 and 240 were [0.48, 0.926, 0.56, 0.059]. Sun strength at frames 1, 121 and 240 was [0.45, 2.329, 5.65]. Path length was 27.03 m. The closest sampled camera centre was 2.14 m from a mesh surface. Maximum travel between frames was 0.12 m and maximum angular change was 0.165 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
