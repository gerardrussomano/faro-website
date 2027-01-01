# Audit round 8 (stage D), the last one

Audited: commit b2ffef1, production build. Five auditors with fresh context. Four worked in parallel to the end. The motion director was interrupted by a usage limit and finished later, on the same build. Their full reports are next to this file. The evidence they name was in a temporary folder and is not kept; the `*.jpg` files here are the screenshots of the audited build.

```
ROUND 8 | commit b2ffef1
art-director     FAIL  blockers 1  majors 0
motion-director  FAIL  blockers 1  majors 0
copy-editor      PASS  blockers 0  majors 0
engineer         PASS  blockers 0  majors 0
customer         FAIL  blockers 0  majors 2
Lighthouse mobile: 84-100 (median 94) / 100 / 100   LCP 0.8-1.0 s   CLS 0-0.0005   JS 66.5 KB   frame p95 not measured   SwiftShader
Changed this round: see below
Weakest screen now: "A first draft." on a phone (redesigned after this round)
```

The brief allows eight full rounds. There was no round in which all five passed, so the bar of the brief was **not reached**. What follows was fixed after this round and checked by the builder only. No auditor has seen it.

## Findings, duplicates merged

### Blockers
| IDs | Finding | What was done |
|---|---|---|
| AD-46, MD-52 | The page goes black after hard flicks, also by day | Cause found and removed (decision 117) |

**Checked on the final build:** more than 80 single and double flicks of 4,500 to 8,000 px/s, and 24 rides of three to eight flicks from the places in the report, on a phone and two laptop windows, with and without reduced motion. The night never got darker than 0.36, at which words stay readable, and the day stayed clear. In the audited build the same kind of flick went to 0.85.

**What it costs:** 1,448 of 6,872 simulated rides (21%) now have more than three flashes in a second in a part of the window, at most eleven. In the audited version it was 666 (9.7%), without any guard 2,534 (37%). This is question 9 in `QUESTIONS.md`.

### Majors
CU-69 (nobody behind Faro) and CU-70 (price, time, commitment): **rejected** with the line "A blank means unknown: leave that element off the page and list it in `QUESTIONS.md`". Only the client can answer them: questions 1 to 5.

### Minors
Fixed:
- AD-43: the line about the flash has balanced lines, and "Stop the light" has its own.
- AD-58: prices at 320 px and "Mark as ready" at 1024 px stay on one line.
- AD-59: the red correction on a tablet stands at the words it replaces.
- CE-37: an order on a phone names its cheeses.
- CU-74: a name with a "p" stands on the spirit level, not in front of it.
- EN-30: with wide letters the cheeses get small enough to leave the headline free.
- EN-44: no layout shift any more in scene 5 on tablets (was 0.069 to 0.099).
- EN-45: the form of scene 3 stands on the theme's own ground in forced colours.

Not solved: **EN-43 and MD-26** (more than three flashes for whoever races through the page or hammers a key), see above. Left as they are: CU-71, 72 and 73 (decision 121).

### Final build, measured alone on this machine
Lighthouse mobile 100 / 100 / 100 in three runs, LCP 1.0 s, CLS 0, 66.5 KB of JavaScript before the lens. No accessibility violations from axe, no overflow, no console errors, 35 unit tests pass. The stills were measured, not the live lens: this machine has no graphics chip.
