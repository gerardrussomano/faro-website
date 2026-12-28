# Customer visit, round 1

I visited as a sceptical small-business owner on a phone (iPhone 13 profile, touch, 390 x 664, repeated at 390 x 844).
My invented business was "Pedal & Pump Bike Repairs". I read no project file.
Scroll positions are for 390 x 664 unless stated. All evidence is in `/tmp/claude-0/s/385578251129/scratchpad/r1/cu/`.
There were no earlier findings to re-check.

**What I think they sell:** websites for small businesses, plus made-to-measure software for orders, stock and money. An AI writes the first draft and a person corrects it.

**Would I start the intake?** Yes, and the reason is the homepage sketch with my own name on it. I could not finish: the form cannot send, and the page gives no other way to reach Faro. Even with a working form I would hesitate, because I found no price, no names and no address.

## Screen by screen

1. **Opening (y 0).** I knew what they sell within seconds: "Faro makes websites for small businesses, and the tools they run on." Strong picture, clear button. "Intake" is an odd word; it sounds like a clinic.
2. **The lens lights up (y 400 to 1000).** Beautiful. Then the screen went completely black and I thought the page had stopped (CU-05).
3. **Cheese shop, old site to new (y 1400 to 3800).** The best argument on the page. The old site looks like ones I know, the light wipes it away, and the same prices and hours are suddenly easy to read. It needed no explanation, and it says openly that the shop is made up.
4. **"Sailors know a lighthouse by its flash" (y 4250 to 5000).** Confused. I typed my name and was told "Four short flashes, one long". I did not know what that was for (CU-07).
5. **"Sketch my homepage".** The moment I was won over. A bold yellow page appeared with my name on it. I tried all seven trades and each looks like a different business. If I leave something out, the message tells me what to do.
6. **The window at dawn (y 5540 to 6440).** Bored. Nearly a screen and a half of blurred window without a word (CU-05).
7. **Behind the counter (y 6500 to 7600).** Impressive. I ordered cheese and saw the order, the day total and the stock change. The sums are right (171.90 + 23.20 = 195.10). Selling out and restocking work. "If someone has told you that you need an ERP, this is what they mean" is the clearest explanation of that word I have read.
8. **"The AI never has the last word" (y 8000 to 10400).** The red pen through the AI's empty phrases made me trust the method. But the captions were mostly off my screen (CU-06).
9. **"Your turn" (y 11100 to the end).** Short, plain form. My name and trade were already filled in, and the error messages are clear. Then, under the send button: "This form is not connected yet, so it cannot send anything." (CU-01).

## Blockers

### CU-01, Blocker: the intake cannot be sent, and there is no other way to reach Faro
- **Where:** 390 x 664, end of page (y 12395; y 13063 with a sketch open).
- **Evidence:** `e-sent-3.5s.png`, `e-before-send.png`. After a complete, valid form the page says "Nothing was sent, because this form is not connected yet." I saw no submission (no POST or similar request) leave the browser. Every link on the page goes to `#content` or `#intake`; there is no email address or phone number.
- **What is wrong:** Every button leads to this form, and the sketch promises "Your real site starts with the intake". I only learn that it does not work below the last button, after filling in the fields. It is honest, but it is still a dead end.
- **Fixed:** The form delivers my answers and confirms it, saying what happens next and when. Until then, say so before the first field and give a working email address or phone number.

### CU-02, Blocker: I cannot tell who is behind Faro
- **Where:** 390 x 664, whole page; most noticeable at the email field and the last lines (y 12395).
- **Evidence:** `e-end.png`, plus the full page text. There is no person's name, company name, place, address, registration number or privacy note. The page ends with "Faro is Spanish for lighthouse" and a note that the cheese shop does not exist.
- **What is wrong:** The only customer shown is invented, "someone at Faro" has no name, and I am asked for my email address without being told what happens to it. That is when I would stop trusting the site.
- **Fixed:** Real facts near the form and in the footer: who checks the draft, the company and where it is, how to reach it, and one line on what happens to my answers. If there are no real customers yet, say so rather than invent any.

## Majors

### CU-03, Major: nothing about price or time
- **Where:** 390 x 664, whole page.
- **Evidence:** Full page text. The only prices are for cheese. There is nothing on what a site costs, how long it takes, whether I pay monthly, or whether the intake commits me to anything.
- **What is wrong:** These are my first questions. The page tells me an AI does the first version, so I wonder even more what I am paying for.
- **Fixed:** A true starting price or an honest "you get a price after the intake, before you decide", plus an expected time and "this commits you to nothing", placed before or beside the form.

