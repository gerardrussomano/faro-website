# Copy editor, stage D round 7

**0 blockers, 0 majors, 1 minor.** All 35 earlier findings are fixed. The new one is CE-36.

Audited: the frozen build. It is newer than the `dist/` folder in the project, which still has the old wording of the name scene and the old morning picture. The frozen build matches the current source where I compared them (that wording, that picture).

Read on the rendered page at 390 x 844 and 1440 x 900: the whole page, all seven sketches, changing the trade and the name after a sketch, a tap in a sketch, the messages in the name scene, the pause button, the counter (order started, placed, ready, last piece, sold out, restocked), the sheet of paper in its four states, the form with each answer to "What do you need?", with mistakes and without, the email it makes, copying that works and copying that is refused. Also title, description, alternative texts, accessibility tree, status announcements, reduced motion, the page without JavaScript, and the page when its script fails to load. No email was sent: the link was caught before it opened.

Limits:
- The frozen build has no form endpoint. For the words that appear with one, I served the same page with a pretend local endpoint and pretend replies.
- Read only in the source, because this build did not show them: "This form is not connected yet, so it cannot send anything.", "Nothing was sent, because this form is not connected yet...", "What happens to your answers", "Sending your answers", the alternative text of the sharing picture, and "Turn the lens" (not in the phone accessibility tree here).
- I read the accessibility tree and status texts. I did not listen with a screen reader.
- Most capture scripts were adapted from the round 6 copy audit. The test of changing trade and name is new. All runs, screenshots and judgements are from this round.

Paths are relative to `/tmp/claude-0/s/385578251129/scratchpad/r7/ce/`. Scroll positions are in pixels from the top.

## Earlier findings

| ID | Status | What the page shows now |
|---|---|---|
| CE-01 | Fixed | "Faro makes websites for small businesses, and tools that track their orders and stock." (`p/00-0.jpg`, `d/00-0.jpg`) |
| CE-02 | Fixed | "Start the intake form" everywhere. The description says "You answer a few questions online". |
| CE-03 | Fixed | The sentence is above the field at 390, 375, 768, 1366 and 1440 wide. The no-JavaScript text is visible at 390 and 768. |
| CE-04 | Fixed | "Your answers have arrived." with one sentence on what follows (`e/p-sent-plain-website.jpg`). |
| CE-05 | Fixed | The drafting sentence follows after "A website" and "Both", not after "A tool" or "Not sure yet". |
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
| CE-17 | Fixed | "Type your business name to get a sketch of a homepage, and to see its flash, just for fun." With reduced motion the bars and words show the flash, and the pause button is left out (`rm/p-03.jpg`). |
| CE-18 | Fixed | "Fetch more". |
| CE-19 | Fixed | 7 to 8 px between the label and the focus box at five sizes. |
| CE-20 | Fixed | Sent with a sketch on the page: the confirmation is right and the sketch keeps "Casa Luz". |
| CE-21 | Fixed | "Your email program opens with an email to studexconsulting@gmail.com, the address Faro uses." Subject: "Faro intake form: Bakkerij Jansen". |
| CE-22 | Fixed | "12 Example Street, 555 0142" on the new site (`P1.jpg`, `D1.jpg`). |
| CE-23 | Fixed | "A first draft. Your answers become the first version of your site." |
| CE-24 | Fixed | "Clear" (`cp/00-basket1.jpg`, `cd/00-basket1.jpg`). |
| CE-25 | Fixed | "Pick an hour on the plate and the table is yours." is visible on the phone (`yp/sk-table.jpg`). |
| CE-26 | Fixed | "Type your business name." and "Pick your trade. If it is not here, pick “Something else”." (`yp/err-name.jpg`) |
| CE-27 | Fixed | No empty field after pressing the button or after copying (`e/p-08-opened.jpg`, `e/p-09-copied.jpg`). The field appears only when copying is refused, and then it is filled (`e/p-10-notcopied.jpg`, `e/d-10-notcopied.jpg`). |
| CE-28 | Fixed | Without JavaScript the form starts with "This form needs JavaScript, and it is not running in your browser. Write to studexconsulting@gmail.com..." (`NP.jpg`, `ND.jpg`). The same when the script fails to load. |
| CE-29 | Fixed | "At the end, your answers open in an email, which you send yourself." |
| CE-30 | Fixed | "one place that shows your orders, your stock and what you sold today" |
| CE-31 | Fixed | "Left in the cheese room: no Blue." |
| CE-32 | Fixed | "Customers know a business by its name, its colours and its pictures." |
| CE-33 | Fixed | "Fresh goat Sold out today" without the invitation to add it. Fetching is announced as "Fresh goat: now 3 kg in the cheese room." |
| CE-34 | Fixed | "There is a mistake in this address. It should look like name@business.com." Tested with a comma, a space, two @ signs, two addresses, a dot at the end and no ending. |
| CE-35 | Fixed | After a refused second press, no email opens, "Nothing opened?" is gone and the first hint is back (`x/p-refused.jpg`, scroll 13,075; `x/d-refused.jpg`, scroll 15,418). |

**The client's two changes:** a search of the served HTML found no mention of AI, and I saw none on the page. The intake goes to the address the client gave.

## Blockers

None.

## Majors

None.

## Minors

### CE-36 | Minor | After a change of trade or name, the text for screen readers still describes the previous sketch
- **Where:** 390 x 844, scroll 6,317 (`x/p-stale.jpg`), and 1440 x 900, scroll 7,549 (`x/d-stale.jpg`). Script: `misc.mjs`.
- **Evidence:** I made a sketch for "Casa Luz", Restaurant, then picked "Hair or beauty". The sketch changes at once to the curtain of hair, and its alternative text is right. The hidden status text under the button still says "A sketch of a homepage for Casa Luz: a dinner plate that works like a clock, to pick the hour of your table." It stays the same after five more trades (`trade.mjs`), and after the name is changed to "Studio Vera".
- **What is wrong:** a screen-reader user who picks another trade gets no word that the sketch changed. Reading on past the button, they hear about a dinner plate, and possibly the old name, that is no longer there. Sighted visitors do not notice anything.
- **Fixed would be:** the status text follows the sketch whenever it is redrawn, for a new trade and for a new name once the typing rests, so it always matches the alternative text of the sketch.

## Read and not raised
- No clichés from section 4, except the ones in the example draft that the pen crosses out.
- No invented clients, prices or guarantees. The cheese shop is labelled as an example in all three scenes and in the footer. Unknown details in the sketches are blanks such as "Your price".
- Prices, delivery time, KvK number, privacy statement and what happens after the intake are missing because they are blank in section 1. All are in `QUESTIONS.md`. An owner will miss them, and wording cannot solve that.
- The rhythm in words matches the drawn bars for all 16 names I compared.
- The email keeps "&", "%", quotation marks and line breaks as typed.

VERDICT: PASS
