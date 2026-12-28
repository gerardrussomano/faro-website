# Engineering audit, stage D round 1

Auditor: faro-engineer. Judged: the frozen build in `scratchpad/serve`. My own production build of a copy of the project is byte for byte identical to it. Chromium 1243, software WebGL, no GPU.
Screenshots and scripts: `/tmp/claude-0/s/385578251129/scratchpad/r1/en/` (paths below that start with `shots/` are in that folder).
Scroll positions are `scrollY` in CSS pixels, without a sketch made in scene 3 unless stated.

Earlier engineering findings: none.

## Budgets

| Check | Limit | Measured | Result |
|---|---|---|---|
| Lighthouse mobile, Performance | 85+ | 92, 100, 100, 94 (four runs; other auditors were using the machine) | pass, see note 1 |
| Lighthouse mobile, Accessibility | 95+ | 97 in all four runs | pass, see note 2 |
| Lighthouse mobile, SEO | 95+ | 100 in all four runs | pass |
| LCP, mobile | under 2.5 s | 0.8, 1.0, 1.0, 0.8 s (the element is the headline) | pass |
| CLS, mobile | under 0.05 | 0.015 in all four runs (hero words move when Ysabeau Office arrives); 0 to 0.0001 while scrolling the whole page | pass |
| JavaScript before the 3D loads | under 150 KB gzipped | 60.3 KB (one file, 157,674 bytes raw). The lens itself is a separate 141.4 KB, fetched after load and only when there is a real graphics chip | pass |
| Frame time during scroll, 95th percentile | under 20 ms on a real GPU | **not measured**. Renderer: ANGLE, Vulkan, SwiftShader | not measured |
| Console errors | zero | 0 at 19 window sizes, with and without WebGL, in reduced motion | pass |
| Broken links | zero | 0 (five links, both targets exist; no failed requests) | pass |
| Horizontal overflow | zero | 0 px at 19 sizes from 320 x 568 to 2560 x 1440, also with sketches of a 60 letter word | pass |

Note 1. Lighthouse runs in software here, so the site chose its stills and never fetched three.js. These scores describe the stills version. A run with `?lens=live` did not finish within 75 seconds in software, so the score of a phone that does run the lens is unknown.
Note 2. The three missing points are one contrast failure Lighthouse reports on the caption of scene 2 (it assumes a white background). In the pixels the caption never drops below 6.2:1, so I count that as a false alarm.

Other checks: `astro check` 0 errors, 0 warnings. `node --test` 30 of 30 pass. Lighthouse desktop 100 / 100 / 100 / 100.

## Blockers

### EN-01, blocker: in scene 3 the fixed header has no ground, so page text runs through it and it takes taps meant for the form
- **Where:** every width measured. Text of the page lies across "Faro" or "Start your intake" for 864 px of scroll at 1440 x 900, 744 px at 390 x 844, 768 px at 360 x 740, 840 px at 768 x 1024 and 1104 px at 1920 x 1080. Mostly scene 3 (1440: y 7440 to 8184; 390: y 5808 to 6888; 360: y 5112 to 6144) and the headline of scene 2 (1440: y 2952 to 3120; 390: y 2544 to 2688).
- **Evidence:** `shots/s-head.png`, `shots/s-hdr.png`. "Faro" over "a lighthouse", over "Your trade" and over the first radio button. When the cream "Sketch my homepage" button passes under it, "Faro" measures **1.13:1** (1440 y 8160, 390 y 6883, 360 y 6115) and disappears. On phones "Start your intake" also crosses the dark lens in the morning: 27% of its area is below 4.5:1 at 390 y 14280, 25% at 360 y 12731.
- **Taps:** at 390 y 6763, 62% of the area of the choice "Practice or clinic" belongs to the header link. At 390 y 6883 I tapped the left part of "Sketch my homepage": the page jumped to the very top (`scrollY` 0, address `#content`) and made no sketch.
- **The page parks itself there too:** pressing the button without a name at 1440 x 900 and 844 x 390 scrolls to a position where the header lies across the lead or the headline (`shots/yours-1440x900-noname.png`, `shots/yours-844x390-noname.png`).
- **Rule:** "Text contrast must hold at every point, including mid-transition."
- **Fixed:** at no scroll position does page text or a control show through the header's own text, the header text keeps 4.5:1 (3:1 for the large name) everywhere, and a tap on a visible form control reaches that control. The scenes that already give the header a ground (2, 4, 5) show no such overlap.

### EN-02, blocker: with reduced motion the header is white on a pale sky
- **Where:** reduced motion, the dawn between scenes 3 and 4. 1440: y 3680 to 4310. 390: y 3322 to 4162. 360: y 3043 to 3793. 768: y 4276 to 5026. 1920: y 4417 to 5197.
- **Evidence:** `shots/hdrR-390-dawn-S.png`, `shots/hdrR-360-dawn-S.png`, `shots/hdrR-1440-dawn-S.png`, together in `shots/s-hdrR.png`. "Start your intake" measures 1.14:1 at 390 y 3982, 1.03:1 at 360 y 3643 and 2.78:1 at 1440 y 3770, with 100% of its area too low. "Faro" falls to 1.90:1 at 1440 y 4040. With normal motion this stretch passes, because the picture is still dark there.
- **Rule:** the same line on contrast, and "Reduced motion: a composed still version that is also beautiful."
- **Fixed:** in reduced motion the header takes its ink colour, or a ground, as soon as the light sky is behind it.

