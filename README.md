# BASTION / CLIFF LIGHTHOUSE

[Play the continuous shot](BASTION.mp4) · [View the contact sheet](Frames.jpg)

The spray crosses the dark cliff face below the striped lighthouse. I kept the beacon clear above the strongest gust.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Crosswind
I animated 24 bands of spray in 3D at different horizontal speeds with lift and lateral drift. The motion uses editable keyframes without fluid or collision simulation.

Frames.jpg holds the camera at its frame 110 pose for frames 44, 122 and 230. The last pair isolates the moving geometry at frame 122. The upper six views sample the six consecutive 40-frame camera sections. These are preview renders. The final package will include first, middle and last frames for each section.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | -42.89, -29.40, 9.15 |
| CAM_02 | 41–80 | -26.21, -40.10, 11.59 |
| CAM_03 | 81–120 | -11.41, -44.16, 16.36 |
| CAM_04 | 121–160 | 0.36, -45.00, 20.91 |
| CAM_05 | 161–200 | 12.18, -43.99, 25.11 |
| CAM_06 | 201–240 | 27.02, -39.66, 29.16 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. The bottom image pair differs by 4.08 luminance levels on average on an 8-bit scale. Path length was 97.15 m. The closest sampled camera centre was 9.15 m from a mesh surface. Maximum travel between frames was 0.537 m and maximum angular change was 0.592 degrees. The clearance measurement samples camera centres once per frame.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
