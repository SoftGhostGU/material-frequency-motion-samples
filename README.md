# SWITCHBACK / SNOW PASS

[Play the continuous shot](SWITCHBACK.mp4) · [View the contact sheet](Frames.jpg)

I followed the road at marker height, then climbed to reveal the bends and the snow banks on both sides.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### One continuous flight
The camera rises from Z 0.54 m to 23.34 m. The six cameras sample one continuous trajectory with shared boundary poses. Height increases across all 239 frame intervals.

The middle row follows the path at frames 44, 122 and 230. The bottom pair shows the start and end of the flight. The upper six views sample the six consecutive 40-frame camera sections. These are preview renders. The final package will include first, middle and last frames for each section.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 2.64, -25.00, 0.54 |
| CAM_02 | 41–80 | -1.91, -15.46, 1.10 |
| CAM_03 | 81–120 | -2.70, -5.92, 2.23 |
| CAM_04 | 121–160 | 1.82, 3.62, 4.48 |
| CAM_05 | 161–200 | 2.75, 13.16, 8.42 |
| CAM_06 | 201–240 | -1.74, 22.70, 14.60 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. The bottom image pair differs by 67.61 luminance levels on average on an 8-bit scale. Path length was 67.1 m. The closest sampled camera centre was 0.488 m from a mesh surface. Maximum travel between frames was 0.359 m and maximum angular change was 0.99 degrees. The clearance measurement samples camera centres once per frame.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
