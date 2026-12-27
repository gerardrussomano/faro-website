# References

Captured 27 December 2026 with Playwright at 1440 × 900 and on an iPhone 13 profile (390 × 664 visible).
Screenshots are in `audit/references/` (not committed: they belong to their owners).

| Site | Result |
|---|---|
| apple.com, apple.com/airpods-pro | Captured, desktop and phone |
| anthropic.com | Captured, desktop and phone (some images on another host did not load) |
| thefwa.com | Captured. Five December 2026 winners read through their case pages |
| mi.com | **Blocked.** Returned "Access Denied" to the browser. Skipped, as the brief allows |
| awwwards.com | **Blocked.** Returned 502. Skipped |
| The winning sites themselves | Not opened: they live on hosts this environment does not allow |

So the Xiaomi notes and first-hand award-site motion measurements are missing. Nothing below is guessed to fill that gap.

## Apple, product page (AirPods Pro 3)

| Measure | Desktop | Phone |
|---|---|---|
| Headline size | 64 px, 4.4% of width | 32 px, 8.2% of width |
| Line height / tracking | 1.06 / −0.9% | 1.13 / +0.4% |
| Hero | Object fills about 85% of the height; name, headline, price, one button | Object in the top half, text in the bottom half |
| Page length | 28,936 px, 32 screens | 25,434 px, 38 screens |
| Scroll per idea | about 2.8 screens (chapters of 2,239 to 3,006 px) | about 2.9 screens |
| Interface easing | 0.32 s and 0.24 s, `cubic-bezier(.4, 0, .6, 1)` | same |
| Light | White ground, one large soft source, colour only as a thin spectral fringe on concentric rings | same |

**Learn:** one idea gets nearly three screens. The object is cropped, never framed. Interface feedback stays under a third of a second and everything slower is tied to scroll.
**Avoid:** this page's signature is *spectral rings on white*. Faro's lens is also concentric and also splits light, so the two could be confused. Faro's rings therefore never appear on a white ground, always sit in a visible steel frame, and always show the world upside down inside them, because real glass does.

## Apple, home page

Headline 56 px (3.9%) over a 28 px line, two buttons, one object, six stacked panels of about 690 px. On a phone the headline drops to 32 px.
**Learn:** a second line at exactly half the size of the first is enough hierarchy.
**Avoid:** the stacked centred panels, the button pair.

## Anthropic

| Measure | Desktop | Phone |
|---|---|---|
| Opening statement | 40.8 px, 2.8% of width, line height 1.25 | 25 px, 6.4% |
| Largest type | 70 px, 4.9% | 48 px, 12.3% |
| Text | 21.4 px, line height 1.45 | 20 px |
| Page length | 3.7 screens | 6.4 screens |
| Motion | 0.15 to 0.25 s colour and opacity changes, nothing on scroll | same |

**Learn:** body text over 20 px reads as confidence. The page opens by saying what the company does in one plain sentence. It is short, and stops when it has finished.
**Avoid:** the cream ground, the serif, the announcement cards.

## FWA winners, December 2026

Read from the case pages of D-LAB, After Us, The Spark, Cartier Into the Wild (Immersive Garden) and The Manor (Terraform).
- Three of the five are one continuous place you move through, not a page with sections.
- The Spark is built on one line about light passing between people. One idea carries the whole piece.
- The Manor gives phones "a painted scroll tour" of the same house instead of a reduced version of the 3D one. The phone gets its own design.
- D-LAB gives visitors something made from their own input.

**Learn:** one place, one idea, a result that belongs to the visitor, and a separate phone design.
**Avoid:** intro screens, "click to enter", instructions before anything happens.

## What Faro takes from this, as numbers

| Rule | Value |
|---|---|
| Headline | 8.2% of width on desktop, 14.5% on a phone (larger than all of the above) |
| Body text | 20 px or more everywhere |
| Elements on the first screen | 5: name, headline, sentence, button, lens |
| Scroll per big moment | 2 to 3 screens; 1 screen of nothing but sky between day changes |
| Interface feedback | 0.18 s |
| Anything slower | tied to scroll, or the visible result of something the visitor did |
