# Motion audit, stage D round 7 (all six scenes, frozen build)

**Totals:** 1 blocker, 0 majors, 3 minors.
- **Blocker, new:** MD-52. The guard against flashing now throws a grey shadow over the page at each key press while people skim. With reduced motion it causes four to five flashes a second by itself. It includes what is left of MD-47, MD-49 and MD-50.
- **Minors:** MD-26 (came back in a few rides), MD-51 (one frame left, going up), MD-53 (new).
- **Fixed since round 6:** MD-37, and MD-50 as it was reported for normal motion.

**How it was measured**
- Build: `scratchpad/serve`, `index.html` md5 `46bf558e...`, the same at the start and the end. The project's `dist` holds an older build (`354eb90d...`), which I did not judge.
- Renderer: SwiftShader (software). Frame time: **not measured**.
- By default this machine shows the photographed lens. The live lens (`?lens=live`) was photographed standing still at each position. Its control was tested with the drawing switched off.
- I reused the recording scripts of the earlier motion audits, checked them, and added my own (`pulse.mjs`, `lum.mjs`, `trade.mjs`, `trf.mjs`, `up51.mjs`, `veilctr.mjs`).
- Wheel, keys and touch are real browser input. "Trackpad" is real wheel input in small steps that die out, a model of a flick. "Steady skim" is a script moving the page.
- Flashes: averages over 148 x 148 px areas, a change of 0.10 in relative luminance, any one second.
- "Shadow" is the measured opacity of the black layer the page lays over itself (`.lid`). 0 is a clear page, 1 is black.
- Only Chromium was available. Safari, Firefox and a real phone are not tested.

All files named below are in `/tmp/claude-0/s/385578251129/scratchpad/r7/md/`. File names in the strips read `number_milliseconds_scroll position`.

## Findings

### MD-52, Blocker (new): the guard against flashing makes the page flash

**Evidence:** `S_k1.jpg` (reduced motion, three key presses), `S_v2.jpg` (rows 1 and 2 Page Down, row 3 a trackpad flick), `S_lm.jpg` (rows 3 and 4, arriving at the form). Frames in `k1/`, `k2/`, `k3/`, `r1/`, `r5/`, `r6/`.

**1. Ordinary skimming, 1440x900.** The whole window under the header turns grey and clears again, once per key press.

| Mode | Input, from the counter or scene 5 | Shadow | Times it falls |
|---|---|---|---|
| Reduced motion | Page Down 4 times, 0.9 s apart | 0.38 | 3 of 3 later presses, 3 of 3 rides |
| Reduced motion | Page Down twice, 0.9 s apart | 0.37 | once, 3 of 3 rides |
| Normal | Space bar 6 times, 0.7 s apart | 0.19 | 5 |
| Normal | Page Down 4 times, 0.5 s apart | 0.24 to 0.33 | 3 |
| Normal | Page Down 5 times, 0.4 s apart | 0.65 | once, for about 1 s |
| Normal | One trackpad flick of 1,800 px | 0.30 | once |

- In reduced motion the grey page beside the sheet goes from a luminance of 0.69 to 0.26 and back with every press (`k1/`). In normal motion with the space bar the paper goes from 0.69 to 0.45 and back, four times in 3 seconds (`k2/`).
- 1920x950 and 1366x768 do the same: 0.19 at every press, 0.24 to 0.30 with a flick.
- On a phone with reduced motion, three swipes of 400 px gave 0.38 in 3 of 3 rides at 0.6 s apart, and 0.37 to 0.38 in 2 of 3 rides at 0.9 s apart (500 px).

**2. It adds flashes where there were none too many.** Reduced motion, 1440x900, Page Down every 0.5 s from the top:

| | Most flashes in a second | Areas over three (of 735) |
|---|---|---|
| With the shadow, 4 rides | 4, 5, 4, 4 | 39, 111, 190, 179 |
| The same ride with the shadow hidden, 3 rides | 3, 3, 3 | 0 |

- The limit is three (WCAG 2.3.1). The part built to keep it is what breaks it, at 1.75 screens a second, for the visitors who asked for calm.
- In the pale half it is not needed at all. With it hidden, Page Down every 0.2 and 0.33 s and Page Up every 0.2 s stay at 2 flashes, in both modes (`n1/` to `n4/`).

**3. Contrast.** Much better than round 6, but it does not hold. At a shadow of 0.38, calculated from the page's own colours: "optional" in the form 3.7, "Place the order" 4.0, the red pen 4.1. With reduced motion this lasts until about 0.2 s after the page has stopped.

**4. Steady skim with reduced motion, 390x844:** at 2,000 px/s (2.4 screens/s) the shadow is above 0.5 for 4.8 of 5.4 s. This is the rest of MD-47.

