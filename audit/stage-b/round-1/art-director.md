# faro-art-director, stage B round 1 (commit 0e1a0a2). VERDICT: FAIL

Totals: 3 blockers, 4 majors, 4 minors. No section 4 item failed.

| ID | Severity | Finding | What "fixed" looks like |
|---|---|---|---|
| AD-01 | Blocker | Live, desktop: as the lens turns by itself the headline crosses peach-lit glass. 4 of 10 angles at 1440 have headline pixels under 3:1 (minimum 1.24), 2 of 7 at 1920 (1.77). The still passes and hides it | At least 3:1 behind every headline pixel at every lens angle, without a grey scrim |
| AD-02 | Blocker | Phone held sideways (667x375, 740x360, 844x390): the name prints over the headline, boxes overlap 31 to 47 px. At 740x360 17% of headline pixels are under 3:1 and the sentence runs onto bright glass (1.91) | A layout made for short, wide windows |
| AD-03 | Blocker | 375x548 falls into the tablet framing: headline minimum 1.43, 7.2% of pixels under 3:1. 600x800 and 768x1024 dip in about 1% of pixels | Narrow windows always get the phone framing |
| AD-04 | Major | The pitch and the button fade out in the middle of the screen (390x844 at 150 to 250 px, 1440x900 at 200 to 300 px) and the header link only returns after 95% of a screen | Text leaves by scrolling off at full strength |
| AD-05 | Major | Stills: 91 to 95% of phone pixels nearly black at 28 to 31%, then a flat brown slab at 37 to 48%, with a double exposure between | At least one intermediate still. Never tint a blown-out picture down |
| AD-06 | Major | The lit panel is a white light box: 70% of it at 250 or higher in every channel. The lamp at rest is a hard white capsule | Expose for the rings: hot centre with falloff, a gradient and dark edge in each prism, colour at the rims, a lamp with structure |
| AD-07 | Major | The outer prisms look like painted tiles: hard fills of cream, teal and mauve, almost no highlights | Bright edges, reflections, softer window bars, gradients inside each prism |
| AD-08 | Minor | Phone opening is dimmer than desktop, and a 9 px strip of frame post runs down the right edge | Brighter glass, a clear crop |
| AD-09 | Minor | "on." alone on the last line at 360x640 and 375x548 | Balanced lines |
| AD-10 | Minor | Stills offer a drag that does nothing | Offer it only when the lens is live |
| AD-11 | Minor | The first frame hides the lamp; a small turn away it is much stronger | Start where the lamp is visible |

Weakest screen: the stills between 28% and 50% of the scroll. Live: the fully lit panel at 60 to 70%.
