# faro-motion-director, stage B round 2 (commit d63d4ad). VERDICT: FAIL

Totals: 0 blockers, 3 majors, 3 minors. Fixed since round 1: MD-01 to MD-10. Renderer: SwiftShader. Frame time: not measured.

| ID | Severity | Finding | What "fixed" looks like |
|---|---|---|---|
| MD-11 | Major | After one notch of scroll the lens no longer turns under the hand, while the cursor still says "grab" | It turns for as long as it looks like the resting lens, about until the headline leaves, without a jump. After that the grab cursor and the focus stop are gone |
| MD-12 | Major | No speed limit: a held arrow key reaches 465° a second, about ten large flashes a second. A thumb flick reaches 338° | A hard limit from every input, 60 to 90° a second. A held key turns steadily |
| MD-13 | Major | If the 3D is given up while it waits to appear, it switches on anyway: white page after a lost graphics context, unlit lens after reduced motion | Once given up, nothing switches it on. Both cases end on the opening still |
| MD-14 | Minor | Scrolling with a slanted thumb kicks the lens sideways, up to 25° | When the browser takes the gesture, the lens drops the speed and turn it got from it |
| MD-15 | Minor | Flick to the right, then scroll: the lens overshoots 66° and unwinds 71° | Scrolling one way never reverses the lens |
| MD-16 | Minor | The switch back to stills dips 21% darker for half a second | The photograph fades in over a lens that stays opaque |

Best moment: the light arriving and leaving on the live lens.
