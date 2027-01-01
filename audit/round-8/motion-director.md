# Motion audit, stage D round 8 (all six scenes, frozen build)

**Totals:** 1 blocker, 0 majors, 1 minor.
- **Blocker, not fixed:** MD-52. At a normal skim the shadow is gone. But two or three firm trackpad flicks through the daylight half still turn the page almost black, and it stays black after the page has stopped at the form.
- **Minor, not fixed:** MD-26.
- **Fixed since round 7:** MD-51, MD-53, and MD-52 for every ordinary key and wheel ride reported last time.
- **New findings:** none. MD-54 was not used.

**How it was measured**
- Build: `scratchpad/serve`, `index.html` md5 `c05019c9...`, the same at the end. I did not judge the project folder or its `dist`.
- Renderer: SwiftShader (software). Frame time: **not measured**.
- By default this machine shows the photographed lens. The live lens (`?lens=live`) was photographed standing still at each position. Its control was tested with the drawing switched off.
- I reused the recording scripts of the earlier motion audits, adapted them to the new shadow (it now has a night and a day part), and added my own (`dayk.mjs`, `race.mjs`, `stripw.mjs`).
- Wheel, keys and touch are real browser input. A "flick" is real wheel input in small steps that die out (time constant 325 ms). That is my model of a trackpad, not a recording of one. A flick "of 2,500 px" is cut short when the next one starts.
- Flashes: averages over 148 x 148 px areas, a change of 0.10 in relative luminance, any one second.
- "Shadow" is the strength of the black layer the page lays over itself. 0 is a clear page, 1 is black.
- Only Chromium was available. Safari, Firefox, a real trackpad and a real phone are not tested.

All files named below are in `/tmp/claude-0/s/385578251129/scratchpad/r8/md/`. File names in the strips read `number_milliseconds_scroll position`.

## Findings

### MD-52, Blocker (not fixed by day): flick through the daylight half and the page goes black

**Evidence:** `S_rb1.jpg` (three flicks down to the form), `S_rc1.jpg` (rows 1 and 2 reduced motion, rows 3 and 4 going up), `S_ra1.jpg` (1440x900), `S_pw1.jpg` (Page Down every 0.2 s).

**1. Where and when.** Each ride was done twice, with the same result both times unless noted.

| Window, mode | Start | Input | Most screens in 1 s | Shadow by day | Time at 0.3 or more |
|---|---|---|---|---|---|
| 1440x790, normal | y 8800 | 2 flicks of 2,500 px, 0.5 s apart | 4.9 | 0.85 | 0.9 to 1.0 s |
| 1440x790, normal | y 8800 | 3 flicks of 2,500 px, 0.5 s apart | 4.7 | 0.85 | 0.9 to 1.0 s |
| 1440x790, normal | y 8800 | 4 flicks of 1,700 px, 0.5 s apart | 3.4 | 0.85 | 1.3 s |
| 1440x900, normal | y 9000 | 5 flicks of 2,000 px, 0.5 s apart | 3.6 | 0.85 | 1.4 to 1.6 s |
| 1440x790, reduced motion | y 5500 | 3 flicks of 1,500 px, 0.6 s apart | 2.9 | 0.85 | 1.2 s |
| 1440x790, normal | y 13800, up | 3 flicks of 2,500 px, 0.5 s apart | 4.9 | 0.85 | 1.1 to 1.5 s |
| 390x844, normal | y 7500 | 8 swipes of 600 px, 0.35 s apart | 3.5 | 0.85 in 1 of 2 rides | 1.9 s |

1440x790 is roughly a browser window on a 1440x900 laptop.

**2. It is still there when the page stands still.** In `rb1/` the page stops at the form at 1,310 ms. At 1,344 ms the form's text has a contrast of 1.3, and at 1,627 ms it is 2.3. It passes 4.5 only at about 1,660 ms, a third of a second after the stop. In the other rides that end at the form the shadow was at 0.3 or more for 0.3 to 0.4 s after the stop. With reduced motion the form is still dark while the page is only gliding, about 210 px in 250 ms (`S_rc1.jpg`, 1712 to 1962 ms).

**3. By day I found nothing it protects against.** The same rides with the shadow hidden stay within three flashes:

| Ride | With shadow | Shadow hidden |
|---|---|---|
| 1440x900, 5 flicks down (2 rides each) | 2, 2 | 2, 2 |
| 1440x790, 3 flicks down | 1 | 1 |
| 1440x790, reduced motion, 3 flicks down | 1 | 2 |
| 1440x790, 3 flicks up | 2 | 3 |

