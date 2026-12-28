# Engineering audit, stage D round 2

Auditor: faro-engineer. Judged: the frozen build in `scratchpad/serve` (commit a76836d). My own production build of a copy of the project is byte for byte identical to it. A second build of that copy, with an endpoint on this machine, was used for the states of the form. Chromium 1243, software WebGL, no GPU.
Screenshots and scripts: `/tmp/claude-0/s/385578251129/scratchpad/r2/en/` (paths below that start with `shots/` are in that folder).
Scroll positions are `scrollY` in CSS pixels, without a sketch made in scene 3 unless stated.

## Budgets

| Check | Limit | Measured | Result |
|---|---|---|---|
| Lighthouse mobile, Performance | 85+ | 97, 96, 99 (three runs, stills version, see note 1) | pass |
| Lighthouse mobile, Accessibility | 95+ | 97 in all three runs (see note 2) | pass |
| Lighthouse mobile, SEO | 95+ | 100 in all three runs | pass |
| LCP, mobile | under 2.5 s | 0.8, 0.8, 1.0 s | pass |
| CLS, mobile | under 0.05 | 0 in all three runs; 0.0015 on a simulated 400 kbit/s line | pass |
| JavaScript before the 3D loads | under 150 KB gzipped | 62.1 KB (one file, 162,694 bytes raw). The lens is a separate 142.3 KB, fetched after load and only when there is a real graphics chip | pass |
| Frame time during scroll, 95th percentile | under 20 ms on a real GPU | **not measured**. Renderer: ANGLE, Vulkan, SwiftShader | not measured |
| Console errors | zero | 0 at 19 window sizes, in reduced motion, with WebGL off, and with the live lens (warnings only) | pass |
| Broken links | zero | 0 (7 links; both page targets exist, the rest are email links); 147 referenced files, none missing | pass |
| Horizontal overflow | zero | 0 px at 19 sizes from 320 x 568 to 2560 x 1440, with an 80 letter word in all seven sketches, and at 400% zoom | pass |

Note 1. Lighthouse runs in software here, so the site chose its stills and never fetched three.js. I tried a run with `?lens=live`; it did not finish in 90 seconds. The score of a phone that does run the lens is unknown.
Note 2. The missing points are one contrast failure on the caption of scene 2. Lighthouse assumes a white background there. In the pixels the caption never drops below 6.2:1, so I count it as a false alarm.

Other checks: `astro check` 0 errors, 0 warnings. `node --test` 34 of 34 pass. Lighthouse desktop 100 / 97 / 100 / 100.

## Earlier findings

| ID | Was | Now | What I measured |
|---|---|---|---|
| EN-01 | blocker | **fixed** | The header has a ground. Over the whole page at 1440, 390, 360, 768, 1920, 2560 and 844 x 390 its text never has more than 2% of its area below the minimum. Controls disappear before they reach it, and its hit area ends where the ground does (`shots/taps.png`). |
| EN-02 | blocker | **fixed** | Reduced motion, whole page at 1440, 390 and 360: lowest contrast in the header 11.1:1. |
| EN-03 | blocker | **fixed** | "Example business" stands on the sheet and on the finished site in all four states (`shots/golive1440.jpg`, `shots/golive390.jpg`). It only leaves by scrolling off with the sheet. |
| EN-04 | major | **fixed** | Smallest text on the page itself 13 px at 360 and 390, 12.5 px at 844 x 390. Cheese names are never smaller than their prices and grow 1.7 times at 200% zoom. What is left is in EN-22. |
| EN-05 | major | **fixed** | axe-core: no contrast failure in the shop sketch. Only the struck-out times in the practice sketch remain (3.03:1), which stand for unavailable times and are exempt. |
| EN-06 | major | **fixed** | The ring clears the label by 4.1 to 8.8 px in all fields at 390 and 1440 (`shots/rings.png`). |
| EN-07 | minor | **fixed** | After a drag or an arrow key the lens stays where it was left (0.1 to 0.2 degrees in 10 s, against 25 before). |
| EN-08 | minor | **fixed** | Arrow Right raises the value. |
| EN-09 | minor | **fixed** | Both messages stand at their own question, are in view at four sizes, and the name field is marked invalid and linked to its message. |
| EN-10 | minor | **fixed** | With the script blocked all fallbacks appear and the sketch form is not shown (`shots/blocked.jpg`). A press before the script arrives no longer reloads the page. That case has a new, smaller problem: EN-19. |
| EN-11 | minor | **fixed** | `50% Off $& $1 {name}` is shown literally. Both name fields hold 80 characters. |
| EN-12 | minor | **fixed** | Label and button follow the sketch that is shown. An emptied name gives "Start the intake form". |
| EN-13 | minor | **fixed** | The basket line and "Sending your answers" are live regions. |
| EN-14 | minor | **fixed** | The footer is a landmark. The skip link goes to the intake and the next stop is its first field. |
| EN-15 | minor | **fixed** | After sending, the heading reads "Your answers have arrived." and the header link is gone (`shots/forms.png`). |
| EN-16 | minor | **fixed** | 14 px between "Bakery or café" and the next circle at 360. The hint fits its field at eight sizes. |
| EN-17 | minor | **fixed** | A build with an endpoint and no privacy link prints a clear warning. |

