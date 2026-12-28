# faro-art-director, stage D round 4 (all six scenes)

**Totals:** 0 blockers, 0 majors, 5 minors. New this round: three minors (AD-49, AD-50, AD-51). AD-34 and AD-43 are nearly done and stay open as minors. Both majors of round 3 are fixed.

Screenshots and scripts are in `/tmp/claude-0/s/385578251129/scratchpad/r4/ad/`, called `$A` below. Scroll positions are pixels from the top. "The new shop" is the finished cheese shop site in scene 2. "The sheet" is the white paper in scene 5.

## Earlier findings

| ID | Status | Evidence |
|---|---|---|
| AD-45 empty field after sending the form | **Fixed** | The field takes up no space after sending and after a successful copy. It appears, with the answers in it, only when copying fails. `$A/a-fm6.png`, `$A/cp-ok.png`, `$A/cp-no.png` |
| AD-46 page goes blank when skimmed | **Fixed** | The same 8 simulated flicks as last round: never covered. Two of them gave 1.2 s last time. See the note below the table |
| AD-34 sketch top margins and line spacing | **Nearly fixed, minor** | See Minors |
| AD-40 empty join between scenes 5 and 6 | **Fixed** | The lens now rises while the green site leaves, on phone and desktop. `$A/z-j.png`, `$A/z-jm.png` |
| AD-43 short last lines | **Nearly fixed, minor** | See Minors |
| AD-47 cheese names run together | **Fixed** | 360 px wide: 21 px between "Farm Cheddar" and "Alpine", was 5. Smallest gap at 13 window sizes from 320 to 600 px wide: 13 px |
| AD-48 two layouts for order rows | **Fixed** | Every row has its number on its own line, also with five cheeses. `$A/z-ctb.png` |
| AD-22, AD-24 header contrast | **Hold** | Worst 11.46:1 at 1440x900 and 12.25:1 at 390x844, whole page. Reduced motion by eye |
| AD-23 example label on the finished site | **Holds** | 390, 768, 1440, 1920 and 2560 wide |
| AD-25, AD-41 phone held sideways | **Hold** | 568x232, 667x331, 844x390. `$A/z-ls.png` |
| AD-26 to AD-29, AD-31 to AD-33, AD-35 | **Hold** | `$A/z-cta.png`, `$A/z-ctb.png`, `$A/z-fma.png`, `$A/z-fmb.png`, `$A/z-ska.png`, `$A/z-j.png` |
| AD-30 black gap after the opening | **Holds** | Completely empty for about 0.15 of a screen at 1440 and 1920 wide, none at 390 and 768 |
| AD-36, AD-38 new shop on tablets and small phones | **Hold** | 10 tablet and 8 phone sizes: button on one line, all prices whole, name clear of the header. `$A/z-tab.png`, `$A/z-c.png` |
| AD-37 headline against the button | **Holds** | 23 desktop sizes: at least 46 px |
| AD-39 visitor's light at dawn | **Holds** | `$A/z-dw.png`, `$A/z-dwm.png` |
| AD-42 arrow in the trade menu | **Holds** | `$A/z-c.png`, enlarged |
| AD-44 old shop first with reduced motion | **Holds** | `$A/z-r390.png` |
| AD-01, AD-03, AD-16 text contrast in the opening | **Hold** | Stills: no text below the limit at 16 window sizes. Live lens by eye |
| AD-02, AD-09, AD-17, AD-18, AD-20 opening layout | **Hold** | 29 window sizes, the button is whole at all of them. `$A/z-land.png` |
| AD-04 to AD-08, AD-11, AD-13 to AD-15 | **Hold** | By eye, stills and live. No blown-out pixels at 7 live angles |
| AD-10 drag offered on stills | **Holds** | Normal cursor on the stills |
| AD-12, AD-19 dotted colour, live | **Hold** | Checked at the sharpness a real graphics card gets, 7 angles. The only dots are a patch of about 12x25 px at 20 degrees. `$A/z-lr20.png` |
| AD-21 red ring edges, live | **Holds** | 0.01 to 0.04% dark red at 6 angles. At 8 degrees it is 0.13%, but there it is a soft spectral edge in the bullseye and not a hard red line. `$A/z-a8.png` |

**Note on AD-46:** the cover still comes when someone races through the whole page in 1.5 seconds or drags to and fro. It then starts in the right colour and is gone within about 0.4 seconds after the scroll stops. That is what it is for, and I accept it.

## Blockers

None.

## Majors

None.

## Minors

**AD-49, minor: only one of the three wrong fields gets a red line**
- **Where:** scene 6, after pressing "Put my answers in an email" with an empty form. 390x844 and 1440x900.
- **Evidence:** `$A/err-390.png`, `$A/err-1440.png`. Measured: "What do you do or sell?" has a red line of 3 px. "Your business name" and "Your email address" keep the normal dark line of 1 px, although they are marked as wrong too.
- **Wrong:** all three have a red message, but only one looks wrong. It reads as if the other two are less important. On the phone the visitor sees the email field and the red one on the same screen.
- **Fixed:** the same red line under every wrong field.

