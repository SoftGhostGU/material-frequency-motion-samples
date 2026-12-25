# Ratio Studio / Two kinds of error

[Recording](Trace.mp4) · [Event data](events.json) · [Offline check](verify.py)

Compare 3/6 against 2/3 at 1.28 s. The first attempt is short. Adding one sixth gives a match at 3.72 s. At 6.16 s the second attempt overshoots, so the player subtracts a twelfth. The final challenge ends with 5/8 = 10/16 at 14.60 s.

Target and answer each store a numerator followed by a denominator. A ready answer has not yet been checked. The verifier uses exact cross multiplication for submitted answers.

## Reading the trace

435 frames at 25 fps. The first row is the opening state. Each later row pairs a click with the state directly before and after it. The gold ring shows its location in viewport pixels from the top left. The lower strip records the action just taken, even when the button now offers a new action.

Use video_ms to seek to the first visible result. Frame indices start at zero and stop_frame is exclusive. The separate clock_ms field is browser event time relative to page navigation. The five lower squares encode the row ID, lowest bit on the right.

Run `python verify.py` with Python 3 and FFmpeg on PATH, or supply the FFmpeg executable as the first argument. It checks the video digest, event markers on every frame, state continuity and game-specific results in the log.

Original AI-assisted browser game and overlay. Inputs are synthetic, with no recruited players, personal data or external footage. Build identifies the entry HTML by SHA-256.

## Seek index

| ID | Seconds | Frame | Input |
|---:|---:|---:|---|
| 0 | 0.00 | 0 | Start |
| 1 | 1.28 | 32 | Check match → |
| 2 | 2.52 | 63 | +   One part |
| 3 | 3.72 | 93 | Check match → |
| 4 | 4.96 | 124 | Next challenge → |
| 5 | 6.16 | 154 | Check match → |
| 6 | 7.36 | 184 | −   One part |
| 7 | 8.56 | 214 | Check match → |
| 8 | 9.76 | 244 | Next challenge → |
| 9 | 11.00 | 275 | +   One part |
| 10 | 12.20 | 305 | +   One part |
| 11 | 13.40 | 335 | +   One part |
| 12 | 14.60 | 365 | Check match → |
