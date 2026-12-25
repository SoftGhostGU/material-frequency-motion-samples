# LUMEN  /  Afterglow
### One wrong turn, two ways back

[Download the 12.08 s recording](Trace.mp4) · [Read the event log](events.json) · [Inspect the verifier](verify.py)

The first tap flips a mirror away from the intended route. Hint highlights a different mirror without changing the board. Undo rolls back one turn. Reset later discards two. Both actions restore the same starting layout. The final eight taps route both beams to their targets.

| Time (s) | Frame | Event | Expected visible result |
|---:|---:|---|---|
| 0.76 | 19 | 01 · R5 C2 | One move, neither target lit |
| 1.48 | 37 | 02 · Hint | R1 C1 highlighted, one move |
| 2.24 | 56 | 03 · Undo | Zero moves, opening layout |
| 4.48 | 112 | 06 · Reset | Two moves cleared, opening layout |
| 9.64 | 241 | 13 · R3 C4 | Teal target lit |
| 10.40 | 260 | 14 · R1 C6 | Both lit, perfect route |

**Reading the recording**  
A brief yellow ring locates each tap. The lower strip shows the event number and the resulting counters. Five squares encode the same number in binary, with the lowest bit on the right. The game itself also highlights the suggested mirror during Hint.

**Clock and coordinates**  
The 390 × 844 recording runs at 25 fps. Frame numbers start at zero. Each row covers frame through stop_frame exclusive. Use video_ms for seeking to the first visible result. clock_ms is the browser timestamp in its own time origin. It is preserved separately to avoid confusing input receipt with display time. Row zero records the starting state. Tap coordinates are CSS pixels from the upper left. R and C start at one.

**State and validation**  
Each mask bit records one diagonal, with bit zero first in the verifier’s tiles list. Tile indices are zero-based in row order. Hint is a tile index or −1. Moves count rotations remaining in the undo stack. Run `python verify.py` with Python 3 and FFmpeg on PATH, or pass the FFmpeg executable as the first argument. The check compares the video digest, event sequence, state continuity, 12 mirror orientations and lit target count across all 302 decoded frames. Pixel checks apply to this exact build and viewport.

**Provenance**  
Original AI-assisted game, capture overlay and synthetic touch sequence. Chrome mobile emulation, stage 12, clean session. The capture starts after stage selection and ends on the solved board. No physical phone, human study, third-party game footage or audio. The build ID and Chrome version are in the log.
