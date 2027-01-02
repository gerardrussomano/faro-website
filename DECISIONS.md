# Decisions

**1. References.** mi.com and awwwards.com refused the browser and were skipped, as the brief allows. FWA winners were studied through their case pages because the sites themselves are on hosts this environment blocks. Details in `REFERENCES.md`.

**2. The glass is ray traced through the real prism profile.** three.js has a transmission material, but it bends the picture behind an object once. A lighthouse lens is prisms seen through prisms. The shader follows each ray through the ring it enters, across the lens past the lamp, and out through the far rings, for six wavelengths. The profile is solved so that light from the lamp leaves every ring level (checked: within 0.16° for all 26). This is why the lens flashes when a panel faces you: nobody animated it, the glass does it.

**3. The headline sits on the sea.** The first composition had it crossing the bright horizon at under 3:1 contrast. The camera was tilted so the horizon passes above the text.

**4. Daylight shows the whole lens, small.** Close-up spectral rings on white would look like Apple's current AirPods page. See `REFERENCES.md`.

**5. Extra typefaces inside the example shop and the sketches.** The brief limits the page to two families and also asks for sketches that differ in type. Read together: Faro's own voice uses two cuts of one family, and pretend client sites use their own, loaded only when needed.

**6. TypeScript 6, not 7.** `@astrojs/check` does not support 7 yet.

**7. Everyone gets a still first.** The first picture is a photograph of the live scene, taken from the exact pose the live lens starts in, so the change cannot be seen and the headline never waits for 3D. The live lens is skipped for reduced motion, data saving, no WebGL, very little memory, and machines that would draw it on the processor. Those visitors keep the same story told with two stills.

**8. The camera walks away while the lens keeps its size.** Close to a real lighthouse lens only a coin of light shows. From far away the whole panel fills. So as you scroll the camera backs off, and a small light becomes a large one because you are further away. That is what Faro sells, and it is true optics.

**9. Replaced by 13.** The name first stepped aside while the headline scrolled past it.

**10. The first photograph leaves with the words.** Without the live lens, the opening picture scrolls away together with the headline, so the text never changes ground, and the lit lens is found underneath it. With the live lens on an upright screen the words cross the glass, so only the glass's glare is held back behind them; the glass itself stays in view.

**11. The light leaves as slowly as it arrives,** because the panel that swings in and the panel that swings out follow the same curve.

**12. The lamp is a paraffin mantle, not a bulb.** A gauze sock glows brightest low down and turns amber at the top, which gives every ring its own gradient. The ring faces are ground slightly rounder than ideal for the same reason.

**13. The opening carries its own name.** The name, headline and button share one flow, so on a very short window the first screen grows a little taller and nothing overlaps. The fixed name and intake link appear once those have left the screen.

**14. The live lens draws more points than the screen has where it can,** 1.6 times on an ordinary monitor, because the ring edges look stair-stepped at 1. The total is capped, so a very large monitor gets fewer (1.28 at 1920 x 1080, 0.96 at 2560 x 1440). The lens shrinks the picture itself, because a browser does it too roughly and leaves stray dots.

**15. One heavy lens, and nothing saved up.** A hand, an arrow key and the scroll all push the same model (`src/lens/turn.ts`). The glass follows a hand exactly at first, then grows heavier, and past that the hand slips over it. What slipped is gone. An earlier version stored it and paid it out later, so the lens moved after people had let go. Tested without a browser: `node --test scripts/turn.test.mjs`.

**16. The visitor can turn the lens until the headline has left.** After that the scroll has it, and the grab cursor and focus stop disappear with it. Scrolling on carries the lens the way it was last flicked and never turns it back.

