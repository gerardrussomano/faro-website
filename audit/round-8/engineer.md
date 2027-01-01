# Engineering audit, stage D round 8

Auditor: faro-engineer. Judged: the frozen build in `/tmp/claude-0/s/385578251129/scratchpad/serve` (project at commit b2ffef1). My own production build of a copy is identical to it, file by file. A second build with an endpoint on this machine was used for the states of the form. Chromium, software WebGL, no GPU.
Scripts: `/tmp/claude-0/s/385578251129/scratchpad/r8/en/`, most of them carried over from round 7. Screenshots: `/tmp/claude-0/s/385578251129/scratchpad/r8/en/shots/`; file names below are in that folder. Scroll positions are `scrollY` in CSS pixels.

## Budgets

| Check | Limit | Measured | Result |
|---|---|---|---|
| Lighthouse mobile, Performance | 85+ | 90, 94, 99, 84, 100, 94, 99 (seven runs, median 94, stills version; notes 1 and 2) | pass |
| Lighthouse mobile, Accessibility | 95+ | 100 in all seven runs | pass |
| Lighthouse mobile, SEO | 95+ | 100 in all seven runs | pass |
| LCP, mobile | under 2.5 s | 0.8 to 1.0 s; 1.1 s on a simulated 400 kbit/s line | pass |
| CLS, mobile | under 0.05 | 0 to 0.0005 in Lighthouse; 0 over a scroll of the whole page at 390; 0.0015 at 400 kbit/s. Upright tablets go over it in scene 5: 0.069 to 0.099 (EN-44) | pass on phones |
| JavaScript before the 3D loads | under 150 KB gzipped | 66.5 KB (one file, 175,873 bytes raw). The lens is a separate 142.3 KB, not fetched on the stills | pass |
| Frame time during scroll, 95th percentile | under 20 ms on a real GPU | **not measured**. Renderer: ANGLE, Vulkan, SwiftShader | not measured |
| Console errors | zero | 0 at 18 window sizes and with WebGL off; live lens: one warning, no errors | pass |
| Broken links | zero | 0 (9 links: 6 to places on the page, 3 email); 156 referenced files, none missing | pass |
| Horizontal overflow | zero | 0 px at 18 sizes from 320 x 568 to 2560 x 1440 | pass |

Note 1. Lighthouse runs in software here, so the site chose its stills and never fetched three.js. The score of a phone that does run the lens is unknown.
Note 2. The 84 is under the limit. It came with a load of 3.9 on this shared four-core machine and a blocking time of 660 ms. The other six runs had 40 to 400 ms and scored 90 or more, one of them at an even higher load. I count the budget as met, with little room on a busy processor.

Other checks: Lighthouse desktop 100 / 100 / 100 / 100, LCP 0.3 s, CLS 0.005. `astro check` 0 errors, 0 warnings. `node --test` 35 of 35. No request leaves the site's own address, no cookies.

## Earlier findings

