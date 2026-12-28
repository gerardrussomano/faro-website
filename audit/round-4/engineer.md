# Engineering audit, stage D round 4

Auditor: faro-engineer. Judged: the frozen build in `/tmp/claude-0/s/385578251129/scratchpad/serve` (commit f55a938). My own production build of a copy of the project is byte for byte identical to it. A second build of that copy, with an endpoint on this machine, was used for the states of the form. Chromium, software WebGL, no GPU.
Scripts are in `/tmp/claude-0/s/385578251129/scratchpad/r4/en/`. Screenshots are in `/tmp/claude-0/s/385578251129/scratchpad/r4/en/shots/`; file names below are in that folder.
Scroll positions are `scrollY` in CSS pixels.

## Budgets

| Check | Limit | Measured | Result |
|---|---|---|---|
| Lighthouse mobile, Performance | 85+ | 98, 93, 98 (three runs, stills version, note 1) | pass |
| Lighthouse mobile, Accessibility | 95+ | 100, 100, 100 | pass |
| Lighthouse mobile, SEO | 95+ | 100, 100, 100 | pass |
| LCP, mobile | under 2.5 s | 0.8, 0.8, 0.8 s | pass |
| CLS, mobile | under 0.05 | 0.0005 in all three runs; 0.0001 over a scroll of the whole page; 0.0015 on a simulated 400 kbit/s line | pass |
| JavaScript before the 3D loads | under 150 KB gzipped | 64.4 KB (one file, 169,295 bytes raw). The lens is a separate 142.3 KB. It was not fetched in any run on the stills | pass |
| Frame time during scroll, 95th percentile | under 20 ms on a real GPU | **not measured**. Renderer: ANGLE, Vulkan, SwiftShader | not measured |
| Console errors | zero | 0 at 22 window sizes, in reduced motion, with WebGL off, and with the live lens (one warning) | pass |
| Broken links | zero | 0 (9 links: 6 to places on the page, 3 email); 157 referenced files, none missing | pass |
| Horizontal overflow | zero | 0 px at 22 sizes from 320 x 568 to 2560 x 1440, and at 400% zoom | pass |

Note 1. Lighthouse runs in software here, so the site chose its stills and never fetched three.js. The score of a phone that does run the lens is unknown.

Other checks: Lighthouse desktop 100 / 100 / 100 / 100, LCP 0.3 s, CLS 0.005. `astro check` 0 errors, 0 warnings. `node --test` 34 of 34 pass. `astro preview` serves the page. No request leaves the site's own address.

## Earlier findings

