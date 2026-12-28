# Copy editor, stage D round 1

**0 blockers, 6 majors, 13 minors.** There are no earlier copy findings to check.

Read on the rendered page at 390 x 844 and 1440 x 900: the whole page, all seven sketches, both error messages in the name scene, the pause button, the counter (basket, placed, ready, last piece, sold out, restocked), the sheet of paper in its four states, the form with mistakes and without. Also the metadata, alternative texts, accessibility tree, status announcements, reduced motion, and the page with JavaScript off.

The frozen build has no form endpoint. To read the sending, sent, failed and no-reply messages I served the same HTML with a fake endpoint filled in and faked its replies.

Screenshot paths are relative to `/tmp/claude-0/s/385578251129/scratchpad/r1/ce/`. Scroll positions are in pixels from the top.

## Blockers

None. Every claim about Faro was compared with section 1. No invented clients, numbers, prices or guarantees were found, and the example shop is labelled in all three scenes where it appears and again in the footer.

## Majors

### CE-01 | Major | The one sentence that says what Faro sells can be read wrongly
- **Where:** 390 x 844 and 1440 x 900, scroll 0. Also the meta description and the sharing description.
- **Evidence:** `p/00-0.jpg`, `d/00-0.jpg`. "Faro makes websites for small businesses, and the tools they run on."
- **Wrong:** "they" can mean the websites or the businesses. "The tools websites run on" sounds like hosting or software for websites. Nothing on this screen corrects that reading. The real meaning (orders, stock, customers) only becomes clear in the counter scene, at about 10,200 of 17,800 on desktop. This is the only explanatory sentence on the first screen, and half of the offer is lost in it.
- **Fixed:** the sentence names the things, using section 1. For example: "Faro makes websites for small businesses, and the tools that keep track of their orders, stock and customers." Same change in the description.

### CE-02 | Major | The main button uses a word the visitor is not told the meaning of
- **Where:** both viewports, scroll 0 (button), then the header link on nearly every screen, then the button under each sketch.
- **Evidence:** `p/00-0.jpg`, `d/00-0.jpg`, `yp/sk-bakery.jpg`. "Start your intake", "Your real site starts with the intake."
- **Wrong:** "intake" is agency language. In everyday English it suggests a clinic or a law firm. The page first says what it is in "You answer.", at 12,446 of 17,784 on desktop and 11,317 of 16,008 on the phone, about 70% down. Before that the owner is asked to start something without knowing whether it is a call, a contract or a form. The search description has the same problem: "You answer an intake" is not something people say in English.
- **Fixed:** the word can stay, since the brief uses it, but its first use must say what it is. For example, next to the first button: "The intake is a short form on this page." The description could read "You answer a few questions, AI drafts the site, a person reviews it, and it goes online."

### CE-03 | Major | On a phone, the sentence that explains the name scene is missing
- **Where:** 390 x 844, scroll 5,697 to 6,330. Also at 375 x 667 and 768 x 1024.
- **Evidence:** `p/09-5697.jpg`, `p/10-6330.jpg`, compared with `sye.jpg` on desktop. Measured: "Type your business name and the lens will play yours." is not visible at 390, 375 and 768 wide, and is visible at 1366 and 1440.
- **Wrong:** the phone shows "Sailors know a lighthouse by its flash.", a lens, and then a field "Your business name". Nothing connects the sailors to the field or says what will happen after typing. The brief calls the phone a first-class design. The same rule hides the message for visitors without JavaScript on a phone, so they get a headline, a lens and no explanation at all (`nj/p-02.jpg`, `nj/p-03.jpg`).
- **Fixed:** that sentence, or a shorter one, is visible on the phone near the field. The no-JavaScript message is visible there too.

### CE-04 | Major | The confirmation contradicts and repeats itself
- **Where:** both viewports, after a successful send.
- **Evidence:** `e/p-ok.jpg`, `e/d-ok.jpg`. The screen reads: "Your turn. The AI drafts from these answers, and a person checks the draft against them. Your answers have arrived. Next, the AI drafts from them and a person at Faro checks the draft."
- **Wrong:** the owner has just finished, and the largest words still say it is their turn. "These answers" points at a form that is gone. The same fact is then said twice, two lines apart. What the owner wants to know, how they will hear back, is not mentioned.
- **Fixed:** after sending, the headline and introduction are replaced, for example "Your answers have arrived." with one sentence on what happens next. How and where the owner hears back is not in section 1, so it goes into `QUESTIONS.md` and onto the page once answered.

