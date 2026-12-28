# Audit round 2 (stage D)

Audited: commit a76836d, production build. Five auditors with fresh context, in parallel. Their full reports are next to this file. The evidence they name was in a temporary folder and is not kept; the `*.jpg` files here are the screenshots of the audited build.

```
ROUND 2 | commit a76836d
art-director     FAIL  blockers 1  majors 1
motion-director  PASS  blockers 0  majors 0
copy-editor      FAIL  blockers 0  majors 3
engineer         FAIL  blockers 1  majors 0
customer         FAIL  blockers 1  majors 4
Lighthouse mobile: 96-99 / 97 / 100   LCP 0.8-1.0 s   CLS 0   JS 62 KB   frame p95 not measured   SwiftShader
Changed this round: see below
Weakest screen now: the window at dawn, between scenes 3 and 4 (rebuilt after this round)
```

The art director's blocker and the engineer's are the same one, found twice.

## Findings, duplicates merged

### Blockers
| IDs | Finding | What was done |
|---|---|---|
| AD-36, EN-18 | On an upright tablet the new shop's button is half covered by a cheese and the lowest prices are cut | A layout of its own for tablets: headline, then hours and button side by side, then the cheeses. Whole at eleven tablet sizes |
| CU-17 | The answers go to a Gmail address under another name | **Rejected**, see below. The page now does say before the first question that the answers leave in an email, and names the address |

### Majors
| IDs | Finding | What was done |
|---|---|---|
| AD-37 | On desktop the new shop's headline runs into its button | At least 46 px between them at every desktop size |
| CE-20 | After sending, a visitor with a sketch still reads how to fill in the form | That sentence is gone after sending |
| CE-21, CU-21 | The form ends in an email, and the page says so only at the end | Said before the first question |
| CE-22 | The rebuilt website lost the shop's phone number | It is back |
| CU-18, CU-19, CU-20 | Nobody behind Faro; no price, time or commitment; no moment of approval | **Rejected**, see below |

### Minors
All fixed: AD-34, AD-38 to AD-44, MD-26, MD-36 to MD-39, CE-23 to CE-26, CU-22 to CU-30, EN-19 to EN-23.
The ones that took a new idea:
- **MD-26**, more than three flashes a second for someone who races. It outlived every earlier round, so it was thought through again from zero. Above a speed that no normal scroll reaches, one plain colour covers the window until they slow down. Measured in the pictures for ten gestures: never more than three.
- **AD-39** and the weakest screen, the window at dawn. The sea is now a wave model, the window arrives while it is dark, and the visitor's light has its own reflection on the water.
- **MD-37**, a new window size lost the visitor's place. The page now remembers the scene and how far into it they were.
- **AD-44**, standing still, scene 2 on a phone showed the new shop under the words about the old one. Both sites are now shown whole, one after the other.
- **CU-30**, nobody understood what the flash has to do with a website. The comparison is now made in full.

### Rejected, with the line of the brief
- **CU-17.** The client wrote: "studexconsulting@gmail.com for now".
- **CU-18 and CU-19.** The brief: "A blank means unknown: leave that element off the page and list it in `QUESTIONS.md`." They are the first questions there.
- **CU-20.** The brief describes the process as "the client answers an intake, AI drafts the site, a person reviews it, it launches". The owner's approval is not in it, and the page may not promise what Faro does not do. It is question 4.

### Found while fixing
Two open orders were not both visible on phones. The caption of scene 5 left before its card. `lamp.hold` had slipped behind a comment and did nothing. All fixed.
