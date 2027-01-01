# faro-art-director, stage D round 8 (all six scenes)

**Counts:** 1 blocker, 0 majors, 3 minors.
- **Blocker:** AD-46 is smaller again but not fixed. One hard flick on a low laptop window still sometimes blacks out the page, just as it slows down for reading.
- **Weakest screen:** "A first draft." on the phone, 390x844 at about 9600 to 10100 px.
- **Verdict:** VERDICT: FAIL

**No report file.** I did not write `/tmp/claude-0/s/385578251129/scratchpad/r8/art-director.md`, because my own instructions forbid report files. The full report is below, ready to save there.

Evidence is in `/tmp/claude-0/s/385578251129/scratchpad/r8/ad/`, called `$A` below. Positions are pixels from the top. "The layer" is the dark layer the page lays over itself during fast scrolling. "The sheet" is the white paper in scene 5.

## Earlier findings

| ID | Status | Evidence |
|---|---|---|
| AD-46 page goes dark when skimmed | **Not fixed, smaller again** | See Blockers |
| AD-57 orders push the stock out of view on the phone | **Fixed** | All six bars stay in view through three orders, the last with six cheeses, at 390x844. `$A/x-ct1.png` |
| AD-43 short last lines | **Partly fixed, minor** | The 320x568 case is fixed (`$A/x-bag.png`). A new one is under Minors |
| AD-56 finished site without its cheeses | **Holds** | Pictures loaded beforehand and rising with the page. `$A/x-gd.png` |
| AD-54, AD-52 patches beside and fading of the last lens | **Hold** | Smooth and solid at double sharpness. `$A/q2-14550.png` |
| AD-53 paper bag touches the top | **Holds** | 10 sizes. `$A/x-bag.png` |
| AD-55 cut-off name prompt | **Holds** | Whole at 568x232, 667x331 and 844x390. `$A/x-ls.png` |
| AD-50 ghost under the sheet, AD-40 join between scenes 5 and 6 | **Hold** | `$A/x-d.png`, `$A/x-m.png` |
| AD-49 red lines under wrong fields | **Holds** | All three are red, at 390 and 1440 wide. `$A/x-f39.png`, `$A/x-f14.png` |
| AD-45 empty field after sending | **Holds** | Same pictures. I did not retest a failed copy |
| AD-47, AD-48, AD-51, AD-27 counter | **Hold, by eye** | `$A/x-ct1.png`, `$A/x-ct2.png`. AD-51 (sold-out state) not retested. New detail: AD-58 |
| AD-36, AD-37, AD-38 new shop | **Hold** | 18 upright and 11 desktop sizes: button on one line, all prices whole, no cheese in front of a letter. `$A/x-tab.png`, `$A/x-cw.png` |
| AD-34, AD-28 sketches | **Hold** | All seven at 1440x900 and 390x844. `$A/x-sk14.png`, `$A/x-sk39.png` |
| AD-25, AD-41 phone held sideways | **Hold** | 3 sizes. `$A/x-ls.png` |
| AD-02, AD-09, AD-17, AD-18, AD-20 opening layout | **Hold** | 29 sizes, the button is whole at all of them |
| AD-01, AD-03, AD-16, AD-22, AD-24 contrast in opening and header | **Hold, by eye** | Not measured again this round |
| AD-04 to AD-08, AD-11 to AD-15, AD-19, AD-21 lens | **Hold, by eye** | Live, 5 views. `$A/x-lens.png`, `$A/x-lensm.png` |
| AD-23, AD-26, AD-29 to AD-33, AD-35, AD-39, AD-42, AD-44 | **Hold, by eye** | `$A/x-d.png`, `$A/x-m.png`, `$A/x-rs.png` |
| AD-10 drag offered on stills | **Not retested** | Held in round 5 |

## Blockers

**AD-46, blocker (remainder): one hard flick can still black out the page while it slows down**
- **Where:** the whole page, worst in low windows. Seen at 1366x650 from the new shop into "Sailors know a lighthouse by its flash.", and from "You answer." to "Your turn."
- **Evidence:** `$A/x-dark.png`. Rows 1 and 2 are daylight, one flick of 5000 px/s. Row 3 is night, one flick of 4500 px/s.

The input was real wheel events with simulated inertia. "Black" means the layer reaches 85%. Daylight text then has 1.27:1 instead of 12.2:1.

| Window and input | Went black | Unreadable for | Of which slower than 1 screen a second |
|---|---|---|---|
| 1366x650 night, 4000 px/s | 0 of 7 | - | - |
| 1366x650 night, 4500 px/s | **5 of 7** | about 0.5 s | 0.3 to 0.4 s |
| 1366x650 night, 5000 px/s | **3 of 7** | 0.8 to 1.0 s | 0.3 to 0.4 s |
| 1366x650 day, 5000 px/s | **5 of 8** | about 0.5 s | 0.2 to 0.3 s |
| 1366x650 day, 6000 px/s | **3 of 3** | 0.8 to 0.9 s | 0.2 to 0.3 s |
| 1366x768 day, 6000 px/s | **1 of 2** | 0.5 s | 0.3 s |
| 1536x730 night, 6000 px/s | **1 of 1** | 0.9 s | 0.4 s |
| 1440x900 day, 6000 px/s | 0 of 2 | - | - |
| 1440x900 day, 7000 px/s | **1 of 1** | 0.55 s | 0.3 s |
| 390x844 day, 5000 px/s | 0 of 1 | - | - |
| 390x844 day, 7000 px/s | **1 of 1** | 0.7 s | 0.3 s |
| 1366x650 day, two flicks (3000, 4000) | **1 of 1** | 0.6 s | 0.2 s |

