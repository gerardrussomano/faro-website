# Motion audit, stage D round 1 (all six scenes, frozen build of commit 49b3537)

**Totals:** 3 blockers, 2 majors, 4 minors. Of MD-01 to MD-27, only MD-26 is not fixed (minor).

**How it was measured**
- Renderer: SwiftShader (software). Frame time: **not measured**.
- Interactions were recorded frame by frame in the browser, about 60 frames a second. File names in the strips read `number_milliseconds_scroll position`.
- The site shows its photographed lens here. The live lens was photographed once downwards (15 frames), and its turning was timed with WebGL drawing switched off.
- Flashes: my own counter on the recorded frames, averages over 148 x 148 px, WCAG's 0.10 threshold, any one second.
- Only Chromium was available. Safari and Firefox are not tested.

All files are in `/tmp/claude-0/s/385578251129/scratchpad/r1/md/`.

## Earlier findings

| ID | Status | Evidence |
|---|---|---|
| MD-01 | Fixed | After the handover, a 1 px scroll leaves brightness at 56.57 (before: 56.57) |
| MD-02 | Fixed | After a held swipe is let go: 0.00° on desktop in 0.25 s, 0.07° on phone in 0.7 s |
| MD-03 | Fixed | Dragging at y=300: largest step in one frame 0.36° |
| MD-04 | Fixed | Flick, scroll, stop: 0.00° of turning in the next 1.5 s |
| MD-05, MD-07 | Fixed | `s1d.jpg` (stills), `lv.jpg` (live): the light leaves over about as much scroll as it arrives, no black gap before it |
| MD-06, MD-20, MD-23 | Fixed | 45 ms a frame: stills after 2.4 s. 120 ms: after 0.6 s. One 1.5 s hiccup and a steady 33 ms: the lens stays |
| MD-08 | Fixed | On stills: no grab cursor, no focus stop |
| MD-09 | Not re-measured | Was fixed in round 2. Nothing in this round's drags contradicts it |
| MD-10, MD-16 | Fixed | Switching to reduced motion: brightness 55.9, 56.0, 56.9, no dip |
| MD-11 | Fixed | Grab cursor at y=0 to 640, gone at 700 |
| MD-12, MD-15 | Fixed | Held key: 13.0° a second. Flick then scroll: +48.2° / -0.0° |
| MD-13, MD-17 | Fixed | Wheel, drag and keys while loading: no errors. A lost graphics context ends on the exact still (difference 0.000) |
| MD-14, MD-22 | Fixed | A slanted scroll does not kick the lens (-0.08°). A pinch zooms the page (scale 5) |
| MD-18, MD-25 | Fixed for hand input | Most turning in one second: 25.8° at 1440x900, 25.4° at 1920x950, 18.7° at 2560x1440, 25.7° at 1080x1800. All within the limits accepted in round 6 |
| MD-19 | Fixed | Waiting at y=700 it stays on the photograph, and goes live back at the top |
| MD-21 | Fixed | Alt, Cmd and Ctrl with an arrow key are left to the browser. The lens only keeps its idle drift |
| MD-24 | Fixed | Grab 150 ms after Home: the lens turns 13.5° in the swipe |
| MD-26 | **Not fixed, minor** | See below |
| MD-27 | **Fixed** | Slow drag with the wheel turning: right +31.5° / -0.0°, left +0.0° / -34.1° (was +19.8° / -9.9°) |

## Blockers

### MD-28, Blocker: the finished sketch is shown first, disappears, and only then does the beam "draw" it
- **Where:** scene 3, every press of "Sketch my homepage", 1440x900 and 390x844.
- **Evidence:** `y1b.jpg` (16 frames, first sketch, desktop), `y2p.jpg` (phone, simulated 4G), `y2d.jpg` and `y2p2.jpg` (second sketch).
- **What happens, in milliseconds after the press:**

| Case | Finished sketch visible | Then |
|---|---|---|
| Desktop, first sketch, fast connection | 135 to 652 | black, then the beam |
| Desktop, first sketch, 4G | 250 to 662 | black, then the beam |
| Phone, first sketch, 4G | 182 to 505 | black, then the beam |
| Desktop, second sketch, 4G | 192 to 607 | the old sketch comes back, then the beam replaces it |
| Phone, slow 4G | 415 to 502 | the same, shorter |

