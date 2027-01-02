# GINKGO / MOUNTAIN TEMPLE

[Play the continuous shot](GINKGO.mp4) · [View the contact sheet](Frames.jpg)

The gust lifts leaves past the temple lanterns. Their edges turn toward the camera as they pass the different roof tiers.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Crosswind
I animated 24 bands of leaves in 3D at different horizontal speeds with lift and lateral drift. The motion uses editable keyframes without fluid or collision simulation.

Frames.jpg holds the camera at its frame 110 pose for frames 44, 122 and 230. The last pair isolates the moving geometry at frame 122. The upper six views sample the six consecutive 40-frame camera sections. These are preview renders. The final package will include first, middle and last frames for each section.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | -23.01, -28.97, 6.15 |
| CAM_02 | 41–80 | -12.40, -29.85, 6.39 |
| CAM_03 | 81–120 | -4.85, -29.30, 8.50 |
| CAM_04 | 121–160 | 0.46, -29.00, 10.89 |
| CAM_05 | 161–200 | 5.81, -29.17, 13.28 |
| CAM_06 | 201–240 | 13.44, -29.50, 16.00 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. The bottom image pair differs by 2.12 luminance levels on average on an 8-bit scale. Path length was 49.08 m. The closest sampled camera centre was 5.911 m from a mesh surface. Maximum travel between frames was 0.297 m and maximum angular change was 0.419 degrees. The clearance measurement samples camera centres once per frame.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
