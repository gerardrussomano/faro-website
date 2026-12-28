# faro-art-director, stage D round 2 (all six scenes)

**Totals:** 1 blocker, 1 major, 8 minors. The blocker, the major and 7 of the minors are new (AD-36 to AD-44). AD-34 stays open as a minor. The four blockers and four majors of round 1 are all fixed.

Screenshots and scripts are in `/tmp/claude-0/s/385578251129/scratchpad/r2/ad/`, called `$A` below. Scroll positions are pixels from the top. "The new shop" is the finished cheese shop site in scene 2. "The sheet" is the white paper in scene 5.

## Earlier findings

| ID | Status | Evidence |
|---|---|---|
| AD-22 header text on top of page text | **Fixed** | Contrast of the name and link, checked down the whole page: worst 11.1:1 at 390, 768, 1440 and 1920 wide. The header now has a backing in the page's own colour |
| AD-23 finished example site not labelled | **Fixed** | "Example business" now sits on the green site itself. Visible all the time the panel is in place: 13338 to 13878 px at 1440x900, 11491 to 12271 px at 390x844 |
| AD-24 header with reduced motion | **Fixed** | Worst 11.17:1 at 1440x900 and 390x844. `$A/z-r1440.png`, `$A/z-r390.png` |
| AD-25 phone held sideways | **Fixed** | 568x232, 667x331, 667x375, 844x390: scenes 4 and 5 are whole and readable. `$A/z-ls568.png`, `$A/z-ls667.png`, `$A/z-ls844.png` |
| AD-26 focus box through a label | **Fixed** | `$A/z-foc.png` |
| AD-27 order rows cut off | **Fixed** | All cheeses are shown, even five in one order. `$A/z-cta.png`, `$A/z-ctm.png` |
| AD-28 hair sketch erases the name | **Fixed** | Four names, short and long, all readable. `$A/z-ska.png`, `$A/z-skm.png` |
| AD-29 process text cut on the phone | **Fixed** | All four steps are whole next to their sheet. A smaller leftover is AD-40. `$A/z-h.png` |
| AD-30 black gap | **Fixed** | Empty for 0.08 to 0.16 of a screen at four widths. It was 0.45 to 0.55 |
| AD-31 place of the handwriting | **Fixed** | "Tuesday to Saturday." now sits above "six days a week". `$A/z-hand.png` |
| AD-32 "Stop the light" off the margin | **Fixed** | On the margin at 1440 and 1920 |
| AD-33 one-word lines in the intake | **Fixed** | `$A/z-fma.png`, `$A/z-fmm.png` |
| AD-34 sketch line spacing and top margin | **Not fully fixed, minor** | Details under Minors |
| AD-35 lens on a floating disc | **Fixed** | It stands on a cast pedestal now. `$A/d-15300.png`, `$A/e-12871.png` |
| AD-01, AD-03, AD-16 text contrast in the opening | **Hold**, now also measured on the live lens | Headline at least 6.42:1 and "Faro" 5.38:1 at 1440x900 (5 angles). At least 7.27:1 at 390x844 (3 angles) |
| AD-02, AD-09, AD-17, AD-18, AD-20 opening layout | **Hold** at 28 of 29 window sizes, 320x454 to 3440x1440 | The exception, 568x232, is AD-41 |
| AD-04 to AD-08, AD-11, AD-13 to AD-15 | **Hold** | By eye, stills and live |
| AD-10 drag offered on stills | **Holds** | Normal cursor and no drag hint on the stills |
| AD-21 red ring edges, live | **Holds** (target: under about 0.05% pure dark red) | At most 0.013% at 390x844 at full sharpness (2 angles) and 0.005% at 1440x900 (2 angles). `$A/z-dot2.png` |
| AD-12, AD-19 dotted colour, live | **Hold by eye** | None seen at full sharpness on 390x844. Not re-measured. The live 1440x900 pictures were taken at the lower sharpness the site uses without a graphics chip |

## Blockers

