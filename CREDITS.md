# Credits and licences

## Software
| Package | Licence | Used for |
|---|---|---|
| Astro | MIT | Builds the site |
| three.js | MIT | Draws the lens |
| GSAP with ScrollTrigger | GSAP Standard "no charge" licence | Scroll timeline |
| TypeScript, @astrojs/check, @types/three | Apache 2.0 / MIT | Checking, development only |
| Playwright | Apache 2.0 | Renders the stills and photographs the page, development only |
| sharp | Apache 2.0 (bundled libvips: LGPL 3.0) | Converts stills to AVIF and WebP at build time, development only |

## Typefaces (all self-hosted from the Fontsource packages, files in `public/fonts`)
| Family | Licence | Used for |
|---|---|---|
| Ysabeau, Ysabeau Office | SIL Open Font License 1.1 | Faro's own voice |

## Pictures and 3D
| Asset | Origin |
|---|---|
| Lens geometry, glass shader, sky | Written for this project. No downloaded models or textures |
| Lens stills | Rendered from the same scene by `scripts/stills.mjs` |
