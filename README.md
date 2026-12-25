# Petal Post · Glasshouse 01

[Play or download the recording](Trace.mp4) · [Open the event log](events.json) · [Review the checker](verify.py)

A single bloom fails, a pair scores four, and Undo puts all 36 flowers back. The next pick is mint. It scores exactly 16, because Undo also forgot the earlier gold pick. Keeping that old colour would incorrectly award five more points.

At **10.16 seconds**, six gold flowers disappear for 36 points plus a five-point colour bonus. Another gold flower falls into the same cell. Compare the whole column with the preceding frame to see why the ring still surrounds a flower. The score rises from 85 to 126.

## Seek index

The table uses one-based rows and columns from the top left. The gold ring marks the input location on the resulting board. The two colour columns sample that same cell before and after the action.

| ID | Seconds | Frame | Action | Before | After | Removed | Score |
|---:|---:|---:|---|---|---|---:|---:|
|0|0.00|0|Start|—|—|0|0|
|1|1.32|33|Pick R2 C5|Lilac|Lilac|0|0|
|2|2.32|58|Pick R1 C1|Gold|Empty|2|4|
|3|3.28|82|↶ Undo|—|—|2 restored|0|
|4|4.28|107|Pick R5 C5|Mint|Pink|4|16|
|5|5.24|131|Pick R6 C1|Gold|Pink|2|25|
|6|6.20|155|Pick R3 C1|Lilac|Empty|4|46|
|7|7.20|180|Pick R5 C5|Pink|Lilac|2|55|
|8|8.20|205|Pick R5 C1|Pink|Empty|4|71|
|9|9.16|229|Pick R2 C3|Mint|Empty|3|85|
|10|10.16|254|Pick R5 C4|Gold|Gold|6|126|
|11|11.08|277|Pick R6 C2|Mint|Gold|2|135|
|12|12.08|302|Pick R6 C1|Gold|Empty|3|149|
|13|13.04|326|Pick R6 C4|Lilac|Gold|2|158|
|14|14.00|350|Pick R5 C4|Gold|Empty|2|167|
|15|14.96|374|Pick R6 C5|Pink|Empty|2|176|

## Reproduce the check

Save the three linked files together. Run `python verify.py` with Python 3 and FFmpeg on PATH, or supply the FFmpeg executable as the first argument. Use the original recording without resizing. The check compares the file digest, decodes the five event squares at lower right, samples all 36 cell colours on each of 447 frames, then checks those observations against the log and independently calculated results.

A pick removes the full edge-connected group of at least two blooms. Columns settle vertically, preserving order. Each group earns its size squared plus five for switching colour after a valid pick. An isolated click leaves the score and previous colour unchanged. Undo restores both and the prior board.

## Log fields

Chrome recording at 1024 × 720 and 25 fps. Row zero is the initial board. Frame indices start at zero, with stop_frame exclusive. Use video_ms to locate the first displayed result. clock_ms is browser input time relative to navigation. Pointer coordinates are CSS pixels. Board entries are row-major, with 0 empty, 1 pink, 2 gold, 3 mint and 4 lilac. Previous tracks the last valid colour. Depth counts reversible picks.

Original AI-assisted browser game, vector flowers, recorder overlay and checker. Recorded using scripted mouse inputs. No human study, external game assets, audio or personal information. The build field identifies the local game HTML by SHA-256.