- **Wrong:**
  - The order is still backwards. In daylight the page is bright at full speed. It often turns black only at 1 to 3 screens a second, and stays black down to about 0.5.
  - The same flick goes black one time and not the next, so the rule that tells a flick from a race is not reliable. Probable cause: small irregularities in the scroll steps during the slowdown count as "still racing".
  - In daylight the header stays pale above a black page. That looks like a fault. No lens, beam or sky explains it.
- **Much better than round 7:**
  - 4000 px/s, last round's failing case, stays readable every time, by day and by night.
  - Page Down never made day text unreadable: 3 times 0.7 s apart, 4 times 0.5 or 0.4 s apart, or 6 times 0.3 s apart.
  - With reduced motion, Page Down brings up no layer at all.
  - Three turns of a mouse wheel in daylight stay clear.
- **Why still a blocker:** the brief says "Text contrast must hold at every point, including mid-transition." It also says every shadow must be explained by the lens, the beam or the sky. One flick is not a race.
- **Fixed:**
  - One flick at any speed, or two in a row, never passes the readable step (36%). Repeat each test at least 10 times, because the fault is irregular.
  - The dark step can never begin while the page is slowing down. Below about 1 screen a second the layer is only going away.
  - Simplest: no dark step by day, and none at all for flicks.

## Majors

None.

## Minors

**AD-43, minor (remainder): "of dark." starts a short last line**
- **Where:** scene 3, the line under "Sketch my homepage", before a name is typed. 768x1024, 820x1180, 1280x720, 1366x768, 1440x900, 1920x1080 and 2560x1440.
- **Evidence:** `$A/s1440-06750.jpg`. It reads "...two long, then three seconds / of dark. Stop the light". The last line is 30% of the width.
- **Fixed:** balanced lines, or "Stop the light" on its own line, as on the phone.

**AD-58, minor (new): two labels break in the counter at narrow sizes**
- **Where:** scene 4, 320x568 and 1024x768.
- **Evidence:** `$A/c8-320-3.png`: "250 g, / €8.20" and "250 g, / €5.60" take two lines while the other four prices take one. `$A/c8-1024-4.png`: every "Mark as ready" button breaks into two lines.
- **Fixed:** all six prices in one shape, and the button on one line.

**AD-59, minor (new, from the new tablet layout): the red correction almost runs off the page**
- **Where:** scene 5, "We check.", 768x1024 at about 12400 to 12900 px.
- **Evidence:** `$A/s768-12800.jpg`. "Tuesday to Saturday." ends about 14 px from the window edge, while the margin is 43 px. It also starts above "Open" instead of above the crossed-out "six days".
- **Wrong:** a note in the margin is fine, but this one looks as if it will be cut off, and it is not clear which words it replaces.
- **Fixed:** the note stays inside the margin and starts at the words it corrects, as on the phone and desktop.

## Weakest and strongest screen

**Weakest: "A first draft." on the phone.** 390x844 at about 9600 to 10100 px (`$A/s390-09900.jpg`).
- Five lines of plain text stand above a blank third of the sheet, with a second empty area under the caption. The answers have gone, so the visitor cannot see what the draft was made from.
- It is clear and correct, so it is not a finding. The layout could sit on another agency's site.
- **Direction for a redesign:** keep the three answers in one small line each above the draft, or set the draft larger so that it fills the sheet.

**Last round's weakest screen** (the same step on the upright tablet) is much better. The answers now stay above the draft and the sheet is full. `$A/x-t.png`

**Strongest:** the opening, live and still. After it the seven sketches and the corrected draft.

## Section 4 of the brief

No item on the list fails.
- **Looks:** the blues are sky and sea with a horizon. No particles, grids, glass cards or neon.
- **Layout:** no centred opening, card rows, logo strip, row of numbers or testimonials.
- **Details:** no label above every heading, highlighted words, emoji, icon sets, arrows in buttons or monospace.
- **Type:** none of the banned fonts seen. The example shop, the sketches and the red pen have their own type, with a reason.
- **Motion:** no entrance fades, hover lifts, custom cursor or counting numbers seen. The motion director judges this in full.
- **Copy:** the worn-out phrases appear only in the draft that Faro crosses out.
- **Sketches:** seven, with really different layouts, type and colour.
- **"Could another agency use this unchanged?"** Only the weakest screen comes close.
- **Client changes:** the word AI is nowhere in the page, and the intake shows the agreed email address.

## Against the references

Side by side: `$A/x-ref.png`.
- **Opening:** has the confidence of Apple's product pages, with one object cropped large. Faro has more depth and its own colour.
- **New shop and sketches:** bolder and easier to read than the work shown on the FWA page.
- **Scene 5 on desktop:** as calm as Anthropic's pages, with fewer things on the screen.
- **Last scene:** the cut-out lens is as clean as Apple's product pictures.
- **Lens realism:** dark sides, thin bright rims, a lamp that bends in the glass, and soft spectral edges. It reads as photographed in every live view I saw.

Nothing in Faro would be mistaken for one of these sites.

## Limits

- This machine has no graphics chip. I say nothing about smoothness.
- The flicks are simulated inertia, not a real trackpad or phone. How often visitors flick at 4500 px/s or more is my judgement, not a measurement.
- The contrast in AD-46 is calculated from the measured strength of the layer.
- I saw the live lens at the top of the page only, one angle each at 1440x900 and 390x844.
- I sent the form only as far as the message that opens an email. I did not see the state for a connected form.
- Some of my still pictures showed a thin black strip at the top during scrolling. It did not appear in 234 recorded frames, so I treat it as a screenshot fault and not as a finding.
- I read last round's code changes and the builder's notes to plan tests and find causes. The findings rest on the running site. I changed nothing in the project folder.

VERDICT: FAIL
