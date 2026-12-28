# Audit round 4 (stage D)

Audited: commit f55a938, production build. Five auditors with fresh context, in parallel. Their full reports are next to this file. The evidence they name was in a temporary folder and is not kept; the `*.jpg` files here are the screenshots of the audited build.

```
ROUND 4 | commit f55a938
art-director     PASS  blockers 0  majors 0
motion-director  FAIL  blockers 0  majors 1
copy-editor      PASS  blockers 0  majors 0
engineer         FAIL  blockers 0  majors 1
customer         FAIL  blockers 0  majors 3
Lighthouse mobile: 93-98 / 100 / 100   LCP 0.8 s   CLS 0.0005   JS 64 KB   frame p95 not measured   SwiftShader
Changed this round: see below
Weakest screen now: the words between scenes 4 and 5 (redesigned after this round)
```

For the first time no auditor found a blocker. The test customer would start the intake now, but would not press send before they know the price, whether they see their site first, and who they write to.

## Findings, duplicates merged

### Majors
| IDs | Finding | What was done |
|---|---|---|
| EN-28 | On many phones the bell in the "Something else" sketch stands on part of the visitor's own name | The bell is now as large as the room between the name and the words. The engineer's own test, 25 names on three phones: 14, 15 and 15 names touched before, none after. None at 6 widths and 16 heights either |
| MD-44 | On a computer with a real graphics card the whole window went almost black for half a second at a normal scroll, just when the light should arrive | The dark layer is gone. The lamp simply burns; only in a real race does it wait, and then only the lamp, never the sky. The auditor's own five scroll tests: 0 ms darkened, was up to 88% of the time (decision 89) |
| CU-41, CU-42, CU-43 | No price or commitment; no moment of approval; nobody behind Faro | **Rejected**, see below |

### Minors
All fixed: AD-34, AD-43, AD-49, AD-50, AD-51, MD-24, MD-26, MD-45, MD-46, CE-17, CE-32 to CE-34, EN-29, EN-30, CU-45 to CU-50. CU-44 is rejected with the majors.
The ones that took a new idea:
- **CU-47**, the black screen after the opening. The next headline rises while the lamp still burns, on every shape of screen (decision 80).
- **CU-46**, one swipe jumped over a step on a short phone. No step is shorter than a swipe now (decision 81).
- **CU-48**, a tap in the sketch did nothing. It now says that it is a sketch (decision 82).
- **AD-50 and MD-45**, a pale piece of the lens under the sheet. The morning opens only when the sheet starts to move.
- **EN-30**, wider letters pushed names and prices off the shop's site. The photographs make way for the words (decision 88).
- **MD-26**, hard flicks up on a phone could still give four flashes. The guard now knows how light things really are and sees what passes between two frames (decision 90). Fourteen recorded rides, eight like the auditor's and six harder ones: never more than three, by the auditor's count and by mine.
- **MD-24**, the lens stayed dead if it was grabbed too soon after Home. No words can be selected during that change any more.
- **MD-46**, a reload at the form landed too low, because the sketch was gone. The page now remembers the scene, not the distance (decision 91).

### The weakest screen, redesigned
The words between scenes 4 and 5. "If someone has told you that you need an ERP" stands next to the thing it explains, the owner's side of the counter, which stays in the window. "Nothing goes live unchecked." has its own screen, next to the sheet with its questions still empty (decisions 84 and 85).

### Rejected, with the line of the brief
- **CU-41, CU-43, CU-44.** "A blank means unknown: leave that element off the page and list it in `QUESTIONS.md`", and "Never invent clients, testimonials, logos, statistics, awards, team members, prices or guarantees." The client chose the address: "studexconsulting@gmail.com for now".
- **CU-42.** The brief describes the process as "the client answers an intake, AI drafts the site, a person reviews it, it launches". The owner's approval is not in it, and the page may not promise what Faro does not do.

These are questions 1 to 5 in `QUESTIONS.md`. Only the client can answer them.

### Found while fixing
"De Vries" had the same flash as Faro. The email check let `jan@@mail.nl` through. Both fixed, the first with a test.
