# Motion audit, stage D round 5 (all six scenes, frozen build)

**Totals:** 0 blockers, 0 majors, 5 minors.
- **MD-44**, the major of round 4, is fixed. The light no longer dips on the live lens.
- **Still open:** MD-26 (fixed on the phone, not for quick Page Up and Page Down on desktop) and MD-37 (came back in scene 5, and does not work when only the height of the window changes).
- **New:** MD-47, MD-48 and MD-49.
- The heaviest are **MD-26 and MD-49**, both about the flash guard. More than three flashes in a second are still possible with real keys and real swipes. Rating them minor is a judgement, as in rounds 1 to 4: nothing flashes by itself, the visitor pushes the page past at three screens a second or more. Anyone who reads WCAG 2.3.1 as covering that should treat both as major.

**How it was measured**
- Build: `scratchpad/serve`, `index.html` md5 `c652f42e...`, the same at the start and the end, and the same as `dist`.
- Renderer: SwiftShader (software). Frame time: **not measured**.
- By default this machine shows the photographed lens. For the live lens (`?lens=live`) I moved the page's own clock by hand, 50 ms at a time, and photographed every step.
- Flashes: averages over 148 x 148 px areas, a change of 0.10 in relative luminance, any one second. Words and buttons passing by count too.
- "Touch swipes", "wheel" and "keys" are real browser input. "Imitated" means a script moved the page.
- Only Chromium was available. Safari, Firefox and a real phone are not tested.

All files named below are in `/tmp/claude-0/s/385578251129/scratchpad/r5/md/`. File names in the strips read `number_milliseconds_scroll position`.

## Earlier findings

### Round 4

| ID | Status | Evidence |
|---|---|---|
| MD-24 | **Fixed** | A drag at 0.1, 0.3, 0.5 and 0.65 s after Home or "Faro" does nothing (0.4 degrees at most), selects no text, and the next drag turns 22 degrees. 8 of 8. At 0.8 s it works at once |
| MD-26 | **Not fixed, minor, better on the phone** | See below |
| MD-44 | **Fixed** | `S_live_desk.jpg`, `S_live_phone.jpg`, `S_live_desk_up.jpg`: no dark dip, down or up. Ten rides with real swipes, wheel and trackpad: the live lamp is dark for 0 ms while its panel faces the visitor |
| MD-45 | **Fixed** | 1440x900: nothing under the sheet until the site lifts (`S_slit.png`). 844x390: strip `S_sl.jpg`, the lens enters only with the site leaving |
| MD-46 | **Fixed** | Reload at the form after a sketch: form top 0 before and after on desktop, 40 and 40 on phone. Steps, counter and beam keep their place too |

### Round 3

| ID | Status | Evidence |
|---|---|---|
| MD-37 | **Not fixed, minor** | See below |
| MD-40 | Fixed | Cover by day on 1440x900, 390x844 and 844x390: brightness 0.59 to 0.83, no dark frame |
| MD-41 | Fixed for strong swipes | Four strong touch swipes on 390x664, 390x844 and 844x390: never covered. A steady skim is another matter, see MD-47 |
| MD-42 | Fixed | No cyan in `S_cnp.jpg`, `S_l2.jpg` |
| MD-43 | Fixed | The lamp goes out in view at 300, 600 and 900 px a second on phone (`S_lmp.jpg`) and at 400, 900 and 1,800 on desktop (`S_lmd.jpg`) |

### Rounds 1 and 2

| ID | Status | Evidence |
|---|---|---|
| MD-28 | Fixed | 9 sketches, fast line and 0.4 Mbit: the new sketch stays hidden until the beam has its first angle. `S_skd.jpg`, `S_skp.jpg` |
| MD-29 | Fixed | 10 rides by link: at most 1 flash. Back returns within 27 px |
| MD-30, MD-31 | Fixed | 978 positions, normal and reduced motion, desktop and phone: lowest contrast behind the header links 11.57. No page letters under header letters |
| MD-32 | Fixed | `ty-phone-focus.png` |
| MD-33, MD-34, MD-35 | Fixed | `S_roA.jpg`, `S_roE.jpg`, `S_cnp.jpg` |
| MD-36 | Fixed | Phone, scene 5 at 700 px a second, down and back: words never overlap. `S_roE.jpg` |
| MD-38 | Fixed | The header link is gone at the form, desktop and phone |
| MD-39 | Fixed | No cut in the light while typing (4 names) or on pausing |

