# Motion audit, stage B round 5 (scene 1, build of commit a2d8ee2)

**Totals:** 0 blockers, 1 major, 2 minors. MD-02, MD-18 and MD-23 are fixed. The fix for MD-18 introduced the new major.

**How it was measured**
- Renderer: SwiftShader (software). Frame time: **not measured**.
- Timings were taken with WebGL draw calls switched off, one page at a time, at about 60 frames a second.
- Flashes were counted on averages over 148 x 148 px areas, as in earlier rounds, at WCAG's 0.10 threshold. I used my own counter plus the project's scripts. A per-pixel count comes out far higher, but it treats any moving detail as flashing, so I did not use it.
- The served build equals `dist`. At 23:25 somebody else changed `.name` in `src/components/Lens.astro` (windows under 270 px high) and added `audit/stage-b/round-5/`. That edit is not in the build I audited. I changed nothing in the project and left nothing running.

All files are in `/tmp/claude-0/s/385578251129/scratchpad/audit-b5-motion/`.

## Earlier findings

| ID | Status | Evidence |
|---|---|---|
| MD-02 | **Fixed** | Ten swipes on phone, tablet, laptop, Full HD and 2560x1440. After a hand that had stopped, the lens turns at most 0.9° in 0.25 s and never speeds up again. The four gestures that failed last round now turn 0.0°. |
| MD-18 | **Fixed as reported** | Hand alone: at most 3 flashes at 1440x900, 1920x950, 1920x1080 and 2048x1100 (limit 26°). Hand and scroll together: at most 3 in 2,400 gestures at 1920x950 and 1,600 at 1440x900. Two smaller leftovers are MD-25 and MD-26. |
| MD-23 | **Fixed** | A steady 30 frames a second keeps the live lens at full sharpness, also with 6 ms of jitter and during a 5 s drag. If the cap starts mid-visit, sharpness drops and is back within about 2 s. Real slowness still ends in stills: after 2.3 s at 45 ms a frame, 0.7 s at 120 ms. It is never taken away during a drag. The switch after turning the lens is now invisible (`switch-turned.jpg`). |

**Regressions:** one, in the spirit of MD-11. See MD-24. These still hold:
- **MD-01, 13, 17, 19:** six kinds of input while loading, zero errors. A lost graphics context while waiting ends on the exact opening still (difference 0.000). Still and live differ by 1.7 of 255 on desktop, 1.5 on phone.
- **MD-10, 16:** switching to reduced motion mid-visit fades without a dip (brightness 56.7, 56.0, 56.9).
- **MD-12, 15:** a held key turns the lens at a steady 13° a second. A flick followed by a scroll does not reverse it (+55.9° / -0.1°).
- **MD-20, 21, 22:** hiccups are forgiven. Alt, Cmd and Ctrl with an arrow key are left to the browser. A pinch zooms the page.

## Open findings

### MD-24, Major (new): after scrolling back up, the lens ignores the first grab

- **Where:** top of the page, live lens, 1440x900 and 390x844.
- **Evidence:** `dead-grab-desk.jpg`. In rows 1 and 2 the hand (pink) crosses the glass and nothing moves. Rows 3 and 4 show the same swipe 0.7 s later. The phone version is `dead-grab-phone.jpg`; ignore the start point of its pink line, which is wrong.

| Gesture | Grab after the scroll stops | What the lens does |
|---|---|---|
| Desktop, Home key, then a 400 px drag | 150 and 400 ms | 0.0° of 29°, the whole drag is ignored |
| Same | 700 ms | Still for 247 ms and 212 px, then 3.5° |
| Same | 1100 ms | Normal, 18.2° |
| Desktop, wheel to the top, then drag | 150 and 400 ms | 0.0° and 0.2° of 29° |
| Phone, two flicks up, then a 250 px swipe | 150 and 350 ms | 0.0° of 42°, the whole swipe is ignored |
| Same | 600 ms | Still for 281 of 350 ms, then 2.6° |
| Arrow key after a smooth return to the top | 150 and 500 ms | 0.0° and -0.1°; normally about 5° |

- **What is wrong:** the cursor says "grab", the visitor grabs, and nothing happens. The second try works. Flicking back up and then swiping the lens is ordinary behaviour, and it looks broken. It breaks "motion follows the visitor's input". Short scrolls hardly show it: after three wheel notches there is no delay, after six about 0.1 s.
- **Cause:** the scroll fills the same turning budget as the hand, up to twice what the hand may use (`scroll()` in `src/lens/turn.ts`). The hand then has no room at all for up to a second.
- **Fixed looks like:** whenever the cursor says "grab", the lens starts to move within about 50 ms of the hand, whatever was scrolled before. It may be heavier, never stuck. The flash limits of MD-18 still hold.

### MD-25, Minor (new): four flashes are possible on a large upright monitor

- **Where:** top of the page, 1080x1800 (a rotated Full HD screen) and 1200x1850.
- **Evidence:**
  - Every upright window gets the 40° limit, whatever its size. A real 900 px drag in one second reaches 40.0° and 39.7°.
  - `scripts/flashes.mjs` reports 4 flashes from 35° up: 3 of 1,170 areas at 1080x1800, 5 of 1,363 at 1200x1850.
  - Replaying the real drag over my own renders of 1080x1800 gives 4 flashes in one area, around (900, 288), from 3 of 36 starting angles.
- **Not affected:** 390x844, 480x1040, 768x1024 and 1024x1366 stay at 3 or fewer.
- **Fixed looks like:** the upright limit also drops with size, so that 1080x1800 and 1200x1850 stay at 3.

### MD-26, Minor (new): racing down and up the scene can give four flashes

- **Where:** the whole scene, 1920x950, live lens.
- **Evidence:** recorded real key presses and wheel movement, replayed over photographs of the real page.
  - End, Home, End, Home, 0.45 s apart: 4 flashes in 26 of 1,056 areas.
  - Wheel most of the way down and back within about 1 s: 4 in 8 areas. The passing headline and button may add to that count.
  - `scripts/gestures.mjs` agrees: up to 20 areas at 1920x950, 9 of 735 at 1440x900, 40 of 2,310 at 2560x1440. The phone stays at 3.
- **Why only minor:** one flash too many, and only while the visitor reverses the whole scene at speed. One-way scrolling gives at most 2. `DECISIONS.md` 17 names it honestly.
- **Fixed looks like:** at most 3 at these sizes, or a deliberate choice by the owner to leave it.

## Checked and good

- **Strips, forwards and back:** live 1920x950 (41 frames down, 21 up), stills at 1440x900 and 390x844 (25 each way). The two directions match, with a mean difference of 0.000 in all but one frame (0.078). Live 390x844 was photographed downwards only (21).
- **Continuity:** no jumps. The light arrives and leaves at the same pace, and the rest at full light reads as deliberate.
- **Dragging:** the glass follows the hand closely at first, then grows heavier without stopping. In brisk back-and-forth play it follows about a quarter of the hand's movement (`play.png`). That is the price of the flash limit, and I accept it.
- **Fast scrolling:** wheel flings, End, Home, Page Up and Page Down cause no errors and no movement after the scroll stops.
- **Resizing mid-animation:** five window shapes, no overflow, settled within 0.3 s.
- **Lost graphics context mid-scene:** dark for under 0.1 s, then the matching still.
- **Reduced motion:** a composed still at three sizes, no animations running, no 3D code fetched.

VERDICT: FAIL
