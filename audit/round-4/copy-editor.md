# Copy editor, stage D round 4

**0 blockers, 0 majors, 4 minors.** Of the 31 earlier findings, 30 are fixed. One part of CE-17 has come back.

Read on the rendered page at 390 x 844 and 1440 x 900: the whole page, all seven sketches, both messages in the name scene, the pause button, changing and emptying the name after a sketch, the counter (order started, placed, ready, last piece, sold out, restocked), the sheet of paper in its four states, the form with each answer to "What do you need?", with mistakes and without, the email it makes, copying that works and copying that is refused. Also the title, description, alternative texts, accessibility tree, status announcements, reduced motion, the page without JavaScript, and the page when its script fails to load. No email was sent: the link was caught before it opened.

Two limits:
- The frozen build has no form endpoint. To read the words that appear with one, I served the same page with a pretend local endpoint and pretend replies. The scripts were the frozen ones, unchanged.
- The name of the control that turns the lens ("Turn the lens", with a value such as "120°") appears only with a real graphics card. I read it in the source, not on the page.

Paths are relative to `/tmp/claude-0/s/385578251129/scratchpad/r4/ce/`. Scroll positions are in pixels from the top.

## Earlier findings

| ID | Status | What the page shows now |
|---|---|---|
| CE-01 | Fixed | "Faro makes websites for small businesses, and tools that track their orders and stock." |
| CE-02 | Fixed | "Start the intake form" everywhere. The description says "You answer a few questions online". |
| CE-03 | Fixed | The sentence is above the field at 390, 375, 768, 1366 and 1440 wide. The no-JavaScript text is visible at 390 and 768. |
| CE-04 | Fixed | "Your answers have arrived." with one sentence on what follows (`e/p-sent-plain-website.jpg`, `e/d-sent-plain-website.jpg`). |
| CE-05 | Fixed | After "A website" the drafting sentence follows, after "A tool" it does not. A tool has its own question. |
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
| CE-16 | Fixed | "jan@" gets "This address is not complete. It should look like name@business.com." Other typing mistakes: CE-34. |
| CE-17 | **One part is back** | The two parts about JavaScript are fixed. The part about reduced motion is not: see below. |
| CE-18 | Fixed | "Fetch more" and "Blue is back: 3 kg in the cheese room." A case where "is back" is untrue: CE-33. |
| CE-19 | Fixed | 7 to 8 px between the label and the focus box at five sizes. |
| CE-20 | Fixed | Sent with a sketch on the page: the confirmation is right and the sketch keeps "Casa Luz". |
| CE-21 | Fixed | "Your email program opens with an email to studexconsulting@gmail.com, the address Faro uses." Subject: "Faro intake form: Bakkerij Jansen". |
| CE-22 | Fixed | "12 Example Street, 555 0142" on the new site (`p/06-3798.jpg`, `d/09-5670.jpg`). |
| CE-23 | Fixed | "A first draft. Your answers become the first version of your site." Nobody is named as its author. |
| CE-24 | Fixed | "Clear" (`cp/00-basket1.jpg`, `cd/00-basket1.jpg`). |
| CE-25 | Fixed | "Pick an hour on the plate and the table is yours." is visible on the phone (`yp/sk-table.jpg`). |
| CE-26 | Fixed | "Type your business name." and "Pick your trade. If it is not here, pick “Something else”." |
| CE-27 | Fixed | The empty field is gone: `display: none`, 0 x 0 px, and not in the accessibility tree, after pressing the button and after copying, on both sizes (`e/p-emptyfield.png`, `e/d-emptyfield.png`, `e/p-copiedfield.png`). It appears only when copying is refused (`e/p-10-notcopied.jpg`). |
| CE-28 | Fixed | Without JavaScript the form starts with "This form needs JavaScript, and it is not running in your browser. Write to studexconsulting@gmail.com and say what your business is called and what you do." (`nj/p-12.jpg`, `nj/d-12.jpg`). The same when the script fails to load. |
| CE-29 | Fixed | "At the end, your answers open in an email, which you send yourself." |
| CE-30 | Fixed | "one place that shows your orders, your stock and what you sold today" |
| CE-31 | Fixed | "Left in the cheese room: no Blue." |