### Stage B

| ID | Status | Evidence |
|---|---|---|
| MD-01 to MD-05, MD-07 | Fixed | Lens angle the same down and up (56.21), worst step 0.36 degrees, no drift after a stop |
| MD-06, MD-20, MD-23 | Fixed | Slow machine (45 ms a frame) changes to stills after 2.5 s, 120 ms after 0.6 s. Steady 33 ms or one hiccup stays live |
| MD-08, MD-11, MD-13, MD-17, MD-19 | Fixed | No grab cursor on stills, no errors while loading, a lost context goes to stills |
| MD-09 | Not measured again this round | |
| MD-10, MD-16 | Fixed | Switching reduced motion on and off: no dark frame |
| MD-12, MD-15, MD-27 | Fixed | Held key 13 degrees a second. Drags have limits and no overshoot |
| MD-14, MD-18, MD-21, MD-22, MD-25 | Fixed | No kick on slanted scroll, browser keys left alone, pinch zooms the page, turn 25.7 degrees (18.7 at 2560x1440) |

## Open and new findings

### MD-26, Minor (not fixed): quick Page Up and Page Down give four to six flashes
- **Solved:** everything named in round 4. Hard touch swipes up on a phone, 10 screens up in 3 s, and 56 random phone rides: at most 3. Home and End: at most 1.
- **Left, 1440x900, normal motion, real keys:** `S_pu.jpg` (up), `S_pg.jpg` (down).

| Key | Rate | Most flashes in a second |
|---|---|---|
| Page Up | Every 0.2 s | 5, 6 and 6 in three rides, in 30, 75 and 94 of 735 areas |
| Page Up | Every 0.25 s | 4, in 17 areas |
| Page Up | Every 0.33 s | 4, in 9 areas |
| Page Down | Every 0.2 s | 5, 3 and 4 in three rides, up to 23 areas |
| Page Down | Every 0.26 s | 4, in 4 areas |
| Space bar | Every 0.2 s | 5, in 18 areas |
| Any of these | Every 0.12 to 0.15 s | 2, because the cover closes |

- The cover never closed at 0.2 s and slower. The worst second going up is from the counter through the dawn to the green site (y=9300 to 5400).
- **Left, imitated rides:**

| Window | Ride | Result |
|---|---|---|
| 1440x900 | 10 screens up in 3 s | 4 in 1 of 3 rides, 8 of 735 areas (`S_fud.jpg`) |
| 1440x900 | Random races | 4 in 3 of 28 rides, 5 to 32 areas (`S_t55.jpg`, `S_w613.jpg`) |
| 1440x900 | Steady skim down, 2,500 and 3,000 px a second | 4 in both, 5 and 18 areas (`ndm-2500/`, `ndm-3000/`) |
| 768x1024 | Random swipes | 4 in 2 of 12 rides, 1 and 4 of 408 areas |
| 1920x950 | Random races | 4 in 3 of 12 rides, 2 to 6 of 1,056 areas |
| 390x844, live lens | Down, up, down, up, 0.45 s each | 4, in 12 of 133 areas (`lracep/`) |

- **Why minor:** the lens and the beam do not flash by themselves. It is the page's own light and dark passing at 2.7 to 4.4 screens a second, in at most 13 percent of the areas. The mouse wheel at 10 and 20 notches a second, the space bar three times a second and touch swipes stay at 3 or fewer.
- `QUESTIONS.md` 9 tells the owner "There are now never more than three". That is not true.
- **Fixed looks like:** at most 3 with the keys above, or a question that gives the owner the real numbers.

### MD-37, Minor (not fixed): changing the window still loses the visitor's place in two cases

**A. Only the height changes, by less than a quarter.** That is what full screen (F11), leaving full screen, the bookmarks bar and dragging the bottom edge do on a laptop. The scroll position in pixels stays, while everything above it grows or shrinks.

