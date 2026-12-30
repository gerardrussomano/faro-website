# Faro on a phone, as a sceptical small-business owner

Method: Playwright, iPhone 13 settings, 390 x 664 (sketches also at 390 x 844), touch scrolling, a screenshot at each of 28 stops. My invented business: Spoke & Chain Cycles, bike repairs and second-hand bikes. I sketched it under five trades, ordered cheese, emptied a stock line, and filled the intake to the end. No email was sent.
Screenshots are in /tmp/claude-0/s/385578251129/scratchpad/r7/cu/ . Scroll positions are for 390 x 664. Making a sketch lengthens the page, so positions marked "after a sketch" are from that longer page.
No earlier findings were handed to me, so none are marked fixed or not fixed.

**What they sell:** websites for small businesses, plus simple tools to track orders and stock. I knew within the first screen.

**Would I start the intake?** Yes. The sketch with my own name pulled me in, and the form is short. I would stop before pressing send in the email, because of CU-63 and CU-64.

## Screen by screen

1. **Opening, 0 (s00).** Big lens, "Make your small business hard to miss", one sentence saying what they make, one button. Clear, and looks expensive.
2. **Lens, 377 to 896 (s01, s02).** Pretty. "We made up a cheese shop" is refreshingly honest.
3. **Old site to new, 1415 to 2942 (s03 to s06).** Best argument on the page. The old site looks like ones I know, then light sweeps over it and the same shop is readable. I understood it without explanation.
4. **Lighthouse flash, 3790 to 4544 (s08 to s10).** Slightly lost. The sketch is what I want; the flash code is a curiosity (CU-66).
5. **Sketch of my homepage (i03, i06 to i08, j03, k01 to k05).** Most impressive moment. Each trade has a really different design; a long Dutch name and the two-letter "Jo" both fit. Tapping a sketch button says honestly that nothing in it works yet. Leaving fields empty gives clear messages. My name and trade carried over to the form.
6. **Sea at night to day, 4921 to 5298 (s11, s12).** Handsome, nothing to learn; I scrolled past.
7. **Behind the counter, 5675 to 7016 (s13 to s16, j04 to j06, l01 to l05).** I ordered 750 g for EUR 22.70; the day total went from 171.90 to 194.60 and the stock fell. Selling out, "Mark as ready" and "Fetch more" all work. I now understand what an ERP is. One layout snag (CU-67).
8. **Nothing goes live unchecked, 7549 to 10391 (s17 to s22).** The red-pen correction is funny and convincing. But I looked for the step where I approve my own site, and there is none (CU-65).
9. **Intake, 10768 to the end (s23 to s26, j15 to j22).** Short, large type, good error messages. The draft email held every answer correctly, and "Copy my answers" worked. Then: a Gmail address under a name I had never seen, and no word on cost or reply (CU-63, CU-64).

## Findings

**CU-63, Blocker. I cannot tell who I am dealing with.**
390 x 664, scroll 11279 to 11323; s25.png, s26.png, j20.png.
My answers go to studexconsulting@gmail.com. "Studex" appears nowhere else, and "the address Faro uses" does not explain it. A firm selling professional websites uses a free mailbox in another name. The whole page text has no person, company name, place, phone number or registration, and the only shop shown is invented, so nothing lets me check them. At the moment I must hand over my details, it looks like it could be a scam.
Fixed: an address on Faro's own domain, or at least one plain line saying who Studex is and how it relates to Faro; plus who is behind it, where they are, company details, and what happens to my details.

**CU-64, Major. Nothing on cost, time, or what happens after I send.**
Whole page, checked in the full page text; nearest places are scroll 10391 to 11323, s22.png to s26.png, and the end state j20.png.
No price, no "from", no "we quote first", no turnaround, no reply time, and nothing on whether sending commits me. It is the first thing I would ask. The end state only says the answers reach them when I press send.
Fixed: by the form and in the end state, a true statement of when someone replies, that sending is free and without obligation (if so), and either a price indication or when I will get one.

**CU-65, Major. My site seems to go live without my approval.**
390 x 664, scroll 8453 to 10391; s19.png to s22.png.
The steps are: You answer. A first draft. We check. It goes live. "Your site goes online after that check, and not before", and that check is by "someone at Faro". Nowhere do I see the draft, ask for changes or say yes. In a section meant to reassure me, that worries me.
Fixed: state that I see the site and approve it before it goes online, if that is how it works. If it is not, change the process.

**CU-66, Minor. The flash code competes with the sketch.**
390 x 664, scroll 4167 to 4544; s09.png, s10.png.
Between the name field and the trade choice sit a bar code, "three short flashes, two long, then three seconds of dark" and "Stop the light". It has no use for my business, and it pushes "Sketch my homepage" to the next screen.
Fixed: name, trade and button together, with the flash after them or reduced to one quiet line.

**CU-67, Minor. The stock panel sticks with its top row cut in half.**
390 x 664, after a sketch, scroll 7030, 7160 and 7290; j11.png, j12.png, j13.png.
For at least 260 px of scrolling the panel stays put with the order price and "Mark as ready" sliced by the header, while the ERP text disappears underneath it. Without a sketch, at 7549, the line "would show your products" is cut through (s17.png).
Fixed: it sticks at a clean edge with a whole row showing, or simply scrolls away.

**CU-68, Minor. "Intake form" is their word, not mine.**
390 x 664, scroll 0 and the header throughout; s00.png.
It sounds like a clinic, and does not say what I get. The form itself is short and friendly.
Fixed: a button in customer words, such as "Tell us about your business".

## Count
1 blocker, 2 majors, 3 minors.

VERDICT: FAIL
