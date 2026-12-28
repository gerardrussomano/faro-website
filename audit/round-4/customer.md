# Customer visit: a small-business owner on a phone

Judged from the running page only, at 390 x 664 and 390 x 844, with touch swipes. I played "Marta's Bike Repair". No project file was read and no email was sent. Screenshot paths are relative to `/tmp/claude-0/s/385578251129/scratchpad/r4/cu/`.

**Earlier findings:** I was given none, so none are marked fixed or not fixed.

**What they sell, in one sentence:** Faro makes websites for small businesses, and simple tools that keep track of their orders and stock.

**Would I start the intake?** Yes. The sketch with my own name on it got me there, and the form was short. **Would I press send?** Not yet. I don't know what it costs, whether I see the site before it goes live, or who I am writing to.

## Screen by screen

| Where | What I understood | What I felt |
|---|---|---|
| Top, y 0 (`a/load-300.png`) | Websites for small businesses, plus order and stock tools. Clear within seconds. | Beautiful picture, plain words, one button. "Intake form" sounds a bit like a clinic, but I got it. |
| Lens, y 405 to 956 (`b/s01-405.png`, `b/s02-956.png`) | A lighthouse lamp. | Handsome. It tells me nothing new, but it is one swipe. |
| Old cheese shop, y 1500 to 2057 (`b/s03-1500.png`, `b/s04-2057.png`) | A made-up shop with a bad old website. | I smiled. I know sites like this. On the taller phone there was a mostly black screen first. |
| Light crosses it, y 2568 to 3093 (`b/s05-2568.png`, `b/s06-3093.png`) | The same shop with a good website. | The best argument on the page. I would want that one. |
| Lighthouse flash, y 4018 to 4828 (`b/s08-4018.png`, `b/s09-4423.png`) | Type my name and get a sketch. | The flash itself is a toy, and the page says so. I did not see at once where to type. |
| My sketch, y 5216 (`c/08-sketch-b-5216.png`, `d/sheet0.jpg`, `d/sheet1.jpg`) | This is roughly what I could get. | The strongest moment. All seven trades look different and good, and long names fit. |
| Sea at dawn, y 5233 to 5638 (`b/s11-5233.png`) | A pause. | Pretty, no information. I kept swiping. |
| Order cheese, y 6043 to 6448 (`e/sheet1.jpg`, `e/sheet2.jpg`) | A customer orders and the owner sees order, takings and stock change. | Convincing. The sums are right (171.90 + 22.30 + 15.80 = 210.00), and cheese sells out and comes back. |
| ERP text, y 6994 (`b/s15-6994.png`) | What an ERP is, in normal words. | Useful. Nobody had explained it to me like that. |
| How it works, y 7399 to 9083 (`g/sheet0.jpg`, `g/sheet1.jpg`) | I answer, a draft is made, they correct it, it goes live. | The red pen is honest and funny. Then I noticed that I am not in the last two steps. |
| Form, y 10239 to 11283 (`f/sheet0.jpg` to `f/sheet2.jpg`) | A few questions, then an email I send myself. | Name and trade were already filled in from the sketch. Errors are clear. The Gmail address made me stop. |

"I don't know what they sell" did not happen on any screen.

## Findings

### CU-41, Major: nothing about money or commitment
- **Where:** whole page; felt most at the form, 390 x 664, y 11049 and y 11283.
- **Evidence:** `b/s23-11049.png`, `b/s24-11283.png`. In the page text, "cost", "free", "pay", "month" and "reply" do not occur; "price" occurs only in the cheese shop.
- **What is wrong:** I am asked to send my business details without knowing whether that is an order, a free first step or a request for a quote. This is the first thing I would ask.
- **Fixed:** one true line by the form saying what sending commits me to and when I hear the price. A price or "from" price is better still, if there is one. Do not invent either.

### CU-42, Major: my site seems to go live without me seeing it
- **Where:** 390 x 664, y 7962 to 9083; the same at 390 x 844, y 9909 to 11336.
- **Evidence:** `g/sheet0.jpg`, `g/sheet1.jpg`, `h/sheet4.jpg`. The steps are "You answer. A first draft. We check. It goes live.", ending with "Your site goes online after that check, and not before."
- **What is wrong:** "that check" is done by "Someone at Faro". Nowhere does it say I see the site, can change it or say yes. It is my name on it, so the section meant to reassure me does the opposite.
- **Fixed:** the steps say when the owner sees the site and that it goes online after the owner agrees, if that is how Faro works.

