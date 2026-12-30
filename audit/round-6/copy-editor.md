# Copy editor, stage D round 6

**0 blockers, 0 majors, 0 minors.** All 35 earlier findings are fixed. I found no new ones.

Audited: the frozen build, which is identical to `dist/`. Since round 5 the only change in the content files is where two example answers may break to a second line.

Read on the rendered page at 390 x 844 and 1440 x 900: the whole page, all seven sketches, a tap in a sketch, the messages in the name scene, the pause button, the counter (order started, cleared, placed, ready, last piece, sold out, restocked), the sheet of paper in its four states, the form with each answer to "What do you need?", with mistakes and without, the email it makes, copying that works and copying that is refused. Also the title, description, alternative texts, accessibility tree, status announcements, reduced motion, the page without JavaScript, and the page when its script fails to load. No email was sent: the link was caught before it opened.

Limits:
- The frozen build has no form endpoint. To read the words that appear with one, I served the same page with a pretend local endpoint and pretend replies. The scripts were the frozen ones, unchanged.
- I read these only in the source, because this build cannot show them: "This form is not connected yet, so it cannot send anything.", "Nothing was sent, because this form is not connected yet...", "What happens to your answers", and the alternative text of the sharing picture. "Sending your answers" passed too quickly to be captured.
- The name of the control that turns the lens ("Turn the lens", with a value such as "120°") was not in the accessibility tree here. I read it in the source.
- I did not listen with a real screen reader. I read the accessibility tree and the status texts.

Most capture scripts were adapted from the round 5 copy audit. The runs, screenshots and judgements are new. Paths are relative to `/tmp/claude-0/s/385578251129/scratchpad/r6/ce/`. Scroll positions are in pixels from the top.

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
| CE-10 | Fixed | "Your order: 250 g, €7.40" and "250 g added" (`cp/00-basket1.jpg`). |
| CE-11 | Fixed | "crosses out the empty words and corrects the mistakes" |
| CE-12 | Fixed | The sheet and the form ask the same three questions. |
| CE-13 | Fixed | The new site, the sheet and the counter all order online. |
| CE-14 | Fixed | "Back to the cheese shop, now from behind the counter." |
| CE-15 | Fixed | Asked in `QUESTIONS.md`, point 4. |
| CE-16 | Fixed | A mistyped address has its own message (`e/p-07-badmail.jpg`). |
| CE-17 | Fixed | "Type your business name to see its flash, just for fun, and to get a sketch of a homepage." With reduced motion the drawn bars and the words show the flash, and the pause button is left out (`rm/p-03.jpg`). |
| CE-18 | Fixed | "Fetch more". |
| CE-19 | Fixed | 7 to 8 px between the label and the focus box at five sizes. |
| CE-20 | Fixed | Sent with a sketch on the page: the confirmation is right and the sketch keeps "Casa Luz". |
| CE-21 | Fixed | "Your email program opens with an email to studexconsulting@gmail.com, the address Faro uses." Subject: "Faro intake form: Bakkerij Jansen". |
| CE-22 | Fixed | "12 Example Street, 555 0142" on the new site (`p/06-3798.jpg`, `d/08-5040.jpg`). |
| CE-23 | Fixed | "A first draft. Your answers become the first version of your site." Nobody is named as its author. |
| CE-24 | Fixed | "Clear" (`cp/00-basket1.jpg`, `cd/00-basket1.jpg`). |
| CE-25 | Fixed | "Pick an hour on the plate and the table is yours." is visible on the phone (`yp/sk-table.jpg`). |
| CE-26 | Fixed | "Type your business name." and "Pick your trade. If it is not here, pick “Something else”." (`yp/err-name.jpg`) |
| CE-27 | Fixed | No empty field after pressing the button or after copying (`b/plain-1.jpg`, `e/p-09-copied.jpg`). The text field appears only when copying is refused, and then it is filled (`e/p-11-foot.jpg`, `e/d-10-notcopied.jpg`). |
| CE-28 | Fixed | Without JavaScript the form starts with "This form needs JavaScript, and it is not running in your browser. Write to studexconsulting@gmail.com and say what your business is called and what you do." (`NP.jpg`, `ND.jpg`). The same when the script fails to load. |
| CE-29 | Fixed | "At the end, your answers open in an email, which you send yourself." |
| CE-30 | Fixed | "one place that shows your orders, your stock and what you sold today" |
| CE-31 | Fixed | "Left in the cheese room: no Blue." |
| CE-32 | Fixed | "Customers know a business by its name, its colours and its pictures." |
| CE-33 | Fixed | A sold-out cheese is "Fresh goat Sold out today", without the invitation to add it. The same holds once the last piece is in the order: "Fresh goat 1.25 kg added". Fetching is announced as "Fresh goat: now 3 kg in the cheese room." |
| CE-34 | Fixed | "There is a mistake in this address. It should look like name@business.com." Tested with a comma, a space, two @ signs, two addresses, a dot at the end and no ending. |
| CE-35 | Fixed | I repeated the test: a correct form, then "jan@bakkerijjansen,nl" and a second press. No email opens, "Nothing opened?" and its button are gone, and the first hint is back (`x/p-refused.jpg`, scroll 13,391; `x/d-refused.jpg`, scroll 15,418). Pressing "Copy my answers" with that mistake copies nothing and points at the address (`x/p-copyrefused.jpg`, `x/d-copyrefused.jpg`). |

**The client's two changes:** the served page and its scripts do not mention AI anywhere. The intake goes to the address the client gave.

## Blockers

None.

## Majors

None.

## Minors

None.

## Read and not raised
- No clichés from section 4 are on the page, except the ones in the example draft that the pen crosses out.
- No invented clients, numbers, prices or guarantees. The cheese shop is labelled as an example in all three scenes and in the footer. In the sketches, unknown contact details, hours and prices are blanks such as "Your price".
- Prices, delivery time, KvK number, privacy statement, and what happens after the intake are missing because they are blank in section 1. All are in `QUESTIONS.md`. They remain the first things an owner will miss, and no wording on the page can solve that.
- With "A tool" or "Not sure yet" chosen, the confirmation is only "Your answers have arrived." That is right for as long as `QUESTIONS.md`, points 4 and 10, are open.
- The rhythm in words matches the drawn bars for all 16 names I compared.
- The email keeps "&", "%", quotation marks and line breaks as they were typed.

## For the other auditors, not counted
- Two of my phone screenshots, taken just after pressing buttons in the form, show an empty page under the header (`e/p-08-opened.jpg`, `e/p-10-notcopied.jpg`). The likely cause is the guard against flashing in `src/scenes/rush.ts`, which goes dark when the page moves up and down quickly, as my script made it do. Three slower runs of the same step showed every word (`B.jpg`). At a human pace through the form the guard took at most 7% of the light with normal motion, and 21% for under half a second with reduced motion while scrolling a full screen quickly. So I do not count it.

VERDICT: PASS
