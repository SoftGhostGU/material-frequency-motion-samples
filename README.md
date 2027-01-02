# SQUALL / WIND FARM

[Play the continuous shot](SQUALL.mp4) · [View the contact sheet](Frames.jpg)

Watch the rain streaks cross the turning blades. The far turbines fade before the foreground tower and reappear in sunlight.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### Storm and clearing
Six linked layers of rain move down at 8 m/s with a sideways drift. Visibility and sunlight change as the storm builds and passes. Seven rotors turn throughout. The rainfall uses keyed geometry without fluid or collision simulation.

Frames.jpg holds the camera at its frame 110 pose for frames 44, 122 and 230. The last pair isolates the rain geometry at frame 122. The upper six views sample the six consecutive 40-frame camera sections. These are preview renders. The final package will include first, middle and last frames for each section.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | -27.55, -32.00, 9.00 |
| CAM_02 | 41–80 | -15.79, -34.26, 9.40 |
| CAM_03 | 81–120 | -6.56, -34.44, 11.36 |
| CAM_04 | 121–160 | 0.62, -34.30, 13.82 |
| CAM_05 | 161–200 | 7.79, -34.23, 16.49 |
| CAM_06 | 201–240 | 17.01, -33.74, 19.23 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. The bottom image pair differs by 2.2 luminance levels on average on an 8-bit scale. Path length was 58.2 m. The closest sampled camera centre was 8.889 m from a mesh surface. Maximum travel between frames was 0.325 m and maximum angular change was 0.41 degrees. The clearance measurement samples camera centres once per frame.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
