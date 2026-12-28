# Engineering audit, stage D round 3

Auditor: faro-engineer. Judged: the frozen build in `/tmp/claude-0/s/385578251129/scratchpad/serve` (commit 99e3dd8). My own production build of a copy of the project is byte for byte identical to it. A second build of that copy, with an endpoint on this machine, was used for the states of the form. Chromium 1243, software WebGL, no GPU.
Scripts are in `/tmp/claude-0/s/385578251129/scratchpad/r3/en/`. Screenshots are in `/tmp/claude-0/s/385578251129/scratchpad/r3/en/shots/`; file names below are in that folder.
Scroll positions are `scrollY` in CSS pixels, without a sketch made in scene 3.

## Budgets

| Check | Limit | Measured | Result |
|---|---|---|---|
| Lighthouse mobile, Performance | 85+ | 98, 99, 96 (three runs, stills version, note 1) | pass |
| Lighthouse mobile, Accessibility | 95+ | 100, 100, 100 | pass |
| Lighthouse mobile, SEO | 95+ | 100, 100, 100 | pass |
| LCP, mobile | under 2.5 s | 0.8, 1.3, 0.8 s | pass |
| CLS, mobile | under 0.05 | 0.0005 in all three runs; 0.0001 over a scroll of the whole page; 0.0015 on a simulated 400 kbit/s line | pass |
| JavaScript before the 3D loads | under 150 KB gzipped | 63.1 KB (one file, 165,705 bytes raw). The lens is a separate 142.3 KB. It was not fetched in any run on the stills | pass |
| Frame time during scroll, 95th percentile | under 20 ms on a real GPU | **not measured**. Renderer: ANGLE, Vulkan, SwiftShader | not measured |
| Console errors | zero | 0 at 22 window sizes, in reduced motion, with WebGL off, and with the live lens (one warning) | pass |
| Broken links | zero | 0 (7 links: 5 to places on the page, 2 email); 153 referenced files, none missing | pass |
| Horizontal overflow | zero | 0 px at 22 sizes from 320 x 568 to 2560 x 1440, and at 400% zoom | pass |

Note 1. Lighthouse runs in software here, so the site chose its stills and never fetched three.js. The score of a phone that does run the lens is unknown.

Other checks: Lighthouse desktop 100 / 100 / 100 / 100, LCP 0.3 s. `astro check` 0 errors, 0 warnings. `node --test` 34 of 34 pass.

## Earlier findings

