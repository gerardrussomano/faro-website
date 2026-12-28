# Visit report: a sceptical shop owner on a phone

I am Ria, owner of an invented bike repair and rental shop, "Spoke & Mudguard". I used an emulated iPhone 13 at 390 x 664, with a second full scroll at 390 x 844. I read no project file and sent no email.

I was given no earlier findings and the brief told me to judge only from the URL, so there are none to mark as fixed or not fixed. Numbering starts at CU-31 as asked.

All screenshots are in `/tmp/claude-0/s/385578251129/scratchpad/r3/cu/`. Paths below are relative to that folder.

## What I think they sell

They make websites for small businesses, and simple tools that keep track of a business's orders and stock. I knew this from the first screen, within a second.

## Screen by screen (390 x 664)

| Scroll position | What I understood and felt |
|---|---|
| 0 | "Make your small business hard to miss", one plain sentence and one button. Clear at once. The lens is beautiful and was there from the first screenshot at 0.3 s. |
| 399 to 930 | The lens lights up: lovely. Then a nearly black screen with nothing to read (CU-39). |
| 1444 to 3390 | "We made up a cheese shop. This was its website." The old site made me laugh because I know sites like it. The light sweeps over it and the new site appears. This is the best argument on the page and needs no explanation. I tapped "Order online" and nothing happened (CU-36). |
| 3852 to 4622 | "Sailors know a lighthouse by its flash." Nice to look at, but I did not see what the flash is for (CU-37). |
| 4622 to 5305 | I typed my shop name and got a homepage with my name in big letters. This impressed me most, and I tried all seven trades. When I moved on from "Building", two names were printed on top of each other (CU-34). |
| 5007 to 5777 | A sea at sunrise. Pretty, but I scrolled on (CU-39). |
| 6162 to 6547 | I ordered cheese and saw it arrive on the owner's side. The money went up, the stock went down, and Blue sold out until I tapped "Fetch more". All sums were right: 171.90 + 22.70 + 23.70 = 218.30. Now I understand the "tool" half of what they sell. |
| 6932 | "If someone has told you that you need an ERP, this is what they mean". The first time anyone explained that word to me normally. |
| 7331 to 9280 | You answer, a draft, we check, it goes live. The red pen crossing out empty words is funny and convincing. But where do I say yes (CU-33)? |
| 10783 to 11750 | A short form. My name and trade were already filled in from the sketch. Error messages are friendly and exact. The prepared email held all my answers correctly, including "&", "€" and "%". |
| After the button | It says honestly that nothing is sent until I press send, and offers a copy button that works. Then I saw where it goes: a Gmail address in another company's name (CU-31). |

**Would I start the intake?** Yes. It is short, it asks nothing scary, and by then I had already seen my own name on a homepage. **Would I press send?** Not today. I do not know who gets it, what it costs or whether I get to see the site before it is online.

## Findings

### CU-31, Blocker: I cannot find out who Faro is, and the email goes to another name
- **Where:** 390 x 664, scroll 11750 to the end, and again after sending.
- **Evidence:** `b/26-y11750.png`, `q/3-end.png`. Every link on the page goes to `#intake`, `#content` or `mailto:studexconsulting@gmail.com`. The page has no person's name, company name, address, phone number, company registration or privacy line. The only work shown is a shop that "does not exist".
- **What is wrong:** A company that sells websites asks me to send my business details to a free Gmail address called "studexconsulting", a name used nowhere else. "The address Faro uses" makes me more suspicious, not less. This is what I warn my staff about.
- **Fixed:** The end of the page says in a line or two who is behind Faro (real name or company name, place, registration number, a way to reach them), how that name relates to Faro, and what happens to my details. Best is an address on Faro's own domain. If there are no customers yet, say so.

### CU-32, Major: nothing about cost, commitment or when I hear back
- **Where:** the whole page. I missed it most at scroll 10783 (start of the form) and 11750 (the button).
- **Evidence:** `c/01-after-hero-cta.png`, `k/12-sent-end.png`. I searched the page text. "Cost", "free", "pay", "reply", "within" and "month" do not occur. "Price" occurs only in the cheese shop.
- **What is wrong:** The first question of any owner is "what does this cost me?" Here I also cannot tell whether sending the form orders something, or whether I hear back in a day or a month.
- **Fixed:** By the form, two true sentences: what it costs, or that I get a price before I decide, and when Faro answers.

