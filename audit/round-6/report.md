# Audit round 6 (stage D)

Audited: commit 1083f02, production build. Five auditors with fresh context, in parallel. Their full reports are next to this file. The evidence they name was in a temporary folder and is not kept; the `*.jpg` files here are the screenshots of the audited build.

```
ROUND 6 | commit 1083f02
art-director     FAIL  blockers 1  majors 0
motion-director  FAIL  blockers 1  majors 0
copy-editor      PASS  blockers 0  majors 0
engineer         PASS  blockers 0  majors 0
customer         FAIL  blockers 1  majors 2
Lighthouse mobile: 91-96 / 100 / 100   LCP 0.8-1.5 s   CLS 0.0005   JS 65.7 KB   frame p95 not measured   SwiftShader
Changed this round: see below
Weakest screen now: the words about the ERP on a phone (redesigned after this round)
```

**This round was worse than round 5 for two auditors, and the cause was my own change:** the dimmer from decision 99. Going back to round 5's page was no option, because the flashes that the dimmer was made for would return (MD-26, MD-49). So the dimmer was built again.

## Findings, duplicates merged

### Blockers
| IDs | Finding | What was done |
|---|---|---|
| AD-46, MD-47, MD-50, EN-36 | After one hard flick or two quick keys the page was too dark to read, also when standing still | A new shadow in two steps. The first leaves every word readable, and it is gone within about 0.2 s of stopping (decision 102) |
| CU-56 | A Gmail address in another name, and nobody behind Faro | **Rejected**, see below |

Checked on the final build with the auditors' own gestures (one or more flicks, two to fourteen keys, wheel, trackpad), 52 rides. In 49 the words stayed readable throughout. The other three were trackpad throws of 3,000 pixels: too dark for 0.3 to 0.7 s, of which up to 0.25 s while the page was already slowing down. In none was it still dark after the page had stopped.

**What is left of the flashes:** 2 of the last 9 recorded races had four flashes in a second. In 6,872 simulated rides, 113 (1.6%) had more than three. That is slightly more than in round 5, and the price of readable words. It is question 9 in `QUESTIONS.md`.

### Majors
CU-57 (price and commitment) and CU-58 (the owner's approval, and who answers when): **rejected**, see below.

### Minors
Fixed: AD-54, AD-56, MD-51, EN-30, EN-35, EN-37, CU-59, CU-60, CU-61, CU-62.
- **MD-37**, fixed for turning a phone or tablet: the step is kept, also the last one. Not changed: while someone drags the lower edge of a computer window, the form can still move until they let go.

### The weakest screen, redesigned
The words about the ERP on a phone. The owner's sheet now stays in view above them (decision 103).

### Rejected, with the line of the brief
- **CU-56, CU-57.** "A blank means unknown: leave that element off the page and list it in `QUESTIONS.md`", and "Never invent clients, testimonials, logos, statistics, awards, team members, prices or guarantees." The client chose the address: "studexconsulting@gmail.com for now".
- **CU-58.** The owner's approval and a time to answer are not in the process that the brief describes, and the page may not promise what Faro does not do.

These are questions 1 to 5 in `QUESTIONS.md`. Only the client can answer them.
