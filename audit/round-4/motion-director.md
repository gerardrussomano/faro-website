# Motion audit, stage D round 4 (all six scenes, frozen build)

**Totals:** 0 blockers, 1 major, 4 minors.
- **Major:** MD-44 (new). On the live lens the picture goes almost black at the moment the light should arrive.
- **Minors:** MD-24 (came back, in a narrow case), MD-26 (much better, not finished), MD-45 and MD-46 (new).
- MD-37 and MD-40 to MD-43 are fixed.

**How it was measured**
- Build: `scratchpad/serve`, `index.html` md5 `2f7beaeb…`, the same at the start and the end of the audit.
- Renderer: SwiftShader (software). Frame time: **not measured**.
- Interactions were recorded frame by frame in the browser, up to 60 frames a second. File names in the strips read `number_milliseconds_scroll position`.
- This machine shows the photographed lens by default. For the live lens I moved the page's own clock by hand, 50 ms at a time, and photographed every step. Those frames are what a computer with a graphics chip shows at that moment, at a lower resolution. The same values were measured in real time with WebGL drawing switched off.
- Flashes: averages over 148 x 148 px, WCAG's 0.10 threshold, any one second. Words and buttons passing by count too. Brightness is relative luminance, 0 to 1.
- "Touch swipes" are real touch events with the browser's own momentum. "Imitated" means a script moved the page.
- Only Chromium was available. Safari, Firefox and a real phone are not tested.

All files are in `/tmp/claude-0/s/385578251129/scratchpad/r4/md/`.

## Earlier findings

### Round 3

| ID | Status | Evidence |
|---|---|---|
| MD-26 | **Not fixed, minor, much better** | See below |
| MD-37 | **Fixed** | Sketch made at 844x390, then turned upright: 58 px from the top before and after. All 6 turns with a sketch and 14 turns in seven other places keep the scene |
| MD-40 | **Fixed** | Same flicks as in round 3 by day: 4 of 5 no longer close the cover. The fifth closes it in the daylight colour, brightness 0.61 to 0.65, no dark frame. `S_dyd2.jpg` |
| MD-41 | **Fixed** | Four strong touch swipes on 390x664, on 390x844 and three on 844x390: never covered. With touch it closed only in rides of 7 screens in 0.7 s, and opened within 0.35 s of the stop |
| MD-42 | **Fixed** | No cyan in any frame at the counter or on the links. `S_cnp.jpg`, `S_l2.jpg` |
| MD-43 | **Fixed** | Phone at 300, 600 and 900 px a second: out while the whole glass is in view. At 1,500 it is mostly out. `S_lmp.jpg` |

### Rounds 1 and 2

| ID | Status | Evidence |
|---|---|---|
| MD-28 | Fixed | 9 sketches: desktop and phone on a fast line, phone at 0.4 Mbit. The new sketch stays hidden until the beam has its first angle. `S_skd.jpg`, `S_skp.jpg` |
| MD-29 | Fixed | 8 links on desktop and phone, and the shop's new order button: at most 1 flash. Back returns to the same place. `S_l1.jpg`, `S_l2.jpg` |
| MD-30, MD-31 | Fixed | 639 positions in normal motion: lowest contrast behind the header links 11.57. No page letters under header letters in the strips, also with reduced motion |
| MD-32 | Fixed | `ty-phone-focus.png` |
| MD-33, MD-34, MD-35 | Fixed | `S_roA.jpg`, `S_stp.jpg`, `S_cnp.jpg` |
| MD-36 | Fixed | Phone and phone on its side: the draft is gone before the answers return. `S_stp.jpg`, `S_stl.jpg` |
| MD-38 | Fixed | The header link is gone on arrival at the form, at +0, +30, +60 and +100 px |
| MD-39 | Fixed | Typing (4 times) and "Stop the light" while lit: no jump in any frame |

### Stage B

