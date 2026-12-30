# faro-art-director, stage D round 7 (all six scenes)

**Counts:** 1 blocker, 0 majors, 2 minors.
- **Blocker:** AD-46 is much smaller but not fixed. One hard trackpad flick on a common laptop window still turns the page almost black, just as it slows down for reading.
- **Weakest screen:** "A first draft." on the upright tablet, 768x1024, about 11400 to 11900 px.
- **Verdict:** VERDICT: FAIL

**No report file.** I did not write `/tmp/claude-0/s/385578251129/scratchpad/r7/art-director.md`, because my own instructions forbid report files. The full report is below, ready to save there.

Evidence is in `/tmp/claude-0/s/385578251129/scratchpad/r7/ad/`, called `$A` below. Positions are pixels from the top. "The sheet" is the white paper in scene 5. "The layer" is the dark layer the page lays over itself during fast scrolling.

## Earlier findings

| ID | Status | Evidence |
|---|---|---|
| AD-46 page goes dark when skimmed | **Not fixed, much smaller** | See Blockers |
| AD-54 patches and stripes beside the last lens | **Fixed** | Desktop, 1440x900 at double sharpness: smooth up to the glass, also with 12 times the contrast. `$A/lensq.png`, `$A/lensenh.png` |
| AD-56 finished site without its cheeses | **Fixed** | The cheeses rise with the green page. All pictures were loaded beforehand in 4 of 4 runs. `$A/gd.png` |
| AD-52 lens fades under the finished site | **Holds** | `$A/q2-14550.png`, `$A/jA.png` |
| AD-53 paper bag touches the top | **Holds** | 10 sizes. `$A/bagall.png` |
| AD-55 cut-off name prompt | **Holds** | Fits at 17 sizes |
| AD-50 ghost under the sheet | **Holds** | `$A/hA.png` |
| AD-49 red lines under wrong fields | **Holds** | `$A/fmA.png`, `$A/fmB.png` |
| AD-45 empty field after sending | **Holds** | Appears only when copying fails |
| AD-47, AD-48, AD-51, AD-27 counter | **Hold** | `$A/ctA.png`, `$A/ctB.png`. New detail: AD-57 |
| AD-43 short last lines | **One case left, minor** | See Minors |
| AD-40 join between scenes 5 and 6 | **Holds** | `$A/jA.png`, `$A/hB.png` |
| AD-36, AD-38 new shop on tablets and small phones | **Hold** | 18 sizes: button on one line, all prices whole. `$A/tabs.png` |
| AD-34, AD-28 sketches | **Hold** | All seven at 1440x900 and 390x844. `$A/skA.png`, `$A/skB.png` |
| AD-25, AD-41 phone held sideways | **Hold** | 568x232, 667x331, 844x390. `$A/lsa.png` |
| AD-02, AD-09, AD-17, AD-18, AD-20 opening layout | **Hold** | 29 sizes, the button is whole at all of them |
| AD-01, AD-03, AD-16 opening contrast | **Hold on the stills** | Nothing below the limit at 16 sizes. Live lens by eye |
| AD-22, AD-24 header contrast | **Hold** | Steps of 300 px (1440x900) and 230 px (390x844). Reduced motion by eye |
| AD-04 to AD-08, AD-11 to AD-15, AD-19, AD-21 lens | **Hold, by eye** | Live. `$A/lvs.png`, `$A/lms.png` |
| AD-23, AD-26, AD-29 to AD-33, AD-35, AD-37, AD-39, AD-42, AD-44 | **Hold, by eye** | `$A/pA.png`, `$A/pB.png`, `$A/hands.png`, `$A/rs1.png`, `$A/rs2.png` |
| AD-10 drag offered on stills | **Not retested** | Held in round 5 |

## Blockers

**AD-46, blocker (remainder): one hard flick on a laptop still blacks out the words**
- **Where:** the whole page on desktop, worst in low windows. Seen at 1366x650 from 1900 px (the new shop) and from 6500 px ("You answer.").
- **Evidence:** `$A/wflick.png` (one flick of 4000 px/s in each scene), `$A/fk3.png` (two flicks).

The input was real wheel events with simulated inertia. The contrast is for the daylight text, normally 12.2:1.

| Window and input | Lowest contrast | Time under 4.5:1 | Of which slower than 1 screen a second |
|---|---|---|---|
| 1366x650, one flick of 3000 px/s | 5.35 | 0 | 0 |
| 1366x650, one flick of 4000 px/s | **1.67** | 0.45 s | 0.2 s |
| 1366x650, one flick of 5000 px/s | **1.44** | 1.1 s | 0.2 s |
| 1366x650, two flicks (2000, 3000) | **2.69** | 0.5 s | 0.1 s |
| 1440x900, one flick of 4500 px/s | 5.22 | 0 | 0 |
| 1440x900, one flick of 6000 px/s | **1.44** | 0.65 s | 0.2 s |
| 1440x900, two flicks (3000, 4500) | **1.44** | 0.7 s | 0.2 s |
| 1920x1000, two flicks (3000, 4500) | **2.15** | 0.5 s | 0.2 s |

