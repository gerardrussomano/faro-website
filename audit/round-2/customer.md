# Customer visit, on a phone

Phone: iPhone 13 settings, touch, 390 x 664. Hero, sketch and carry-over repeated at 390 x 745, plus a quick look sideways at 750 x 342.
I am a small-business owner. My invented business is Zadel & Ketting, a bicycle repair shop. No email was sent.
All screenshot paths below start with /tmp/claude-0/s/385578251129/scratchpad/r2/cu/

Earlier findings: none were given to me, so I could not mark any as fixed or not fixed.

## In short

- What they sell: websites for small businesses, and simple tools that keep track of orders and stock. I knew this on the first screen, without scrolling.
- Would I start the intake? Yes, I would start it. I would not press send. At the last step my answers go to studexconsulting@gmail.com, a name the site never mentioned, and I still do not know who these people are or what it costs.

## Screen by screen

1. Opening (y 0, b/00.png). Clear and handsome. "Faro makes websites for small businesses, and tools that track their orders and stock." Nothing to puzzle over. The button is on screen.
2. The lamp (y 287 to 1000, b/01 to b/03.png). Beautiful, and I took it as the lighthouse. Then the page goes completely black (b/04.png) and for a moment I thought it had stopped loading.
3. The old cheese site and the new one (y 1434 to 3440, b/06 to b/12.png). The best argument on the page. I know that old website; mine looks like it. The light wipes it away and I see the same shop, readable. I understood it without help. "We made up a cheese shop" is honest, but it also told me they are not showing a real customer.
4. "Sailors know a lighthouse by its flash" (y 4012 to 5152, b/14 to b/18.png). Slightly lost. I typed my name and got "two long flashes, two short". Nice, but I do not know what I would do with it.
5. The sketch of my homepage (e/0 to e/6.png). This impressed me most. My own name on a shopping bag, or on a builder's yellow page with a spirit level. The seven trades look like seven different businesses. "Something else" is the poor relation.
6. A window with a sunrise (y 5300 to 5750, b/19 and b/20.png). About one screen without a word. Pretty, and I scrolled past it.
7. Behind the counter (y 6294 to 6864, f/00 to f/11.png). I ordered cheese and saw it arrive at the owner's side, with takings and stock changing. The sums are right: 171.90 + 15.30 = 187.20. I sold out the blue, saw "Sold out today", and fetched more. This explained "ERP" better than any salesman has.
8. "Nothing goes live unchecked" (y 7438 to 9733, b/26 to b/34.png). The red pen crossing out "curated" and "artisan" made me smile and trust them. Then I noticed that nobody asks me whether I like the result.
9. The form (y 10306 to 11801, b/36 to b/42.png, g/). Short and in plain words. My name and trade were already filled in when I came from the sketch. The error messages are helpful. Then came the email surprise.
10. The end (b/42.png). I looked for who they are. I got "Faro is Spanish for lighthouse."

## Findings