| ID | Was | Now | What I measured this round |
|---|---|---|---|
| EN-01 | blocker | **fixed** | Header text never below 11.1:1 at 390, 768 and 1440. Scanned every 35 px at four sizes, it never takes a tap meant for a control. |
| EN-02 | blocker | **fixed** | Reduced motion: header never below 11.1:1 at 390 and 1440. |
| EN-03 | blocker | **fixed** | "Example business" stands on the sheet and on the finished site (`tour-1440x900.jpg`, `tour-390x844.jpg`). |
| EN-04 | major | **fixed** | At 200% zoom every measured text in scenes 2, 4 and 5 grows 1.18 to 1.53 times, labels 2 times. |
| EN-05 | major | **fixed** | axe-core: only the struck-out times in the practice sketch (3.03:1), which stand for unavailable times. |
| EN-06 | major | **fixed** | No field's ring touches its label at 1440 and 390 (`keys-1440.jpg`, `keys-390.jpg`). One button's ring crosses other words: EN-27. |
| EN-07 | minor | **fixed** | After an arrow key the lens stood still for the 7 s I watched. |
| EN-08 | minor | **fixed** | Arrow Right took the value from 1 to 3. |
| EN-09 | minor | **fixed** | The message for the question that gets the focus is in view at four sizes. |
| EN-10 | minor | **fixed** | Script blocked: all fallbacks appear (`blocked-390.jpg`, `blocked-1440.jpg`). |
| EN-11 | minor | **fixed** | `50% Off $& $1 {name}` is shown literally. |
| EN-12 | minor | **fixed** | Label and button follow the sketch that is shown. |
| EN-13 | minor | **fixed** | The basket line and the form's messages are live regions. |
| EN-14 | minor | **fixed** | The footer is a landmark. The skip link lands on the form and the next stop is its first field. |
| EN-15 | minor | **fixed** | After sending: "Your answers have arrived.", header link gone. |
| EN-16 | minor | **fixed** | 14 px between "Bakery or café" and the next circle at 360. |
| EN-17 | minor | **fixed** | Endpoint without a privacy link: clear warning in the build. |
| EN-18 | blocker | **fixed** | Button on one line, all six prices whole and no cheese over a word at 16 upright or nearly square sizes from 540 x 720 to 1024 x 1366, and in reduced motion at four sizes (`new-sheet-a.jpg`, `new-sheet-b.jpg`, `new-sheet-r-a.jpg`). |
| EN-19 | minor | **fixed** | Script 3 and 5 s late at three sizes: the page ends with the sketch at 0 px. |
| EN-20 | minor | **fixed** | The chosen circle has a mark, buttons have an edge, the stock bars show (`forced-wide.jpg`, `forced-phone.jpg`). What I saw next to it is EN-26. |
| EN-21 | minor | **not fixed, in part** | The counter now has 13.9 px or more at 360 and 390, and the sketches have air. The same names still run together in scene 2. See below. |
| EN-22 | minor | **not fixed, in part** | At 400% zoom the sheet shows its whole text and both notes (`zoom-360.jpg`), and the two buttons grew. One sketch still has small print. See below. |
| EN-23 | minor | **fixed** | When copying is refused, the finished text appears in a box, selected and in view at 390 and 360 (`mail-390-copied.png`). The way it was built causes EN-24. |

## Blockers

None.

## Majors

### EN-24, major: after "Put my answers in an email" the page shows an empty field that does nothing
- **Where:** scene 6, after pressing the button with the form filled in. Every size I tried, also in reduced motion: 1440 x 900 (y 15934), 1920 x 1080 (y 19184), 768 x 1024 (y 17260), 390 x 844 (y 14449), 360 x 640 (y 11631).
- **Evidence:** `mail-390-opened.png`, `box.jpg`. Under "Copy my answers" stands an empty field with a line and a resize corner, the same as the form's own fields, 66 to 92 px high, without a visible label. I clicked in it and typed "hello": it takes the focus and stays empty, because it is read-only.
- **Second half of the same fault:** when copying succeeds, the page says "Copied" and then also prints all answers in that field, cut off at 280 to 392 px high. It was meant for visitors whose browser refuses to copy.
- **Cause:** the field has the `hidden` attribute, but `textarea { display: block }` in `Intake.astro` overrules it. It is the only element on the page with this fault.
- **Why major:** everyone who does the page's one job sees it, at the moment they wonder whether their answers have gone. It looks like one more question they forgot. The way to Faro still works, so it is not a blocker.
- **Fixed:** the field is not on the page, not in the tab order and not read out, unless copying was refused. It is gone again after a good copy.

## Minors

