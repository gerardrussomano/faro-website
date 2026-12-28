# faro-art-director, stage D round 3 (all six scenes)

**Totals:** 0 blockers, 2 majors, 5 minors. New this round: both majors (AD-45, AD-46) and two minors (AD-47, AD-48). AD-34, AD-40 and AD-43 are partly fixed and stay open as minors. The blocker and the major of round 2 are fixed.

Screenshots and scripts are in `/tmp/claude-0/s/385578251129/scratchpad/r3/ad/`, called `$A` below. Scroll positions are pixels from the top. "The new shop" is the finished cheese shop site in scene 2. "The sheet" is the white paper in scene 5.

**Warning about the round 3 captures:** in `/home/user/faro-website/audit/round-3/`, most pictures after the opening show the page under a nearly solid dark or pale layer. That layer is part of the site (AD-46). The capture script jumps one screen every 0.22 seconds, which sets it off. I judged the page on my own, settled screenshots.

## Earlier findings

| ID | Status | Evidence |
|---|---|---|
| AD-36 new shop broken on upright tablets | **Fixed** | 10 tablet sizes, 600x960 to 1024x1366: button on one line, clear of the cheeses, all prices whole. `$A/z-tab.png` |
| AD-37 headline runs into the button | **Fixed** | 23 desktop sizes: the gap is at least 46 px. It was 2 to 11 px |
| AD-34 sketch top margins and line spacing | **Partly fixed, minor** | See Minors |
| AD-38 fade over the shop's name | **Fixed** | 320x568, 360x560, 667x331, 568x232. `$A/z-tab.png`, `$A/z-ls568.png`, `$A/z-ls667.png` |
| AD-39 visitor's light invisible at dawn | **Fixed** | Rebuilt from scratch and now one of the best screens. `$A/z-dw.png`, `$A/z-dwm.png` |
| AD-40 end of scene 5 on the phone | **Partly fixed, minor** | Words and site now leave together. See Minors |
| AD-41 opening button cut at 568x232 | **Fixed** | Ends at 222 of 232 px. The button is whole at all 29 sizes tested. `$A/z-land.png` |
| AD-42 arrow in the trade menu | **Fixed** | Two clean strokes at normal, double and triple sharpness. `$A/z-chev.png` |
| AD-43 short last lines | **Partly fixed, minor** | The order bar is fixed. See Minors |
| AD-44 reduced motion shows the new shop first on the phone | **Fixed** | The old site now comes first. `$A/z-r390.png` |
| AD-22, AD-24 header contrast | **Hold** | Worst 11.17:1, whole page at 390x844 and 1440x900. Reduced motion checked by eye |
| AD-23 example label on the finished site | **Holds** | On the site while it is in place, at 390, 768, 1440, 1920 and 2560 wide |
| AD-25 phone held sideways | **Holds** | 568x232, 667x331, 844x390. `$A/z-ls568.png`, `$A/z-ls667.png`, `$A/z-ls844.png` |
| AD-26 to AD-29, AD-31 to AD-33, AD-35 | **Hold** | `$A/z-cta.png`, `$A/z-ctb.png`, `$A/z-fma.png`, `$A/z-fmb.png`, `$A/z-h390.png`, `$A/z-h1440.png` |
| AD-30 black gap after the opening | **Holds** | Same as round 2 on desktop, and gone at 390 and 768 wide |
| AD-01, AD-03, AD-16 text contrast in the opening | **Hold at rest, live lens** | Headline at least 5.19:1 and "Faro" 5.38:1 at 1440x900 (5 angles). At least 7.16:1 at 390x844 (3 angles). Not re-measured while scrolling |
| AD-02, AD-09, AD-17, AD-18, AD-20 opening layout | **Hold** | 29 window sizes. `$A/z-land.png` |
| AD-04 to AD-08, AD-11, AD-13 to AD-15 | **Hold** | By eye, stills and live. No blown-out pixels in the live pictures at rest |
| AD-10 drag offered on stills | **Holds** | Normal cursor on the stills |
| AD-12, AD-19 dotted colour, live | **Hold by eye** | `$A/z-live.png`, `$A/z-livem.png` |
| AD-21 red ring edges, live | **Holds** | At most 0.007% dark red pixels, against a target of about 0.05% |

