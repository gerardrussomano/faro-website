# Motion audit, stage D round 2 (all six scenes, frozen build)

**Totals:** 0 blockers, 0 majors, 5 minors. All three blockers and both majors of round 1 are fixed. MD-26 is still open (minor), and MD-36 to MD-39 are new (minor).

**How it was measured**
- Build: `scratchpad/serve`, `index.html` md5 `ea40475a…`. The files are dated 02:31, before I began, and did not change during the audit.
- Renderer: SwiftShader (software). Frame time: **not measured**.
- Interactions were recorded frame by frame in the browser, up to 60 frames a second. File names in the strips read `number_milliseconds_scroll position`.
- The site shows its photographed lens here. The live lens was photographed forwards and back on the phone (14 frames each way) and downwards on desktop (12). Its turning was timed with WebGL drawing switched off.
- Flashes: averages over 148 x 148 px, WCAG's 0.10 threshold, any one second. Words and buttons passing by count too.
- For the live lens I ran the round 1 scripts again on this build.
- Only Chromium was available. Safari, Firefox and a real phone are not tested. Phone scrolling was driven by script, not by a finger.

All files are in `/tmp/claude-0/s/385578251129/scratchpad/r2/md/`.

## Earlier findings

### Round 1 (MD-28 to MD-35)

| ID | Status | Evidence |
|---|---|---|
| MD-28, blocker | **Fixed** | 12 recorded sketches: desktop and phone, fast, 1.6 Mbit and 0.4 Mbit, first, second and third. The new sketch stays hidden until the beam has its first angle, 0.5 to 0.7 s after the press (1.2 to 2.2 s at 0.4 Mbit). Before that there is only the dark field or the old sketch. `k1.jpg`, `k2.jpg`, `k3.jpg` |
| MD-29, blocker | **Fixed** | "Start the intake form", the link under the sketch, the header link and "Faro" on phone, tablet, 1440 and 1920: at most 1 flash in any second (was 8). One change of light, about 0.7 s. Back and Forward return to the same place, within 15 px. `m1.jpg`, `m2.jpg`, `m3.jpg` |
| MD-30, blocker | **Fixed** | Reduced motion, every 40 px, desktop and phone: lowest contrast behind the header links 11.2 (was 1.04) |
| MD-31, major | **Fixed** | Normal motion, 1,362 positions on desktop, phone, tablet and a phone on its side: lowest contrast 10.96. No page letters under header letters |
| MD-32, major | **Fixed** | The focus frame touches neither the text above nor the rhythm below. `focus.png` |
| MD-33 | **Fixed** | Black after the opening: 125 px on desktop (was 475), about 100 px on phone (was 375) |
| MD-34 | **Fixed** | The pen now has 475 px on the phone, 0.56 of a screen (was 0.28). Left over: from y=12050 to 12225 the last caption is gone while its card still stands, over a blank lower half (175 px) |
| MD-35 | **Fixed** | The total turns bold as the slip lands, like the stock figures. `c1.jpg`, `c2.jpg` |

### Stage B (MD-01 to MD-27)

| ID | Status | Evidence |
|---|---|---|
| MD-01 | Fixed | A 1 px scroll after the handover: brightness 45.64 before and after |
| MD-02 | Fixed | After a held swipe is let go: 0.00° on desktop and phone |
| MD-03, MD-04 | Fixed | Largest step while dragging mid-scroll 0.36°. No turning after the scroll stops |
| MD-05, MD-07 | Fixed | `sd1.jpg`, `sp1.jpg` (stills), `lv.jpg`, `lw.jpg` (live) |
| MD-06, MD-20, MD-23 | Fixed | 45 ms a frame: stills after 2.3 s. 120 ms: after 0.6 s. One 1.5 s hiccup and a steady 33 ms: the lens stays |
| MD-08, MD-11 | Fixed | On stills no grab cursor and no focus stop. Live: offered up to y=640, gone at 700 |
| MD-09 | Not re-measured | Fixed in stage B round 2. Nothing in this round's drags contradicts it |
| MD-10, MD-16 | Fixed | Switching to reduced motion: brightness 45.7, lowest 44.8, back to 45.7 |
| MD-12, MD-15 | Fixed | Held key 13.0° a second. Flick, then scroll: +47.3° / -0.0° |
| MD-13, MD-17 | Fixed | Wheel, drag and keys while loading: no errors. A lost graphics context ends on the stills |
| MD-14, MD-22 | Fixed | A slanted scroll does not kick the lens. A pinch zooms the page (scale 5) and does not turn it |
| MD-18, MD-25 | Fixed for hand input | Most turning in one second: 25.7° at 1440x900 and 1920x950, 25.6° at 1080x1800, 18.7° at 2560x1440 |
| MD-19 | Fixed | Waiting mid-page it stays on the photograph, and goes live at the top |
| MD-21 | Fixed | Alt, Cmd and Ctrl with an arrow key are left to the browser |
| MD-24 | Fixed | A grab 150 ms after Home turns the lens 13.5° |
| MD-26 | **Not fixed, minor** | See below |
| MD-27 | Fixed | Slow drag with the wheel turning: +31.5° / -0.0° and +0.0° / -34.4° |

## Open findings

### MD-26, Minor (not fixed): racing through the page can pass three flashes
- **Where and evidence:**