**AD-36, blocker: the new shop is broken on every upright tablet I tested**
- **Where:** scene 2, about 4700 to 5620 px at 768x1024. Ten of ten sizes: 600x960, 744x1133, 768x954, 768x1024, 810x1080, 820x1106, 820x1180, 834x1194, 912x1368, 1024x1366.
- **Evidence:** `$A/shop-768.png`, `$A/z-tab.png`, `$A/z-tabs.png`. The builder's own `/home/user/faro-website/audit/round-2/768-05.jpg` shows it too.
- **Wrong:**
  - The button text breaks into two lines, and the Farm Cheddar covers the second. The visitor reads "Order online, collect in the" and then a cheese.
  - At 768x954 the cheese also covers the start of "Order".
  - The bottom row of prices is sliced by the caption bar:

| Window | Prices end at | Shop is cut at |
|---|---|---|
| 768x1024 | 965 px | 953 px |
| 810x1080 | 1022 px | 1009 px |
| 820x1106 | 1046 px | 1035 px |

- **Why a blocker:** this screen is the page's main proof that Faro makes good websites. On a tablet the "after" has a covered button and cut prices, so it would make a visitor distrust Faro.
- **Fixed:** at every upright tablet size, with and without browser bars, the button is on one line and clear of every cheese, and all six prices are whole.

## Majors

**AD-37, major: on desktop the new shop's headline runs into its button**
- **Where:** scene 2, about 4950 to 6100 px at 1440x900.
- **Evidence:** `$A/shop-1440.png`, `$A/z-shop.png`. Space between "wait." and the button, measured at 23 window sizes:

| Windows | Space |
|---|---|
| 1024x694, 1024x768 | 2 px |
| 1080x736, 1080x810, 1180x746, 1180x820, 1194x834 | 6 to 7 px |
| 1366x950, 1366x1024, 1440x900, 1512x982 | 8 to 9 px |
| 1680x1050, 1728x1117, 1920x1200 | 9 to 11 px |
| 1366x768, 1440x789, 1440x820, 1512x860, 1680x939, 1728x1000, 1920x950, 1920x1080, 2560x1300 | 104 px or more |

- **Wrong:** the full stop and the button have the same dark green and stand on the same line, so they read as one shape. The headline is 65 to 123 px tall at these sizes, so a gap of 2 to 11 px looks like a mistake. It is new since round 1: the button text got longer.
- **Fixed:** at least 40 px between the headline and the button at every width, or the button on its own line.

## Minors

**AD-34, minor (remainder): top margin and line spacing in the sketches**
- **Where:** scene 3 after "Sketch my homepage", 1440x900 and 390x844.
- **Evidence:** `$A/z-1.png`, `$A/z-fade.png`, `$A/z-n.png`.
- **Wrong:**
  - "Something else" on desktop: the name starts 12 px under the header's edge, against a side margin of 57 px. It looks pushed up.
  - The same sketch on the phone: the tops of the tall letters start at 73.5 px, inside the header's fade, which ends at 76 px.
  - "Installatiebedrijf Jeroen van Wijngaarden" on the phone has visibly uneven space between its lines.
- **Fixed:** a top margin close to the side margin, the name fully below the fade, and even line spacing.

**AD-38, minor: the header's dark fade lies over the new shop's name on small and sideways phones**
- **Where:** scene 2 at 320x568, 360x560, 667x331 and 568x232.
- **Evidence:** `$A/z-fade.png`, `$A/z-568.png`. At 360x560 the tops of the letters in "Brine & Wendel" have 2.1:1 against the fade. At 667x331 it falls to about 1:1.
- **Fixed:** the whole name below the fade.

**AD-39, minor: the visitor's own light cannot be seen at dawn**
- **Where:** the window between scenes 3 and 4. 1440x900 at 7950 and 8100 px, 390x844 at 6776 and 6900 px.
- **Evidence:** `$A/z-far.png`, `$A/z-dcmp.png`, `$A/z-sun.png`.

| Window | Scroll | Light against the sky |
|---|---|---|
| 1440x900 | 7950 | 1.06:1 |
| 1440x900 | 8100 | 1.01:1 |
| 390x844 | 6776 | 1.10:1 |
| 390x844 | 6900 | 1.01:1 |

- **Wrong:** the light on the horizon is the point of this scene, but the sky is already bright when the horizon comes into view. In round 1 the light was visible against a darker sky. With reduced motion it is visible, but it looks like a pin: a sharp dot on a hard-ended stick in a blurred picture.
- **Fixed:** the light is clearly visible while the horizon is still dark, with a soft, broken reflection.