## Blockers

### EN-18, blocker: on tablets the "good" website of scene 2 is visibly broken
- **Where:** scene 2, every upright window I measured from 560 x 900 to 1024 x 1366 that is clearly taller than wide: 560 x 900, 600 x 960, 700 x 1000, 744 x 1133, 768 x 1024, 768 x 1100, 800 x 1280, 820 x 1180, 912 x 1368, 1024 x 1366. That covers the usual tablets held upright. At 768 x 1024 it is on screen from about y 4096, when the light reaches the button, to y 5883. Also with reduced motion. Phones (320 to 520 wide), windows wider than tall and nearly square ones (900 x 1000, 1000 x 1000, 1024 x 1100) are fine.
- **Evidence:** `shots/new-768x1024.png`, `shots/newtablets.png`, `shots/new-768-reduced.png`. The dark button reads "Order online, collect in the". The word "shop" wraps to a second line (the button is 82 px high instead of about 50) and the Farm Cheddar covers it. "Closed Sunday and Monday" wraps as well.
- **Also, at 768 x 1024 only:** the prices of the bottom three cheeses (€7.90, €6.50, €5.60) stick out 11 px below the site and are cut through the middle by the caption bar.
- **Why a blocker:** it is broken, on the one picture that has to prove Faro's work. The brief asks for "same business, same information, excellent design", and here information is missing. An owner on a tablet sees a web designer's showcase with a covered button and cut prices.
- **Cause seen in the styles:** in the tablet rule of `NewSite.astro` (lines 74 to 80) the opening hours and the button share one row, the button may wrap, and the cheeses are pulled up 36 units over that row.
- **Fixed:** at every size from 560 to 1024 wide the button is on one line or fully visible on two, no cheese covers a word, and all six prices are whole above the caption.

## Majors

None.

## Minors