- **What is wrong:** nothing on the page explains the grey. No lamp, beam or sky changes, and the header strip stays bright while everything below it goes dark, so it is plainly a layer. At the end it falls over the calm daylight just as the visitor reaches the form (`S_lm.jpg`, 992 to 1392 ms). It looks like a rendering fault.
- **Why a blocker:** it breaks two lines of the brief. Section 2: "Every highlight, shadow and colour shift must be explained by the lens, the beam or the sky." Section 5: "Text contrast must hold at every point, including mid-transition." And it causes more than three flashes a second. Anyone who finds the contrast loss too small for that must still call it a major: a studio would not ship a page that blinks grey at each press of the space bar.
- **Fixed looks like:** no shadow at all from the counter to the form. Elsewhere none below about 2 screens a second, in both modes. When it is needed, it falls once and stays down until the race is over, never once per key press. At most 3 flashes in the rides above, and never more than with the shadow hidden.

### MD-26, Minor (came back in a few rides): four flashes in a second are still possible
- **Fixed:** every key rate of round 6. Page Up every 0.2, 0.25 and 0.33 s: 2. Page Down every 0.2, 0.26 and 0.33 s: 2 at most. Space every 0.2 s: 3.
- **Left:**
  - 1440x900, normal motion, Page Up every 0.5 s from the end: 4 flashes in 1 of 4 rides, in 70 of 735 areas (`pu7/`). The shadow pulses with every press in that ride too.
  - 390x844, random hard swipes: 4 in 2 of 10 rides, in 1 and 32 of 133 areas (`rd/phone-swipes-31-3`, `-5`).
  - 28 other random rides on desktop and tablet: 3 at most.
- **Fixed looks like:** at most 3 in these rides.

### MD-51, Minor (not fixed going up): loose letters blink over the sheet for one frame
- **Fixed:** going down, no letters over letters any more (`S_w1.jpg`).
- **Left:** 1440x900, going up, y=12100, when the answers grow. For one frame a large "th" stands on "tuesday to saturday" and a large "cc" alone in the empty lower half. `S_u51.jpg`, `S_w2.jpg` (first picture), and the frames `u51-1/0014_395_y12100.jpg` and `u51-3/0014_396_y12100.jpg`. The same frame came back in separate recordings.
- **Fixed looks like:** the second half of an answer is fully hidden before it jumps to its new place.

### MD-53, Minor (new): from the second sketch on, the beam crosses and changes nothing
- **Where:** scene 3, 1440x900 and 390x844, after a first sketch.
- **Evidence:** `S_skd.jpg` (rows 3 and 4), `S_skd3.jpg`, `S_tr.jpg`, output of `trf.mjs`.
- **What is wrong:** picking another trade now replaces the sketch at once, in one hard cut, before the button is pressed. At the top of the scene that happens below the window (field at 994 of 900 px), so nobody sees it. Pressing "Sketch my homepage" then brings the visitor to a finished sketch, and the beam slides over it without effect. The brief says "The beam then sweeps out a homepage sketch". The first sketch does this very well.
- **Fixed looks like:** the beam draws each new sketch over the old one, as it did in round 6, or no beam when nothing changes.

## Earlier findings

### Round 6

| ID | Status | Evidence |
|---|---|---|
| MD-37 | **Fixed** | All 16 turns of phone and tablet in scene 5 keep the step, also step 4. Seven changes of height at the form: 0 or 1 px, the field in use 400 to 399 px, the sketch 82 to 81. While the bottom edge is dragged the form still slides up to 570 px away and returns at rest |
| MD-50 | **Fixed as reported, the rest is in MD-52** | Two turns of the wheel at 1366x650: 0.08 (was 0.53 to 0.66). Page Down twice: 0.04 to 0.19 (was 0.48 to 0.63). Phone swipes: 0.07 at most |
| MD-51 | **Not fixed, minor** | See above |

### Round 5

| ID | Status | Evidence |
|---|---|---|
| MD-26 | **Not fixed, minor** | See above |
| MD-47 | **Fixed in normal motion, not with reduced motion** | Normal, 2,500 px/s: never above 0.5. The rest is in MD-52 |
| MD-48 | **Fixed** | No header in the colours of the other scene in the recorded links with Back and Forward |
| MD-49 | **Not fixed, now part of MD-52** | Touch, wheel and fast keys: 3 at most. Page Down every 0.5 s: 4 to 5. Every 0.9 s: 4 in 1 of 2 rides, 9 of 735 areas (`cm9/`) |

### Rounds 1 to 4