**17. How heavy the lens is follows from flashing light.** One panel swinging past is up to three flashes, and more than three in a second can harm people who cannot stand flashing light (WCAG 2.3.1). So every degree the lens turns, by hand, key or scroll, fills a budget, and a visitor can only turn it as far as there is room: at most 26 degrees in any second, 40 on phones and tablets held upright, where fewer areas flash, and 19 on windows beyond full HD, where more do. The scroll counts too, but it can never use up the hand's room: after any scroll the lens still answers at once, only heavier. `scripts/flashes.mjs` maps the brightness of every area of 148 x 148 px at every scroll and angle. `scripts/gestures.mjs` plays some two thousand gestures over those maps, hand and scroll together. Known and left as it is: racing down the whole scene and up again within about a second can pass three, because the page follows the visitor's own scrolling and stops when they stop. Dragging hard during or just after a fast scroll can also reach four, rarely and in one to three small areas: 2 of 1500 random gestures on a tablet, 1 of 180 grabs after scrolling back up at 1440x900, and on windows beyond full HD 2 of those 180 and 2 of 400 swipes that end in crossing the whole scene.

**18. On a short, wide window night falls sooner,** because the words cross the bright strip above the horizon sooner there.

**19. A steady 30 frames a second is not a slow machine.** Phones that save power and some browsers hold every page at that pace. The live lens stays. It goes only when it stays slower than that after drawing less, and never while someone is turning it. If they had turned it, its last picture takes the photograph's place, so nothing jumps.

**20. The example is a cheese shop, and the page says so twice.** Brine & Wendel does not exist. The heading above it says "a cheese shop we made up", and "Example business." stays in view under it for as long as it is on screen. Its facts live in one file (`src/content/example.ts`), so the old site, the new site and scene 4 can never disagree.

**21. The scroll turns the beam and nothing else moves.** One angle decides what is dark, what is lit and what has been rebuilt, so scrolling back undoes it exactly. The lamp stands outside the page, which makes the edge a turning wedge and never a straight wipe. The light burns out paper and leaves ink dark, as real light does, so text stays readable inside the beam.

**22. On upright screens the beam comes down instead of across,** and the old site is shown as phones really show such sites: the whole desktop page shrunk to fit.

**23. The old site is a picture of a kind of site.** It is real HTML, but it cannot be clicked and is hidden from screen readers, which get one sentence about it instead. It is dated, not a joke: the shop's facts on it are correct, and a visitor with a site like it should feel recognised, not laughed at.

**24. With reduced motion, or without JavaScript, the beam stands still** at the point where most of the new site shows and enough of the old one is left to compare.

**25. The six cheeses are made the way the lens was:** from formulas, rendered once in Blender (`scripts/render/cheese.py`). The old site's photos are the same models under a hard flash, on a checked cloth. Same cheese, different light.

**26. The line under your name is your rhythm.** The first plan had a name field and, apart from it, a diagram. Now the field's own underline is the flash, one round of it drawn to scale, the way lighthouse lists draw them. The name picks one of 65 patterns that can be said in one breath. The page says "yours", never "only yours", because two names can share one.

**27. "Sailors know a lighthouse by its flash", not "No two lighthouses flash alike".** The second is not true: patterns repeat around the world, only neighbours must differ.

**28. In scene 3 the lens is three photographs, not a second live scene.** Off, just struck and burning, fading into each other as a cooling lamp does. It costs a phone nothing, and it looks the same for everyone. Flashes start at least 1.4 seconds apart, and the visitor can stop the light, because anything that keeps moving must have an off switch (WCAG 2.2.2).

**29. Each sketch is built on one thing from its trade.** A row of loaves, a plate that is a clock with the dinner hours where they stand on a clock, a curtain of hair cut dead straight, a name standing on a spirit level, a paper bag with the name on it, an appointment book. "Something else" is the name alone, as large as it goes. No picture is stock: the bread, plate and level are modelled and rendered here (`scripts/render/props.py`), the hair is drawn in the browser and falls differently for every name.

**30. What we do not know stays blank in a sketch:** "Your price", "Your street, your town". It never makes up a price or an address for someone's own business. The hours on the plate and in the appointment book are there to show what the page does.

**31. A sketch is a picture, not a working page.** Nothing in it can be clicked, screen readers hear one sentence about it, and the line below says it is a sketch and that the real site starts with the intake. A second trade is swept over the first by the same beam.

**32. The header keeps the night behind it while a website slides under it,** so its light letters never land on a light page.

