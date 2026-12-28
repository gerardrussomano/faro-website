# Motion audit, stage B round 6 (scene 1, build of commit 3129a0b)

**Totals:** 0 blockers, 0 majors, 2 minors. MD-24 and MD-25 are fixed. MD-26 is not fixed and stays minor. MD-27 is new and minor.

**How it was measured**
- Renderer: SwiftShader (software). Frame time: **not measured**.
- Turning was timed with WebGL draw calls switched off, one page at a time, at about 60 frames a second.
- Flashes were counted on averages over 148 x 148 px areas at WCAG's 0.10 threshold. I replayed real recorded gestures over the project's brightness maps with my own counter, and also ran `scripts/gestures.mjs`. I re-rendered five map states with the current lens code. The largest difference was 0.015, so the maps still hold.
- The served build equals `dist`. While I worked, somebody else edited `DECISIONS.md` (item 17) and added `audit/stage-b/round-6/art-director.md`. I changed nothing in the project and left nothing running.

All files are in `/tmp/claude-0/s/385578251129/scratchpad/audit-b6-motion/`.

## Earlier findings

| ID | Status | Evidence |
|---|---|---|
| MD-24 | **Fixed** | See the table below. Strip: `drag-after-home.jpg`, 15 frames. |
| MD-25 | **Fixed** | Real back-and-forth drags reach at most 26.0° in a second at 1080x1800, 1200x1850 and 1080x1920 (was 40°). `scripts/flashes.mjs` gives 3 flashes at that turn. 1440x2560 also stays at 3 at its limit of 19°. The upright sizes that keep 40° stay at 3: 834x1194, 1024x1366, 900x1600, 1080x1380, 1200x1240. |
| MD-26 | **Not fixed, minor** | Left as it is on purpose and put to the owner in `QUESTIONS.md` 9, not yet answered. See below. |

**MD-24, grabbing the lens after scrolling back to the top**

| Gesture | Grab after the scroll stops | First movement | Turned in the swipe |
|---|---|---|---|
| 1440x900, Home key, 400 px drag | 20 / 150 / 400 / 700 ms | 17 ms after the hand moves | 9.7° / 11.5° / 14.7° / 18.2° (was 0.0° at 150 and 400 ms) |
| 1440x900, wheel to the top | 20 / 150 / 400 ms | 17 ms | 13.8° / 15.5° / 18.2° |
| 1920x950, 2560x1440, 1080x1800 | 20 to 400 ms | 17 ms | 8.7° to 15.1° |
| 390x844, two flicks up, 250 px swipe | 218 / 318 / 468 ms | 5 frames after the touch, at 20 px | 18.3° / 20.3° / 23.2° (was 0.0°) |
| 768x1024, same | 186 / 268 ms | 5 frames | 17.7° / 19.3° |
| Arrow key after Home | 150 / 500 ms | no delay seen, steady 13° a second | about 10° |

Grabbing while the page is still travelling home also works.

**What the MD-24 fix costs in flashes:** almost nothing. Of 10 recorded hand-and-scroll gestures at 1920x950, each from 45 starting angles, two gave four flashes:
- wheel up from halfway, then a swipe left: 2 of 45 angles, at most 3 of 1,056 areas
- drag while wheeling down: 1 of 45 angles, 4 areas

1440x900, 2560x1440 and 390x844 stayed at 3 in all recorded hand-and-scroll gestures. I count this under MD-26.

