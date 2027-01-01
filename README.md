# ROTORS / WIND FARM

[Play the continuous shot](ROTORS.mp4) · [View the contact sheet](Frames.jpg)

The moving blade tips mark different distances. Follow the near rotor against the row of turbines behind it.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Morning fog / fixed-view comparison
The bottom row of Frames.jpg holds the camera at the frame 110 pose while the atmosphere and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path.

This is a depth-based lighting study. The Blender Mist pass drives a keyed colour mix in the compositor. Distant objects lose contrast first. Fog builds, thins and gives way to a moving Cycles sun with real cast shadows. No smoke simulation, external plug-in or baked volume is needed. Any water is editable surface geometry. I adapted my earlier original models for a new camera path and light sequence. Six marker-bound cameras cover 40 frames each.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | -27.55, -31.70, 9.00 |
| CAM_02 | 41–80 | -17.24, -33.85, 8.89 |
| CAM_03 | 81–120 | -7.88, -34.16, 10.40 |
| CAM_04 | 121–160 | 0.60, -33.99, 13.04 |
| CAM_05 | 161–200 | 9.09, -33.91, 16.21 |
| CAM_06 | 201–240 | 18.47, -33.30, 19.16 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. Mist multipliers at frames 1, 45, 121 and 240 were [0.48, 0.926, 0.56, 0.059]. Sun strength at frames 1, 121 and 240 was [0.45, 2.329, 5.65]. Path length was 58.35 m. The closest sampled camera centre was 8.726 m from a mesh surface. Maximum travel between frames was 0.278 m and maximum angular change was 0.36 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
