# Ratio Studio · Educational playtest
## A second click can erase the final explanation

**RS-01 · Challenge 3 of 3 · Moderate usability risk**  
Chrome 159.0.8154.113 · 1024 × 720 · scripted mouse input  
Original build SHA-256 `b778db32318c498a47fe6de39a48d58d574520294435cb67fbb7641f6a209e65`

The learner can see why 5/8 equals 10/16 when both filled bars line up. The explanation also names the multiplier. Double-clicking the final check replaces that comparison with the opening puzzle before the learner has time to review it. The calculation succeeds on the first click. The next click starts a new game.

| Original after double-click | Isolated candidate after the same input |
|---|---|
| ![First challenge after restart](double.png) | ![Completion retained](candidate.png) |
| 3/6 appears against 2/3 | 10/16 stays aligned with 5/8 |

### Reproduce

1. On challenge 1, add one part to make 4/6, check and advance. On challenge 2, subtract one to make 9/12, check and advance.
2. Add three parts to reach [10/16 on challenge 3](ready.png).
3. Double-click the center of Check match at (828, 457). Look at the challenge number, answer and explanation.
4. Repeat with [a single click](single.png), then [double-click an incorrect 9/16](wrong.png). Start fresh for each trial.

| Condition | Trials | Returned to challenge 1 | Last visible result |
|---|---:|---:|---|
| Correct, single click | 3 | 0 | Completion |
| Correct, double-click | 3 | 3 | New game |
| Incorrect, double-click | 3 | 0 | Too short |
| Candidate, correct double-click | 3 | 0 | Completion |

The original correct double-clicks were about 153–156 ms apart. The same button becomes Play again immediately. In the candidate, the original control becomes disabled and replay moves below the explanation. All three explicit replay clicks then restarted successfully. This change was tested on a separate local copy. It has not been applied to the reference build.

### Grading control

For target a/b and answer n/d, compare n × b with a × d. Exhaustively submitting numerators from zero through each denominator produced 23 short, 3 equal and 11 long results. All 37 matched the independent calculation. The visible fit of two bars alone cannot establish that the scoring is correct.

| Challenge | Target | Numerators checked | Accepted |
|---|---|---|---|
| 1 | 2/3 | 0–6 | 4/6 |
| 2 | 3/4 | 0–12 | 9/12 |
| 3 | 5/8 | 0–16 | 10/16 |

### Evidence and limits

[Original trials and grading](trials.json) contain post-click UI labels, browser timestamps in milliseconds, viewport coordinates, stage and answer. The control field describes the label **after** each click. [Candidate results](retest.json) include the separate build digest, retained state and intentional restart. Each file identifies its build once at the top level.

Original AI-assisted game and assessment. Captures use synthetic input. No recruited learners, personal records or external game assets. The sample measures reproducibility under these conditions and does not estimate how often learners double-click.