### CU-17, Blocker: my answers go to a stranger's Gmail address
- Where: 390 x 664, y 11930, after "Put my answers in an email".
- Evidence: g/14-after-send3000.png. The email that opens is addressed to studexconsulting@gmail.com (captured from the page's own mail link by g.mjs).
- What is wrong: the site calls itself Faro from top to bottom. The name Studex first appears after I have filled in the form, and it is a free Gmail address. A firm that sells websites has no address on its own domain. I would think the form had been hijacked, or that this is a hobby. This is where I stop.
- Fixed: the email goes to an address at Faro's own domain. If Studex is the company behind Faro, the page says so in plain words before the form.

### CU-18, Major: nobody stands behind Faro
- Where: 390 x 664, the whole page; most noticeable at the bottom, y 11801.
- Evidence: b/42.png. The full page text contains no person, company name, town, phone number or registration number. The only email address is hidden until after the form is submitted.
- What is wrong: "Someone at Faro" checks my site, but who? The one customer shown is invented, and says so. I am asked for my details by people who do not give theirs.
- Fixed: a short block near the form or at the bottom with who runs Faro, where they are, the company details and a way to reach them without the form.

### CU-19, Major: no word about cost, time or what I commit to
- Where: 390 x 664, the whole page; missed most at y 10593 to 11801 and after sending, y 11930.
- Evidence: b/37 to b/42.png and g/14-after-send3000.png. The only prices on the page are for cheese. Nothing says when I hear back, how long a site takes, or whether sending the form binds me to anything.
- What is wrong: it is my first question. Without even "we send you a price first, you decide then", I assume it is expensive or that I am signing up for something.
- Fixed: one or two true sentences beside the form: what happens after I send, when I hear back, when I see a price, and that the form commits me to nothing (if that is so).

### CU-20, Major: my site goes live without me seeing it
- Where: 390 x 664, y 8011 to 9550.
- Evidence: b/28.png, b/30.png, b/32.png, b/33.png. The four steps are "You answer. We draft. We check. It goes live."
- What is wrong: the only check is Faro's own. "Your site goes online after that check, and not before." There is no moment where I look at it, ask for a change or say yes. The section that should reassure me left me asking whether they would publish my shop without asking.
- Fixed: the steps say when the owner sees the draft, how to ask for changes, and that it goes online after the owner agrees. If that is not how it works, that is a bigger problem than the text.

### CU-21, Major: the form cannot send itself
- Where: 390 x 664, y 11739 to 11930.
- Evidence: b/41.png ("Your email program opens with your answers filled in. You press send there.") and g/14-after-send3000.png ("Your answers should now be in an open email.").
- What is wrong: a firm that offers me online ordering makes me send its own form through my mail app. I learn this under the last button, after up to nine questions. Afterwards the page can only say "should", so I never know whether they received it. The copy button is a decent rescue and it works, but it is a rescue.
- Fixed: the button sends the answers and the page confirms they have arrived. If email has to stay, say so at the top of the form.

### CU-22, Minor: the page goes fully black
- Where: 390 x 664, about y 1040 to 1140; mostly empty until about y 1400.
- Evidence: b/04.png and h/a01080.png. Below the header the brightest pixel is 14 out of 255. An ordinary thumb stop landed on it.
- What is wrong: it looks like the page failed to load.
- Fixed: the next heading is already visible before the lamp has gone.

### CU-23, Minor: "It goes live." slides under the cheese picture
- Where: 390 x 664, y 9650 to 9850.
- Evidence: h/c09650.png (only the tail of the "g" sticks out below the green card), h/c09750.png (the lower half of the screen is empty).
- What is wrong: the last step's heading is cut off, then the card stays with nothing under it.
- Fixed: card and text leave together.

### CU-24, Minor: the header link crosses the bright lens rings
- Where: 390 x 664, y 720 to 960.
- Evidence: b/nav03.png (enlarged), h/a00840.png.
- What is wrong: "Start" in "Start the intake form" has glowing lines running through it. It can be read, but not comfortably.
- Fixed: the same dark strip behind the header that it has further down.

### CU-25, Minor: the euro sign runs into the 7
- Where: 390 x 664, y 6650, and wherever the green shop shows prices.
- Evidence: h/price.png, "€7.40" and "€7.90".
- What is wrong: sign and figure touch, so it looks like a stray apostrophe. The other prices are fine.
- Fixed: a hair of space between them.

### CU-26, Minor: the header's shadow falls on my name in the sketch
- Where: 390 x 664, y 5408, where the page stops after "Sketch my homepage".
- Evidence: e/6.png (tops of the "d" and "l" in "Zadel" are dimmed), e/4.png (bag handles).
- What is wrong: at the best moment on the page, the top of my own name is in shade.
- Fixed: the page stops a little higher, so the whole sketch is clear of the header.
- Note: two taps with no pause between them (trade, then button) make the page stop 24 px lower (y 5432) and cut the name off (e/firstsheet.png, also e/0.png). With a pause of 150 ms or more this did not happen, so I do not count it as something a thumb meets.

### CU-27, Minor: "Something else" gets a thin sketch
- Where: 390 x 664, y 5408.
- Evidence: e/6.png beside e/0 to e/5.png.
- What is wrong: the others get bread, a plate, a price list or a calendar. I get my name, an empty green field and three small instructions such as "What you do, in one sentence." Someone whose trade is not listed sees the weakest work.
- Fixed: one idea of its own, as the others have.

### CU-28, Minor: with two orders open, the owner sees one
- Where: 390 x 664, y 6602.
- Evidence: f/08-placed-b.png says "14 orders, 2 being cut" but lists only order 14. Order 13 comes back once 14 is marked ready (f/10-ready.png).
- What is wrong: in a tool meant to keep track of orders, an open order disappears from view.
- Fixed: show both open orders, or a line such as "1 more being cut".

### CU-29, Minor: a reload empties the form
- Where: 390 x 745, the form.
- Evidence: i.mjs. Name, trade, description and email were filled in; after a reload all were empty (i/04-reload.png).
- What is wrong: the form sends me to another app and back. If the phone reloads the page in between, my answers and the copy button are gone. The loss on reload is measured; a phone reloading by itself is my assumption.
- Fixed: the answers are still there after a reload.

### CU-30, Minor: I do not know what the flash is for
- Where: 390 x 664, y 4150 to 4742.
- Evidence: c/02-name-typed.png, "Two long flashes, two short, then three seconds of dark."
- What is wrong: it is charming, but nothing says whether I get it, use it or should just enjoy it. It also stands between me and the sketch, which is the good part.
- Fixed: half a sentence on why my business has a flash, or the sketch first.

## Count

Blockers 1, majors 4, minors 9.

VERDICT: FAIL
