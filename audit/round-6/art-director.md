# faro-art-director, stage D round 6 (all six scenes)

**Counts:** 1 blocker, 0 majors, 2 minors.
- **Blocker:** AD-46 is back. Quick scrolling dims the page until its text cannot be read, mostly while the visitor is slowing down or standing still.
- **Weakest screen:** the ERP words above "Nothing goes live unchecked." on the phone, 390x844 at about 8300 to 8600 px.
- **Verdict:** VERDICT: FAIL

**No report file.** I did not write `/tmp/claude-0/s/385578251129/scratchpad/r6/art-director.md`, because my own instructions forbid report files. The full report is below, ready to save there.

Evidence is in `/tmp/claude-0/s/385578251129/scratchpad/r6/ad/`, called `$A` below. Positions are pixels from the top. "The sheet" is the white paper in scene 5.

## Earlier findings

| ID | Status | Evidence |
|---|---|---|
| AD-46 page goes blank when skimmed | **Not fixed, it came back** | Fixed in round 4, held in round 5. See Blockers |
| AD-52 lens fades under the finished site | **Fixed** | Pillar, plate and glass are solid from 14300 to 14850 px at 1440x900. `$A/c4.png`, `$A/st-1x.png` |
| AD-53 paper bag touches the top | **Fixed** | Clear red above the handle at 10 window sizes, 320x568 to 1920x1080. `$A/bagall.png` |
| AD-54 square patches in the sea | **Partly fixed, minor** | See Minors |
| AD-55 "Your business nam" | **Fixed** | The prompt fits at 17 sizes. At 533x240 it needs 219 px and has 230 |
| AD-49 red lines under wrong fields | **Holds** | All three are 3 px, at 390 and 1440 wide. `$A/err-390.png`, `$A/err-1440.png` |
| AD-50 ghost of the lens under the sheet | **Holds** | Nothing shows under the sheet up to 14200 px. `$A/c4.png` |
| AD-51, AD-47, AD-48, AD-27 counter | **Hold** | `$A/ctA.png`, `$A/ctB.png` |
| AD-45 empty field after sending | **Holds** | Takes no space after sending or after copying. Appears only when copying fails |
| AD-34, AD-28 sketches | **Hold** | 21 sketches at 390, 768 and 1440 wide. `$A/skA.png`, `$A/skB.png`, `$A/skC.png` |
| AD-43 short last lines | **Holds** | 11 sizes. The hits were "Stop the light" on its own line and false alarms |
| AD-40 join between scenes 5 and 6 | **Holds** | `$A/c4.png`, `$A/c3.png` |
| AD-36, AD-38 new shop on tablets and small phones | **Hold** | 18 sizes: button on one line, all prices whole |
| AD-37 headline against the button | **Holds** | 23 desktop sizes: at least 46 px |
| AD-25, AD-41 phone held sideways | **Hold** | `$A/lsa.png` |
| AD-02, AD-09, AD-17, AD-18, AD-20 opening layout | **Hold** | 29 sizes, the button is whole at all of them. `$A/landA.png` |
| AD-01, AD-03, AD-16 opening contrast | **Hold on the stills** | Nothing below the limit at 16 sizes. Live lens by eye |
| AD-22, AD-24 header contrast | **Hold** | No header text below the limit in steps of 211 px (390x844) and 300 px (1440x900). Reduced motion by eye |
| AD-04 to AD-08, AD-11 to AD-15, AD-19, AD-21 lens | **Hold, by eye** | `$A/lva.png` (4 angles and one scrolled view), `$A/lma.png` (3 views) |
| AD-23, AD-26, AD-29 to AD-33, AD-35, AD-39, AD-42, AD-44 | **Hold, by eye** | `$A/c1.png`, `$A/c2.png`, `$A/c3.png`, `$A/fmA.png`, `$A/hnd.png`, `$A/rs3.png` |
| AD-10 drag offered on stills | **Not retested** | Held in round 5 |

## Blockers

**AD-46, blocker (returned): quick scrolling dims the page until the text cannot be read, mostly while the visitor slows down**
- **Where:** the whole page. Tested from 2600 and 8900 to 9000 px at 1440x900, from 2300 px at 390x844, and with reduced motion.
- **Evidence:** `$A/fk1.png` (one trackpad flick through scene 2), `$A/fk2.png` (two thumb flicks), `$A/fk3.png` (daylight), `$A/pd.png` (Page Down).

| Input | Darkest layer | Layer over 50% |
|---|---|---|
| 1440x900, one flick of 3000 px/s | 45% | never |
| 1440x900, one flick of 3500 px/s | 61% | 0.5 s |
| 1440x900, one flick of 4000 px/s | 78% | 0.8 s |
| 1440x900, two flicks | 80% | 1.7 s |
| 390x844, one flick of 5000 px/s | 49% | never |
| 390x844, two flicks (3000, 4500) | 61% | 0.7 s |

- **Contrast:**
  - Daylight text normally has 12.2:1. It drops to 1.63:1 after one flick of 4000 px/s, and stays under 4.5:1 for 1.25 s.
  - With reduced motion, three Page Downs 0.9 s apart also give 1.63:1. The text then stays under 4.5:1 for 0.84 s while the page stands still.
