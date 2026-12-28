# Motion audit, stage D round 3 (all six scenes, frozen build)

**Totals:** 0 blockers, 1 major, 5 minors. MD-36, MD-38 and MD-39 are fixed. MD-26 and MD-37 are much better, but each has a small rest (minor). New: MD-40 (major), MD-41 to MD-43 (minor).

**How it was measured**
- Build: `scratchpad/serve`, `index.html` md5 `690c27a3…`, dated 06:00. It did not change during the audit.
- Renderer: SwiftShader (software). Frame time: **not measured**.
- Interactions were recorded frame by frame in the browser, up to 60 frames a second. File names in the strips read `number_milliseconds_scroll position`.
- The site shows its photographed lens here. The live lens was photographed forwards and back on the phone (14 frames each way) and on desktop (12 each way). Its turning was timed with WebGL drawing switched off.
- Flashes: averages over 148 x 148 px, WCAG's 0.10 threshold, any one second. Words and buttons passing by count too. "Brightness" is the relative luminance of the whole window, 0 to 1.
- Swipes were made two ways: with real touch events, and with a script that imitates a phone's momentum. The text says which.
- Only Chromium was available. Safari, Firefox and a real phone are not tested.

All files are in `/tmp/claude-0/s/385578251129/scratchpad/r3/md/`.

## Earlier findings

### Round 2

| ID | Status | Evidence |
|---|---|---|
| MD-26 | **Not fixed, minor, much better** | See below |
| MD-36 | **Fixed** | Phone, tablet and phone on its side: going back, the draft is gone before the answers return. `st1-phone-1.jpg`, `st1-tab-1.jpg`, `st1-land.jpg` |
| MD-37 | **Fixed, except one case (minor)** | See below |
| MD-38 | **Fixed** | After arriving at the form the header link is gone, at +0, +30, +60 and +100 px, on desktop and phone |
| MD-39 | **Fixed** | Typing (4 times) and "Stop the light" while lit: no jump in any frame, the lamp cools through orange. `ty.jpg` |

### Round 1

| ID | Status | Evidence |
|---|---|---|
| MD-28 | Fixed | 9 recorded sketches: desktop and phone on a fast line, phone at 0.4 Mbit. The new sketch stays hidden until the beam has its first angle. `y1.jpg`, `y2.jpg` |
| MD-29 | Fixed | Three links on desktop and phone: at most 1 flash in a second. Back and Forward return to the same place, within 27 px. `lk.jpg` |
| MD-30, MD-31 | Fixed | 1,102 positions, normal and reduced motion, desktop and phone: lowest contrast behind the header links 11.17. No page letters under header letters in the strips |
| MD-32 | Fixed | `ty-phone-focus.png` |
| MD-33 | Fixed | Desktop: nothing but black for less than 180 px. Phone: the next line enters as the light leaves |
| MD-34 | Fixed | The pen runs from about y=10594 to 11080 on the phone. The caption now stays with its card |
| MD-35 | Fixed | The total turns bold as the slip lands. `c1.jpg`, `c2.jpg` |

### Stage B (MD-01 to MD-27)

| ID | Status | Evidence |
|---|---|---|
| MD-01 | Fixed | A 1 px scroll after the handover: brightness value 46.11 before and after |
| MD-02 | Fixed | After a held swipe is let go: 0.00° on desktop and phone |
| MD-03, MD-04 | Fixed | Largest step while dragging mid-scroll 0.36°. No turning after the scroll stops |
| MD-05, MD-07 | Fixed | `sdf1.jpg`, `spf1.jpg` (stills), `lv.jpg`, `lw.jpg` (live) |
| MD-06, MD-20, MD-23 | Fixed | 45 ms a frame: stills after 2.3 s. 120 ms: after 0.6 s. One 1.5 s hiccup and a steady 33 ms: the lens stays |
| MD-08, MD-11 | Fixed | On stills no grab cursor and no focus stop. Live: offered up to y=640, gone at 700 |
| MD-09 | Not re-measured | Fixed in stage B round 2. Nothing in this round's drags contradicts it |
| MD-10, MD-16 | Fixed | Switching to reduced motion: 46.2, lowest 45.3, back to 46.2 |
| MD-12, MD-15 | Fixed | Held key 13.0° a second. Flick, then scroll: +47.3° / -0.0° |
| MD-13, MD-17 | Fixed | Wheel, drag and keys while loading: no errors. A lost graphics context ends on the stills |
| MD-14, MD-22 | Fixed | A slanted scroll does not kick the lens. A pinch zooms the page and does not turn it |
| MD-18, MD-25 | Fixed for hand input | Most turning in one second: 25.5° at 1440x900, 25.7° at 1920x950 and 1080x1800, 18.8° at 2560x1440 |
| MD-19 | Fixed | Waiting mid-page it stays on the photograph, and goes live at the top |
| MD-21 | Fixed | Alt, Cmd and Ctrl with an arrow key are left to the browser |
| MD-24 | Fixed | A grab 150 ms after Home turns the lens 13.5° |
| MD-27 | Fixed | Slow drag with the wheel turning: +31.5° / -0.0° and +0.0° / -34.4° |

