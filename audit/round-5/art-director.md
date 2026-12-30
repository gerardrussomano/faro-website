# faro-art-director, stage D round 5 (all six scenes)

**Totals:** 0 blockers, 0 majors, 4 minors. All four are new (AD-52 to AD-55). AD-52 is a step back since round 4. All five minors that were open after round 4 are fixed.

Screenshots and scripts are in `/tmp/claude-0/s/385578251129/scratchpad/r5/ad/`, called `$A` below. Scroll positions are pixels from the top. "The sheet" is the white paper in scene 5.

## Earlier findings

| ID | Status | Evidence |
|---|---|---|
| AD-49 only one wrong field gets a red line | **Fixed** | All three wrong fields have the same red line of 3 px, at 390 and 1440 wide. `$A/err-390.png`, `$A/err-1440.png` |
| AD-50 ghost of the lens under the sheet during "We check." | **Fixed** | Nothing shows under the sheet until "It goes live.", at 1366, 1440 and 1920 wide. `$A/z-gh.png`. The fix caused AD-52 |
| AD-51 "Fetch more" squeezed in on the phone | **Fixed** | 32 px high, was 22. About 9 px to the letters of "Fresh goat", was 3 px to the line box. `$A/z-none.png` |
| AD-34 sketch top margins and line spacing | **Fixed** | "Something else" at 390x844: "Studio Kade" starts 20.5 px below the header, "Van der Meer & Zonen" 22 px. `$A/z-skb.png`. The paper bag is a separate case, see AD-53 |
| AD-43 short last lines | **Fixed** | Checked after scrolling at 11 window sizes from 320 to 2560 px wide. No text ends in a stray word. "Stop the light" stands on its own line on purpose |
| AD-45 empty field after sending the form | **Holds** | `$A/z-cp.png` |
| AD-46 page goes blank when skimmed | **Holds** | 8 simulated flicks, never covered. Racing through the whole page still brings up the cover, gone within 0.4 s after the stop. That is accepted |
| AD-47, AD-48 cheese names, order rows | **Hold** | `$A/z-tab.png`, `$A/z-ctb.png` |
| AD-40 empty join between scenes 5 and 6 | **Holds** | No longer empty. `$A/z-jn.png`, `$A/z-t.png` |
| AD-22, AD-24 header contrast | **Hold** | No header text below the limit on the whole page at 1440x900 and 390x844. Reduced motion by eye |
| AD-23 example label on the finished site | **Holds** | 390, 768, 1440, 1920 and 2560 wide |
| AD-25, AD-41 phone held sideways | **Hold** | 568x232, 667x331, 844x390. `$A/z-ls.png`. One new detail is AD-55 |
| AD-26 to AD-29, AD-31 to AD-33, AD-35 | **Hold** | `$A/z-fma.png`, `$A/z-fmb.png`, `$A/z-cta.png`, `$A/z-ska.png`, `$A/z-hand.png` |
| AD-30 black gap after the opening | **Holds** | No completely empty frame in steps of 20 px, at 390, 768, 1440 and 1920 wide |
| AD-36, AD-38 new shop on tablets and small phones | **Hold** | 18 sizes: button on one line, all prices whole. `$A/z-tab.png` |
| AD-37 headline against the button | **Holds** | 22 desktop sizes: at least 46 px |
| AD-39 visitor's light at dawn | **Holds** | `$A/z-n.png`, `$A/M2.png` |
| AD-42 arrow in the trade menu | **Holds** | `$A/u-15400.png` |
| AD-44 old shop first with reduced motion | **Holds** | `$A/z-r390.png` |
| AD-01, AD-03, AD-16 text contrast in the opening | **Hold** | Stills: nothing below the limit at 16 window sizes. Live lens: about 5.9:1 or better in the one frame I measured (1440x900, 400 px), the rest by eye |
| AD-02, AD-09, AD-17, AD-18, AD-20 opening layout | **Hold** | 29 window sizes, the button is whole at all of them. `$A/z-land.png` |
| AD-04 to AD-08, AD-11, AD-14, AD-15 | **Hold** | By eye, stills and live. `$A/P1.png`, `$A/z-dkw.png` |
| AD-10 drag offered on stills | **Holds** | Normal cursor on the stills at 1440x900 and 390x844 |
| AD-13 dark phone lens, live | **Holds** | Lit glass is in view at all 6 positions. Near-black pixels peak at 72% at 650 px. `$A/z-dk.png` |
| AD-12, AD-19, AD-21 dots and red edges, live | **Hold, by eye** | 5 desktop frames, 2 phone angles at rest. The only dots are the small known patch at 20 degrees. `$A/z-lr.png` |

## Blockers

None.

## Majors

None.

## Minors

**AD-52, minor: the lens fades away under the hard edge of the finished site**
- **Where:** join between scenes 5 and 6 on desktop. 1440x900 from about 14250 to 14800 px. The same at 1024x768, 1366x768, 1920x1080 and 2560x1440. Not on phones or upright tablets.
- **Evidence:** `$A/z-e2.png` (enlarged), `$A/e-14500.png`, `$A/e-14600.png`, `$A/z-jn.png`. Round 4 at the same place, with solid iron and glass: `$A/z-j4.png`.
- **Wrong:** the grey wall now ends in a soft band of about 110 px that lies over the lens. First the pillar shows as a grey smear, then the iron plate goes milky, then the bottom of the glass. The green page just above it has a razor-sharp edge, so the lens looks see-through instead of standing behind something. It is the main object of the page, right before the form.
- **Fixed:** the lens and its pillar are solid wherever they are visible, as in round 4. Only the sky may fade into the wall. Nothing shows under the sheet before "It goes live.", as now.