| ID | Was | Now | What I measured this round |
|---|---|---|---|
| EN-01 | blocker | **fixed** | Header text never below 11.6:1 at 390, 768, 844 x 390, 1440 and 1920 once the page rests. Scanned every 35 px at four sizes, it never takes a tap meant for a control. |
| EN-02 | blocker | **fixed** | Reduced motion: header never below 11.6:1 at 390 and 1440. |
| EN-03 | blocker | **fixed** | The label is on the finished site while it stands still. It only leaves by scrolling off with the sheet (`lab.jpg`). |
| EN-04 | major | **fixed** | At 200% zoom the running text in scenes 2, 4 and 5 grows 1.18 to 2 times (`z200b.jpg`). |
| EN-05 | major | **fixed** | axe-core: only the struck-out times in the practice sketch (3.03:1), which stand for unavailable times. |
| EN-06 | major | **fixed** | No field's ring touches its label (`crops-focus.jpg`). The rings of the cheeses are EN-29. |
| EN-07 | minor | **fixed** | After an arrow key the lens stood still for 7 s. |
| EN-08 | minor | **fixed** | Arrow Right took the value from 1 to 3. |
| EN-09 | minor | **fixed** | The message for the question that gets the focus is in view at four sizes. |
| EN-10 | minor | **fixed** | Script blocked: all fallbacks appear (`blocked-1440.jpg`, `blocked-390.jpg`). |
| EN-11 | minor | **fixed** | `50% Off $& $1 {name}` is shown literally. |
| EN-12 | minor | **fixed** | Label and button follow the sketch that is shown. |
| EN-13 | minor | **fixed** | Orders, basket and the form's messages are announced. |
| EN-14 | minor | **fixed** | The footer is a landmark. The skip link lands on the form and the next stop is its first field. |
| EN-15 | minor | **fixed** | After sending: "Your answers have arrived.", header link gone. |
| EN-16 | minor | **fixed** | 14 px between "Bakery or café" and the next circle at 360. |
| EN-17 | minor | **fixed** | Endpoint without a privacy link: clear warning in the build. |
| EN-18 | blocker | **fixed** | Button on one line, six whole prices and no cheese over a word at 16 sizes, and in reduced motion at three (`new-sheet-a.jpg`, `new-sheet-r-b.jpg`). |
| EN-19 | minor | **fixed** | Script 3 and 5 s late at three sizes: the page ends with the sketch at 0 px. |
| EN-20 | minor | **fixed** | The chosen circle has a mark, buttons have an edge, the stock bars show (`forced-wide.jpg`, `forced-phone.jpg`). |
| EN-21 | minor | **fixed** | The smallest gap between two names on the shop's new site is 18 px at 360 (`new360.jpg`) and 14.7 px at 390; "Farm Cheddar" and "Alpine" are 21 px apart at 360. No sideways scrolling with wider spacing from 360 up. What wider spacing hides instead is EN-30. |
| EN-22 | minor | **fixed** | No text under 12.5 px in any of the seven sketches at 360 x 640 and 390 x 844 (`sk-sheet-360x640.jpg`). |
| EN-23 | minor | **fixed** | When copying is refused, the text appears in a box, selected and in view at 390 and 360 (`mail-390-copied.png`). |
| EN-24 | major | **fixed** | The empty field is gone at five sizes and in reduced motion, before and after a good copy (`box.jpg`). |
| EN-25 | minor | **fixed** | After a reload scene 3 has its name and trade back. Picking another trade keeps the name in the intake. |
| EN-26 | minor | **fixed** | With a light contrast theme all seven circles stand on the theme's own ground (`forced-wide.jpg`). |
| EN-27 | minor | **fixed** | "Stop the light" now shows its focus as a cream field with dark letters, clear of the sentence (`ring-stop.jpg`). |

## Blockers

None.

## Majors

### EN-28, major: on many phones the new bell stands on top of the visitor's own name
- **Where:** scene 3, trade "Something else", after "Sketch my homepage", with motion and with reduced motion. Seen at 412 x 839 (y 6470), 360 x 740 (y 5817) and 393 x 780.
- **Evidence:** `EN-28-412x839-motion.png`, `EN-28-crops.jpg`, `bell-412x839.jpg`. The knob of the bell covers the lower half of the "i" and a piece of the "e" in "Rijschool Jan de Vries".
- **How often:** of 25 ordinary names, the bell covers part of 14 at 412 x 839, 15 at 360 x 740 and 15 at 393 x 780. Mostly names that break into three lines: "Garage Willems & Zonen", "North Street Print Works", "Happy Paws Pet Care", "Anna Visser Coaching". I compared each picture with and without the bell; 0.4 to 1.6% of the letters is gone, always in the middle of the last line.
- **Which phones:** a band of heights at every width: 360 wide from 710 to 770, 375 from 725 to 785, 390 and 393 from 755 to 815, 412 from 785 to 860, 430 from 800 to 875. Shorter and taller phones, tablets and desktops are clean, and so are the bakery, restaurant and building sketches.
- **Why major:** this is the moment the page makes a homepage with the visitor's own name, and "Something else" is where every trade outside the other six ends up. The name can still be read, so it is not a blocker, but no studio would hand a customer their name with a knob on it. It is new: the bell came in after round 3.
- **Cause seen in the styles:** in `src/sketches/Sketches.astro` the name's box and the bell are placed separately. On tall phones (lines 188 to 189) the bell's height follows the width of the window, so between those heights it reaches into the box of the name.
- **Fixed:** at every phone size from 360 x 640 to 430 x 932 the bell stays clear of the last line of a three-line name, letters with accents and tails included.

## Minors