## Major

### MD-40, Major (new): the cover against flashing makes a flash of its own
When someone races through the page, one plain colour now closes over the window. It closes in the wrong colour first.

- **Where:** every size, the first time a visitor swipes hard in the daylight half (from the counter to the form), in either direction. Also the other way round: after a race by day, the first hard swipe back in the dark half.
- **Evidence:**

| Case | Brightness of the whole window | Strip |
|---|---|---|
| 390x664, four real touch swipes from y=6500 | 0.80, then **0.10**, then back to 0.65 in 0.3 s | `sw.jpg` |
| 390x844, one very hard flick from y=9000 (imitated) | 0.81, then **0.11**, then 0.65 | `day1.jpg` |
| 1440x900, one trackpad burst from y=11200 (imitated) | 0.78, then **0.11**, then 0.65 | `day2.jpg` |
| 1440x900, two bursts up from the form (imitated) | 0.62, then **0.13**, then 0.65 | `dy-d2/` |
| 844x390, one flick of 2,700 px a second (imitated) | 0.78, then **0.16**, then 0.66 | `dy-l1/` |
| 390x844, opening, after a race by day (imitated) | 0.11, then **0.30**, then 0.01 (pale fog over the night) | `night1.jpg` |

- It happened in all 5 daylight tests with a fresh visitor, in the touch test, and in both tests in the dark half (phone and desktop).
- **What is wrong:** white paper, a black window, a pale window, within a third of a second.
  - Nothing on the page causes it. In the daylight half the light does not change at all at that moment.
  - The part that exists to prevent flashes adds one, over 100% of the window. In the touch test it lifted 81 of 98 areas to two flashes and 17 to three. The same four swipes with the cover hidden (two runs, somewhat shorter rides) stayed at one in 82 of 98 areas and in all 98.
  - To a visitor it looks like a rendering fault.
- **Cause:** the cover keeps the colour of its last use, or night if it was never used. It closes in 0.09 s, while its colour takes 0.4 s to change (`src/scenes/rush.ts`, `.lid` in `src/styles/base.css`).
- **Fixed looks like:** the cover has the right colour from its first visible frame. By day no frame gets darker than the page or the cover itself, and by night none gets lighter. The slow change of colour only happens when a race crosses from night into day while the cover is already closed.

## Minors

### MD-26, Minor (not fixed, much better): Home and End can still pass three flashes
- **Racing down, up, down, up is solved.** Most flashes in one second: 2 at 1440x900 (was 5), 3 at 1920x950 (was 5), 3 at 768x1024 (was 6), 3 at 390x844 (was 6). Page Up and Page Down: 2 to 3 (was 4 to 5).
- **What is left, 1440x900:**

| Movement | Most flashes | Areas over three |
|---|---|---|
| Home or End pressed once | 4 in 3 of 8 presses | 40, 82 and 94 of 735 |
| The same with the cover hidden | 4 in 1 of 6 presses | 2 of 735 |
| 10 screens up in 3 s | 4 in 1 of 3 runs | 26 of 735 |

- **Why:** the browser rides through the whole page in about 0.2 s, and the cover closes in the middle of it, for Home first pale, then dark (`f5.jpg`). At 1920x950 and 390x844 it stayed at 3.
- `QUESTIONS.md` 9 tells the owner "solved, nothing needed". For these two keys that is not true yet.
- **Fixed looks like:** at most 3 with Home and End too, for example by treating them like a link: one change of light.

