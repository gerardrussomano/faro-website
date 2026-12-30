# Engineering audit, stage D round 7

Auditor: faro-engineer. Judged: the frozen build in `/tmp/claude-0/s/385578251129/scratchpad/serve` (project at commit d20ba1c). My own production build of a copy of the project is identical to it, file by file. A second build of that copy, with an endpoint on this machine, was used for the states of the form. Chromium, software WebGL, no GPU.
Scripts are in `/tmp/claude-0/s/385578251129/scratchpad/r7/en/` (many reused from my earlier rounds). Screenshots are in `/tmp/claude-0/s/385578251129/scratchpad/r7/en/shots/`; file names below are in that folder.
Scroll positions are `scrollY` in CSS pixels.

## Budgets

| Check | Limit | Measured | Result |
|---|---|---|---|
| Lighthouse mobile, Performance | 85+ | 85, 93, 92, 94, 96 (five runs, stills version, notes 1 and 2) | pass |
| Lighthouse mobile, Accessibility | 95+ | 100 in all five runs | pass |
| Lighthouse mobile, SEO | 95+ | 100 in all five runs | pass |
| LCP, mobile | under 2.5 s | 0.8 s in all five runs | pass |
| CLS, mobile | under 0.05 | 0 to 0.0005; 0 over a scroll of the whole page at 390; 0.0015 on a simulated 400 kbit/s line (note 3) | pass |
| JavaScript before the 3D loads | under 150 KB gzipped | 65.8 KB (one file, 173,988 bytes raw). The lens is a separate 141.6 KB and was not fetched in any run on the stills | pass |
| Frame time during scroll, 95th percentile | under 20 ms on a real GPU | **not measured**. Renderer: ANGLE, Vulkan, SwiftShader | not measured |
| Console errors | zero | 0 at 17 window sizes and with WebGL off; live lens: one warning, no errors | pass |
| Broken links | zero | 0 (9 links: 6 to places on the page, 3 email); 156 referenced files, none missing | pass |
| Horizontal overflow | zero | 0 px at 17 sizes from 320 x 568 to 2560 x 1440 | pass |

Note 1. Lighthouse runs in software here, so the site chose its stills and never fetched three.js. The score of a phone that does run the lens is unknown.
Note 2. The 85 was the first run, with a total blocking time of 580 ms on a shared machine. I ran it twice more: 94 and 96, with 280 and 220 ms.
Note 3. The budget is for mobile. On wide windows, scrolling the whole page gives 0.057 at 1440 x 900, 0.050 at 1920 x 1080 and 0.066 at 1024 x 768. Nearly all of it is one moment in scene 5, when the answers move up to make room for the draft. That is an intended, animated move, so I do not count it as a finding.

Other checks: Lighthouse desktop 100 / 100 / 100 / 100, LCP 0.3 s, CLS 0.005. `astro check` 0 errors, 0 warnings. `node --test` 35 of 35 pass. No request leaves the site's own address and no cookies are set.

## Earlier findings

