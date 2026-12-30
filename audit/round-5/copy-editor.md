# Copy editor, stage D round 5

**0 blockers, 0 majors, 1 minor.** All 34 earlier findings are fixed.

Audited: the frozen build, which is identical to `dist/` of commit 24ad6f8. Read on the rendered page at 390 x 844 and 1440 x 900: the whole page, all seven sketches, a tap in a sketch, both messages in the name scene, the pause button, changing and emptying the name after a sketch, the counter (order started, cleared, placed, ready, last piece, sold out, restocked), the sheet of paper in its four states, the form with each answer to "What do you need?", with mistakes and without, the email it makes, copying that works and copying that is refused. Also the title, description, alternative texts, accessibility tree, status announcements, reduced motion, the page without JavaScript, and the page when its script fails to load. No email was sent: the link was caught before it opened.

Three limits:
- The frozen build has no form endpoint. To read the words that appear with one, I served the same page with a pretend local endpoint and pretend replies. The scripts were the frozen ones, unchanged.
- I read these only in the source, because this build cannot show them: "This form is not connected yet, so it cannot send anything.", "Nothing was sent, because this form is not connected yet...", "Sending your answers", and "What happens to your answers".
- The name of the control that turns the lens ("Turn the lens", with a value such as "120°") appears only with a real graphics card. I read it in the source too.

Paths are relative to `/tmp/claude-0/s/385578251129/scratchpad/r5/ce/`. Scroll positions are in pixels from the top.

## Earlier findings

| ID | Status | What the page shows now |
|---|---|---|
| CE-01 | Fixed | "Faro makes websites for small businesses, and tools that track their orders and stock." (`p/00-0.jpg`, `d/00-0.jpg`) |
| CE-02 | Fixed | "Start the intake form" everywhere. The description says "You answer a few questions online". |
| CE-03 | Fixed | The sentence is above the field at 390, 375, 768, 1366 and 1440 wide. The no-JavaScript text is visible at 390 and 768. |
| CE-04 | Fixed | "Your answers have arrived." with one sentence on what follows (`e/p-sent-plain-website.jpg`). |
| CE-05 | Fixed | The drafting sentence follows after "A website" and "Both", not after "A tool" or "Not sure yet". A tool has its own question. |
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
| CE-16 | Fixed | A mistyped address has its own message. |
| CE-17 | Fixed | "Type your business name to see its flash, just for fun, and to get a sketch of a homepage." With reduced motion the lamp stays on, and the drawn bars and the words show the flash (`rm/p-lamp-reduce.jpg`, `rm/d-lamp-reduce.jpg`). The sentence is true in both cases. |
| CE-18 | Fixed | "Fetch more". |
| CE-19 | Fixed | 7 to 8 px between the label and the focus box at five sizes. |
| CE-20 | Fixed | Sent with a sketch on the page: the confirmation is right and the sketch keeps "Casa Luz". |
| CE-21 | Fixed | "Your email program opens with an email to studexconsulting@gmail.com, the address Faro uses." Subject: "Faro intake form: Bakkerij Jansen". |
| CE-22 | Fixed | "12 Example Street, 555 0142" on the new site (`p/06-3798.jpg`, `d/08-5040.jpg`). |
| CE-23 | Fixed | "A first draft. Your answers become the first version of your site." Nobody is named as its author. |
| CE-24 | Fixed | "Clear" (`cp/00-basket1.jpg`, `cd/00-basket1.jpg`). |
| CE-25 | Fixed | "Pick an hour on the plate and the table is yours." is visible on the phone (`yp/sk-table.jpg`). |
| CE-26 | Fixed | "Type your business name." and "Pick your trade. If it is not here, pick “Something else”." (`yp/err-name.jpg`) |
| CE-27 | Fixed | No empty field after pressing the button or after copying: `display: none`, 0 x 0 px, on both sizes. It appears only when copying is refused (`e/p-10-notcopied.jpg`). |
| CE-28 | Fixed | Without JavaScript the form starts with "This form needs JavaScript, and it is not running in your browser. Write to studexconsulting@gmail.com and say what your business is called and what you do." (`NP.jpg`, `ND.jpg`). The same when the script fails to load. |
| CE-29 | Fixed | "At the end, your answers open in an email, which you send yourself." |
| CE-30 | Fixed | "one place that shows your orders, your stock and what you sold today". On the desktop it now stands beside the owner's side that it explains (`d/15-9450.jpg`). |
| CE-31 | Fixed | "Left in the cheese room: no Blue." |
| CE-32 | Fixed | "Customers know a business by its name, its colours and its pictures." The verb of the heading comes back, and the sentence can be read without it. |
| CE-33 | Fixed | The button of a sold-out cheese is now "Fresh goat Sold out today", without the invitation to add it. With 250 g left, fetching more is announced as "Blue: now 3.25 kg in the cheese room." |
| CE-34 | Fixed | "There is a mistake in this address. It should look like name@business.com." Tested with a comma, a space, two @ signs, two addresses, a dot at the end and no ending. |

**The client's two changes:** the served page and its scripts do not mention AI anywhere. The intake goes to the address the client gave.

## Blockers

None.

## Majors

None.

## Minors

### CE-35 | Minor | "Nothing opened?" stays on the page when the form itself refused to open an email
- **Where:** the form, after a second press with a mistake in it. 390 x 844, scroll 13,366. 1440 x 900, scroll 15,394.
- **Evidence:** `x/p-refused.jpg`, `x/d-refused.jpg`, `x/p-refused-copied.jpg`. I filled in the form correctly and pressed "Put my answers in an email": one email opened. Then I changed the address to "jan@bakkerijjansen,nl" and pressed again. No email opened, and the field got its message. Under the button still stands "Nothing opened? Copy your answers and send them to studexconsulting@gmail.com." The button "Copy my answers" then copies the wrong address and says "Copied. Now paste them in an email".
- **Wrong:** two messages explain the same moment differently. Nothing opened because of the mistake in the address, but the text under the button offers a way round it, and that way passes the mistake on. It is only a Minor because it takes a second press after a good one, and the red message is clear.
- **Fixed:** while the form has a mistake, "Nothing opened?" and its button are gone, and the first hint ("Your email program opens with an email to...") is back.

## Read and not raised
- No clichés from section 4 are on the page, except the ones in the example draft that the pen crosses out.
- No invented clients, numbers, prices or guarantees. The cheese shop is labelled as an example in all three scenes and in the footer. In the sketches, everything unknown is a blank such as "Your price" and "Your phone number".
- Prices, delivery time, KvK number, privacy statement, and what happens after the intake are missing because they are blank in section 1. All are in `QUESTIONS.md`. They remain the first things an owner will miss.
- The new line after a tap in a sketch, "This is only a sketch, so nothing in it works yet. Your real site starts with the intake form.", is clear on both sizes (`x/p-tapped.jpg`, `x/d-tapped.jpg`).
- The rhythm in words matches the drawn bars for all 16 names I compared. "De Vries" no longer gets the flash of Faro. "Stop the light" and "Start the light" are true: the lamp goes dark after the first.
- With "A tool" or "Not sure yet" chosen, the confirmation is only "Your answers have arrived." That is right for as long as `QUESTIONS.md`, points 4 and 10, are open.
- The description has 166 characters. A search engine may cut off its last words. The part that is lost would be "goes live", so the meaning holds.

VERDICT: PASS
