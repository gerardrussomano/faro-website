# Customer visit, phone

iPhone 13 profile, 390 x 664 with touch, swipes of about 425 px. Second passes at 390 x 844 and with reduced motion. Chromium emulation, not a real iPhone. My invented business: Tandem Fietsen & Zonen, a bicycle shop.
All screenshots are in /tmp/claude-0/s/385578251129/scratchpad/r6/cu/ (names below are files in that folder).
Earlier findings: none were given to me, so none are marked fixed or not fixed.

What I think they sell: websites for small businesses, and simple tools that track orders and stock.
Would I start the intake: yes. Would I press send at the end: not yet (CU-56, CU-57, CU-58).

## Screen by screen

1. Opening, scroll 0 (a-00.png). I knew what they sell within seconds. Beautiful lamp, one clear button.
2. Lamp and "We made up a cheese shop", 425 to 1275 (b-01 to b-03). Handsome. Honest that the shop is invented.
3. Old site becomes new site, 1700 to 2975 (b-04 to b-07). The best moment. I recognised the old site and wanted the new one. No explanation needed.
4. "Sailors know a lighthouse by its flash", 3400 to 4675 (b-08 to b-11). Slightly lost: I do not need a flash. The homepage sketch is the real gift here, and it is mentioned last.
5. My sketch (c-04, d-01 to d-07). Very good. All seven trades look different, a 45-character name fits, and my name and trade are carried into the intake form (h-2-jumped.png). Tapping inside the sketch tells me nothing in it works yet.
6. Sea, 5100 to 5525 (b-12, b-13). Pretty, but it told me nothing.
7. Cheese counter, 5950 to 6800 (b-14 to b-16, c-11 to c-14, f-10 to f-13). I ordered, the takings and the stock changed, I emptied the Blue and fetched more. The sums were right. This is how I understood "tools", and the ERP line is the clearest I have read.
8. "Nothing goes live unchecked", 7225 to 9775 (b-17 to b-23). The red pen is convincing. But I noticed that they check, and I do not (CU-58).
9. Intake, 10213 to the end (b-24 to b-28, e-01 to e-09). Short, plain, helpful error messages. "Put my answers in an email" does what it says: the prepared email held every answer correctly. Nothing was sent. Copying was refused in my test browser; the fallback showed my answers ready to select. Then I saw the address and stopped.

## Findings

**CU-56, Blocker.** 390 x 664, scroll 11488 to 11572. b-27.png, b-28.png, e-07-end.png.
Wrong: at the moment I hand over my details, the address is studexconsulting@gmail.com. That is another name, on a free mail account, explained only as "the address Faro uses". Nowhere on the page is there a person, a company name, a place, a phone number or a word about what happens to my details. The only work shown is for a shop that "does not exist". A careful owner will suspect a scam here.
Fixed: say who is behind Faro and how that name relates to the email address, using true details (company or person, place, a way to reach them). Best is an address on Faro's own domain. Add one line on what happens to my answers.

**CU-57, Major.** Whole page, 390 x 664, scroll 0 to 11572. Full page text read; the only prices are for cheese.
Wrong: nothing about what a website or tool costs, not even how or when I hear the price, or whether sending the form commits me to anything. It is my first question.
Fixed: a true sentence near the form, such as a starting price, or that a price comes first and sending the form commits you to nothing.

**CU-58, Major.** 390 x 664, scroll 8500 to 9775 and the end state at 11788. b-20.png, b-22.png, b-23.png, e-07-end.png.
Wrong: "Someone at Faro compares the draft", then "Your site goes online after that check". I am never told that I see the draft, can change it or must approve it. It reads as if my site goes live without me. After sending I also do not learn who answers, or when.
Fixed: say in the steps when I see the site and that I say yes before it goes live (if true), and say after the form what happens next and roughly when.

**CU-59, Minor.** 390 x 664, stopped at scroll 5820 to about 5850; also 390 x 844 at about 7225. j-5830.png, g-tall-17.png.
Wrong: "Faro" and "Start the intake form" disappear and leave an empty black strip. It stays empty for as long as you stop there (3 seconds waited).
Fixed: the header stays readable across the change from dark to light.

**CU-60, Minor.** 390 x 664, scroll 5100. b-12.png.
Wrong: a full screen of dark sea with no words, straight after the sketch form. If I skipped the form, nothing says why it is there, and this is where I got bored.
Fixed: shorten it on a phone so the next heading shows sooner.

**CU-61, Minor.** 390 x 664, scroll 3825 to 4250. b-09.png, b-10.png.
Wrong: the flash is explained at length before the useful offer. "To get a sketch of a homepage" is the last half sentence of the paragraph.
Fixed: put the free homepage sketch first and the flash second.

**CU-62, Minor.** 390 x 664, scroll 4575 and 4870. c-08-shop.png, d-08-changed.png.
Wrong: after a sketch is made, choosing another trade leaves the old sketch in place under the new choice until the button is pressed again. I chose Shop and still saw the previous trade's page.
Fixed: redraw on choice, or mark the old sketch as out of date.

Counts: 1 blocker, 2 majors, 4 minors.

VERDICT: FAIL