### CU-43, Major: I can't tell who is behind Faro
- **Where:** 390 x 664, y 11049, y 11283 and after the button at y 12165.
- **Evidence:** `b/s23-11049.png`, `b/s24-11283.png`, `f/a-copied.png`. The only contact is `studexconsulting@gmail.com`, "the address Faro uses". The page has no person, company name, place, phone number or word on what happens to my details. It ends on "Faro is Spanish for lighthouse."
- **What is wrong:** a company that sells a professional online presence asks me to write to a free mail address in another name, and does not say who that is. I would look up "Studex" before sending. I rate it major, not blocker, because the page shows the address openly before I tap; it made me pause, not leave.
- **Fixed:** say near the form or in the footer who runs Faro, how that name relates to Studex and where they are, and what happens to my answers. An address on Faro's own domain would help most.

### CU-44, Minor: no word on what happens after I send
- **Where:** 390 x 664, y 12165.
- **Evidence:** `f/a-copied.png`. The last message is "They only reach us when you press send there."
- **What is wrong:** I don't know who answers, how, or roughly when.
- **Fixed:** one true sentence about the next step.

### CU-45, Minor: the name field does not look like a field
- **Where:** 390 x 664, y 4423; 390 x 844, y 4742 to 5167.
- **Evidence:** `b/s09-4423.png`, `h/sheet2.jpg`.
- **What is wrong:** "Your business" is large grey text with no box, line, label or cursor, right above the flash chart. I read it as a heading. After a tap it gets a clear frame (`c/03-focused-4341.png`), and the error message helps.
- **Fixed:** visible as an input before the tap, for example with a line and label like the fields in the form.

### CU-46, Minor: a normal swipe skips the "first draft" step
- **Where:** 390 x 664, y 7962 to y 8525.
- **Evidence:** `b/s17-7962.png`, then `b/s18-8525.png`: one 420 px thumb swipe moved the page 563 px, from "You answer." straight to "We check.". The red notes were complete only at y 8822 (`g/07-8822.png`).
- **What is wrong:** I saw text being crossed out that I had never seen uncorrected, so the joke and the point were half lost. On the 844 screen every step showed.
- **Fixed:** one ordinary swipe on the short screen lands on each step in turn.

### CU-47, Minor: an almost empty black screen before the cheese shop
- **Where:** 390 x 844, y 1386.
- **Evidence:** `h/03-1386.png`: 548 px of unbroken near-black, about 65% of the screen, above the headline.
- **What is wrong:** straight after the bright lens it looks as if something did not load.
- **Fixed:** the lens or the headline is still in view at every stop here.

### CU-48, Minor: things in my sketch look tappable but do nothing
- **Where:** 390 x 664, y 5216.
- **Evidence:** I tapped "The roof" (underlined) and "Ask for a quote" (a button). The page did not move and nothing changed: `e/0-tap-The_roof.png`, `e/0-tap-Ask_for_a_quote.png`.
- **What is wrong:** the cheese shop does react, so I expected my own site to react too.
- **Fixed:** a small reaction, or a hint on tap that this is only a sketch.

### CU-49, Minor: the owner's screen gets cramped once orders come in
- **Where:** 390 x 664, y 6415 and y 7055 to 7300, after two orders.
- **Evidence:** `k/2-two-orders.png`, `e/11-fetched.png`. Two black "Mark as ready" buttons, 44.5 px high, stand 1 px apart and against the top rule. "Fetch more" is drawn 18 px high, squeezed between two stock rows.
- **What is wrong:** they read as one black slab, in the one place that should look calm and in control.
- **Fixed:** visible space between the buttons and a "Fetch more" that looks like the other buttons.

### CU-50, Minor: help for "nothing opened" is below the screen
- **Where:** 390 x 664, y 11809, right after tapping "Put my answers in an email".
- **Evidence:** `f/8-sent-b.png` shows only "Your answers should now be in an open email."; the "Nothing opened?" text and copy button appear after another swipe (`f/9-end-0.png`).
- **What is wrong:** without a mail app I am told something that did not happen, and the way out is hidden. The copy button itself works.
- **Fixed:** the fallback is in view directly after the tap.

## Checked and fine
- The form refuses an empty description, a missing email and "marta@bikes", each with a clear message.
- All nine answers arrive complete in the prepared email and in the copied text.
- Every "Start the intake form" button I tapped lands on the form.
- No page errors and no sideways scrolling.

## Counts
Blockers 0, majors 3, minors 7.

VERDICT: FAIL
