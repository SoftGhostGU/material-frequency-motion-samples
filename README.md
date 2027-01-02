# THAW / SNOW PASS

[Play the continuous shot](THAW.mp4) · [View the contact sheet](Frames.jpg)

The fog closes around the road, then clears from the nearest poles to the far ridge. Watch the sunlight spread across the snow.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Clearing pass
I animated the depth and colour of a Cycles mist pass alongside the sun. Distant surfaces lose contrast first. The fog is a depth composite with no fluid cache.

Frames.jpg holds the camera at its frame 110 pose for frames 44, 122 and 230. The last pair compares frame 122 with the depth veil disabled and enabled. The upper six views sample the six consecutive 40-frame camera sections. These are preview renders. The final package will include first, middle and last frames for each section.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | -0.78, 21.00, 14.68 |
| CAM_02 | 41–80 | 2.75, 14.15, 12.24 |
| CAM_03 | 81–120 | 2.77, 6.28, 9.73 |
| CAM_04 | 121–160 | -1.67, -2.61, 7.25 |
| CAM_05 | 161–200 | -3.02, -11.49, 5.20 |
| CAM_06 | 201–240 | 0.34, -19.34, 3.71 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. The bottom image pair differs by 79.66 luminance levels on average on an 8-bit scale. Path length was 52.09 m. The closest sampled camera centre was 2.253 m from a mesh surface. Maximum travel between frames was 0.265 m and maximum angular change was 0.959 degrees. The clearance measurement samples camera centres once per frame.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