| ID | Status | Evidence |
|---|---|---|
| MD-01 | Fixed | 1 px of scroll after the handover: 56.98 before and after |
| MD-02, MD-03, MD-04 | Fixed | After a held swipe 0.00°. Largest step 0.36°. No turning after the scroll stops |
| MD-05, MD-07 | Fixed | `S_roA.jpg`, `S_roB.jpg` (photographed lens) |
| MD-06, MD-20, MD-23 | Fixed | 45 ms a frame: stills after 2.3 s. 120 ms: after 0.6 s. One 1.5 s hiccup and a steady 33 ms: the lens stays |
| MD-08, MD-11 | Fixed | No grab cursor on stills. Live: offered up to y=640, gone at 700 |
| MD-09 | Not re-measured | Fixed in stage B round 2. Nothing here contradicts it |
| MD-10, MD-16 | Fixed | Switching to reduced motion: 56.2 to 57.3, no dark frame |
| MD-12, MD-15, MD-27 | Fixed | Held key 13.0° a second. Flick, then scroll +47.3° / -0.0°. Drag and wheel +31.5° / -0.0°, +0.0° / -34.4° |
| MD-13, MD-17, MD-19 | Fixed | Input while loading: no errors. A lost graphics context ends on the stills. Waiting mid-page it stays on the photograph |
| MD-14, MD-21, MD-22 | Fixed | A slanted scroll does not kick the lens, a pinch zooms, Alt, Cmd and Ctrl are left to the browser |
| MD-18, MD-25 | Fixed for hand input | Most turning in one second: 25.5° to 25.7°, and 18.8° at 2560x1440 |
| MD-24 | **Not fixed, minor: it came back in one case** | See below |

## Major

### MD-44, Major (new): on the live lens the light goes out just as it should arrive
- **Who sees it:** everyone whose computer or phone runs the live lens. The photographed lens, which this machine shows by default, does not have it. That is why it is easy to miss here.
- **Where:** scene 1, scrolling down, live lens. 1440x900 from y=950 to 1300, 390x844 from y=800 to 1230.
- **Evidence:** `S_live_desk.jpg` (rows 1 and 2 are the page, row 3 the same scroll with the dark layer hidden), `S_live_phone.jpg` (row 1 the page at 900 px a second, row 2 without the layer, rows 3 and 4 the page at 600).

| 1440x900 at 1,000 px a second | y=900 | y=1000 | y=1100 | y=1200 | 0.25 s after stopping at 1300 |
|---|---|---|---|---|---|
| Glass, as shown | 0.013 | 0.061 | **0.011** | 0.019 | 0.683 |
| Glass, without the dark layer | 0.013 | 0.180 | 0.688 | 0.683 | 0.683 |
| Sky, as shown | 0.0229 | 0.0109 | **0.0031** | 0.0036 | 0.0228 |
| Sky, without the dark layer | 0.0229 | 0.0224 | 0.0227 | 0.0228 | 0.0228 |

How dark the layer gets at other speeds, and with real input:

| Movement | Darkest | Time darker than half |
|---|---|---|
| 1440x900 at 300 / 600 / 1,600 px a second | 41% / 83% / 94% | |
| 390x844 at 300 / 600 / 1,600 px a second | 54% / 88% / 95% | |
| Mouse wheel, 8 notches a second | 92% | 383 of the 751 ms in which the lit panel faces the visitor |
| Mouse wheel, 5 notches a second | 89% | 300 of 1,117 ms |
| Phone, touch swipes of 300 px at 900 px a second | 84% | 294 of 911 ms |
| Phone, touch swipes of 350 px at 1,500 px a second | 88% | 398 of 628 ms, and only 28 ms at full light |

- **What is wrong:**
  - The lens has been in sight and turning. The panel swings round, the first warm light runs over the glass, and then the whole window drops to almost black for about half a second. The sky goes with it, and comes back.
  - Nothing explains the dark. The sky does not go out when a lamp is lit.
  - The best moment of the opening, light arriving because the glass turns towards you, happens behind a black layer. The light then fades in when the lens already stands still.
  - On a phone at a steady 900 px a second the glass never gets past 0.125 before it leaves. Without the layer it stands at 0.64 for about 225 px of scroll.
  - Scrolling back up there is no dip at all, so the scene is no longer the same in both directions. At y=1100, 0.9 s after each step, 44% of the pixels differ between down and up. In round 3 they were practically the same.
- **Cause:** the guard against racing. `warm()` in `src/lens/stage.ts` lets the lamp need 0.65 s to light, and the live lens gets that as a dark layer over the whole picture (`cold * 0.95`). A comment there says "At a normal pace nobody notices". On the live lens that is not so.
- **Fixed looks like:** at reading and skimming speed the live lens has no dark layer, and the turn of the glass alone brings the light, as in row 3 of `S_live_desk.jpg`. If something must be held back in a real race, it is the lamp and not the sky. Down and up look the same.

## Minors

