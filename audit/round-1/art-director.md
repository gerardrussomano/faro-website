# faro-art-director, stage D round 1 (all six scenes)

**Totals:** 4 blockers, 4 majors, 6 minors, all new. Earlier findings AD-01 to AD-21: none open.

Screenshots and scripts are in `/tmp/claude-0/s/385578251129/scratchpad/r1/ad/`, called `$A` below. Scroll positions are pixels from the top. "Order rows" are the owner's list of orders in scene 4. "The sheet" is the white paper in scene 5.

## Earlier findings

| ID | Status | Evidence |
|---|---|---|
| AD-21 red ring edges, live lens on sharp phones | **Fixed** (target: under about 0.05% pure dark red) | 390x844 at 2x, live. Lit panel (1012 px): 0.36% last round, 0% now. At rest, angle 0.65: 0.62% last round, 0.002% now. `$A/c-L390.png` |
| AD-12, AD-19 dotted colour, live | **Hold** | Stray off-colour pixels: at most 0.08% at 1440x900 (4 angles) and 0.01% at 390x844 at 2x (3 angles). 2560 px not measured this round |
| AD-01, AD-03, AD-16 text contrast in the opening | **Hold on the stills** | Headline at least 3.19:1 at 1440x900, 390x844, 667x375 and 568x232, over the first 45% of a screen of scroll. Live: checked by eye only |
| AD-02, AD-09, AD-17, AD-18, AD-20 opening layout | **Hold** | 390x844, 360x640, 667x375, 844x390, 568x232, 768x1024, 1920x1080. `$A/c-land.png`, `$A/c-568.png` |
| AD-04 to AD-08, AD-11, AD-13 to AD-15 | **Hold** | By eye, stills and live. `$A/c-L1440.png`, `$A/c1440-0.jpg` |
| AD-10 drag offered on stills | **Not retested** | Passed in rounds 2, 5 and 6 |

## Blockers

**AD-22, blocker: the fixed name and link print on top of the page's own text**
- **Where:** scenes 2, 3 and 6, on every size. The header has no backing there; in scenes 4 and 5 it does.

| Window | Scroll with text on text | Ranges |
|---|---|---|
| 390x844 | about 540 px | 2554 to 2674, and on and off from 5824 to 6889 |
| 1440x900 | about 660 px | 2970 to 3105, and on and off from 7455 to 8190 |
| 1920x1080 | about 900 px | 3555 to 3735, and on and off from 8955 to 9840 |

- **Evidence:** `$A/z-hdr390.png`, `$A/z-hdr1440.png`.
- **Wrong:**
  - "Faro" lands on "Sailors know a lighthouse", on the flash description, on the trade buttons and on "Sketch my homepage".
  - On the phone, "Start your intake" also prints over "three short flashes" and "Practice or clinic". Neither text can be read.
  - Over the cream button the contrast is 1.13:1 (390 px wide, 6860 px).
  - On the phone in the morning scene, the dark link crosses the blue glass of the lens at 1.33:1 (14280 px).
- **Why a blocker:** the brief says text contrast must hold at every point, including mid-transition. The same fault was a blocker in AD-02.
- **Fixed:** no scroll position at any size where the header touches other text or the lens. For example, give it the sky's own colour as a backing, as scenes 4 and 5 already do.

**AD-23, blocker: the finished example site is not labelled as an example**
- **Where:** scene 5, "It goes live." 1440x900 from about 14610 px until the panel leaves near 15750 px. 390x844 from about 12390 to 13500 px.
- **Evidence:** `$A/d2-14930.png`, `$A/e390-12900.png`. An element check every 60 px found "Example business" covered or off screen through this whole range.
- **Wrong:** the green site slides over the sheet and covers its "Example business" label. What stays is a finished shop site beside the words "It goes live." That is the moment it looks most like real client work.
- **Why a blocker:** section 1 says any demo business must be visibly labelled as an example. The same sheet is labelled just before, and the footer says the shop does not exist, but neither is on this screen.
- **Fixed:** the label stays visible on or beside the finished site for as long as the site shows.

**AD-24, blocker: with reduced motion the name and link vanish into the dawn sky**
- **Where:** reduced motion, 1440x900 from about 3755 to 4205 px, and 390x844 from about 3618 to 4040 px.
- **Evidence:** `$A/z-rd.png`. Worst contrast against the sky just above the text:

