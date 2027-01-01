# CRATER / CRATER LAKE

[Play the continuous shot](CRATER.mp4) · [View the contact sheet](Frames.jpg)

Compare the small rocks at water level with the enclosing ridge. The upper strata catch light above the shadowed lake.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Morning fog / fixed-view comparison
The bottom row of Frames.jpg holds the camera at the frame 110 pose while the atmosphere and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path.

This is a depth-based lighting study. The Blender Mist pass drives a keyed colour mix in the compositor. Distant objects lose contrast first. Fog builds, thins and gives way to a moving Cycles sun with real cast shadows. No smoke simulation, external plug-in or baked volume is needed. Any water is editable surface geometry. I adapted my earlier original models for a new camera path and light sequence. Six marker-bound cameras cover 40 frames each.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | -0.00, -20.00, 3.00 |
| CAM_02 | 41–80 | -5.20, -17.15, 5.91 |
| CAM_03 | 81–120 | -6.96, -14.31, 13.18 |
| CAM_04 | 121–160 | -4.13, -11.46, 22.62 |
| CAM_05 | 161–200 | 1.43, -8.62, 32.03 |
| CAM_06 | 201–240 | 6.05, -5.77, 39.22 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. Mist multipliers at frames 1, 45, 121 and 240 were [0.48, 0.926, 0.56, 0.059]. Sun strength at frames 1, 121 and 240 was [0.45, 2.329, 5.65]. Path length was 49.9 m. The closest sampled camera centre was 3.0 m from a mesh surface. Maximum travel between frames was 0.287 m and maximum angular change was 0.523 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