**33. Dawn is seen from the lamp room.** Between scenes 3 and 4 the camera turns its back to the lens and looks out through the lantern windows. No words are read while the light changes. The visitor's own flash is a small light far away on the water, paling as day comes. (The pictures were remade in round 2, see 63.)

**34. The counter is one object with two sides,** not two panels. A till with its own tests (`scripts/till.test.mjs`) decides everything and the page only draws it, so stock, orders and money always agree. You cannot order more than there is, and an empty shelf shows on both sides.

**35. The order crosses the counter as a slip of paper.** The owner's side changes when the slip lands, so the visitor sees what caused it. That is the whole explanation of an ERP, and the word itself comes only after they have used one.

**36. By day the header stands on the page's own ground** and steps aside while the edge between night and day passes under it.

**37. The process is shown on one sheet of paper.** An example shop's three answers, a first draft, a pen, and the finished site, all in the same place, in order. The step names are: you answer, a first draft, we check, it goes live. (It said "we draft" until round 2; the page does not say how the draft is made, see 57.) The pen moves with the scroll and goes back with it.

**38. The first draft is bad on purpose.** It says "curated selection" and "lovingly", and it gets the opening days wrong. That shows why a check is worth something better than any promise would. The corrected line is the headline the visitor already saw on the shop's site in scene 2. The empty words stand on the page only to be struck out.

**39. The page does not mention AI, because the client asked for that** (28 December 2026). The headline of scene 5 was "The AI never has the last word" and is now "Nothing goes live unchecked." The page does not claim the opposite either: it nowhere says that a site is written by hand or without AI, because that would be untrue.

**40. The form is the intake, so it asks what scene 5 says it asks:** what you do, when you are open and what a visitor should do next. Only three fields must be filled in: name, what you do, email. The visitor's name and trade from scene 3 are already there, until they change them.

**41. The form tells the truth about sending.** No endpoint: it says so before and after you press the button. An error from the server: "did not arrive". No reply: "we cannot tell". Success only when the server says so. What was typed always stays. A wrong address in the settings stops the build.

**42. In the morning the lamp goes out once,** two seconds long, after the picture is in view. The lens is the same model, photographed in daylight, and the blurred window bars were left out behind it because one stood exactly behind the glass.

**43. The header takes the same slice of sky as the picture behind it,** so the form can slide under it without a bar being visible.

**44. Until there is an endpoint, the intake is an email.** The button opens the visitor's own email program with the answers filled in, addressed to `facts.intakeEmail`. A page cannot know whether that program opened or whether anyone pressed send, so it says exactly that, shows the address and offers to copy the answers. A form service would also work, but it needs an account and hands the answers to another company, so that is the client's choice. As soon as `PUBLIC_INTAKE_ENDPOINT` is set, the form posts there and the address is no longer on the page.

**45. The form asks a tool buyer about a tool.** "What do you need?" comes near the top, and the questions after it follow the answer: opening hours and next step for a website, what to keep track of for a tool.

**46. On a phone the caption of a step stands still with its card.** The captions used to scroll past underneath, so most resting places showed a card without its explanation. Now every step has the same stretch of scroll and swaps card and caption together.

**47. The header has dark ground in the night scenes, and sky above the lens on a phone,** with a short fade. Without it, headlines ran through the name and the link.

**48. The night before scene 2 and the dawn before scene 4 are shorter.** Both held an empty screen for longer than their one idea needs.

**49. Rejected in round 1, with the line of the brief.** The customer asks for a price, a delivery time and who is behind Faro (CU-02, CU-03). The brief: "A blank means unknown: leave that element off the page and list it in `QUESTIONS.md`." They are the first questions there.

**50. The daylight lens stands on its iron column.** In scene 6 it hung in front of the sea with nothing under it. The column is part of the same render, painted dark green, and on a phone it runs down behind the form.

**51. A lens that a visitor has turned stays where they leave it.** It used to drift on, so nobody could stop it. Now one touch is the off switch.

**52. A link across the page does not scroll there.** The way from the opening to the form is some sixteen screens of light and dark, and going past them in a second means a burst of flashes. The screen goes to the light of the place you are going to, and the place appears in it. With reduced motion it changes at once.

