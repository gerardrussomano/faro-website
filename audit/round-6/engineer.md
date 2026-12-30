# Engineering audit, stage D round 6

Auditor: faro-engineer. Judged: the frozen build in `/tmp/claude-0/s/385578251129/scratchpad/serve` (commit 1083f02). My own production build of a copy of the project is identical to it, file by file. A second build of that copy, with an endpoint on this machine, was used for the states of the form. Chromium, software WebGL, no GPU.
Scripts are in `/tmp/claude-0/s/385578251129/scratchpad/r6/en/` (many reused from my earlier rounds). Screenshots are in `/tmp/claude-0/s/385578251129/scratchpad/r6/en/shots/`; file names below are in that folder.
Scroll positions are `scrollY` in CSS pixels.

## Budgets

| Check | Limit | Measured | Result |
|---|---|---|---|
| Lighthouse mobile, Performance | 85+ | 96, 93, 91 (three runs, stills version, note 1) | pass |
| Lighthouse mobile, Accessibility | 95+ | 100, 100, 100 | pass |
| Lighthouse mobile, SEO | 95+ | 100, 100, 100 | pass |
| LCP, mobile | under 2.5 s | 0.8, 1.5, 0.8 s | pass |
| CLS, mobile | under 0.05 | 0.0005 in all three runs; 0 over a scroll of the whole page at 390; 0.0015 on a simulated 400 kbit/s line | pass |
| JavaScript before the 3D loads | under 150 KB gzipped | 65.7 KB (one file, 173,143 bytes raw). The lens is a separate 142.3 KB and was not fetched in any run on the stills | pass |
| Frame time during scroll, 95th percentile | under 20 ms on a real GPU | **not measured**. Renderer: ANGLE, Vulkan, SwiftShader | not measured |
| Console errors | zero | 0 at 17 window sizes and with WebGL off; live lens: one warning, no errors | pass |
| Broken links | zero | 0 (9 links: 6 to places on the page, 3 email); 157 referenced files, none missing | pass |
| Horizontal overflow | zero | 0 px at 17 sizes from 320 x 568 to 2560 x 1440 | pass |

Note 1. Lighthouse runs in software here, so the site chose its stills and never fetched three.js. The score of a phone that does run the lens is unknown. Total blocking time was 230 to 380 ms on a shared machine.

Other checks: Lighthouse desktop 100 / 100 / 100 / 100, LCP 0.3 s, CLS 0.005. `astro check` 0 errors, 0 warnings. `node --test` 35 of 35 pass. No request leaves the site's own address and no cookies are set.

## Earlier findings