### MD-24, Minor (it came back): grab the lens too soon after Home, and it stays dead
- **Where:** top of the page, live lens, 1440x900, up to 0.65 s after the Home key or after pressing "Faro" in the header.
- **Evidence:** a drag of 400 px at 0.1, 0.3, 0.5 and 0.65 s turns the lens 0° (normally 22°). It selects the word "Faro" instead. **Every later drag is dead too:** 4 of 4 in a row, because the browser now drags the selected text. One plain click brings the lens back. At 0.8 s all is well, and after the wheel or a script scroll as well.
- **Why minor:** the view is only fully there after 0.65 s, so few people are that quick. Those who are find a grab cursor and a lens that no longer moves.
- **Fixed looks like:** the drag does nothing at worst, and the next one works. For example, no text selection while the page changes light.

### MD-26, Minor (not fixed, much better): hard flicks up on a phone can still give four flashes
- **Solved:** Home and End, 16 presses: at most 1 flash. Racing down, up, down, up: at most 2. Page Up and Page Down: 2 to 3. Nothing over 3 on desktop, tablet or 1920x950.
- **Left, 390x844:** 5 hard touch swipes up from y=9200: 4 flashes in 2 of 3 rides, in 17 and 20 of 133 areas (`su2/`, `su3/`). An imitated ride of 10 screens up in 3 s: 4 in 2 of 5 rides, in 25 and 26 of 133 areas (`S_fu.jpg`).
- `QUESTIONS.md` 9 tells the owner "nothing needed" and "there were never more" than three. That is not true yet for these rides.
- **Fixed looks like:** at most 3 here too, or a question that gives these numbers. The cure must not be MD-44.

### MD-45, Minor (new): pieces of the lens slide by under the sheet before the site is live
- **Where:** scene 5, 1440x900, y=13100 to 13700. The same on a phone on its side, y=6340 to 6660.
- **Evidence:** `S_slit.jpg`, `S_jo.jpg`, `S_jl.jpg`. In the strip of about 34 px between the sheet and the bottom of the window, pale glass rings, then the metal rim, then the column pass through.
- **What is wrong:** they move exactly while "It goes live" and the green site ask for attention, and cannot be recognised as a lens. They also give away the entrance that follows, which is very good.
- **Fixed looks like:** nothing under the sheet until the site has started to lift.

### MD-46, Minor (new): reloading at the form after a sketch lands too low
- **Where:** 1440x900, arriving at the form through the button under the sketch (y=15558), then reload.
- **Evidence:** `rel-desk.png`. The page comes back at y=15104 with the top of the form 446 px above the window, so "Your turn." and the first fields are out of sight. The sketch is not kept, and the page is 900 px shorter without it. On the phone it goes right.
- **Fixed looks like:** a reload at `#intake` shows the top of the form.

## Checked and good

- **Strips, forwards and back:** the whole page every 180 px on desktop (85 frames each way) and every 165 px on phone (84). With the photographed lens the scroll-driven parts match. The differences are the lamps' own rhythm and short changes still finishing.
- **The opening on the photographed lens:** at 1,000 px a second and with touch swipes the light grows without a dip, down and up (`S_roA.jpg`, `S_roB.jpg`, `S_sw3.jpg`).
- **The beam and the finished shop site:** one clean edge, exact in reverse.
- **The dawn:** one calm change in both directions (`S_roC.jpg`).
- **The new join of scenes 5 and 6:** the site lifts off and the lens stands behind it, still lit, then goes out in view at 400, 900 and 1,800 px a second (`S_lm2.jpg`). Much better than the empty stretch it replaces.
- **The sketch:** first to fifth sketch by hand, three presses in a row, scrolling away and leaving mid-sweep all end in one clean sketch. The cover never closes on the way back to the form.
- **Name and rhythm:** the new rhythm starts when typing rests, and the button stays still for ten different names.
- **The counter:** order, ready, sold out, restock and two orders in quick succession agree on both sides, and the sums are right.
- **The sheet of paper:** the pen follows the scroll both ways. Card and caption change together on the phone.
- **Links under pressure:** a double click, scrolling during the change, going back halfway and the Enter key all end in the right place.
- **Resizing:** 21 comparisons with a clean window, no real differences and no sideways overflow. Dragging the window edge while the beam, the order slip or the sketch moves ends in the right scene. While the edge is still being dragged the page drifts away, and it returns when the hand stops (`S_dg.jpg`).
- **Reduced motion:** nothing runs in any scene, the sketch appears within 0.25 s, links jump at once, and switching mid-visit keeps the scene (`S_cd.jpg`, `S_cp.jpg`).
- **The form:** the first wrong field gets the focus, and switching between website, tool and both does not move the page.
- **Dead scroll:** the longest hold is the finished shop site on desktop, about 720 px. It reads as time to look.
- **Errors:** no script errors. The only failed request was the email link itself, which a test browser cannot open.

VERDICT: FAIL