**53. A phone on its side has its own layout for the counter and the sheet,** which are taller than that window. The counter scrolls instead of shrinking, and in windows under 300 px high the header steps aside there. The same layouts serve a page zoomed in to 200%; at 400% everything is one column and the lens leaves.

**54. On a phone the pen gets the longest stretch of scroll.** The check by a person is what scene 5 is about, and it was over in one swipe.

**55. Without its script the page falls back to the still version.** Nothing waits for a script that never comes, and what depends on it says so. If it comes late, what was typed and pressed in the meantime still counts.

**56. The footer is outside the form's section,** where screen readers look for it, but stands on the same morning sky.

**57. The page says what happens to the answers, not who or what writes the draft.** The client asked for every mention of AI to go. So step 2 is "A first draft." and no sentence claims that a person writes it. The check by a person stays, because that is true and it is the point.

**58. The form says before the first question that it ends in an email.** Learning that only at the last button felt like a trap in round 2. The button's own hint names the address and says that Faro uses it. With an endpoint set, both sentences are gone.

**59. Answers survive a reload.** Some phones throw a page away while the email program is open. What was typed stays in that tab only (`sessionStorage`) and is removed after sending.

**60. A business that fits no trade gets its own flash as its mark.** The sketch for "Something else" was the name and an empty sheet. Now the stripes are one round of the flash the visitor has just seen, to scale: broad for a long flash, narrow for a short one. It ties the second half of the scene to the first.

**61. The name scene now says why a flash.** Two test customers in a row did not see what a lighthouse signal has to do with them. The line under the heading makes the comparison in full: a lighthouse is recognised by its flash, your website should be as easy to recognise.

**62. On a phone the header waits until the lamp is out.** The lens fills the width there, and the link stood on its bright rings. Before that moment the opening's own button is the way in.

**63. The sea at dawn is a real one now.** It was a flat gradient with a dot on it. The art director named it the weakest screen of round 2, and the visitor's light could hardly be seen. The sea is now a wave model rendered in Blender (`scripts/render/sea.py`) in three hours of the day, plus a fourth picture that holds only the reflection of the far light, so that it can flash on its own. The window comes into view while it is still dark, and the light is the brightest thing in it.

**64. Standing still on an upright screen, scene 2 shows both sites.** With reduced motion or without scripts nothing passes over the old site, so half of each was shown and the words did not match the picture. Now the old site stands above and the new one follows, whole.

**65. A new window size keeps the visitor's place.** Every scene has another height then, and turning a phone threw people into another scene. The page remembers the scene and how far into it they were (`src/scenes/place.ts`).

**66. Racing brings a plain colour over the window.** The page goes between dark and light, and someone who raced through it could see five or six flashes in a second. It was found again in every round. Slowing the light down would make the page lag behind the hand. The first cover (round 2) closed above a certain speed. In round 3 two auditors found that it hid the page from people who only skim, and that it closed in the wrong colour first, which was a flash of its own. So it no longer looks at speed alone. It counts the real changes between light and dark at eight places in the window, and how often the visitor turns round (`src/scenes/rush.ts`, `src/scenes/pace.ts`). It closes only when more than three flashes are coming, in the colour of the part they are in, and opens as soon as they slow down. One or two hard flicks never close it. Measured in the picture itself with the exact area of WCAG 2.3.1, twelve gestures on desktop and phone: never more than three flashes in a second.

**67. The lamp cools.** Stopping the light, or its last flash, cut it off in one frame. A filament does not do that. It takes 0.4 seconds.

**68. The link to the form goes when you are at the form.** Pressing it there darkened the page and brought you back to where you were.

**69. Rejected in round 2.** The test customer asks for things only the client can give. The line that decides is quoted with each:
- The answers go to a Gmail address under another name (CU-17). The client wrote: "studexconsulting@gmail.com for now". The page does say it is Faro's.
- Nobody stands behind Faro (CU-18), and no price, time or commitment (CU-19). The brief: "A blank means unknown: leave that element off the page and list it in `QUESTIONS.md`."
- The owner does not see the site before it goes live (CU-20). The brief: "the client answers an intake, AI drafts the site, a person reviews it, it launches". A moment of approval is not in it, and the page may not promise what Faro does not do. It is in `QUESTIONS.md`.
- The form cannot send itself (CU-21) was not rejected but softened: it needs an endpoint. The page says so before the first question.

