# Audit round 1 (stage D)

Audited: commit 49b3537, production build. Five auditors with fresh context, in parallel. Their full reports are next to this file. The evidence they name was in a temporary folder and is not kept; the `*.jpg` files here are the screenshots of the audited build.

During this round the client changed two things: the intake goes to an email address for now, and the page no longer mentions AI. So quotes in these reports can show copy that is gone.

```
ROUND 1 | commit 49b3537
art-director     FAIL  blockers 4  majors 4
motion-director  FAIL  blockers 3  majors 2
copy-editor      FAIL  blockers 0  majors 6
engineer         FAIL  blockers 3  majors 3
customer         FAIL  blockers 2  majors 4
Lighthouse mobile: 94-99 / 97 / 100   LCP 0.8-1.3 s   CLS 0.015   JS 60 KB   frame p95 not measured   SwiftShader
Changed this round: see below
Weakest screen now: scene 5 on a phone
```

## Findings, duplicates merged

### Blockers
| IDs | Finding | What was done |
|---|---|---|
| AD-22, EN-01, MD-31, CU-04 | The fixed name and link print over the page's own text | The header has the ground of the hour behind it: night, dawn, day, sky. Measured at 330 stops of the scroll on desktop and phone, with and without motion: never under 11:1 |
| AD-24, EN-02, MD-30 | With reduced motion the header is white on a pale sky | Same cause, same fix |
| AD-23, EN-03 | The example site loses its label when it goes live | "Example business" stands on the finished site too, at every size |
| AD-25 | Scenes 4 and 5 fall apart on a phone held sideways | Both have a layout of their own for short windows |
| MD-28 | The sketch is seen before the beam draws it | The sheet stays hidden until the beam is aimed. 0 early frames out of about 190, in 4 runs |
| MD-29 | The main button races through the whole page, up to 8 flashes a second | A link goes there in one change of light. Two scroll positions are ever shown: where you were and where you go |
| CU-01 | The intake cannot be sent | It opens as an email with the answers filled in, until there is an endpoint |
| CU-02 | Nobody can see who is behind Faro | **Rejected**, see below |

### Majors
| IDs | Finding | What was done |
|---|---|---|
| AD-26, EN-06, MD-32, CU-12, CE-19 | The focus box cuts through the field's label | 4 to 7 px between box and label at four sizes |
| AD-27 | Order rows cut off | Every cheese in an order is shown |
| AD-28 | The hair sketch erases parts of the name | A sturdier cut of the letter, higher up, and calmer hair |
| AD-29, CU-06 | On a phone the explanation of the process is cut off | Card and caption change together, 20 of 20 resting places show a whole caption |
| CU-05, AD-30, MD-33 | Long stretches with nothing in them | Both nights are shorter |
| CU-03 | No price and no delivery time | **Rejected**, see below |
| CE-01 to CE-06 | Unclear offer, "intake" unexplained, a missing sentence on phones, a confirmation that repeats itself, a wrong promise to tool buyers, a speed claim | Rewritten; the form asks a tool buyer about a tool |
| EN-04 | Text that does not grow with zoom, too small on small phones | Minimum sizes in scenes 2, 4 and 5; at 200% and 400% zoom nothing sticks out |
| EN-05 | The shop sketch misses the contrast minimum | A darker red, 4.84:1 |

### Minors
Fixed: AD-31, AD-32, AD-33, AD-34, AD-35, MD-34, MD-35, CE-07 to CE-18, EN-07 to EN-17, CU-07 to CU-11 and CU-13 to CU-16.
Not fixed: MD-26, more than three flashes a second for someone who races down the whole opening and back up within a second. The page only follows their own hand, and stopping it would make the light lag behind the scroll. It is question 9 in `QUESTIONS.md`.

### Rejected, with the line of the brief
CU-02 and CU-03 ask who is behind Faro, and for a price and a delivery time. The brief leaves those blank and says: "A blank means unknown: leave that element off the page and list it in `QUESTIONS.md`." They are the first three questions there.

### Found while fixing
The label above the name field fell to 11 px on a phone held sideways. A cheese covered the shop's button on phones 664 px high. Text ran outside the window at 400% zoom. What a visitor typed before the script arrived was not counted. All fixed.