### CE-05 | Major | Someone who asks for a business tool is told the AI drafts it
- **Where:** both viewports, the intake form with "A tool to run the business" chosen, before and after sending.
- **Evidence:** `e/d-ok.jpg` and `e/p-ok.jpg` were sent with that option chosen. The confirmation is "Next, the AI drafts from them and a person at Faro checks the draft."
- **Wrong:** section 1 says "AI drafts the site". It does not say that platforms or ERPs are drafted by AI, so this is a claim without a source. It is also hard to believe: the form asks about opening hours and what a visitor should do next, and nothing about orders, stock or customers. The counter scene sells the tool well, and then the form treats the buyer as a website customer.
- **Fixed:** the drafting sentence is limited to websites, for "A tool", "Both" and "Not sure yet" as well. How a tool gets made is added to `QUESTIONS.md`. If "A tool" is chosen, one question fits it, such as "What do you want to keep track of?"

### CE-06 | Major | "It is quick" is a speed claim, and delivery time is blank in the brief
- **Where:** 1440 x 900, scroll 13,230. 390 x 844, scroll 11,394.
- **Evidence:** `d/21-13230.jpg`, `p/18-11394.jpg`. "It is quick, and it gets things wrong."
- **Wrong:** section 1 leaves delivery time empty and says a blank stays off the page. This is the only remark about speed on the page, so an owner will read it as "my draft comes quickly". It is a Major and not a Blocker because it describes the AI and names no time.
- **Fixed:** the word is gone until there is a delivery time. "It gets things wrong, which is why the next step exists." keeps the honest half.

## Minors

### CE-07 | Minor | A stock phrase carries the offer for tools
- **Where:** 1440 x 900, scroll 11,340. 390 x 844, scroll 10,128.
- **Evidence:** `d/18-11340.jpg`, `p/16-10128.jpg`. "Faro builds those too, made for the way your business works."
- **Wrong:** any software company could use this sentence unchanged, which is the test in section 4. The demonstration just above it is far more concrete.
- **Fixed:** say what custom means in things. For example: "Faro builds those too. Yours would show your products, your orders and your customers."

### CE-08 | Minor | The two halves of the counter are never named on screen
- **Where:** 390 x 844, scroll 8,862 to 9,495. 1440 x 900, scroll 10,080.
- **Evidence:** `p/14-8862.jpg`, `p/15-9495.jpg`, `d/16-10080.jpg`.
- **Wrong:** "One side is what a customer sees. The other is what the owner sees." does not say which is which. On the phone there are no sides, because one panel is above the other. The names "The customer's side" and "The owner's side" exist, but only for screen readers.
- **Fixed:** each panel shows its name, or the sentence says which is which in words that fit both layouts: "First what the customer sees, then what the owner sees."

### CE-09 | Minor | The visible words never say that the first website is the old one
- **Where:** 1440 x 900, scroll 3,150 to 3,780. 390 x 844, scroll 2,532 to 3,165.
- **Evidence:** `d/05-3150.jpg`, `d/06-3780.jpg`, `p/04-2532.jpg`, `p/05-3165.jpg`.
- **Wrong:** a web company shows an ugly website under "This is the website of a cheese shop we made up." The caption "Same cheese, same prices, same hours." is already there while only one website is visible, so "same" refers to nothing yet. Screen-reader users do get the explanation. In that hidden text, "four kinds of lettering" does not match the page: the old site uses three typefaces.
- **Fixed:** the headline says it, for example "We made up a cheese shop. This is its old website." Correct or drop the count in the hidden text.

### CE-10 | Minor | The order bar does not say that its numbers are your order
- **Where:** both viewports, counter scene, after one tap on a cheese.
- **Evidence:** `cd/00-basket1.jpg`, `cp/00-basket1.jpg`.
- **Wrong:** after the first tap, the words under the cheese stay exactly the same ("250 g, €7.40") and only become bold and underlined. The bar changes from an instruction to "250 g, €7.40" with no label. "Start over" beside it could mean the whole demonstration, but it empties the order.
- **Fixed:** "Your order: 250 g, €7.40" and "Empty the order".

### CE-11 | Minor | "strikes what says nothing" has to be read twice
- **Where:** 1440 x 900, scroll 13,860. 390 x 844, scroll 12,027.
- **Evidence:** `d/22-13860.jpg`, `p/19-12027.jpg`.
- **Wrong:** "strikes" without "out" reads as hitting, and "what says nothing" is a puzzle. This is the step that has to win trust.
- **Fixed:** "Someone at Faro compares the draft with your answers, crosses out the empty words and corrects the mistakes."

