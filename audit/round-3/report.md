# Audit round 3 (stage D)

Audited: commit 99e3dd8, production build. Five auditors with fresh context, in parallel. Their full reports are next to this file. The evidence they name was in a temporary folder and is not kept; the `*.jpg` files here are the screenshots of the audited build. They were taken again after the round, because the capture script scrolled so fast that it set off the cover of AD-46. The art director's warning about them is about the first set.

```
ROUND 3 | commit 99e3dd8
art-director     FAIL  blockers 0  majors 2
motion-director  FAIL  blockers 0  majors 1
copy-editor      FAIL  blockers 0  majors 1
engineer         FAIL  blockers 0  majors 1
customer         FAIL  blockers 1  majors 3
Lighthouse mobile: 96-99 / 100 / 100   LCP 0.8-1.3 s   CLS 0.0005   JS 63 KB   frame p95 not measured   SwiftShader
Changed this round: see below
Weakest screen now: the join between scenes 5 and 6 (redesigned after this round)
```

Four auditors found the same empty field (AD-45, CE-27, EN-24, CU-35), and two the same cover (AD-46, MD-40).

## Findings, duplicates merged

### Blockers
| IDs | Finding | What was done |
|---|---|---|
| CU-31 | Nobody behind Faro, and the answers go to a Gmail address under another name | **Rejected**, see below |

### Majors
| IDs | Finding | What was done |
|---|---|---|
| AD-45, CE-27, EN-24, CU-35 | After sending, an empty field without a label appears | It was the box that shows the text when copying is refused. One rule now hides everything that is marked hidden, on the whole page. The copy box still works |
| AD-46, MD-40, MD-41 | The cover against flashing hides the page from people who skim, and closes in the wrong colour first | Thought through again: it counts real changes between light and dark and does not look at speed alone. It has the right colour before it closes and opens as soon as they slow down. Eight ways to skim: never covered |
| CU-34 | After "Building or home repairs" the old name stays on the next sketch | Each sketch is a layer of its own now |
| CU-32, CU-33 | No price, commitment or answer time; no moment of approval | **Rejected**, see below |

### Minors
All fixed: AD-34, AD-40, AD-43, AD-47, AD-48, MD-26, MD-37, MD-42, MD-43, CE-28 to CE-31, EN-21, EN-22, EN-25 to EN-27, CU-36 to CU-38, CU-40. CU-39 in part.
The ones that took a new idea:
- **AD-40**, now also the weakest screen: the empty stretch before the form. The lens stands behind the finished site and appears as it leaves.
- **MD-26**, the Home and End keys. They are one change of light now, like a link. Twelve gestures on desktop and phone measured in the pictures: at most three flashes in a second.
- **MD-43**, the lamp that left a phone's screen before it went out. It goes out when the whole glass is in view.
- **CU-38**, "Something else" had the poorest sketch. It got a brass counter bell.
- **CU-36**, the new shop's order button did nothing. It leads to the counter, where ordering can be tried.
- **CU-39**, three stretches without words. Two are shorter. The dawn stays without words on purpose (decision 73).

### Rejected, with the line of the brief
- **CU-31.** The client wrote: "studexconsulting@gmail.com for now". On who is behind Faro, the brief: "A blank means unknown: leave that element off the page and list it in `QUESTIONS.md`."
- **CU-32.** The same line, and: "Never invent clients, testimonials, logos, statistics, awards, team members, prices or guarantees."
- **CU-33.** The brief describes the process as "the client answers an intake, AI drafts the site, a person reviews it, it launches". The owner's approval is not in it, and the page may not promise what Faro does not do.

These are questions 1 to 5 in `QUESTIONS.md`. Only the client can answer them.

### Found while fixing
A lamp that struck while the page raced added flashes of its own. A field that got the focus from far away counted as racing. A phone price could break over two lines at 360 px. All fixed.