- **EN-21, what is left: "Farm Cheddar Alpine" on the shop's new site.** Scene 2 at 360 wide (360 x 640, 360 x 740 and 360 x 800, once the light has passed): "Farm Cheddar" ends 5.8 px before "Alpine", so they read as one name (`new360.jpg`). At 375 it is 10.2 px, at 390 14.7 px. With the wider text spacing of WCAG 1.4.12 the gap falls to 0.1 px at 360 (scene 2), and the counter then makes the page 4 to 7 px wider than the window. Fixed: at least 10 px between names at 360, and no sideways scrolling with wider spacing.
- **EN-22, what is left: small print in one sketch.** At 360 x 640 the three lines of "Something else" ("What you do, in one sentence.") are 10.7 px (`sk-360x640-other.png`). Fixed: 12.5 px or more.
- **EN-25, a restored business name can be wiped.** Type a name and pick a trade in scene 3, then reload the page, which the page itself expects on some phones after a visit to the email program. The intake puts the name back, scene 3 does not. Pick another trade in scene 3 and the name in the intake is emptied; the form then says "Type the name of your business." (`reload-lost.png`, 1440 and 390). Fixed: an empty name in scene 3 never overwrites a name in the intake, or scene 3 is restored as well.
- **EN-26, light contrast themes hide the circles you have not chosen.** Forced colours with a light theme, scene 3 at 1440 x 900: the circles of the six other trades are black on the dark picture and cannot be seen (`crop-forced.png`). The words can be read and the choice works. At 390 they are visible. Fixed: the choices stand on a ground of the theme's own colour, or the circles take a colour that shows on the picture.
- **EN-27, a focus ring runs through a sentence.** Scene 3, Tab to "Stop the light": the top edge of its ring crosses the line above it, "two long, then" at 390 x 844 (y 5633), "This is the flash" at 1440 x 900 (y 6967) and "two long, then" at 360 x 640 (y 4274) (`ring-stop.jpg`). Only people who use the keyboard see it. Fixed: the ring goes round the words of the button, without covering the line above.

## What I tested and found in order

- **Intake by email:** address, subject and body carry every answer, including HTML, quotes, percent signs, line breaks and emoji. Empty and wrong fields are caught first. The page never claims anything was sent. Every email link was intercepted: no email was sent.
- **Form with my own endpoint:** empty, spaces only, bad address, 500, 422, blocked by the browser, dropped, no reply (gives up after 20 s), success. No false success, answers always kept, three quick attempts made one request. An `http://` endpoint elsewhere stops the build.
- **No mention of AI** in the HTML, labels or metadata of the build. The two letters "ai" in the scripts are shortened variable names.
- **Keyboard:** 21 stops at 1440 and at 390, in reading order, each with a visible 3 px ring, whole in the window and none under the header. Sketch, counter and intake can all be used without a mouse. Back and Forward return to the right place.
- **Structure:** one h1, headings in order, every field has a name, regions named, no double ids. axe-core: nine states at 1440, 390 and 390 with reduced motion, nothing besides the times named at EN-05.
- **Contrast in the pixels:** whole page at 390, 768 and 1440, and 390 and 1440 with reduced motion. The low readings were words crossed out by the red pen, which is the point of that scene, and one button half behind the header.
- **Name field:** thirteen odd names in all seven sketches and four ordinary names with an emoji in two, plus names of 80 letters. HTML is shown as text and never runs. No name leaves its sketch or the button. One oddity, unchanged and too rare to list: with a family emoji on its own line, "Something else" at 360 covers the word above it. Ordinary names with one emoji are fine.
- **Cover during very fast scrolling (new):** it did not appear with single phone flicks up to 3,900 px/s, five hard flicks in a row, 30 wheel notches or three Page Downs. It did with four Page Downs in a second, and with Home and End. It always lifted by itself, in 1.3 s at most.
- **Counter:** seven taps on 1 kg stop at 1 kg, three fast orders add up (€216.50, 15 orders), sold out and "Fetch more" work.
- **WebGL off** by script and by browser flag, **lost graphics context, JavaScript off, script blocked:** stills and written fallbacks, no errors.
- **Slow network:** first text at 1.0 s and everything loaded at 10.5 s on 400 kbit/s with 400 ms delay and a slowed processor.
- **Resizing** in four scenes from 1440 to 820 to 390 and back: the visitor stays in the same scene.

## Not measured

- Frame time on a real GPU, and Lighthouse with the live lens (no GPU here).
- Real screen readers, real mail programs, Safari and Firefox. Only Chromium is installed.
- The number of flashes per second (`QUESTIONS.md` item 9 says it is solved). I tested when the cover appears, not the flashes themselves.

Side effect of this audit: my builds and `astro check` ran in a copy with `node_modules` linked to the project, so Astro and Vite wrote cache files inside the project's `node_modules` (ignored by git). No project file was changed.

Counts: 0 blockers, 1 major, 5 minors.

VERDICT: FAIL