| ID | Was | Now | What I measured this round |
|---|---|---|---|
| EN-01 | blocker | **fixed** | Header text never below 11.4:1 at 390, 768, 844 x 390, 1440 and 1920. It takes no tap meant for a control at four sizes. |
| EN-02 | blocker | **fixed** | Reduced motion: header never below 11.4:1 at 390 and 1440. |
| EN-03 | blocker | **fixed** | "Example business" is visible on the finished site while the sheet stands still, at five sizes (`lab.jpg`). |
| EN-04 | major | **fixed** | At 200% zoom body text and labels grow 1.18 to 2 times. Only large lines grow less (`z200b.jpg`). |
| EN-05 | major | **fixed** | axe-core, 27 states: only the struck-out times in the practice sketch (3.03:1), which stand for unavailable times. |
| EN-06 | major | **fixed** | Every field shows its ring, clear of its label (`keys-1440.jpg`, `keys-390.jpg`). |
| EN-07 | minor | **fixed** | After an arrow key the lens keeps slowing down over 36 s and does not pick up speed again. |
| EN-08 | minor | **fixed** | Arrow Right took the value from 1 to 3. |
| EN-09 | minor | **fixed** | Enter without a trade: focus and message are at the trades. |
| EN-10 | minor | **fixed** | Script blocked: all fallbacks appear (`blocked-1440.jpg`, `blocked-390.jpg`). |
| EN-11 | minor | **fixed** | Code signs and HTML come through as typed. |
| EN-12 | minor | **fixed** | The visible button and the label on the sketch follow the sketch shown. What the announcement says is EN-39. |
| EN-13 | minor | **fixed** | Orders and restocking are announced. |
| EN-14 | minor | **fixed** | The footer is a landmark. The skip link lands on the form and the next stop is its first field. |
| EN-15 | minor | **fixed** | After sending: "Your answers have arrived.", header link gone. |
| EN-16 | minor | **fixed** | 14 px between "Bakery or café" and the next circle at 360. |
| EN-17 | minor | **fixed** | Endpoint without a privacy link: clear warning in the build. |
| EN-18 | blocker | **fixed** | No text of the new site is cut off at 15 widths from 540 to 884. |
| EN-19 | minor | **fixed** | Script 3 and 5 s late at three sizes: the page ends with the sketch at 0 px. |
| EN-20 | minor | **fixed** | The chosen circle has a mark, buttons have an edge, the stock bars show (`forced-wide.jpg`, `forced-phone.jpg`). |
| EN-21 | minor | **fixed** | No two texts overlap in the counter at 360, 390, 768 and 844, also after full orders. |
| EN-22 | minor | **fixed** | No page text under 12.5 px from 360 up. |
| EN-23 | minor | **fixed** | When copying is refused, the text appears in a box, selected, at six sizes (`refused.jpg`). Its last line is EN-42. |
| EN-24 | major | **fixed** | No empty box after a good copy, at six sizes (`mail2.jpg`). |
| EN-25 | minor | **fixed** | After a reload scene 3 has its name and trade back. Another trade keeps the name in the intake. |
| EN-26 | minor | **fixed** | All seven circles stand on the theme's own ground (`forced-wide.jpg`). |
| EN-27 | minor | **fixed** | "Stop the light" shows its focus as a cream field with dark letters (`ring.jpg`). |
| EN-28 | major | **fixed** | The bell covers no letter of 28 names at 390 x 844 and 412 x 839. |
| EN-29 | minor | **fixed** | The ring of the cheeses stays clear of all words at six sizes (`ring.jpg`). |
| EN-30 | minor | **not fixed** | Largely better: names and prices are back. The headline is still partly covered. See below. |
| EN-31 | major | **fixed** | The photographs leave at none of 240 window sizes; six are shown at 540 x 640, 640 x 680 and 690 x 720. |
| EN-32 | major | **fixed** | Nothing is cut off at 11 widths from 540 to 884, and all seven sketches are whole at near-square sizes (`ipad.jpg`). |
| EN-33 | minor | **fixed** | The step is kept in all 15 turns in scene 5 (`rot.jpg`). |
| EN-34 | minor | **fixed** | The whole message after copying is in view at six sizes (`mail2.jpg`). |
| EN-35 | minor | **fixed** | The red pen stays at 1 after four resizes at 1440 x 900 and after turning 390 x 844 (`pen2-turned.png`). |
| EN-36 | minor | **fixed** | Three quick space bars: 36% at most is left when the page stops and 1% after half a second. Nine quick Tabs: at most 2%. |
| EN-37 | minor | **fixed** | The message and the top of the box are below the header at six sizes (`refused.jpg`). |

## Blockers

None.

## Majors

None.

## Minors

- **EN-30, not fixed: with wider text spacing a cheese still covers the end of the headline (WCAG 1.4.12).**
  - **Where:** scene 2, once the light has passed, with the full spacing that guideline names, at 1280 x 720, 1366 x 768, 1440 x 900, 1536 x 864 and 1920 x 1080.
  - **Evidence:** `sp2.jpg`, `sp2crop.png`. The Farm Cheddar hides the foot of the "t" and the full stop of "wait.", and the Fresh goat touches the button. All six names and prices are visible now.
  - **Fixed:** the headline and the button are clear of the photographs at these sizes.
- **EN-38: the focus ring of "Mark as ready" can hardly be seen.**
  - **Where:** scene 4, on the owner's side, after placing an order and moving to the button with Tab. 1440 x 900 and 390 x 844.
  - **Evidence:** `mark.jpg`. The ring is cream (243, 227, 195) on a nearly white ground, about 1.2:1. WCAG 1.4.11 asks 3:1. "Fetch more" beside it has a dark ring. This is not new in this build as far as I can see; I missed it earlier because my keyboard walk did not place an order first.
  - **Probable cause:** the button is made by the script, so the scene's own rule for focus (`Counter.astro` line 60) does not reach it. I read this in the code and did not prove it.
  - **Why minor:** one button, for keyboard users only, and a faint ring is there.
  - **Fixed:** the same dark ring as "Fetch more".
- **EN-39: changing the trade after a sketch is silent for screen readers, and the announcement keeps describing the old sketch.**
  - **Where:** scene 3, new in this build: with a sketch on the page, picking another trade redraws it at once. Every size tried (390, 844 x 390, 1440, and 390 with reduced motion).
  - **Evidence:** after hair, then "Shop": the label on the sketch says "the name printed on a paper bag", while the status line still says "a curtain of hair, cut dead straight above the list of services". It stayed that way through six trades. Picking a trade while the beam draws gives the same mismatch.
  - **Fixed:** the status line is updated with the new sketch, once, after it is shown.
