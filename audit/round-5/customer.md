# A small-business owner visits the site on a phone

Phone: emulated iPhone 13 in Chromium, 390 x 664 (form also at 390 x 844), real touch swipes and taps.
Invented business: Van Dorp Fietsen, a bike shop. No email was sent.
Screenshots: /tmp/claude-0/s/385578251129/scratchpad/r5/cu/ (file names below are in that folder).
Earlier findings: none were given to me, so there are none to mark fixed or not fixed.

**What I think they sell:** websites for small businesses, and simple tools that keep track of orders and stock.
**Would I start the intake?** Yes. I would fill it in, but I would stop before pressing send (CU-51, CU-52, CU-53).

## Screen by screen

1. **Opening screen (scroll 0, w00.png).** Clear in five seconds: "Faro makes websites for small businesses, and tools that track their orders and stock." One button. The big glass lamp looks expensive.
2. **Lamp close-up (696, w02.png).** Beautiful, but a full screen without a word. One swipe and I was past it.
3. **The old cheese shop site (1042 to 2056, w03.png to w06.png).** "We made up a cheese shop" is honest, and I liked that. The old site is painfully familiar. For a moment I wondered whether this was their work, but the headline above and the line below settle it.
4. **The light turns old into new (2465 to 3213, w07.png to w09.png).** The best moment on the page. Same cheese, same hours, and now I can read it. This sold me more than any sentence. Tapping "Order online" in the example took me to the working order counter, which was a nice surprise.
5. **"Sailors know a lighthouse by its flash" (3518 to 4433, w10.png to w13.png).** I did not need a flash for my shop, but it says "just for fun", so I went along with it.
6. **The homepage sketch (b6-sketch-3s.png, c0.png to c6.png).** My name on a paper bag, on a bright red page. I smiled. I tried all seven trades, with a two-letter name, accents and a 56-character name. Every one fitted and each trade looks different. Tapping with nothing filled in told me plainly what was missing.
7. **The sea at night, then day (4738 to 5653, w14.png to w17.png).** Pretty. The only place I got a little bored: more than a screen with nothing to read.
8. **Behind the counter (5958 to 6568, w18.png to w20.png, k-limit.png, k-soldout.png, k-ready.png).** I ordered cheese and saw the takings, the order and the stock change. The sums are right (171.90 + 22.70 = 194.60). I bought all the Blue and it said "That was the last of it", then "Sold out today", then offered "Fetch more". Now I know what an ERP is.
9. **"Nothing goes live unchecked" (6963 to 9436, w21.png to w28.png).** The red pen through "curated" and "lovingly" made me trust their taste. But this is where my questions began: what does it cost, and do I get to see it first?
10. **The form (10196 to the end, w30.png to w34.png, e0.png to e7-0.png).** Short. My name and trade were already filled in from the sketch. Errors are clear and in the right place. Choosing "A tool" swaps the questions sensibly. My answers survived a reload. "Copy my answers" works if no email opens.
11. **The end (11552, w34.png, e7-0.png).** I learn that Faro is Spanish for lighthouse and that the cheese shop does not exist. I do not learn who Faro is.

## Findings

### CU-51, Major: nothing about cost or commitment
- **Where:** 390 x 664, whole page; most felt at 6963 to 9804 and at the send button (11552). w21.png to w29.png, w34.png.
- **Evidence:** a search of all visible text, including after making a sketch, finds no "cost", "free", "quote", "per month" or "terms". The four steps go from "You answer" to "It goes live" with no moment where a price is agreed.
- **What is wrong:** cost is my first question. I cannot tell whether sending the form is free, or whether I am ordering something.
- **Fixed:** a true sentence beside the steps or the send button that says what sending the form commits me to, and when I hear the price. A starting price would be better still.

### CU-52, Major: the page never says who Faro is, and the email address has another name
- **Where:** 390 x 664, scroll 11552 and the state after sending. w34.png, e6-sent-4s.png, e7-0.png.
- **Evidence:** the only contact is studexconsulting@gmail.com, explained only as "the address Faro uses". There is no person, company name, place, phone number or company number, and no line on what happens to my email address. Every link on the page goes to the form, the cheese counter or that address. The only work shown is for a shop that "does not exist".
- **What is wrong:** at the moment I must press send, a firm that sells a professional appearance asks me to write to a Gmail address in a different name. I would stop and look them up first.
- **Why not a blocker:** the page names the address before I press, and is honest everywhere else. It made me hesitate, not leave. It is close to the line.
- **Fixed:** two or three true lines at the form or the foot: who runs Faro, how Studex Consulting relates to it, where they are, and what is done with my details. An address on Faro's own domain would remove the doubt.

### CU-53, Major: it reads as if my site goes live without me seeing it
- **Where:** 390 x 664, scroll 8042 to 9804, and after sending. w24.png to w29.png, e6-sent-4s.png.
- **Evidence:** "Someone at Faro compares the draft with your answers", then "Your site goes online after that check, and not before." No step shows me the draft or asks for my yes. After sending, the page says only that the answers "only reach us when you press send there", not when or how I hear back.
- **What is wrong:** it is my name on the door. Read literally, Faro approves my website and I do not.
- **Fixed:** the steps say when I see the site and that it waits for my approval, if that is how it works. The sent message says what happens next.

### CU-54, Minor: a darker band behind the header after coming from the sketch
- **Where:** 390 x 664, scroll 11198, after tapping "Start the intake form for Van Dorp Fietsen". strip-sketch.png, h5.png.
- **Evidence:** header colour 209,220,224 against page colour 225,232,233, still there after 5 seconds. From the opening button and the header link both are 225,232,233 (strip-hero.png, strip-nav.png).
- **What is wrong:** a bluish strip with a soft edge sits above "Your turn." and looks like a leftover.
- **Fixed:** the header matches the page on this route too.

### CU-55, Minor: a firm that sells order tools asks me to send its form by hand
- **Where:** 390 x 664, send button, scroll about 11552 to 12076. e4.png, e5-sent-700.png.
- **Evidence:** the button is "Put my answers in an email"; it opens my email program and I must press send there.
- **What is wrong:** it is clearly explained and there is a copy button, so it works. But just after an impressive live order counter, it feels like a step back, and some people will stop halfway.
- **Fixed:** the form sends itself and confirms on the page.

## Seen but not counted
In fast flicks, a few of my screenshots showed the header lower down, and one showed an empty screen. The page's own measurements keep the header at 0, and a direct jump to the same place draws at once. I put this down to my test tool. I did not check on a real iPhone.

## Counts
Blockers 0, majors 3, minors 2.

VERDICT: FAIL
