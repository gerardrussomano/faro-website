# faro-motion-director, stage B round 3 (commit 340579f). VERDICT: FAIL

Totals: 1 blocker, 2 majors, 4 minors. Fixed since round 2: MD-11 to MD-16. MD-02 regressed. Renderer: SwiftShader. Frame time: not measured.

| ID | Severity | Finding | What "fixed" looks like |
|---|---|---|---|
| MD-17 | Blocker | Scrolling while the 3D is loading throws uncaught errors: the lens is offered to the scroll before it has a size | Nothing draws before the lens is compiled and sized. Zero errors, also with a slow parallel compile |
| MD-02 | Major, regressed | Swipe, hold still for 100 to 200 ms, let go: the lens turns up to 50° more, because the glass was still catching up and that speed was kept as a flick | What happens after release depends on the speed of the hand. A swipe and a 100 ms pause end where the hand left it. Reversing the finger reverses the glass almost at once |
| MD-18 | Major | One panel is three flashes, not one: 3.5 flashes a second with a held key, 5.3 at the cap, in areas of 148 px. WCAG 2.3.1 allows three | No such area passes three flashes a second under any input |
| MD-19 | Minor | While it waits behind the photograph the lens turns and draws, so the change shows two lenses | It neither turns nor draws until it is shown, and starts from the photograph's pose |
| MD-20 | Minor | One long hiccup can remove the live lens for the whole visit | Only sustained slowness decides |
| MD-21 | Minor | After a drag, Alt+Left and Cmd+Left turn the lens instead of going back | Arrow keys with Alt, Cmd or Ctrl are left to the browser |
| MD-22 | Minor | Pinch zoom does nothing on the phone's first screen and spins the lens | Two fingers zoom the page and never turn the lens |

Best moment: the panel swinging round and filling with light.