**AD-53, minor: the paper bag touches the top of its sketch**
- **Where:** scene 3, trade "Shop", every phone and the upright tablet: 320x568, 360x640, 390x664, 390x844, 412x915 and 768x1024.
- **Evidence:** `$A/z-bag.png`, `$A/k390-shop-Fleur.png`. The handle starts 1 to 2 px below the header. On desktop it is 16 to 27 px.
- **Wrong:** it is neither cropped nor clear of the edge, so it looks like a mistake. The side margin is 22 px.
- **Fixed:** about 20 px of red above the handle, or a handle that clearly runs out of the picture.

**AD-54, minor: square patches in the morning sea behind the form**
- **Where:** scene 6 on desktop, 1440x900 at 15400 px, clearest at double sharpness around "Your email address" and under the button. Also at normal sharpness at 14500 px, left of "Your turn."
- **Evidence:** `$A/z-blk.png` is a plain crop with nothing enhanced. `$A/z-blk5.png` is the same crop with five times the contrast. The colour jumps by 1 to 3 steps out of 255 between blocks of roughly 20 to 60 px wide.
- **Wrong:** greenish and lilac squares in what should be a smooth sea. They are faint, but this is the calmest screen and it has little else to look at. It looks like a picture saved too small.
- **Fixed:** a smooth sea, for example with this picture saved at a higher quality, or with the sky and sea drawn as a gradient behind a cut-out lens.

**AD-55, minor: "Your business nam" on small phones held sideways**
- **Where:** scene 3, the name field at 533x240, 568x232, 568x320 and 600x300.
- **Evidence:** `$A/ph-568.png`, `$A/ls568-03.png`. The words need 266 px and the field is 230 to 259 px wide. From 640 px wide they fit.
- **Wrong:** the prompt in the most important field of the scene is cut off in the middle of a word.
- **Fixed:** smaller letters or a wider field, so that the whole prompt fits.

## Weakest and strongest screen

**Weakest: the start of scene 5 on desktop, "Nothing goes live unchecked." and "You answer."** 1440x900 from about 10820 to 12180 px (`$A/pg/1440-10989.jpg`, `$A/pg/1440-11880.jpg`).
- For 1.5 screens of scrolling the picture is a short text on flat grey next to a sheet that is two thirds blank. The only event is three small answers being filled in.
- It is the quietest stretch of the page, and it comes just before the best argument Faro has: the red pen.
- It works and it is clear, so I do not count it as a finding.
- **Direction for a redesign:** let the owner's answers fill the sheet in large letters while "You answer." is read, and let them shrink to the top when the draft arrives. Then the sheet is never empty, and the visitor sees that the answers are what the draft is made of.

**Runner-up:** the same passage on the phone, 390x844 at about 8350 px (`$A/z-qm.png`). The ERP words and "Nothing goes live unchecked." still share one grey screen.

**Last round's weakest screen** is much better on desktop. The words about the ERP now stand beside the owner's side of the counter, at all four desktop sizes from 1024x768 to 1920x1080 I looked at. `$A/z-erp.png`

**Strongest:** the opening, live and still. After it the dawn window and the corrected draft.

## Section 4 of the brief

No item on the list fails.
- **Looks:** the blues are sky and sea with a horizon. No particles, grids, glass cards or neon.
- **Layout:** no centred opening, card rows, logo strip, row of numbers or testimonials.
- **Details:** no small label above every heading, no highlighted words, emoji, icon sets, arrows in buttons or monospace.
- **Type:** Faro itself uses none of the banned fonts. The example shop, the sketches and the red pen have their own type, and that has a reason.
- **Motion:** I saw no entrance fades, hover lifts, custom cursor or counting numbers. The motion director judges this in full.
- **Copy:** the worn-out phrases appear only in the draft that Faro crosses out.
- **Sketches:** seven, with different layouts, type and colour. I tried 16 combinations of name and trade, from "Bo" to "Praktijk voor Fysiotherapie en Podotherapie". All are readable.
- **"Could another agency use this unchanged?"** Not the lens, the flash, the beam, the counter or the corrected draft. The first screen of scene 5 comes closest.
- **Client changes:** the word AI is nowhere in the page text or the page description, and the intake shows the agreed email address.

## Against the references

Side by side: `$A/z-ref.png` (desktop).
- **Opening:** holds up next to the AirPods page. Both have one round object, cropped large, with the words low on the left. Faro has more depth and its own colour.
- **New shop:** bolder and easier to read than the winning work shown on the FWA page.
- **Join between scenes 5 and 6:** Apple also lets an object rise from below, but the visible part of it stays crisp. Faro did that last round and does not now (AD-52).
- **Text screens:** last round Faro was behind Anthropic because its words stood alone. On desktop there is now always something beside them.
- **Lens realism:** the glass has dark sides, thin bright rims, a lamp that bends as the lens turns, and soft spectral edges. It reads as photographed at every live angle I saw.

Nothing in Faro would be mistaken for one of these sites.

## Limits

- This machine has no graphics chip. I say nothing about smoothness.
- I saw the live lens in the opening at 1440x900 and 390x844, and in later scenes on the phone only.
- The scroll inertia in AD-46 is a simulation, not a real phone or trackpad.
- I sent the form only as far as the message that opens an email. I did not see the state for a connected form.
- I read parts of the source, the copy and last round's code changes, to plan tests and to find what caused AD-52. I changed nothing in the project folder.

VERDICT: PASS
