# Night Watch / Three endings from one signal

[Recording](Trace.mp4) · [Event data](events.json) · [Offline check](verify.py)

A ferry arrives after dark. Spend two cells immediately and send a warning to reach Anchorage at 4.56 s. Restart and read the tide log before directing the ferry east to reach Harbour at 17.92 s. On the final run, waiting instead of warning leads to Lost contact at 27.88 s.

Node identifies the active passage. Energy counts remaining cells. Log records whether the tide log was read, lit marks a sweep and ending marks a terminal scene. Restarts reset all four fields.

## Reading the trace

874 frames at 25 fps. The first row is the opening state. Each later row pairs a click with the state directly before and after it. The gold ring shows its location in viewport pixels from the top left. The lower strip records the action just taken, even when the button now offers a new action.

Use video_ms to seek to the first visible result. Frame indices start at zero and stop_frame is exclusive. The separate clock_ms field is browser event time relative to page navigation. The five lower squares encode the row ID, lowest bit on the right.

Run `python verify.py` with Python 3 and FFmpeg on PATH, or supply the FFmpeg executable as the first argument. It checks the video digest, event markers on every frame, state continuity and game-specific results in the log.

Original AI-assisted browser game and overlay. Inputs are synthetic, with no recruited players, personal data or external footage. Build identifies the entry HTML by SHA-256.

## Seek index

| ID | Seconds | Frame | Input |
|---:|---:|---:|---|
| 0 | 0.00 | 0 | Start |
| 1 | 1.24 | 31 | Light the channel now |
| 2 | 4.56 | 114 | Send a warning |
| 3 | 7.92 | 198 | Restart watch ↻ |
| 4 | 11.24 | 281 | Read the tide log |
| 5 | 14.56 | 364 | Radio the east cut |
| 6 | 17.92 | 448 | Sweep the east cut |
| 7 | 21.24 | 531 | Restart watch ↻ |
| 8 | 24.56 | 614 | Light the channel now |
| 9 | 27.88 | 697 | Wait for daylight |