**AD-40, minor: the end of scene 5 on the phone comes apart**
- **Where:** 390x844, about 11941 to 12420 px.
- **Evidence:** `$A/z-h.png`.
- **Wrong:** the words under "It goes live." slide behind the green site, which stays still. Then the lower half of the screen is empty for about 360 px until the lens enters.
- **Fixed:** the words and the site leave together, and the lens follows directly.

**AD-41, minor: the opening button is cut at 568x232**
- **Where:** 0 px, a small phone held sideways with browser bars.
- **Evidence:** `$A/z-568b.png`. The button ends at 237 px in a window of 232 px. It fitted in round 1; the longer sentence now takes four lines.
- **Fixed:** the whole button in view.

**AD-42, minor: the arrow in the "Your trade" menu has a broken point**
- **Where:** scene 6, 1440x900 and 390x844.
- **Evidence:** `$A/z-chev2.png`, enlarged.
- **Wrong:** the two strokes cross and end in a small fork, with notches along the strokes. On a normal-sharpness screen it looks uneven.
- **Fixed:** two clean strokes that join in one point.

**AD-43, minor: short last lines on the phone**
- **Where:** 390x844, 8862 to 9073 px, and the order bar in scene 4.
- **Evidence:** `$A/s390-08862.jpg`, `$A/m-ct0.png`. "your money.", "customers." and "250 g." stand alone on a line.
- **Fixed:** balanced lines.

**AD-44, minor: with reduced motion the phone shows the new shop under the words about the old one**
- **Where:** reduced motion, 390x844, about 633 px.
- **Evidence:** `$A/r390-01.png`.
- **Wrong:** the headline says "This was its website." and the first thing under it is the top of the new shop, because the still beam has already passed there. The old site only shows lower down.
- **Fixed:** the old site is the first thing under that headline.

## Weakest and strongest screen

**Weakest: the dawn window**, 1440x900 at 8100 px (`$A/d-8100.png`), phone at 6900 px. It is a full screen of blurred bars with nothing in focus and no words, and its one idea, the visitor's light on the horizon, cannot be seen (AD-39). It is the only picture on the page that does not look photographed. The tablet shop looks worse today, but that is a layout fault in a good screen.

**Strongest:** the opening, and the lens in daylight beside the form.

## Section 4 of the brief

No item on the list fails.
- **Looks:** the blues are sky with a horizon. No particles, grids, glass cards or neon.
- **Layout:** no centred opening, card rows, logo strip, row of numbers or testimonials.
- **Details:** no small label above every heading, no highlighted words, emoji, icon sets, arrows in buttons or monospace.
- **Type:** Ysabeau and Ysabeau Office, neither of them banned. The example shop, the sketches and the red pen have their own type, and that has a reason.
- **Copy:** the worn-out phrases appear only in the draft that Faro crosses out.
- **Client changes:** the page copy does not mention AI, and the intake shows the agreed email address.

## Against the references

Side by side: `$A/z-ref.png` (desktop), `$A/z-refm.png` (phone).
- **Opening:** holds up next to the AirPods page. Both have one object, cropped large, with the words low on the left. Faro has more depth and its own colour, and reads faster than Anthropic's opening paragraph.
- **New shop:** at 1920x1080 it has the confidence of the FWA work. At 1440x900 the crowded button (AD-37) is a mistake none of the references makes.
- **Counter:** denser than anything in the references, but the order is clear: the total first, then the orders, then the stock.
- **Form:** calmer than the references. The lens gives it a focus that a form normally lacks.
- **Dawn:** the one screen that loses the comparison. Apple's empty screens always hold one sharp thing.

## Limits

- This machine has no graphics chip. I say nothing about smoothness.
- I saw the live lens at 1440x900 and 390x844, at two to five angles each.
- I sent the form only as far as the message that opens an email. I did not see the state for a connected form.
- I read parts of the source and the copy to plan tests. I changed nothing in the project folder.
- Several upright tablet and desktop sizes were checked in scene 2 only.

VERDICT: FAIL
