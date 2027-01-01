# PAGODA / MOUNTAIN TEMPLE

[Play the continuous shot](PAGODA.mp4) · [View the contact sheet](Frames.jpg)

The lower lanterns hold the eye until the roof corners emerge. Then the shadow lines beneath the eaves reveal the tiers.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Morning fog / fixed-view comparison
The bottom row of Frames.jpg holds the camera at the frame 110 pose while the atmosphere and sunlight advance through frames 44, 122 and 230. The upper six views follow the actual camera path.

This is a depth-based lighting study. The Blender Mist pass drives a keyed colour mix in the compositor. Distant objects lose contrast first. Fog builds, thins and gives way to a moving Cycles sun with real cast shadows. No smoke simulation, external plug-in or baked volume is needed. Any water is editable surface geometry. I adapted my earlier original models for a new camera path and light sequence. Six marker-bound cameras cover 40 frames each.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | -23.01, -28.97, 6.00 |
| CAM_02 | 41–80 | -14.11, -29.81, 5.89 |
| CAM_03 | 81–120 | -6.35, -29.38, 7.40 |
| CAM_04 | 121–160 | 0.48, -29.00, 10.04 |
| CAM_05 | 161–200 | 7.33, -29.20, 13.21 |
| CAM_06 | 201–240 | 15.13, -29.41, 16.16 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. Mist multipliers at frames 1, 45, 121 and 240 were [0.48, 0.926, 0.56, 0.059]. Sun strength at frames 1, 121 and 240 was [0.45, 2.329, 5.65]. Path length was 49.11 m. The closest sampled camera centre was 5.726 m from a mesh surface. Maximum travel between frames was 0.238 m and maximum angular change was 0.346 degrees. These are point checks, not a swept-volume certificate.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
