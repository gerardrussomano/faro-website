# Engineering audit, stage D round 5

Auditor: faro-engineer. Judged: the frozen build in `/tmp/claude-0/s/385578251129/scratchpad/serve` (commit 24ad6f8). My own production build of a copy of the project is identical to it, file by file. A second build of that copy, with an endpoint on this machine, was used for the states of the form. Chromium, software WebGL, no GPU.
Scripts are in `/tmp/claude-0/s/385578251129/scratchpad/r5/en/`. Screenshots are in `/tmp/claude-0/s/385578251129/scratchpad/r5/en/shots/`; file names below are in that folder.
Scroll positions are `scrollY` in CSS pixels.

## Budgets

| Check | Limit | Measured | Result |
|---|---|---|---|
| Lighthouse mobile, Performance | 85+ | 92, 92, 95 (three runs, stills version, note 1) | pass |
| Lighthouse mobile, Accessibility | 95+ | 100, 100, 100 | pass |
| Lighthouse mobile, SEO | 95+ | 100, 100, 100 | pass |
| LCP, mobile | under 2.5 s | 0.8, 0.8, 0.8 s | pass |
| CLS, mobile | under 0.05 | 0.0005 in all three runs; 0 over a scroll of the whole page at 390; 0.0015 on a simulated 400 kbit/s line | pass |
| JavaScript before the 3D loads | under 150 KB gzipped | 65.4 KB (one file, 172,340 bytes raw). The lens is a separate 142.3 KB and was not fetched in any run on the stills | pass |
| Frame time during scroll, 95th percentile | under 20 ms on a real GPU | **not measured**. Renderer: ANGLE, Vulkan, SwiftShader | not measured |
| Console errors | zero | 0 at 18 window sizes, in reduced motion, with WebGL off, and with the live lens (one warning) | pass |
| Broken links | zero | 0 (9 links: 6 to places on the page, 3 email); 156 referenced files, none missing | pass |
| Horizontal overflow | zero | 0 px at 18 sizes from 320 x 568 to 2560 x 1440 | pass |

Note 1. Lighthouse runs in software here, so the site chose its stills and never fetched three.js. The score of a phone that does run the lens is unknown. Other auditors were using the machine, which lowers these scores rather than raising them (total blocking time 270 to 360 ms).

Other checks: Lighthouse desktop 100 / 100 / 100 / 100, LCP 0.4 s, CLS 0.005. `astro check` 0 errors, 0 warnings. `node --test` 35 of 35 pass. No request leaves the site's own address and no cookies are set.

## Earlier findings

| ID | Was | Now | What I measured this round |
|---|---|---|---|
| EN-01 | blocker | **fixed** | Header text never below 11.5:1 at 390, 768, 844 x 390, 1440 and 1920. Scanned every 35 px at four sizes, it never takes a tap meant for a control. |
| EN-02 | blocker | **fixed** | Reduced motion: header never below 11.6:1 at 390 and 1440. |
| EN-03 | blocker | **fixed** | The label is on the finished site for as long as it stands still, at six sizes. It only leaves by scrolling off with the sheet. |
| EN-04 | major | **fixed** | At 200% zoom the running text in scenes 2, 4 and 5 grows 1.18 to 2 times (`z200b.jpg`). |
| EN-05 | major | **fixed** | axe-core, 27 states: only the struck-out times in the practice sketch (3.03:1), which stand for unavailable times. |
| EN-06 | major | **fixed** | Every field shows its ring, clear of its label (`keys-1440.jpg`, `keys-390.jpg`). |
| EN-07 | minor | **fixed** | After an arrow key the lens glides out and stays there (0.187 for the last 15 s). |
| EN-08 | minor | **fixed** | Arrow Right took the value from 1 to 3. |
| EN-09 | minor | **fixed** | Enter without a trade: focus and message are at the trades. |
| EN-10 | minor | **fixed** | Script blocked: all fallbacks appear (`blocked-1440.jpg`, `blocked-390.jpg`). |
| EN-11 | minor | **fixed** | Names are inserted literally. `A&B "Quotes" 'n' <3` and HTML come through as typed. |
| EN-12 | minor | **fixed** | Label and button follow the sketch that is shown, also after four sketches in a second. |
| EN-13 | minor | **fixed** | Orders, basket and restocking are announced. |
| EN-14 | minor | **fixed** | The footer is a landmark. The skip link lands on the form and the next stop is its first field. |
| EN-15 | minor | **fixed** | After sending: "Your answers have arrived.", header link gone. |
| EN-16 | minor | **fixed** | 14 px between "Bakery or café" and the next circle at 360. |
| EN-17 | minor | **fixed** | Endpoint without a privacy link: clear warning in the build. |
| EN-18 | blocker | **fixed** | Button on one line and six whole prices at the phone sizes it was about. What happens in near-square windows is EN-31. |
| EN-19 | minor | **fixed** | Script 3 and 5 s late at three sizes: the page ends with the sketch at 0 px. |
| EN-20 | minor | **fixed** | The chosen circle has a mark, buttons have an edge, the stock bars show (`forced-wide.jpg`, `forced-phone.jpg`). |
| EN-21 | minor | **fixed** | The smallest gap between two names on the shop's new site is 18 px at 360. |
| EN-22 | minor | **fixed** | No text under 12.5 px in any of the seven sketches at 360 x 640 and 390 x 844. Near-square windows are EN-32. |
| EN-23 | minor | **fixed** | When copying is refused, the text appears in a box, selected and in view at 390 and 360 (`mail-390-copied.png`). |
| EN-24 | major | **fixed** | No empty box before or after a good copy, at six sizes (`mail2.jpg`). |
| EN-25 | minor | **fixed** | After a reload scene 3 has its name and trade back. Picking another trade keeps the name in the intake. |
| EN-26 | minor | **fixed** | With a light contrast theme all seven circles stand on the theme's own ground (`forced-wide.jpg`). |
| EN-27 | minor | **fixed** | "Stop the light" shows its focus as a cream field with dark letters (`ring.jpg`). |
| EN-28 | major | **fixed** | The bell covers no letter of "Rijschool Jan de Vries" at 126 phone sizes (360 to 430 wide, 620 to 920 high), nor of 28 names at 360 x 740 and 412 x 839. |
| EN-29 | minor | **fixed** | The ring of the cheeses stays clear of all words at six sizes (`ring.jpg`). |
| EN-30 | minor | **fixed** | With the wider spacing all six names and prices and the sentence in scene 5 are visible at four sizes (`spacing2.jpg`). The way it was fixed caused EN-31. |