- **Wrong:**
  - The layer comes too late. In one flick the page is clear while it moves at 3 screens a second. It is darkest at about 0.6 screens a second, when the visitor starts to look.
  - In scene 2 it falls over the pass itself. The beam is meant to bring light and a better site, and the page goes dark instead. That is Faro's best argument.
  - In daylight it looks like a page that has not loaded. The still version, for people who want calm, gets it sooner and longer.
- **Why a blocker:** the brief says "Text contrast must hold at every point, including mid-transition." It also says every shadow and colour shift must be explained by the lens, the beam or the sky. All 8 flicks that were never covered in round 5 are in the same test, and 6 of them are now more than half covered.
- **Fixed:**
  - One flick, two flicks or Page Down at reading pace never put text below its contrast limit.
  - Any dimming in a real race ends as the page slows down, not after it. Below about 1 screen a second nothing is left of it.
  - Better: calm the light and dark changes in the scenes themselves, so the page needs no layer. The limit of three flashes a second must still hold.

## Majors

None.

## Minors

**AD-54, minor (remainder): thin vertical stripes beside the lens in the last scene**
- **Where:** scene 6 on desktop, 1440x900 from about 14500 px to the end, left and right of the lens and pillar.
- **Evidence:** `$A/q-15225.png` (plain, double sharpness), `$A/st-1x.png` (plain, enlarged), `$A/q-enh.png` (five times the contrast). The colour jumps 1 to 2 steps out of 255 between narrow bands. Under the form it is now smooth.
- **Wrong:** the squares under the form are gone, but where the photograph fades into the drawn sea there are pinstripes, with faint patches closer to the lens. They are already visible in a reduced screenshot.
- **Fixed:** a clean cut-out of the lens with no photographed sea around it.

**AD-56, minor (new to me, the image code is older): the finished site goes live without its cheeses**
- **Where:** scene 5, "It goes live.", 1440x900 at about 13850 px, 1024x768 at about 11900 px, and 390x844.
- **Evidence:** `$A/gd.png`, `$A/jt-11900.png`. The pictures were ready 1.03 to 1.07 s after the green page starts to rise, in 5 of 5 runs, on a fast and a slow connection.
- **Wrong:** the green page rises with its lower half empty. When it is in place, the cheeses pop in. The delay equals the length of the movement, so the pictures probably start to load only when it ends. This is the moment that shows the finished work.
- **Fixed:** the pictures are loaded before the green page starts to rise, and rise with it.

## Weakest and strongest screen

**Weakest: the ERP words and "Nothing goes live unchecked." on the phone.** 390x844 at about 8300 to 8600 px (`/home/user/faro-website/audit/round-6/390-10.jpg`, `$A/c3.png`).
- Two subjects share one flat grey screen, with a gap of about a quarter of a screen between them. There is nothing to look at or touch.
- It is clear and correct, so it is not a finding. It is the one layout that could sit on another agency's site.
- **Direction for a redesign:** keep a piece of the owner's side in view while the ERP words are read, as on desktop. Then let "Nothing goes live unchecked." arrive together with the sheet.

**Last round's weakest screen** (start of scene 5 on desktop) is much better. The large answers fill the sheet, and shrinking them above the draft shows what the draft is made of. `$A/c1.png`, `$A/c2.png`

**Strongest:** the opening, live and still. After it the corrected draft and the seven sketches.

## Section 4 of the brief

No item on the list fails.
- **Looks:** the blues are sky and sea with a horizon. No particles, grids, glass cards or neon.
- **Layout:** no centred opening, card rows, logo strip, row of numbers or testimonials.
- **Details:** no label above every heading, highlighted words, emoji, icon sets, arrows in buttons or monospace.
- **Type:** none of the banned fonts seen. The example shop, the sketches and the red pen have their own type, with a reason.
- **Motion:** no entrance fades, hover lifts, custom cursor or counting numbers seen. The motion director judges this in full.
- **Copy:** the worn-out phrases appear only in the draft that Faro crosses out.
- **Sketches:** seven, with really different layouts, type and colour.
- **"Could another agency use this unchanged?"** Only the weakest screen above comes close.
- **Client changes:** I saw no mention of AI on the page, and the intake shows the agreed email address.

## Against the references

Side by side: `$A/ref.png`.
- **Opening:** holds up next to the AirPods page. Both have one round object, cropped large, with the words low on the left. Faro has more depth and its own colour.
- **New shop:** bolder and easier to read than the work shown on the FWA page, once the layer is gone.
- **Start of scene 5:** as calm as Anthropic's text screens, and now with something large beside the words.
- **Join between scenes 5 and 6:** the object is crisp again, as on Apple's pages.
- **Lens realism:** dark sides, thin bright rims, a lamp that bends as the lens turns, and soft spectral edges. It reads as photographed at every live angle I saw. The stripes in AD-54 are the one thing that gives it away in daylight.

Nothing in Faro would be mistaken for one of these sites.

## Limits

- This machine has no graphics chip. I say nothing about smoothness.
- The flicks are simulated inertia, the same simulation as in rounds 3 to 5, not a real phone or trackpad. The Page Down results come from real key presses in the browser.
- The contrast in AD-46 is calculated from the measured strength and colour of the layer.
- I saw the live lens in the opening only, at 1440x900 and 390x844.
- I sent the form only as far as the message that opens an email. I did not see the state for a connected form.
- I read parts of the source, last round's code changes and the builder's notes on them, to plan tests and find causes. The findings rest on the running site. I changed nothing in the project folder.

VERDICT: FAIL