**70. "Something else" got a real sketch: a brass counter bell.** This replaces decision 60. It was the name with broad stripes in the rhythm of its flash. The test customer, who picked it for a bicycle repair shop, found five unexplained bars and nothing to do. A bell on a counter fits any trade, and it asks for one thing: call. It is made like the other props, in Blender (`scripts/render/props.py bell`).

**71. The flash is "just for fun", and the page says so.** Two rounds in a row the customer did not know whether the flash came with the website. The line is written anew from the comparison itself: on a website, your name, your colours and your pictures do the job that the flash does for a lighthouse.

**72. The new shop's order button works.** It leads to the counter further down, where ordering can be tried. With the Tab key it is reached before the light has shown it, so the page then shows the new shop first.

**73. On a phone the next headline rises while the lamp still burns.** Night comes up over the lens without an edge, and there is no longer a black window between the two scenes. The stretch of sky above the lens in the morning is shorter too, and so is the dawn. The dawn itself stays without words: it is the one place where the visitor only looks.

**74. No lamp strikes while the page races.** The lamps on the page were flashes of their own on top of the scrolling. While someone races they cool down, and start their rhythm again a moment after the page is calm. The live lens warms up and cools like the lamps on the photographs do.

**75. The Home and End keys work like a link.** The browser rides through the whole page in a fifth of a second for them, past every scene. Now it is one change of light, as with the links on the page.

**76. The lens stands behind the finished site.** The join between scenes 5 and 6 was the weakest screen of round 3: a pale empty stretch just before the page asks for the intake. The sky of scene 6 now comes up behind the end of scene 5, so the cheese shop's site leaves the lens as if a cloth is pulled away, and the lamp goes out while you watch. On an upright screen the lens rises directly under the last words, and the lamp goes out as soon as the whole glass is in view.

**77. What the visitor typed in scene 3 comes back too.** After a reload the form had its answers again and scene 3 was empty. Picking another trade there then wiped the name in the form.

**78. A tap has no colour of the browser's own.** Phones lay a blue or grey block over a button for a moment. The buttons already answer in their own colour.

**79. Rejected in round 3, for the same reason as in round 2 (decision 69).** The test customer asks again who is behind Faro and why the answers go to a Gmail address under another name (CU-31), what it costs and when they hear back (CU-32), and where they approve their own site (CU-33). They are right to ask. But the brief says: "A blank means unknown: leave that element off the page and list it in `QUESTIONS.md`" and "Never invent clients, testimonials, logos, statistics, awards, team members, prices or guarantees." The client chose the address: "studexconsulting@gmail.com for now". The process in the brief is "the client answers an intake, AI drafts the site, a person reviews it, it launches", without a moment of approval. These are questions 1 to 5 in `QUESTIONS.md`. One sentence from the client for each would settle them.

**80. The cheese shop's headline rises over the burning lens on every shape.** Decision 73 did this on the phone only, and there was still almost a screen of black in it. Now the next words come up while the lamp still burns, also on a computer. The guard against flashing knows the new place.

**81. No step of the process is shorter than one swipe.** On a short phone one flick jumped over "We check.", the most important step. The steps were measured in screens; now none is shorter than on a phone of 844 points high.

**82. A tap in the sketch says that it is a sketch.** The test customer pressed the button in it and nothing happened. The line under the sketch now changes: nothing in it works yet, and the real site starts with the intake form.

**83. Only Faro has Faro's flash.** The rhythm comes from the name, and "De Vries" happened to get the same one. Any other name that lands on it now gets the pattern in reverse.

**84. The owner's side of the counter stays while the words explain it.** The words between scenes 4 and 5 were the weakest screen of round 4: two subjects under each other on a flat grey, with nothing to look at. "If someone has told you that you need an ERP" now stands next to the thing itself, the owner's side of the cheese shop, which stays in the window while the customer's side leaves. On a phone it stands directly under it.

