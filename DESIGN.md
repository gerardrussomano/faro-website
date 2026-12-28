# Design

## Thesis

At blue hour the whole world is blue except for what the lens is holding. That is the first frame and the argument: a small light, gathered and made visible. The page then *uses* that light. It crosses a bad website and leaves a good one. It takes your name and gives you a rhythm. It goes out when the sun comes up, and the only thing left is the form.

Boldness is spent in one place, the glass. Everything Faro says is set in one quiet typeface on the dark sea or the pale sky.

## Colour

Taken from the sky at each hour, from the glass (iron-green), and from the lamp. Defined in `src/styles/tokens.css` and mirrored for the 3D scene in `src/lens/palette.ts`.

| Hour | Ground | Text | Quiet text | Light |
|---|---|---|---|---|
| Blue hour | sky `#1b4a78` to `#6d97ad`, sea `#060c14` | `#eef3f2` | `#a9bcc4` | lamp `#f3e3c3` |
| Night | `#04080d` | `#e9efee` | `#93a5ab` | lamp `#f3e3c3` |
| First light | `#c9d6d6`, horizon `#e3cdb4` | `#0d1c22` | `#3b5058` | horizon |
| Daylight | `#eaf1f1` | `#0d1c22` | `#41575f` | none: the lamp is off |

**Contrast through the changes.** Every hour change happens in a stretch of plain sky with no text in it. Text always sits on a settled hour, so its contrast is a fixed, tested number and there is no mid-transition state to get wrong. Two things cross on purpose. The header switches in a single step when the ground behind it passes the midpoint. In the opening the words leave while night falls, so their contrast is measured on the pixels behind them at every step of the scroll (`scripts/contrast.mjs`): 4.5 for the sentence, 3 for the headline.

**Flashing light.** Nothing on the page may flash more than three times in one second, over any area of 148 by 148 px (WCAG 2.3.1). For the lens that sets how heavy it is under a hand (decision 17). The beam in scene 2 crosses once per scroll, and a rhythm in scene 3 flashes at most once a second.

The lamp colour is used only for things that are lit: the main button at night, the beam, the flash strip. In daylight the lamp is off, so the button turns to dark ink.

## Type

Three pairings were set with the real headline on the real frame: `audit/type/three-pairings.jpg`.

1. **Ysabeau + Ysabeau Office. Chosen.** A humanist sans drawn on Garamond's skeleton. The strokes swell slightly, like the edge of a cut ring, and at weight 300 the line thickness matches the rings behind it. Office is the sturdier text cut, with lining figures for prices and stock.
2. Zalando Sans Expanded + Zalando Sans. Confident, but wide grotesques are what agencies use this year.
3. Libre Caslon Condensed + Archivo. Handsome, but reads as a magazine.

| Role | Desktop | Phone | Setting |
|---|---|---|---|
| Opening headline | 7.2vw or 13.4% of the height, max 164 px | 14.4vw or 9.4% of the height | 300, line height .92, tracking −.028em, hung 4 px left so the M aligns optically with the text |
| Scene headline | 5vw, max 88 px | 10.6vw | 300, 1.0, −.024em |
| Lead | 26 px | 22 px, 20 on small phones | Office 420, 1.38 |
| Text | 20 px | 20 px | Office 440, 1.45, at most 34em |
| Small | 17 px | 17 px | Office 480 |

The example shop and the seven sketches use their own typefaces, because the brief asks for sketches that differ in type and because a client's site should not look like Faro's. Those fonts load only when a sketch is made. Faro's own voice never uses them.

No labels above headings, no capitals-only text, no monospace, no arrows on buttons.

## The motion timeline

One clock, in `src/motion/time.ts`: `tap` 0.18 s for feedback, `turn` 1.8 s for one pass of the beam, one easing (`cubic-bezier(.33, 0, .12, 1)`, a heavy object on a mercury bath: quick to take, long to settle). Everything else follows the scroll one to one.

| Scroll (desktop screens) | Sky | Lens | Page |
|---|---|---|---|
| 0 to 0.12 | Blue hour, still | Turns slowly; drag to turn it | Headline, sentence, button |
| 0.12 to 1.3 | Blue drains to night, sooner on short windows | The scroll starts to turn it; the visitor still can too until the headline has left (0.72). Then the next panel swings to face you and the whole glass lights | Headline leaves with the scroll at full strength, and the fixed name and intake link take over |
| 1.4 to 2 | Night | The light slides off the glass to the right, at the pace it came | Dark |
| 1.9 to 5.2 | Night | Off screen: you see its beam | **The pass.** Old site in the dark, beam crosses, new site stays lit |
| 5.2 to 7.4 | Night | Whole lens, far off, plays your rhythm. One flash in 1.4 seconds at most | **Your light.** The beam draws the sketch in 2.25 s, once per press of the button |
| 7.4 to 8.4 | Night to first light | Fades with the stars | Empty sky, on purpose |
| 8.4 to 10 | First light | Gone | **Behind the counter** |
| 10 to 12 | First light to morning | Gone | **How it works** |
| 12 to end | Daylight | Small, clear, lamp goes out | Form, footer |

Phone: the same order, with the opening at 1.8 screens instead of 2 and the pass at 2.4 instead of 3.3.

## Scenes

### 1. The lens