### MD-37, Minor (almost fixed): one turn of the phone still loses the sketch
- **Fixed:** 21 changes of window or turns of the phone in seven places, five more with the sketch on screen, and seven switches to reduced motion all keep the scene on screen.
- **Left:** a sketch made on a phone held sideways (844x390), then turned upright. The sketch ends 375 px above the window and only its last strip is visible (`rsall.jpg`, third and fourth picture).
- **Fixed looks like:** the sketch starts at the top of the window, as it does in all other turns.

### MD-41, Minor (new): the cover stays over the part where the visitor slows down
- **Evidence:** four strong touch swipes on 390x664 from the counter: closed from 0.72 to 2.78 s, while the scroll ended at 2.63 s. "We check", "It goes live", the lamp and the arrival at the form pass behind a pale sheet (`sw.jpg`). One imitated flick of 5,500 px a second: the fastest part is shown, the slow second half (0.56 to 1.47 s) is covered.
- On a phone on its side (844x340) one imitated flick of 2,500 px a second is enough, because the limit is counted in screens and a screen is only 340 to 390 px high there.
- **Why minor:** ordinary scrolling never closes it. Single flicks up to 4,500 px a second on an upright phone (imitated), a fast mouse wheel, the space bar three times a second, turning the phone and pressing "Sketch my homepage" all stay clear.
- **Fixed looks like:** it opens as soon as the visitor slows to a readable speed, so that they see where they land, and a sideways phone does not close it on one swipe.

### MD-42, Minor (new): on a phone, taps flash in the browser's own cyan
- **Where:** 390x844, the cheeses at the counter, "Place the order", and the cream button "Start the intake form for Marlow & Finch".
- **Evidence:** `c2.jpg` (frames at 150 and 616 ms), `lk.jpg` (frame at 79 ms: the whole button is cyan). This is Chromium's default tap colour, which nobody chose. An iPhone uses grey. I could not test a real one.
- **What is wrong:** the brief wants every highlight explained by the lens, the beam or the sky. Here a light blue block lies over a green shop and a cream button at the moment of touch.
- **Fixed looks like:** a tap answers in the button's own colours.

### MD-43, Minor (new): on a phone the lamp often leaves the screen before it goes out
- **Where:** scene 6, 390x844, y=12600 to 13200.
- **Evidence:** `lm3.jpg`, `lm4.jpg`. At a steady 400 px a second it goes out in view. At 600 it starts to dim with the glass half under the header. At 900, and with ordinary touch swipes, it leaves fully lit or just starting to dim.
- **What is wrong:** the lamp switching off is the event of this scene. A phone visitor who does not stop there misses it. On desktop it works, because the lens stays beside the form.
- **Fixed looks like:** on a phone it goes out while the whole glass is in view, for example with a shorter wait or tied to the scroll.

## Checked and good

- **Strips, forwards and back:** the whole page every 180 px on desktop (88 frames each way), every 165 px on phone (87), every 330 px on tablet (52) and every 170 px on a phone on its side (47). Scroll-driven parts match. The differences are the lamp's own rhythm and short changes still finishing.
- **The live lens:** on the phone all 14 frames are identical in both directions, to the pixel. On desktop 11 of 12 are, and the twelfth differs in 0.05% of its pixels.
- **The beam and the finished shop site:** one clean edge, exact in reverse.
- **The new dawn:** at 900 px a second it is one calm change in both directions, with the visitor's light on the water (`ro1.jpg`).
- **The sketch:** first, second and third sketch, three presses in a row, scrolling away, and leaving mid-sweep all end in one clean sketch. The wheel is free again half a second after the press.
- **Name and rhythm:** the new rhythm starts when typing rests, never more than 1 flash in a second. The button does not move for ten different names.
- **The counter:** order, ready, sold out, restock and two orders in quick succession agree on both sides, and the sums are right.
- **The sheet of paper:** the pen follows the scroll both ways. Card and caption change together on the phone.
- **Links under pressure:** a double click, scrolling during the change, going back halfway, the Enter key and a reload all end in the right place.
- **Resizing:** 14 comparisons with a clean window, no real differences and no sideways overflow.
- **Reduced motion:** nothing runs in any scene, the sketch appears within 0.2 s, links jump at once (`cd.jpg`, `cp.jpg`). The cover also closes there when racing.
- **The form:** the first wrong field gets the focus, and switching between website, tool and both does not move the page.
- **Dead scroll:** the longest hold is the finished shop site on desktop, about 540 px. It reads as time to look.
- **Errors:** no script errors. The only failed request was the email link itself, which a test browser cannot open.

VERDICT: FAIL
