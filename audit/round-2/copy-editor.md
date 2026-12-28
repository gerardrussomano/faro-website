# Copy editor, stage D round 2

**0 blockers, 3 majors, 4 minors.** Of the 19 earlier findings, 18 are fixed and CE-04 is fixed only in part.

Read on the rendered page at 390 x 844 and 1440 x 900: the whole page, all seven sketches, both error messages in the name scene, the pause button, the counter (order started, placed, ready, last piece, sold out, restocked), the sheet of paper in its four states, the form with each answer to "What do you need?", with mistakes and without, the email it makes, copying that works and copying that is refused. Also the title, description, alternative texts, accessibility tree, status announcements, reduced motion, and the page without JavaScript. No email was sent: the link was caught before it opened.

The frozen build has no form endpoint. To read the words that appear with one, I served the same page with a pretend endpoint filled in and pretend replies. The script was the frozen one, unchanged.

Paths are relative to `/tmp/claude-0/s/385578251129/scratchpad/r2/ce/`. Scroll positions are in pixels from the top.

## Earlier findings

| ID | Status | What the page shows now |
|---|---|---|
| CE-01 | Fixed | "Faro makes websites for small businesses, and tools that track their orders and stock." Same in the description. |
| CE-02 | Fixed | "Start the intake form" everywhere. The description says "You answer a few questions online". |
| CE-03 | Fixed | The sentence is visible above the field at 390, 375, 768, 1366 and 1440 wide. The no-JavaScript message is visible at 390 and 768. |
| CE-04 | **Not fixed for everyone** | Right if the visitor skipped the sketch, wrong if they made one. See CE-20. |
| CE-05 | Fixed | "A tool" and "Both" ask "What do you want to keep track of?". The drafting sentence appears only for a website or both. How a tool is made is in `QUESTIONS.md`. |
| CE-06 | Fixed | No remark about speed is left on the page. |
| CE-07 | Fixed | "Yours would show your products, your orders and your customers." |
| CE-08 | Fixed | "First what a customer sees, then what the owner sees." This fits both layouts. |
| CE-09 | Fixed | "This was its website." and "Old and new: same cheese, same hours." The wrong count of typefaces is gone. |
| CE-10 | Fixed | "Your order: 250 g, €7.40", and "250 g added" under the cheese. The new word "Empty" is CE-24. |
| CE-11 | Fixed | "crosses out the empty words and corrects the mistakes" |
| CE-12 | Fixed | The sheet and the form ask the same three questions, word for word. |
| CE-13 | Fixed | The new site, the sheet and the counter all order online. The repair took the phone number away: CE-22. |
| CE-14 | Fixed | "Back to the cheese shop, now from behind the counter." |
| CE-15 | Fixed | Asked in `QUESTIONS.md`, point 4. |
| CE-16 | Fixed | "This address is not complete. It should look like name@business.com." |
| CE-17 | Fixed | All three parts, including "Tuesday to Saturday." in full on the phone without JavaScript. |
| CE-18 | Fixed | "Fetch more" and "Blue is back: 3 kg in the cheese room." |
| CE-19 | Fixed | 7 to 8 px between the label and the focus box at five sizes. |

**The client's two changes:** the served page and its scripts do not mention AI anywhere. The intake goes to the address the client gave.

## Blockers

None.

## Majors

### CE-20 | Major | After sending, a visitor who made a sketch is told how to fill in the form
- **Where:** 390 x 844 and 1440 x 900, after a successful send, with a sketch made earlier. Only in a build with an endpoint, so today's visitors cannot reach it.
- **Evidence:** `e/p-sent-sketch-website.jpg`, `e/d-sent-sketch-website.jpg`, compared with `e/p-sent-plain-website.jpg`. The screen reads "Your answers have arrived. Short answers are fine. Your business name, what you do and an email address are enough."
- **Wrong:** the confirmation keeps the instruction for a form that is gone, and the sentence about what happens next is missing. That sentence went into the sketch instead: where the name "Casa Luz" stood, the sketch now holds "Next, we draft your site from them and check the draft before it goes live." With "A tool" chosen, the name in the sketch is empty. The script takes the first element marked `data-lead` on the page, and the sketches use that mark too (`src/scenes/intake.ts`). Name, sketch, intake is the route the page is built around, so this would greet most senders on the day an endpoint is set. It is a Major and not a Blocker only because no visitor can see it yet.
- **Fixed:** with a sketch on the page, the text under "Your answers have arrived." is the same as without one, and the sketch keeps the visitor's name.