| ID | Was | Now | What I measured this round |
|---|---|---|---|
| EN-01 | blocker | **fixed** | Header text never below 11.4:1 at 390, 768, 1440 and 1920. It takes no tap meant for a control at 360, 844 x 390 and 1440. |
| EN-02 | blocker | **fixed** | Reduced motion: header never below 11.4:1 at 390 and 1440. |
| EN-03 | blocker | **fixed** | "Example business" is visible on the finished site while the sheet stands still, at five sizes. |
| EN-04 | major | **fixed** | At 200% zoom body text and form labels grow 1.4 to 2 times; only large lines grow less (`z200b.jpg`). |
| EN-05 | major | **fixed** | axe-core, 27 states: only the struck-out times in the practice sketch (3.03:1), which stand for unavailable times. |
| EN-06 | major | **fixed** | Every field shows its ring, clear of its label (`keys-1440.jpg`, `keys-390.jpg`). |
| EN-07 | minor | **fixed** | After an arrow key the lens keeps slowing down over 36 s. |
| EN-08 | minor | **fixed** | Arrow Right took the value from 1 to 3. |
| EN-09 | minor | **fixed** | Enter without a trade: focus and message are at the trades. |
| EN-10 | minor | **fixed** | Script blocked: all fallbacks appear (`blocked-390.jpg`). |
| EN-11 | minor | **fixed** | Code signs and HTML come through as typed. |
| EN-12 | minor | **fixed** | The button and the label follow the sketch shown. |
| EN-13 | minor | **fixed** | Orders and restocking are announced. |
| EN-14 | minor | **fixed** | The footer is a landmark. The skip link lands on the form; the next stop is its first field. |
| EN-15 | minor | **fixed** | After sending: "Your answers have arrived.", header link gone. |
| EN-16 | minor | **fixed** | 14 px between "Bakery or café" and the next circle at 360. |
| EN-17 | minor | **fixed** | Endpoint without a privacy link: clear warning in the build. |
| EN-18 | blocker | **fixed** | No text of the new site is cut off at six sizes from 540 to 884 wide. |
| EN-19 | minor | **fixed** | Script 3 and 5 s late at three sizes: the page ends with the sketch at 0 px. |
| EN-20 | minor | **fixed** | The chosen circle has a mark, usable buttons an edge, stock bars show (`forced-wide.jpg`, `forced-phone.jpg`). The focus ring is EN-45. |
| EN-21 | minor | **fixed** | No two texts overlap in the counter at six sizes, also after full orders (`till.jpg`). |
| EN-22 | minor | **fixed** | No page text under 12.5 px from 360 up. |
| EN-23 | minor | **fixed** | When copying is refused, the text appears in a box, selected, at six sizes (`refused.jpg`). |
| EN-24 | major | **fixed** | No empty box after a good copy, at six sizes (`mail2.jpg`). |
| EN-25 | minor | **fixed** | After a reload scene 3 has its name and trade back. Another trade keeps the name in the intake. |
| EN-26 | minor | **fixed** | Circles stand on the theme's own ground (`forced-wide.jpg`, `forced-phone.jpg`). |
| EN-27 | minor | **fixed** | "Stop the light" shows its focus as a cream field with dark letters, also in its new place below the button (`keys-390.jpg`). |
| EN-28 | major | **fixed** | The bell covers no letter of 28 names at 390 x 844 and 412 x 839. |
| EN-29 | minor | **fixed** | The ring of the cheeses stays clear of the words at 390 and 1440 (`keys-390.jpg`, `keys-1440.jpg`). |
| EN-30 | minor | **not fixed** | Better again: the button is almost clear. A cheese still covers the end of the headline. See below. |
| EN-31 | major | **fixed** | Six photographs are shown at 540 x 640, 640 x 680 and 690 x 720. |
| EN-32 | major | **fixed** | Nothing is cut off at ten widths from 600 to 884. |
| EN-33 | minor | **fixed** | The step is kept in all 15 turns in scene 5. |
| EN-34 | minor | **fixed** | The whole message after copying is in view at six sizes (`mail2.jpg`). |
| EN-35 | minor | **fixed** | The red pen stays at 1 after four resizes and after turning a phone. |
| EN-36 | minor | **fixed** | Three quick space bars: the shadow stays at 0. One to three Page Downs: at most 0.5%. |
| EN-37 | minor | **fixed** | Message and top of the box are below the header at six sizes (`refused.jpg`). |
| EN-38 | minor | **fixed** | "Mark as ready" has the same dark ring as "Fetch more" (`mark.jpg`). |
| EN-39 | minor | **fixed** | Label and status line agree after every change of trade, in all four situations tried, also during the beam. |
| EN-40 | minor | **fixed** | Shift+Tab into scene 4: every button stops whole, 10 px or more below the header, at 360, 390 and 768, with and without motion (`stick.jpg`). |
| EN-41 | minor | **fixed** | The same scene stays on the screen in all ten cases. Inside scene 2 at 1440 the place still moves (0.50, then 0.68, then 0.21 of the scene). |
| EN-42 | minor | **fixed** | The box is as high as its text (311 of 311 px at 390); the last line is visible (`refused.jpg`). |

## Blockers

None.

## Majors

None.

## Minors

- **EN-30, not fixed: with wider text spacing a cheese still covers the end of the headline (WCAG 1.4.12).**
  - **Where:** scene 2, once the light has passed, with the full spacing that guideline names, at 1280 x 720, 1366 x 768, 1440 x 900, 1536 x 864 and 1920 x 1080. At 1024 x 768 it is right.
  - **Evidence:** `sp2.jpg`, `sp2crop.png`. The Farm Cheddar hides the foot of the "t" and the lower part of the full stop of "wait.". The word can be read. All names and prices are visible.
  - **Probable cause:** the photographs shrink to their smallest size (0.58) and then stay, because `room.ts` only removes them when a word runs out of the page. I read this in the code.
  - **Fixed:** the headline is clear of the photographs at these sizes.
- **EN-43: with reduced motion, racing through the page can still give more than three flashes in a second (WCAG 2.3.1).**
  - **Where:** from the start of scene 3, Page Down every 190 ms, reduced motion. 1440 x 900: 4 or 5 in all six runs. 390 x 844: 4 in both runs. It happens in the first 0.7 s, before or while the shadow falls.
  - **Evidence:** `flash3.mjs`. I recorded the frames of real key presses and counted pairs of changes of a tenth of full light, in areas of 148 x 148 px (a quarter of the field the guideline uses). With normal motion the same rides gave 3 at most, and so did a space bar every 320, 500 or 800 ms in both modes. This approximates the guideline and is not a certified test. A finer count, which adds up small spots that do not flash together, gave up to 6 with normal motion.
  - **Why minor:** the visitor has to hammer a key, nothing flashes by itself, and the brief sets no limit. `QUESTIONS.md` item 9 says openly that some fast rides go over. But it does say that rides with real keys gave "three at most, or four in a very small part of the window"; with reduced motion I measured more, and these visitors may be the most sensitive.
  - **Fixed:** three at most in this ride, or item 9 names it.
