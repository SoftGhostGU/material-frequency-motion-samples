# PADDY / RICE TERRACES

[Play the continuous shot](PADDY.mp4) · [View the contact sheet](Frames.jpg)

Follow one terrace edge across the frame. It passes through shade and sun while the flooded plots reflect the sky.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### One hour of afternoon light
A 15-degree solar arc models the hour from 15:00 to 16:00. Three banks of irregular shadow casters travel above the landscape. Their position compensates for the changing sun angle. Only their shadows appear in the shot. I animated the light colour and the direction separately.

Frames.jpg holds the camera at its frame 110 pose for frames 44, 122 and 230. The last pair compares frame 122 with the casters hidden and enabled, keeping the sun fixed. The upper six views sample the six consecutive 40-frame camera sections. These are preview renders. The final package will include first, middle and last frames for each section.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | -26.19, -32.84, 20.21 |
| CAM_02 | 41–80 | -17.71, -34.21, 19.25 |
| CAM_03 | 81–120 | -8.95, -34.22, 17.53 |
| CAM_04 | 121–160 | -0.34, -34.00, 14.47 |
| CAM_05 | 161–200 | 8.27, -34.46, 10.96 |
| CAM_06 | 201–240 | 17.01, -34.66, 8.55 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. The bottom image pair differs by 26.54 luminance levels on average on an 8-bit scale. Path length was 53.56 m. The closest sampled camera centre was 8.076 m from a mesh surface. Maximum travel between frames was 0.234 m and maximum angular change was 0.368 degrees. The clearance measurement samples camera centres once per frame.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