### CE-21 | Major | The answers go to an address with another name, and the page does not say so
- **Where:** both viewports, the form. The hint beside the button at 390 x 844, scroll 14,320, and 1440 x 900, scroll 15,712. The address after pressing: `e/p-08-opened.jpg`, `e/d-08-opened.jpg`.
- **Evidence:** before pressing, the hint is "Your email program opens with your answers filled in. You press send there." The page text contains no address at that point (checked). The email that opens is addressed to `studexconsulting@gmail.com`, has the subject "Intake for Bakkerij Jansen", and has only questions and answers as its text. The word Faro is not in it.
- **Wrong:** at the last step of the page's one job, the owner sees an unknown Gmail address under a name that appears nowhere else, and nothing in the email connects it to Faro. A careful person stops there. The address is the client's decision and stays. The missing explanation is the fault. It is not a Blocker because the step works and the address is the one the client chose.
- **Fixed:** the hint names the address before the button is pressed, for example "Your email program opens with your answers filled in, addressed to studexconsulting@gmail.com. That is the address Faro uses for now." The subject carries the name: "Faro intake form: Bakkerij Jansen". What Studex is to Faro is not in section 1, so that question goes into `QUESTIONS.md`.

### CE-22 | Major | The rebuilt website has lost the shop's phone number
- **Where:** 1440 x 900, scroll 5,670. 390 x 844, scroll 4,431.
- **Evidence:** `d/newsite-2x.png`, `p/07-4431.jpg`, compared with `d/05-3150.jpg`. Measured: "555 0142" stands on the old site and "You can also order by telephone" is said several times. The new site has no phone number at all.
- **Wrong:** the brief asks for "same business, same information, excellent design" in this scene, and `DECISIONS.md` does not record a change. This scene is the proof of Faro's work. An owner whose customers call will see that the redesign dropped the number. The repair of CE-13 caused it.
- **Fixed:** the number stands beside the street and the hours on the new site. The online order button can stay.

## Minors

### CE-23 | Minor | "We draft." says who drafts, and section 1 says something else
- **Where:** 1440 x 900, scroll 13,230. 390 x 844, scroll 10,376. Also "Next, we draft your site from them" after sending.
- **Evidence:** `d/21-13230.jpg`, `how/p-02-10376.jpg`.
- **Wrong:** the page must not mention AI, and it does not. But "We draft." stands beside "We check.", which is explained as "Someone at Faro". A reader will take both to be people at work. Section 1 does not say that about the draft. It is a Minor because "we" can also mean the company.
- **Fixed:** wording that names nobody, such as "A draft follows." with the same text under it, and "Next, your answers become a draft, and we check it before it goes live." No mention of AI is needed.

### CE-24 | Minor | "Empty" beside the order can be read as a description
- **Where:** both viewports, counter scene, after one tap on a cheese.
- **Evidence:** `empty.jpg`, `cp/00-basket1.jpg`, `cd/00-basket1.jpg`. The bar reads "Your order: 250 g, €7.40 Empty Place the order".
- **Wrong:** the word alone can mean that the order is empty, right next to an order that is not. Screen readers get "Empty the order", the eye does not.
- **Fixed:** "Clear", or "Empty the order" where there is room.

### CE-25 | Minor | On a phone, the restaurant sketch does not explain its plate
- **Where:** 390 x 844, the sketch for "Restaurant".
- **Evidence:** `yp/land-phone-table.jpg`, compared with `yd/sk-table.jpg`. "Pick an hour on the plate and the table is yours." is set to `display: none` on the phone.
- **Wrong:** what is left is a plate with the numbers 6 to 10 and a button "Keep my table". The one sentence that explains the idea is missing where most owners will see it. There is empty space above and below the plate.
- **Fixed:** the sentence, or a shorter one such as "Pick your hour.", is visible on the phone.

### CE-26 | Minor | Two messages at once both say "first"
- **Where:** both viewports, name scene, "Sketch my homepage" pressed with nothing filled in.
- **Evidence:** `yp/err-name.jpg`, `yd/err-name.jpg`. "Type your business name first." and "Pick your trade first."
- **Wrong:** two things cannot both come first.
- **Fixed:** "Type your business name." and "Pick your trade. If it is not here, pick “Something else”."

## Read and not raised
- No clichés from section 4 are on the page, except the ones in the example draft that the pen crosses out.
- No invented clients, numbers, prices or guarantees. The cheese shop is labelled as an example in all three scenes and in the footer.
- Prices, delivery time, KvK number, privacy statement and what happens after the intake are missing because they are blank in section 1. All are in `QUESTIONS.md`. They are the first things an owner will miss.
- The messages for a failed send, for no reply, for refused copying and for a page without JavaScript are clear, and none claims a success that did not happen.

## For the other auditors, not counted
- 1440 x 900, scroll 5,670, `d/newsite-2x.png`: on the new shop site there are 8 px between "wait." (ends at 1,016) and the order button (starts at 1,024). They read as one line.
- 390 x 844, `yp/table-2x.png`: when the sketch button is pressed immediately after typing, the page stops 24 px too low and the header cuts through the top of the name. After half a second of rest it lands correctly.

VERDICT: FAIL
