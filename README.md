# Relay 37 · Who moves after the pass?

**Competitive playtest R37-01** · Local two-player mode · The Strait · Moves 26–29  
Reference build `edaec8b005de9bb93d445748123e09def630ec2c` · Chrome 159.0.8154.113 · 1280 × 800

**Verdict** · The comeback is legal. At move 28 the rules give Flare a second turn, but the keyboard focus leaves the board. A player can recover with Tab. This is a recoverable input and feedback issue, with no change to scoring.

| Reference at move 28 | Trial revision at move 28 |
|---|---|
| ![Reference after tile 37](original.png) | ![Candidate focus on tile 28](candidate.png) |
| The hint ends in “pass”. Focus is on the page body. | “Tide passes” names the blocked side. The last legal tile is highlighted. |

### Reproduce the ending

Select Local · Two players. Number the tiles 1–37 from left to right, starting in the top row. The row lengths are 4, 5, 6, 7, 6, 5 and 4. Play the first 27 tiles in this order.

    17 21 24 3 10 20 30 26 18
    25 12 19 7 32 11 36 6 33
    35 2 13 31 14 27 5 1 8

1. Focus tile 37 at the bottom right. Press Enter. The score should read 24–18.
2. Observe the turn label and keyboard focus. Tide has no legal move. Only Flare can play tile 28, at the right end of row five.
3. Release and press Enter again. On the reference build the counter stays at 28. Press Tab to reach tile 28. Clicking that tile also completes the game.
4. Choose Replay after completion. Compare the [final board](replay.png) with the exported match in [trials.json](trials.json).

| Check | Reference | Separate trial revision |
|---|---|---|
| Focus after move 28 | Page body, 3/3 | Tile 28, 3/3 |
| Second Enter finishes the match | 0/3 | 3/3 |
| Final score after completion | 24–19 | 24–19 |

The board redraw replaces the focused tile. The trial revision restores focus to a legal tile after keyboard play in local mode and identifies the passing side. The original build is unchanged. The trigger is the redraw, so focus loss may also affect ordinary turns.

### Why the lead changes

At move 26 Flare flips four tiles, including two gold tiles worth three each. Tide takes four back on move 27. Counting tiles alone understates the swing.

| Move | Side | Tile | Captures | Tide / Flare |
|---:|---|---:|---:|---:|
| 26 | Flare | 1 | 4 | 15 / 25 |
| 27 | Tide | 8 | 4 | 24 / 17 |
| 28 | Flare | 37 | 0 | 24 / 18 |
| 29 | Flare | 28 | 0 | 24 / 19 |

### Audit

Download [verify.py](verify.py) and [trials.json](trials.json) into one folder. Run `python verify.py` with Python 3. The independent checker reconstructs six-direction capture lines, legal turns, the forced pass and gold-weighted scores. It checks the saved observations and export without launching the game.

The moves and flips in the report use one-based tile numbers. The embedded original export uses zero-based indices. Board values are 1 for Tide, −1 for Flare and 0 for empty. The trials list records snapshots before the pass, after the pass, after a second Enter and at completion.

Original AI-assisted browser game, review and screenshots. Scripted inputs on one browser. No recruited competitors, external game footage or personal data. The trial counts describe reproducibility on this fixture, not population frequency.