**85. The questions are there before the answers.** "Nothing goes live unchecked." now has its own screen, next to the empty sheet with its three questions. The answers are written on it when the reader gets to "You answer.". So the sheet goes through the whole process, from empty to live.

**86. Rejected in round 4, for the same reason as in rounds 2 and 3 (decisions 69 and 79).** The test customer would start the intake now, and still asks what it costs and what they commit to (CU-41), where they approve their own site (CU-42), who is behind Faro (CU-43) and what happens after sending (CU-44). The brief says: "A blank means unknown: leave that element off the page and list it in `QUESTIONS.md`" and "Never invent clients, testimonials, logos, statistics, awards, team members, prices or guarantees." These are questions 1 to 5 in `QUESTIONS.md`.

**87. The bell is as large as the room between the name and the words.** Its size followed the width of the phone and the box of the name followed the height, so on many phones its knob stood on the visitor's own name. Now both follow the same box.

**88. With wider letters, the words come before the photographs.** Someone who sets more space between letters and lines (WCAG 1.4.12) lost names and prices in the two pictures of the shop's website, which have a fixed size. If the words no longer fit, the photographs leave. Nobody else sees a difference.

**89. The light is only held back in a race, and never the sky.** With the live lens, a dark layer lay over the whole window while the lamp warmed up. It was meant for racing, but it also came at a normal scroll, at the very moment the light should reach the visitor. The layer is gone. The live lamp burns whenever its lens faces the visitor, down and up alike. Only when someone races does the lamp itself wait, and a race lasts until 0.6 seconds after the last fast movement, so the lull between two flicks of a thumb does not light it.

**90. The guard against flashing measures instead of guesses.** It knew three kinds of light, and it looked once per frame. Now it has the lightness of each thing as measured in pictures of the page, counts a change the way the guideline does (a tenth of full light), and also counts what passed between two frames. It covers the window after the third flash, before there can be a fourth. The eight ordinary skims I test with are still never covered.

**91. After a reload you are back in the same scene.** The sketch does not survive a reload, so the page is shorter and the browser's own memory put people too low. The page remembers the scene and how far into it they were, as it already did when the window changes shape.

**92. The owner's answers fill the sheet, and shrink when the draft arrives.** The art director found the start of scene 5 the weakest screen in round 5: a short text beside a sheet that was two thirds blank. Now the answers are written on it in large letters. When the first draft comes they travel to the top of the sheet, small, so the visitor sees what the draft is made of. On a phone the sheet has no room for both, so there they make way.

**93. The sheet runs to the foot of the window.** In round 4 I hid the lens of the last scene behind a soft edge, and it looked see-through there. Now nothing can be seen under the sheet until it lifts, and from then on the lens is solid.

**94. The sky and sea behind the form are drawn, and only the lens is a photograph.** A compressed picture of something this smooth shows square patches, and a higher quality did not take them away. A gradient has none, and weighs nothing.

**95. Photographs give way step by step.** Decision 88 took the cheeses off the shop's site as soon as one line did not fit. That also happened to ordinary visitors with an almost square window. Now the photographs first get smaller, down to about half, and only then leave. With ordinary letters they never leave, at any of 670 window shapes. This replaces decision 88.

**96. The sketches are tested in shapes, not in devices.** The "Shop" sketch was cut off on a tablet whose browser bars were showing, because I had only looked at the whole screen. All seven sketches are now measured in 1,150 combinations of sketch and window: every word whole, no letter under 12 pixels, nothing on top of anything else. In one of them, a square window of 480 pixels, the name on the paper bag is smaller than that.

**97. Whoever turns their phone keeps their step.** In scene 5 the steps lie elsewhere on a phone than on a wide screen. So the page now remembers the step and how far into it the visitor was, not the distance.