- **EN-19, after a press before the script has arrived, the page does not go to the sketch.** With the script 3.5 to 5 s late (it took 8.8 s on a simulated 400 kbit/s line) I typed a name, picked a trade and pressed "Sketch my homepage". Nothing happens until the script starts, and then the sketch is made but the page does not move to it: its top stays at 524 px of 844 (390 wide) and 575 px of 900 (1440 wide), or wholly below the window, depending on where the visitor was. With the script on time the page scrolls to it. `shots/late3-4000.jpg` against `shots/late3-0.jpg`. Fixed: the page also goes to the sketch in this case.
- **EN-20, with the contrast themes of Windows the chosen answer cannot be seen.** With forced colours on, "Restaurant" and "A website" are chosen but every circle looks empty, in scene 3 at both widths and in the intake at 390. The buttons lose their edge and the stock bars vanish. The choice itself still works and screen readers hear it. `shots/forced.png`. Fixed: the chosen circle has a mark made of a border or a system colour.
- **EN-21, tight spots.** In the counter "Farm Cheddar" ends 5.3 px before "Alpine" at 360 x 640, 5.8 px at 360 x 740 and 8.7 px at 844 x 390 (`shots/360x640-counter.png`), so they read as one name. With the wider text spacing of WCAG 1.4.12 they overlap at 390 (`shots/spacing-390.png`). At 320 they overlap by 8 px, which is below the range asked. In the sketches at 1024 x 768 "The wiring" stops 9 px before "Ask for a quote", and the full stop of "collect it in the morning." touches a bun (`shots/crop.png`). Fixed: at least 10 px between names, also with wider spacing, and clear air around the button and the bread.
- **EN-22, small print and zoom, what is left of EN-04.** At 360 x 640 "See the whole shop" in the shop sketch is 10.7 px and "Book this time" in the practice sketch 11.3 px. At 400% zoom of a 1440 x 900 window the sheet of scene 5 is 205 px high while its draft needs 246: the last line is cut and the two handwritten notes are never seen (`shots/tab.jpg`, bottom row). Fixed: 12.5 px or more, and a sheet that grows with its text.
- **EN-23, if copying is refused the answers cannot be taken along in one go.** The intake goes by the visitor's own email program for now, and "Copy my answers" is the way out for people without one. When the browser refuses, the page says "You can write to studexconsulting@gmail.com yourself." and leaves the visitor to copy up to eight fields one by one (`shots/mail-390-copied.png`; my browser refused at 390 because I had not given permission). Fixed: in that case show the finished text in a box that can be selected.

## What I tested and found in order

- **Intake by email (the client's change of 28 December):** the address is studexconsulting@gmail.com, subject and body carry every answer, and HTML, quotes, percent signs, line breaks, emoji and half an emoji survive. Empty and wrong fields are caught first. The page never claims anything was sent: "They only reach us when you press send there." No email was sent.
- **Form with an endpoint:** empty, spaces only, bad address, 500, 422, blocked by the browser, dropped, no reply, success. No false success, answers always kept, three quick attempts made one request. An `http://` endpoint elsewhere stops the build.
- **No mention of AI** in the text, labels, metadata or scripts of the build.
- **Keyboard:** 21 stops at 1440 and at 390, in reading order, each with a visible 3 px ring, none under the header. Back and Forward return to the right place, also after the header link. A direct link to `#intake` lands on the form.
- **Structure:** one h1, headings in order, regions named, footer exposed. axe-core reports no violation in four states of the page, on desktop, phone and reduced motion.
- **Contrast in the pixels:** whole page at 1440 and 390, and 390 with reduced motion. No readable text below its minimum. The few low readings were words already hidden behind the header or the sheet.
- **Name field:** odd names in seven sketches at 1440 and 360: 60 letters without a space, emoji, HTML, Arabic, code signs, one emoji. HTML is shown as text and never runs. One oddity at 360, too rare to list and unchanged: in "Something else" a large emoji covers the word above it.
- **Fast hands:** four sketches within 1.2 s plus two resizes leave one correct sketch. Turning a phone keeps the layout.
- **WebGL off** (by script and by browser flag), **lost graphics context, JavaScript off:** stills and written fallbacks, no errors.
- **Slow network:** first text at 1.0 s and everything loaded at 8.9 s on 400 kbit/s with 400 ms delay and a slowed processor.

Two notes, not counted. Without `SITE_URL` the build has no preview picture for shared links and says nothing about it; `QUESTIONS.md` item 8 lists it as open. In `src/scenes/yours.ts` line 84 the call `lamp.hold(true)` has slipped behind a `//` and never runs. I saw no effect, because the lens is off the screen while the beam draws.

## Not measured

- Frame time on a real GPU, and Lighthouse with the live lens (no GPU here).
- Real screen readers, real mail programs, Safari and Firefox. Only Chromium is installed.
- Flashing light during very fast scrolling (`QUESTIONS.md` item 9). I did not check that number.

Side effect of this audit: my builds ran in a copy with `node_modules` linked to the project, so Astro wrote cache files into the project's `node_modules/.astro` (ignored by git). No project file was changed.

Counts: 1 blocker, 0 majors, 5 minors.

VERDICT: FAIL