| Movement | Most flashes in one second | Areas over three |
|---|---|---|
| Opening down, up, down, up, 0.45 s each, 1440x900 | 5 | 67 of 735 |
| Same, 1920x950 | 5 | 39 of 1,056 |
| Same, 768x1024 | 6 | 133 of 408 |
| Same, 390x844 | 6 | 63 of 133 |
| Page Up pressed 18 times from the end, 1440x900 | 5 | 223 of 735 |
| Page Down, the same | 4 | 14 of 735 |
| End key once, 1440x900 | 3 | 0 |
| End key once, 390x844 | 4 | 13 of 133 |
| 10 screens in 3 s, 390x844 (down) / 1440x900 (down, up) | 4 / 4, 5 | 21 of 133 / 10, 15 of 735 |

- **Still minor:** it only happens at racing speed and stops when the visitor stops.
- **The question to the owner is too mild:** `QUESTIONS.md` 9 speaks of four flashes in the opening. I count five and six there, and up to five with Page Up through the whole page.
- **Fixed looks like:** at most 3, or the owner's answer to a question that gives these numbers.

### MD-36, Minor (new): scrolling back, two texts are printed over each other
- **Where:** scene 5, going back from "We draft." to "You answer.": 390x844 around y=10300, 768x1024, and a phone on its side (844x390) around y=5600.
- **Evidence:** `over.jpg` (rows 2 and 3), `rl.jpg`. On phone and tablet both texts are readable from about 0.08 to 0.5 s after the change, overlapping by up to 180 and 235 px. Desktop does not have it.
- **What is wrong:** "Discover our curated selection" stands across "What do you do or sell?" at full strength, and neither can be read. Going forwards, the answers fade first and the draft follows, which is right.
- **Why minor:** it lasts under half a second, only on the way back, and ends clean. It is still the first thing I would repair.
- **Fixed looks like:** going back, the draft is gone before the answers return.

### MD-37, Minor (new): changing the window loses the visitor's place
- **Where and evidence:**
  - 1440x900 to 1000x800 with the sketch on screen: the sketch ends 821 px above the window and the visitor looks at the dawn sky (`rs.jpg`). At 1200x860 half of it is cut off. The same happens in the middle of the sweep (`ab.jpg`).
  - 390x844 turned on its side with the name field's scene on screen: the page lands in scene 5, two scenes on (`kp.jpg`, third column).
  - Turning on reduced motion during scene 2 lands in scene 4 on desktop.
- **What works:** a phone or tablet turned while looking at the sketch keeps it, and so do the counter and the form on a phone. Everything draws correctly afterwards: 28 comparisons with a clean window, no real differences and no sideways overflow.
- **Fixed looks like:** after a resize, the same scene is on screen at about the same point.

### MD-38, Minor (new): at the form, the header link blanks the page and brings you back to where you were
- **Where:** scene 6, straight after arriving through any intake link: 1440x900 at y=15318, 390x844 at y=13541.
- **Evidence:** `ag.jpg`. "Start the intake form" is still in the header. Pressing it fades the whole form out and in again in about 0.7 s, at the same scroll position. The link only goes away 30 to 60 px further down.
- **What is wrong:** an effect without a cause. It looks as if the form reloaded.
- **Fixed looks like:** the link is gone on arrival, or pressing it there puts the cursor in the first field.

### MD-39, Minor (new): the lamp of scene 3 is cut off in one frame
- **Where:** scene 3, when a typed name takes effect, or "Stop the light" is pressed, while the lens is lit. Measured at 1440x900.
- **Evidence:** full light to nothing between two frames (17 ms), 5 of 5 times. Left alone, the same lamp takes more than 0.25 s and cools through orange.
- **What is wrong:** everywhere else on the page this light dies like a real lamp. Here it blinks out, at the moment the visitor is looking at it.
- **Fixed looks like:** the same short cooling, then the new rhythm or the dark.

## Checked and good

- **Strips, forwards and back:** the whole page every 180 px on desktop (94 frames each way) and phone (86), and every 200 px on a phone on its side (46). Scroll-driven parts match. The differences are the lamp's own rhythm and short changes still finishing.
- **The beam:** measured every 50 px on desktop and 35 px on the phone, it grows and shrinks without a jump. It then rests for about 600 px on the finished shop site on desktop. That reads as time to look.
- **The sketch:** the beam drawing the visitor's own name is the best moment on the page. Three presses in a row, scrolling away and leaving mid-sweep all end in one clean sketch.
- **The counter:** order, ready, sold out, restock and two orders in quick succession agree on both sides, and the sums are right.
- **The sheet of paper:** the pen follows the scroll both ways. Card and caption change together on the phone.
- **The lamp at the end:** at 200 and 600 px a second on the phone, and 300 and 1500 on desktop, it goes out in view. At 1500 on the phone it is passed too soon. After arriving by link it waits until the visitor scrolls up to it (`lm.jpg`, `lm2.jpg`).
- **Links under pressure:** a double click, scrolling during the change, going back halfway, the Enter key and a reload all end in the right place.
- **Reduced motion:** nothing runs in any scene, the sketch appears at once, links jump at once (`cd.jpg`, `cp.jpg`).
- **The form:** errors appear next to their fields, the first wrong field gets the focus, and switching between website, tool and both is steady. After sending it says plainly that the answers only arrive once the visitor sends the email.
- **Errors:** no script errors. The only failed request was the email link itself, which a test browser cannot open.

VERDICT: PASS