**98. Rejected in round 5, for the same reason as in rounds 2 to 4 (decisions 69, 79 and 86).** The test customer would fill in the form now, and still asks what it costs and what they commit to (CU-51), who is behind Faro (CU-52), where they approve their own site (CU-53) and why the form does not send itself (CU-55). The brief says: "A blank means unknown: leave that element off the page and list it in `QUESTIONS.md`" and "Never invent clients, testimonials, logos, statistics, awards, team members, prices or guarantees." These are questions 1 to 5 in `QUESTIONS.md`.

**99. Whoever races through the page sees it dimmer, not covered.** Three rounds long I tried to count flashes and cover the window just in time. That came too late with quick keys, and it blanked the page for people who were only skimming. So I started again. The faster the page goes by, the lower its light, down to a fifth. The page stays visible and small changes disappear before they add up. Reading, one swipe and one Page Down change nothing. Only someone who shakes the page up and down gets a plain cover until they stop. How much is needed was measured: the lightness of eleven windows at every scroll position, and some 7,250 simulated rides over it. 63 of them (0.9%) still give four flashes somewhere, one of them five. This replaces decisions 66, 74, 75 and 90.

**100. A window that only changes height keeps its place too.** Full screen or another toolbar on a computer changes every scene's height. On a phone the browser's bars do not, and that is how the page now tells them apart. Whoever is typing keeps that line in view.

**101. After Back and Forward the header is right from the first frame.** The browser moves the page after it has announced the scrolling of that frame, so the page now looks for itself during the first moments.

**102. The light goes down in two steps, and is back when the page stands still.** Decision 99 was wrong in one respect, and the art director and the motion director both called it a blocker in round 6. The dimmer reacted to one hard flick or two quick Page Downs, and it was slow to clear, so people stood still in front of words they could not read. I had only tested long races and calm reading. Now the first step is a black shadow that leaves every word readable (white text goes from about 12:1 to 5.4:1). Only in a real race does it get darker. Whoever slows down gets the readable step back at once, and within about a fifth of a second of stopping the shadow is gone. Moving through the form with the Tab key does not count as racing. The price is known: in 6,872 simulated rides 113 (1.6%) still give more than three flashes somewhere, against 0.9% before. I chose readable words for everybody who skims over the last percent for those who race. This replaces decision 99.

**103. On a phone the owner's sheet stays in view.** The art director found the words about the ERP the weakest screen in round 6: they stood alone on an empty ground, after the thing they were about had gone. Now the lower half of the owner's sheet stays under the header while the words are read, and they slide away under it.

**104. The header stays readable where night meets day.** It used to disappear on that edge and leave an empty black strip for anyone who stopped there. It now keeps its night ground until the day has passed under it.

**105. The sea is shorter on a phone.** From 212 to 180% of the window height. The test customer got bored there (CU-60). It is not taken out: the storyboard asks for the dawn.

**106. Another trade redraws the sketch.** It used to leave the previous trade's homepage under the new choice. The page does not scroll when that happens.

**107. The answers in scene 5 do not cross each other.** Their second half stands under the first in the large version and beside it in the small one. It is now wiped away in the old place and written again in the new one. It is never half transparent, because then its contrast fails.

**108. The lens in the last scene is cut out.** `scripts/cutout.mjs` removes the backdrop from the two wide photographs. Before, a soft mask left some of it, with thin vertical stripes beside the lens. The drawn sky (decision 94) now runs right up to the glass.

**109. Rejected in round 6, for the same reason as in rounds 2 to 5 (decision 98).** The test customer asks who is behind Faro and calls the Gmail address a blocker this time (CU-56), what it costs and what they commit to (CU-57), and where they approve their own site and who answers when (CU-58). The brief says: "A blank means unknown: leave that element off the page and list it in `QUESTIONS.md`" and "Never invent clients, testimonials, logos, statistics, awards, team members, prices or guarantees." The client chose the address: "studexconsulting@gmail.com for now". The customer is right that this costs trust, so these stay at the top of `QUESTIONS.md`. No design can answer them.