### EN-03, blocker: the example shop loses its "Example business" label when it goes live
- **Where:** scene 5, step "It goes live." The finished shop site covers the label on the sheet. It is on screen without any label for about 840 px of scroll at 1440 x 900 (y 14828 to 15628), 880 px at 390, 720 px at 360, 1120 px at 768 and 1120 px at 1920.
- **Evidence:** `shots/s-label.png`, `shots/label-390.png`, `shots/label-1440.png`. In 21 of 28 samples at 1440 and 22 of 29 at 390 there is no visible word "example" in the window. This is the one moment where the page says "Your site goes online" next to a finished site, so it is also where it most looks like real client work.
- **Rule:** "Any demo business on the page must be visibly labelled as an example."
- **Fixed:** the label stays visible in all four states of the sheet, including the green one.

## Majors

### EN-04, major: text in scenes 2, 4 and 5 does not grow when the visitor zooms, and is too small on small phones
- **Zoom, 1440 x 900 to 200%:** on screen the cheese names stay 20 px (x1.00), "Today" and "In the cheese room" 24 px (x1.00), the answers on the sheet 24.6 px (x1.00), the draft 38.9 px (x1.00). Text around them does double, so at 200% the name of a cheese is smaller than its price. `shots/zoom200-counter.png`. This misses WCAG 1.4.4 (AA).
- **Phones:** cheese names in the counter are 10.4 px at 360 x 640 and 12.2 px at 360 x 740. The names and prices on the shop's new site are 11.5 px at 360 wide and 12.7 px at 390. On a phone on its side (844 x 390) cheese names are **8.5 px** under a 14 px price, "In the cheese room" 10.2 px above 15 px rows, and the answers on the sheet 10.7 px under 13 px questions, so headings are smaller than what they head. `shots/land-counter.png`, `shots/360x640-counter.png`.
- **Cause seen in the styles:** sizes such as `calc(20 * var(--k))` follow the window only and have no lower limit, while their neighbours have one with `max()`.
- **Fixed:** no text the visitor has to read below about 13 px at any size from 360 x 640 up, names never smaller than their prices, and text at least grows clearly at 200% zoom.

### EN-05, major: the shop sketch misses the contrast minimum
- **Where:** scene 3, trade "Shop", every width.
- **Evidence:** axe-core, eight failures: #ffeedd on #d5301f is **4.33:1** where 4.5:1 is needed, at 20 px on 1440 and 14.7 px on 390 ("Your best seller", "Your price", "Your opening hours", "Your street, your town"). The other sketches have no such failure, except the struck-out times in the practice sketch (3.03:1), which stand for unavailable times and are exempt.
- **Why not a blocker:** it breaks the same contrast line of the brief, but by 0.17, and the text can be read.
- **Fixed:** 4.5:1 or more for all small text in all seven sketches. axe-core reports zero.

### EN-06, major: the focus ring cuts through the label of the field you are typing in
- **Where:** every text field, at every width, also by mouse and touch, because text fields always show their ring.
- **Evidence:** `shots/s-ring.png`. In scene 3 the 3 px ring starts 7.6 px (390) and 7.4 px (1440) above the bottom of the label "Your business name" and covers the feet of its letters. Its lower edge runs into the rhythm strip. In the intake the overlap is 3.3 to 3.9 px and cuts the descenders of "Your business name", "What do you do or sell?" and "Your trade".
- **Why major:** everyone who does the one thing the scene asks for sees it.
- **Fixed:** the ring clears the label and the strip, with a few pixels between them.

## Minors

