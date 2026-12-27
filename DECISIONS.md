# Decisions

**1. References.** mi.com and awwwards.com refused the browser and were skipped, as the brief allows. FWA winners were studied through their case pages because the sites themselves are on hosts this environment blocks. Details in `REFERENCES.md`.

**2. The glass is ray traced through the real prism profile.** three.js has a transmission material, but it bends the picture behind an object once. A lighthouse lens is prisms seen through prisms. The shader follows each ray through the ring it enters, across the lens past the lamp, and out through the far rings, for six wavelengths. The profile is solved so that light from the lamp leaves every ring level (checked: within 0.16° for all 26). This is why the lens flashes when a panel faces you: nobody animated it, the glass does it.

**3. The headline sits on the sea.** The first composition had it crossing the bright horizon at under 3:1 contrast. The camera was tilted so the horizon passes above the text.

**4. Daylight shows the whole lens, small.** Close-up spectral rings on white would look like Apple's current AirPods page. See `REFERENCES.md`.

**5. Extra typefaces inside the example shop and the sketches.** The brief limits the page to two families and also asks for sketches that differ in type. Read together: Faro's own voice uses two cuts of one family, and pretend client sites use their own, loaded only when needed.

**6. TypeScript 6, not 7.** `@astrojs/check` does not support 7 yet.

**7. Everyone gets a still first.** The first picture is a photograph of the live scene, taken from the exact pose the live lens starts in, so the change cannot be seen and the headline never waits for 3D. The live lens is skipped for reduced motion, data saving, no WebGL, very little memory, and machines that would draw it on the processor. Those visitors keep the same story told with two stills.

**8. The camera walks away while the lens keeps its size.** Close to a real lighthouse lens only a coin of light shows. From far away the whole panel fills. So as you scroll the camera backs off, and a small light becomes a large one because you are further away. That is what Faro sells, and it is true optics.

**9. The name steps aside while the headline scrolls past it,** then comes back together with the intake link. Two pieces of text never cross.

**10. The first photograph leaves with the words.** Without the live lens, the opening picture scrolls away together with the headline, so the text never changes ground, and the lit lens is found underneath it. With the live lens on an upright screen the words cross the glass, so only the glass's glare is held back behind them; the glass itself stays in view.

**11. The light leaves as slowly as it arrives,** because the panel that swings in and the panel that swings out follow the same curve.

**12. The lamp is a paraffin mantle, not a bulb.** A gauze sock glows brightest low down and turns amber at the top, which gives every ring its own gradient. The ring faces are ground slightly rounder than ideal for the same reason.

**13. The opening carries its own name.** The name, headline and button share one flow, so on a very short window the first screen grows a little taller and nothing overlaps. The fixed name and intake link appear once those have left the screen.

**14. The live lens is always drawn at 1.6 times the screen's points or more,** also on ordinary monitors, because the ring edges look stair-stepped at 1. The slow-machine guard lowers it where needed.

**15. One heavy lens.** A hand, an arrow key and the scroll all push the same model (`src/lens/turn.ts`), which can be tested without a browser: `node --test scripts/turn.test.mjs`. Nothing turns it faster than 80 degrees a second, so fewer than two panels pass in a second. That is under the limit for flashing light, and it feels like tons of glass.

**16. The visitor can turn the lens until the headline has left.** After that the scroll has it, and the grab cursor and focus stop disappear with it. Scrolling on carries the lens the way it was last flicked and never turns it back.
