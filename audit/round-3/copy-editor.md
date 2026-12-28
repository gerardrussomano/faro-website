# Copy editor, stage D round 3

**0 blockers, 1 major, 4 minors.** All 26 earlier findings are fixed.

Read on the rendered page at 390 x 844 and 1440 x 900: the whole page, all seven sketches, both messages in the name scene, the pause button, the counter (order started, placed, ready, last piece, sold out, restocked), the sheet of paper in its four states, the form with each answer to "What do you need?", with mistakes and without, the email it makes, copying that works and copying that is refused. Also the title, description, alternative texts, accessibility tree, status announcements, reduced motion, and the page without JavaScript. No email was sent: the link was caught before it opened.

The frozen build has no form endpoint. To read the words that appear with one, I served the same page with a pretend local endpoint and pretend replies. The scripts were the frozen ones, unchanged.

Paths are relative to `/tmp/claude-0/s/385578251129/scratchpad/r3/ce/`. Scroll positions are in pixels from the top.

## Earlier findings

| ID | Status | What the page shows now |
|---|---|---|
| CE-01 | Fixed | "Faro makes websites for small businesses, and tools that track their orders and stock." |
| CE-02 | Fixed | "Start the intake form" everywhere. The description says "You answer a few questions online". |
| CE-03 | Fixed | The sentence is above the field at 390, 375, 768, 1366 and 1440 wide. The no-JavaScript text is visible at 390 and 768. |
| CE-04 | Fixed | "Your answers have arrived." with one sentence on what follows, with and without a sketch. |
| CE-05 | Fixed | The drafting sentence appears only for "A website" and "Both" (condition read in the script, "A website" and "A tool" tested). A tool has its own question. |
| CE-06 | Fixed | No remark about speed. |
| CE-07 | Fixed | "Yours would show your products, your orders and your customers." |
| CE-08 | Fixed | "First what a customer sees, then what the owner sees." |
| CE-09 | Fixed | "This was its website." and "Old and new: same cheese, same hours." |
| CE-10 | Fixed | "Your order: 250 g, €7.40" and "250 g added". |
| CE-11 | Fixed | "crosses out the empty words and corrects the mistakes" |
| CE-12 | Fixed | The sheet and the form ask the same three questions. |
| CE-13 | Fixed | The new site, the sheet and the counter all order online. |
| CE-14 | Fixed | "Back to the cheese shop, now from behind the counter." |
| CE-15 | Fixed | Asked in `QUESTIONS.md`, point 4. |
| CE-16 | Fixed | "This address is not complete. It should look like name@business.com." |
| CE-17 | Fixed | All three parts. A new contradiction without JavaScript is CE-28. |
| CE-18 | Fixed | "Fetch more" and "Blue is back: 3 kg in the cheese room." |
| CE-19 | Fixed | 7 to 8 px between the label and the focus box at five sizes. |
| CE-20 | Fixed | Sent with a sketch on the page: the confirmation is right and the sketch keeps "Casa Luz" (`e/p-sent-sketch-website.jpg`, `e/d-sent-sketch-website.jpg`, `e/p-sent-sketch-tool.jpg`). |
| CE-21 | Fixed | Before pressing: "Your email program opens with an email to studexconsulting@gmail.com, the address Faro uses." Subject: "Faro intake form: Bakkerij Jansen". How the two names belong together is in `QUESTIONS.md`, point 5. |
| CE-22 | Fixed | "12 Example Street, 555 0142" on the new site (`p/06-3798.jpg`, `d/09-5670.jpg`). |
| CE-23 | Fixed | "A first draft. Your answers become the first version of your site." Nobody is named as its author. |
| CE-24 | Fixed | "Clear" (`cp/00-basket1.jpg`, `cd/00-basket1.jpg`). |
| CE-25 | Fixed | "Pick an hour on the plate and the table is yours." is visible on the phone (`yp/sk-table.jpg`). |
| CE-26 | Fixed | "Type your business name." and "Pick your trade. If it is not here, pick “Something else”." |

**The client's two changes:** the served page and its scripts do not mention AI anywhere. The intake goes to the address the client gave.

## Blockers

None.

## Majors