**AD-50, minor: a ghost of the lens shows under the sheet while the visitor reads "We check."**
- **Where:** scene 5 on desktop. 1440x900 from about 13000 to 13400 px, 1920x1080 from about 15700 to 16200 px, 1366x768 from about 11200 to 11550 px.
- **Evidence:** `$A/z-ghost.png`, `$A/pg/1440-13050.jpg`. The strip under the sheet is 32 to 45 px high.
- **Wrong:** a pale, half-transparent piece of ring pattern looks out from under the hard edge of the paper. So little of it is visible that nobody can tell it is the lens. It looks like a stain or a drawing error, on the screen that explains why Faro can be trusted.
- **Fixed:** nothing shows under the sheet until "It goes live.", and the lens appears only when enough of it is visible to recognise.

**AD-51, minor: "Fetch more" is squeezed in on the phone**
- **Where:** scene 4, 390x844, after a cheese sells out (order 1 kg of Blue).
- **Evidence:** `$A/none-390.png`, `$A/z-none.png`. The button is drawn 22 px high, with 3 px to the words "Fresh goat" below it. It can be tapped over 36 px, but all the extra room is above it. "Mark as ready" next to it is 44 px high.
- **Wrong:** it looks like a black bar in the stock chart, not like a button, and it touches the next cheese.
- **Fixed:** at least 32 px high, with at least 8 px to the next name.

**AD-34, minor (remainder): one sketch still starts too high on the phone**
- **Where:** scene 3, "Something else" at 390x844.
- **Evidence:** `$A/z-sk3.png`. "Studio Kade" starts 11.5 px below the header and "Van der Meer & Zonen" 13 px, against a side margin of 22 px. The other sketches I measured are now at 19 px or more, and the uneven line spacing is gone.
- **Fixed:** a top margin of about 20 px here too.

**AD-43, minor (remainder): two short last lines**
- **Where and evidence:** `$A/z-last.png`. "here is real." at 2560x1440 above the counter. "the shop." in the draft on the sheet at 768x1024. All the earlier cases are fixed.
- **Fixed:** balanced lines.

## Weakest and strongest screen

**Weakest: the words between scene 4 and scene 5.** 1440x900 at about 10200 to 10350 px (`$A/pg/1440-10350.jpg`, `$A/z-q.png`), and 390x844 at about 8600 to 8750 px (`$A/z-qm.png`).
- It is the only screen on the page with nothing but words on one flat grey. There is no lens, no light, no shop and nothing to touch.
- Two different subjects stand under each other in the same style: what an ERP is, and that Faro checks everything. Neither gets the screen to itself.
- This is the one place where the layout could sit on another agency's site. The words themselves could not, and they are clear, so I do not count it as a finding.
- **Direction for a redesign:** keep the owner's side of the counter in view while the ERP words are read, so the visitor sees the thing that is being explained. Then give "Nothing goes live unchecked." its own moment.

**Strongest:** the opening, live and still. After it the dawn window, and the lens in daylight beside the form.

## Section 4 of the brief

No item on the list fails.
- **Looks:** the blues are sky and sea with a horizon. No particles, grids, glass cards or neon.
- **Layout:** no centred opening, card rows, logo strip, row of numbers or testimonials.
- **Details:** no small label above every heading, no highlighted words, emoji, icon sets, arrows in buttons or monospace.
- **Type:** Ysabeau and Ysabeau Office for Faro itself, neither of them banned. The example shop, the sketches and the red pen have their own type, and that has a reason.
- **Motion:** I saw no entrance fades, hover lifts, custom cursor or counting numbers. The motion director judges this in full.
- **Copy:** the worn-out phrases appear only in the draft that Faro crosses out.
- **Sketches:** seven, with different layouts, type and colour. I tried 16 combinations of name and trade, from "Bo" to "Praktijk voor Fysiotherapie en Podotherapie". All are readable and none is broken.
- **"Could another agency use this unchanged?"** Not the lens, the flash, the beam, the counter or the corrected draft. See the weakest screen for the one layout that comes close.
- **Client changes:** the page does not mention AI, and the intake shows the agreed email address.

## Against the references

Side by side: `$A/z-ref.png` (desktop), `$A/z-refm.png` (phone).
- **Opening:** holds up next to the AirPods page. Both have one object, cropped large, with the words low on the left. Faro has more depth and its own colour.
- **New shop:** as confident as the winning work shown on the FWA page, and easier to read.
- **Join between scenes 5 and 6:** lost the comparison last round. Now the object is there before the words are gone, as on Apple's pages.
- **Words after the counter:** as calm as Anthropic's text screens, but Anthropic puts something to look at directly under its opening text. This is where Faro is still behind.
- **Lens realism:** the glass has dark sides, thin bright rims, a lamp that bends as the lens turns, and soft spectral edges. It reads as photographed at all 7 angles I saw at full sharpness.

Nothing in Faro would be mistaken for one of these sites.

## Limits

- This machine has no graphics chip. I say nothing about smoothness.
- I saw the live lens in the opening at 1440x900 (4 angles at low sharpness, 7 at full sharpness) and at 390x844 (3 angles), and in later scenes on the phone only.
- The scroll inertia in AD-46 is a simulation, not a real phone or trackpad.
- I sent the form only as far as the message that opens an email. I did not see the state for a connected form.
- I read parts of the source and the copy to plan tests. I changed nothing in the project folder.

VERDICT: PASS