| ID | Status | Evidence |
|---|---|---|
| MD-24 | Fixed | As accepted in round 5: a grab within 0.6 s of Home does nothing, at 0.8 s it turns 21.5 degrees. After the wheel it works at once |
| MD-28 | Fixed | 6 sketches, fast line and 0.4 Mbit: the new sketch stays hidden until the beam has its first angle. `S_skd.jpg`, `S_skp.jpg` |
| MD-29 | Fixed | 6 links with Back and Forward: 1 flash at most, back within 27 px |
| MD-30, MD-31 | Fixed | 658 positions, normal motion on desktop and phone, reduced motion on phone: lowest contrast behind the header links 11.32 |
| MD-32 | Fixed | The frame touches neither the text above nor the rhythm below. `ty-phone-focus.png` |
| MD-33, MD-34, MD-35 | Fixed | `S_sd1.jpg`, `S_roE.jpg`, `S_cnp.jpg` |
| MD-36 | Fixed | On the phone the draft and the answers do not overlap. `S_roE.jpg` |
| MD-38 | Fixed | The header link is gone at the form, desktop and phone |
| MD-39 | Fixed | The new rhythm starts when typing rests, the lamp cools through orange. `S_ty.jpg` |
| MD-40, MD-41 | Fixed as reported | No near-black cover by day and none for normal phone swipes. The grey shadow is MD-52 |
| MD-42 | Fixed | No cyan in `S_cnp.jpg` |
| MD-43 | Fixed | The lamp goes out in view: `S_lmp.jpg` (phone, 600 and 900 px/s), `S_lm.jpg` (desktop) |
| MD-44 | Fixed | Five rides with real swipes, wheel and keys: the live lamp is dark for 0 ms while its panel faces the visitor. `S_lv.jpg`, `S_lvp.jpg` |
| MD-45 | Fixed | The lens enters only with the site leaving. `S_sd3.jpg`, `S_roD.jpg` |
| MD-46 | Fixed | Reload at the form after a sketch: 0 and 0 px on desktop, 41 and 41 on phone |

### Stage B

| ID | Status | Evidence |
|---|---|---|
| MD-01, MD-13, MD-17, MD-19 | Fixed | No errors while loading, a lost context goes to stills, waiting mid-page keeps the photograph |
| MD-02, MD-03, MD-04 | Fixed | 0.00 degrees after release, worst step 0.36, no turning after the scroll stops |
| MD-05, MD-07 | Fixed | `S_sd1.jpg`, `S_lv.jpg` |
| MD-06, MD-20, MD-23 | Fixed | 45 ms a frame: stills after 2.6 s. 120 ms: after 0.6 s. Steady 33 ms or one hiccup stays live |
| MD-08, MD-11 | Fixed | No grab cursor on stills. Live: offered up to y=640, gone at 700 |
| MD-09 | Not measured again | |
| MD-10, MD-16 | Fixed | Switching to reduced motion mid-visit goes to the stills and keeps the scene in 9 of 9 places. The dip in brightness (MD-16) was not measured again |
| MD-12, MD-15, MD-27 | Fixed | Held key 13.0 degrees a second. Flick then scroll +47.3 / -0.0. Drag and wheel +31.5 / -0.0 and +0.0 / -34.4 |
| MD-14, MD-21, MD-22 | Fixed | No kick on slanted scroll, browser keys left alone, a pinch zooms |
| MD-18, MD-25 | Fixed | Most turning in one second 25.5 to 25.7 degrees, 18.7 at 2560x1440 |

## Notes, not counted
- On a 0.4 Mbit line the first sketch still changes its typeface while the beam is crossing (`S_skp.jpg`, 3080 to 3463 ms).
- On the phone, ordering the last of a cheese still makes the green bar higher, and the owner's side moves down until the order is placed (`S_cnp.jpg`, 5449 ms).
- On the phone the button under the name field moves up 25 px once, when the first name is recognised.
- Switching reduced motion on within about 0.7 s of a jump lost the place in some tries. After a normal pause it does not happen.

## Checked and good
- **Strips, forwards and back:** desktop every 180 px (92 positions each way), phone every 165 px (80), phone on its side every 200 px (46). Continuous, apart from the shadow. The other differences between down and up are the lamp's own rhythm and short changes still finishing.
- **Normal pace, recorded live:** scenes 3 to 6 on desktop and scenes 5 and 6 on phone, both ways. `S_roC.jpg`, `S_roD.jpg`, `S_roDb.jpg`, `S_roE.jpg`
- **The live opening:** the glass turns and the light arrives because of it, the same down and up.
- **Dead scroll:** no long stretch without change in the strips.
- **Cause and effect in scene 5:** on five desktop sizes, for steps 2 to 4 the heading stands at 77 to 83 percent of the window when the sheet changes.
- **The beam over the old site:** one clean edge, the same going back.
- **Sketching under pressure:** three quick presses, scrolling away, resizing or leaving halfway, three trades in quick succession, double click, Back: always one clean sheet.
- **Counter:** order, ready, sold out, restock and two quick orders: slip, list, stock and total agree on both sizes. `S_cnd.jpg`, `S_cnp.jpg`
- **Form:** the first wrong field gets the focus, and changing "What do you need?" does not move the page.
- **Resizing mid-animation:** window edge dragged during the beam, a slip, a sketch and a link: ends in the right scene, no sideways overflow.
- **Reduced motion, standing still:** nothing moves by itself in any scene, links change at once.
- **Script errors:** none. The only failed request was the email link itself, which a test browser cannot open.

VERDICT: FAIL