| Where | Change | Result |
|---|---|---|
| At the form | 1440x789 to 900 | "Your turn." makes way for "We check.", form top 0 to 1842 (`S_f11.jpg`) |
| Typing in the form | 1440x789 to 900 | The field in use goes from 400 to 2259 px, far below the window |
| At the form | 1536x730 to 864, 1920x953 to 1080 | Form top 0 to 2175, 0 to 2076 |
| At the form | 1440x789 to 756 (bookmarks bar) | Form top 0 to -529 |
| Looking at the sketch | 1440x789 to 900 | Sketch from 82 to 1006 px, out of the window (`f11/sk-0.png`, `f11/sk-1.png`) |
| At the counter | 1440x789 to 900 | The dawn sky instead of the counter |
| At the form, reduced motion | 1440x789 to 900 | Form top 0 to 1295 |

Leaving full screen at the form (900 to 789) lands at the very end of the page, and going back does not repair it.

**B. Turning the device in scene 5.** `S_turn5.png`, `st5/`.
- 390x844 at step 1, 2 or 3, turned on its side: always step 4, "It goes live." Turned back: the lens of scene 6.
- 768x1024 to 1024x768: step 1 becomes 3, steps 2 and 3 become 4.
- 720x900 to 1440x900: "We check." becomes "Nothing goes live unchecked."

- **Works:** every other scene when the width changes. Everything is drawn correctly afterwards, with no sideways overflow.
- **Why minor:** nothing typed is lost, and the next letter typed brings the field back into the window (at 862 of 900 px). Of the two cases, A deserves the repair first, because it hits the form.
- **Fixed looks like:** after any change of size, height alone included, the same step, sketch or field is on screen at about the same height, and again after changing back.

### MD-47, Minor (new): on a phone the cover hides the pale half of the page during a steady skim
- **Where:** 390x844, scenes 5 and 6, scrolling down.
- **Evidence:** `S_blank.jpg` (both modes), `S_cp.jpg`, `S_cc2.jpg`.

| Mode | Steady speed (imitated) | Covered |
|---|---|---|
| Reduced motion | 1,500 px/s | Never |
| Reduced motion | 2,000 px/s (2.4 screens/s) | 2.35 s, from y=6332 to the end |
| Reduced motion | 3,000 px/s | 1.65 s |
| Normal | 2,000 px/s | Never |
| Normal | 2,500 px/s (3.0 screens/s) | 1.9 s, y=9007 to 13366 |

- **With real swipes:** normal motion, 0 of 10 rides in one series, and 1 of 3 (0.6 s) with ten swipes of 500 px. Reduced motion, 3 of 9 rides in one series, and all 4 rides with eight swipes of 500 px (1.1 to 1.35 s).
- **What is wrong:** the visitor sees an empty pale page where "You answer" to "Your turn." should pass, and can take it for a page that failed to load. The cover is not needed there: with it switched off, the pale half reaches at most 2 flashes in a second, in both modes (`pale1/`, `pale2/`). Upwards the same speeds do not cover it. Desktop is never covered at 2,000 to 4,500 px a second.
- **Fixed looks like:** a steady skim through the pale half is never covered, or the cover opens again within about half a second. The same in both directions and both modes.

### MD-48, Minor (new): after Back or Forward the header wears its daylight colours over the night for one frame
- **Where:** from the form back to the opening or scene 2, and Forward to scene 3, desktop and phone.
- **Evidence:** `S_back.png`, 4 of 4 recordings, one frame each (16 to 33 ms).
- **What is wrong:** a pale strip with dark letters blinks across the top of a black page.
- **Fixed looks like:** the header changes in the same frame as the page.

### MD-49, Minor (new): with reduced motion the flash guard misses the half that needs it
- **Where:** the first 5,000 px of the page, with reduced motion switched on.
- **Evidence:** `S_calm5p.jpg`, `S_calm5d.jpg`, `S_cc2.jpg`.

