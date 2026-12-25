# Relay 37 / A four-tile counterattack

[Recording](Trace.mp4) · [Event data](events.json) · [Offline check](verify.py)

At 15.76 s Flare captures four tiles for a 15–25 score. Tide immediately flips four back at 16.36 s to lead 24–17. At 16.92 s Tide has no legal move, so Flare plays again. Tide wins 24–19.

The 37 board entries use row order, starting at zero. Add one for the on-screen tile number. Tide is 1, Flare is −1 and empty is 0. Three gold tiles have weight three. The turn field becomes zero at the end. Both sides use scripted legal moves in local play.

## Reading the trace

479 frames at 25 fps. The first row is the opening state. Each later row pairs a click with the state directly before and after it. The gold ring shows its location in viewport pixels from the top left. The lower strip records the action just taken, even when the button now offers a new action.

Use video_ms to seek to the first visible result. Frame indices start at zero and stop_frame is exclusive. The separate clock_ms field is browser event time relative to page navigation. The five lower squares encode the row ID, lowest bit on the right.

Run `python verify.py` with Python 3 and FFmpeg on PATH, or supply the FFmpeg executable as the first argument. It checks the video digest, event markers on every frame, state continuity and game-specific results in the log.

Original AI-assisted browser game and overlay. Inputs are synthetic, with no recruited players, personal data or external footage. Build identifies the entry HTML by SHA-256.

## Seek index

| ID | Seconds | Frame | Input |
|---:|---:|---:|---|
| 0 | 0.00 | 0 | Start |
| 1 | 1.20 | 30 | Tide  /  tile 17 |
| 2 | 1.76 | 44 | Flare  /  tile 21 |
| 3 | 2.36 | 59 | Tide  /  tile 24 |
| 4 | 2.92 | 73 | Flare  /  tile 3 |
| 5 | 3.52 | 88 | Tide  /  tile 10 |
| 6 | 4.12 | 103 | Flare  /  tile 20 |
| 7 | 4.68 | 117 | Tide  /  tile 30 |
| 8 | 5.28 | 132 | Flare  /  tile 26 |
| 9 | 5.88 | 147 | Tide  /  tile 18 |
| 10 | 6.48 | 162 | Flare  /  tile 25 |
| 11 | 7.08 | 177 | Tide  /  tile 12 |
| 12 | 7.64 | 191 | Flare  /  tile 19 |
| 13 | 8.24 | 206 | Tide  /  tile 7 |
| 14 | 8.80 | 220 | Flare  /  tile 32 |
| 15 | 9.40 | 235 | Tide  /  tile 11 |
| 16 | 9.96 | 249 | Flare  /  tile 36 |
| 17 | 10.56 | 264 | Tide  /  tile 6 |
| 18 | 11.16 | 279 | Flare  /  tile 33 |
| 19 | 11.72 | 293 | Tide  /  tile 35 |
| 20 | 12.32 | 308 | Flare  /  tile 2 |
| 21 | 12.88 | 322 | Tide  /  tile 13 |
| 22 | 13.48 | 337 | Flare  /  tile 31 |
| 23 | 14.04 | 351 | Tide  /  tile 14 |
| 24 | 14.64 | 366 | Flare  /  tile 27 |
| 25 | 15.20 | 380 | Tide  /  tile 5 |
| 26 | 15.76 | 394 | Flare  /  tile 1 |
| 27 | 16.36 | 409 | Tide  /  tile 8 |
| 28 | 16.92 | 423 | Flare  /  tile 37 |
| 29 | 17.52 | 438 | Flare  /  tile 28 |
