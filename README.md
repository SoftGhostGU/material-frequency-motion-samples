# LUMEN   /   Mobile playtest 01
## A second tab can erase a completed stage

**Save integrity · High impact · Reproduced in 3 of 3 clean sessions**  
Build `75519bd533531d02def2e9f139e97b6076113899` · First light → Elbow room → First light  
Chrome 159.0.8154.113 · 390 × 844 CSS px · touch emulation · local HTTP · one shared origin per trial

Both stages report a perfect route. On returning to the first tab and reloading, the first best score is gone. The player needs to solve that stage again to regain credit. The footer is the key evidence. An unsolved board on reload alone would be normal.

| Both tabs opened before play | Second tab opened after stage one |
|---|---|
| <img src="parallelReload.png" width="290" alt="Stage one after reload, one completion and no best score"> | <img src="serialReload.png" width="290" alt="Stage one after reload, two completions and best score one"> |
| 1 / 12 complete · BEST — | 2 / 12 complete · BEST 1 |

### Reproduce in under a minute

1. Start with empty site storage. Open the same game URL twice in one browser profile, in tabs A and B. Wait for both boards to appear.
2. In A, tap row 2, column 4. Count from the upper left, starting at one. Confirm [stage one, BEST 1](parallelA.png).
3. In B, select stage two. Tap row 3, column 6, then row 4, column 6. Confirm [stage two, BEST 2](parallelB.png).
4. Reload A. Read the footer, then select stage two to check which score survived.
5. Repeat from clean storage, opening B only after step 2. Keep every tap identical.

| Trial group | Completed after reload | First best | Second best | Score loss |
|---|---:|---:|---:|---:|
| Both tabs ready before first tap | 1 | missing | 2 | 3/3 |
| Later opening of B | 2 | 1 | 2 | 0/3 |

### Interpretation and retest

The build reads scores once at startup and writes the entire in-memory score map on a win. B can overwrite A’s entry with an older map. Store an independent best per stage and preserve the lower score on repeat wins. Refresh the visible total when another tab changes a score.

**Regression gate** · Run both sequences again in both orders. After reload, require two completions and best scores of 1 and 2 in both tabs. Replay with a worse score and verify the best does not increase. These are proposed checks for a future patch.

[Raw observations](matrix.json) contain six trials, each with four checkpoints. Group parallel opens both tabs early. Group serial delays B. A and B label the two wins, Reload captures A after refresh, and Second captures stage two in A. Best and done are visible UI text.

This is an AI-assisted reviewer assessment of an original game with synthetic touch input. No physical device or recruited players were involved. Screenshots and measurements are first-party captures. Trial counts describe these sequences only.