- **What is wrong:** the calm morning turns black just as the visitor arrives at the form, the one place the page wants them. No lamp, beam or sky changes. The header strip stays bright above it, so it reads as a layer or a fault.
- **Why a blocker:** it breaks two lines of the brief. Section 2: "Every highlight, shadow and colour shift must be explained by the lens, the beam or the sky." Section 5: "Text contrast must hold at every point, including mid-transition." It also works against scene 6, "Calm, bright and almost empty".
- **In its favour:** it now takes real speed, about 3 screens a second. Nobody reads while the page moves that fast. Someone who weighs only that could call it a major. The third of a second after the stop is what decides it for me.
- **Fixed looks like:** no shadow at all from the counter to the form, at any speed, in both modes, up and down. In the rides above this costs no flash over the limit. One random race by day on a tablet, swiping up and back, did give four flashes (see MD-26), but the shadow did not fall in that ride either.

**What is fixed in MD-52:**
- Page Down every 0.9 and 0.5 s, and the space bar every 0.7 s, in both modes where I tested them: 0.00 to 0.05 (was 0.19 to 0.38 at every press).
- Reduced motion, Page Down every 0.5 s from the top: 3 flashes in 3 of 3 rides, and 3 with the shadow hidden (was 4 to 5).
- The night part now darkens once, to 0.36, words stay readable, and it does not blink per key press.
- Steady skims on a phone never pass 0.5, at 1,500 and 2,000 px/s with reduced motion and up to 2,500 px/s without.

**Left in the night part, not counted:** at 1366x650, six wheel steps of 240 px bring the night shadow to 0.36 once, and it stays 0.35 s after the stop. Words remain readable.

### MD-26, Minor (not fixed): four flashes in a second are still possible

- **Fixed:** Page Up every 0.5 s, 4 rides: 2 or 3 at most (was 4 in 1 of 4). Page Up every 0.2 and 0.33 s: 3 at most. Page Down every 0.2, 0.33 and 0.5 s and space every 0.25 s: 3 at most.
- **Left:**

| Ride | Result | Areas over three |
|---|---|---|
| 38 random hard races on desktop, tablet and phone | 4 flashes in 5 | 3 and 6 of 735, 9 of 133, 5 and 9 of 408 |
| 390x844, reduced motion, 9 swipes of 500 px (`cm1/`) | 4 | 2 of 133 |
| 1440x900, reduced motion, wheel at 20 notches a second (`cm6/`) | 4 | 1 of 735 |

- **Why minor:** one flash too many, in small areas. Four of the five random races turn round halfway, at a speed at which nobody reads.
- **Fixed looks like:** at most 3 in these rides. The daylight one (`rd/tab-swipes-33-1`, 5 of 408 areas) had no shadow, so a shadow by day is not the answer.

## Earlier findings

### Round 7

| ID | Status | Evidence |
|---|---|---|
| MD-52 | **Not fixed, blocker** | See above |
| MD-26 | **Not fixed, minor** | See above |
| MD-51 | **Fixed** | Three recordings going up through y=12100, every frame looked at: no loose letters. `S_u51c.jpg` |
| MD-53 | **Fixed** | A sketch that already changed with the trade gets no beam any more. Where the new sketch is not there yet (slow line), the beam draws it over the old one. `S_skd.jpg`, `S_skp.jpg` |

### Rounds 1 to 6

| ID | Status | Evidence |
|---|---|---|
| MD-24 | Fixed | As accepted in round 5: a grab within 0.6 s of Home does nothing, at 0.8 s it turns 21.5 degrees. After the wheel it works at once |
| MD-28 | Fixed | 6 sketches, fast line and 0.4 Mbit: the new sketch stays hidden until the beam has its first angle |
| MD-29 | Fixed | 6 links with Back and Forward: 1 flash at most, back within 27 px. `S_ld.jpg` |
| MD-30, MD-31 | Fixed | 662 positions: lowest contrast behind the header links 11.32 |
| MD-32 | Fixed | The frame touches neither the text above nor the rhythm below. `S_ty.jpg` |
| MD-33, MD-34, MD-35 | No sign of them | `S_sdf1.jpg`, `S_sp.jpg`, `S_orp.jpg`. No separate test this round |
| MD-36 | Fixed | On phone and tablet the draft and the answers do not overlap. `S_sp.jpg`, `S_roT.jpg` |
| MD-37 | Fixed | All 16 turns of phone and tablet in scene 5 keep the step. Changes of height keep the form within 1 px, and the field in use at 400 px |
| MD-38 | Fixed | The header link is gone at the form, desktop and phone |
| MD-39 | Fixed | The new rhythm starts when typing rests. `S_ty.jpg` |
| MD-40, MD-41, MD-47, MD-49, MD-50 | Fixed as reported | No cover at a normal skim. What is left by day is MD-52 |
| MD-42 | Fixed | No cyan in `S_orp.jpg` |
| MD-43 | Fixed | The lamp goes out in view. `S_lm.jpg`, `S_lp.jpg` |
| MD-44 | Fixed | Five rides with swipes, wheel and keys: the panel is darkened for 0 ms while it faces the visitor |
| MD-45 | Fixed | The lens enters only as the site leaves. `S_roD.jpg` |
| MD-46 | Fixed | Reload at the form after a sketch: 0 and 0 px on desktop, 40 and 40 on phone |
| MD-48 | Fixed | No header in the wrong colours in the recorded links |

