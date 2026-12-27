# faro-art-director, stage B round 4

**Totals:** 0 blockers, 0 majors, 2 minors (one carried over, one new). I judged scene 1 only.

Screenshots are in `/tmp/claude-0/s/385578251129/scratchpad/audit-b4-art/`, called `$S` below. Lens angles are in radians.

## Earlier findings

| ID | Status | Evidence |
|---|---|---|
| AD-16 sentence contrast on sideways phones, live | **Fixed** | See the contrast table below. The sky now darkens before the sentence reaches it, and there is no grey box. Frames: `$S/m568.png`, `$S/m1024.png` |
| AD-17 button cut off | **Fixed** | At rest the button spans y 185 to 222 of 232 (568x232) and y 193 to 230 of 240 (533x240). Fully visible in both. `$S/land-568x232.png`, `$S/land-533x240.png` |
| AD-12 dotted colour fringes, live | **Not fully fixed, minor** | Details below |

**AD-16, lowest sentence contrast while scrolling (limit 4.5:1)**

| Window | Lowest contrast | Scroll position |
|---|---|---|
| 568x232 | 7.19:1 | 60 px |
| 667x375 | 7.98:1 | 112 px |
| 844x390 | 8.63:1 | 0 px |
| 1024x480 | 7.74:1 | 192 px |
| 568x320 | 7.05:1 | 80 px |
| 533x240, lens at 0.4 | 5.17:1 | 52 px |

I also turned the lens through a full panel at rest at 568x232. The single brightest point behind the sentence reaches 4.50:1, at angle 0.43. 98% of the area there is at 9.8:1 or better.

**Regression check**
- **AD-01 to AD-03, AD-09, AD-13:** re-measured, all hold.
  - The headline never drops below 3:1.
  - The name and headline stay apart from 533x240 to 844x390.
  - There are no single-word last lines at the 11 sizes I tested.
  - The live phone view is 62 to 68% near-black at 20 to 40% of the scroll.
- **AD-06:** holds. 0% of the lit panel is blown out.
- **AD-04, AD-05, AD-07, AD-08, AD-11, AD-14, AD-15:** checked by eye, no regression.
- **AD-10:** not retested. I did not test dragging.

## Open findings

**AD-12, minor (remainder)**
- **Where:** 2560x1440, scroll 0, live at `ratio=0.96`, lens at 0.4. Screenshots: `$S/A2560-a0.4.png`, crop `$S/z2.png`.
- **Wrong:** the orange streaks in the lower left prisms still break into red and green dots. Stray off-colour pixels are 0.75%, against last round's target of under about 0.7%.
- **Elsewhere it meets the target:** at most 0.54% at 1440x900, 0.39% at 1920x1080 and 0.16% on the phone. The 1440 still measures 0.28%.
- **Fixed:** under 0.7% at that angle too.

**AD-18, minor (new)**
- **Where:** 568x232, scroll 0, still and live. Screenshot: `$S/land-568x232.png`. 533x240 and 640x260 look similarly tight.
- **Wrong:** making the button fit has squeezed the text block.
  - The gaps are 5 px between headline and sentence, and 7 px between sentence and button.
  - The button label (20 px) is larger than the sentence (16 px) and close to the headline (27 px), so the button dominates.
  - The sentence runs to x 283, over the lens, which starts near x 207.
- **Fixed:** a button label no larger than the sentence, gaps of about 10 px, and the sentence kept on the dark area.

## Thin margins (these pass, so they are not findings)
- On sideways phones the first headline line sits on the brightest sky at rest, at 3.18:1. The limit for large text is 3:1, but this is a light weight at 27 px on the smallest size.
- The sentence drops to 4.62:1 at 1440x900 (428 px) and at 1920x1080 (508 px). Any brighter sky would fail.

## Section 4 of the brief
Nothing fails.
- **Looks:** the blue is a sky with a horizon, and the glow around the lit panel comes from the lamp.
- **Layout:** left-aligned, with one headline, one sentence and one button.
- **Details:** no labels, icons, arrows, numbering or highlighted word.
- **Type:** Ysabeau, which is not on the banned list.
- **Motion:** no fade-and-slide entrances or custom cursor seen.
- **Copy:** none of the banned phrases.
- **Lighthouse clichés:** none.
- **"Could another agency use this unchanged?"** No, because the lens carries the page.

## Against the references
Side by side: `$S/ref-d.png`, `$S/ref-m.png`.
- **Apple:** Faro matches the AirPods page for one object and one idea per screen. The bold crop and the split between warm lamp and blue sky give it more mood.
- **Anthropic:** similar restraint, with fewer elements on the first screen.
- **Recognisability:** none of the reference sites is recognisable in it.
- **Lens realism:** it reads as photographed glass. The rings have dark edges and bright rims, colour appears only at the prism edges, and the lit panel keeps its ring detail.

## Weakest and strongest screen
- **Weakest:** the stills on a phone at 30 to 50% of a screen of scroll (390x844, 253 to 422 px). They are 85 to 90% near-black, with the first lens leaving and only faint arcs of the second below the button (`$S/s390-0.3.png`). It was the weakest last round too. The dimmest live moment is desktop at 90 to 100% of a screen, just before the lamp arrives.
- **Strongest:** the live desktop at rest (`$S/L1440-0.png`) and the lit panel (`$S/L1440t-1.3.png`).

## Limits of this audit
- Everything was rendered in software. I did not see it on a real graphics chip, and I did not judge smoothness.
- Contrast was measured on the background with the text hidden and a slight blur. Most sizes were measured at one lens angle. I turned the lens through a full panel only at 568x232, 844x390 and 1440x900 at rest, and at 390x844 at 200 and 336 px of scroll.
- For AD-12 I sampled angles rather than testing every one: 0 to 0.6 at 1440, 0.05 to 0.55 at 1920, and five angles at 2560.
- After port 4390 stopped, I finished on port 4392 with the helper script, as instructed.
- I read the art director's reports from rounds 1 to 3 to identify the earlier findings. I did not read `DECISIONS.md`.

VERDICT: PASS
