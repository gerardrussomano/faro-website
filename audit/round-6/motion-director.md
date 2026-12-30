# Motion audit, stage D round 6 (all six scenes, frozen build)

**Totals:** 1 blocker, 0 majors, 2 minors.
- **Blocker, new:** MD-50. The veil that now protects against flashing also comes down over ordinary skimming, and stays after the page has stopped. Words drop to a contrast of 2.2.
- **Minors:** MD-37 (one case left) and MD-51 (new).
- **Fixed since round 5:** MD-26, MD-48 and MD-49. MD-47 is not fixed. It has the same cause as MD-50, is wider than before, and is counted there.

**How it was measured**
- Build: `scratchpad/serve`, `index.html` md5 `354eb90d...`, the same at the start and the end, and the same as `dist`.
- Renderer: SwiftShader (software). Frame time: **not measured**.
- By default this machine shows the photographed lens. The live lens (`?lens=live`) was photographed standing still at each position, down and up, and its control was tested with the drawing switched off.
- Wheel, keys and touch are real browser input. "Trackpad" is real wheel input in small steps that die out, my own model of a flick. "Steady skim" is a script moving the page.
- Flashes: averages over 148 x 148 px areas, a change of 0.10 in relative luminance, any one second.
- "Veil" is the measured opacity of the layer the page lays over itself (`.lid`). 0 is a clear page, 1 is a blank one.
- Only Chromium was available. Safari, Firefox and a real phone are not tested.

All files named below are in `/tmp/claude-0/s/385578251129/scratchpad/r6/md/`. File names in the strips read `number_milliseconds_scroll position`.

## Findings

### MD-50, Blocker (new, includes MD-47): the page fades away while people skim, and is still faded when they stop

**Rule broken:** section 5, "Text contrast must hold at every point, including mid-transition." The fade is also a change of light that no lens, beam or sky explains (section 2).

**Evidence:** `S_ev1.jpg`, `S_pd2.jpg` (scene 5), `S_ev4.jpg` (the beam), `S_cm8.jpg`, `S_pu6.jpg` (whole page).

Ordinary input, normal motion, from the counter or scene 5:

| Window | Input | Strongest veil | Time above 0.4 |
|---|---|---|---|
| 1366x650 | Two turns of the wheel (6 notches each), 0.7 s apart | 0.53 and 0.66 | 0.4 and 0.7 s |
| 1366x650 | Wheel, 10 notches a second, 1.6 s | 0.49 | 1.0 s |
| 1366x650 | Wheel, 8 notches a second, 1.5 s | 0.36 | 0 |
| 1366x650 | Page Down twice, 0.9 s apart | 0.48 | 0.2 s |
| 1366x650 | One trackpad flick of 900 px | 0.28 | 0 |
| 1440x900 | Page Down twice, 0.7 s apart | 0.63 | 0.6 s |
| 1440x900 | Page Down twice, 0.9 s apart | 0.53 | 0.3 s |
| 1440x900 | Space bar three times, 0.7 s apart | 0.63 | 1.3 s |
| 1440x900 | Page Down four times, 0.5 s apart | 0.70 | 1.9 s |
| 1440x900 | One long trackpad flick, 1,800 px | 0.72 | 1.1 s |
| 1920x950 | Page Down twice, 0.9 s apart | 0.49 | 0.2 s |
| 768x1024 | Three swipes of 500 px, 0.5 s apart | 0.41 | 0.1 s |

Contrast **after the page has stopped**, measured in the frames:

| Ride | Lowest | Back above 4.5 |
|---|---|---|
| Two turns of the wheel, 1366x650, y=8900: "A first draft." and the text below it | 2.2 | 0.55 s after the page stopped |
| The same ride, answers on the sheet | 2.3 | 0.7 s |
| Page Down twice, 1440x900, y=12074: answers | 3.1 | 0.3 s |
| The same ride, small questions on the sheet | 2.6 | 0.65 s |

Skimming on, instead of stopping:

| Window | Input | Veil above 0.5 |
|---|---|---|
| 1440x900 | Page Up every 0.33 s, from the end | 6.9 s, practically the whole page (`S_pu6.jpg`) |
| 1440x900 | Wheel, 20 notches a second (2.2 screens/s) | 3.0 s |
| 1440x900 | Steady trackpad (1.5 screens/s) | 1.2 s |
| 1440x900, reduced motion | Page Down every 0.5 s | 6.9 s, from scene 2 to the form (`S_cm8.jpg`) |
| 390x844, reduced motion | Steady skim, 1,500 px/s (1.8 screens/s) | 7.2 of 7.2 s. In round 5 this speed was never covered |
| 390x844, normal motion | Steady skim, 2,500 px/s | 4.9 s. In round 5 this was 1.9 s |