### Stage B

| ID | Status | Evidence |
|---|---|---|
| MD-01, MD-13, MD-17, MD-19 | Fixed | No errors while loading, a lost context goes to stills, waiting mid-page keeps the photograph |
| MD-02, MD-03, MD-04 | Fixed | 0.00 degrees after release, worst step 0.36, no turning after the scroll stops |
| MD-05, MD-07 | Fixed | `S_roA.jpg`, `S_lv.jpg` |
| MD-06, MD-20, MD-23 | Fixed | 45 ms a frame: stills after 2.3 s. 120 ms: after 0.6 s. Steady 33 ms or one hiccup stays live |
| MD-08, MD-11 | Fixed | No grab cursor on stills. Live: offered up to y=640, gone at 700 |
| MD-09 | Not measured again | |
| MD-10 | Fixed | Switching to reduced motion mid-visit keeps the scene in the places I tried |
| MD-16 | Not measured again | |
| MD-12, MD-15, MD-27 | Fixed | Held key 13.0 degrees a second. Flick then scroll +47.3 / -0.0. Drag and wheel +31.6 / -0.0 and +0.0 / -34.4 |
| MD-14, MD-21, MD-22 | Fixed | No kick on slanted scroll, browser keys left alone, a pinch zooms |
| MD-18, MD-25 | Fixed | Most turning in one second 25.5 to 25.7 degrees, 18.7 at 2560x1440 |

## Notes, not counted
- On a 0.4 Mbit line the first sketch still changes its typeface while the beam is crossing (`S_skp.jpg`, 3309 to 3526 ms).
- On the phone, ordering the last of a cheese still makes the green bar higher, and the owner's side moves down until the order is placed (`S_orp.jpg`, 5317 ms).
- While the bottom edge of the window is dragged, the form slides up to 571 px away and returns at rest.

## Checked and good
- **Strips, forwards and back:** desktop (87 positions each way), phone (80), tablet (40), phone on its side (46). My quick jumps set off the shadow in some of them, so I took the affected parts again more slowly. Those are continuous. What still differs between down and up is the lamp's own rhythm and short changes still finishing.
- **Normal pace, recorded live both ways:** scenes 1, 2 (the start) and 3 to 6 on desktop, scene 5 and the start of 6 on phone and tablet. `S_roA.jpg`, `S_roC.jpg`, `S_roD.jpg`, `S_roT.jpg`
- **The live opening:** the glass turns and the light arrives because of it, the same down and up. `S_lv.jpg`, `S_lvp.jpg`
- **Dead scroll:** no long stretch without change.
- **Cause and effect in scene 5:** on five desktop sizes the heading stands at 76 to 84 percent of the window when the sheet changes for steps 2 to 4. The new tablet layout reads in order.
- **The beam over the old site:** one clean edge, the same going back.
- **Sketching under pressure:** three quick presses, scrolling away, resizing or leaving halfway, three trades in quick succession, double click, Back: always one clean sheet.
- **Counter:** order, ready, sold out, restock and two quick orders: slip, list, stock and total agree on both sizes. On the phone the stock stays in view. `S_ord.jpg`, `S_orp.jpg`
- **Form:** the first wrong field gets the focus, and changing "What do you need?" does not move the page.
- **Resizing mid-animation:** window edge dragged during the beam, a slip, a sketch and a link: ends in the right scene, no sideways overflow.
- **Reduced motion, standing still:** nothing moves by itself in any scene.
- **Script errors:** none. The only failed request was the email link itself, which a test browser cannot open.

VERDICT: FAIL