**Regressions:** none found. Re-tested:
- **MD-01, 13, 17:** scrolling, resizing, dragging, keys, reduced motion and staying mid-page while loading give zero errors. A lost graphics context while waiting ends on the exact opening still (difference 0.000).
- **MD-02:** seven swipes on five screens. After a hand that had stopped, the lens turns at most 0.9° in 0.25 s and never speeds up again.
- **MD-10, 16:** switching to reduced motion fades without a dip (brightness 56.7, 56.0, 56.9). The switch after turning the lens is invisible (`reg/switch-turned.jpg`).
- **MD-11:** the lens turns under the hand at rest from t = 0.05 to 0.35. After that the grab cursor is gone.
- **MD-12, 15:** a held key turns at a steady 13° a second. A flick followed by a scroll does not reverse.
- **MD-18:** hand alone gives at most 3 flashes on phone, tablet, 1920x950 and 2560x1440.
- **MD-19:** with the changed softening on 2x phones, still and live differ by 1.87 of 255 (`handover-phone2x.jpg`).
- **MD-20, 21, 22, 23:** hiccups are forgiven. A steady 30 frames a second keeps the live lens. Alt, Cmd and Ctrl with an arrow key are left to the browser. A pinch zooms the page.

## Open findings

### MD-26, Minor (not fixed): racing down and up the scene can give four flashes
- **Where:** the whole scene, 1440x900, 1920x950 and 2560x1440.
- **Evidence:** recorded real input.

| Gesture | 1440x900 | 1920x950 | 2560x1440 |
|---|---|---|---|
| End, Home, End, Home, 0.45 s apart | 4, up to 34 of 735 areas | 4, up to 61 of 1,056 | 4, up to 94 of 2,310 |
| Wheel down and back within about 1 s | 3 | 4, up to 3 areas | 4, up to 16 areas |

- **New detail:** the stills do it too. In photographs of the real page at 1440x900, End/Home/End/Home gives 4 flashes in 19 of 735 areas, around x 481-962, y 185-666. `QUESTIONS.md` 9 says "a few small spots", which is a little too kind for the End/Home case.
- **Why still minor:** one flash too many, only when the visitor reverses the whole scene at speed. One-way scrolling gives at most 2. The phone stays at 3.
- **Fixed looks like:** at most 3 at these sizes, or the owner's own answer to question 9.

### MD-27, Minor (new to the report, not caused by this round): hand and wheel pull the lens in opposite directions
- **Where:** 1440x900, live lens, y from about 110 to 650, holding the mouse button while turning the wheel.
- **Evidence:** `dragscroll.json`. A slow drag to the right (200 px a second) with the wheel turning slowly:
  - The lens goes 19.8° forward and 9.9° back, with 30 changes of direction in just over a second.
  - The worst backward step is 1.2° in one frame, about 12 px on the glass, near t = 0.33.
  - With evenly spread scrolling the steps back are smaller (up to 0.7°) but still there: +20.1° and -8.7°.
  - Dragging left, or dragging right at 600 px a second with a slow wheel, gives none.
- **What is wrong:** the glass shudders under a hand that moves steadily one way. My reading of `aim()` in `src/lens/turn.ts` is that while the glass keeps up with the hand, it sees no push and picks the panel on the other side.
- **Why only minor:** few people drag and wheel at once, and a phone cannot do it.
- **Fixed looks like:** while a hand turns the lens, scrolling never moves it the other way.

## Checked and good
- **Strips, forwards and back:** stills 1440x900 (25 each way) and 390x844 (25 down, 13 up), with every shared position identical (0.000). Live 1440x900 (32 down, 11 up, plus 24 fine steps where the light arrives and leaves) and live 390x844 (13 each way). The live directions match except one frame each (0.07 and 0.23 of 255). On desktop that is the fixed name still fading out in slow software. The phone frame looks like the same thing, but I did not locate it.
- **Continuity:** the light comes in from the left and leaves to the right at the same pace. The earlier lighting on the stills works: the second lens glows up under the words as they leave (`phone-close.jpg`).
- **Dead scroll:** the lens rests at full light for about a third of a screen, which reads as deliberate.
- **Fast scrolling:** wheel flings, End, Home, Page Up and Page Down give no errors and no movement after the scroll stops.
- **Resizing mid-animation:** five window shapes, no overflow, settled within 0.25 s.
- **Lost graphics context mid-scene:** the matching still is back in about 0.1 s.
- **Reduced motion:** a composed still at three sizes, no animations running, no 3D code fetched.
- **Loading:** layout shift 0.0001 on desktop and 0.013 on phone, no errors, no failed requests.

VERDICT: PASS
