# faro-art-director, stage B round 2 (commit d63d4ad). VERDICT: FAIL

Totals: 1 blocker, 2 majors, 2 minors. Fixed since round 1: AD-01, AD-03 to AD-11. Section 4 of the brief: nothing fails.

| ID | Severity | Finding | What "fixed" looks like |
|---|---|---|---|
| AD-02 | Blocker, carried over | With browser bars subtracted (640x260 to 750x342) the name still meets the headline, at rest or in the first 60 px of scroll | The two never touch at any sideways size down to 568x232, for example by sharing one flow |
| AD-12 | Major | Live lens on a 1x monitor: 49% of dark-to-light ring edges have no in-between pixel, against 13 to 15% in the stills. Dotted colour fringes in the outer prisms at some angles | About as smooth as the stills, 20% hard jumps or fewer, no dotted fringes |
| AD-13 | Major | Live on a phone, 18 to 40% of the scroll: the dark that protects the words covers the glass, 83 to 90% near-black pixels, and the base plate appears before any glass | Recognisably lit glass always in view, near-black under about 70% |
| AD-14 | Minor | Stills: the photograph ends in a hard line in the first 80 px of scroll | The edge is dark before it enters the screen |
| AD-15 | Minor | Stills: the light leaves as a flat ochre disc | A hot spot stays until last, or the light leaves sideways |

Weakest screen: the live phone view at 20 to 30% of the scroll. Strongest: the desktop opening at rest.