## Blockers

None.

## Majors

**AD-45, major: an empty field without a label appears after the visitor sends the form**
- **Where:** scene 6, right after "Put my answers in an email", under the "Copy my answers" button. 1440x900 and 390x844.
- **Evidence:** `$A/b-fm6.png` (phone), `$A/a-fm6.png` (desktop), `$A/cp-ok.png` (after a successful copy).
- **Measured:** the field is marked as hidden, but the page's own style for text fields shows it anyway. It is 578 x 78 px on desktop.
- **Wrong:**
  - The visitor has just finished the form and sees one more blank line with a resize corner and nothing that says what it is for. It looks like a forgotten question, and nothing can be typed in it.
  - After a successful copy, the message says "Copied" and all the answers are printed again below it, 333 px tall.
  - This is the last step of the one thing the page is for.
- **Fixed:** the field shows only when copying fails, with its answers in it. In every other case nothing is there.

**AD-46, major: the page goes blank when someone skims it, and in the daylight half it first flashes dark**
- **Where:** the whole page. A guard against flickering lays a 93% opaque layer over everything except the header during fast scrolling.
- **Evidence:** `$A/z-skim.png`, `$A/z-skimm.png`. I scrolled with the inertia of a phone or trackpad, simulated:

| Window | Gesture | More than half covered |
|---|---|---|
| 390x844 | One flick, or two | Never |
| 390x844 | Three flicks in a row | 1.2 s, over 1.9 screens of page |
| 1440x900 | One trackpad flick | Never |
| 1440x900 | Two trackpad flicks | 1.2 s, over 1.7 to 1.8 screens of page |

- **Wrong:**
  - The layer comes at about 3.7 screens a second but only clears at about 0.4. So it still hides the page while the visitor has nearly stopped and is looking where they are. Busy owners skim like this, and they get an empty black or grey screen with ghost letters.
  - In the daylight half, the first time, the layer starts in the night colour. The brightness of the background drops from 0.69 to 0.11 and is back at 0.65 about 0.3 seconds later. A measure against flashes adds a flash across the whole window.
  - The brief says every shadow and colour shift must be explained by the lens, the beam or the sky. Nothing explains this one.
- **Fixed:** the layer has the right colour from its first frame, and is gone within about 0.3 seconds once the scroll drops below about 2 screens a second. The limit of three flashes a second still holds. Better still: calm the light and dark changes in the scenes themselves, so the page never has to be covered.

## Minors

**AD-34, minor (remainder): sketches on phone and tablet**
- **Where:** scene 3 after "Sketch my homepage".
- **Evidence:** `$A/z-skz.png`, `$A/z-skb.png`, `$A/z-skt.png`.
- **Wrong:**
  - "Installatiebedrijf Jeroen van Wijngaarden" at 390x844: the lines are 58 and then 48 px apart, so the first line seems to float loose.
  - Names start too close to the header: 10.5 px for "Café Restaurant De Gouden Leeuw" on the phone, against a side margin of 22 px, and about 15 px for "Studio Kade" at 768x1024, against 43 px.
- **Fixed:** even line spacing, and a top margin close to the side margin.

**AD-40, minor (remainder): the join between scenes 5 and 6 is empty**
- **Where:** 390x844, 12020 to 12230 px. 1440x900, about 14200 to 14650 px.
- **Evidence:** `$A/z-h390.png`, `$A/z-h1440.png`, `$A/pg/1440-14508.jpg`.
- **Wrong:** on the phone the lower half of the screen stays empty for about 210 px of scroll. It was 360 px. On desktop the words "It goes live." leave first, and then only a cut-off strip of the green site is left above a blank sky.
- **Fixed:** the lens rises into view while the site is still leaving.