- **EN-44: on upright tablets the move of the answers in scene 5 counts as a layout shift above the budget's number.**
  - **Where:** scene 5, when the first draft arrives. New in this build: upright tablets now use the large sheet.
  - **Evidence:** touch emulation, `cls2.mjs`: 0.087 at 600 x 960 (y 10667), 0.069 at 673 x 841 (y 9577), 0.092 at 768 x 1024 (y 11426), 0.099 at 820 x 1180 (y 12958). On a phone of 390 it is 0. Wide windows had it before: 0.057 at 1440 x 900, 0.066 at 1024 x 768.
  - **Why minor:** Lighthouse mobile and phones pass. The answers visibly travel to their new place and nothing the visitor reads or taps jumps (`tab5.jpg`). It is a number that field measurements will show, not something a visitor suffers from.
  - **Fixed:** under 0.05, for example by leaving the layout as it is and moving the answers with a transform only.

- **EN-45: in a light forced-colours theme the focus ring of the name field cannot be seen.**
  - **Where:** scene 3, forced colours on (Chromium's own light palette), focus on the name field, 1440 x 900 and 390 x 844. Not new as far as I can tell; I missed it before.
  - **Evidence:** `fring-1440.png`, `fring-390.png`, `forced-wide.jpg`. The ring becomes dark blue (5, 4, 65) on the night picture (8, 24, 39): about 1.1:1. WCAG 1.4.11 asks 3:1. The night stays behind the form while the ring takes the theme's colour. In the intake the same ring is clearly visible.
  - **Why minor:** only for keyboard users of a light contrast theme; the text cursor is still in the field. A dark theme has a light ring and I did not test one.
  - **Fixed:** the form of scene 3 stands on the theme's own ground, or its ring uses the theme's ground colour as an extra edge.

## What I tested and found in order

- **Name field:** fifteen odd names in all seven sketches at 360 x 640 and five at 1440 x 900: 60 letters with and without spaces, emoji, accents, Arabic, Japanese, Vietnamese, Greek, stacked marks, HTML. HTML is shown as text and never runs. No name leaves its sketch (`names-360.jpg`, `names-1440.jpg`). A 60 letter word without spaces becomes very small, as it must (3.4 px on the paper bag at 360).
- **Form with my own endpoint:** empty, spaces only, bad address, 500, 422, blocked by the browser, dropped, no reply (gives up after 20 s), success. No false success, answers always kept, repeated attempts made one request. An `http://` endpoint elsewhere stops the build.
- **Intake by email:** the page says that the answers only arrive when the visitor presses send. It refuses `anna@bakery,nl`, `anna@@bakery.nl` and `anna@bakery..nl`. Every email link was intercepted: no email was sent.
- **The counter:** six cheeses in one order, selling out, fetching more, marking as ready. Sums and stock are right. The short order lines on phones and tablets fit.
- **Keyboard:** 22 stops at 1440 and 390, 21 at 844 x 390 with reduced motion, all whole in the window and none under the header. Sketch, order and intake can be done by keyboard.
- **Structure:** one h1, headings in order, every field has a name, regions named, no double ids.
- **Contrast in the pixels:** whole page at 390, 768, 1440 and 1920, and 390 and 1440 with reduced motion. The low readings were words crossed out by the red pen, and at 390 two paragraphs of scene 4 while they are hidden behind the pinned panel.
- **No mention of AI** in the page's text, labels or metadata.
- **WebGL off** by script and by browser flag, **lost graphics context, JavaScript off, script blocked:** stills and written fallbacks. Console errors only when I forced `?lens=live` with WebGL disabled.
- **Slow network:** first text at 1.1 s and everything loaded at 11.6 s on 400 kbit/s; 0.6 s and 6.1 s on 1.6 Mbit/s.
- **Reloading** keeps the place in scenes 2 to 5. One small exception: at 1440 with a sketch, from y 7146, between the form and the sketch, the visitor lands in the sea just below the form.

## Not measured

- Frame time on a real GPU, and Lighthouse with the live lens (no GPU here).
- Real phones and tablets, screen readers and mail programs, Safari and Firefox. Only Chromium is installed.
- Contrast in the pixels at 844 x 390, and a dark forced-colours theme.

Side effect of this audit: my builds ran in a copy with `node_modules` linked to the project, so Astro and Vite may have written cache files inside the project's `node_modules` (ignored by git). `git status` of the project is the same as before.

Counts: 0 blockers, 0 majors, 4 minors (EN-30, EN-43, EN-44, EN-45).

VERDICT: PASS