| Window | Scroll | "Faro" | "Start your intake" |
|---|---|---|---|
| 1440x900 | 3755 | 2.90 | 2.90 |
| 1440x900 | 3980 | 2.30 | 2.07 |
| 1440x900 | 4205 | 1.25 | about 1 |
| 390x844 | 4040 | 1.11 | about 1 |

- **Wrong:** the still version goes straight to the bright sky, but the header stays white until the counter arrives. With normal motion the top of the picture stays dark and the header holds.
- **Fixed:** at least 4.5:1 for the link and 3:1 for the name at every scroll position with reduced motion.

**AD-25, blocker: scenes 4 and 5 fall apart on a phone held sideways**
- **Where and evidence:** `$A/z-ld.png` (568x232 and 667x331), `$A/z-ls.png` (667x375 and 844x390).
- **Wrong at 568x232:** on the sheet, "What should people do?" prints straight over the AI's draft, and "Brine & Wendel" overlaps the first question. In the order rows, "Collected" runs off the right edge of the screen.
- **Wrong at 667x331 to 844x390:**
  - The handwritten "Six" sits on the third answer.
  - The important text is smaller than the unimportant text. Cheese names are 8 px beside 14 px prices. The shop's answers are 10 px under 13 px questions.
  - "Collected" sticks out past the margin at 667x331.
- **Why a blocker:** text over text, at sizes earlier rounds already required to work.
- **Fixed:** no overlaps down to 568x232, nothing under about 12 px, and names and answers at least as large as their prices and questions. A layout of its own for short windows is better than scaling the desktop drawing down.

## Majors

**AD-26, major: the focus box cuts through the label of the field you are typing in**
- **Where:** the name field in scene 3, and every text field I focused in the intake. 1440x900 and 390x844.
- **Evidence:** `$A/z-focus.png`, `$A/c-afm.jpg`, `$A/c-bfm.jpg`.
- **Wrong:** the bottom half of "Your business name" disappears behind the thick box, and the box touches the flash strip below it. Everyone who types a name sees this, in the scene that is meant to win them over.
- **Fixed:** the box clears the label and the strip by a few pixels, or focus is shown on the line under the field.

**AD-27, major: the order rows on the owner's side are cut off**
- **Where:** scene 4. 1440x900 at 10350 px, 390x844 at rest and after ordering.
- **Evidence:** `$A/z-order.png`, `$A/z-ct.png`, `$A/c-bct.jpg`.
- **Wrong:**
  - The tails of every "g" and "p" are sliced off: "250 g Fresh goat", "500 g Alpine".
  - On the phone the second line sits on the dividing line.
  - On the phone an order of three cheeses shows only two, then "…". The owner cannot see what to cut, and that is the point of the scene.
- **Fixed:** whole letters, clear space above the line, and every cheese in the order visible.

**AD-28, major: the hair sketch erases parts of the owner's name**
- **Where:** scene 3, "Hair or beauty", 1440x900 and 390x844.
- **Evidence:** `$A/m1440-hair-ANNA.png`, `$A/z-hair.png`, `$A/c-sk3.png`.
- **Wrong:**
  - The thin strokes are 1 px wide in letters about 250 px tall, on a striped background. In "ANNA" two of the three N stems I measured reach only 2.6 and 3.2:1. The A, N, M and V read as single slanted bars. "Nina", "Mila", "Vivian" and "Nieuwe" all suffer.
  - In "Kapsalon Mila" the tail of the p drops out of the hair onto the orange, where it barely shows.
  - The hyphen in "Blow-dry" almost disappears.
- **Fixed:** the whole name readable at a glance for names with A, M, N and V. For example a sturdier cut of the letter, a minimum stroke of about 3 px, or calmer hair behind the name. Tails stay inside the hair.

**AD-29, major: on a phone the explanation of the process is mostly cut off or missing**
- **Where:** scene 5, 390x844, 10800 to 13140 px.
- **Evidence:** `$A/z-how390.png`. Measured every 15 px over the 2340 px that the sheet stays in place:

| State of the step's text | Scroll | Share |
|---|---|---|
| Complete | 750 px | 32% |
| Sliced by the sheet or the screen edge | 1020 px | 44% |
| Absent, plain grey below the sheet | 570 px | 24% |

- **Wrong:** at 12200 px the person's corrections are complete, which is the best moment of the scene, and the lower half of the phone is a blank grey rectangle. It is blank again from about 12750 to 13130 px. The brief asks for a phone design of its own, with its own pacing.
- **Fixed:** each step's words stay whole and on screen while the sheet is in that state, and the space under the sheet is composed.

## Minors

