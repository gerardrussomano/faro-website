# Motion audit, stage B round 4 (scene 1, build of commit 6184ee1)

**Totals:** 0 blockers, 2 majors, 1 minor. Five of the seven open findings are fixed. MD-02 and MD-18 are not.

**How it was measured**
- Renderer: SwiftShader (software). Frame time: **not measured**.
- Timings were taken with WebGL draw calls switched off, one page at a time, so the page's own motion code ran at 60 frames a second.
- After port 4390 stopped, I used `with-site.mjs` on 4393. `index.html` had the same checksum (916418aa…). I left no server running.
- `Lens.astro`, `renderer.ts` and `shaders.ts` changed in the project at 22:30, not by me. Everything I took from the lens lab was finished by 22:22, so it still describes this build. The edits themselves have not been audited.

All files are in `/tmp/claude-0/s/385578251129/scratchpad/audit-b4-motion/`.

## Earlier findings

| ID | Status | Evidence |
|---|---|---|
| MD-17 | **Fixed** | Scrolling, resizing, dragging, pressing keys, switching to reduced motion and staying mid-page while loading. The 3D file was delayed 0.8 s and the compile 2.5 s. Zero errors in all six. |
| MD-02 | **Not fixed for long swipes** | Short swipes now end exactly under the hand. Long ones stall, then turn by themselves after release. See below. |
| MD-18 | **Not fixed on a Full HD monitor** | Fixed for hand input at 1440x900 and 390x844 (at most 3 and 2 flashes). Four flashes at 1920x950. See below. |
| MD-19 | **Fixed** | Waiting at y=700 for 3.5 s, the angle stayed the same and nothing new was drawn. It then started from the photograph's pose. Mean difference between still and live: 1.7 of 255 on desktop, 1.5 on phone. |
| MD-20 | **Fixed** | One 1.5 s hiccup, and five 0.3 s hiccups a second apart, both leave the lens live. A leftover is in MD-23. |
| MD-21 | **Fixed** | After a drag, Alt, Cmd and Ctrl with an arrow key are left to the browser and do not turn the lens. |
| MD-22 | **Fixed** | A pinch zooms the page (scale 5.0), also when it starts as a one-finger drag. The lens only keeps its idle drift. |

**Regressions:** none found in the parts of MD-01 and MD-03 to MD-16 that I re-tested:
- **Dragging:** no jumps mid-scroll. The glass follows the hand 1:1 at rest. It turns until t=0.36, then the grab cursor and focus stop are gone.
- **Flick, then scroll:** it never reverses (+111.3° / -0.0°).
- **Lost graphics context while waiting:** it ends on the exact opening still (difference 0.000).
- **Sustained slowness:** stills after 0.7 s at 120 ms a frame, and after 2.2 s at 45 ms a frame.

## Open findings

### MD-02, Major: after a long swipe the lens stalls, then lurches once you have let go

- **Where:** top of the page, 390x844 and 1440x900.
- **Evidence:** `lurch-phone.jpg` (12 frames after release), `play.png` (hand against lens). Measured in the browser:

| Gesture | Turn after release | What it does |
|---|---|---|
| Phone, 300 px in 500 ms, still 300 ms | 12.8° | About 2°/s until 200 ms after release, then up to 59°/s |
| Phone, 300 px in 300 ms, still 150 ms | 14.8° | Slows to 2°/s, then 57°/s, 0.7 s after release |
| Desktop, 700 px in 500 ms, still 300 ms | 12.7° | Slows to 2°/s, then 57°/s |
| Desktop, 900 px in 700 ms, still 300 ms | 18.8° | 3°/s at release, then 66°/s |

- **What is wrong:** the finger is still, then gone, and the glass swings round on its own. That breaks "motion follows the visitor's input or shows cause and effect".
- **Cause:** a swipe past the 39° limit leaves up to 20° of unfinished turn, which survives the release. It is paid out in one go when the one-second budget frees up.
- **When it happens:** in the page's turning model it starts at about 250 px on the phone and between 500 and 700 px on desktop. Swipes of 200 px and 500 px or less are fine. The same stall and restart happens while the finger is still down.
- **Fixed looks like:** after a hand that had stopped lets go, the lens settles within about 0.2 s and 2 to 3°, and never speeds up again. Under a long swipe the glass gets heavier smoothly, without stopping and restarting.

### MD-18, Major: four flashes in a second are still possible on a Full HD monitor

- **Where:** 1920x950 (a normal browser window on a 1920x1080 screen), top of the page, area of 148 px around (1760, 202).
- **Evidence:** real page at full drawing resolution, 36 frames, `fhd-00.png` to `fhd-35.png`.
  - A turn of 35° holds **4** flashes; 30° holds 3.
  - Brightness there runs .09, .20, .09, .20, .06, .36, .01, .14, .03.
  - The project's own `scripts/flashes.mjs wide 1920 950` also reports 4 flashes, from 35° up.
  - A 900 px drag in one second at 1920x1080 turns the lens 37.9°, so a visitor can reach it.
- **How far over:** narrowly. It is one patch, 10 of 825 overlapping positions, 4 flashes where 3 are allowed. It is still over the WCAG 2.3.1 limit that `DECISIONS.md` 17 sets, on a very common desktop size.
- **Cause:** the lower 29° limit starts above 2.1 million pixels. 1920x1080 is 2.07 million, so it gets 39°.
- **Also:** the limit does not count turning done by the scroll. Dragging hard while scrolling through the scene in 1.5 s at 1440x900 turned the lens 124° in a second and gave 4 flashes in 8 of 1,760 positions (lab render of a simulated gesture). Scrolling alone gave at most 2.
- **Fixed looks like:** no 148 px area passes three flashes in any second at 1920x950, 1920x1080 or the sizes between 1680 and 1920 wide, with hand and scroll counted together.

### MD-23, Minor (new): a capped frame rate is mistaken for a slow machine

- **Where:** top of the page, 1440x900, browser limited to 30 frames a second. I simulated the cap. Phones in low-power mode and browsers in energy-saving mode apply one like it; I could not test a real one here.
- **Evidence:** every frame took an even 33 ms, yet the lens lost sharpness at 1.3 s and was gone for the whole visit at 2.5 s. While dragging it went at 3.5 s, with the mouse button still down. If the lens has been turned, the switch shows two lenses at once (`switch-turned.jpg`).
- **Also:** two 0.4 s frames in a row, with nothing between them, removed the lens in the one run I tried.
- **Fixed looks like:** steady 33 ms frames keep the live lens, or never start it. It is never taken away during a drag.

## Checked and good

- **Strips, forwards and back:** stills at 1440x900 (30 frames) and 390x844 (40), live at 390x844 (40). They match in both directions. Live 1440x900 and 768x1024 were photographed forwards only (15 each).
- **Continuity:** sampled every 20 px, neither version has a jump. The live lens rests for about 80 px at full light. The stills rest for about 160 px. Both read as deliberate stillness.
- **Fast scrolling:** wheel flings, End, Home, Page Up and Page Down cause no errors and no movement after the scroll stops.
- **Resizing mid-animation:** five window shapes, no overflow. A mismatched state clears in about 240 ms.
- **Reduced motion:** a composed still at three sizes, no animations running, no 3D code fetched.
- **Best moment:** the panel swinging round and filling with light.

VERDICT: FAIL