### CE-12 | Minor | The example intake asks different questions from the real one
- **Where:** 1440 x 900, scroll 12,600, compared with 16,380. 390 x 844, scroll 11,394, compared with 14,559.
- **Evidence:** `d/20-12600.jpg` with `d/26-16380.jpg`, and `rm/p-08.jpg` with `p/23-14559.jpg`.
- **Wrong:** the sheet asks "What do you sell?" and "What should people do?". The form asks "What do you do or sell?" and "What should a visitor do next?". The sheet is meant to show the visitor the form they are about to fill in. "Do next" is also unclear in step 1, where the examples "Call, book, order, come by" are missing.
- **Fixed:** the same questions, word for word, in both places.

### CE-13 | Minor | The example shop takes orders by telephone in one scene and online in the next
- **Where:** both viewports, the rebuilt website compared with the counter and the finished sheet.
- **Evidence:** `d/09-5670.jpg` ("Call 555 0142 to order"), `d/24-15120.jpg` ("Order online and collect in the shop").
- **Wrong:** the page calls it "the same shop", yet its new website offers only the telephone.
- **Fixed:** one way of ordering for the shop's new website, or a word that online ordering came with the tool.

### CE-14 | Minor | "The same shop" can be taken for the visitor's own business
- **Where:** 1440 x 900, scroll 10,080. 390 x 844, scroll 8,229.
- **Evidence:** `d/16-10080.jpg`, `p/13-8229.jpg`, following `yd/sk-bakery.jpg`.
- **Wrong:** just before this, the visitor saw a homepage with their own name on it. The cheese shop was two scenes ago.
- **Fixed:** "Back to the cheese shop, now from behind the counter."

### CE-15 | Minor | Nothing says whether the owner sees the site before it goes online
- **Where:** both viewports, the four steps.
- **Evidence:** `d/23-14490.jpg`, `d/24-15120.jpg`. "Your site goes online after a person has checked it, never straight from the AI."
- **Wrong:** as written, Faro's own check is the only step before launch. Owners will ask whether they get to approve it. Section 1 does not answer that, so leaving it out is right, but `QUESTIONS.md` does not ask it either.
- **Fixed:** the question is in `QUESTIONS.md`, and the answer goes into step 3 or 4 once known.

### CE-16 | Minor | An incomplete email address gets the message for an empty one
- **Where:** both viewports, the form with "jan@" typed as the address.
- **Evidence:** the message read from the page was "Type your email address, for example name@business.com."
- **Wrong:** the visitor did type one. The message does not say that something is missing from it.
- **Fixed:** a second message for this case: "This address is not complete. It should look like name@business.com."

### CE-17 | Minor | Some words are untrue with reduced motion or without JavaScript
- **Where and evidence:**
  - Reduced motion, 1440 x 900, scroll about 1,530, `rm/d-02.jpg`: "the lens will play yours", and the alternative text "flashing a rhythm". The lamp burns steadily and only the drawn bars show the rhythm.
  - No JavaScript, both viewports, `nj/p-04.jpg`, `nj/d-05.jpg`: "Order some cheese and watch both." Just below it: "Ordering here needs JavaScript, which is off in your browser."
  - No JavaScript, 390 x 844, scroll about 5,740, `nj/p-08.jpg`, enlarged in `crops.jpg`: the handwritten "Tuesday to Saturday." is cut off at "Tuesday to Sat".
- **Fixed:** wording that holds in each case, such as "Type your business name to see yours.", and the correction readable in full.

### CE-18 | Minor | "Fetch a new wheel" does not fit the goat cheese, and its announcement is bare
- **Where:** both viewports, counter scene, when a cheese is sold out.
- **Evidence:** `cp/10-goatout.jpg`, `cd/08-goatout.jpg`. The fresh goat is drawn as a small pyramid, not a wheel. After restocking the blue cheese, the screen-reader announcement is only "Blue 3 kg".
- **Fixed:** "Fetch more from the cellar" or simply "Fetch more", and "Blue is back: 3 kg in the cheese room."

### CE-19 | Minor | The label "Your business name" is cut through once the field is active
- **Where:** 390 x 844 and 1440 x 900, name scene, field focused.
- **Evidence:** `yp/err-name.jpg`, `yd/err-name.jpg`, enlarged in `crops.jpg`.
- **Wrong:** the outline around the field covers the lower part of the label's letters, at the moment the visitor is asked to type.
- **Fixed:** the outline and the label do not touch.

## Read and not raised
- "Make your small business hard to miss." is close to a general visibility promise, but section 2 describes Faro as making a small light visible from far away, so the brief supports it.
- "Discover our curated selection of six artisan cheeses, lovingly cut" is a deliberate cliché, and the pen strikes it out.
- Contact address, KvK number, prices, delivery time and privacy statement are missing from the page because they are blank in section 1. All are listed in `QUESTIONS.md`.
- The form says plainly that it is not connected and never claims success. The failed and no-reply messages are clear and honest.

VERDICT: FAIL