- **What is wrong:** the page scrolls down to a complete homepage with the visitor's name on it, the screen goes black for about 0.4 s, and then the light pretends to make it. The second time it goes old, new, old, new. The best moment on the page is given away and looks like a fault. It also breaks "shows cause and effect".
- **Cause:** `src/scenes/yours.ts` makes the new sheet visible as soon as its fonts are there, before the scroll has arrived and before the beam has its first angle.
- **Fixed looks like:** from the press until the beam's edge arrives, the visitor sees only the dark field, or the old sketch. No frame shows the new one ahead of the light, on a fast or a slow connection.

### MD-29, Blocker: the main button throws the visitor through the whole site, with up to 8 flashes a second
- **Where:** "Start your intake" on the first screen, every size. Also "Start the intake for ..." under the sketch, and the name "Faro" in the header.
- **Evidence:** `ja.jpg` (phone, 40 frames), `jb.jpg` (desktop, 28 frames). The page smooth-scrolls 14,459 px on the phone and 16,514 px on desktop in about 1.4 s. The peak is about 40,000 px a second on the phone.

| Link | Size | Most flashes in one second | Areas over three |
|---|---|---|---|
| Start your intake | 390x844 | 8 (second run: 7) | 113 of 133 (second run: 130) |
| Start your intake | 768x1024 | 5 | 60 of 408 |
| Start your intake | 1440x900 | 5 (first run: 4) | 23 of 735 |
| Start your intake | 1920x950 | 5 | 90 of 1,056 |
| Start the intake for ... | 390x844 | 6 | 127 of 133 |
| Start the intake for ... | 1440x900 | 3 | 0 |
| Faro, back to the top | 390x844 | 6 | 91 of 133 |
| Faro, back to the top | 1440x900 | 5 | 379 of 735 |

- **What is wrong:** the one click the page exists for answers with a strobe: lit lens, black, old website, black, bright counter, paper, form.
  - It is over the three flashes a second of WCAG 2.3.1 (level A), which `DESIGN.md` promises for everything on the page. On a phone it covers nearly the whole screen, from a single tap, not from the visitor's own scrolling.
  - It runs every scene past before the visitor has chosen to see one.
  - For comparison, hard one-way flicks from the top to the counter stay at 2 on the phone and 3 on desktop.
- **Fixed looks like:** links that cross scenes arrive without showing what lies between: an instant jump, or one calm change of light. No area flashes more than three times in a second.

### MD-30, Blocker: with reduced motion, the header disappears into the morning sky
- **Where:** reduced motion, 1440x900 at y=3700 to 4300, 390x844 at y=3600 to 4150.
- **Evidence:** `ch1.jpg`, `ch2.jpg`. Contrast of "Start your intake" against the sky behind it: 3.5 at y=3700, 1.9 at 4000, 1.04 at 4200 on desktop; 1.05 at 4050 on phone. "Faro" falls to 1.1.
- **What is wrong:** white letters on a white horizon, for about 600 px of scroll. This breaks "text contrast must hold at every point, including mid-transition". With normal motion it is fine: the picture stays pinned with its dark roof behind the header. Here the picture scrolls, and the roof scrolls away with it.
- **Fixed looks like:** at least 4.5 to 1 behind both header links at every scroll position with reduced motion.

## Majors

### MD-31, Major: the fixed header prints straight over the text that scrolls under it
- **Where and evidence:**
  - 1440x900, y=2960 to 3090 and 7450 to 8200: `hd.jpg`
  - 390x844, y=2560 to 2680, 5840 to 5940 and 6460 to 6890: `hp.jpg`
  - 390x844, y=14100 to 14370, "Start your intake" across the glass: `hq.jpg`
- **What is wrong:** "Faro" lies on "This is the website of a", on "Sailors know", on the name field, the rhythm, the trades and the button. On the phone "Start your intake" lies on the sentence about the flash. White on white, two texts at once, neither readable. On the cream button "Faro" has a contrast of 1.13. In scene 3 it lasts about 750 px on desktop, over the page's most important form. By day the header has its own ground and none of this happens.
- **Fixed looks like:** no scroll position where header letters and page letters overlap, day or night. The dark sky of the scene could stay behind the header, or the header could step aside.