### CU-33, Major: my site goes online without my approval
- **Where:** 390 x 664, scroll 7864 to 9280, the four steps.
- **Evidence:** `b/20-y8895.png` ("Someone at Faro compares the draft with your answers..."), `b/21-y9280.png` ("Your site goes online after that check, and not before.").
- **What is wrong:** The steps are: I answer, a draft is made, Faro checks, it is live. Nowhere do I see it, change it or say yes. The example draft even has the opening days wrong, so I want to look too. The section is meant to reassure me and does the opposite.
- **Fixed:** The steps say when I see the site and that it goes live only after I agree. If that is not how Faro works, that is a bigger problem than the text.

### CU-34, Major: after "Building or home repairs" the old name stays on top of the next sketch
- **Where:** 390 x 664, scroll 5305, the homepage sketch.
- **Evidence:**
  - `j/J.png` shows it frame by frame: two names overlap from about 1.1 s to 2.7 s after the tap, then it clears.
  - `h/TR.png` shows all 42 switches between trades: all 6 that start from "Building" go wrong, the other 36 are clean.
  - `i/I.png` shows that waiting up to 4 s before switching makes no difference.
  - `q/0-same-trade-new-name.png` shows a builder correcting "Jansen" to "Janssen": the name is an unreadable smear.
- **What is wrong:** At the best moment of the site, my own name appears twice, across itself. It looks broken, from people who want to build my website.
- **Fixed:** The old name goes away together with the old sketch, for every trade and for a changed name.

### CU-35, Minor: an empty box under "Copy my answers"
- **Where:** 390 x 664, after the button, scroll about 12060.
- **Evidence:** `k/12-sent-end.png`, `q/3-end.png`. The box is 346 x 66 px, has no visible label, is empty and cannot be typed in. My answers appear in it only after I tap "Copy my answers" (`k/13-copied.png`).
- **What is wrong:** It looks like one more question I forgot.
- **Fixed:** Show the box only when it has my answers in it, or fill it straight away.

### CU-36, Minor: the most tempting button in the cheese shop does nothing
- **Where:** 390 x 664, scroll 3002.
- **Evidence:** `l/04-tap-order-online.png`. I tapped "Order online, collect in the shop": no movement, no reaction. The buttons in the sketches are dead too (`l/11-rest-tap-10.png`, under the words "Pick an hour on the plate"), but there the text does say it is a sketch.
- **Fixed:** The tap brings me to the shop further down where ordering does work.

### CU-37, Minor: I do not know what the flash is for
- **Where:** 390 x 664, scroll 3852 to 4622.
- **Evidence:** `b/10-y4622.png`, `c/12-name-typed.png`. My shop is "four short flashes, one long, then three seconds of dark".
- **What is wrong:** It is a nice game, but do I get a flash with my website? Is it a logo? It is not mentioned again, apart from unexplained bars in one sketch.
- **Fixed:** One short sentence that says it is only a comparison, or what I get from it.

### CU-38, Minor: "Something else" gets the poorest sketch
- **Where:** 390 x 664, scroll 5305.
- **Evidence:** `e/0-6.png` beside `e/0-0.png` and `e/0-1.png`.
- **What is wrong:** A bike repair shop fits none of the six trades, so I pick "Something else". Everyone else gets bread, a plate or a paper bag. I get five pink bars that nobody explains and three lines of small text. There is no button in it either.
- **Fixed:** This sketch shows something a visitor can do, such as call or book, and the bars are explained or replaced.

### CU-39, Minor: three stretches with nothing to read
- **Where:** 390 x 664.
- **Evidence:** `b/02-y930.png` (black, first new words about 625 px down a 664 px screen), `b/12-y5392.png` (sea, a whole screen without a word), `b/22-y9822.png` (empty grey and blue above the lens).
- **What is wrong:** At the black one I wondered for a moment whether the page was still loading. At the others I scrolled faster.
- **Fixed:** Shorten them, above all the black one, so that something to read or look at is always in view.

### CU-40, Minor: the cheeses bump into each other on a tall phone
- **Where:** 390 x 844, scroll 3646.
- **Evidence:** `m/07-y3646.png`. The washed rind runs over the blue on its left and touches the goat cheese on its right. The blue nearly touches the price above it. At 390 x 664 they stand apart (`b/07-y3390.png`).
- **Fixed:** The same clear space between the cheeses as on the short screen.

## Checked and fine

- No error messages in the browser during any visit, and no sideways scrolling at the start of the page.
- Long names (40 letters) and short ones (2 letters) fit in the sketches I tried them in.
- A half email address is refused with a clear message, and empty required fields are each pointed out.
- In still screenshots a dark band appeared above the top bar during fast scrolling. It is absent from a video of the same scroll, so I put it down to my screenshot tool and do not count it.

Counts: 1 blocker, 3 majors, 6 minors.

VERDICT: FAIL