| ID | Where | Evidence | Wrong | Fixed |
|---|---|---|---|---|
| AD-30 | Between scenes 1 and 2, stills. 1440x900: 1620 to 2115 px. 390x844: 1349 to 1727 px | `$A/s1440-01800.jpg`, `$A/c390-0.jpg` | About half a screen of scroll (0.45 to 0.55) with nothing but black and the header. It looks as if something failed to load | The next headline or the edge of the old site enters as the light leaves |
| AD-31 | Scene 5, the correction "Tuesday to Saturday." | `$A/z-hand.png`, `$A/z-how390.png` | It runs into the tail of "lovingly". On the phone it starts above "Open", so it seems to replace the wrong words | It sits clear, above "six days a week" |
| AD-32 | Scene 3 at 768, 1440 and 1920 px, and 390 px, before typing | `$A/z-stop.png` | "Stop the light" drops to its own line and hangs 7 px right of the margin | On the margin, or on the same line |
| AD-33 | Intake | `$A/s390-13926.jpg`, `$A/c-afm.jpg`, `$A/c-bfm.jpg` | One word alone on the last line: "them." (390 and 360 px), "anything." (1440 and 1920 px), "page." (390 px) | Balanced lines |
| AD-34 | Sketches "Building or repairs" and "Something else", 1440x900 | `$A/m1440-build-Schilder.png`, `$A/c-sk3.png`, `$A/k1440-other.png` | In "Schildersbedrijf Van den Heuvel" the j fuses with the l below it, and in "Loodgieter Bakker" the g touches the k. In "De Vries & Zoon" the dot of the i is 11 px from the top edge, against a 57 px side margin | Line spacing that follows the letters, and an even margin |
| AD-35 | Scene 6, desktop and phone | `$A/z-soft.png`, `$A/d2-16875.png` | The lens stands on a disc that hangs in front of the sea, with no floor and no shadow. It is the one place where the lens looks like a computer model | Something it stands on, or a crop that hides the foot |

## Weakest and strongest screen
- **Weakest:** scene 5 on a phone at 12200 px (390x844, `$A/e390-12200.png`). Half paper, half empty grey, at the point where Faro shows what a person adds. See AD-29.
- **Runner-up:** the empty black stretch after the opening (AD-30).
- **Strongest:** the opening on desktop, and the lit cheese shop (`$A/s1440-05850.jpg`).

## Section 4 of the brief
No item in section 4 fails.
- **Looks:** the blues are sky with a horizon. No particles, grids, glass cards or neon accent.
- **Layout:** no centred hero, feature cards, logo strip, stat row or testimonials. The counter is a working shop and till.
- **Details:** no small label above every heading, no highlighted words, emoji, icon set, button arrows, numbering or monospace.
- **Type:** none of the banned fonts. Faro's own voice is Ysabeau and Ysabeau Office. The red handwriting is a third face, but it depicts a person's pen, so I did not count it against the two-family limit. The example shop and the sketches have their own type, as the brief requires.
- **Motion:** I saw no entrance fades, hover lifts, custom cursor, typewriter or counting numbers. The motion director judges this in full.
- **Copy:** the only clichés are in the AI draft that the person strikes out, which is the joke.
- **Sketches:** seven, and they really differ in layout, type and colour.
- **"Could another agency use this unchanged?"** Not the lens, the flash, the beam, the counter or the corrected draft.

## Against the references
Side by side: `$A/z-ref.png` (desktop), `$A/z-refm.png` (phone).
- **Apple:** the opening holds up beside the AirPods page for drama and material. Apple never lets page text run through its header.
- **Anthropic:** Faro is as restrained, with larger and lighter display type. Scene 5 on a phone has more dead space than any phone reference I compared.
- **FWA:** the page shown is the awards index, not a winning site.
- **Lens realism:** the opening and the night lens look photographed, live and still. The daylight lens has convincing glass but no ground (AD-35).

Nothing in Faro would be mistaken for one of these sites.

## Limits of this audit
- Everything was rendered in software. I did not see it on a real graphics chip or judge smoothness.
- The live lens was seen at 1440x900 and 390x844 only, at a few angles, and without measuring text contrast on it.
- The opening sentence at 568x232 measured 4.23:1 on its worst half percent of pixels, against a limit of 4.5. My method is stricter than the one that gave 4.62 last round, so I did not count it. It is worth a check.
- The form was tested unconnected. I did not see the success message.
- I read parts of the source and the page's copy to plan tests. I changed nothing in the project folder.

VERDICT: FAIL
