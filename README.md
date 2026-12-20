# Material Frequency / Code-to-Video Samples

Three original motion pieces for buyer evaluation. Each is a distinct composition and timeline rendered from its own scene function. No Blender, downloaded footage, prior-batch visuals, logos, or external rendering service were used. The three MP4s are silent by design.

| Pair | Composition | Exact duration | Motion design |
|---|---|---:|---|
| 019201 | Offset Press | 12 s | Kinetic lettering, misregistered color plates, shifting typography and an ink wipe. |
| 019202 | Parallax Cabinet | 31 s | Layered perspective geometry changes depth, occlusion and direction. |
| 019203 | Common Thread | 61 s | Four chapters of weaving, color-band shifts, changing cloth geometry and a traveling shuttle. |

![Frames from the three original renders](Material-Frequency-Contact-Sheet.jpg)

## Get the samples

Download **Material-Frequency-Demo.zip** under [Releases](https://github.com/SoftGhostGU/material-frequency-motion-samples/releases). Each `data/sample_…/` directory has `video.mp4` and a complete `project/`. Shared metadata is in `meta/metadata.jsonl`. The cover sheet is assembled from decoded video frames, not separate designs.

Open each Pair's `project/index.html` to play, pause and scrub offline. It opens the assigned scene by default. For a deterministic offline render, install Node 22 or later and FFmpeg with libx264. From the extracted demo root:

```sh
cd data/sample_019201/project
npm ci
node render.cjs press ../video.mp4
```

The other scene keys are `cabinet` and `thread`; each source folder includes its command and expected media details in `RENDER.txt`. Browser and renderer share the same source timeline. Small text rasterization and encoded bytes may differ on another platform.

Use `python3 validate.py .` from the extracted demo directory to confirm the paths, H.264 format, 1920×1080 resolution, 24 fps, exact frame counts and durations, and full decode.

## Origin and licensing

Original, self-produced artwork and code made for this proposal. The procedural images are made from geometry and text. DejaVu system fonts are bundled with their redistribution terms; the fonts are not original assets. The installed Node Canvas renderer dependency is separately licensed. No commercial reference footage appears in the sample. Define full-batch data rights and training use in the written delivery agreement before production. This demo is three pairs only, not a 200-pair delivery.
