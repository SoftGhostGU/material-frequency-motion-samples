# OASIS / DESERT OASIS

[Play the continuous shot](OASIS.mp4) · [View the contact sheet](Frames.jpg)

Watch the moving shade reach the tents, then cross the water between the palms. The bright sand makes the boundary readable.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### One hour of afternoon light
A 15-degree solar arc models the hour from 15:00 to 16:00. Three banks of irregular shadow casters travel above the landscape. Their position compensates for the changing sun angle. Only their shadows appear in the shot. I animated the light colour and the direction separately.

Frames.jpg holds the camera at its frame 110 pose for frames 44, 122 and 230. The last pair compares frame 122 with the casters hidden and enabled, keeping the sun fixed. The upper six views sample the six consecutive 40-frame camera sections. These are preview renders. The final package will include first, middle and last frames for each section.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 2.88, 4.00, 17.21 |
| CAM_02 | 41–80 | 2.98, 0.05, 16.96 |
| CAM_03 | 81–120 | 1.16, -4.68, 15.50 |
| CAM_04 | 121–160 | -1.83, -10.07, 11.95 |
| CAM_05 | 161–200 | -3.26, -15.40, 7.27 |
| CAM_06 | 201–240 | -2.18, -20.09, 3.55 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. The bottom image pair differs by 29.21 luminance levels on average on an 8-bit scale. Path length was 34.56 m. The closest sampled camera centre was 2.21 m from a mesh surface. Maximum travel between frames was 0.189 m and maximum angular change was 0.421 degrees. The clearance measurement samples camera centres once per frame.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