## Blockers

None.

## Majors

### EN-31, major: in near-square windows the shop's new website loses all its cheeses
- **Where:** scene 2, once the light has passed, with ordinary text settings. Seen at 540 x 640 (y 3157), 640 x 680 (y 3375) and 690 x 720 (y 3578).
- **Evidence:** `tight-now.jpg`, single pictures `tight-now-540x640.png`, `tight-now-640x680.png`, `tight-now-690x720.png`. All six photographs are gone. What is left is a small headline at the top, about half a sheet of empty green, and the opening hours, the button and the names pushed together at the bottom, with the button touching "Aged Gouda".
- **Which windows:** a band of heights at every width from 500 to 750. 540 wide from 605 to 715 high, 640 from 610 to 720, 690 from 660 to 725, 720 from 690 to 725. Also 568 x 320 (`tight-568x320.png`). Those are the shapes of an unfolded folding phone or a browser window on half of a small laptop screen. I had no such device to check. Ordinary phones, upright tablets and laptops are not affected.
- **Why major:** this scene is the proof on which the page rests: "same business, same information, excellent design". Here the light replaces the old site with a half-empty page about cheese without cheese, and the old site looks like the better one. It is inside the range of 360 to 2560 that the brief names. No words are lost, so it is not a blocker.
- **Cause:** `src/scenes/room.ts`, new in this build for EN-30, removes the photographs as soon as one line falls below the edge. In these windows the last row of prices already fell 2 to 21 px below it, without any special setting. That older fault was in the round 4 build too (`tight-r4.jpg`: the last prices cut off), and I missed it then.
- **Fixed:** with ordinary text settings the six photographs, names and prices are all visible at every size from 480 to 900 wide and 480 to 900 high.

### EN-32, major: the "Shop" sketch is cut off on upright tablets
- **Where:** scene 3, trade "Shop", after "Sketch my homepage". Seen at 768 x 954 (y 7056) and 600 x 760 (y 5738), with motion and with reduced motion.
- **Evidence:** `ipad.jpg`, `ipad-768x954.png`, `ipad-600x760.png`, `t954.jpg`. The button reads "See the w", the opening hours and the street run off the right edge, and the list on the left is broken into one word per line ("The / one / people / ask / for").
- **Which windows:** 768 wide from 800 to 960 high (worst 73 px cut off), 810 wide from 820 to 1000, 820 wide from 780 to 1000, 834 wide from 840 to 1020, 600 wide from 660 to 780. As far as I know, 768 x 954 is what Safari leaves on an iPad with a 768 x 1024 screen. At the full 768 x 1024 the sketch is right, which is why the earlier rounds did not see it. In narrower windows of the same shape the button's letters also shrink to 8.6 px (540 x 640).
- **Why major:** this is the visitor's own name on a visibly broken homepage, for the trade "Shop", which many small businesses will pick. The other six sketches are in order at 768 x 954 and 820 x 960.
- **Cause:** not new. In `src/sketches/Sketches.astro`, lines 136 and 140, the two columns beside the bag get what is left of the width after the height of the window (`50cqw - 42cqh`). Just below the shape where the upright version takes over (line 163), almost nothing is left.
- **Fixed:** all words and the button whole, with the same margin left and right, at every size from 540 to 900 wide and 600 to 1200 high.