- **EN-29, the focus ring of the cheeses runs into the words next to it on phones.** Scene 4, Tab to "Aged Gouda" or "Farm Cheddar": at 360 x 640 (y 5966) the top of the ring covers the feet of "What shall we cut?", and at 390 x 844 (y 7571) it touches them. On "Washed rind" at 360 the ring runs through the tail of the "g" in the price above it (`EN-29.jpg`). At 1440 it ends right against the "A" of "Alpine", without covering it. Only people who use the keyboard see it. Fixed: a few pixels between the ring and any other word, for example with the ring drawn inside the button.
- **EN-30, wider text spacing hides parts of the example shop (WCAG 1.4.12).** With the spacing that guideline names, at 390 x 844 (y 4371), 360 x 740 and 1440 x 900 (y 6152) all six names and prices on the shop's new site fall below its edge, and at 768 x 1024 three of them. In scene 5, "It goes live", the sentence "Open Tuesday to Saturday. Order online and collect in the shop." slides behind the cheeses or off the sheet (390: y 10978). See `EN-30.jpg`. Minor because few people set this and scene 4 shows the same names and prices in full. Fixed: both pictures grow with their text, or drop the photographs before the words.

## What I tested and found in order

- **The new order button in the example shop:** it cannot be pressed before the light has uncovered it. It leads to the counter by mouse, touch and keyboard, and Back returns to the same place. With Tab the light comes first, so the button is never focused while hidden.
- **Intake by email:** address, subject and body carry every answer, including HTML, quotes, percent signs, line breaks and emoji. A tool gets its own question, and hidden questions are not sent. The page never claims anything was sent. Every email link was intercepted: no email was sent.
- **Form with my own endpoint:** empty, spaces only, bad address, 500, 422, blocked by the browser, dropped, no reply (gives up after 20 s), success. No false success, answers always kept, three quick attempts made one request. An `http://` endpoint elsewhere stops the build.
- **No mention of AI** in the HTML, labels or metadata of the build.
- **Keyboard:** 22 stops at 1440 and at 390, 21 with reduced motion, in reading order, each with a visible focus, whole in the window and none under the header. Home and End jump to the top and the end, and still work as usual inside a field. Reloading halfway keeps the place.
- **Structure:** one h1, headings in order, every field has a name, regions named, no double ids. axe-core: nine states at 1440, 390 and 390 with reduced motion, nothing besides the times named at EN-05.
- **Contrast in the pixels:** whole page at 390, 768, 844 x 390, 1440 and 1920, and 390 and 1440 with reduced motion. The low readings were words crossed out by the red pen, which is the point of that scene. One low reading of the header at 1440 came from my own jump in the scroll and does not occur when the page rests (`head.jpg`).
- **Name field:** fourteen odd names in all seven sketches at 360 and eight at 1440, including 60 letters without a space, emoji, HTML and Arabic. HTML is shown as text and never runs. No name leaves the button or runs off the side of its sketch. What the bell does to some names is EN-28.
- **Fast hands:** four sketches in a second leave one correct sketch. A visitor who scrolls away while it draws is not pulled back.
- **Fast scrolling:** single flicks up to 3,400 px/s, five hard flicks, 30 wheel notches and four Page Downs do not bring up the cover. Six Page Downs in a second do, for 0.8 s, and it lifts by itself.
- **WebGL off** by script and by browser flag, **lost graphics context, JavaScript off, script blocked:** stills and written fallbacks, no errors.
- **Slow network:** first text at 1.0 s and everything loaded at 10.6 s on 400 kbit/s with 400 ms delay and a slowed processor.
- **Resizing** in four scenes from 1440 to 820 to 390 and back, and switching "less motion" on and off: the visitor stays in the same scene.

One note, not counted. The email link grows with the answers: about 1,800 characters with a 200 word answer and 2,500 with 300 words, and the field allows 2,000 characters. As far as I know some programs on Windows refuse links longer than about 2,000, which I could not test here. The page has a way out ("Nothing opened? Copy your answers"), and an endpoint would remove the question.

## Not measured

- Frame time on a real GPU, and Lighthouse with the live lens (no GPU here).
- Real screen readers, real mail programs, Safari and Firefox. Only Chromium is installed.
- The number of flashes per second (`QUESTIONS.md` item 9 says there were never more than three). I tested when the cover appears, not the flashes themselves.

Side effect of this audit: my builds and `astro check` ran in a copy with `node_modules` linked to the project, so Astro and Vite may have written cache files inside the project's `node_modules` (ignored by git). No project file was changed.

Counts: 0 blockers, 1 major, 2 minors.

VERDICT: FAIL