### CE-27 | Major | After the button is pressed, an empty field without a label appears at the end of the form
- **Where:** 390 x 844, scroll 14,449. 1440 x 900, scroll 15,934. Seen by every visitor who fills in the form correctly and presses "Put my answers in an email".
- **Evidence:** `e/p-emptyfield.png`, `e/d-emptyfield.png`. Measured directly after pressing: the field is 346 x 66 px on the phone and 578 x 78 px on the desktop, its content is empty, and it is marked `hidden` while its computed `display` is `block`. Screen readers get an extra text box, "Your answers", with nothing in it.
- **Wrong:** under "Nothing opened? Copy your answers..." and the button "Copy my answers" stands a blank line that looks exactly like the form's other questions, but asks nothing. It cannot be typed in. The owner has just been told the answers are in an email, and now seems to have missed a question. This is the last step of the page's one job. After "Copy my answers" succeeds, the same field fills with all the answers directly under "Copied. Now paste them in an email", as if they still had to be copied (`e/p-copiedfield.png`). The field is meant only for when copying is refused, and there its text does explain it. It is new since round 2. It is a Major and not a Blocker because the email, the copying and the messages all still work.
- **Cause:** the rule for `textarea` in `src/components/Intake.astro` sets `display: block`, which overrules the `hidden` attribute.
- **Fixed:** the field is not visible and not in the accessibility tree after pressing the button or after a successful copy. It appears only together with "Your browser did not allow copying. Copy the text below yourself".

## Minors

### CE-28 | Minor | Without JavaScript, the form promises an email it cannot make
- **Where:** both viewports, JavaScript off, the form.
- **Evidence:** `nj/p-12.jpg` to `nj/p-15.jpg`, `nj/d-12.jpg` to `nj/d-14.jpg`. The introduction says "At the end they open in an email, which you send yourself." Under the last field it says "This button needs JavaScript, and it is not running in your browser. You can write to studexconsulting@gmail.com instead."
- **Wrong:** the visitor learns this only after filling in the form, and what was typed cannot be sent. The first screen of the form says the opposite.
- **Fixed:** without JavaScript, the introduction says it at the start, for example "This form needs JavaScript, and it is not running in your browser. Write to studexconsulting@gmail.com and say what your business is called and what you do."

### CE-29 | Minor | "they open in an email" has nothing clear to refer to
- **Where:** 390 x 844, scroll 13,293. 1440 x 900, scroll 15,120.
- **Evidence:** `p/21-13293.jpg`, `d/24-15120.jpg`. "Short answers are fine. Your business name, what you do and an email address are enough. At the end they open in an email, which you send yourself."
- **Wrong:** "they" comes right after "your business name, what you do and an email address", so it reads as if those three things open in an email. The word it means, "answers", is two sentences back. This is the sentence that prepares the owner for an unusual last step, so it should not need a second reading.
- **Fixed:** "At the end, your answers open in an email, which you send yourself."

### CE-30 | Minor | The sentence about ERPs names money and leaves out customers
- **Where:** 390 x 844, scroll 8,862. 1440 x 900, scroll 10,080.
- **Evidence:** `p/14-8862.jpg`, `d/16-10080.jpg`. "one place that keeps track of your orders, your stock and your money. Faro builds those too. Yours would show your products, your orders and your customers."
- **Wrong:** section 1 describes these tools as "orders, stock, customers". "Keeps track of your money" can be read as bookkeeping, which section 1 does not offer. The demonstration above it shows only the day's takings. The next sentence then gives a different list for the same tool. It is a Minor because section 2 does ask for the day's total.
- **Fixed:** "one place that keeps track of your orders, your stock and your customers", or "and what you sold today", which is what the visitor has just seen.

### CE-31 | Minor | The announcement for a sold-out cheese stumbles
- **Where:** both viewports, counter scene, screen readers only, after ordering the last of a cheese.
- **Evidence:** the status text read from the page: "Order 14 has arrived at the owner’s side. Left in the cheese room: Blue none left. Today’s total is now €210.90."
- **Wrong:** "Left" and "none left" in one sentence, with no pause between the cheese and the amount. This text is the only way a blind visitor can follow the demonstration.
- **Fixed:** "Left in the cheese room: no Blue." or "Blue is now sold out."

## Read and not raised
- No clichés from section 4 are on the page, except the ones in the example draft that the pen crosses out.
- No invented clients, numbers, prices or guarantees. The cheese shop is labelled as an example in all three scenes and in the footer.
- Prices, delivery time, KvK number, privacy statement and what happens after the intake are missing because they are blank in section 1. All are in `QUESTIONS.md`. They remain the first things an owner will miss.
- "It goes live. Your site goes online after that check, and not before." repeats the headline "Nothing goes live unchecked." Section 1 offers nothing more to say there.
- With "A tool" or "Not sure yet" chosen, the confirmation is only "Your answers have arrived." That is right for as long as `QUESTIONS.md`, points 4 and 10, are open.
- The rhythm in words matches the drawn bars for the names I compared.

VERDICT: FAIL