- **What is wrong:**
  - The veil measures the distance of the *whole last second*. So it is strongest at the moment the visitor arrives and starts to read, and then takes 1 to 2 seconds to clear. A visitor who presses Page Down sees the new screen washed out and slowly developing.
  - In scenes 4 to 6 the page goes pale and the words go with it, like a page that has not loaded. In scene 2 it dims the beam, the best moment of the site, just as it crosses.
  - Between scene 3 and 4 the veil changes from black to pale while it is down. The counter then stands in a muddy grey (`S_cm8.jpg`, y=3927 to 4028).
  - Visitors with reduced motion get it soonest: from 0.9 screens in a second.
- **What is fine:** one key press, one turn of the wheel, a wheel at up to 10 notches a second on 1440x900, and normal phone swipes (veil 0.16 at most). With reduced motion on the phone, three swipes 0.6 s apart gave 0.54 in one run and 0.11 in another, and three swipes 0.9 s apart gave 0.57.
- **Why a blocker and not a major:** it breaks a line of the brief, with everyday input on common laptops. Anyone who reads that line as not covering skimming would still have to call it a major: visitors who have seen many agency sites skim exactly like this.
- **The conflict behind it:** the veil does its job, see MD-26 and MD-49. But it buys safety for races of three to seven screens a second by fading the page at one and a half.
- **Fixed looks like:** words never below 4.5 at up to about 2 screens a second, with wheel, keys, trackpad and touch, in both modes. As soon as the page stops, it is clear within about 0.2 s. At most 3 flashes in the rides below. Ways to get there: dim only the few bright areas that cause the flashes (the old site, the green site, the step from sky to counter) and not the words. Or bring the dark and light scenes closer together in brightness. Round 5 showed that the pale half, scenes 5 and 6, needs no cover at all (at most 2 flashes without one).

### MD-37, Minor (nearly fixed): turning a phone or tablet upright at step 4 still skips the step
- **Fixed:** every change of height alone (F11, bookmarks bar, dragged edge). The form stays at 0 or 1 px, the field in use at 399 px (was 400), the sketch at 81 (was 82). Steps 1 to 3 of scene 5 keep their place on all four turns.
- **Left:** 844x390 to 390x844, and 1024x768 to 768x1024, at "It goes live.": the visitor lands on the lens of scene 6 and "Your turn.". The finished site and the heading are gone above the window. `S_turn4.png`, `st5/side-to-phone-3b.png`.
- **Small extra:** while the bottom edge is being dragged, the form slides up to 570 px away and jumps back 0.45 s after the last move.
- **Fixed looks like:** step 4 is still on screen after the turn.

### MD-51, Minor (new): in scene 5 the halves of a sentence run over each other
- **Where:** 1440x900, y=12500 to 12600 going down, y=12000 going up, when the answers shrink or grow.
- **Evidence:** `S_words2.png` (down, second row), `S_words.png` (up, last picture of the second row).
- **What is wrong:** the second half of each answer flies to its place in a straight line and crosses the first. "them" sits on the "t" of "cut", and "collect in the shop" is printed over "online,". It lasts about 0.1 to 0.2 s, in the scene whose subject is careful checking.
- **Fixed looks like:** no letters over letters. For example, the second half first moves right and then up, or fades out below and in beside.

## Earlier findings

### Round 5

| ID | Status | Evidence |
|---|---|---|
| MD-26 | **Fixed** | 1440x900: Page Up every 0.2 s (twice), 0.25 and 0.33 s: 2 flashes at most (was 4 to 6). Page Down every 0.2, 0.26 and 0.33 s and space every 0.2 s: 1. 36 random rides (phone, desktop wheel, tablet): 3 at most. The price is MD-50 |
| MD-37 | **Not fixed, minor** | One case left, see above |
| MD-47 | **Not fixed, now part of MD-50** | Reduced motion at 1,500 px/s: covered for the whole ride |
| MD-48 | **Fixed** | Six rides with Back and Forward: no header in the colours of the other scene. On the phone the header now fades in over about 0.1 s (`S_fwd.jpg`) |
| MD-49 | **Fixed** | Reduced motion, eight rides with touch, keys and wheel as in round 5: 2 flashes at most (was 4 to 6) |

### Rounds 1 to 4

