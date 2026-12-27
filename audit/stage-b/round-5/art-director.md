# faro-art-director, stage B round 5

**Totals:** 0 blockers, 0 majors, 2 minors (both new to the list). AD-12 and AD-18 are fixed. I judged scene 1 only.

Screenshots and scripts are in `/tmp/claude-0/s/385578251129/scratchpad/audit-b5-art/`, called `$S` below. Lens angles are in radians.

## Earlier findings

| ID | Status | Evidence |
|---|---|---|
| AD-12 dotted colour at 2560x1440, live | **Fixed** (target: under about 0.7% stray off-colour pixels) | At the angle reported last round (0.4) it went from 0.75% to 0.35%. Over 18 angles from 0 to 0.75, the worst is 0.44% (at 0.15). Old and new side by side: `$S/z-ad12.png`. Faint combing remains at the streak ends when magnified 3x. |
| AD-18 cramped text on the smallest sideways phones | **Fixed** | See below. |

**AD-18 details** (568x232, 533x240 and 640x260 measure the same):
- The gaps are now 9 px (headline to sentence) and 11.6 px (sentence to button). At 568x232 they were 5 and 7.
- The button label is 16 px, the same as the sentence. It was 20.
- At 568x232 the sentence ends at x 181, clear of the lens, which starts near x 207. It used to run to x 283.
- The button is fully visible, 10 px above the bottom edge.
- Screenshot: `$S/mland.png`

**Regression check, AD-01 to AD-11 and AD-13 to AD-17: no regressions found**
- **Contrast (AD-01, 02, 03, 16):** the headline never drops below 3.18:1 and the sentence never below 4.62:1. I tested live at 7 sizes and stills at 6, over several scroll positions and, live, several angles.
- **Name and headline (AD-02):** they stay apart at all 14 sideways and short sizes. The tightest gap is 6 px, at 667x331.
- **Line breaks (AD-09):** no single-word last line at 14 sizes from 320 to 3440 px wide. No horizontal overflow at those or the 14 sideways sizes.
- **Lit panel (AD-06):** 0% blown out, desktop and phone.
- **Drag (AD-10):** it turns the lens when live. The stills offer no grab cursor, label or keyboard stop.
- **Phone darkness, live (AD-13):** the same as last round's captures when measured the same way.
- **Button (AD-17):** fully visible at every size tested.
- **AD-04, 05, 07, 08, 11, 14, 15:** checked by eye, all hold.

## Open findings

**AD-19, minor (newly found, not caused by this round)**
- **Where:** phones with a 2x screen, scroll 0, live at `ratio=2`, lens at 0.4. I tested 375x667, 414x896 and 390x844.
- **Evidence:** `$S/XR-a0.4.png`, `$S/SE-a0.4.png`, crop at 4x `$S/z-p2.png`.
- **Wrong:** the orange streaks in the lower left prisms break into red and green dots, the same fault AD-12 had on the large monitor.
  - Stray pixels are 1.57% at 414x896 and 2.0% at 375x667. The worst 200 px patch reaches 11%.
  - At 390x844 all six angles I tried between 0.15 and 0.65 measure 1.0 to 1.6%.
  - 3x phones are fine at 0.18%, and a 2x laptop is fine at 0.51%. Earlier rounds measured this on a 3x phone, which is why it was missed.
- **Why only minor:** the dots are single pixels on a very fine screen, so they are hard to see at arm's length.
- **Fixed:** under about 0.7% on 2x phones too, for example with the same smoothing the large monitor now gets.

**AD-20, minor (newly found, not caused by this round)**
- **Where:** sideways phones up to 260 px high, scroll 0 to 20 px, still and live. Screenshot: `$S/land-568x232.png`.
- **Wrong:** the name "Faro" is 22 px there and sits on the brighter sky. The limit for text that small is 4.5:1.

| Window | Lowest contrast at scroll 0 | Area behind the name under 4.5:1 |
|---|---|---|
| 568x232 | 4.23:1 | 44% |
| 640x260 | 4.35:1 | 34% |
| 533x240 | 4.41:1 | 19% |

- **Why only minor:** it is a brand name, which accessibility rules exempt, and it reads easily by eye.
- **Fixed:** 4.5:1 or better, from a slightly larger or heavier name or a slightly darker sky at the top.

## Thin margins (these pass, so they are not findings)
- The first headline line on sideways phones is at 3.18:1 against a limit of 3:1.
- The sentence reaches 4.63:1 at 1440x900 (scroll 428 px) and 4.62:1 at 1920x1080 (508 px), against 4.5:1.
- At 1440x900 with the lens between 0.135 and 0.18, the stray-pixel measure reads 0.75 to 0.83%. By eye these are thin continuous colour lines, not dots (`$S/z-165.png`), so I did not count it.

## Section 4 of the brief
Nothing fails.
- **Looks:** the blue is a sky with a horizon, and the glow comes from the lamp. No particles, grids, glass cards or neon accent.
- **Layout:** left-aligned, with one headline, one sentence and one button. No badge and no second button.
- **Details:** no small labels, highlighted words, icons, arrows, numbering or monospace.
- **Type:** Ysabeau, which is not on the banned list. The light display weight is well spaced, and the line breaks are deliberate.
- **Motion:** no fade-and-slide entrances, custom cursor or hover lift seen. On hover the button only gets lighter.
- **Copy:** no banned words or invented claims.
- **Lighthouse clichés:** none.
- **"Could another agency use this unchanged?"** No. The lens carries the page and only fits this name.

## Against the references
Side by side: `$S/mrefd.png`, `$S/mrefm.png`.
- **Apple:** the AirPods page is the closest relative, with one clear object cropped boldly and the text low on the left. Faro holds up beside it and has more mood, from warm lamp against blue dusk. The two would not be confused.
- **Anthropic:** similar restraint, with fewer elements on the first screen.
- **FWA:** Faro is far quieter, which suits a busy owner.
- **Lens realism:** it reads as photographed glass. The rings have dark sides and thin bright rims, colour stays at the prism edges, and the lamp bends believably as the lens turns. The lit panel keeps its ring detail.

## Weakest and strongest screen
- **Weakest:** the stills on a phone at 40 to 50% of a screen of scroll (390x844, 338 to 422 px). About 91% of the screen is near-black: the first lens is almost gone and the second is only faint arcs under the button (`$S/s390-338.png`). It is composed, not broken, and only visitors without the live lens see it. The dimmest live moment is desktop at 900 px, just before the lamp arrives (`$S/L1440-900.png`).
- **Strongest:** the live desktop at rest (`$S/L1440-0.png`) and the lit panel on a phone (`$S/P390-1012.png`).

## Limits of this audit
- Everything was rendered in software. I did not see it on a real graphics chip or judge smoothness.
- I sampled angles and scroll positions, not every one. Contrast is measured on the background with the text hidden and a slight blur.
- I read last round's art director report and the finding tables of rounds 1 to 3. I reused last round's stray-pixel measure so the numbers compare. I did not read `DECISIONS.md`.
- To plan tests I read parts of the source, and I checked the last commit to see whether AD-19 and AD-20 were new this round. I changed nothing in the project folder.

VERDICT: PASS