| ID | Was | Now | What I measured this round |
|---|---|---|---|
| EN-01 | blocker | **fixed** | Header text never below 11.4:1 at 390, 768, 844 x 390, 1440 and 1920. Scanned every 35 px at four sizes, it takes no tap meant for a control. |
| EN-02 | blocker | **fixed** | Reduced motion: header never below 11.4:1 at 390 and 1440. |
| EN-03 | blocker | **fixed** | "Example business" is visible on the finished site for as long as the sheet stands still, at five sizes. It leaves only by scrolling off (`lab.jpg`). |
| EN-04 | major | **fixed** | At 200% zoom the body text and labels I measured grow 1.18 to 2 times. Only three large lines (54 to 86 px) grow less: 0.97 and twice 1.07 (`z200b.jpg`). |
| EN-05 | major | **fixed** | axe-core, 27 states: only the struck-out times in the practice sketch (3.03:1), which stand for unavailable times. |
| EN-06 | major | **fixed** | Every field shows its ring, clear of its label (`keys-1440.jpg`, `keys-390.jpg`). |
| EN-07 | minor | **fixed** | After an arrow key the lens slows down and glides out. |
| EN-08 | minor | **fixed** | Arrow Right took the value from 1 to 3. |
| EN-09 | minor | **fixed** | Enter without a trade: focus and message are at the trades. |
| EN-10 | minor | **fixed** | Script blocked: all fallbacks appear (`blocked-1440.jpg`, `blocked-390.jpg`). |
| EN-11 | minor | **fixed** | `50% Off $& $1 {name}` and HTML come through as typed. |
| EN-12 | minor | **fixed** | Label and button follow the sketch that is shown. |
| EN-13 | minor | **fixed** | Orders and restocking are announced. |
| EN-14 | minor | **fixed** | The footer is a landmark. The skip link lands on the form and the next stop is its first field. |
| EN-15 | minor | **fixed** | After sending: "Your answers have arrived.", header link gone. |
| EN-16 | minor | **fixed** | "Bakery or café" and the next circle are clearly apart at 360 and 390 (`keys-390.jpg`); the labels themselves are 8 px apart at the least. |
| EN-17 | minor | **fixed** | Endpoint without a privacy link: clear warning in the build. |
| EN-18 | blocker | **fixed** | Button on one line and six whole prices at 540 x 640, 540 x 700, 640 x 680, 690 x 720 and 768 x 1024. |
| EN-19 | minor | **fixed** | Script 3 and 5 s late at three sizes: the page ends with the sketch at 0 px. |
| EN-20 | minor | **fixed** | The chosen circle has a mark, buttons have an edge, the stock bars show (`forced-wide.jpg`, `forced-phone.jpg`). |
| EN-21 | minor | **fixed** | No two texts overlap in the counter at six sizes, also with a full basket. |
| EN-22 | minor | **fixed** | No page text under 12.5 px from 360 up. |
| EN-23 | minor | **fixed** | When copying is refused, the text appears in a box, selected, at six sizes (`refused.jpg`). What happens to the message above it is EN-37. |
| EN-24 | major | **fixed** | No empty box before or after a good copy, at six sizes (`mail2.jpg`). |
| EN-25 | minor | **fixed** | After a reload scene 3 has its name and trade back. Picking another trade keeps the name in the intake. |
| EN-26 | minor | **fixed** | All seven circles stand on the theme's own ground (`forced-wide.jpg`). |
| EN-27 | minor | **fixed** | "Stop the light" shows its focus as a cream field with dark letters (`ring.jpg`). |
| EN-28 | major | **fixed** | The bell covers no letter of "Rijschool Jan de Vries" at 66 phone sizes, nor of 12 names at 390 x 844. |
| EN-29 | minor | **fixed** | The ring of the cheeses stays clear of all words at six sizes (`ring.jpg`). |
| EN-30 | minor | **not fixed** | Fixed in round 5, back on wide windows. See below. |
| EN-31 | major | **fixed** | All six photographs, names and prices show at 540 x 640, 540 x 700, 640 x 680 and 690 x 720 (`tight-now.jpg`). The photographs leave at none of 240 window sizes. |
| EN-32 | major | **fixed** | Nothing is cut off at 11 widths from 540 to 884, each at heights from 600 to 1200 (`ipad.jpg`). All seven sketches are whole at 25 near-square sizes. |
| EN-33 | minor | **fixed** | The step is kept in all 15 turns in scene 5 (`rot.jpg`). What turning does to the red pen is EN-35. |
| EN-34 | minor | **fixed** | The whole message after copying is in view at six sizes (`mail2.jpg`). |

## Blockers

None.

## Majors

None.

## Minors

- **EN-30, not fixed: wider text spacing hides the names and prices of the example shop on wide windows (WCAG 1.4.12).**
  - **Where:** scene 2, once the light has passed, with the full spacing that guideline names (letters, words, lines and paragraphs). 1280 x 720, 1366 x 768, 1440 x 900, 1536 x 864 and 1920 x 1080.
  - **Evidence:** `sp2.jpg`. The last lines run 30 to 36 px under the black caption, so all six prices are gone and the names are cut in half. "wait." in the headline and the button run into the cheeses.
  - **Not affected:** 360, 390, 768 and 1024 wide keep all their words; at 844 x 390 the prices are 3 px short. With only letters and words wider, everything fits at every size.
  - **Probable cause:** `src/scenes/room.ts` accepts a smaller photograph as "fitting" (0.72 to 0.79) while the caption already covers the last lines. I read this in the code and did not prove it.
  - **Fixed:** all names, prices and the headline visible with that spacing at these sizes.
- **EN-35: after the window changes shape, the corrections in "We check" are gone.**
  - **Where:** scene 5, once the red pen has finished, until the site goes live. 390 x 844 at y 10725 and 10916 turned to 844 x 390; the same from 844 x 390 and from 768 x 1024. It also happens on a computer: 1440 x 900 at y 13586, made only 40 px less high.
  - **Evidence:** `pen2-turned.png`. The pen goes from 1 to 0 and stays there after 3 s and after scrolling 3 px. A fresh page at the same place shows it at 1. The draft stands there untouched, with every empty phrase in it, next to "crosses out the empty words and corrects the mistakes" and "It goes live."
  - **Why minor:** it takes a turn or resize in a short stretch, and it repairs itself after scrolling back about 120 px.
  - **Fixed:** after any change of shape the sheet shows the corrections that belong to that scroll position.
