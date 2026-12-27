# faro-motion-director, stage B round 1 (commit 0e1a0a2). VERDICT: FAIL

Renderer: SwiftShader (software). Frame time: not measured. Totals: 1 blocker, 7 majors, 2 minors.

| ID | Severity | Finding | What "fixed" looks like |
|---|---|---|---|
| MD-01 | Blocker | Scroll before the 3D arrives and the lens comes in almost black, then jumps to full brightness on the next scroll event | A handover that a following 1 px scroll does not change |
| MD-02 | Major | Hold the lens still, let go, and it spins away (129° on a phone) | Release after a pause of about 100 ms leaves it where the hand left it |
| MD-03 | Major | Dragging mid-scroll makes the lens jump about 24° and flash, because the target panel is recalculated | Target chosen once, or dragging off beyond that point |
| MD-04 | Major | Spin is frozen by scrolling and replayed later with no input. Arrow keys mid-scene do the same | Speed keeps decaying or is cleared |
| MD-05 | Major | The beam leaves in 40 px of scroll although it takes 200 px to arrive | The exit gets as much scroll as the entry, taken from the dark tail |
| MD-06 | Major | The slow-machine guard needs 14 to 45 s, and never acts above 400 ms a frame. Its first steps remove no pixels at ratio 1. The switch back is a hard cut | Still within 2 to 3 s, every step reduces work, a cross-fade |
| MD-07 | Major | The stills go black for 220 px, then light up as a flat brown slab | Dark gap under about 80 px, in-between states that look like lit glass |
| MD-08 | Major | Stills still offer a drag, a grab cursor and a focus stop | Only while the live lens runs |
| MD-09 | Minor | The glass moves 1.75 times as far as the hand | The front of the lens stays under the pointer |
| MD-10 | Minor | Turning on reduced motion during a visit does not stop the lens | The change is noticed |

Checked and good: reversal, light arriving, still to live at the top, dragging at rest, phone gestures, fast scrolling, resizing, reduced motion from the start, no page errors.