### MD-32, Major: clicking the name field draws a box through its own label
- **Where:** scene 3, name field in use, 1440x900 and 390x844.
- **Evidence:** `focus-crop.png`, `focus-phone.png`.
- **What is wrong:** the focus frame cuts "Your business name" in half and sits against the rhythm line. Every visitor who types a name sees it for as long as they type. It turns the field, drawn as one line of light, into a plain form box at the moment of attention.
- **Fixed looks like:** a clear focus state that touches neither the label nor the rhythm, for example on the line itself.

## Minors

### MD-26, Minor (not fixed): racing down and up the opening can pass three flashes
- **Evidence:** scripted down, up, down, up, 0.45 s each, on the stills: 4 at 1440x900 (39 of 735 areas), 5 at 1920x950 (28 of 1,056 over three), 6 at 390x844 (51 of 133 over three). My count includes the headline and button passing by. Earlier rounds counted the lens alone on the phone and found 3.
- **Still minor:** it follows the visitor's own scrolling. `QUESTIONS.md` 9 names only laptops and desktops, so the phone is missing there.
- **Fixed looks like:** at most 3, or the owner's answer to question 9.

### MD-33, Minor (new): half a screen of pure black after the opening
- **Where:** 1440x900, y=1650 to 2125 (475 px, about five wheel notches); 390x844, y=1375 to 1750 (375 px). On the live lens, the desktop stretch is a little shorter.
- **Evidence:** `s1d.jpg`, `s1pd.jpg`. Between those positions no pixel outside the header changes.
- **What is wrong:** stillness is asked for, but here nothing says there is more to come. A busy owner can take it for the end of the page.
- **Fixed looks like:** the next line enters as the last light leaves, with at most about 200 px of black.

### MD-34, Minor (new): on a phone the person's correction is over in one short swipe
- **Where:** scene 5, 390x844.
- **Evidence:** `s5pd.jpg`. The pen starts at y=11740 and is done by 11980: 0.28 of a screen, against 0.62 on desktop. Later, from 12750 to 13050, scrolling changes nothing and the lower half of the screen is blank grey.
- **What is wrong:** the scene's main point, a person strikes out what the AI wrote, gets the least scroll, and an empty hold gets more.
- **Fixed looks like:** the pen gets at least half a screen on the phone, taken from the empty hold.

### MD-35, Minor (new): the day's total changes without a sign
- **Where:** scene 4, both sizes, when the slip lands.
- **Evidence:** `ctds.jpg` (frames at 2587 and 2653 ms), `total.png`. The stock bars glide and their figures turn bold. The total goes from €171.90 to €187.20 in one frame, unmarked, at the far side from where the slip landed.
- **What is wrong:** the brief asks that the visitor watches the total change. It is easy to miss.
- **Fixed looks like:** the total gets the same mark as the stock figures. No counting up.

## Checked and good

- **Strips, forwards and back:** scene 1 (28 frames each way on desktop, 25 on phone), the beam (33 and 31), dawn (26 and 25), the sheet of paper (44 and 41). The scroll-driven parts match in both directions. What differs is the lamp's own rhythm, short transitions still finishing, and rounding of a pixel.
- **The beam:** one turning edge, no jumps, exact in reverse.
- **Dawn:** the calmest change on the page, and the visitor's own light still flashes on the water.
- **The rhythm:** the lens and the marker under the name agree. Flashes start at least 1.4 s apart. The new rhythm starts about 0.8 s after typing stops. "Stop the light" works at once and starts again on request.
- **The counter:** the slip crosses in 0.95 s, then order and stock follow. Marking ready and restocking answer on both sides. An empty shelf shows on both sides.
- **The lamp at the end:** at 150, 400 and 1200 px a second on the phone, and 200 to 1500 on desktop, it goes out while the glass is in view (`lp.jpg`, `ld.jpg`).
- **Fast scrolling:** flings, End, Home, Page Up and Page Down leave no wrong state. Eight positions afterwards match the clean frames.
- **Resizing and rotating:** three window shapes at seven positions, and a rotated phone at seven. No sideways overflow, settled within 0.7 s. Pressing the sketch button repeatedly, scrolling away and resizing mid-sweep leave one clean sketch.
- **Reduced motion:** apart from MD-30 and MD-31, a composed still page. Nothing runs, and the sketch appears at once.
- **The form:** errors appear in place, the first wrong field gets the focus, and it says plainly that nothing was sent. Name and trade are carried over.
- **Errors:** none in any run.

VERDICT: FAIL