### CU-04, Major: page text runs through the "Faro" and "Start your intake" header
- **Where:** 390 x 664, at rest, at y 2030, 4653, 5070, 5215, 5480 and 5571. Also 390 x 844 at y 6620 (`t-13-y6620.jpg`).
- **Evidence:** `m/heads.png` (six close-ups), `g-settled-2030.png`, `g-settled-4653.png`, `g-settled-5480.png`, `e-tap-Ask_for_a_quote.png`.
- **What is wrong:** In the dark half of the page the header has no background, so white text lies on white text and neither can be read. Over the sketches the white link measures about 1.45:1 on yellow and pink and 1.23:1 on pale blue. The sketch lands cleanly after the tap, but a 25 px scroll is enough to cause this. In the light half the header does have a background and works. Around y 11330 the dark link also crosses the dark glass.
- **Fixed:** At every scroll position the header is readable and nothing shows through it.

### CU-05, Major: long stretches with nothing in them
- **Where and evidence:**
  - 390 x 664, y 1060 to 1360: the screen below the header is entirely black, at rest (brightest pixel 20 of 255 or lower). `g-settled-1246.png`, `l-black-01060.png` to `l-black-01340.png`. Same at 390 x 844, y 1627: `t-03-y1627.jpg`.
  - 390 x 664, y 5540 to 6440: about 900 px of blurred window without a word. `m/win.png`. At 390 x 844 three stops in a row have no words: `t-14-y7025.jpg`, `t-15-y7430.jpg`, `t-16-y7835.jpg`.
- **What is wrong:** The black part looks like a page that failed to load. The window part comes straight after the sketch, when I was most interested.
- **Fixed:** No resting position shows an empty screen. The next heading is already in view as the light goes out, and dawn takes at most about half a screen of scrolling or carries a line of text.

### CU-06, Major: the captions that explain how it works are usually off screen
- **Where:** 390 x 664, y 8620 to 10400.
- **Evidence:** I measured where a step's heading and text are both fully visible under the pinned card: y 8626 to 8746, 9086 to 9206, 9526 to 9646 and 9966 to 10106. That is 120 to 140 px per step, with gaps of 280 to 320 px. (At 390 x 844: 180 to 220 px per step, gaps of about 340 px.) On my first normal scroll I stopped at y 8905, 9436, 9801 and 10383 and saw no complete caption at any of them: `s-20.png` to `s-23.png`. The lower 40% of the screen is empty at three of the four.
- **What is wrong:** I saw red-pen corrections without being told that a person at Faro makes them. That is the main reason to trust the method, and it is easy to miss.
- **Fixed:** Each caption stays with its card for as long as that card is shown, so any resting position shows both.

## Minors

- **CU-07, Minor.** y 4250 to 4800, `s-10.png`, `d-flash-typed.png`. "Sailors know a lighthouse by its flash" does not say what I get for typing my name, and the flash code is never explained. **Fixed:** one line up front saying that my name gives me my own light and a sketch of my homepage.
- **CU-08, Minor.** y 7300, `h-two-orders.png`, `h-marked.png`. I placed order 13, then order 14. Order 13 disappeared before I had marked it ready and did not come back. That is awkward for a tool that "keeps track of your orders". **Fixed:** open orders stay visible, or a line says "1 more open order".
- **CU-09, Minor.** y 5546, `r-Building.png`. My bike repair shop picked "Building or repairs" and was offered "A leak, The roof, A wall, The wiring". **Fixed:** wording that suits any repair business, or a trade name that is clearly about buildings.
- **CU-10, Minor.** y 5546, `m/z.png`. In the same sketch the tail of the "p" in "Repairs" is cut off by the spirit level, and in "Van den Berghe Installatietechniek" the "g" runs into the line below. **Fixed:** the visitor's own name is never cut or touching.
- **CU-11, Minor.** y 7420, `h-sold.png`. "Fetch a new wheel" is 18 px high with 12 px text, which is hard to hit with a thumb. **Fixed:** a touch area of about 44 px.
- **CU-12, Minor.** Every form field, `m/focus.png`, `e-send-missing.png`. The box around the active field cuts through its label. **Fixed:** the box clears the label.
- **CU-13, Minor.** y 4784, `d-flash-trade.png`. A 25-character name does not fit the large field and shows as "Pedal & Pump Bike Repa". **Fixed:** the lettering shrinks for longer names.
- **CU-14, Minor.** y 6900 to 7300, `s-17.png`. "One side is what a customer sees. The other is what the owner sees." On a phone they are stacked, and neither part is labelled. **Fixed:** label them "Your customer sees" and "You see".
- **CU-15, Minor.** y 0, `a-load-300.png`. "Start your intake" does not tell me what I am starting or how long it takes. **Fixed:** plainer wording, such as "Tell us about your business", or a short line with the number of questions.
- **CU-16, Minor.** y 4788, `s-11.png`. "Stop the light" wraps to its own line and sits about 7 px to the right of the text above. **Fixed:** aligned with the text.

## Count

2 blockers, 4 majors, 10 minors. "I don't know what they sell" does not apply: it is clear on the first screen.

VERDICT: FAIL