| ID | Status | Evidence |
|---|---|---|
| MD-24 | Fixed | As accepted in round 5: a grab within 0.6 s of Home does nothing, at 0.8 s it turns 21.5 degrees. After the wheel it works at once |
| MD-28 | Fixed | 6 sketches, fast line and 0.4 Mbit: the new sketch stays hidden until the beam has its first angle. `S_skd.jpg`, `S_skp.jpg` |
| MD-29 | Fixed | 6 links with Back and Forward: 1 flash at most, back within 27 px. `S_l1.jpg` |
| MD-30, MD-31 | Fixed | 665 positions, normal motion on desktop and phone, reduced motion on phone: lowest contrast behind the header links 11.32 |
| MD-32 | Fixed | `ty-phone-focus.png` taken, frame clear of the label in `S_ty.jpg` |
| MD-33, MD-34, MD-35 | Fixed | `S_sd1.jpg`, `S_roE.jpg`, `S_cnp.jpg` |
| MD-36 | Fixed | On the phone the draft and the answers do not overlap. `S_roE.jpg` |
| MD-38 | Fixed | The header link is gone at the form, desktop and phone |
| MD-39 | Fixed | No cut in the light while typing or pausing. `S_ty.jpg` |
| MD-40, MD-41 | Fixed as reported | No dark cover by day, no cover for normal phone swipes. The veil that replaced it is MD-50 |
| MD-42 | Fixed | No cyan in `S_cnp.jpg` |
| MD-43 | Fixed | The lamp goes out in view: `S_lmp.jpg` (phone, 600 px/s), `S_lmd.jpg` (desktop, 900 px/s) |
| MD-44 | Fixed | Five rides with real swipes and wheel: the live lamp is dark for 0 ms while its panel faces the visitor. `S_lv.jpg`, `S_lvp.jpg` |
| MD-45 | Fixed | The lens enters only with the site leaving. `S_sd3.jpg`, `S_sl.jpg` |
| MD-46 | Fixed | Reload at the form after a sketch: 0 and 0 px on desktop, 40 and 40 on phone |

### Stage B

| ID | Status | Evidence |
|---|---|---|
| MD-01, MD-13, MD-17, MD-19 | Fixed | No errors while loading, a lost context goes to stills, waiting mid-page keeps the photograph |
| MD-02, MD-03, MD-04 | Fixed | 0.00 degrees after release, worst step 0.36, no turning after the scroll stops |
| MD-05, MD-07 | Fixed | `S_sd1.jpg`, `S_lv.jpg` |
| MD-06, MD-20, MD-23 | Fixed | 45 ms a frame: stills after 2.2 s. 120 ms: after 0.6 s. Steady 33 ms or one hiccup stays live |
| MD-08, MD-11 | Fixed | No grab cursor on stills. Live: offered up to y=640, gone at 700 |
| MD-09 | Not measured again | |
| MD-10, MD-16 | Fixed | Switching to reduced motion mid-visit goes to the stills and keeps the scene in 9 of 9 places (`S_sw.jpg`). The dip in brightness (MD-16) was not measured again |
| MD-12, MD-15, MD-27 | Fixed | Held key 13.0 degrees a second. Flick then scroll +47.3 / -0.0. Drag and wheel +31.5 / -0.0 and +0.0 / -34.4 |
| MD-14, MD-21, MD-22 | Fixed | No kick on slanted scroll, browser keys left alone, a pinch zooms |
| MD-18, MD-25 | Fixed | Most turning in one second 25.5 to 25.7 degrees, 18.8 at 2560x1440 |

## Notes, not counted
- On a 0.4 Mbit line the first sketch changes its typeface while the beam is still crossing (`S_skp.jpg`, 3107 to 3273 ms). The second and third sketch were not checked for this.
- On the phone, ordering the last of a cheese makes the green bar one line higher, and the owner's side moves down about 20 px until the order is placed (`S_cnp.jpg`, 5881 ms).
- Resizing the window during a link's change of light still writes one script error, "Transition was aborted". The visitor arrives well in 30 of 30 tries.

## Checked and good
- **Strips, forwards and back:** desktop every 180 px (91 frames each way), phone every 165 px (85), phone on its side every 170 px (53). Continuous, apart from the veil. `S_sd1-3.jpg`, `S_sp1-2.jpg`, `S_sl.jpg`
- **Dead scroll:** no long stretch without change in the strips.
- **Cause and effect in scene 5:** on five desktop sizes, for steps 2 to 4 the heading stands at 77 to 83 percent of the window when the sheet changes. The answers start just before "You answer." arrives.
- **The beam:** one clean edge, the same going back.
- **Typing, pausing, sketching:** the rhythm starts when typing rests. Three quick presses, leaving halfway, double click, Back: always one clean sheet.
- **Counter:** order, ready, sold out, restock and two quick orders: slip, list, stock and total agree on both sizes. `S_cnd.jpg`, `S_cnp.jpg`
- **Form:** the first wrong field gets the focus, and changing "What do you need?" does not move the page. `S_fo.jpg`
- **Resizing mid-animation:** window edge dragged during the beam, a slip, a sketch and a link: ends clean, no sideways overflow.
- **Reduced motion:** at reading pace a composed still page, nothing moves by itself. `S_calmd.jpg`, `S_calmp.jpg`

VERDICT: FAIL