- **EN-40: on upright windows, tabbing backwards puts the focus under the header.**
  - **Where:** scene 4, with two orders being cut, Shift+Tab from the intake form.
  - **Evidence:** `stick.jpg`. At 768 x 1024 (y 9582) the newest "Mark as ready" has the focus at 22 to 66 px while the header reaches 80 px, so it is wholly hidden (WCAG 2.4.11). At 390 x 844 (y 7977) the older one is at 45 to 89 px under a header of 64 px, and at 360 x 640 at 40 to 84 px under 62 px: half hidden. The same with reduced motion.
  - **Probable cause:** the owner's side now stays pinned while the words below it are read, so the browser misjudges how far to scroll. Forward tabbing is fine.
  - **Fixed:** the focused button is whole and below the header in both directions.
- **EN-41: switching "less motion" on while the page is open can move the visitor to another scene.**
  - **Where:** in the middle of scene 2. At 1440 x 900 (y 3870) the visitor lands at the start of scene 4; at 390 x 844 (y 2885) in scene 3. Switching it off again halfway through scene 5 moves from 0.50 to 0.86 of that scene at 1440 and to 0.81 at 390.
  - **Evidence:** measured with `calm.mjs`: `scrollY` stays 3870 while the page shrinks from 16505 to 12068 px. Scenes 3, 4 and 6 keep their place.
  - **Why minor:** few people change this setting halfway down a page, though somebody bothered by the moving light might.
  - **Fixed:** the same scene stays on the screen.
- **EN-42: the box with the answers is one line too short.**
  - **Where:** the form, when the browser refuses to copy, at every size in `refused.jpg`.
  - **Evidence:** the box is 279 px high inside and its text 309 px at 390 x 844. The last answer, the visitor's email address, is cut off at the bottom edge. Everything is selected, so a manual copy is complete.
  - **Fixed:** the last line is visible when the whole text is short enough to show.

## What I tested and found in order

- **Name field:** fifteen odd names in all seven sketches at 360 x 640, including 60 letters without a space, emoji, accents, Arabic, Japanese, Vietnamese, stacked marks and HTML. HTML is shown as text and never runs. No name leaves its sketch (`names-360.jpg`). A 60 letter word without spaces becomes very small, as it must (3.4 px on the paper bag).
- **Changing the trade after a sketch** (new): six trades in turn and six within 0.2 s leave one correct sketch. With an emptied name the old sketch stays and the button drops the name.
- **The owner's side that stays pinned on phones and tablets** (new): the words slide under it with a clean edge at 360, 390, 540 and 768 (`after-390.jpg`, `afters.jpg`).
- **Form with my own endpoint:** empty, spaces only, bad address, 500, 422, blocked by the browser, dropped, no reply (gives up after 20 s), success. No false success, answers always kept, repeated attempts made one request. An `http://` endpoint elsewhere stops the build.
- **Intake by email:** the page says the answers only arrive when the visitor presses send. It refuses `anna@bakery,nl`, `anna@@bakery.nl` and `anna@bakery..nl`. Every email link was intercepted: no email was sent.
- **The counter:** six cheeses in one order, selling out, fetching more and marking as ready. Sums and stock are right (`till.jpg`).
- **Keyboard:** 22 stops at 1440 and 390, 21 at 844 x 390 with reduced motion, in reading order, whole in the window and none under the header when moving forward. The sketch, the order and the intake can all be done by keyboard.
- **Structure:** one h1, headings in order, every field has a name, regions named, no double ids.
- **Contrast in the pixels:** whole page at 390, 768, 844 x 390, 1440 and 1920, and 390 and 1440 with reduced motion. The low readings were words crossed out by the red pen, which is the point of that scene, and at 390 two paragraphs of scene 4 while they are hidden behind the pinned panel, so nobody sees them there.
- **No mention of AI** in the page's text, labels or metadata.
- **WebGL off** by script and by browser flag, **lost graphics context, JavaScript off, script blocked:** stills and written fallbacks. Console errors only when I forced `?lens=live` with WebGL disabled.
- **Slow network:** first text at 1.1 s and everything loaded at 11.5 s on 400 kbit/s.
- **Reloading** keeps the place in scenes 2 to 5 without a sketch. With a sketch on the screen it returns to the form of scene 3 with name and trade still filled in; the sketch itself has to be made again.

## Not measured

- Frame time on a real GPU, and Lighthouse with the live lens (no GPU here).
- Real phones and tablets, screen readers and mail programs, Safari and Firefox. Only Chromium is installed.
- The number of flashes per second. I measured how much the page dims, not the flashes themselves. `QUESTIONS.md` item 9 says itself that some fast rides still go over three flashes in a second.

Side effect of this audit: my builds and `astro check` ran in a copy with `node_modules` linked to the project, so Astro and Vite may have written cache files inside the project's `node_modules` (ignored by git). No project file was changed.

Counts: 0 blockers, 0 majors, 6 minors (EN-30, EN-38, EN-39, EN-40, EN-41, EN-42).

VERDICT: PASS
