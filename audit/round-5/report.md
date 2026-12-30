# Audit round 5 (stage D)

Audited: commit 24ad6f8, production build. Five auditors with fresh context, in parallel. Their full reports are next to this file. The evidence they name was in a temporary folder and is not kept; the `*.jpg` files here are the screenshots of the audited build.

```
ROUND 5 | commit 24ad6f8
art-director     PASS  blockers 0  majors 0
motion-director  PASS  blockers 0  majors 0
copy-editor      PASS  blockers 0  majors 0
engineer         FAIL  blockers 0  majors 2
customer         FAIL  blockers 0  majors 3
Lighthouse mobile: 92-95 / 100 / 100   LCP 0.8 s   CLS 0.0005   JS 65 KB   frame p95 not measured   SwiftShader
Changed this round: see below
Weakest screen now: the start of scene 5 on a computer (redesigned after this round)
```

## Findings, duplicates merged

### Majors
| IDs | Finding | What was done |
|---|---|---|
| EN-31 | In an almost square window the cheeses left the shop's site | The photographs first get smaller and only then leave. None leave now at 670 window shapes (decision 95) |
| EN-32 | The "Shop" sketch was cut off on a tablet with its browser bars showing | All seven sketches follow the shape of their own window, measured in 1,155 combinations. One exception, a 480 pixel square (decision 96) |
| CU-51, CU-52, CU-53 | No price or commitment; nobody behind Faro; no moment of approval | **Rejected**, see below |

### Minors
Fixed: AD-52 to AD-55, MD-37, MD-47, MD-48, CE-35, EN-33, EN-34, CU-54. CU-55 is rejected with the majors.
- **MD-26 and MD-49**, more than three flashes with quick keys, or with hard swipes in the still version. MD-26 had survived several rounds, so the guard was thought out again from zero: the light goes down with the speed (decision 99). In 22 recorded rides, among them the auditor's own keys and speeds, three flashes at most. In a simulation of about 7,250 rides, 63 still give four, one of them five. **So this is greatly reduced, not proven gone.**
- **MD-47**, a cover hid the page in a steady skim. There is no cover any more, unless someone shakes the page up and down.

### The weakest screen, redesigned
The start of scene 5 on a computer. The answers now fill the sheet of paper, and the sheet runs to the foot of the window (decisions 92 and 93).

### Rejected, with the line of the brief
- **CU-51, CU-52, CU-55.** "A blank means unknown: leave that element off the page and list it in `QUESTIONS.md`", and "Never invent clients, testimonials, logos, statistics, awards, team members, prices or guarantees." The client chose the address: "studexconsulting@gmail.com for now". A form that sends itself needs an endpoint from the client.
- **CU-53.** The owner's approval is not in the process that the brief describes, and the page may not promise what Faro does not do.

These are questions 1 to 5 in `QUESTIONS.md`. Only the client can answer them.
