# faro-art-director, stage B round 3 (commit 340579f). VERDICT: FAIL

Totals: 1 blocker, 0 majors, 2 minors. Fixed since round 2: AD-02, AD-13, AD-14, AD-15, and the jagged edges of AD-12. No regressions. Section 4 of the brief: nothing fails.

| ID | Severity | Finding | What "fixed" looks like |
|---|---|---|---|
| AD-16 | Blocker | Live lens on short, wide windows (568x232 to 1024x480): for 30 to 60 px of scroll the sentence crosses the bright band of sky and drops to 3.85:1 | 4.5:1 or better at every scroll position, for example by letting the sky darken earlier on short windows. No grey box |
| AD-12 | Minor, remainder | Dotted colour fringes in the outer prisms at some angles: 1.5 to 2.6% isolated off-colour pixels, against 0.3% in the still | Smooth colour ramps, under about 0.7% at every angle |
| AD-17 | Minor | At 568x232 only 16 of the button's 45 px are visible at rest | The label is fully visible without scrolling |

Correction to the setup notes: on an ordinary monitor the lens is drawn at 1.6 at 1440x900, 1.28 at 1920x1080 and 0.96 at 2560x1440, because the total number of points is capped.

Weakest screen: the stills on a phone at 20 to 30% of the scroll, 86 to 90% near-black. Strongest: the live desktop at rest and the lit panel.
