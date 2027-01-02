# SPINDRIFT / SNOW PASS

[Play the continuous shot](SPINDRIFT.mp4) · [View the contact sheet](Frames.jpg)

Wind lifts loose snow across the bend. The red roadside poles stay visible through the drifting plumes.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Crosswind
I animated 24 bands of loose snow in 3D at different horizontal speeds with lift and lateral drift. The motion uses editable keyframes without fluid or collision simulation.

Frames.jpg holds the camera at its frame 110 pose for frames 44, 122 and 230. The last pair isolates the moving geometry at frame 122. The upper six views sample the six consecutive 40-frame camera sections. These are preview renders. The final package will include first, middle and last frames for each section.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 2.92, -26.00, 2.49 |
| CAM_02 | 41–80 | -0.86, -16.64, 3.14 |
| CAM_03 | 81–120 | -3.13, -8.87, 4.63 |
| CAM_04 | 121–160 | -1.58, -2.42, 6.22 |
| CAM_05 | 161–200 | 1.63, 3.99, 7.90 |
| CAM_06 | 201–240 | 3.16, 11.81, 10.46 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. The bottom image pair differs by 7.32 luminance levels on average on an 8-bit scale. Path length was 52.04 m. The closest sampled camera centre was 1.917 m from a mesh surface. Maximum travel between frames was 0.302 m and maximum angular change was 0.978 degrees. The clearance measurement samples camera centres once per frame.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