**The client's two changes:** the served page and its scripts do not mention AI anywhere. The intake goes to the address the client gave.

## Blockers

None.

## Majors

None.

## Minors

### CE-17, reduced motion | Minor | "to see it flash" is untrue when motion is reduced
- **Where:** the name scene with reduced motion set in the system, both viewports. Phone `rm/p-lamp-reduce.jpg`, desktop `rm/d-lamp-reduce.jpg`.
- **Evidence:** "Type your business name to see it flash, just for fun". After typing "Casa Luz", I read the state of the lamp 40 times in 6 seconds: it was fully on every time. With normal motion the same measurement gave 9 to 10 different states. Only the drawn bars and the words "Two long flashes, one short, then five seconds of dark." show the rhythm.
- **Wrong:** the visitor types the name and nothing flashes. The rewritten sentence brought back the fault that was fixed in round 2.
- **Fixed:** wording that holds in both cases, for example "Type your business name to see its flash, just for fun, and to get a sketch of a homepage."

### CE-32 | Minor | "do that job" points at a job that nobody has named
- **Where:** 390 x 844, scroll 5,697 to 6,330. 1440 x 900, scroll 6,930.
- **Evidence:** `p/09-5697.jpg`, `p/10-6330.jpg`, `d/11-6930.jpg`. "Sailors know a lighthouse by its flash." Then: "On a website, your name, your colours and your pictures do that job."
- **Wrong:** the heading says what sailors know. It does not mention a job. The owner has to work out that the job is "being recognised", and that word is not on the page. On the phone the lens fills most of the screen between the two sentences, and at scroll 6,330 the heading is already out of view. This sentence is the only thing that explains why a web company talks about lighthouses here.
- **Fixed:** say it with the verb of the heading. For example: "People know your website by its name, its colours and its pictures."

### CE-33 | Minor | Two counter texts for screen readers contradict what happened
- **Where:** counter scene, screen readers only. Tested at 390 x 844; the text is the same on desktop.
- **Evidence:** read from the accessibility tree and the status text.
  - Order all the fresh goat. The button is now called "Fresh goat Sold out today, add 250 g to the order".
  - Order 750 g of Blue, so that 250 g is left, and press "Fetch more". The announcement is "Blue is back: 3.25 kg in the cheese room." It had not been gone: the line above it said "Blue 250 g".
- **Wrong:** the first tells a blind visitor to order something that is sold out. The second reports a return of something that was still there.
- **Fixed:** "add 250 g to the order" is left out while a cheese is sold out. The announcement holds in both cases, for example "Blue: now 3.25 kg in the cheese room."

### CE-34 | Minor | A mistyped email address is called "not complete"
- **Where:** the form, email field, after pressing "Put my answers in an email". Tested at 390 x 844; the message is the same on desktop.
- **Evidence:** "jan@mail,nl" (a comma for the dot), "jan jansen@mail.nl" (a space) and "jan@mail.nl, piet@mail.nl" (two addresses) all get "This address is not complete. It should look like name@business.com."
- **Wrong:** nothing is missing from these addresses. The owner looks for a missing part and may not see the comma. The example in the second sentence helps, so this is only a Minor.
- **Fixed:** a first sentence that covers every case, for example "There is a mistake in this address."

## Read and not raised
- No clichés from section 4 are on the page, except the ones in the example draft that the pen crosses out.
- No invented clients, numbers, prices or guarantees. The cheese shop is labelled as an example in all three scenes and in the footer.
- Prices, delivery time, KvK number, privacy statement and what happens after the intake are missing because they are blank in section 1. All are in `QUESTIONS.md`. They remain the first things an owner will miss.
- The new sketch for "Something else" ("Need us? Just ring." with a counter bell and "Call us") is clear and fits any trade.
- The rhythm in words matches the drawn bars for the names I compared.
- With "A tool" chosen, the confirmation is only "Your answers have arrived." That is right for as long as `QUESTIONS.md`, points 4 and 10, are open.

## For the other auditors, not counted
- The name "De Vries" gets exactly the flash that is already on the page for Faro: "three short flashes, two long, then three seconds of dark". For that visitor the bars do not change after typing.
- "jan@@mail.nl" and "jan@mail.nl." are accepted as email addresses.

VERDICT: PASS
