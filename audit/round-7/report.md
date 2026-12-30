# Audit round 7 (stage D)

Audited: commit d20ba1c, production build. Five auditors with fresh context, in parallel. Their full reports are next to this file. The evidence they name was in a temporary folder and is not kept; the `*.jpg` files here are the screenshots of the audited build.

```
ROUND 7 | commit d20ba1c
art-director     FAIL  blockers 1  majors 0
motion-director  FAIL  blockers 1  majors 0
copy-editor      PASS  blockers 0  majors 0
engineer         PASS  blockers 0  majors 0
customer         FAIL  blockers 1  majors 2
Lighthouse mobile: 85-96 / 100 / 100   LCP 0.8 s   CLS 0-0.0005   JS 65.8 KB   frame p95 not measured   SwiftShader
Changed this round: see below
Weakest screen now: "A first draft." on an upright tablet (redesigned after this round)
```

## Findings, duplicates merged

### Blockers
| IDs | Finding | What was done |
|---|---|---|
| AD-46, MD-52 (with MD-47, MD-49, MD-50) | The shadow against flashing: too dark after one hard flick, and blinking at every key press, also by day | Rethought from zero (decision 110) |
| CU-63 | A Gmail address, and nobody behind Faro | **Rejected**, see below |

**Checked on the final build, with the auditors' own gestures:**
- Page Down or the space bar every 0.5 to 0.9 s, the wheel, a trackpad flick up to 1,800 px: no shadow at all, in both modes.
- One or two hard flicks, and Page Down four times at 0.4 s: every word stays readable.
- Trackpad throws of 2,200 and 3,000 px with reduced motion: also readable.
- Page Down every 0.2 s is a race: dark for 1.3 to 2.5 s, until about a third of a second after the last key.

**What it costs:** in the simulation of 6,872 rides, 666 (9.7%) now have more than three flashes in a second in a part of the window, at most seven. With the version that was audited it was 113 (1.6%), without any guard 2,534 (37%). In the last six recorded races, three had four flashes, in one to three of the 133 or 735 areas; the others three or fewer. This is question 9 in `QUESTIONS.md`.

### Majors
CU-64 (price, time and commitment) and CU-65 (the owner's approval): **rejected**, see below.

### Minors
Fixed: AD-43, AD-57, MD-51, MD-53, CE-36, EN-30, EN-38, EN-39, EN-40, EN-41, EN-42, CU-66, CU-67.
- **MD-26** (four flashes in a few rides): not solved, see above.
- **CU-68** ("intake form" is jargon): left, decision 116.

### The weakest screen, redesigned
"A first draft." on an upright tablet (decision 112). My own check then found two faults in the new version, both fixed: the caption slid through the name at the top, and on a tablet 600 px wide it ran off the screen.

### Rejected, with the line of the brief
- **CU-63, CU-64.** "A blank means unknown: leave that element off the page and list it in `QUESTIONS.md`", and "Never invent clients, testimonials, logos, statistics, awards, team members, prices or guarantees." The client chose the address: "studexconsulting@gmail.com for now".
- **CU-65.** The owner's approval is not in the process that the brief describes, and the page may not promise what Faro does not do.

These are questions 1 to 5 in `QUESTIONS.md`. Only the client can answer them.