**110. The guard against flashing, thought through again.** It failed in rounds 6 and 7, so the brief asks to rethink it from zero. The art director found that one hard flick still blacked out the words, the motion director that a grey shadow blinked at every key press, also by day, where nothing explains it. The question was no longer how dark, but when, where and why. Now it is the night that falls, and it belongs to the night part of the page: it ends where the day begins. Below two screens a second nothing happens, in both modes. Above it the night gets darker once, words stay readable, and it stays that way until the race is over. It goes nearly dark only for who keeps racing or hammers a key, and not for one or two flicks, which die out. By day it only falls above about three screens a second, when nothing can be read anyway. This replaces decision 102. The price is in question 9 of `QUESTIONS.md`: more wild rides go over three flashes than before.

**111. Two auditors, two wishes, the brief decides.** Fewer flashes needs more shadow, and calmer skimming needs less. The brief says "Every highlight, shadow and colour shift must be explained by the lens, the beam or the sky" and "Text contrast must hold at every point, including mid-transition". It does not name a limit for flashes. So those two lines come first, and the guard does what it can within them.

**112. Scene 5 on an upright tablet uses the large sheet.** The art director named it the weakest screen: a small draft on an empty sheet. The answers now stay above the draft, as on a wide screen. The caption always gets the 316 pixels it needs, and it has left before the fixed name above stands on the open sky.

**113. A sketch that already follows is not drawn again.** Since round 6 a sketch changes at once when the name or the trade does. The beam then crossed a finished sketch and changed nothing. Now the button just brings the visitor to it. The beam draws when there is something to draw.

**114. The counter on a phone shows one order at a time.** With three orders the stock list was pushed out of view, and that is the part that shows what an ERP does. The other orders are counted, and orders with more than two cheeses are summed up in one line.

**115. Rejected in round 7, for the same reason as before (decisions 98 and 109).** CU-63 (who is behind Faro, and the Gmail address), CU-64 (price, time, commitment) and CU-65 (the owner's approval). The brief says "A blank means unknown: leave that element off the page and list it in `QUESTIONS.md`". The client chose the address: "studexconsulting@gmail.com for now".

**116. "Intake form" stays (CU-68).** The test customer found it a bit of jargon. It is the word of the brief, and the page says next to it what it asks for.

**117. The guard against flashing, after round 8 (replaces a part of decision 110).** Two auditors again saw the page go black after a hard flick, the art director and the motion director. The cause was one rule: hammered keys were told from the speed of the page, and the small irregular steps at the end of a flick looked like hammered keys. Now real key presses and touches are counted. Without them a race has to go on for 0.45 seconds without slowing down, and a flick always slows down sooner. As soon as the race slows, the words are readable again. Both auditors also asked for no shadow by day, and the motion director found nothing that it prevented there. So the day stays clear at any speed, except for whoever shakes the page up and down. The price is in question 9 of `QUESTIONS.md`.

**118. The draft on a phone is set larger (the weakest screen of round 8).** The art director offered two ways: keep the answers in small lines above it, or let the draft fill the sheet. It is the second, because the sheet on a phone is too small for both. On an upright tablet the draft now breaks after its first sentence, so that the red correction stands at the words it replaces.

**119. An order on a phone names its cheeses (CE-37).** "3 cheeses, 750 g in all" did not say what to cut. Now it reads "Farm Cheddar, Washed rind, Fresh goat: 750 g". The stock list got a little tighter, so that it stays in view.

**120. Rejected in round 8, for the same reason as before (decisions 98, 109 and 115).** CU-69 (nobody behind Faro, and the Gmail address) and CU-70 (price, time, commitment). The brief says "A blank means unknown: leave that element off the page and list it in `QUESTIONS.md`".

**121. Left as it is in round 8.** CU-71: the buttons in a sketch look real because they show what a homepage could be, and a tap on one says that it is only a sketch. CU-72: the dark stretch before the old website is the night from which the beam takes the visitor to the shop. CU-73: the line about the flash says "just for fun", and the meaning of the name belongs to the last scene, where the lamp is.

**122. The contact address stands in the footer.** The client asked for it after round 8: studexconsulting@gmail.com, the same address as the intake.

**123. The site is published on GitHub Pages.** The client asked for it: "i want it on github pages". That replaces the line "Do not deploy" of the brief. A workflow builds it after every push, because GitHub's own builder (Jekyll) cannot build an Astro site.
