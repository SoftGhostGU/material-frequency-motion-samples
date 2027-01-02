# ASCENT / MOUNTAIN TEMPLE

[Play the continuous shot](ASCENT.mp4) · [View the contact sheet](Frames.jpg)

The camera starts close to the ground, arcs around the temple and climbs above the spire. The lanterns trace the roofline during the turn.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### One continuous flight
The camera rises from Z 0.58 m to 30.58 m. The six cameras sample one continuous trajectory with shared boundary poses. Height increases across all 239 frame intervals.

The middle row follows the path at frames 44, 122 and 230. The bottom pair shows the start and end of the flight. The upper six views sample the six consecutive 40-frame camera sections. These are preview renders. The final package will include first, middle and last frames for each section.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 1.36, -26.77, 0.58 |
| CAM_02 | 41–80 | 11.50, -16.41, 2.84 |
| CAM_03 | 81–120 | 14.38, -6.06, 5.57 |
| CAM_04 | 121–160 | 13.30, 2.17, 9.26 |
| CAM_05 | 161–200 | 10.75, 9.48, 14.38 |
| CAM_06 | 201–240 | 5.64, 19.08, 21.42 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. The bottom image pair differs by 27.85 luminance levels on average on an 8-bit scale. Path length was 78.57 m. The closest sampled camera centre was 0.59 m from a mesh surface. Maximum travel between frames was 0.699 m and maximum angular change was 0.9 degrees. The clearance measurement samples camera centres once per frame.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
