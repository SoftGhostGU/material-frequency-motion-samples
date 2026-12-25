# Night Watch · The last choice

**Narrative playtest** · Coldwater Sound · 6 routes to 3 endings · 36 scripted runs  
Chrome 159.0.8154.113 · 1024 × 720 · Original build fa13bfe3753e

The most revealing pair of runs ends in the same anchorage. On one route I chose to save two cells for dawn. On the other I spent the last cell sending a warning. The counter remembered that decision, but the closing paragraph gave me no reason to care which choice I had made.

## NW-01 · Restart depends on the side of the final choice

**Reproducible keyboard issue / moderate impact.** Read the tide log, radio the east cut, then choose Keep the light in reserve. Use Tab or Shift+Tab to select each option and Enter to activate it. Release Enter between presses. At Anchorage, press Enter once more.

On the original build the right button disappears and focus returns to the document body. Enter does nothing. The visible Restart watch button still works by mouse. A player arriving via the left choice can restart with Enter immediately. This difference occurs even when both routes lead to Anchorage.

| Last selection | Original, Enter restarts | Separate candidate, Enter restarts |
|---|---:|---:|
| Left | 9/9 | 9/9 |
| Right | 0/9 | 9/9 |

The candidate focuses the single remaining button at every ending. Retest all six paths, including the two routes to Lost contact. Restart must restore three cells, clear the tide log and show the two opening choices.

## NW-02 · Same outcome, different cost

**Editorial recommendation.** Keep the shared ending. Give the ferry a different last line depending on what the player sacrificed. Compare the battery display at the upper right with the text under Two short whistles.

| Route | Original | Candidate |
|---|---|---|
| AAB · Two cells left | ![Original reserve](original-AAB.png) | ![Revised reserve](candidate-AAB.png) |
| BA · No cells left | ![Original warning](original-BA.png) | ![Revised warning](candidate-BA.png) |

The candidate acknowledges the reserve on AAB. On BA and ABA, two whistles confirm the last warning was heard. No ending or energy cost changes. This is a proposed improvement to narrative feedback, not a scoring failure.

## NW-03 · The last sweep

**Visual continuity observation.** The Harbour text describes the battery going dark. The original ending holds the beam at 0.78 opacity, which could also depict the instant of the last sweep. The candidate shows the moment after it, with zero beam opacity. Both show an empty battery.

| [Original Harbour](original-AAA.png) | [Candidate Harbour](candidate-AAA.png) |
|---|---|
| ![Original beam](original-AAA.png) | ![Beam off](candidate-AAA.png) |

## Route index and reproduction

A means the left option and B the right. Read from the opening each time. The route letters describe choices, independent of the ending labels.

| Path | Last action | Ending | Cells |
|---|---|---|---:|
| AAA | Sweep the east cut | Harbour | 0 |
| AAB | Keep the light in reserve | Anchorage | 2 |
| ABA | Send a warning | Anchorage | 0 |
| ABB | Wait for daylight | Lost contact | 1 |
| BA | Send a warning | Anchorage | 0 |
| BB | Wait for daylight | Lost contact | 1 |

Download [runs.json](runs.json) and [verify.py](verify.py) together. Run `python verify.py` with Python 3. The checker tests saved evidence against a separately specified transition table. It does not launch the game. Each run records its build variant, trial, path, starting state, selected text and resulting state at each step. Restart records the extra Enter. Reset records the opening after any necessary mouse recovery. The file header identifies both builds by SHA-256.

Original AI-assisted game, writing, graphics and test harness. The candidate is an isolated local revision. The reference game remains unchanged. These are reviewer observations with synthetic keyboard inputs, not interviews or population estimates. No personal data or external game assets.