**AD-43, minor (remainder): short last lines**
- **Where and evidence:** 390x844 and 360x800: "customers." and "your money." in scene 4 (`$A/pg/390-08891.jpg`, `$A/z-p360.png`). Scene 5: "or order." at 360 to 1920 wide, "right yet." at 360 to 412 wide (`$A/z-h390.png`, `$A/z-h1440.png`).
- **Fixed:** balanced lines.

**AD-47, minor: two cheese names run together on narrow phones**
- **Where:** scene 2, the new shop at 360 px wide (360x640 to 360x800), a common Android width.
- **Evidence:** `$A/nm-360x800.png`.
- **Wrong:** "Farm Cheddar" ends 5 px before "Alpine" starts, about one word space. It reads as one name, "Farm Cheddar Alpine". At 390 wide the gap is 15 px.
- **Fixed:** at least 12 px between the names.

**AD-48, minor: the owner's order rows have two different layouts on the phone**
- **Where:** scene 4, 390x844, after ordering twice.
- **Evidence:** `$A/z-ctz.png`.
- **Wrong:** order 13 has its number on its own line with the cheeses below it. Order 14, right above it, starts its cheeses on the same line as the number. In a list that has to be read at a glance, that looks like a mistake.
- **Fixed:** one layout for every row.

## Weakest and strongest screen

**Weakest: the join between scene 5 and scene 6.** 1440x900 at about 14500 px (`$A/pg/1440-14508.jpg`), and 390x844 at about 12200 px. A flat pale gradient with a cut-off strip of green at the top, just before the page asks for the intake. The brief wants the last scene almost empty, but that emptiness needs the lens in it. Here there is nothing to look at.

**Strongest:** the opening, live and still. After it the dawn window, which was the weakest screen last round.

## Section 4 of the brief

No item on the list fails.
- **Looks:** the blues are sky and sea with a horizon. No particles, grids, glass cards or neon.
- **Layout:** no centred opening, card rows, logo strip, row of numbers or testimonials.
- **Details:** no small label above every heading, no highlighted words, emoji, icon sets, arrows in buttons or monospace.
- **Type:** Ysabeau and Ysabeau Office for Faro itself, neither of them banned. The example shop, the sketches and the red pen have their own type, and that has a reason.
- **Motion:** I saw no entrance fades, hover lifts, custom cursor or counting numbers. The motion director judges this in full.
- **Copy:** the worn-out phrases appear only in the draft that Faro crosses out.
- **Sketches:** seven, with different layouts, type and colour.
- **"Could another agency use this unchanged?"** Not the lens, the flash, the beam, the counter or the corrected draft.
- **Client changes:** the page does not mention AI, and the intake shows the agreed email address.

## Against the references

Side by side: `$A/z-ref.png` (desktop), `$A/z-refm.png` (phone).
- **Opening:** holds up next to the AirPods page. Both have one object, cropped large, with the words low on the left. Faro has more depth and its own colour.
- **New shop:** now as confident at 1440x900 as at 1920x1080. The crowded button is gone.
- **Dawn:** last round it lost the comparison. Now it has one sharp thing to look at, as Apple's quiet screens do.
- **Counter:** denser than the references, but the order is clear.
- **Join between scenes 5 and 6:** the one place that falls short. Apple's quiet screens still show an object.
- **Lens realism:** the glass has dark sides, thin bright rims, a lamp that bends as the lens turns and faint spectral edges. It reads as photographed at every angle I saw.

The FWA pictures show the awards index, not a winning site. Nothing in Faro would be mistaken for one of these sites.

## Limits

- This machine has no graphics chip. I say nothing about smoothness.
- I saw the live lens at 1440x900 and 390x844, at three to five angles each.
- The scroll inertia in AD-46 is a simulation, not a real phone or trackpad. The site's own reaction to that speed was measured. Simulated touch flicks in the browser also set it off, in 3 of 12 runs.
- I sent the form only as far as the message that opens an email. I did not see the state for a connected form.
- I read parts of the source and the copy to plan tests. I changed nothing in the project folder.

VERDICT: FAIL
