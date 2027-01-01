# Copy editor, stage D round 8

**0 blockers, 0 majors, 1 minor.** All 36 earlier findings are fixed. The new one is CE-37.

Audited: the frozen build. It differs from the `dist/` folder in the project, which is older. The frozen build contains the wording added to the source after round 7.

Read on the rendered page at 390 x 844 and 1440 x 900: the whole page, all seven sketches, changing the trade and the name after a sketch, a tap in a sketch, long and odd names, the messages in the name scene, the pause button, the counter (order started, placed, ready, last piece, sold out, restocked, orders of one to six cheeses), the sheet of paper in its states, the form with each answer to "What do you need?", with mistakes and without, the email it makes, copying that works and copying that is refused. Also title, description, alternative texts, accessibility tree, status texts, reduced motion, the page without JavaScript, and the page when its script fails to load. No email was sent: the link was caught before it opened.

Limits:
- The frozen build has no form endpoint. For the words that appear with one, I served the same page with a pretend local endpoint and pretend replies.
- Read only in the source, because this build did not show them: "This form is not connected yet, so it cannot send anything.", "Nothing was sent, because this form is not connected yet...", "What happens to your answers", "Sending your answers", the alternative text of the sharing picture, and "Turn the lens" (not in the list of labels I took on the phone).
- I read the accessibility tree and status texts. I did not listen with a screen reader.
- Most capture scripts are those of the round 7 copy audit with the port changed, so they look mainly where that audit looked. The test of larger orders and odd names (`new.mjs`) is new. All runs, screenshots and judgements are from this round.

Paths are relative to `/tmp/claude-0/s/385578251129/scratchpad/r8/ce/`. Scroll positions are in pixels from the top.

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
| CE-28 | Fixed | Without JavaScript the form starts with "This form needs JavaScript, and it is not running in your browser. Write to studexconsulting@gmail.com..." (`NP.jpg`, `ND.jpg`). The same when the script fails to load (`misc.mjs`). |
| CE-29 | Fixed | "At the end, your answers open in an email, which you send yourself." |
| CE-30 | Fixed | "one place that shows your orders, your stock and what you sold today" |
| CE-31 | Fixed | "Left in the cheese room: no Blue." |
| CE-32 | Fixed | "Customers know a business by its name, its colours and its pictures." |
| CE-33 | Fixed | "Fresh goat Sold out today" without the invitation to add it. Fetching is announced as "Fresh goat: now 3 kg in the cheese room." |
| CE-34 | Fixed | "There is a mistake in this address. It should look like name@business.com." Tested with a comma, a space, two @ signs, two addresses, a dot at the end and no ending. |
| CE-35 | Fixed | After a refused second press no email opens, "Nothing opened?" is gone and the first hint is back (`x/p-refused.jpg`, scroll 13,153; `x/d-refused.jpg`, scroll 15,427). |
| CE-36 | Fixed | The status text now follows the sketch. After Restaurant to "Hair or beauty" it says "A sketch of a homepage for Casa Luz: a curtain of hair, cut dead straight above the list of services.", and after a new name "...for Studio Vera: ...". It matched the alternative text through six changes of trade and one of name, on both sizes (`misc.mjs`, `trade.mjs`, `x/p-stale.jpg` at scroll 6,325, `x/d-stale.jpg` at scroll 7,558). |

**The client's two changes:** a search of the served HTML found no mention of AI, and I saw none on the page. The intake goes to the address the client gave.

## Blockers

None.

## Majors

None.

## Minors

### CE-37 | Minor | On a phone, the owner's order list does not say which cheeses to cut once an order has three or more
- **Where:** 390 x 844, scroll 7,764 (`x/p-many3.jpg`, `x/p-many6.jpg`). Script: `new.mjs`. Not on the desktop, where the same order names every cheese (`x/d-many3.jpg`, scroll 9,389).
- **Evidence:** I ordered Aged Gouda, Farm Cheddar and Alpine. The owner's side shows "Order 13", "3 cheeses, 750 g in all", "€22.40", "Mark as ready". The order below it, with two cheeses, does say "250 g Fresh goat, 250 g Blue". The names are missing from the accessibility tree of the list as well. The wording was added after round 7.
- **What is wrong:** this list is the owner's instruction for what to cut, and the scene is there to show how useful such a tool is. An owner cannot cut "3 cheeses, 750 g in all", so for a larger order the example tool fails at its main job. The changed stock weights show in bold which cheeses went down, but only for the newest order and not as an instruction. A bakery owner who orders a few things to try it out may notice. It is minor because orders of one or two cheeses read well and the total and stock are right.
- **Fixed would be:** the order that is being cut names its cheeses on the phone too, for example "250 g each: Aged Gouda, Farm Cheddar, Alpine", or on more lines. The short form can stay for orders that are ready or collected.

## Read and not raised
- No clichés from section 4, except the ones in the example draft that the pen crosses out.
- No invented clients, prices or guarantees. The cheese shop is labelled as an example in all three scenes and in the footer. Unknown details in the sketches are blanks such as "Your price".
- Prices, delivery time, KvK number, privacy statement and what happens after the intake are missing because they are blank in section 1. All are in `QUESTIONS.md`. An owner will miss them, and wording cannot solve that.
- The rhythm in words matches the drawn bars for all 16 names I compared.
- The counter's sums, stock and order numbers agree on both sides in every step I took.
- The email keeps "&", "%", quotation marks and line breaks as typed.

VERDICT: PASS