- **EN-07, the lens in scene 1 cannot be paused.** With the live lens it turns about 3.1 degrees a second for as long as the visitor stays (189 degrees in 60 s, from the page's own turning code), and starts again after a drag or an arrow key. WCAG 2.2.2 asks for a way to stop movement that lasts longer than five seconds. Scene 3 has "Stop the light", scene 1 has nothing. Minor because it is slow, the brief asks for it and reduced motion switches it off. Fixed: a way to stop it, for example it stays still after the visitor has turned it.
- **EN-08, the lens slider counts backwards.** 1440, y 0, `?lens=live`: Arrow Right takes `aria-valuenow` from 359 to 358. A slider should go up with Arrow Right. Fixed: Right raises the value, Left lowers it.
- **EN-09, the errors of scene 3 are far from their field.** Pressing "Sketch my homepage" without a name puts the message under the trades. At 360 x 640 it sits at 722 to 751 px and at 844 x 390 at 566 to 595 px, both below the window. The missing-trade message is also out of view at both sizes. At 390 x 844 it is 341 px under the field, where a phone's keyboard would be. The field gets no `aria-invalid` and is not linked to the message. `shots/yours-360x640-noname.png`. Fixed: the message under the field it is about, linked to it, as the intake form already does.
- **EN-10, if the script does not arrive the page still behaves as if it had.** With the script blocked (it took 8.2 s to arrive on a simulated 400 kbit/s connection): scene 2 stays frozen halfway for its whole scroll, the counter says "JavaScript, which is off in your browser" although it is on, and "Sketch my homepage" reloads the page at `/?business=Bakkerij+de+Zon`, back at the top with the name gone. `shots/blocked.jpg`. With JavaScript really off the fallbacks are good (`shots/nojs.jpg`). Fixed: those fallbacks also apply until the script has started, and the sketch form cannot reload the page.
- **EN-11, two slips with names.** The name `50% Off $& $1 {name}` becomes "Start the intake for 50% Off {name} $1 {name}" on the button and in the spoken label, because `$&` is treated as a code. And the scene 3 field stops at 60 characters without a word, so a longer name goes into the intake cut off ("... van der Ber"), where 120 are allowed. Fixed: names are inserted literally, and both fields allow the same length.
- **EN-12, the sketch and its label can disagree.** Make a hair sketch, pick "Restaurant" without sketching again, then edit the name: the picture is still the hair sketch, the spoken label says "a dinner plate that works like a clock". Empty the name field: the button still says "Start the intake for Studio Zoë 2" while the intake field is empty. Fixed: label and button describe the sketch that is shown.
- **EN-13, the basket is silent for screen readers.** Pressing a cheese changes the total and may say "That was the last of it", but that line is not a live region. Placing, arrival, ready and restocking are announced well. "Sending your answers" is not announced either. Fixed: those two lines are announced.
- **EN-14, landmarks and skip link.** The footer sits inside the last section, so it is not exposed as a footer. "Skip to the content" is the first tab stop but leads to the top of the page: `scrollY` stays 0 and the next stop is the same as without it. Fixed: the footer is a landmark, and the skip link skips something or goes.
- **EN-15, after sending, the page still asks.** With a test endpoint, the confirmation stands under "Your turn. The AI drafts from these answers..." and the header shows "Start your intake" again. `shots/form-1440-5done.png`. Fixed: the heading and the header link give way once the answers have arrived.
- **EN-16, two tight spots.** At 360 px the circle of "Restaurant" stands 3 px after "Bakery or café" and reads as belonging to it (`shots/yours-360x640-noname.png`). At 844 x 390 the hint "Call, book, order, come by" needs 216 px in a 203 px field and is cut off.
- **EN-17, the form can go live without a privacy statement and nothing warns.** I built with an endpoint and an empty `facts.privacyUrl`: the build succeeds without a warning and the form collects a name and email address with no word about what happens to them. `QUESTIONS.md` lists the statement as open. Fixed: the build stops, or warns clearly, when an endpoint is set and the statement is missing.

## What I tested and found in order

- **Keyboard:** 21 stops at 1440 and 20 at 390, in reading order, every one with a visible 3 px ring, none hidden under the header once the scroll has settled. Focus after ordering, restocking and marking as ready goes to a sensible place. The live lens takes arrow keys.
- **Structure:** one h1, headings in order, every field has a name, regions have names. The old website is hidden from screen readers and inert, the sheet and the sketches have a spoken description. axe-core finds nothing besides EN-05, on desktop, phone and reduced motion, in four states of the page.
- **Name field:** 15 odd names in seven sketches at 1440 and six of them at 360: 60 letters without a space, emoji, accents, HTML, Arabic, Chinese characters, Greek, Vietnamese, one letter, stacked marks. HTML is shown as text and never runs. No name leaves the sketch. One oddity at 360, too rare to list: in the "Something else" sketch a large emoji can cover the word on the line above it (`shots/n-360-emoji-other.jpg`).
- **Form:** without an endpoint it says so before and after sending, and nothing leaves the page. With a test endpoint: empty fields, spaces only, bad email address, 500, 422, blocked by the browser, dropped connection, no reply (gives up after 20 s), success. It never claimed success without a good reply, always kept the answers, and three quick attempts to send made one request. An `http://` endpoint outside this machine stops the build.
- **WebGL off** (by script and by browser flag): stills, three.js never fetched, no errors. **Lost graphics context:** back to the still at once.
- **Slow network:** at 400 kbit/s with 400 ms delay and a slowed processor the headline is painted at 1.1 s and everything has loaded at 8.4 s. No text waits for a font.

## Not measured

- Frame time on a real GPU, and Lighthouse with the live lens (no GPU here).
- Real screen readers, Safari and Firefox. Only Chromium is installed.
- Flashing light during very fast scrolling. `QUESTIONS.md` item 9 reports up to four flashes in a second in one case. I did not check that number.

Counts: 3 blockers, 3 majors, 11 minors.

VERDICT: FAIL