| Window | Input | Most flashes in a second | Same input, normal motion |
|---|---|---|---|
| 390x844 | Eight to ten touch swipes, 500 px at 2,500 px/s | 5 to 6, in 96 to 129 of 133 areas, 4 of 4 rides | 2 to 3 (3 rides) |
| 390x844 | Nine touch swipes, 400 px at 1,500 px/s | 5 in 1 of 5 rides (124 areas), otherwise 2 | 2 |
| 390x844 | Imitated, 2,500 px/s | 5, in 114 of 133 areas, 2 of 2 rides | 3 |
| 1440x900 | Space bar every 0.33 s | 4, in 14 to 30 of 735 areas, 3 of 3 rides | 3 |
| 1440x900 | Wheel, 20 notches a second | 4, in 29 of 735 areas | 3 |
| 1440x900 | Page Down every 0.2 s | 6, in 97 of 735 areas | 3 to 5, in up to 23 areas |

- **What is wrong:** the still version is shorter, so the black, the bright old site, the green site, the lamp and the pale sky follow each other faster. The cover stays open through all of it and closes only afterwards, over the pale half (MD-47).
- **Likely cause:** the guard estimates brightness from how far a scene has scrolled. In the still version the dawn is exactly one window high, so there is no such distance and the guard takes the pale sky for night. It also takes the bright old site for the new one.
- **Why minor:** nothing flashes by itself. These are still sections that the visitor pushes past at three to seven screens a second, like any page with dark and light bands. At a normal pace (300 px swipes, 10 wheel notches a second) the count is 2 to 3. It is close to a major, because these visitors asked for calm and `QUESTIONS.md` 9 promises the owner "never more than three".
- **Fixed looks like:** at most 3 with the rides above, without covering the pale half. Or fewer hard changes from black to bright in the still version.

## Notes, not counted
- Resizing the window within about 0.6 s of pressing a link from the middle of the page cancels the trip, and starting to drag the window edge in the same moment as the press ends at the top. From 0.3 s on, a drag after the opening's button arrives well. Practically nobody does this.
- On phones up to 390 px wide, the button under the name field moves up 25 px once, when the first name is recognised. After that it stays still.

## Checked and good
- **Strips, forwards and back:** desktop every 180 px (86 frames each way), phone every 165 px (84), phone on its side every 170 px (47), tablet every 330 px (49). Continuous. The differences between down and up are the lamps' own rhythm and short changes still finishing. `S_sd1-3.jpg`, `S_sp1-2.jpg`, `S_sl.jpg`, `S_st.jpg`
- **Normal pace, recorded live:** the opening, the dawn, the counter words and the sheet of paper, both ways. `S_roA.jpg` to `S_roE.jpg`
- **Dead scroll:** no stretch without change of more than about 100 px after the opening.
- **Cause and effect in scene 5:** on five desktop sizes each heading is in the window, at 77 to 84 percent of its height, when the sheet changes to its step. The answers write themselves just before "You answer" arrives.
- **The beam:** one clean edge, exact in reverse.
- **Typing and pausing:** the rhythm starts when typing rests. Pausing leaves the lamp calmly dark or lit. `S_ty.jpg`, `S_typ.jpg`
- **Sketching:** three in a row, three quick presses, resizing or leaving halfway, Back, double click, reload: always one clean sheet.
- **Counter:** order, ready, sold out, restock and two quick orders: slip, list, stock and total agree on both sizes. `S_cnd.jpg`, `S_cnp.jpg`
- **Form:** the first wrong field gets the focus, and changing "What do you need?" does not move the page. `S_fo.jpg`
- **Links and Back:** no sixteen-screen ride, the light changes once.
- **Resizing mid-animation:** window edge dragged during the beam, a slip and a sketch: everything ends clean. `S_dg.jpg`
- **Fast scrolling:** racing up the live opening puts the lamp out and lights it again about 0.6 s after the stop, without a flash. On the photographed lens the light can lag 0.1 to 0.35 s behind a fast swipe.
- **Reduced motion:** nothing moves by itself in any scene, links change at once, and switching during a visit keeps the scene.
- **Script errors:** none, apart from an aborted page transition in the first note.

VERDICT: PASS
