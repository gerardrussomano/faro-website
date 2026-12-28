# faro-art-director, stage B round 6

**Totals:** 0 blockers, 0 majors, 1 minor (new, a side effect of the AD-19 fix). AD-19 and AD-20 are fixed. I judged scene 1 only.

Screenshots and scripts are in `/tmp/claude-0/s/385578251129/scratchpad/audit-b6-art/`, called `$S` below. Lens angles are in radians.

## Earlier findings

| ID | Status | Evidence |
|---|---|---|
| AD-19 dotted colour on 2x phones, live | **Fixed** (target: under about 0.7% stray off-colour pixels) | At `ratio=2`, the worst of 5 angles at 390x844 is 0.09%. At 375x667 the worst of 2 is 0.13%, and at 414x896 the worst of 3 is 0.07%. Last round these phones measured 1.0 to 2.0%. Before and after at 3x: `$S/z-ad19.png`. The fix has a side effect, see AD-21. |
| AD-20 name too faint on sideways phones up to 260 px high | **Fixed**, by size rather than contrast | The name went from 22 to 24 px. That is where text counts as large, so the limit is 3:1 instead of 4.5:1. The contrast itself has barely moved: 4.22:1 at 568x232, 4.29 at 640x260, 4.35 at 533x240. It reads easily by eye. At 568x232 there is still 13.5 px between the name and the headline. `$S/m-land.png` |

**Regression check, AD-01 to AD-18: all hold**
- **Contrast (AD-01, 02, 03, 16):** the headline never drops below 3.18:1 and the sentence never below 4.62:1. I measured live at 5 sizes and stills at 5, over several scroll positions.
- **Layout (AD-02, 09, 17, 18):**
  - The name and headline stay apart, and the button is fully visible, at 13 sideways and short sizes.
  - There is no single-word last line at 14 sizes from 320 to 3440 px wide.
  - There is no horizontal overflow at any of these sizes.
- **Lit panel (AD-06):** 0% blown out, live and still, desktop and phone.
- **Drag (AD-10):** it turns the lens when live. The no-JavaScript and reduced-motion versions are complete, composed stills.
- **Phone darkness, live (AD-13):** 63 to 76% near-black between 168 and 506 px of scroll, the same as last round where I compared (338 and 422 px).
- **Large monitor (AD-12):** at most 0.11% stray pixels at 2560x1440, over 3 angles.
- **AD-04, 05, 07, 08, 11, 14, 15:** checked by eye, no regression.

## Open findings

**AD-21, minor (new, caused by this round's colour smoothing)**
- **Where:** live lens on sharp screens. It is clearest on phones: 390x844 at 2x, `ratio=2`, at rest and on the lit panel (scroll 1012 px).
- **Evidence:**
  - Lit panel at 1:1, showing last round, now, and the still: `$S/z-lit1x.png`. The same at 3x: `$S/z-lit.png`.
  - At rest, live beside the still: `$S/z-ho2x.png`, and at 4x `$S/z-red1.png`.
- **Wrong:** the dark edges between the rings have turned brick red or copper. They should be near-black or bronze, as in the still and in last round's build.
  - At rest, a red hairline runs under the bullseye. The affected pixels average RGB 81/8/0 live, against 44/34/30 in the still.
  - The rainbow fringes at the prism edges are also paler than in the still.

| 390x844 at 2x | Pure dark-red pixels, last round | Now | Still |
|---|---|---|---|
| Lit panel, 1012 px | 0.001% | 0.36% | 0% |
| At rest, lens at 0.65 | 0.04% | 0.62% | not taken at this angle |
| At rest, starting angle | not comparable | 0.15% | 0% |

- **Other screens:** 3x phones went from 0.08 to 0.28% at angle 0.15. A 2x laptop shows it weakly (0.07% on the lit panel). A 1x monitor at 1440x900 has none on the lit panel, and 2560x1440 is unchanged from last round.
- **Likely cause:** the last drawing pass smooths colour but keeps brightness. A dark pixel beside a bright warm one then takes on more colour than its brightness can carry.
- **Why only minor:** the lines are about 1 px wide on a phone and read as warm glass unless you compare them with the still.
- **Fixed:** ring edges as neutral as in the still (pure dark red under about 0.05%), with stray pixels still under 0.7%. For example, limit the smoothed colour by the pixel's own brightness, or skip smoothing across strong light-dark edges.

## Thin margins (these pass, so they are not findings)
- The first headline line on sideways phones is at 3.18:1 against a limit of 3:1.
- The sentence reaches 4.63:1 at 1440x900 (428 px) and 4.62:1 at 1920x1080 (508 px), against 4.5:1.
- The name at 24 px sits exactly on the large-text threshold. Any smaller and AD-20 returns.

## Section 4 of the brief
Nothing fails.
- **Looks:** the blue is a sky with a horizon, and the glow comes from the lamp. No particles, grids, glass cards or neon accent.
- **Layout:** left-aligned, with one headline, one sentence and one button.
- **Details:** no small labels, highlighted words, icons, arrows, numbering or monospace.
- **Type:** Ysabeau, which is not on the banned list. The spacing and line breaks look deliberate.
- **Motion:** no fade-and-slide entrances, hover lift or custom cursor seen. On hover the button only gets lighter.
- **Copy:** no banned words and no claims beyond section 1.
- **Lighthouse clichés:** none.
- **"Could another agency use this unchanged?"** No. The lens carries the page and only fits this name.

## Against the references
Side by side: `$S/m-refd.png`, `$S/m-refm.png`.
- **Apple:** the AirPods opening is the closest relative, also rings with thin spectral edges and text low on the left. Faro is dark, warm against blue, and shows a framed object in a place, so the two would not be confused. It holds up beside it.
- **Anthropic:** similar restraint, with fewer elements on the first screen.
- **FWA:** the page I compared is the awards index, not a winning site. Faro is far quieter.
- **Lens realism:** it reads as photographed glass. The rings have dark sides and thin bright rims, the lamp bends believably as the lens turns, and the lit panel keeps its ring detail. AD-21 is the one thing that works against this.

## Weakest and strongest screen
- **Weakest:** the stills on a phone at 253 to 338 px of scroll (390x844). They are 84 to 85% near-black, with the first lens leaving and only the lower rings of the second in view (`$S/s390-338.png`). At 338 px that is better than last round (90%). It is composed, not broken, and only visitors without the live lens see it. The dimmest live moment is desktop at 900 px, just before the lamp arrives (`$S/L1440-900.png`).
- **Strongest:** the live desktop at rest (`$S/D1440-a0.02.png`, and at 2560 `$S/A2560-a0.4.png`).

## Limits of this audit
- Everything was rendered in software. I did not see it on a real graphics chip or judge smoothness.
- I sampled angles and scroll positions, not every one. Contrast is measured on the background with the text hidden and a slight blur.
- The live contrast runs, and the desktop live scroll strip, used the default 0.75 drawing size.
- I read the art director reports of rounds 1 to 5, reused last round's measuring scripts, and compared with last round's screenshots. I did not open `DECISIONS.md`.
- I read parts of the source to plan tests and to find the likely cause of AD-21. I changed nothing in the project folder.

VERDICT: PASS
