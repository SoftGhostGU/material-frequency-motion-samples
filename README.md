# ROTORS / WIND FARM

[Play the continuous shot](ROTORS.mp4) · [View the contact sheet](Frames.jpg)

The rotating blades and moving shade cross at different speeds. Compare the bases of the seven turbines to see the shadow travel.

**Blender 4.5.6 LTS · Cycles · 10 seconds · 24 fps · 672 × 378 · silent**

### One hour of afternoon light
A 15-degree solar arc models the hour from 15:00 to 16:00. Three banks of irregular shadow casters travel above the landscape. Their position compensates for the changing sun angle. Only their shadows appear in the shot. I animated the light colour and the direction separately.

Frames.jpg holds the camera at its frame 110 pose for frames 44, 122 and 230. The last pair compares frame 122 with the casters hidden and enabled, keeping the sun fixed. The upper six views sample the six consecutive 40-frame camera sections. These are preview renders. The final package will include first, middle and last frames for each section.

| Camera | Frames | Starting XYZ in metres |
|---|---|---|
| CAM_01 | 1–40 | 28.46, -30.89, 21.21 |
| CAM_02 | 41–80 | 19.89, -33.00, 20.25 |
| CAM_03 | 81–120 | 10.40, -33.81, 18.53 |
| CAM_04 | 121–160 | 0.37, -34.00, 15.47 |
| CAM_05 | 161–200 | -9.66, -34.10, 11.96 |
| CAM_06 | 201–240 | -19.15, -33.53, 9.55 |

### Verification
I reopened a copy of the project and sampled the active camera at all 240 frames. The bottom image pair differs by 16.6 luminance levels on average on an 8-bit scale. Path length was 58.17 m. The closest sampled camera centre was 9.076 m from a mesh surface. Maximum travel between frames was 0.268 m and maximum angular change was 0.437 degrees. The clearance measurement samples camera centres once per frame.

Only the preview is public. The editable Blender project, shot list, rights notes, render checks and full-size frames are reserved for delivery through ClawHunt.