- **EN-36: the new dimming makes text unreadable for about a second after quick keys.**
  - **Where:** the day scenes. Three presses of the space bar 0.7 s apart at 1440 x 900: 56% of the light is still taken away when the page stops, 45% half a second later, 24% after a second. With reduced motion it is worse: 77%, 57% and 30%, at 390 and at 1440. Nine quick Tabs (one per 180 ms) with reduced motion at 390 also reach 80%.
  - **Evidence:** `lidt.jpg`, second picture: the shop, the button and the focus ring are almost invisible while the focus is on "Farm Cheddar". "Place the order" measured 1.29:1 while scrolling. The brief says "Text contrast must hold at every point, including mid-transition".
  - **Why minor:** it protects against flashing, it lifts by itself, and one Page Down, two Page Downs or the wheel at a normal pace dim nothing, or nothing you would notice (at most 17%, reduced motion).
  - **Fixed:** once the page stands still the text is readable within about 0.3 s, and moving the focus with Tab does not count as racing.
- **EN-37: on small phones the message about refused copying slides under the header.**
  - **Where:** the form, "Put my answers in an email", then "Copy my answers", when the browser refuses to copy.
  - **Evidence:** `refused.jpg`. The line "Your browser did not allow copying. Copy the text below yourself and send it to ..." runs from 29 to 102 px at 360 x 640, while the header covers the first 62 px, so its first line ("Your browser did not allow copying.") is hidden and the next is cut. At 375 x 667 it is just readable. At 844 x 390 it is wholly above the window (-125 to -79 px) and the top of the box is cut off too. At 360 x 740, 390 x 844 and 1440 x 900 it is in view.
  - **Why minor:** the text to copy is there and selected, and this only happens in browsers that refuse.
  - **Fixed:** the message and the start of the box are both visible below the header.

## What I tested and found in order

- **Name field:** nine odd names in all seven sketches at 360 x 640, including 60 letters without a space, emoji, accents, Vietnamese, stacked marks and HTML. HTML is shown as text and never runs. No name leaves its sketch (`names-360.jpg`). A 60 letter word without spaces becomes very small, as it must (3.4 px on the paper bag).
- **Form with my own endpoint:** empty, spaces only, bad address, 500, 422, blocked by the browser, dropped, no reply (gives up after 20 s), success. No false success, answers always kept, three quick attempts made one request. An `http://` endpoint elsewhere stops the build.
- **Intake by email:** the page says the answers only arrive when the visitor presses send. It refuses `anna@bakery,nl`, `anna@@bakery.nl` and `anna@bakery..nl`. Every email link was intercepted: no email was sent.
- **The counter:** six cheeses in one order, selling out, fetching more and marking as ready at six sizes. Sums and stock are right, nothing overlaps (`till.jpg`).
- **Keyboard:** 22 stops at 1440 and 390, 21 at 844 x 390 with reduced motion, in reading order, whole in the window and none under the header. The sketch, the order and the intake can all be done by keyboard.
- **Structure:** one h1, headings in order, every field has a name, regions named, no double ids.
- **Contrast in the pixels**, without the dimming of EN-36: whole page at 390, 768, 844 x 390, 1440 and 1920, and 390 and 1440 with reduced motion. The only low readings were words crossed out by the red pen, which is the point of that scene.
- **No mention of AI** in the page's text, labels or metadata.
- **WebGL off** by script and by browser flag, **lost graphics context, JavaScript off, script blocked:** stills and written fallbacks. Console errors only when I forced `?lens=live` with WebGL disabled.
- **Slow network:** first text at 1.1 s and everything loaded at 11.3 s on 400 kbit/s.
- **Reloading** keeps the place in the four scenes I tried, with and without a sketch.

## Not measured

- Frame time on a real GPU, and Lighthouse with the live lens (no GPU here).
- Real phones and tablets, screen readers and mail programs, Safari and Firefox. Only Chromium is installed.
- The number of flashes per second. I measured how much the page dims, not the flashes themselves.

Side effect of this audit: my builds and `astro check` ran in a copy with `node_modules` linked to the project, so Astro and Vite may have written cache files inside the project's `node_modules` (ignored by git). No project file was changed.

Counts: 0 blockers, 0 majors, 4 minors (EN-30, EN-35, EN-36, EN-37).

VERDICT: PASS