- **Wrong:**
  - The layer still comes too late. In the 4000 px/s flick the page is almost clear at full speed, and darkest (73%) at about 0.8 screens a second.
  - The beam has just finished the new cheese shop when that shop goes nearly black. In daylight the paper turns charcoal and back. No lens, beam or sky explains it.
- **Much better than round 6:**
  - A turning mouse wheel gave at most 7%.
  - Page Down three times (0.7 to 0.9 s apart) or four times 0.5 s apart keeps the text above 4.5:1 in normal motion.
  - With reduced motion, main text stays above 5.2:1. Small grey text dips to 4.1:1 for up to 0.5 s.
  - On the phone, one flick of 5000 px/s and two flicks (3000, 4500) keep the main text readable.
  - In these wheel and flick runs the page was never unreadable while it stood still.
  - One exception: Page Down four times 0.4 s apart, at 1440x900 in daylight, went to 2.33:1 for 0.5 s, mostly at low speed.
- **Why still a blocker:** the brief says "Text contrast must hold at every point, including mid-transition." I accepted dimming in a real race in round 5. One flick is not a race.
- **Fixed:**
  - One flick at any speed, or two in a row, never goes past the readable step (38%). The dark step comes only after about 1.5 s of continuous racing.
  - Below about 1 screen a second the layer is only going away, never at its darkest.
  - The limit of three flashes a second must still hold. Test it on single flicks first, because they pass each scene only once.

## Majors

None.

## Minors

**AD-57, minor (new to me): on the phone, a second or third order pushes the stock out of view**
- **Where:** scene 4, 390x844, with the counter aligned under the header.
- **Evidence:** `$A/ctB.png`, frames ct5 and ct7. After the second order the last row of stock is cut off. After a third order with five cheeses only the heading and the first line of names are left.
- **Wrong:** seeing the stock drop is one of the three things this scene should show. The longer someone plays, the less they see of it.
- **Fixed:** the owner's side keeps its height. For example, older orders shrink to one line or leave the list, so all six bars stay visible.

**AD-43, minor (remainder): one word on its own line under the sketch**
- **Where:** scene 3 after "Sketch my homepage", 320x568.
- **Evidence:** `$A/bagall.png`, frame 320x568: "...starts with the intake / form."
- **Fixed:** balanced lines, as everywhere else.

## Weakest and strongest screen

**Weakest: "A first draft." on the upright tablet.** 768x1024 at about 11400 to 11900 px (`$A/jT.png`).
- The sheet is more than half empty, and the grey under the words is empty too. Nothing changes for about 500 px of scrolling.
- On desktop the owner's small answers stand above the draft, and that fills the sheet. The tablet has room for them but gets the phone version without them.
- It is clear and correct, so it is not a finding.
- **Direction for a redesign:** keep the three answers above the draft on tablets, or set the draft larger so it fills the sheet.

**Last round's weakest screen** (the ERP words on the phone) is better. The stock list stays above the words while they are read. `$A/pB.png`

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
- **"Could another agency use this unchanged?"** Only the plain text half of "A first draft." comes close.
- **Client changes:** I saw no mention of AI on the page or in its copy file, and the intake shows the agreed email address.

## Against the references

Side by side: `$A/ref.png`.
- **Opening:** holds up next to the AirPods page. Both have one round object, cropped large, with the words low on the left. Faro has more depth and its own colour.
- **Sketches:** bolder and easier to read than the work shown on the FWA page.
- **Scene 5 on desktop:** as calm as Anthropic's pages, with fewer things on the screen.
- **Last scene:** the cut-out lens is now as clean as Apple's product pictures.
- **Lens realism:** dark sides, thin bright rims, a lamp that bends as the lens turns, and soft spectral edges. It reads as photographed at every live angle I saw.

Nothing in Faro would be mistaken for one of these sites.

## Limits

- This machine has no graphics chip. I say nothing about smoothness.
- The flicks are simulated inertia, not a real trackpad or phone. How often visitors reach 4000 px/s is my judgement, not a measurement.
- The contrast in AD-46 is calculated from the measured strength of the layer.
- I saw the live lens in the opening only, at 1440x900 and 390x844.
- I sent the form only as far as the message that opens an email. I did not see the state for a connected form.
- I read parts of the source and the builder's notes to plan tests and find causes. The findings rest on the running site. I changed nothing in the project folder.

VERDICT: FAIL