```
Desktop                                       Phone
+--------------------------------------+      +----------------+
| Faro                                  |     | Faro           |
|          |((((  |  (((((((((((((      |     |   ((((((((((   |
|  sky     |(((((o|((((((( O )))))))    |     |  (((((( O )))) |
|~~horizon~|((((  |  (((((((((((((((    |     |   ((((((((((   |
| Make your|(((   |   ((((((((((((((    |     |~~~~horizon~~~~ |
| small business  |     ((((((((((((    |     | Make your      |
| hard to miss.   |      prisms         |     | small business |
| One sentence.   |                     |     | hard to miss.  |
| [Start your intake]                   |     | Sentence.      |
+--------------------------------------+      | [Start intake] |
                                              +----------------+
```
Text sits left, on the dark sea, below the horizon line. The horizon is the layout's one ruler. On a phone the lens is above the horizon, off centre and cropped by the right edge; the text has the sea to itself. A finger dragged sideways turns the lens; up and down still scrolls, two fingers still zoom. Without the live lens the same scene is told with three photographs of it: at blue hour, just struck, and burning.

### 2. The pass

```
Desktop, halfway                              Phone, halfway (beam goes down)
+--------------------------------------+      +----------------+
| NEW, lit          \\\\ OLD, dark     |      | NEW, lit,      |
| Six cheeses,       \\\\ Welcome!!    |      | phone-sized    |
| cut while you wait. \\\\ [btn][btn]  |      |\\\\\\ beam \\\\|
| (picture)            \\\\ table      |      | OLD, dark: the |
|                       \\\\ table     |      | desktop page   |
| Example business                     |      | shrunk to fit  |
+--------------------------------------+      +----------------+
```
The beam is a wedge that rotates about the lamp, somewhere above the top left corner, so its edge is never vertical and never a plain wipe. The old page is dim but readable in the dark, fully lit inside the beam, and replaced behind its trailing edge. On a phone the old site is shown as phones really show such sites: the whole desktop page shrunk to fit.

### 3. Your light

```
+--------------------------------------+      +----------------+
| Sailors know                         |      | headline       |
| a lighthouse                ( lens ) |      |                |
| by its flash.               ( whole, |      |    ( lens )    |
|~~~~~~~~~~~~~~~~~~~~~~~~~~~~ ( on the |      |~~~~~~~~~~~~~~~~|
| Marlow & Finch              ( sea  ) |      | Marlow & Finch |
| ▇▁▁▇▁▁▇▁▁▇▁▁▁▁▁▁▁▁▁▁                 |      | ▇▁▁▇▁▁▇▁▁▁▁▁▁▁ |
| Four short flashes, then ...         |      | in words       |
| o Bakery  o Restaurant  o Hair ...   |      | trades, button |
| [Sketch my homepage]                 |      +----------------+
+--------------------------------------+      | sketch, whole  |
|  sketch, edge to edge, drawn by the  |      | screen, button |
|  beam of the lens above it           |      | under it       |
+--------------------------------------+      +----------------+
```
The same sea as the opening, now at full night, with the lens far enough off to see it whole. The name is typed in Faro's own large letters, and the line under it is its rhythm: light and dark on a line of seconds, the way lighthouse lists draw it. It is the only diagram on the page and it is true. The lens plays it.

### 4. Behind the counter

```
+--------------------------------------+      +----------------+
| headline, two sentences              |      | headline       |
|  shop page       |   the counter     |      | shop page      |
|  6 cheeses,      |   today's total   |      |----------------|
|  [Order 250 g]   |   orders arriving |      | counter, stays |
|                  |   what is left    |      | in view        |
+--------------------------------------+      +----------------+
```
A shop counter has a customer's side and an owner's side, so the scene is one object split by a line, not two cards. On a phone the counter side stays in view under the shop side, so cause and effect are on one screen.

### 5. How it works

Four steps, set as one column of large verbs with who does each. Beside it, one paragraph from the example shop: first as the AI drafts it, then with a person's corrections written into it as the reader scrolls. The reader sees the difference instead of being told.

### 6. Daylight

```
+--------------------------------------+      +----------------+
| Your turn.                           |      |    ( lens )    |
| name        trade          ( lens  ) |      |    ( out  )    |
| what you do                ( lamp  ) |      | Your turn.     |
| open        next step      ( out   ) |      | the same form, |
| what you need              (       ) |      | one column     |
| email       website now              |      |                |
| [Send my answers]                    |      | [Send my ans.] |
| Faro is Spanish for lighthouse.      |      | footer         |
+--------------------------------------+      +----------------+
```
The lens stays where it is while the form passes beside it. On a phone it stands above the form. Each field is a line, like the name in scene 3, in ink now.

## Checked against section 4 of the brief

What was generic in the first draft of this document, and what replaced it:

| First draft | Why it failed | Now |
|---|---|---|
| Lens in daylight, close up, on white | Reads as Apple's current AirPods page | Whole lens, small, framed in steel, against the real sky |
| Straight vertical wipe between old and new site | Every before/after slider | Wedge of light turning about the lamp |
| Four cards for the four steps | Section 4, "identical feature cards" | One column, plus a paragraph being corrected |
| Shop and tool as two rounded panels | "Everything in rounded boxes" | One counter, one dividing line, square corners |
| Sky colours fading behind text | Contrast fails halfway | Changes happen only in empty sky |
| Browser window frame round the example site | Stock mock-up device | The page itself, edge to edge |
| "How it works" numbered 01 to 04 | Decorative numbering | Order is shown by position and by who acts |