## Minors

- **EN-33, turning a phone or tablet in scene 5 throws the visitor to its end.** 390 x 844 at y 9376 ("You answer.") turned to 844 x 390 lands at y 6691 on "It goes live.". The same happens from every step, and from 768 x 1024 to 1024 x 768 from most of them. Up to three steps are skipped. Turning from wide to upright keeps the place, and so do the other scenes. In the round 4 build the place was kept here too. See `rot.jpg`. Cause: on wide screens `[data-work]` no longer has a box of its own (`display: contents` in `How.astro`), so `src/scenes/place.ts` cannot find the place it remembered. Fixed: after turning, the same step is shown.
- **EN-34, on phones the message after copying is cut off.** After "Put my answers in an email", then "Copy my answers": the line "Copied. Now paste them in an email / to studexconsulting@gmail.com." runs to 860 px in a window of 844 (390 x 844), to 656 of 640 (360 x 640) and to 405 of 390 (844 x 390). The second line, with the address, is below the edge. See `mail2.jpg`, `m2-390-b.png`. The address is also in the sentence above, so nobody gets stuck. Fixed: the whole message comes into view.

## What I tested and found in order

- **Name field:** eight odd names in all seven sketches at 360 x 640, including 60 letters without a space, emoji, accents, Arabic, Japanese and HTML. HTML is shown as text and never runs. No name leaves the button or its sketch (`names-360.jpg`).
- **The new message when somebody taps in the sketch** fits under the sketch at 360, 390, 1024 and 1440, also with a 60 letter name. On a phone on its side it appears below the window, because the sketch is taller than the window there.
- **Form with my own endpoint:** empty, spaces only, bad address, 500, 422, blocked by the browser, dropped, no reply (gives up after 20 s), success. No false success, answers always kept, three quick attempts made one request. An `http://` endpoint elsewhere stops the build.
- **Intake by email:** address, subject and body carry every answer, including HTML, quotes, percent signs, line breaks and emoji. The page never claims anything was sent. The stricter check refuses `anna@bakery,nl`, `anna@@bakery.nl` and `anna@bakery..nl` and accepts five ordinary forms of address that I tried. Every email link was intercepted: no email was sent.
- **The counter:** six cheeses in one order, selling out, fetching more and marking as ready at six sizes. Sums and stock are right, nothing overlaps.
- **Keyboard:** 22 stops at 1440, 390 and 844 x 390, in reading order, each with a visible focus, whole in the window and none under the header. The sketch, the order and the intake can all be done by keyboard.
- **Structure:** one h1, headings in order, every field has a name, regions named, no double ids.
- **Contrast in the pixels:** whole page at 390, 768, 844 x 390, 1440 and 1920, and 390 and 1440 with reduced motion. The low readings that remained with the page at rest were words crossed out by the red pen, which is the point of that scene. The red pen itself is 6.0:1.
- **No mention of AI** in the HTML, labels or metadata of the build.
- **WebGL off** by script and by browser flag, **lost graphics context, JavaScript off, script blocked:** stills and written fallbacks. Console errors only when I forced `?lens=live` with WebGL disabled.
- **Slow network:** first text at 1.1 s and everything loaded at 11.4 s on 400 kbit/s with 400 ms delay.
- **Reloading** keeps the place in every scene, and with a sketch on the screen it returns to the form with the name still in it.
- **Fast scrolling:** four and six Page Downs, the space bar and 60 wheel steps do not bring up the cover. A race of 40 large wheel steps does, for about 2 s, and it lifts by itself.

## Not measured

- Frame time on a real GPU, and Lighthouse with the live lens (no GPU here).
- Real tablets, folding phones, screen readers and mail programs, Safari and Firefox. Only Chromium is installed.
- The number of flashes per second (`QUESTIONS.md` item 9 says there were never more than three). I tested when the cover appears, not the flashes themselves.

Side effect of this audit: my builds and `astro check` ran in a copy with `node_modules` linked to the project, so Astro and Vite may have written cache files inside the project's `node_modules` (ignored by git). No project file was changed.

Counts: 0 blockers, 2 majors, 2 minors.

VERDICT: FAIL
